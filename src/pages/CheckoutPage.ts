/**
 * Checkout Page Object
 * Handles all checkout process interactions
 */

import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import * as helpers from '../utils/helpers';

export class CheckoutPage extends BasePage {
  // Checkout Step 1 Locators
  readonly firstNameInput = this.page.locator('[data-test="firstName"]');
  readonly lastNameInput = this.page.locator('[data-test="lastName"]');
  readonly postalCodeInput = this.page.locator('[data-test="postalCode"]');
  readonly continueButton = this.page.locator('[data-test="continue"]');
  readonly cancelButton = this.page.locator('[data-test="cancel"]');
  readonly errorMessage = this.page.locator('[data-test="error"]');
  readonly checkoutPageTitle = this.page.locator('[data-test="title"]');

  // Checkout Step 2 Locators
  readonly finishButton = this.page.locator('[data-test="finish"]');
  readonly orderSummaryContainer = this.page.locator('[data-test="checkout-summary-container"]');
  readonly subtotalLabel = this.page.locator('[data-test="subtotal-label"]');
  readonly taxLabel = this.page.locator('[data-test="tax-label"]');
  readonly totalLabel = this.page.locator('[data-test="total-label"]');
  readonly cartItems = this.page.locator('[data-test="cart-item"]');
  readonly itemPrices = this.page.locator('[data-test="inventory-item-price"]');

  // Checkout Complete Locators
  readonly completeHeader = this.page.locator('[data-test="complete-header"]');
  readonly completeMessage = this.page.locator('[data-test="complete-text"]');
  readonly backHomeButton = this.page.locator('[data-test="back-to-products"]');

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to checkout step 1
   */
  async navigateToCheckoutStep1(): Promise<void> {
    await this.goto('https://www.saucedemo.com/checkout-step-one.html');
    await this.waitForElement('[data-test="firstName"]');
  }

  /**
   * Navigate to checkout step 2
   */
  async navigateToCheckoutStep2(): Promise<void> {
    await this.goto('https://www.saucedemo.com/checkout-step-two.html');
    await this.waitForElement('[data-test="checkout-summary-container"]');
  }

  /**
   * Navigate to checkout complete
   */
  async navigateToCheckoutComplete(): Promise<void> {
    await this.goto('https://www.saucedemo.com/checkout-complete.html');
    await this.waitForElement('[data-test="complete-header"]');
  }

