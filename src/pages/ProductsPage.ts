/**
 * Products/Inventory Page Object
 * Handles all products page interactions
 */

import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { TEST_DATA } from '../data/testData';
import * as helpers from '../utils/helpers';

export class ProductsPage extends BasePage {
  // Locators
  readonly productsContainer = this.page.locator('[data-test="inventory-container"]');
  readonly productItems = this.page.locator('[data-test="inventory-item"]');
  readonly productNames = this.page.locator('[data-test="inventory-item-name"]');
  readonly productPrices = this.page.locator('[data-test="inventory-item-price"]');
  readonly addToCartButtons = this.page.locator('button:has-text("Add to cart")');
  readonly removeButtons = this.page.locator('button:has-text("Remove")');
  readonly sortDropdown = this.page.locator('select.product_sort_container');
  readonly cartBadge = this.page.locator('[data-test="shopping-cart-badge"]');
  readonly cartLink = this.page.locator('[data-test="shopping-cart-link"]');
  readonly burgerMenuButton = this.page.locator('[id="react-burger-menu-btn"]');
  readonly logoutLink = this.page.locator('[data-test="logout-sidebar-link"]');
  readonly inventoryPageTitle = this.page.locator('[data-test="title"]');

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to products page
   */
  async navigateToProductsPage(): Promise<void> {
    await this.goto(TEST_DATA.inventoryUrl);
    await this.waitForElement('[data-test="inventory-container"]');
  }

  /**
   * Get product by name
   * @param productName - Name of the product
   */
  getProductByName(productName: string) {
    return this.page.locator(
      `[data-test="inventory-item"]:has([data-test="inventory-item-name"]:has-text("${productName}"))`
    );
  }

  /**
   * Add product to cart by name
   * @param productName - Name of the product
   */
  async addProductToCart(productName: string): Promise<void> {
    const product = this.getProductByName(productName);
    const addToCartButton = product.locator('button:has-text("Add to cart")');
    await addToCartButton.click();
  }

  /**
   * Add multiple products to cart
   * @param productNames - Array of product names
   */
  async addMultipleProductsToCart(productNames: string[]): Promise<void> {
    for (const productName of productNames) {
      await this.addProductToCart(productName);
    }
  }

  /**
   * Remove product from cart by name
   * @param productName - Name of the product
   */
  async removeProductFromCart(productName: string): Promise<void> {
    const product = this.getProductByName(productName);
    const removeButton = product.locator('button:has-text("Remove")');
    await removeButton.click();
  }

  /**
   * Get cart badge count
   */
  async getCartBadgeCount(): Promise<number> {
    try {
      const badgeText = await this.cartBadge.textContent({ timeout: 3000 });
      return badgeText ? parseInt(badgeText, 10) : 0;
    } catch (e) {
      console.log('Cart badge not visible (likely empty cart)');
      return 0;
    }
  }

  /**
   * Verify cart badge shows correct count
   * @param expectedCount - Expected cart item count
   */
  async verifyCartBadgeCount(expectedCount: number): Promise<void> {
    const count = await this.getCartBadgeCount();
    expect(count).toBe(expectedCount);
  }

  /**
   * Click cart link
   */
  async clickCartLink(): Promise<void> {
    await this.cartLink.click();
  }

  /**
   * Get all product names
   */
  async getAllProductNames(): Promise<string[]> {
    const nameElements = await this.productNames.all();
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
   * Get all product prices
   */
  async getAllProductPrices(): Promise<number[]> {
    const priceElements = await this.productPrices.all();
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
   * Sort products by option
   * @param sortOption - Sort option (az, za, lohi, hilo)
   */
  async sortProducts(sortOption: string): Promise<void> {
    try {
      await this.sortDropdown.selectOption(sortOption, { timeout: 10000 });
      await this.page.waitForLoadState('networkidle', { timeout: 10000 });
    } catch (e) {
      console.error('Sort dropdown error:', e);
      throw new Error(`Failed to sort by ${sortOption}: ${e}`);
    }
  }

  /**
   * Sort products by name A-Z
   */
  async sortProductsByNameAsc(): Promise<void> {
    await this.sortProducts(TEST_DATA.sortOptions.nameAsc);
  }

  /**
   * Sort products by name Z-A
   */
  async sortProductsByNameDesc(): Promise<void> {
    await this.sortProducts(TEST_DATA.sortOptions.nameDesc);
  }

  /**
   * Sort products by price low to high
   */
  async sortProductsByPriceAsc(): Promise<void> {
    await this.sortProducts(TEST_DATA.sortOptions.priceAsc);
  }

  /**
   * Sort products by price high to low
   */
  async sortProductsByPriceDesc(): Promise<void> {
    await this.sortProducts(TEST_DATA.sortOptions.priceDesc);
  }

  /**
   * Verify products are sorted by name ascending
   */
  async verifyProductsSortedByNameAsc(): Promise<void> {
    const productNames = await this.getAllProductNames();
    const sortedNames = [...productNames].sort();
    expect(productNames).toEqual(sortedNames);
  }

  /**
   * Verify products are sorted by name descending
   */
  async verifyProductsSortedByNameDesc(): Promise<void> {
    const productNames = await this.getAllProductNames();
    const sortedNames = [...productNames].sort().reverse();
    expect(productNames).toEqual(sortedNames);
  }

  /**
   * Verify products are sorted by price ascending
   */
  async verifyProductsSortedByPriceAsc(): Promise<void> {
    const prices = await this.getAllProductPrices();
    const sortedPrices = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sortedPrices);
  }

  /**
   * Verify products are sorted by price descending
   */
  async verifyProductsSortedByPriceDesc(): Promise<void> {
    const prices = await this.getAllProductPrices();
    const sortedPrices = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(sortedPrices);
  }

  /**
   * Get product count
   */
  async getProductCount(): Promise<number> {
    return this.productItems.count();
  }

  /**
   * Verify products page is loaded
   */
  async verifyProductsPageLoaded(): Promise<void> {
    await helpers.verifyElementVisible(this.productsContainer, 'Products page loaded');
    const count = await this.getProductCount();
    expect(count).toBeGreaterThan(0);
  }

  /**
   * Get product price by name
   * @param productName - Name of the product
   */
  async getProductPrice(productName: string): Promise<number> {
    const product = this.getProductByName(productName);
    const priceElement = product.locator('[data-test="inventory-item-price"]');
    const priceText = await priceElement.textContent();
    return priceText ? helpers.extractPriceValue(priceText) : 0;
  }

  /**
   * Click burger menu
   */
  async clickBurgerMenu(): Promise<void> {
    await this.burgerMenuButton.click();
  }

  /**
   * Logout from products page
   */
  async logout(): Promise<void> {
    await this.clickBurgerMenu();
    await this.logoutLink.click();
  }

  /**
   * Verify product exists
   * @param productName - Name of the product
   */
  async verifyProductExists(productName: string): Promise<void> {
    const product = this.getProductByName(productName);
    await expect(product).toBeVisible();
  }

  /**
   * Verify product does not exist
   * @param productName - Name of the product
   */
  async verifyProductNotExists(productName: string): Promise<void> {
    const product = this.getProductByName(productName);
    await expect(product).not.toBeVisible();
  }

  /**
   * Get inventory page title text
   */
  async getPageTitleText(): Promise<string> {
    return helpers.getElementText(this.inventoryPageTitle);
  }

  /**
   * Verify page title
   */
  async verifyPageTitle(expectedTitle: string): Promise<void> {
    const title = await this.getPageTitleText();
    expect(title).toBe(expectedTitle);
  }
}
