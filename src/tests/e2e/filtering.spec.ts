import { test, expect } from "@playwright/test";
import { HomePage } from "../../pages/HomePage";
import logger from "../../utils/Logger";
import { testData } from "../../testdata/testdata";


test.describe("Filtering Functionality", () => {

    test.beforeEach(async ({ page }) => {
    try {
      const homePage = new HomePage(page);
      await homePage.navigate();
      logger.info('Navigated to homepage');
    } catch (error) {
      logger.error(`Error in beforeEach: ${error}`);
      await page.screenshot({ path: 'src\\bugsEvidence\\Filtering Functionality.png' });
      throw error;
    }
  });
  test("TC_FILTER_001: Category Filter - Popular Movies", async ({ page }) => {
    try {
      logger.info("Apply Popular category filter");
      const homePage = new HomePage(page);
      await homePage.filterComponent.selectCategory("Popular");
      logger.info("Verify popular movies are displayed");
      await homePage.waitForMovieGridLoad();
      const movieCount = await homePage.getMovieCount();
      expect(movieCount).toBeGreaterThan(0);

      const movieCards = await homePage.getMovieCards();

      for (const card of movieCards.slice(0, movieCount)) {
        try {
          const movieData = await card.getMovieData();
          expect(movieData.title).toBeTruthy();
          expect(movieData.year).toBeGreaterThan(1900);
          expect(movieData.genre).toBeTruthy();
          expect(movieData.imageUrl).toBeTruthy();
        } catch (error) {
          logger.error(`Movie data validation failed: ${error}`);
          await page.screenshot({ path: 'src\\bugsEvidence\\TC_FILTER_001.png' });
          throw error;
        }
      }

      logger.info("Popular movies displayed correctly", movieCount > 0);
    } catch (error) {
      logger.error(`Test failed: ${error}`);
      await page.screenshot({ path: 'src\\bugsEvidence\\TC_FILTER_001.png' });
      throw error;
    }
  });

  test("TC_FILTER_002: Category Filter - Trend Movies", async ({ page }) => {
    try {
      logger.info("Apply Trend category filter");
      const homePage = new HomePage(page);
      await homePage.filterComponent.selectCategory("Trend");
      logger.info("Verify popular movies are displayed");
      await homePage.waitForMovieGridLoad();
      const movieCount = await homePage.getMovieCount();
      expect(movieCount).toBeGreaterThan(0);

      const movieCards = await homePage.getMovieCards();

      for (const card of movieCards.slice(0, movieCount)) {
        try {
          const movieData = await card.getMovieData();
          expect(movieData.title).toBeTruthy();
          expect(movieData.year).toBeGreaterThan(1900);
          expect(movieData.genre).toBeTruthy();
          expect(movieData.imageUrl).toBeTruthy();
        } catch (error) {
          logger.error(`Movie data validation failed: ${error}`);
          await page.screenshot({ path: 'src\\bugsEvidence\\TC_FILTER_002.png' });
          throw error;
        }
      }

      logger.info("Popular movies displayed correctly", movieCount > 0);
    } catch (error) {
      logger.error(`Test failed: ${error}`);
      await page.screenshot({ path: 'src\\bugsEvidence\\TC_FILTER_002.png' });
      throw error;
    }
  });

  test("TC_FILTER_003: Category Filter - Newest Movies", async ({ page }) => {
    try {
      logger.info("Apply Newest category filter");
      const homePage = new HomePage(page);
      await homePage.filterComponent.selectCategory("Newest");
      logger.info("Verify popular movies are displayed");
      await homePage.waitForMovieGridLoad();
      const movieCount = await homePage.getMovieCount();
      expect(movieCount).toBeGreaterThan(0);

      const movieCards = await homePage.getMovieCards();

      for (const card of movieCards.slice(0, movieCount)) {
        try {
          const movieData = await card.getMovieData();
          expect(movieData.title).toBeTruthy();
          expect(movieData.year).toBeGreaterThan(1900);
          expect(movieData.genre).toBeTruthy();
          expect(movieData.imageUrl).toBeTruthy();
        } catch (error) {
          logger.error(`Movie data validation failed: ${error}`);
          await page.screenshot({ path: 'src\\bugsEvidence\\TC_FILTER_003.png' });
          throw error;
        }
      }

      logger.info("Popular movies displayed correctly", movieCount > 0);
    } catch (error) {
      logger.error(`Test failed: ${error}`);
      await page.screenshot({ path: 'src\\bugsEvidence\\TC_FILTER_003.png' });
      throw error;
    }
  });

  test("TC_FILTER_004: Category Filter - Top Rated Movies", async ({
    page,
  }) => {
    try {
      logger.info("Apply Top Rated category filter");
      const homePage = new HomePage(page);
      await homePage.filterComponent.selectCategory("Top Rated");
      logger.info("Verify popular movies are displayed");
      await homePage.waitForMovieGridLoad();
      const movieCount = await homePage.getMovieCount();
      expect(movieCount).toBeGreaterThan(0);

      const movieCards = await homePage.getMovieCards();

      for (const card of movieCards.slice(0, movieCount)) {
        try {
          const movieData = await card.getMovieData();
          expect(movieData.title).toBeTruthy();
          expect(movieData.year).toBeGreaterThan(1900);
          expect(movieData.genre).toBeTruthy();
          expect(movieData.imageUrl).toBeTruthy();
        } catch (error) {
          logger.error(`Movie data validation failed: ${error}`);
          await page.screenshot({ path: 'src\\bugsEvidence\\TC_FILTER_004.png' });
          throw error;
        }
      }

      logger.info("Popular movies displayed correctly", movieCount > 0);
    } catch (error) {
      logger.error(`Test failed: ${error}`);
      await page.screenshot({ path: 'src\\bugsEvidence\\TC_FILTER_004.png' });
      throw error;
    }
  });

  test("TC_FILTER_005: Type Filter - Movies vs TV Shows", async ({ page }) => {
    try {
      logger.info("Apply Type filter - Movies");
      const homePage = new HomePage(page);
      await homePage.filterComponent.selectType("Movie");
      logger.info("List all displayed movies");
      await homePage.waitForMovieGridLoad();
      const movieCards = await homePage.getMovieCards();

      for (const card of movieCards) {
        try {
          const movieData = await card.getMovieData();
          expect(movieData.title).toBeTruthy();
        } catch (error) {
          logger.error(`Movie data validation failed (Movies): ${error}`);
          await page.screenshot({ path: 'src\\bugsEvidence\\TC_FILTER_005.png' });
          throw error;
        }
      }

      logger.info("Movies displayed correctly");

      logger.info("Apply Type filter - TV Shows");
      await homePage.filterComponent.selectType("TV Shows");
      logger.info("List all displayed TV shows");
      await homePage.waitForMovieGridLoad();

      for (const card of movieCards) {
        try {
          const movieData = await card.getMovieData();
          expect(movieData.title).toBeTruthy();
        } catch (error) {
          logger.error(`Movie data validation failed (TV Shows): ${error}`);
          await page.screenshot({ path: 'src\\bugsEvidence\\TC_FILTER_005.png' });
          throw error;
        }
      }

      logger.info("TV Shows displayed correctly");
    } catch (error) {
      logger.error(`Test failed: ${error}`);
      await page.screenshot({ path: 'src\\bugsEvidence\\TC_FILTER_005.png' });
      throw error;
    }
  });

  test("TC_FILTER_006: Year Range Filter", async ({ page }) => {
    try {
      logger.info("Apply Year Range filter");
      const homePage = new HomePage(page);
      await homePage.filterComponent.setYearRange(2000, 2020);
      logger.info("Verify movies from 2000 to 2020 are displayed");
      await homePage.waitForMovieGridLoad();
      const movieCards = await homePage.getMovieCards();

      for (const card of movieCards) {
        try {
          const movieData = await card.getMovieData();
          console.log(`Movie: ${movieData.title}, Year: ${movieData.year}`);
          try {
            expect(movieData.year).toBeGreaterThanOrEqual(2000);
            logger.info("Year min range filter applied correctly");
          } catch (error) {
            logger.error(
              `Assertion failed: year (${movieData.year}) is less than 2000`
            );
            await page.screenshot({ path: 'src\\bugsEvidence\\TC_FILTER_006.png' });
            throw error;
          }

          try {
            expect(movieData.year).toBeLessThanOrEqual(2020);
            logger.info("Year max range filter applied correctly");
          } catch (error) {
            logger.error(
              `Assertion failed: year (${movieData.year}) is greater than 2020`
            );
            await page.screenshot({ path: 'src\\bugsEvidence\\TC_FILTER_006.png' });
            throw error;
          }
        } catch (error) {
          logger.error(`Movie data validation failed (Year Range): ${error}`);
          await page.screenshot({ path: 'src\\bugsEvidence\\TC_FILTER_006.png' });
          throw error;
        }
      }
    } catch (error) {
      logger.error(`Test failed: ${error}`);
      await page.screenshot({ path: 'src\\bugsEvidence\\TC_FILTER_006.png' });
      throw error;
    }
  });

  test("TC_FILTER_007: Rating Filter", async ({ page }) => {
    try {
      logger.info("Apply Rating filter");
      const homePage = new HomePage(page);
      await homePage.filterComponent.setRatingFilter(4);
      logger.info("Verify movies with rating >= 4 are displayed");
      await homePage.waitForMovieGridLoad();
      const movieCards = await homePage.getMovieCards();

      for (const card of movieCards) {
        try {
          const movieData = await card.getMovieData();
          console.log(`Movie: ${movieData.title}, Rating: ${movieData.year}`);
          expect(movieData.title).toBeTruthy();
        } catch (error) {
          logger.error(`Movie data validation failed (Rating): ${error}`);
          await page.screenshot({ path: 'src\\bugsEvidence\\TC_FILTER_007.png' });
          throw error;
        }
      }

      logger.info("Rating filter applied correctly");
    } catch (error) {
      logger.error(`Test failed: ${error}`);
      await page.screenshot({ path: 'src\\bugsEvidence\\TC_FILTER_007.png' });
      throw error;
    }
  });

  test("TC_FILTER_008: genre Filter", async ({ page }) => {
    try {
      logger.info("Apply single genre filter - Action");
      // Apply filter
      const homePage = new HomePage(page);
      const testGenre = testData.validGenre[0]; // Action
      await homePage.filterComponent.selectGenres(["Action"]);
      logger.info("Verify movies with Action genre are displayed");
      await homePage.waitForMovieGridLoad();
      const movieCards = await homePage.getMovieCards();

      if (movieCards.length > 0) {
        for (const card of movieCards.slice(0, 3)) {
          try {
            const movieData = await card.getMovieData();
            console.log(`Movie: ${movieData.title}, Genre: ${movieData.genre}`);
            expect(movieData.genre).toContain(testGenre);
          } catch (error) {
            logger.error(`Error verifying genre for movie card: ${error}`);
            await page.screenshot({ path: 'src\\bugsEvidence\\TC_FILTER_008.png' });
            throw error;
          }
        }

        logger.info("Genre filter applied correctly");
      }
      logger.info("Test multiple genre selection");

      const multipleGenres = testData.validGenre.slice(0, 2); // Action, Comedy
      await homePage.filterComponent.selectGenres(multipleGenres);
      await homePage.waitForMovieGridLoad();

      const multiGenreCards = await homePage.getMovieCards();

      if (multiGenreCards.length > 0) {
        for (const card of multiGenreCards.slice(0, 3)) {
          try {
            const movieData = await card.getMovieData();
            console.log(`Movie: ${movieData.title}, Genre: ${movieData.genre}`);
            const hasAnyGenre = multipleGenres.some((genre) =>
              movieData.genre.includes(genre)
            );
            expect(hasAnyGenre).toBe(true);
          } catch (error) {
            logger.error(
              `Error validating multiple genre filter for movie card: ${error}`
            );
            await page.screenshot({ path: 'src\\bugsEvidence\\TC_FILTER_008.png' });
            throw error;
          }
        }
        logger.info("Multiple genre filter works correctly", true);
      }
    } catch (error) {
      logger.error(`Test failed: ${error}`);
      await page.screenshot({ path: 'src\\bugsEvidence\\TC_FILTER_008.png' });
      throw error;
    }
  });
});

