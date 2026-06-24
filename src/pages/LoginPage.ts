/**
 * Login Page Object
 * Handles all login page interactions
 */

import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { TEST_DATA } from '../data/testData';
import * as helpers from '../utils/helpers';

export class LoginPage extends BasePage {
  // Locators
  readonly usernameInput = this.page.locator('[data-test="username"]');
  readonly passwordInput = this.page.locator('[data-test="password"]');
  readonly loginButton = this.page.locator('[data-test="login-button"]');
  readonly errorMessage = this.page.locator('[data-test="error"]');
  readonly pageTitle = this.page.locator('.login_logo');
  readonly loginLogo = this.page.locator('[class="login_logo"]');

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to login page
   */
  async navigateToLoginPage(): Promise<void> {
    await this.gotoBaseUrl();
    await this.waitForElement('[data-test="username"]');
  }

  /**
   * Enter username
   * @param username - Username to enter
   */
  async enterUsername(username: string): Promise<void> {
    try {
      await this.usernameInput.fill(username, { timeout: 10000 });
    } catch (e) {
      console.error('Failed to enter username:', e);
      throw e;
    }
  }

  /**
   * Enter password
   * @param password - Password to enter
   */
  async enterPassword(password: string): Promise<void> {
    try {
      await this.passwordInput.fill(password, { timeout: 10000 });
    } catch (e) {
      console.error('Failed to enter password:', e);
      throw e;
    }
  }

  /**
   * Click login button
   */
  async clickLoginButton(): Promise<void> {
    try {
      await this.loginButton.click({ timeout: 10000 });
    } catch (e) {
      console.error('Failed to click login button:', e);
      throw e;
    }
  }

  /**
   * Login with username and password
   * @param username - Username to use
   * @param password - Password to use
   */
  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  /**
   * Login with valid user credentials
   */
  async loginWithValidUser(): Promise<void> {
    const user = TEST_DATA.users.validUser;
    await this.login(user.username, user.password);
  }

  /**
   * Login with performance user
   */
  async loginWithPerformanceUser(): Promise<void> {
    const user = TEST_DATA.users.performanceUser;
    await this.login(user.username, user.password);
  }

  /**
   * Login with problem user
   */
  async loginWithProblemUser(): Promise<void> {
    const user = TEST_DATA.users.problemUser;
    await this.login(user.username, user.password);
  }

  /**
   * Login with locked user
   */
  async loginWithLockedUser(): Promise<void> {
    const user = TEST_DATA.users.lockedUser;
    await this.login(user.username, user.password);
  }

  /**
   * Login with invalid credentials
   */
  async loginWithInvalidCredentials(): Promise<void> {
    const user = TEST_DATA.users.invalidUser;
    await this.login(user.username, user.password);
  }

  /**
   * Get error message text
   */
  async getErrorMessage(): Promise<string> {
    return helpers.getElementText(this.errorMessage);
  }

  /**
   * Verify error message is displayed
   */
  async verifyErrorMessageDisplayed(): Promise<void> {
    await helpers.verifyElementVisible(this.errorMessage, 'Error message is displayed');
  }

  /**
   * Verify error message contains specific text
   * @param expectedText - Expected text in error message
   */
  async verifyErrorMessageContains(expectedText: string): Promise<void> {
    await expect(this.errorMessage).toContainText(expectedText);
  }

  /**
   * Clear username field
   */
  async clearUsername(): Promise<void> {
    await this.usernameInput.clear();
  }

  /**
   * Clear password field
   */
  async clearPassword(): Promise<void> {
    await this.passwordInput.clear();
  }

  /**
   * Verify login page is loaded
   */
  async verifyLoginPageLoaded(): Promise<void> {
    await helpers.verifyElementVisible(this.pageTitle, 'Login page loaded successfully');
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  /**
   * Get username input value
   */
  async getUsernameValue(): Promise<string | null> {
    return this.usernameInput.inputValue();
  }

  /**
   * Get password input value
   */
  async getPasswordValue(): Promise<string | null> {
    return this.passwordInput.inputValue();
  }

  /**
   * Verify login button is enabled
   */
  async verifyLoginButtonEnabled(): Promise<void> {
    await expect(this.loginButton).toBeEnabled();
  }

  /**
   * Verify login button is disabled
   */
  async verifyLoginButtonDisabled(): Promise<void> {
    await expect(this.loginButton).toBeDisabled();
  }

  /**
   * Click username field
   */
  async clickUsernameField(): Promise<void> {
    await this.usernameInput.click();
  }

  /**
   * Click password field
   */
  async clickPasswordField(): Promise<void> {
    await this.passwordInput.click();
  }
}
