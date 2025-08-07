import { Page, Locator, expect } from '@playwright/test';
import { FilterComponent } from '../components/FilterComponent';
import { MovieCard } from '../components/MovieCards';
import logger from '../utils/Logger';

export class HomePage{
  
  // Page elements
  readonly page: Page;
  readonly movieGrid: Locator;
  private readonly loadingSpinner: Locator;
  private readonly errorMessage: Locator;
  private readonly resultsCount: Locator;
  private readonly searchInput: Locator;
  private readonly nextButton: Locator;
  private readonly previousButton: Locator;
  private readonly pageButton: Locator;
  private readonly activePage: Locator;

  // Components
  readonly filterComponent: FilterComponent;

  constructor(page: Page) {
    // Initialize locators for the elements on the home pageawait page.getByRole('textbox', { name: 'SEARCH' }).press('Enter');
    this.page = page;
    this.movieGrid = page.locator('div.grid.grid-cols-3,.movies-grid, .results-grid, .movie-list, [data-testid="movies-grid"], .row').first();
    this.loadingSpinner = page.locator('.loading-spinner');
    this.errorMessage = page.locator('.error-message');
    this.resultsCount = page.locator('.results-count');
    this.searchInput = page.locator('input[name="search"]');
    this.previousButton = page.getByRole('button', { name: 'Previous' });
    this.nextButton = page.getByRole('button', { name: 'next' });
    this.pageButton = page.locator('.pagination-button');
    this.activePage = page.locator('li.selected a[aria-current="page"]'); // page.locator('.pagination .active');
    // Initialize components
    this.filterComponent = new FilterComponent(page);
    
  }


    async navigate() {
    await this.page.goto('https://tmdb-discover.surge.sh/');
  }

  async clickNext() {
    await this.nextButton.click();
  }

  async clickPrevious() {
    await this.previousButton.click();
  }

  async clickPageNumber(num: string) {
    //await this.page.locator(`.pagination button:has-text("${num}")`).click();
    await this.page.locator('a[role="button"]', { hasText: num }).click();
  }

  async getActivePage() {
    return this.activePage.textContent();
  }

  async validateCardsPresent() {
    //await expect(this.movieGrid).toHaveCountGreaterThan(0);
  }

   async waitForMovieGridLoad(): Promise<void> {
    logger.info('Waiting for movie grid to load');
    //this.page.pause(); // Pause for debugging
    await this.page.waitForSelector('div.grid.grid-cols-3', { state: 'visible' });
    await this.loadingSpinner.waitFor({ state: 'hidden', timeout: 10000 });
    const numberOfMovies = await this.movieGrid.locator('div.flex.flex-col.items-center').count();
    console.log(`Number of movies loaded: ${numberOfMovies}`);
  }

  async getMovieCount(): Promise<number> {
    await this.waitForMovieGridLoad();
    return await this.movieGrid.locator('div.flex.flex-col.items-center').count();
  }

  async getMovieCards(): Promise<MovieCard[]> {
    const cardElements = await this.movieGrid.locator('div.flex.flex-col.items-center').all();
    return cardElements.map(element => new MovieCard(element));
  }

}