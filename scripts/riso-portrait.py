"""
riso-portrait.py - turn a plain-background headshot into a two-ink risograph print.

Usage:  python scripts/riso-portrait.py <input.jpg> <output.png>

Pipeline (fully deterministic):
  1. Upscale the photo (LANCZOS) to 960x1200 so the halftone dots stay crisp.
  2. Cut out the person: flood-fill the light, low-saturation wall from the top,
     left and right edges only (never the bottom, where the white shirt touches
     the frame), clean the mask morphologically and feather it slightly.
  3. Pink ink (Riso Fluorescent Pink): solid behind the person, a light halftone
     on warm skin midtones, then shifted a few px to fake misregistration.
  4. Blue ink (Riso Medium Blue): anti-aliased AM halftone of the person's tone
     at 45 degrees, ~7.5 px pitch.
  5. Multiply both ink layers onto the paper colour (overlaps go deep violet),
     add faint fixed-seed paper grain and save a palette-quantised PNG.

Requires Pillow, numpy and scipy.
"""
import sys

import numpy as np
from PIL import Image
from scipy import ndimage as ndi

OUT_W, OUT_H = 960, 1200
PAPER = np.array([0xF6, 0xF4, 0xEF]) / 255.0
BLUE = np.array([0x32, 0x55, 0xA4]) / 255.0
PINK = np.array([0xFF, 0x48, 0xB0]) / 255.0

PITCH = 7.5           # halftone cell size in px (at 960 wide)
BLUE_ANGLE = 45.0
PINK_ANGLE = 75.0
PINK_SHIFT = (5, 4)   # (x, y) misregistration of the pink drum
PINK_SKIN_MAX = 0.35  # max pink coverage inside the person
GRAIN_SEED = 1337
GRAIN_LEVELS = 3.0
GRAIN_SIGMA = 1.5     # grain blob size (px)
PALETTE_COLOURS = 32
BRIDGE_RADIUS = 34    # px; seals collar/wall contacts
TONE_LO, TONE_HI, TONE_GAMMA = 0.30, 0.88, 1.45  # darkness -> blue coverage


