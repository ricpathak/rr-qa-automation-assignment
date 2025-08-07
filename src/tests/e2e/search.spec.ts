import { test, expect } from '@playwright/test';
import logger from '../../utils/Logger';
import { HomePage } from '../../pages/HomePage';


test.describe('Search Input Functionality', () => {
  test.beforeEach(async ({ page }) => {
    try {
      const homePage = new HomePage(page);
      await homePage.navigate();
      logger.info('Navigated to homepage');
    } catch (error) {
      logger.error(`Error in beforeEach: ${error}`);
      await page.screenshot({ path: 'src\\bugsEvidence\\Search Input Functionality.png' });
      throw error;
    }
  });

  test('TC_Search_001: Search input is visible and has correct placeholder', async ({ page }) => {
    try {
      const searchInput = page.locator('input[name="search"]');
      await expect(searchInput).toBeVisible();
      await expect(searchInput).toHaveAttribute('placeholder', 'SEARCH');
      logger.info('Search input is visible and has correct placeholder');
    } catch (error) {
      logger.error(`Error in TC_Search_001: ${error}`);
      await page.screenshot({ path: 'src\\bugsEvidence\\TC_Search_001_error.png' });
      throw error;
    }
  });

  test('TC_Search_002: Typing in search input filters results', async ({ page }) => {
    try {
      const searchInput = page.locator('input[name="search"]');
      await searchInput.fill('Friends');
      await searchInput.press('Enter');
      logger.info('Typed "Friends" in search input');
      await page.waitForTimeout(500);
      const homePage = new HomePage(page);
      await homePage.waitForMovieGridLoad();
      const movieCount = await homePage.getMovieCount();
      expect(movieCount).toBeGreaterThan(0);
      console.log(`Number of movies found: ${movieCount}`);
      const movieCards = await homePage.getMovieCards();

      for (const card of movieCards) {
        try {
          const movieData = await card.getMovieData();
          const titles = movieData.title;
          console.log(`Movie title: ${titles}`);
          //expect(titles.toLowerCase().('friends')).toBe(true);
          expect(titles.toLowerCase()).toContain('friends');
        } catch (error) {
          logger.error(`Movie data validation failed: ${error}`);
          throw error;
        }
      }

      //const titles = await page.locator('div.grid.grid-cols-3 p.text-blue-500').allTextContents();
      
      logger.info('Search results filtered correctly for "Friends"');
    } catch (error) {
      logger.error(`Error in TC_Search_002: ${error}`);
      await page.screenshot({ path: 'src\\bugsEvidence\\TC_Search_002_error.png' });
      throw error;
    }
  });

  test('TC_Search_003: Search with gibberish returns no results', async ({ page }) => {
    try {
     const homePage = new HomePage(page);
      const searchInput = page.locator('input[name="search"]');
      await searchInput.fill('zzzzzzzzzzzzzzzzzzzzzz');
      await searchInput.press('Enter');
      logger.info('Typed gibberish in search input');
      await page.waitForTimeout(3000);
      const cardsCount = await page.locator('div.grid.grid-cols-3 > div.flex.flex-col.items-center').count();
      expect(cardsCount).toBe(0);
      logger.info('No results returned for gibberish search');
    } catch (error) {
      logger.error(`Error in TC_Search_003: ${error}`);
      await page.screenshot({ path: 'src\\bugsEvidence\\TC_Search_003_error.png' });
      throw error;
    }
  });

  test('TC_Search_004: Search input clears and resets results', async ({ page }) => {
    try {
      const searchInput = page.locator('input[name="search"]');
      await searchInput.fill('Friends');
      await searchInput.press('Enter');
      logger.info('Typed "Friends" in search input');
      await page.waitForTimeout(500);
      await searchInput.fill('');
      logger.info('Cleared search input');
      await page.waitForTimeout(500);
      const cardsCount = await page.locator('div.grid.grid-cols-3 > div.flex.flex-col.items-center').count();
      expect(cardsCount).toBeGreaterThan(0);
      logger.info('Results reset after clearing search input');
    } catch (error) {
      logger.error(`Error in TC_Search_004: ${error}`);
      await page.screenshot({ path: 'src\\bugsEvidence\\TC_Search_004_error.png' });
      throw error;
    }
  });
});


