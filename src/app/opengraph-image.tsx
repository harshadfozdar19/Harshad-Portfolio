import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile, stats } from "@/content/profile";

/*
 * Social card in the "Two-Ink Riso" style: a paper poster with a pink sun, the halftone portrait
 * and the name printed out of register. Rendered once at build time.
 * Fonts are read from the local @fontsource/archivo package, so generating the image never touches
 * the network. Satori accepts ttf/otf/woff, not woff2, and has no width axis (normal-width Archivo).
 * Next.js reuses this image for `twitter:image` when no twitter-image file exists.
 */

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontFile = (file: string) =>
  readFile(join(process.cwd(), "node_modules", "@fontsource", "archivo", "files", file));

/** The halftone portrait, if it exists locally. A missing or remote file just leaves it out. */
async function loadPortrait(): Promise<string | null> {
  if (!profile.photoPrint || !profile.photoPrint.startsWith("/")) return null;
  try {
    const data = await readFile(join(process.cwd(), "public", profile.photoPrint), "base64");
    return `data:image/png;base64,${data}`;
  } catch {
    return null;
  }
}

const [black, bold, portrait] = await Promise.all([
  fontFile("archivo-latin-900-normal.woff"),
  fontFile("archivo-latin-700-normal.woff"),
  loadPortrait(),
]);

const color = {
  paper: "#f6f4ef",
  ink: "#1c2754",
  ink2: "#3a4470",
  blue: "#3255a4",
  pink: "#ff48b0",
  yellow: "#ffe800",
};

const PORTRAIT = { width: 420, height: 525 };
const MISREG = 6;

const commits = stats[0]?.value ?? "330+";
const products = stats[1]?.value ?? "4";

/** One ink of the name: two stacked lines. */
function NameInk({ fill }: { fill: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", color: fill }}>
      <div style={{ display: "flex" }}>{profile.firstName.toUpperCase()}</div>
      <div style={{ display: "flex" }}>{profile.lastName.toUpperCase()}</div>
    </div>
  );
}

export default function Image() {
  const textWidth = portrait ? 600 : 1000;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        overflow: "hidden",
        background: color.paper,
        color: color.ink,
        fontFamily: "Archivo",
      }}
    >
      {/* Pink sun, bottom left */}
      <div
        style={{
          position: "absolute",
          left: -180,
          bottom: -330,
          width: 540,
          height: 540,
          borderRadius: 270,
          background: color.pink,
        }}
      />

      {/* Portrait: blue plate behind, halftone print on top */}
      {portrait ? (
        <div
          style={{
            position: "absolute",
            right: 58,
            top: 66,
            width: PORTRAIT.width,
            height: PORTRAIT.height,
            background: color.blue,
          }}
        />
      ) : null}
      {portrait ? (
        // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- Satori renders plain <img>; the card's alt is exported above.
        <img
          src={portrait}
          width={PORTRAIT.width}
          height={PORTRAIT.height}
          style={{ position: "absolute", right: 72, top: 52, objectFit: "cover" }}
        />
      ) : null}

      {/* Text column */}
      <div
        style={{
          position: "absolute",
          left: 72,
          top: 60,
          width: textWidth,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: color.ink2,
          }}
        >
          <div style={{ display: "flex", width: 14, height: 14, marginRight: 14, background: color.pink }} />
          {profile.location}
        </div>

        {/* Name, printed twice: pink plate offset behind the blue */}
        <div
          style={{
            display: "flex",
            position: "relative",
            marginTop: 26,
            fontSize: 116,
            fontWeight: 900,
            lineHeight: 0.92,
            letterSpacing: -3,
          }}
        >
          <div style={{ display: "flex", position: "absolute", left: MISREG, top: MISREG }}>
            <NameInk fill={color.pink} />
          </div>
          <NameInk fill={color.blue} />
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 26,
            maxWidth: 560,
            flexDirection: "column",
            fontSize: 34,
            fontWeight: 700,
            lineHeight: 1.2,
            color: color.ink,
          }}
        >
          <div style={{ display: "flex" }}>{`${profile.roleParts[0]} &`}</div>
          <div style={{ display: "flex" }}>{profile.roleParts[1]}</div>
        </div>

        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            marginTop: 34,
            padding: "12px 22px 14px",
            background: color.yellow,
            color: color.ink,
            fontSize: 30,
            fontWeight: 900,
            transform: "rotate(-3deg)",
          }}
        >
          {`${commits} commits · ${products} products`}
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Archivo", data: black, style: "normal", weight: 900 },
        { name: "Archivo", data: bold, style: "normal", weight: 700 },
      ],
    },
  );
}
