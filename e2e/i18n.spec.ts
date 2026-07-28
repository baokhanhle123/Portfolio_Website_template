import { test, expect, type Page } from "@playwright/test";

/**
 * Regression tests for the cookie-driven, server-rendered i18n.
 *
 * The bug these exist to catch: the hero is rendered by a Server Component, so
 * switching language on the client used to update <html lang> and the
 * client-rendered Navbar/Footer while leaving the hero in the previous
 * language until a full reload. The fix is the `router.refresh()` call in
 * `setLanguage` (context/LanguageContext.tsx), which re-renders Server
 * Components against the new cookie. Nothing about that is visible to the
 * build, the typecheck, the linter, or the smoke tests.
 */

const EN = {
  heroTitle: "Your Name",
  heroSubtitle: "Your tagline here",
  footerLinks: "Quick Links",
};

const VI = {
  heroTitle: "Tên của bạn",
  heroSubtitle: "Khẩu hiệu của bạn ở đây",
  footerLinks: "Liên kết nhanh",
};

/**
 * Clicks the EN/VI toggle on whichever viewport we are running.
 * Below 900px the desktop toggle is `display: none`, so the mobile menu has to
 * be opened first — which exercises the mobile path as a side effect.
 */
async function clickLanguageToggle(page: Page) {
  const toggles = page.getByRole("button", { name: /toggle language/i });

  if (!(await toggles.first().isVisible())) {
    await page.getByRole("button", { name: /open menu/i }).click();
  }

  await toggles.filter({ visible: true }).first().click();
}

/** Reads raw DOM text, so assertions are not affected by CSS text-transform. */
async function textOf(page: Page, selector: string) {
  return (await page.locator(selector).first().textContent())?.trim();
}

test.describe("i18n — client behaviour", () => {
  test("defaults to English when no cookie is set", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    expect(await textOf(page, "#hero h1")).toBe(EN.heroTitle);
    expect(await textOf(page, "#hero p")).toBe(EN.heroSubtitle);
  });

  test("toggling updates server-rendered content without a reload", async ({ page }) => {
    await page.goto("/");
    expect(await textOf(page, "#hero h1")).toBe(EN.heroTitle);

    await clickLanguageToggle(page);

    await expect(page.locator("html")).toHaveAttribute("lang", "vi");

    // The hero comes from a Server Component. Without router.refresh() these
    // three stay English while <html lang> and the footer flip — that is the
    // exact regression being guarded.
    await expect
      .poll(() => textOf(page, "#hero h1"), { message: "server-rendered hero title" })
      .toBe(VI.heroTitle);
    expect(await textOf(page, "#hero p")).toBe(VI.heroSubtitle);
    expect(await textOf(page, "footer h4")).toBe(VI.footerLinks);
  });

  test("persists the choice in a cookie and survives a reload", async ({ page }) => {
    await page.goto("/");
    await clickLanguageToggle(page);
    await expect(page.locator("html")).toHaveAttribute("lang", "vi");

    const cookie = (await page.context().cookies()).find(
      (c) => c.name === "portfolio-language"
    );
    expect(cookie?.value).toBe("vi");
    expect(cookie?.path).toBe("/");

    await page.reload();

    await expect(page.locator("html")).toHaveAttribute("lang", "vi");
    expect(await textOf(page, "#hero h1")).toBe(VI.heroTitle);
  });

  test("toggles back to English", async ({ page }) => {
    await page.goto("/");
    await clickLanguageToggle(page);
    await expect(page.locator("html")).toHaveAttribute("lang", "vi");

    await clickLanguageToggle(page);

    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect
      .poll(() => textOf(page, "#hero h1"))
      .toBe(EN.heroTitle);
  });
});

test.describe("i18n — server rendering", () => {
  test("serves Vietnamese in the raw HTML, not after hydration", async ({ request }) => {
    const response = await request.get("/", {
      headers: { cookie: "portfolio-language=vi" },
    });
    const html = await response.text();

    expect(response.status()).toBe(200);
    expect(html).toContain('lang="vi"');
    // Proves the copy is server-rendered rather than swapped in on the client.
    expect(html).toContain(VI.heroSubtitle);
    expect(html).not.toContain(EN.heroSubtitle);
  });

  test("serves English by default", async ({ request }) => {
    const response = await request.get("/");
    const html = await response.text();

    expect(html).toContain('lang="en"');
    expect(html).toContain(EN.heroSubtitle);
    expect(html).not.toContain(VI.heroSubtitle);
  });

  // Covers resolveLanguage() in constants/i18n.ts: an untrusted cookie value
  // must never reach <html lang> or crash the render.
  for (const value of ["zz", "VI", "../../etc/passwd", "en; DROP TABLE", ""]) {
    test(`falls back to English for cookie value ${JSON.stringify(value)}`, async ({
      request,
    }) => {
      const response = await request.get("/", {
        headers: { cookie: `portfolio-language=${value}` },
      });

      expect(response.status()).toBe(200);
      expect(await response.text()).toContain('lang="en"');
    });
  }
});
