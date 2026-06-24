/**
 * Helper/Utility Functions for Sauce Demo Tests
 * Reusable functions for common operations
 */

import { Page, expect } from '@playwright/test';
import { TEST_DATA } from '../data/testData';

/**
 * Wait for a specific time duration
 * @param ms - milliseconds to wait
 */
export async function wait(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Extract price value from price text
 * @param priceText - Price text like "$29.99"
 * @returns Price as a number
 */
export function extractPriceValue(priceText: string): number {
  const match = priceText.match(/\$(\d+\.\d+)/);
  return match ? parseFloat(match[1]) : 0;
}

/**
 * Calculate total price for multiple items
 * @param prices - Array of prices as numbers
 * @returns Total price
 */
export function calculateTotalPrice(prices: number[]): number {
  return Math.round(prices.reduce((sum, price) => sum + price, 0) * 100) / 100;
}

/**
 * Format price to currency format
 * @param price - Price as number
 * @returns Formatted price string like "$29.99"
 */
export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

/**
 * Verify page title
 * @param page - Playwright page object
 * @param expectedTitle - Expected page title
 */
export async function verifyPageTitle(page: Page, expectedTitle: string): Promise<void> {
  const title = await page.title();
  expect(title).toBe(expectedTitle);
}

/**
 * Verify page URL
 * @param page - Playwright page object
 * @param expectedUrl - Expected URL
 */
export async function verifyPageUrl(page: Page, expectedUrl: string): Promise<void> {
  expect(page.url()).toContain(expectedUrl);
}

/**
 * Take a screenshot with custom naming
 * @param page - Playwright page object
 * @param screenshotName - Name for the screenshot
 */
export async function takeScreenshot(page: Page, screenshotName: string): Promise<void> {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  await page.screenshot({ path: `screenshots/${screenshotName}-${timestamp}.png` });
}

/**
 * Retry an action with exponential backoff
 * @param action - Async function to retry
 * @param maxRetries - Maximum number of retries
 * @param delay - Initial delay in milliseconds
 */
export async function retryAction<T>(
  action: () => Promise<T>,
  maxRetries: number = 3,
  delay: number = 1000
): Promise<T> {
  let lastError: Error | null = null;

  for (let i = 0; i < maxRetries; i++) {
    try {
      return await action();
    } catch (error) {
      lastError = error as Error;
      if (i < maxRetries - 1) {
        await wait(delay * Math.pow(2, i));
      }
    }
  }

  throw lastError || new Error('Action failed after retries');
}

/**
 * Extract all product names from a list of elements
 * @param productElements - List of product elements
 * @returns Array of product names
 */
export async function getProductNames(productElements: any[]): Promise<string[]> {
  const names: string[] = [];
  for (const element of productElements) {
    const nameText = await element.locator('.inventory_item_name').textContent();
    if (nameText) {
      names.push(nameText.trim());
    }
  }
  return names;
}

/**
 * Calculate total tax (tax rate typically 8%)
 * @param subtotal - Subtotal amount
 * @param taxRate - Tax rate (default 0.08 for 8%)
 * @returns Tax amount
 */
export function calculateTax(subtotal: number, taxRate: number = 0.08): number {
  return Math.round(subtotal * taxRate * 100) / 100;
}

/**
 * Calculate total with tax
 * @param subtotal - Subtotal amount
 * @param taxRate - Tax rate (default 0.08 for 8%)
 * @returns Total with tax
 */
export function calculateTotalWithTax(subtotal: number, taxRate: number = 0.08): number {
  return Math.round((subtotal + calculateTax(subtotal, taxRate)) * 100) / 100;
}

/**
 * Get random product from test data
 * @returns Random product object
 */
export function getRandomProduct(): typeof TEST_DATA.products[keyof typeof TEST_DATA.products] {
  const productKeys = Object.keys(TEST_DATA.products) as (keyof typeof TEST_DATA.products)[];
  const randomKey = productKeys[Math.floor(Math.random() * productKeys.length)];
  return TEST_DATA.products[randomKey];
}

/**
 * Verify element visibility with custom message
 * @param element - Element locator
 * @param message - Custom assertion message
 */
export async function verifyElementVisible(element: any, message?: string): Promise<void> {
  await expect(element).toBeVisible({ timeout: TEST_DATA.timeouts.medium });
  if (message) {
    console.log(message);
  }
}

/**
 * Verify element is hidden
 * @param element - Element locator
 * @param message - Custom assertion message
 */
export async function verifyElementHidden(element: any, message?: string): Promise<void> {
  await expect(element).toBeHidden({ timeout: TEST_DATA.timeouts.medium });
  if (message) {
    console.log(message);
  }
}

/**
 * Get text content with trim
 * @param element - Element locator
 * @returns Text content trimmed
 */
export async function getElementText(element: any): Promise<string> {
  const text = await element.textContent();
  return text ? text.trim() : '';
}

/**
 * Wait for element and click
 * @param element - Element locator
 * @param timeout - Custom timeout
 */
export async function waitAndClick(element: any, timeout?: number): Promise<void> {
  await element.waitFor({ state: 'visible', timeout: timeout || TEST_DATA.timeouts.medium });
  await element.click();
}

/**
 * Fill input field with optional delay between characters
 * @param element - Element locator
 * @param text - Text to fill
 * @param delay - Delay between characters in milliseconds
 */
export async function fillInputWithDelay(
  element: any,
  text: string,
  delay: number = 0
): Promise<void> {
  await element.focus();
  for (const char of text) {
    await element.type(char);
    if (delay > 0) {
      await wait(delay);
    }
  }
}

/**
 * Get all text values from elements
 * @param elements - Array of element locators
 * @returns Array of text values
 */
export async function getAllElementTexts(elements: any[]): Promise<string[]> {
  const texts: string[] = [];
  for (const element of elements) {
    const text = await getElementText(element);
    if (text) {
      texts.push(text);
    }
  }
  return texts;
}

/**
 * Verify error message appears
 * @param page - Playwright page object
 * @param errorText - Expected error text
 */
export async function verifyErrorMessage(page: Page, errorText: string): Promise<void> {
  const errorElement = page.locator('[data-test="error"]');
  await expect(errorElement).toContainText(errorText);
}

/**
 * Clear input field
 * @param element - Element locator
 */
export async function clearInputField(element: any): Promise<void> {
  await element.clear();
}

/**
 * Get element attribute value
 * @param element - Element locator
 * @param attributeName - Name of the attribute
 * @returns Attribute value or null
 */
export async function getElementAttribute(element: any, attributeName: string): Promise<string | null> {
  return await element.getAttribute(attributeName);
}

/**
 * Check if element is enabled
 * @param element - Element locator
 * @returns True if element is enabled
 */
export async function isElementEnabled(element: any): Promise<boolean> {
  return await element.isEnabled();
}

/**
 * Check if element is disabled
 * @param element - Element locator
 * @returns True if element is disabled
 */
export async function isElementDisabled(element: any): Promise<boolean> {
  return !(await isElementEnabled(element));
}
