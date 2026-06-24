# Troubleshooting Guide - SauceDemo POM Framework

## Common Issues and Solutions

### 1. Tests Timing Out

**Problem**: Tests fail with timeout errors
```
Timeout 30000ms exceeded while waiting for locator
```

**Solutions**:
```typescript
// Option 1: Increase specific timeout
await loginPage.waitForElement(selector, 15000);

// Option 2: Use longer timeout from TEST_DATA
await page.waitForSelector(selector, { timeout: TEST_DATA.timeouts.long });

// Option 3: Add wait before action
await helpers.wait(2000);
await element.click();

// Option 4: Use waitForLoadState
await page.waitForLoadState('networkidle');
```

### 2. Element Not Found

**Problem**: Selector doesn't match any element
```
Error: locator.click: Target page, context or browser has been closed
```

**Solutions**:
```typescript
// 1. Verify selector in browser console
await page.locator('[data-test="username"]').screenshot();

// 2. Use more specific locator
// Bad: .input
// Good: [data-test="username"]

// 3. Wait before interacting
await helpers.waitAndClick(element);

// 4. Check if element is in iframe
const frame = page.frameLocator('iframe');
await frame.locator('[data-test="button"]').click();

// 5. Use retry logic
await helpers.retryAction(() => element.click(), 3, 1000);
```

### 3. Flaky Tests (Intermittent Failures)

**Problem**: Tests pass sometimes, fail other times

**Solutions**:
```typescript
// 1. Add explicit waits
await productsPage.waitForElement('[data-test="inventory-item"]');

// 2. Use retryAction for unreliable operations
await helpers.retryAction(
  () => productsPage.addProductToCart(productName),
  3,
  1000
);

// 3. Wait for page load
await page.waitForLoadState('networkidle');

// 4. Increase timeout for variable network
const longTimeout = 20000;
await page.waitForSelector(selector, { timeout: longTimeout });

// 5. Use retry in config
test.retry(2);
```

### 4. Assertion Failures

**Problem**: Expected vs actual values don't match
```
AssertionError: expected 29.99 to equal 29.95
```

**Solutions**:
```typescript
// 1. For price calculations (rounding)
const subtotal = await cartPage.getSubtotal();
expect(Math.round(subtotal * 100) / 100).toBe(29.99);

// 2. For string comparisons (trim whitespace)
const text = await helpers.getElementText(element);
expect(text.trim()).toBe('Expected Text');

// 3. For partial matches
await expect(element).toContainText('partial text');

// 4. For arrays (order-independent)
const names = await productsPage.getAllProductNames();
expect(names.sort()).toEqual(expectedNames.sort());

// 5. Add debugging
console.log('Actual:', subtotal);
console.log('Expected:', 29.99);
```

### 5. Login Failures

**Problem**: Login not working or error messages appearing

**Solutions**:
```typescript
// 1. Verify correct user type
// Wrong: await loginPage.login('wrong_user', 'wrong_pass');
// Right: await loginPage.loginWithValidUser();

// 2. Check error message
const error = await loginPage.getErrorMessage();
console.log('Error:', error);

// 3. Verify login page loaded first
await loginPage.verifyLoginPageLoaded();

// 4. Try different user types
await loginPage.loginWithPerformanceUser();

// 5. Check if user is locked
if (error.includes('locked')) {
  // Handle locked user scenario
}
```

### 6. Cart/Checkout Issues

**Problem**: Cart badge not updating or checkout steps failing

**Solutions**:
```typescript
// 1. Verify item added
await productsPage.addProductToCart(productName);
const count = await productsPage.getCartBadgeCount();
expect(count).toBe(1);

// 2. Wait for badge to update
await page.waitForLoadState('networkidle');
const newCount = await productsPage.getCartBadgeCount();

// 3. Verify prices match
const price = await productsPage.getProductPrice(productName);
const expectedPrice = TEST_DATA.products.backpack.priceValue;
expect(price).toBe(expectedPrice);

// 4. Check calculations
const subtotal = await cartPage.getSubtotal();
const expectedSubtotal = helpers.calculateTotalPrice([price]);
expect(subtotal).toBe(expectedSubtotal);

// 5. For checkout errors, verify form data
await checkoutPage.verifyCheckoutStep1PageLoaded();
const firstName = await checkoutPage.getFirstNameValue();
console.log('First Name:', firstName);
```

### 7. Sort/Filter Not Working

**Problem**: Products not sorting correctly

**Solutions**:
```typescript
// 1. Verify sort option value
await productsPage.sortProducts(TEST_DATA.sortOptions.priceAsc);

// 2. Wait after sorting
await page.waitForLoadState('networkidle');

// 3. Get and log results
const prices = await productsPage.getAllProductPrices();
console.log('Prices:', prices);

// 4. Verify with simpler check
const firstPrice = prices[0];
const lastPrice = prices[prices.length - 1];
expect(firstPrice).toBeLessThanOrEqual(lastPrice);

// 5. Take screenshot for visual inspection
await page.screenshot({ path: 'sort-result.png' });
```

