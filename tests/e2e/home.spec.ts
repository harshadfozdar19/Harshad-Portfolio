import { expect, test, type Locator } from "@playwright/test";
import { EMAIL, SECTION_IDS, horizontalOverflow, scrollThroughPage, settleAnimations } from "./helpers";

/**
 * Clicks until `assertion` holds. Guards against a click landing before React has
 * hydrated the control (the first click would then be a no-op).
 */
async function clickUntil(target: Locator, assertion: () => Promise<void>): Promise<void> {
  await expect(async () => {
    await target.click();
    await assertion();
  }).toPass({ timeout: 10_000 });
}

test.describe("home page", () => {
  test("renders one h1 and every section in order", async ({ page }) => {
    await page.goto("/");

    const h1 = page.locator("h1");
    await expect(h1).toHaveCount(1);
    await expect(h1).toContainText("Harshad");
    await expect(h1).toContainText("Fozdar");

    for (const id of SECTION_IDS) {
      const section = page.locator(`section#${id}`);
      await expect(section, `section #${id} exists`).toHaveCount(1);
      await expect(section.locator("h2").first(), `section #${id} has an h2`).toBeAttached();
    }

    const renderedIds = await page.locator("section[id]").evaluateAll((els) => els.map((el) => el.id));
    const known: readonly string[] = SECTION_IDS;
    expect(renderedIds.filter((id) => known.includes(id))).toEqual([...SECTION_IDS]);
  });

  test("has a skip link that is first in the tab order and targets main", async ({ page }) => {
    await page.goto("/");

    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toHaveAttribute("href", "#main");
    await expect(page.locator("main#main")).toHaveCount(1);

    await page.keyboard.press("Tab");
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
  });

  test("exposes a primary navigation landmark", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("navigation", { name: "Primary", includeHidden: true })).not.toHaveCount(0);
  });

  test("desktop nav scrolls to a section", async ({ page, isMobile }) => {
    test.skip(isMobile, "Inline nav links are desktop-only; mobile uses the menu");
    await page.goto("/");

    const nav = page.getByRole("navigation", { name: "Primary" });
    await expect(nav).toBeVisible();

    const projects = page.locator("#projects");
    await expect(projects).not.toBeInViewport();
    await nav.getByRole("link", { name: /projects/i }).click();
    await expect(projects).toBeInViewport();
  });

  test("mobile menu opens an overlay of links and closes on Escape", async ({ page, isMobile }) => {
    test.skip(!isMobile, "The menu button is only shown on small screens");
    await page.goto("/");

    const menuButton = page.getByRole("button", { name: /menu/i }).first();
    // Follow the button's aria-controls to its overlay; fall back to a dialog role.
    const controls = await menuButton.getAttribute("aria-controls");
    const menu = controls ? page.locator(`[id="${controls}"]`) : page.getByRole("dialog");
    await expect(menu).toBeHidden();

    await clickUntil(menuButton, () => expect(menu).toBeVisible({ timeout: 1_000 }));
    await expect(menu.getByRole("link", { name: /projects/i })).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
  });

  test("the hero portrait loads and can switch between print and photo", async ({ page }) => {
    await page.goto("/");
    const portrait = page.getByRole("img", { name: /portrait of harshad fozdar/i }).first();
    await expect(portrait).toBeVisible();
    await expect
      .poll(() => portrait.evaluate((img) => (img as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);

    const toggle = page.getByRole("button", { name: /see the (photo|print)/i }).first();
    test.skip((await toggle.count()) === 0, "No colour photo configured for this build");
    const before = await toggle.getAttribute("aria-pressed");
    await clickUntil(toggle, () =>
      expect(toggle).not.toHaveAttribute("aria-pressed", before ?? "", { timeout: 1_000 }),
    );
  });

  test("scroll effects play out and never leave content hidden", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-anim", "");
    expect(await page.locator("[data-ink]").count()).toBeGreaterThan(10);

    await scrollThroughPage(page);
    await settleAnimations(page);
    // Everything that animates in must end up "on" once the page has been scrolled through.
    await expect(page.locator("[data-ink]:not([data-ink-on])")).toHaveCount(0);
  });

  test("reduced motion shows every effect in its final state without animating", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.locator("html")).not.toHaveAttribute("data-anim", "");
  });

  test("every in-page link points at an element that exists", async ({ page }) => {
    await page.goto("/");
    const missing = await page.evaluate(() =>
      Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'))
        .map((a) => a.getAttribute("href")!.slice(1))
        .filter((id) => id && !document.getElementById(id)),
    );
    expect(missing).toEqual([]);
  });

  test.describe("contact", () => {
    test.use({ permissions: ["clipboard-read", "clipboard-write"] });

    test("links to the email address", async ({ page }) => {
      await page.goto("/");
      await expect(page.locator(`a[href^="mailto:${EMAIL}"]`).first()).toBeAttached();
    });

    test("copies the email address and confirms it", async ({ page }) => {
      await page.goto("/");

      const copy = page.getByRole("button", { name: /copy email/i }).first();
      await clickUntil(copy, () => expect(page.getByText(/copied/i).first()).toBeVisible({ timeout: 1_000 }));

      const clipboard = await page.evaluate(() => navigator.clipboard.readText());
      expect(clipboard).toContain(EMAIL);
    });
  });

  test("loads and scrolls without console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));

    await page.goto("/");
    await scrollThroughPage(page);
    await page.waitForLoadState("networkidle");

    expect(errors).toEqual([]);
  });

  test("never scrolls horizontally, down to 320px wide", async ({ page }) => {
    await page.goto("/");
    await scrollThroughPage(page);
    await settleAnimations(page);
    await expect
      .poll(() => horizontalOverflow(page), { message: "overflow at project viewport" })
      .toBeLessThanOrEqual(0);

    await page.setViewportSize({ width: 320, height: 720 });
    await scrollThroughPage(page);
    await settleAnimations(page);
    await expect
      .poll(() => horizontalOverflow(page), { message: "overflow at 320px" })
      .toBeLessThanOrEqual(0);
  });

  test("résumé links, when configured, serve a PDF", async ({ page, request }) => {
    await page.goto("/");
    const links = page.locator('a[download][href$=".pdf"]');
    // NEXT_PUBLIC_RESUME_URL="" hides the résumé links.
    test.skip((await links.count()) === 0, "No résumé configured for this build");

    const href = await links.first().getAttribute("href");
    expect(href).toBeTruthy();
    const response = await request.get(href!);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/pdf");
  });
});