def smoothstep(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def person_mask(rgb):
    """rgb float [0,1] HxWx3 -> soft mask (1 = person)."""
    h, w, _ = rgb.shape
    lum = rgb @ np.array([0.299, 0.587, 0.114])
    s = rgb.sum(axis=2) + 1e-6
    chroma = rgb / s[..., None]
    # Reference wall colour: median of the top band, away from the hair.
    band = np.concatenate([rgb[:60, :120].reshape(-1, 3), rgb[:60, -120:].reshape(-1, 3)])
    wall = np.median(band, axis=0)
    wall_chroma = wall / wall.sum()
    chroma_dist = np.linalg.norm(chroma - wall_chroma, axis=2)
    sat = rgb.max(axis=2) - rgb.min(axis=2)
    candidate = (lum > 0.55) & (chroma_dist < 0.035) & (sat < 0.16)

    # The white collar touches the wall, so a plain flood fill would leak into
    # the shirt. Bridge small gaps between dark masses (suit, beard, hair) with
    # a morphological closing and use that as a barrier for the fill.
    dark = ndi.gaussian_filter(lum, 1.5) < 0.30
    r = BRIDGE_RADIUS
    pad = r + 4  # pad with "not dark" so the closing doesn't creep along borders
    darkp = np.pad(dark, pad, constant_values=False)
    near = ndi.distance_transform_edt(~darkp) <= r
    closed = (ndi.distance_transform_edt(near) > r)[pad:-pad, pad:-pad]
    candidate &= ~(closed & ~dark)

    # Flood fill: components of the candidate region touching top/left/right.
    labels, _ = ndi.label(candidate)
    seeds = np.unique(np.concatenate([labels[0, :], labels[:, 0], labels[:, -1]]))
    seeds = seeds[seeds > 0]
    bg = np.isin(labels, seeds)

    person = ~bg
    st = ndi.generate_binary_structure(2, 1)
    p = 8  # edge-replicated padding so open/close don't nibble the frame edges
    person = np.pad(person, p, mode="edge")
    person = ndi.binary_opening(person, st, iterations=2)
    person = ndi.binary_closing(person, st, iterations=3)
    person = person[p:-p, p:-p]
    person = ndi.binary_fill_holes(person)
    labels, n = ndi.label(person)
    if n > 1:
        sizes = ndi.sum(person, labels, range(1, n + 1))
        person = labels == (1 + int(np.argmax(sizes)))
    soft = ndi.gaussian_filter(person.astype(float), 1.2)
    return np.clip(soft, 0.0, 1.0), person


def halftone(coverage, angle_deg, pitch, phase=(0.0, 0.0)):
    """Anti-aliased AM halftone. coverage in [0,1] -> ink amount in [0,1]."""
    h, w = coverage.shape
    yy, xx = np.mgrid[0:h, 0:w].astype(float)
    a = np.deg2rad(angle_deg)
    u = (xx * np.cos(a) + yy * np.sin(a)) + phase[0]
    v = (-xx * np.sin(a) + yy * np.cos(a)) + phase[1]
    k = 2.0 * np.pi / pitch
    spot = 0.5 * (np.cos(k * u) + np.cos(k * v))  # 1 at dot centres, -1 between
    # Map coverage -> threshold through the spot function's own distribution so
    # that requested coverage == printed area.
    g = np.linspace(0, pitch, 256, endpoint=False)
    gu, gv = np.meshgrid(g, g)
    ref = np.sort((0.5 * (np.cos(k * gu) + np.cos(k * gv))).ravel())
    c = np.clip(coverage, 0.0, 1.0)
    idx = np.clip(((1.0 - c) * (ref.size - 1)).astype(int), 0, ref.size - 1)
    thresh = ref[idx]
    # Signed distance (px) to the dot edge via the analytic gradient.
    grad = 0.5 * k * np.sqrt(np.sin(k * u) ** 2 + np.sin(k * v) ** 2)
    dist = (spot - thresh) / np.maximum(grad, 0.5 * k * 0.35)
    ink = smoothstep(-0.65, 0.65, dist)
    ink[c <= 0.004] = 0.0
    ink[c >= 0.996] = 1.0
    return ink


def shift(img, dx, dy):
    padded = np.pad(img, ((max(dy, 0), max(-dy, 0)), (max(dx, 0), max(-dx, 0))), mode="edge")
    h, w = img.shape
    y0 = max(-dy, 0)
    x0 = max(-dx, 0)
    return padded[y0:y0 + h, x0:x0 + w]


def main(src, dst):
    im = Image.open(src).convert("RGB")
    # Crop to 4:5 if needed, then upscale.
    w, h = im.size
    if abs(w / h - OUT_W / OUT_H) > 1e-3:
        if w / h > OUT_W / OUT_H:
            nw = round(h * OUT_W / OUT_H)
            im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
        else:
            nh = round(w * OUT_H / OUT_W)
            im = im.crop((0, 0, w, nh))
    im = im.resize((OUT_W, OUT_H), Image.LANCZOS)
    rgb = np.asarray(im).astype(float) / 255.0

    mask, hard = person_mask(rgb)

    # ---- tone for the blue plate -------------------------------------------
    lum = rgb @ np.array([0.299, 0.587, 0.114])
    # Local contrast boost so features survive the coarse screen.
    # Local contrast boost so features survive the coarse screen. The local
    # mean is taken over the person only, so the light wall doesn't halo edges.
    w_in = ndi.gaussian_filter(hard.astype(float), 9.0) + 1e-4
    local = ndi.gaussian_filter(lum * hard, 9.0) / w_in
    boost = 0.6 * hard * np.clip(4.0 * lum * (1.0 - lum), 0.0, 1.0)  # midtones only
    lum = np.clip(lum + boost * (lum - local), 0.0, 1.0)
    dark = 1.0 - lum
    # Contrast curve: shirt -> no dots, lit skin light dots, beard/suit/hair solid.
    t = np.clip((dark - TONE_LO) / (TONE_HI - TONE_LO), 0.0, 1.0)
    blue_cov = t ** TONE_GAMMA
    blue_cov = ndi.gaussian_filter(blue_cov, 0.8)
    # Blue only inside the person (1 px dilation leaves a hair-thin rim).
    rim = ndi.gaussian_filter(ndi.binary_dilation(hard, iterations=1).astype(float), 0.8)
    blue_cov = blue_cov * rim
    blue_ink = halftone(blue_cov, BLUE_ANGLE, PITCH)

    # ---- pink plate --------------------------------------------------------
    warmth = np.clip((rgb[..., 0] - rgb[..., 2] - 0.12) / 0.30, 0.0, 1.0)
    mid = np.clip(4.0 * lum * (1.0 - lum), 0.0, 1.0)
    skin_cov = PINK_SKIN_MAX * warmth * mid
    skin_cov = ndi.gaussian_filter(skin_cov, 2.0)
    pink_cov = (1.0 - mask) * 1.0 + mask * skin_cov
    pink_ink = halftone(pink_cov, PINK_ANGLE, PITCH * 0.95, phase=(1.3, 2.1))
    # Solid background stays solid (halftone of 1.0 is already 1.0); blend the
    # feathered edge so it isn't dotted.
    pink_ink = np.maximum(pink_ink, smoothstep(0.5, 1.0, 1.0 - mask))
    pink_ink = shift(pink_ink, *PINK_SHIFT)

    # ---- composite (multiply) ---------------------------------------------
    blue_layer = 1.0 - blue_ink[..., None] * (1.0 - BLUE)
    pink_layer = 1.0 - pink_ink[..., None] * (1.0 - PINK)
    out = PAPER[None, None, :] * pink_layer * blue_layer
    out = out * 255.0

    rng = np.random.default_rng(GRAIN_SEED)
    grain = ndi.gaussian_filter(rng.standard_normal((OUT_H, OUT_W)), GRAIN_SIGMA)
    grain = grain / (np.abs(grain).max() + 1e-6) * GRAIN_LEVELS
    out = np.clip(out + grain[..., None], 0, 255).round().astype(np.uint8)

    img = Image.fromarray(out, "RGB")
    pal = img.quantize(PALETTE_COLOURS, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    pal.save(dst, optimize=True)
    return mask


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit("usage: python scripts/riso-portrait.py <input.jpg> <output.png>")
    main(sys.argv[1], sys.argv[2])