  /**
   * Fill checkout step 1 form
   * @param firstName - First name
   * @param lastName - Last name
   * @param postalCode - Postal code
   */
  async fillCheckoutForm(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  /**
   * Click continue button
   */
  async clickContinueButton(): Promise<void> {
    await this.continueButton.click();
  }

  /**
   * Click cancel button
   */
  async clickCancelButton(): Promise<void> {
    await this.cancelButton.click();
  }

  /**
   * Complete checkout step 1
   * @param firstName - First name
   * @param lastName - Last name
   * @param postalCode - Postal code
   */
  async completeCheckoutStep1(
    firstName: string,
    lastName: string,
    postalCode: string
  ): Promise<void> {
    await this.fillCheckoutForm(firstName, lastName, postalCode);
    await this.clickContinueButton();
  }

  /**
   * Get error message
   */
  async getErrorMessage(): Promise<string> {
    return helpers.getElementText(this.errorMessage);
  }

  /**
   * Verify error message is displayed
   */
  async verifyErrorMessageDisplayed(): Promise<void> {
    await helpers.verifyElementVisible(this.errorMessage, 'Error message displayed');
  }

  /**
   * Verify error message contains text
   * @param expectedText - Expected text in error message
   */
  async verifyErrorMessageContains(expectedText: string): Promise<void> {
    await expect(this.errorMessage).toContainText(expectedText);
  }

  /**
   * Enter first name
   * @param firstName - First name
   */
  async enterFirstName(firstName: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
  }

  /**
   * Enter last name
   * @param lastName - Last name
   */
  async enterLastName(lastName: string): Promise<void> {
    await this.lastNameInput.fill(lastName);
  }

  /**
   * Enter postal code
   * @param postalCode - Postal code
   */
  async enterPostalCode(postalCode: string): Promise<void> {
    await this.postalCodeInput.fill(postalCode);
  }

  /**
   * Get first name value
   */
  async getFirstNameValue(): Promise<string | null> {
    return this.firstNameInput.inputValue();
  }

  /**
   * Get last name value
   */
  async getLastNameValue(): Promise<string | null> {
    return this.lastNameInput.inputValue();
  }

  /**
   * Get postal code value
   */
  async getPostalCodeValue(): Promise<string | null> {
    return this.postalCodeInput.inputValue();
  }

  /**
   * Click finish button
   */
  async clickFinishButton(): Promise<void> {
    await this.finishButton.click();
  }

  /**
   * Get order summary subtotal
   */
  async getOrderSubtotal(): Promise<number> {
    const subtotalText = await this.subtotalLabel.textContent();
    if (subtotalText) {
      const match = subtotalText.match(/\$(\d+\.\d+)/);
      return match ? parseFloat(match[1]) : 0;
    }
    return 0;
  }

  /**
   * Get order summary tax
   */
  async getOrderTax(): Promise<number> {
    const taxText = await this.taxLabel.textContent();
    if (taxText) {
      const match = taxText.match(/\$(\d+\.\d+)/);
      return match ? parseFloat(match[1]) : 0;
    }
    return 0;
  }

  /**
   * Get order summary total
   */
  async getOrderTotal(): Promise<number> {
    const totalText = await this.totalLabel.textContent();
    if (totalText) {
      const match = totalText.match(/\$(\d+\.\d+)/);
      return match ? parseFloat(match[1]) : 0;
    }
    return 0;
  }

  /**
   * Get order items count
   */
  async getOrderItemsCount(): Promise<number> {
    return this.cartItems.count();
  }

  /**
   * Verify checkout step 1 page loaded
   */
  async verifyCheckoutStep1PageLoaded(): Promise<void> {
    await helpers.verifyElementVisible(this.firstNameInput, 'Checkout Step 1 loaded');
    await expect(this.lastNameInput).toBeVisible();
    await expect(this.postalCodeInput).toBeVisible();
  }

  /**
   * Verify checkout step 2 page loaded
   */
  async verifyCheckoutStep2PageLoaded(): Promise<void> {
    await helpers.verifyElementVisible(this.orderSummaryContainer, 'Checkout Step 2 loaded');
    await expect(this.finishButton).toBeVisible();
  }

  /**
   * Verify checkout complete page loaded
   */
  async verifyCheckoutCompletePageLoaded(): Promise<void> {
    await helpers.verifyElementVisible(this.completeHeader, 'Checkout complete page loaded');
  }

  /**
   * Get complete header text
   */
  async getCompleteHeaderText(): Promise<string> {
    return helpers.getElementText(this.completeHeader);
  }

  /**
   * Get complete message text
   */
  async getCompleteMessageText(): Promise<string> {
    return helpers.getElementText(this.completeMessage);
  }

  /**
   * Click back to home button
   */
  async clickBackToHomeButton(): Promise<void> {
    await this.backHomeButton.click();
  }

  /**
   * Verify order summary
   * @param expectedSubtotal - Expected subtotal
   * @param expectedTax - Expected tax
   * @param expectedTotal - Expected total
   */
  async verifyOrderSummary(
    expectedSubtotal: number,
    expectedTax: number,
    expectedTotal: number
  ): Promise<void> {
    const subtotal = await this.getOrderSubtotal();
    const tax = await this.getOrderTax();
    const total = await this.getOrderTotal();

    expect(Math.round(subtotal * 100) / 100).toBe(expectedSubtotal);
    expect(Math.round(tax * 100) / 100).toBe(expectedTax);
    expect(Math.round(total * 100) / 100).toBe(expectedTotal);
  }

  /**
   * Clear first name field
   */
  async clearFirstName(): Promise<void> {
    await this.firstNameInput.clear();
  }

  /**
   * Clear last name field
   */
  async clearLastName(): Promise<void> {
    await this.lastNameInput.clear();
  }

  /**
   * Clear postal code field
   */
  async clearPostalCode(): Promise<void> {
    await this.postalCodeInput.clear();
  }
}
