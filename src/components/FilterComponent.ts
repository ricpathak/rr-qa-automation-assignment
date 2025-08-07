import { Page, Locator } from '@playwright/test';
import logger from "../utils/Logger";
export class FilterComponent {
  private readonly page: Page;

  // Filter element locators
  private readonly typeFilter: Locator;
  private readonly filterPanel: Locator;
  private readonly discoverOptionsTitle: Locator;
  private readonly typeLabel: Locator;
  private readonly typeDropdown: Locator;
  private readonly typeSelectedValue: Locator;
  private readonly typeInput: Locator;
  private readonly genreLabel: Locator;
  private readonly genreDropdown: Locator;
  private readonly genrePlaceholder: Locator;
  private readonly genreInput: Locator;
  private readonly yearLabel: Locator;
  private readonly yearMinSelectedValue: Locator;
  private readonly yearMinInput: Locator;
  private readonly yearMaxSelectedValue: Locator;
  private readonly yearMaxInput: Locator; 
  private readonly ratingsLabel: Locator;
  private readonly ratingsStars: Locator;
  private readonly ratingsAndUp: Locator;  

  

  constructor(page: Page) {
    this.page = page;

  // Initialize locators
    //Category filter
    this.typeFilter = page.locator('div.css-1hwfws3');
    // Filter panel container
    this.filterPanel = page.locator('aside.px-10.py-8.shadow-2xl.w-96');

    // "DISCOVER OPTIONS" title
    this.discoverOptionsTitle = page.locator('aside.px-10.py-8.shadow-2xl.w-96 p.font-bold');

    // Type label
    this.typeLabel = page.locator('aside.px-10.py-8.shadow-2xl.w-96 p:has-text("Type")');

    // Type dropdown container
    this.typeDropdown = page.locator('aside.px-10.py-8.shadow-2xl.w-96 .css-2b097c-container').nth(0);

    // Type selected value
    this.typeSelectedValue = page.locator('aside.px-10.py-8.shadow-2xl.w-96 .css-1uccc91-singleValue');

    // Type input (for typing/selecting)
    this.typeInput = page.locator('aside.px-10.py-8.shadow-2xl.w-96 #react-select-2-input');

    // Genre label
    this.genreLabel = page.locator('aside.px-10.py-8.shadow-2xl.w-96 p:has-text("Genre")');

    // Genre dropdown container
    this.genreDropdown = page.locator('aside.px-10.py-8.shadow-2xl.w-96 .css-2b097c-container').nth(1);

    // Genre placeholder
    this.genrePlaceholder = page.locator('aside.px-10.py-8.shadow-2xl.w-96 .css-1wa3eu0-placeholder');

    // Genre input
    this.genreInput = page.locator('aside.px-10.py-8.shadow-2xl.w-96 #react-select-3-input');

    // Year label
    this.yearLabel = page.locator('aside.px-10.py-8.shadow-2xl.w-96 p:has-text("Year")');

    // Year range min selected value
    this.yearMinSelectedValue = page.locator('aside.px-10.py-8.shadow-2xl.w-96 .w-24 .css-1uccc91-singleValue').nth(0);

    // Year range min input
    this.yearMinInput = page.locator('aside.px-10.py-8.shadow-2xl.w-96 #react-select-4-input');

    // Year range max selected value
    this.yearMaxSelectedValue = page.locator('aside.px-10.py-8.shadow-2xl.w-96 .w-24 .css-1uccc91-singleValue').nth(1);

    // Year range max input
    this.yearMaxInput = page.locator('aside.px-10.py-8.shadow-2xl.w-96 #react-select-5-input');

    // Ratings label
    this.ratingsLabel = page.locator('aside.px-10.py-8.shadow-2xl.w-96 p:has-text("Ratings")');

    // Ratings stars
    this.ratingsStars = page.locator('ul.rc-rate > li');//page.locator('aside.px-10.py-8.shadow-2xl.w-96 ul.rc-rate li');

    // Ratings "and up" text
    this.ratingsAndUp = page.locator('aside.px-10.py-8.shadow-2xl.w-96 span:has-text("& up")');

  }

  async selectCategory(category: 'Popular' | 'Trend' | 'Newest' | 'Top Rated'): Promise<void> {
    logger.info(`Selecting category: ${category}`);
    await this.page.getByRole('link', { name: `${category}` }).click();
  }

  async selectType(type: 'Movie' | 'TV Shows'): Promise<void> {
    logger.info(`Selecting type: ${type}`);
    // Click the correct dropdown control (for type)
    await this.page.locator('.css-yk16xz-control').first().click();
    if (type === 'Movie') {
      await this.page.locator('.css-1uccc91-singleValue', { hasText: type }).click();
    }
    else if (type === 'TV Shows') {
      this.page.getByText('TV Shows', { exact: true })
    }

  }

  async setYearRange(minYear: number, maxYear: number): Promise<void> {
    logger.info(`Setting year range: ${minYear} - ${maxYear}`);
    // Fill the year range inputs
    await this.yearMinInput.fill(minYear.toString());
    await this.yearMinInput.press('Enter');
    await this.yearMaxInput.fill(maxYear.toString());
    await this.yearMaxInput.press('Enter');
    console.log(`Year range set to: ${minYear} - ${maxYear}`);
    console.log(`Min year selected value: ${await this.yearMinSelectedValue.textContent()}`);
    console.log(`Max year selected value: ${await this.yearMaxSelectedValue.textContent()}`);
  }

  async setRatingFilter(rating: number): Promise<void> {
    logger.info(`Setting rating filter: ${rating}`);
    
    // rating can be 1, 1.5, 2, 2.5, ..., 5
    const fullStars = Math.floor(rating);
    const isHalf = rating % 1 !== 0;

    // Click full stars
    if (isHalf) {
      // Click the "first" part of the next star for half
      await this.ratingsStars.nth(fullStars).locator('.rc-rate-star-first').click();
    } else {
      // Click the full star
      await this.ratingsStars.nth(fullStars - 1).click();
    }
  }

  async selectGenres(genres: string[]): Promise<void> {
    logger.info(`Selecting genres: ${genres.join(', ')}`);
    
    for (const genre of genres) {
    // Focus the genre input
    await this.genreInput.focus();
    // Type the genre name
    await this.genreInput.fill(genre);
    await  this.genreInput.press('Enter');
    const genreElements = this.page.locator('.css-1rhbuit-multiValue .css-12jo7m5');
    const genres = await genreElements.allTextContents();
    console.log(`Available genres: ${genres.join(', ')}`);
  }
  }


}



