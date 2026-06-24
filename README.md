# SauceDemo Automation Framework - Page Object Model (POM)

Complete Playwright TypeScript automation framework for testing [saucedemo.com](https://www.saucedemo.com) using the Page Object Model design pattern.

## Project Structure

```
Playwright_Typescript/
├── src/
│   ├── pages/              # Page Object classes
│   │   ├── BasePage.ts     # Base class with common functionality
│   │   ├── LoginPage.ts    # Login page interactions
│   │   ├── ProductsPage.ts # Products/Inventory page interactions
│   │   ├── CartPage.ts     # Shopping cart page interactions
│   │   └── CheckoutPage.ts # Checkout process interactions
│   ├── data/               # Test data and configurations
│   │   └── testData.ts     # All test data (credentials, URLs, etc.)
│   └── utils/              # Helper functions and utilities
│       └── helpers.ts      # Reusable utility functions
├── tests/
│   ├── example.spec.ts     # Original example tests
│   └── saucedemo.spec.ts   # Comprehensive SauceDemo tests
├── package.json
└── playwright.config.ts
```

## Features

### Page Object Model (POM) Classes

#### **BasePage.ts**
Base class containing common functionality for all page objects:
- Navigation methods (`goto`, `gotoBaseUrl`, `goBack`)
- Element interaction methods (`click`, `fill`, `getText`)
- Element visibility checks (`isVisible`, `waitForElement`)
- Screenshot and local storage management
- URL waiting and validation

#### **LoginPage.ts**
Handles login page interactions:
```typescript
- navigateToLoginPage()
- enterUsername(username)
- enterPassword(password)
- clickLoginButton()
- login(username, password)
- loginWithValidUser()
- loginWithPerformanceUser()
- loginWithProblemUser()
- loginWithLockedUser()
- loginWithInvalidCredentials()
- getErrorMessage()
- verifyErrorMessageDisplayed()
- verifyErrorMessageContains(text)
- verifyLoginPageLoaded()
```

#### **ProductsPage.ts**
Handles products/inventory page interactions:
```typescript
- navigateToProductsPage()
- getProductByName(productName)
- addProductToCart(productName)
- addMultipleProductsToCart(productNames)
- removeProductFromCart(productName)
- getCartBadgeCount()
- getAllProductNames()
- getAllProductPrices()
- sortProducts(sortOption)
- sortProductsByNameAsc/Desc()
- sortProductsByPriceAsc/Desc()
- verifyProductsSortedByNameAsc/Desc()
- verifyProductsSortedByPriceAsc/Desc()
- getProductCount()
- getProductPrice(productName)
- logout()
```

#### **CartPage.ts**
Handles shopping cart interactions:
```typescript
- navigateToCartPage()
- getCartItemByName(itemName)
- removeItemFromCart(itemName)
- getCartItemCount()
- getAllCartItemNames()
- getAllCartItemPrices()
- getSubtotal()
- getTax()
- getTotal()
- verifyCartItemCount(count)
- verifyCartIsEmpty()
- verifyCartIsNotEmpty()
- clickContinueShoppingButton()
- clickCheckoutButton()
- calculateExpectedSubtotal/Tax/Total()
```

#### **CheckoutPage.ts**
Handles checkout process (Step 1, Step 2, and Complete):
```typescript
- navigateToCheckoutStep1/2/Complete()
- fillCheckoutForm(firstName, lastName, postalCode)
- completeCheckoutStep1(firstName, lastName, postalCode)
- enterFirstName/LastName/PostalCode()
- getFirstNameValue/LastNameValue/PostalCodeValue()
- clickContinueButton()
- clickFinishButton()
- clickCancelButton()
- getOrderSubtotal/Tax/Total()
- getOrderItemsCount()
- verifyOrderSummary(subtotal, tax, total)
- getCompleteHeaderText()
- getCompleteMessageText()
```

### Test Data (testData.ts)

Centralized test data containing:
- **User Credentials**: Valid user, performance user, problem user, locked user, invalid user
- **URLs**: Base URL, login URL, inventory URL, cart URL, checkout URLs
- **Product Data**: All 6 products with names, IDs, and prices
- **Checkout Information**: First name, last name, postal code
- **Error Messages**: Common error message text
- **Sort Options**: Name ascending/descending, price ascending/descending
- **Timeouts**: Short (5s), medium (10s), long (30s)

### Utility Functions (helpers.ts)

Reusable helper functions:
- **Price Utilities**: `extractPriceValue()`, `calculateTotalPrice()`, `formatPrice()`
- **Calculation Utilities**: `calculateTax()`, `calculateTotalWithTax()`
- **Element Utilities**: `waitAndClick()`, `fillInputWithDelay()`, `getElementText()`, `getAllElementTexts()`
- **Verification Utilities**: `verifyPageTitle()`, `verifyPageUrl()`, `verifyElementVisible()`, `verifyElementHidden()`
- **Action Utilities**: `wait()`, `retryAction()`, `getRandomProduct()`
- **Element State**: `isElementEnabled()`, `isElementDisabled()`
- **Screenshot**: `takeScreenshot()`

## Usage Examples

### Basic Login Test
```typescript
import { test } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { ProductsPage } from '../src/pages/ProductsPage';
import { TEST_DATA } from '../src/data/testData';

test('should login successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);

  await loginPage.navigateToLoginPage();
  await loginPage.loginWithValidUser();
  await productsPage.verifyProductsPageLoaded();
});
```

### Add to Cart and Checkout
```typescript
test('should complete purchase', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  const checkoutInfo = TEST_DATA.checkoutInfo;

  // Login
  await loginPage.navigateToLoginPage();
  await loginPage.loginWithValidUser();

  // Add products
  await productsPage.addProductToCart(TEST_DATA.products.backpack.name);
  await productsPage.addProductToCart(TEST_DATA.products.bikeLight.name);

  // Go to cart
  await productsPage.clickCartLink();
  await cartPage.verifyCartItemCount(2);

  // Checkout
  await cartPage.clickCheckoutButton();
  await checkoutPage.completeCheckoutStep1(
    checkoutInfo.firstName,
    checkoutInfo.lastName,
    checkoutInfo.postalCode
  );
  await checkoutPage.clickFinishButton();
  await checkoutPage.verifyCheckoutCompletePageLoaded();
});
```

### Product Sorting and Filtering
```typescript
test('should sort products correctly', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);

  await loginPage.navigateToLoginPage();
  await loginPage.loginWithValidUser();

  // Sort by price low to high
  await productsPage.sortProductsByPriceAsc();
  await productsPage.verifyProductsSortedByPriceAsc();

  // Sort by name A-Z
  await productsPage.sortProductsByNameAsc();
  await productsPage.verifyProductsSortedByNameAsc();
});
```

## Test Credentials

| Username | Password | Type |
|----------|----------|------|
| standard_user | secret_sauce | Normal user with full access |
| performance_glitch_user | secret_sauce | User experiencing performance issues |
| problem_user | secret_sauce | User with UI glitches |
| locked_out_user | secret_sauce | Locked out user (cannot login) |
| invalid_user | invalid_password | Invalid credentials |

## Running Tests

### Run all tests
```bash
npx playwright test
```

### Run specific test file
```bash
npx playwright test tests/saucedemo.spec.ts
```

### Run specific test
```bash
npx playwright test tests/saucedemo.spec.ts -g "should login with valid credentials"
```

### Run tests in headed mode (see browser)
```bash
npx playwright test --headed
```

### Run tests with UI mode (interactive)
```bash
npx playwright test --ui
```

### Run tests in debug mode
```bash
npx playwright test --debug
```

### Generate and view HTML report
```bash
npx playwright test --reporter=html
npx playwright show-report
```

## Project Configuration

### playwright.config.ts
- **Test Directory**: `./tests`
- **Parallel Execution**: Enabled by default
- **Retries**: Disabled locally, 2 on CI
- **Workers**: All cores locally, 1 on CI
- **Reporter**: HTML report
- **Browsers**: Chromium, Firefox, WebKit
- **Trace**: On first retry

### Supported Browsers
- Chromium
- Firefox
- WebKit (Safari)

## Best Practices

1. **Use Page Objects**: Always encapsulate page interactions in page objects
2. **Centralize Test Data**: Keep all test data in `testData.ts`
3. **Use Helpers**: Leverage utility functions for common operations
4. **Wait Strategies**: Use explicit waits from the test data timeouts
5. **Assertions**: Use descriptive assertions for clear error messages
6. **Naming**: Use clear, descriptive test names for easy identification
7. **Test Independence**: Each test should be independent and not rely on others
8. **Cleanup**: Use `beforeEach` and `afterEach` hooks appropriately

## Adding New Tests

1. Create a new test file in `tests/` directory
2. Import required page objects and test data
3. Initialize page objects in `beforeEach`
4. Write test cases following the existing patterns
5. Use page object methods for all interactions
6. Use `TEST_DATA` for all test data

### Example Template
```typescript
import { test } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { ProductsPage } from '../src/pages/ProductsPage';
import { TEST_DATA } from '../src/data/testData';

test.describe('Feature Name', () => {
  let loginPage: LoginPage;
  let productsPage: ProductsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    await loginPage.navigateToLoginPage();
  });

  test('should do something', async () => {
    await loginPage.loginWithValidUser();
    await productsPage.verifyProductsPageLoaded();
    // Add test steps
  });
});
```

## Troubleshooting

### Tests timing out
- Increase timeout in `TEST_DATA.timeouts`
- Check network connectivity
- Verify selectors are correct

### Element not found
- Verify the selector in browser dev tools
- Check if element is in iframe or shadow DOM
- Use `waitForElement` before interacting

### Flaky tests
- Use `retryAction` helper for unreliable operations
- Increase wait times
- Use `waitForLoadState('networkidle')`

## Contributing

When adding new functionality:
1. Update relevant page object class
2. Add new test data to `testData.ts` if needed
3. Add helper functions to `helpers.ts`
4. Add comprehensive test cases
5. Update this README with new features

## Resources

- [Playwright Documentation](https://playwright.dev/)
- [Page Object Model Best Practices](https://playwright.dev/docs/pom)
- [SauceDemo Application](https://www.saucedemo.com/)
- [TypeScript Documentation](https://www.typescriptlang.org/)

## License

ISC

---

**Created**: 2024
**Framework**: Playwright with TypeScript
**Target Application**: https://www.saucedemo.com
