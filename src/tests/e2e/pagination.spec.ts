import { test, expect } from "@playwright/test";
import { HomePage } from "../../pages/HomePage";
import logger from "../../utils/Logger";

test.describe("Pagination Functionality", () => {
  test("TC_PAGINATION_001: Pagination Functionality", async ({ page }) => {
    try {
      logger.info("Navigating to homepage");
      const homePage = new HomePage(page);
      await homePage.navigate();
      await expect(page.locator("div.grid.grid-cols-3")).toBeVisible();

      logger.info("Asserting first page is active");
      const activePage = page.locator('li.selected a[aria-current="page"]');
      expect(await activePage.textContent()).toBe("1");

      logger.info("Storing initial movie titles");
      const initialTitles = await page
        .locator("div.grid.grid-cols-3 p.text-blue-500")
        .allTextContents();

      logger.info('Clicking "Next" pagination button');
      await page.locator('li.next a[role="button"]').click();
      await page.waitForLoadState("networkidle");

      logger.info("Asserting page number incremented");
      expect(await activePage.textContent()).toBe("2");

      logger.info("Asserting grid content changed");
      const nextTitles = await page
        .locator("div.grid.grid-cols-3 p.text-blue-500")
        .allTextContents();
      expect(nextTitles).not.toEqual(initialTitles);

      logger.info('Clicking "Previous" pagination button');
      await page.locator('li.previous a[role="button"]').click();
      await page.waitForLoadState("networkidle");
      expect(await activePage.textContent()).toBe("1");

      logger.info("Direct page selection: clicking page 3");
      await page.locator('li:has(a:has-text("3")) a').click();
      await page.waitForLoadState("networkidle");
      expect(await activePage.textContent()).toBe("3");

      logger.info("Navigating to last page");
      const lastPageNumber = await page
        .locator("li:not(.next):not(.previous):last-child a")
        .textContent();
      await page.locator(`li:has(a:has-text("${lastPageNumber}")) a`).click();
      await page.waitForLoadState("networkidle");
      if (!((await activePage.textContent()) === lastPageNumber)) {
        logger.error("Defect: Last page navigation failed");
        await page.screenshot({ path: `src\\bugsEvidence\\last-page-defect.png` });
        throw new Error("Last page navigation failed");
      }

      logger.info('Edge case: Clicking "Next" on last page');
      await page.locator('li.next a[role="button"]').click();
      expect(await activePage.textContent()).toBe(lastPageNumber);

      logger.info('Edge case: Clicking "Previous" on first page');
      await page.locator('li.selected a[aria-current="page"]').click(); // Go to first page
      await page.locator('li.previous a[role="button"]').click();
      expect(await activePage.textContent()).toBe("1");

      logger.info("Pagination test completed successfully");
    } catch (error) {
      logger.error(`Pagination test failed: ${error}`);
      await page.screenshot({ path: "src\\bugsEvidence\\pagination-error.png" });
      throw error;
    }
  });
});
