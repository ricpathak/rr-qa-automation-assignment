import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import logger from "../../utils/Logger";


test.describe('Popular Page - UI Pagination (POM)', () => {
  test.beforeEach(async ({ page }) => {
    try {
      const homePage = new HomePage(page);
      await homePage.navigate();
    } catch (error) {
      logger.error(`Error in beforeEach: ${error}`);
      await page.screenshot({ path: 'src\\bugsEvidence\\Popular Page.png' });
      throw error;
    }
  });

  test('TC_Common_001: Next and Previous buttons', async ({ page }) => {
    try {
      const homePage = new HomePage(page);
      await homePage.clickNext();
      logger.info('Clicked Next');
      await homePage.validateCardsPresent();
      expect(await homePage.getActivePage()).toBe('2');

      await homePage.clickPrevious();
      logger.info('Clicked Previous');
      expect(await homePage.getActivePage()).toBe('1');
    } catch (error) {
      logger.error(`Error in TC_Common_001: ${error}`);
      await page.screenshot({ path: 'src\\bugsEvidence\\TC_Common_001_error.png' });
      throw error;
    }
  });

  test('TC_Common_002: Click specific page number', async ({ page }) => {
    try {
      const homePage = new HomePage(page);
      await homePage.clickPageNumber('3');
      logger.info('Clicked Page 3');
      expect(await homePage.getActivePage()).toBe('3');
    } catch (error) {
      logger.error(`Error in TC_Common_002: ${error}`);
      await page.screenshot({ path: 'src\\bugsEvidence\\TC_Common_002_error.png' });
      throw error;
    }
  });

  test('TC_Common_003: Click last page (edge case)', async ({ page }) => {
    try {
      const homePage = new HomePage(page);
      const lastPage = await homePage.page.locator('a[role="button"]').last();
      await lastPage.click();
      logger.info('Clicked Last Page');
      const cards = await homePage.movieGrid.count();
      expect(cards).toBe(0);
    } catch (error) {
      logger.error(`Error in TC_Common_003: ${error}`);
      await page.screenshot({ path: 'src\\bugsEvidence\\TC_Common_003_error.png' });
      throw error;
    }
  });
});