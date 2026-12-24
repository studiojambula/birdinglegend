import { test, expect } from "@playwright/test";

for (const width of [390, 640, 768, 1024, 1440]) {
  test(`homepage at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    const styles = [];
    page.on("response", (response) => {
      if (/\/style(?:-[\w-]+)?\.css(?:\?|$)/.test(response.url())) styles.push(response.url());
    });
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "the best place for birdwatching" })).toBeVisible();
    await expect(page.locator(".home-hero")).toHaveCSS("height", "900px");
    await expect(page.locator(".hero-title")).toHaveCSS("font-size", "30px");
    await expect(page.locator(".support-link-wrap")).toHaveCSS("display", width >= 768 ? "block" : "none");
    const toggle = page.locator("#menu-toggle");
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("#side-menu")).toHaveJSProperty("inert", false);
    await expect(page.locator("#menu-icon")).toHaveAttribute("src", /hamburger-open-white/);
    await page.keyboard.press("Escape");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle).toBeFocused();
    await expect(page.locator("#side-menu")).toHaveJSProperty("inert", true);
    await toggle.click();
    await page.locator("#menu-overlay").click({ position: { x: width < 768 ? 5 : 500, y: 200 } });
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await page.locator(".site-footer").scrollIntoViewIfNeeded();
    await expect(page.locator(".footer-grid")).toHaveCSS("grid-template-columns",
      width >= 1024 ? /[\d.]+px [\d.]+px [\d.]+px/ : width >= 640 ? /[\d.]+px [\d.]+px/ : /^[\d.]+px$/);
    await page.locator(".footer-link").first().hover();
    await expect(page.locator(".footer-link").first().locator(".footer-underline")).toHaveCSS("opacity", "1");
    expect(styles).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("legacy pages retain their navigation and Tailwind styles", async ({ page }) => {
  for (const path of ["/about/", "/life-list/"]) {
    await page.goto(path);
    await expect(page.locator("#menu-toggle")).toBeVisible();
    await expect(page.locator("#side-menu")).toHaveCSS("position", "fixed");
    await page.locator("#menu-toggle").click();
    await expect(page.locator("#side-menu")).toHaveAttribute("data-open", "");
    await page.keyboard.press("Escape");
    await expect(page.locator("#menu-toggle")).toHaveAttribute("aria-expanded", "false");
  }
});
