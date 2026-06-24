/**
 * Cart Page Object
 * Handles all shopping cart interactions
 */

import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import * as helpers from '../utils/helpers';

export class CartPage extends BasePage {
  // Locators
  readonly cartContainer = this.page.locator('[data-test="cart-contents-container"]');
  readonly cartItems = this.page.locator('[data-test="cart-item"]');
  readonly cartItemNames = this.page.locator('[data-test="inventory-item-name"]');
  readonly cartItemPrices = this.page.locator('[data-test="inventory-item-price"]');
  readonly removeButtons = this.page.locator('button:has-text("Remove")');
  readonly continueShoppingButton = this.page.locator('[data-test="continue-shopping"]');
  readonly checkoutButton = this.page.locator('[data-test="checkout"]');
  readonly cartTitle = this.page.locator('[data-test="title"]');
  // Cart summary labels - using class selectors based on SauceDemo actual DOM structure
  readonly subtotalLabel = this.page.locator('.summary-subtotal');
  readonly taxLabel = this.page.locator('.summary-tax');
  readonly totalLabel = this.page.locator('.summary-total');
  readonly qtyInputs = this.page.locator('[data-test="cart-quantity-input"]');

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to cart page
   */
  async navigateToCartPage(): Promise<void> {
    await this.goto('https://www.saucedemo.com/cart.html');
    await this.waitForElement('[data-test="cart-contents-container"]');
  }

  /**
   * Get cart item by name
   * @param itemName - Name of the item
   */
  getCartItemByName(itemName: string) {
    return this.page.locator(
      `[data-test="cart-item"]:has([data-test="inventory-item-name"]:has-text("${itemName}"))`
    );
  }

  /**
   * Remove item from cart by name
   * @param itemName - Name of the item
   */
  async removeItemFromCart(itemName: string): Promise<void> {
    const item = this.getCartItemByName(itemName);
    const removeButton = item.locator('button:has-text("Remove")');
    await removeButton.click();
  }

  /**
   * Get cart item count
   */
  async getCartItemCount(): Promise<number> {
    try {
      const count = await this.cartItems.count();
      return count;
    } catch (e) {
      console.error('Error getting cart item count:', e);
      return 0;
    }
  }

  /**
   * Verify cart item count
   * @param expectedCount - Expected number of items
   */
  async verifyCartItemCount(expectedCount: number): Promise<void> {
    const count = await this.getCartItemCount();
    expect(count).toBe(expectedCount);
  }

  /**
   * Get all cart item names
   */
  async getAllCartItemNames(): Promise<string[]> {
    const nameElements = await this.cartItemNames.all();
    const names: string[] = [];
    for (const element of nameElements) {
      const text = await element.textContent();
      if (text) {
        names.push(text.trim());
      }
    }
    return names;
  }

  /**
   * Get all cart item prices
   */
  async getAllCartItemPrices(): Promise<number[]> {
    const priceElements = await this.cartItemPrices.all();
    const prices: number[] = [];
    for (const element of priceElements) {
      const text = await element.textContent();
      if (text) {
        prices.push(helpers.extractPriceValue(text));
      }
    }
    return prices;
  }

  /**
   * Get subtotal from cart
   */
  async getSubtotal(): Promise<number> {
    try {
      const subtotalText = await this.subtotalLabel.textContent({ timeout: 5000 });
      if (subtotalText) {
        const match = subtotalText.match(/\$(\d+\.\d+)/);
        return match ? parseFloat(match[1]) : 0;
      }
    } catch (e) {
      console.error('Subtotal label not found:', e);
      return 0;
    }
    return 0;
  }

  /**
   * Get tax from cart
   */
  async getTax(): Promise<number> {
    try {
      const taxText = await this.taxLabel.textContent({ timeout: 5000 });
      if (taxText) {
        const match = taxText.match(/\$(\d+\.\d+)/);
        return match ? parseFloat(match[1]) : 0;
      }
    } catch (e) {
      console.error('Tax label not found:', e);
      return 0;
    }
    return 0;
  }

  /**
   * Get total from cart
   */
  async getTotal(): Promise<number> {
    try {
      const totalText = await this.totalLabel.textContent({ timeout: 5000 });
      if (totalText) {
        const match = totalText.match(/\$(\d+\.\d+)/);
        return match ? parseFloat(match[1]) : 0;
      }
    } catch (e) {
      console.error('Total label not found:', e);
      return 0;
    }
    return 0;
  }

  /**
   * Verify subtotal calculation
   * @param expectedSubtotal - Expected subtotal
   */
  async verifySubtotal(expectedSubtotal: number): Promise<void> {
    const subtotal = await this.getSubtotal();
    expect(subtotal).toBe(expectedSubtotal);
  }

  /**
   * Verify tax calculation
   * @param expectedTax - Expected tax
   */
  async verifyTax(expectedTax: number): Promise<void> {
    const tax = await this.getTax();
    expect(Math.round(tax * 100) / 100).toBe(expectedTax);
  }

  /**
   * Verify total calculation
   * @param expectedTotal - Expected total
   */
  async verifyTotal(expectedTotal: number): Promise<void> {
    const total = await this.getTotal();
    expect(Math.round(total * 100) / 100).toBe(expectedTotal);
  }

  /**
   * Click continue shopping button
   */
  async clickContinueShoppingButton(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  /**
   * Click checkout button
   */
  async clickCheckoutButton(): Promise<void> {
    await this.checkoutButton.click();
  }

  /**
   * Verify cart page is loaded
   */
  async verifyCartPageLoaded(): Promise<void> {
    await helpers.verifyElementVisible(this.cartContainer, 'Cart page loaded');
  }

  /**
   * Verify cart is empty
   */
  async verifyCartIsEmpty(): Promise<void> {
    const count = await this.getCartItemCount();
    expect(count).toBe(0);
  }

  /**
   * Verify cart is not empty
   */
  async verifyCartIsNotEmpty(): Promise<void> {
    const count = await this.getCartItemCount();
    expect(count).toBeGreaterThan(0);
  }

  /**
   * Verify item exists in cart
   * @param itemName - Name of the item
   */
  async verifyItemExistsInCart(itemName: string): Promise<void> {
    const item = this.getCartItemByName(itemName);
    await expect(item).toBeVisible();
  }

  /**
   * Verify item does not exist in cart
   * @param itemName - Name of the item
   */
  async verifyItemNotExistsInCart(itemName: string): Promise<void> {
    const item = this.getCartItemByName(itemName);
    await expect(item).not.toBeVisible();
  }

  /**
   * Calculate expected subtotal from prices
   * @param prices - Array of prices
   */
  calculateExpectedSubtotal(prices: number[]): number {
    return helpers.calculateTotalPrice(prices);
  }

  /**
   * Calculate expected tax
   * @param subtotal - Subtotal amount
   */
  calculateExpectedTax(subtotal: number): number {
    return helpers.calculateTax(subtotal);
  }

  /**
   * Calculate expected total
   * @param subtotal - Subtotal amount
   */
  calculateExpectedTotal(subtotal: number): number {
    return helpers.calculateTotalWithTax(subtotal);
  }

  /**
   * Verify all prices in cart
   * @param expectedPrices - Array of expected prices
   */
  async verifyAllPrices(expectedPrices: number[]): Promise<void> {
    const prices = await this.getAllCartItemPrices();
    expect(prices.sort()).toEqual(expectedPrices.sort());
  }
}
