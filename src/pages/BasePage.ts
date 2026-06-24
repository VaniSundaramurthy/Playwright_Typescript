/**
 * Base Page Class
 * Contains common functionality for all page objects
 */

import { Page } from '@playwright/test';
import { TEST_DATA } from '../data/testData';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to URL
   * @param url - URL to navigate to
   */
  async goto(url: string): Promise<void> {
    try {
      await this.page.goto(url, { waitUntil: 'domcontentloaded', timeout: 15000 });
    } catch (e) {
      console.error(`Failed to navigate to ${url}:`, e);
      throw e;
    }
  }

  /**
   * Navigate to base URL
   */
  async gotoBaseUrl(): Promise<void> {
    try {
      await this.page.goto(TEST_DATA.baseUrl, { waitUntil: 'domcontentloaded', timeout: 15000 });
    } catch (e) {
      console.error(`Failed to navigate to base URL:`, e);
      throw e;
    }
  }

  /**
   * Get current URL
   */
  getCurrentUrl(): string {
    return this.page.url();
  }

  /**
   * Reload page
   */
  async reloadPage(): Promise<void> {
    await this.page.reload();
  }

  /**
   * Get page title
   */
  async getPageTitle(): Promise<string> {
    return this.page.title();
  }

  /**
   * Go back in browser history
   */
  async goBack(): Promise<void> {
    await this.page.goBack();
  }

  /**
   * Click element by selector
   * @param selector - CSS selector
   */
  async click(selector: string): Promise<void> {
    await this.page.click(selector);
  }

  /**
   * Fill input field
   * @param selector - CSS selector
   * @param text - Text to fill
   */
  async fill(selector: string, text: string): Promise<void> {
    await this.page.fill(selector, text);
  }

  /**
   * Get text content
   * @param selector - CSS selector
   */
  async getText(selector: string): Promise<string | null> {
    return this.page.textContent(selector);
  }

  /**
   * Check if element is visible
   * @param selector - CSS selector
   */
  async isVisible(selector: string): Promise<boolean> {
    return this.page.isVisible(selector);
  }

  /**
   * Wait for element to be visible
   * @param selector - CSS selector
   * @param timeout - Timeout in milliseconds
   */
  async waitForElement(selector: string, timeout?: number): Promise<void> {
    await this.page.waitForSelector(selector, { timeout: timeout || TEST_DATA.timeouts.medium });
  }

  /**
   * Wait for element to be hidden
   * @param selector - CSS selector
   * @param timeout - Timeout in milliseconds
   */
  async waitForElementToHide(selector: string, timeout?: number): Promise<void> {
    await this.page.waitForSelector(selector, { state: 'hidden', timeout: timeout || TEST_DATA.timeouts.medium });
  }

  /**
   * Get all text contents from elements
   * @param selector - CSS selector
   */
  async getAllTexts(selector: string): Promise<string[]> {
    return this.page.locator(selector).allTextContents();
  }

  /**
   * Get element count
   * @param selector - CSS selector
   */
  async getElementCount(selector: string): Promise<number> {
    return this.page.locator(selector).count();
  }

  /**
   * Press key
   * @param key - Key to press
   */
  async pressKey(key: string): Promise<void> {
    await this.page.press('body', key);
  }

  /**
   * Take screenshot
   * @param fileName - File name for screenshot
   */
  async takeScreenshot(fileName: string): Promise<void> {
    await this.page.screenshot({ path: `screenshots/${fileName}.png` });
  }

  /**
   * Clear local storage
   */
  async clearLocalStorage(): Promise<void> {
    await this.page.evaluate(() => {
      localStorage.clear();
    });
  }

  /**
   * Get local storage value
   * @param key - Key name
   */
  async getLocalStorageValue(key: string): Promise<any> {
    return this.page.evaluate((k) => {
      return localStorage.getItem(k);
    }, key);
  }

  /**
   * Wait for URL to contain text
   * @param urlText - Text that should be in URL
   * @param timeout - Timeout in milliseconds
   */
  async waitForUrlContains(urlText: string, timeout?: number): Promise<void> {
    await this.page.waitForURL(`**/${urlText}**`, { timeout: timeout || TEST_DATA.timeouts.medium });
  }
}
