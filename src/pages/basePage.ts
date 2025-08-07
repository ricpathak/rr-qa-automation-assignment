import { Page, Locator, expect } from "@playwright/test";
import logger from "../utils/Logger";

export class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Method to navigate to a URL
  async navigateTo(url: string): Promise<void> {
    await this.page.goto(url);
    logger.info(`Navigated to URL: ${url}`);
  }
  // Method to wait for page to be loaded
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState("domcontentloaded");
    logger.info(`Page is loaded: ${this.page.url()}`);
  }
  // Method to get heading text
  async getHeadingText(locator: Locator): Promise<string> {     
    const text = await locator.textContent();
    logger.info(`Heading text: ${text}`);
    return text || "";
  }

  // Method to click on an element
  async clickElement(locator: Locator): Promise<void> {
    await locator.click();
    logger.info(`Clicked on element: ${locator}`);
  }
}
