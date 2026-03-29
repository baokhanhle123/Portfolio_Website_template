import { test, expect } from "@playwright/test";

test.describe("Portfolio Template", () => {
  test("should load the page and display the navbar", async ({ page }) => {
    await page.goto("/");

    // Verify the page title
    await expect(page).toHaveTitle(/Portfolio/);

    // Verify the navbar is visible
    const navbar = page.locator("nav");
    await expect(navbar).toBeVisible();
  });

  test("should display the hero section", async ({ page }) => {
    await page.goto("/");

    const hero = page.locator("#hero");
    await expect(hero).toBeVisible();
  });

  test("should display the footer", async ({ page }) => {
    await page.goto("/");

    const footer = page.locator("footer");
    await expect(footer).toBeVisible();
  });
});
