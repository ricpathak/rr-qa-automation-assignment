import { Locator } from '@playwright/test';

export interface MovieData {
  title: string;
  year: number;
  genre: string;
  imageUrl: string;
}

export class MovieCard {
  private readonly cardElement: Locator;

  constructor(cardElement: Locator) {
    this.cardElement = cardElement;
  }

  async getMovieData(): Promise<MovieData> {
    const title = await this.cardElement.locator('p.text-blue-500.font-bold.py-1').textContent() || '';
    const yearGenreText = await this.cardElement.locator('p.text-gray-500.font-light.text-sm').textContent() || '';
    const image = await this.cardElement.locator('img');
    const imageUrl = await image.getAttribute('src') || '';
    const [genre, yearStr] = yearGenreText?.split(',').map(s => s.trim()) ?? ['', '0'];
    const year = parseInt(yearStr);

    return {
      title: title.trim(),
      year,
      genre,
      imageUrl
    };
  }

  async click(): Promise<void> {
    await this.cardElement.click();
  }

  async isVisible(): Promise<boolean> {
    return await this.cardElement.isVisible();
  }
}