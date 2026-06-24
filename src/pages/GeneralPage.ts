import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * General Page Object
 * Contains common web page interactions and verifications
 */
export class GeneralPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to a specific URL
   * @param url - URL to navigate to
   */
  async navigateToUrl(url: string): Promise<void> {
    await this.goto(url);
  }

  /**
   * Get the current page title
   * @returns The page title
   */
  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Verify that page title exists and is not empty
   * @returns Boolean indicating if title is valid
   */
  async isTitleValid(): Promise<boolean> {
    const title = await this.getPageTitle();
    return title.length > 0;
  }

  /**
   * Log the current page title to console
   */
  async logPageTitle(): Promise<void> {
    const title = await this.getPageTitle();
    console.log('Page title:', title);
  }
}
