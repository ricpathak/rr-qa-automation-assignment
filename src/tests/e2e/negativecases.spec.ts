import { test, expect, request as playwrightRequest } from "@playwright/test";

const API_KEY = process.env.API_KEY;
const API_BASE_URL = process.env.API_BASE_URL;
const BASE_URL = process.env.BASE_URL;
test.describe("Negative Test Cases", () => {
  test("TC_Negative_001: Accessing page using slug (e.g., /popular) should not load movies", async ({
    page,
  }) => {
    await page.goto(`${BASE_URL}\popular`);
    // Expect movie grid not visible or error message present
    const gridVisible = await page
      .locator("div.grid.grid-cols-3")
      .isVisible()
      .catch(() => false);
    expect(gridVisible).toBe(false);
    const errorVisible = await page
      .getByText("page not found")
      .isVisible()
      .catch(() => false);
    expect(errorVisible).toBe(true);
  });

  test("TC_Negative_002: Refreshing page with slug should not load movies", async ({ page }) => {
    await page.goto(`${BASE_URL}\popular`);
    await page.reload();
    const gridVisible = await page
      .locator("div.grid.grid-cols-3")
      .isVisible()
      .catch(() => false);
    expect(gridVisible).toBe(false);
    const errorVisible = await page
      .getByText("page not found")
      .isVisible()
      .catch(() => false);
    expect(errorVisible).toBe(true);
  });

  test("TC_Negative_003: Pagination: Last few pages may not function properly", async ({
    page,
  }) => {
    await page.goto(`${BASE_URL}`);
    // Try to click last page number
    const lastPageNumber = await page
      .locator("li:not(.next):not(.previous):last-child a")
      .textContent();
    await page.locator(`li:has(a:has-text("${lastPageNumber}")) a`).click();
    await page.waitForTimeout(1000);
    // Assert defect if grid not loaded
    const gridVisible = await page
      .locator("div.grid.grid-cols-3")
      .isVisible()
      .catch(() => false);
    if (!gridVisible) {
      console.error("Defect: Last page navigation failed");
      await page.screenshot({ path: "last-page-defect.png" });
    }
    expect(gridVisible).toBe(true);
  });

  test("TC_Negative_004: API: Invalid API key should return error", async () => {
    const apiContext = await playwrightRequest.newContext();
    const response = await apiContext.get(
      `${API_BASE_URL}/tv/popular?page=1&api_key=INVALID_KEY`
    );
    expect(response.ok()).toBeFalsy();
    expect(response.status()).toBe(401);
    await apiContext.dispose();
  });

  test("TC_Negative_005: API: Invalid endpoint should return 404", async () => {
    const apiContext = await playwrightRequest.newContext();
    const response = await apiContext.get(
      `${API_BASE_URL}/tv/unknown_endpoint?page=1&api_key=${API_KEY}`
    );
    expect(response.ok()).toBeFalsy();
    expect(response.status()).toBe(404);
    await apiContext.dispose();
  });

  test("TC_Negative_006: Search: No results for gibberish query", async () => {
    const apiContext = await playwrightRequest.newContext();
    const response = await apiContext.get(
      `${API_BASE_URL}/search/movie?query=zzzzzzzzzzzzzzzzzzzzzzzzzzzzzz&page=1&api_key=${API_KEY}`
    );
    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(Array.isArray(data.results)).toBe(true);
    expect(data.results.length).toBe(0);
    await apiContext.dispose();
  });

  test("TC_Negative_007: UI: Try to select a genre that does not exist", async ({ page }) => {
    await page.goto(`${BASE_URL}`);
    //await page.locator('#react-select-3-input').click();
    await page.locator("#react-select-3-input").fill("NonExistentGenre");
    await page.locator("#react-select-3-input").press("Enter");
    await page.waitForTimeout(500);
    const optionExists = await page
      .locator('div[role="option"]', { hasText: "NonExistentGenre" })
      .isVisible()
      .catch(() => false);
    expect(optionExists).toBe(false);
  });
});
