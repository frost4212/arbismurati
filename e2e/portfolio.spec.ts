import { expect, test } from "@playwright/test";
import axe from "axe-core";

test("navigates from the introduction to project and contact details", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Arbis Murati — Software development student");
  const nav = page.getByRole("navigation", { name: "Primary navigation" });
  await expect(nav).toBeVisible();
  await expect(nav.getByRole("link")).toHaveText(["Work", "About", "Contact"]);
  await expect(page.locator('a[href^="/resume"]')).toHaveCount(0);

  await page.getByRole("link", { name: "Explore my work" }).click();
  await expect(page).toHaveURL(/#work$/);
  const tracker = page.getByRole("article", { name: "Internship Tracker" });
  const notes = tracker.getByText("Implementation notes");
  await notes.focus();
  await page.keyboard.press("Enter");
  await expect(tracker.getByText(/Express endpoint/)).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(tracker.getByText(/Express endpoint/)).toBeHidden();

  const contact = nav.getByRole("link", { name: "Contact" });
  await contact.click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(contact).toHaveAttribute("aria-current", "location");
  await expect(page.getByRole("link", { name: "arbismurati018@gmail.com" })).toHaveAttribute(
    "href",
    "mailto:arbismurati018@gmail.com",
  );
});

test("fits the viewport, loads project screenshots, and passes browser accessibility checks", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const dimensions = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
  const screenshots = page.getByRole("img");
  await expect(screenshots).toHaveCount(4);
  for (const screenshot of await screenshots.all()) {
    await screenshot.scrollIntoViewIfNeeded();
    await expect.poll(() => screenshot.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  }
  await page.addScriptTag({ content: axe.source });
  const results = await page.evaluate(async () => window.axe.run());
  expect(results.violations).toEqual([]);
});

test("retired résumé URLs return 404", async ({ page }) => {
  for (const path of ["/resume/", "/resume/arbis-murati-resume.pdf"]) {
    const response = await page.request.get(path);
    expect(response.status()).toBe(404);
  }
});

test("publishes consistent metadata and crawler files", async ({ page }) => {
  const path = "/";
  await page.goto(path);
  const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
  expect(canonical).toBeTruthy();
  const url = new URL(canonical!);
  expect(url.protocol).toBe("https:");
  expect(url.pathname.endsWith("/")).toBe(true);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", url.href);
  const graphImage = await page.locator('meta[property="og:image"]').getAttribute("content");
  expect(graphImage).toBeTruthy();
  const imageUrl = new URL(graphImage!);
  expect(imageUrl.href).toBe(new URL("social/portfolio.png", url).href);
  const image = await page.request.get("/social/portfolio.png");
  expect(image.ok()).toBe(true);
  expect(image.headers()["content-type"]).toContain("image/png");
  const profile = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(profile["@type"]).toBe("ProfilePage");
  expect(profile.mainEntity.name).toBe("Arbis Murati");
  const sitemap = await page.request.get("/sitemap.xml");
  expect(sitemap.headers()["content-type"]).toContain("xml");
  const xml = await sitemap.text();
  expect(xml.match(/<loc>[^<]+<\/loc>/g)).toEqual([`<loc>${url.href}</loc>`]);
  const robots = await page.request.get("/robots.txt");
  expect(await robots.text()).toContain(`Sitemap: ${new URL("sitemap.xml", url).href}`);
  const missing = await page.goto("/missing-portfolio-page");
  expect(missing?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
});

test("plays the Tracker walkthrough in scroll order", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Try the walkthrough").click();
  const walkthrough = page.getByRole("region", { name: "Internship Tracker walkthrough" });
  const start = await walkthrough.evaluate((element) =>
    window.scrollY + element.getBoundingClientRect().top - window.innerHeight * 0.76,
  );
  await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), start);
  await expect(walkthrough.getByRole("button", { name: "Search" })).toHaveAttribute("aria-pressed", "true");
  await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), start + 72);
  await expect(walkthrough.getByRole("button", { name: "Shortlist" })).toHaveAttribute("aria-pressed", "true");
  await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), start + 150);
  await expect(walkthrough.getByText("Applied", { exact: true })).toBeVisible();
});

test("keeps the walkthrough operable without scroll motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
  await expect(page.getByRole("link", { name: "Explore my work" })).toHaveCSS("transition-duration", "0s");

  await page.getByText("Try the walkthrough").click();
  const walkthrough = page.getByRole("region", { name: "Internship Tracker walkthrough" });
  const search = walkthrough.getByRole("button", { name: "Search" });
  await walkthrough.scrollIntoViewIfNeeded();
  await expect(search).toHaveAttribute("aria-pressed", "true");
  const track = walkthrough.getByRole("button", { name: "Track" });
  await track.focus();
  await page.keyboard.press("Enter");
  await expect(track).toHaveAttribute("aria-pressed", "true");
  await expect(walkthrough.getByText("Applied", { exact: true })).toBeVisible();
  await expect(walkthrough.locator(".walkthrough-listing")).toHaveCSS("transition-duration", "0s");
});