### 8. Navigation Issues

**Problem**: Page not navigating to correct URL

**Solutions**:
```typescript
// 1. Verify URL after navigation
await productsPage.navigateToProductsPage();
const currentUrl = productsPage.getCurrentUrl();
console.log('Current URL:', currentUrl);

// 2. Use explicit waits
await productsPage.waitForUrlContains('inventory');

// 3. Check for redirects
if (!currentUrl.includes('inventory')) {
  // Handle redirect
}

// 4. Try direct URL
await productsPage.goto(TEST_DATA.inventoryUrl);

// 5. Verify page loaded
await productsPage.verifyProductsPageLoaded();
```

### 9. Price Calculation Issues

**Problem**: Prices don't match expected totals

**Solutions**:
```typescript
// 1. Extract prices correctly
const priceText = '$29.99';
const price = helpers.extractPriceValue(priceText);
console.log('Extracted:', price); // Should be 29.99

// 2. Use calculation helpers
const total = helpers.calculateTotalPrice([10, 20, 30]);
console.log('Total:', total); // Should be 60

// 3. Handle tax calculation
const subtotal = 100;
const tax = helpers.calculateTax(subtotal, 0.08);
const total = helpers.calculateTotalWithTax(subtotal, 0.08);
console.log('Tax:', tax, 'Total:', total);

// 4. Handle rounding
const rounded = Math.round(price * 100) / 100;
expect(rounded).toBe(29.99);

// 5. Compare totals from page
const pageTotal = await cartPage.getTotal();
const calculatedTotal = helpers.calculateTotalWithTax(subtotal);
expect(Math.round(pageTotal * 100) / 100).toBe(
  Math.round(calculatedTotal * 100) / 100
);
```

### 10. Performance Issues

**Problem**: Tests running slowly

**Solutions**:
```typescript
// 1. Reduce unnecessary waits
// Bad
await helpers.wait(5000);

// Good
await helpers.waitAndClick(element);

// 2. Use specific waits
// Bad
await page.waitForLoadState('domcontentloaded');

// Good
await page.waitForLoadState('networkidle');

// 3. Parallel execution
// In playwright.config.ts
fullyParallel: true,
workers: 4,

// 4. Reduce retries
// In playwright.config.ts
retries: process.env.CI ? 2 : 0,

// 5. Use faster operations
// Instead of multiple locators, use one
const count = await page.locator('[data-test="cart-item"]').count();
```

## Debug Techniques

### 1. Enable Debug Logging
```typescript
// Set environment variable
PWDEBUG=1 npx playwright test

// Or use debug method
await page.pause();
```

### 2. Take Screenshots
```typescript
// At any point in test
await page.screenshot({ path: 'debug-screenshot.png' });

// Or use helper
await helpers.takeScreenshot(page, 'test-name');
```

### 3. Console Logging
```typescript
// Log element text
const text = await element.textContent();
console.log('Element text:', text);

// Log locator status
const isVisible = await element.isVisible();
console.log('Is visible:', isVisible);

// Log multiple values
console.log({
  url: page.url(),
  title: await page.title(),
  count: await productsPage.getProductCount(),
});
```

### 4. Video Recording
```typescript
// In playwright.config.ts
use: {
  video: 'retain-on-failure', // or 'on'
}

// Videos saved in: test-results/
```

### 5. Trace Recording
```typescript
// In playwright.config.ts
use: {
  trace: 'on-first-retry',
}

// View trace
npx playwright show-trace test-results/.../trace.zip
```

## Performance Optimization

### 1. Reduce Test Data
```typescript
// Instead of testing all 6 products
// Test just 2 for quicker feedback
const testProducts = [
  TEST_DATA.products.backpack,
  TEST_DATA.products.bikeLight,
];
```

### 2. Skip Verification Steps
```typescript
// During development, skip some verifications
if (process.env.FULL_TEST) {
  await productsPage.verifyProductsSortedByPriceAsc();
}
```

### 3. Reuse Authentication
```typescript
// Instead of login for every test, reuse session
test.beforeEach(async ({ page }) => {
  const context = await browser.newContext({
    storageState: 'auth.json', // Reuse cookies/storage
  });
});
```

### 4. Parallel Test Groups
```typescript
test.describe.parallel('Group 1', () => {
  test('Test 1', async () => { });
  test('Test 2', async () => { });
});

test.describe.parallel('Group 2', () => {
  test('Test 3', async () => { });
  test('Test 4', async () => { });
});
```

## Quick Checklist for New Issues

- [ ] Check internet connectivity
- [ ] Verify selector in browser console
- [ ] Add explicit wait before action
- [ ] Check if element is in iframe/shadow DOM
- [ ] Verify test data values are correct
- [ ] Use `--debug` mode to inspect
- [ ] Take screenshot at point of failure
- [ ] Check browser console for errors
- [ ] Increase timeout values
- [ ] Run test in isolation (`-g "test name"`)
- [ ] Check latest Playwright version
- [ ] Review recent code changes

---

**For more help**: Run tests with `--debug` and use DevTools to inspect elements
