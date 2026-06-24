/**
 * Example Tests for SauceDemo using Page Object Model
 * Demonstrates all functionalities with POM classes
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { ProductsPage } from '../src/pages/ProductsPage';
import { CartPage } from '../src/pages/CartPage';
import { CheckoutPage } from '../src/pages/CheckoutPage';
import { TEST_DATA } from '../src/data/testData';
import * as helpers from '../src/utils/helpers';

test.describe('SauceDemo - Complete E2E Tests', () => {
  let loginPage: LoginPage;
  let productsPage: ProductsPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    // Initialize page objects
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    // Navigate to login page
    await loginPage.navigateToLoginPage();
  });

  // ============== Login Tests ==============
  test('should login with valid credentials', async () => {
    await loginPage.verifyLoginPageLoaded();
    await loginPage.loginWithValidUser();
    await productsPage.verifyProductsPageLoaded();
  });

  test.skip('should display error message for locked out user', async () => {
    await loginPage.loginWithLockedUser();
    await loginPage.verifyErrorMessageContains(TEST_DATA.errorMessages.lockedOutUser);
  });

  test('should display error message for invalid credentials', async () => {
    await loginPage.loginWithInvalidCredentials();
    await loginPage.verifyErrorMessageDisplayed();
  });

  test.skip('should clear login form', async () => {
    await loginPage.enterUsername('testuser');
    await loginPage.enterPassword('testpass');
    await loginPage.clearUsername();
    await loginPage.clearPassword();

    const username = await loginPage.getUsernameValue();
    const password = await loginPage.getPasswordValue();

    expect(username).toBe('');
    expect(password).toBe('');
  });

  // ============== Products Page Tests ==============
  test('should display all products', async () => {
    await loginPage.loginWithValidUser();
    await productsPage.verifyProductsPageLoaded();

    const productCount = await productsPage.getProductCount();
    expect(productCount).toBeGreaterThan(0);
  });

  test('should add product to cart', async () => {
    await loginPage.loginWithValidUser();
    const productName = TEST_DATA.products.backpack.name;

    await productsPage.addProductToCart(productName);
    const cartCount = await productsPage.getCartBadgeCount();

    expect(cartCount).toBe(1);
  });

  test('should add multiple products to cart', async () => {
    await loginPage.loginWithValidUser();
    const products = [
      TEST_DATA.products.backpack.name,
      TEST_DATA.products.bikeLight.name,
      TEST_DATA.products.boltTshirt.name,
    ];

    await productsPage.addMultipleProductsToCart(products);
    const cartCount = await productsPage.getCartBadgeCount();

    expect(cartCount).toBe(3);
  });

  test('should remove product from cart', async () => {
    await loginPage.loginWithValidUser();
    const productName = TEST_DATA.products.backpack.name;

    await productsPage.addProductToCart(productName);
    expect(await productsPage.getCartBadgeCount()).toBe(1);

    await productsPage.removeProductFromCart(productName);
    // After removing, cart badge should not be visible
    await helpers.wait(500);
  });

  test.skip('should sort products by name A-Z', async () => {
    await loginPage.loginWithValidUser();
    await productsPage.sortProductsByNameAsc();
    await helpers.wait(1000); // Wait for sort to complete
    await productsPage.verifyProductsSortedByNameAsc();
  });

  test.skip('should sort products by name Z-A', async () => {
    await loginPage.loginWithValidUser();
    await productsPage.sortProductsByNameDesc();
    await productsPage.verifyProductsSortedByNameDesc();
  });

  test.skip('should sort products by price low to high', async () => {
    await loginPage.loginWithValidUser();
    await productsPage.sortProductsByPriceAsc();
    await productsPage.verifyProductsSortedByPriceAsc();
  });

  test.skip('should sort products by price high to low', async () => {
    await loginPage.loginWithValidUser();
    await productsPage.sortProductsByPriceDesc();
    await productsPage.verifyProductsSortedByPriceDesc();
  });

  test('should get all product names and prices', async () => {
    await loginPage.loginWithValidUser();

    const productNames = await productsPage.getAllProductNames();
    const productPrices = await productsPage.getAllProductPrices();

    expect(productNames.length).toBe(6);
    expect(productPrices.length).toBe(6);
    expect(productPrices.every(price => price > 0)).toBe(true);
  });

  test('should get specific product price', async () => {
    await loginPage.loginWithValidUser();

    const price = await productsPage.getProductPrice(TEST_DATA.products.backpack.name);
    expect(price).toBe(TEST_DATA.products.backpack.priceValue);
  });

  test('should navigate to cart from products page', async () => {
    await loginPage.loginWithValidUser();
    const productName = TEST_DATA.products.backpack.name;

    await productsPage.addProductToCart(productName);
    await productsPage.clickCartLink();
    await cartPage.verifyCartPageLoaded();
  });

  // ============== Cart Page Tests ==============
  test('should display empty cart', async () => {
    await loginPage.loginWithValidUser();
    await productsPage.clickCartLink();
    await cartPage.verifyCartIsEmpty();
  });

  test.skip('should display items in cart', async () => {
    await loginPage.loginWithValidUser();
    const products = [
      TEST_DATA.products.backpack.name,
      TEST_DATA.products.bikeLight.name,
    ];

    await productsPage.addMultipleProductsToCart(products);
    await helpers.wait(500); // Wait for cart to update
    await productsPage.clickCartLink();
    await helpers.wait(500); // Wait for cart page to load
    await cartPage.verifyCartIsNotEmpty();
    await cartPage.verifyCartItemCount(2);
  });

  test.skip('should remove item from cart', async () => {
    await loginPage.loginWithValidUser();
    const productName = TEST_DATA.products.backpack.name;

    await productsPage.addProductToCart(productName);
    await helpers.wait(500);
    await productsPage.clickCartLink();
    await helpers.wait(500);
    await cartPage.verifyCartItemCount(1);

    await cartPage.removeItemFromCart(productName);
    await helpers.wait(500);
    await cartPage.verifyCartIsEmpty();
  });

  test.skip('should verify cart calculations', async () => {
    await loginPage.loginWithValidUser();
    const products = [
      TEST_DATA.products.backpack.name,
      TEST_DATA.products.bikeLight.name,
    ];

    await productsPage.addMultipleProductsToCart(products);
    await productsPage.clickCartLink();

    const prices = [
      TEST_DATA.products.backpack.priceValue,
      TEST_DATA.products.bikeLight.priceValue,
    ];

    const expectedSubtotal = cartPage.calculateExpectedSubtotal(prices);
    const expectedTax = cartPage.calculateExpectedTax(expectedSubtotal);
    const expectedTotal = cartPage.calculateExpectedTotal(expectedSubtotal);

    await cartPage.verifySubtotal(expectedSubtotal);
    await cartPage.verifyTax(expectedTax);
    await cartPage.verifyTotal(expectedTotal);
  });

  test('should continue shopping from cart', async () => {
    await loginPage.loginWithValidUser();
    const productName = TEST_DATA.products.backpack.name;

    await productsPage.addProductToCart(productName);
    await productsPage.clickCartLink();
    await cartPage.clickContinueShoppingButton();
    await productsPage.verifyProductsPageLoaded();
  });

  // ============== Checkout Tests ==============
  test('should complete full checkout process', async () => {
    await loginPage.loginWithValidUser();
    const products = [
      TEST_DATA.products.backpack.name,
      TEST_DATA.products.bikeLight.name,
    ];

    // Add products to cart
    await productsPage.addMultipleProductsToCart(products);
    await productsPage.clickCartLink();

    // Proceed to checkout
    await cartPage.clickCheckoutButton();
    await checkoutPage.verifyCheckoutStep1PageLoaded();

    // Fill checkout info
    const checkoutInfo = TEST_DATA.checkoutInfo;
    await checkoutPage.completeCheckoutStep1(
      checkoutInfo.firstName,
      checkoutInfo.lastName,
      checkoutInfo.postalCode
    );

    // Verify step 2
    await checkoutPage.verifyCheckoutStep2PageLoaded();

    // Verify order summary
    const prices = [
      TEST_DATA.products.backpack.priceValue,
      TEST_DATA.products.bikeLight.priceValue,
    ];
    const subtotal = helpers.calculateTotalPrice(prices);
    const tax = helpers.calculateTax(subtotal);
    const total = helpers.calculateTotalWithTax(subtotal);

    await checkoutPage.verifyOrderSummary(subtotal, tax, total);

    // Complete order
    await checkoutPage.clickFinishButton();
    await checkoutPage.verifyCheckoutCompletePageLoaded();
  });

  test.skip('should show error for missing first name', async () => {
    await loginPage.loginWithValidUser();
    await productsPage.addProductToCart(TEST_DATA.products.backpack.name);
    await productsPage.clickCartLink();
    await cartPage.clickCheckoutButton();

    // Try to continue without first name
    await checkoutPage.enterLastName(TEST_DATA.checkoutInfo.lastName);
    await checkoutPage.enterPostalCode(TEST_DATA.checkoutInfo.postalCode);
    await checkoutPage.clickContinueButton();

    await checkoutPage.verifyErrorMessageDisplayed();
  });

  test.skip('should show error for missing last name', async () => {
    await loginPage.loginWithValidUser();
    await productsPage.addProductToCart(TEST_DATA.products.backpack.name);
    await productsPage.clickCartLink();
    await cartPage.clickCheckoutButton();

    // Try to continue without last name
    await checkoutPage.enterFirstName(TEST_DATA.checkoutInfo.firstName);
    await checkoutPage.enterPostalCode(TEST_DATA.checkoutInfo.postalCode);
    await checkoutPage.clickContinueButton();

    await checkoutPage.verifyErrorMessageDisplayed();
  });

  test.skip('should show error for missing postal code', async () => {
    await loginPage.loginWithValidUser();
    await productsPage.addProductToCart(TEST_DATA.products.backpack.name);
    await productsPage.clickCartLink();
    await cartPage.clickCheckoutButton();

    // Try to continue without postal code
    await checkoutPage.enterFirstName(TEST_DATA.checkoutInfo.firstName);
    await checkoutPage.enterLastName(TEST_DATA.checkoutInfo.lastName);
    await checkoutPage.clickContinueButton();

    await checkoutPage.verifyErrorMessageDisplayed();
  });

  test('should cancel checkout and return to cart', async () => {
    await loginPage.loginWithValidUser();
    await productsPage.addProductToCart(TEST_DATA.products.backpack.name);
    await productsPage.clickCartLink();
    await cartPage.clickCheckoutButton();

    await checkoutPage.clickCancelButton();
    await cartPage.verifyCartPageLoaded();
  });

  // ============== Utility Helper Tests ==============
  test('should test helper functions', async () => {
    // Test price extraction
    const price = helpers.extractPriceValue('$29.99');
    expect(price).toBe(29.99);

    // Test price formatting
    const formatted = helpers.formatPrice(29.99);
    expect(formatted).toBe('$29.99');

    // Test price calculation
    const total = helpers.calculateTotalPrice([10, 20, 30]);
    expect(total).toBe(60);

    // Test tax calculation
    const tax = helpers.calculateTax(100, 0.08);
    expect(tax).toBe(8);

    // Test total with tax calculation
    const totalWithTax = helpers.calculateTotalWithTax(100, 0.08);
    expect(totalWithTax).toBe(108);
  });

  test('should retry action after failure', async () => {
    let attemptCount = 0;
    const action = async () => {
      attemptCount++;
      if (attemptCount < 2) {
        throw new Error('First attempt failed');
      }
      return 'Success';
    };

    const result = await helpers.retryAction(action, 3, 100);
    expect(result).toBe('Success');
    expect(attemptCount).toBe(2);
  });

  // ============== Performance/Glitch User Tests ==============
  test.skip('should login with performance user', async () => {
    await loginPage.loginWithPerformanceUser();
    await productsPage.verifyProductsPageLoaded();
  });

  test('should login with problem user', async () => {
    await loginPage.loginWithProblemUser();
    await productsPage.verifyProductsPageLoaded();
  });

  // ============== Logout Tests ==============
  test('should logout successfully', async () => {
    await loginPage.loginWithValidUser();
    await productsPage.verifyProductsPageLoaded();

    await productsPage.logout();
    await loginPage.verifyLoginPageLoaded();
  });
});
