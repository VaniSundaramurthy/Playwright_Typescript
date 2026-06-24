# Quick Reference Guide - SauceDemo POM Framework

## File Structure

```
src/
├── pages/
│   ├── BasePage.ts          (Base class - 20+ methods)
│   ├── LoginPage.ts         (Login operations - 18+ methods)
│   ├── ProductsPage.ts      (Products operations - 25+ methods)
│   ├── CartPage.ts          (Cart operations - 20+ methods)
│   └── CheckoutPage.ts      (Checkout operations - 25+ methods)
├── data/
│   └── testData.ts          (All test data & configuration)
└── utils/
    └── helpers.ts           (25+ utility functions)

tests/
└── saucedemo.spec.ts        (40+ test cases)
```

## Test Data Quick Reference

### Users
```typescript
TEST_DATA.users.validUser              // standard_user
TEST_DATA.users.performanceUser        // performance_glitch_user
TEST_DATA.users.problemUser            // problem_user
TEST_DATA.users.lockedUser             // locked_out_user
TEST_DATA.users.invalidUser            // invalid_user
```

### Products
```typescript
TEST_DATA.products.backpack            // $29.99
TEST_DATA.products.bikeLight           // $9.99
TEST_DATA.products.boltTshirt          // $15.99
TEST_DATA.products.fleeceJacket        // $49.99
TEST_DATA.products.onesie              // $7.99
TEST_DATA.products.redTshirt           // $15.99
```

### URLs
```typescript
TEST_DATA.baseUrl                      // https://www.saucedemo.com
TEST_DATA.loginUrl
TEST_DATA.inventoryUrl
TEST_DATA.cartUrl
TEST_DATA.checkoutUrl
TEST_DATA.checkoutStepTwoUrl
TEST_DATA.checkoutCompleteUrl
```

### Timeouts
```typescript
TEST_DATA.timeouts.short               // 5000ms
TEST_DATA.timeouts.medium              // 10000ms
TEST_DATA.timeouts.long                // 30000ms
```

## Page Object Methods Quick Reference

### LoginPage
```typescript
navigateToLoginPage()
loginWithValidUser()
loginWithPerformanceUser()
loginWithProblemUser()
loginWithLockedUser()
loginWithInvalidCredentials()
enterUsername(username)
enterPassword(password)
clickLoginButton()
login(username, password)
getErrorMessage()
verifyErrorMessageDisplayed()
verifyErrorMessageContains(text)
verifyLoginPageLoaded()
getUsernameValue()
getPasswordValue()
clearUsername()
clearPassword()
```

### ProductsPage
```typescript
navigateToProductsPage()
addProductToCart(productName)
addMultipleProductsToCart(productNames)
removeProductFromCart(productName)
getCartBadgeCount()
verifyCartBadgeCount(count)
clickCartLink()
getAllProductNames()
getAllProductPrices()
getProductPrice(productName)
sortProductsByNameAsc()
sortProductsByNameDesc()
sortProductsByPriceAsc()
sortProductsByPriceDesc()
verifyProductsSortedByNameAsc()
verifyProductsSortedByNameDesc()
verifyProductsSortedByPriceAsc()
verifyProductsSortedByPriceDesc()
getProductCount()
verifyProductExists(productName)
verifyProductNotExists(productName)
logout()
```

### CartPage
```typescript
navigateToCartPage()
removeItemFromCart(itemName)
getCartItemCount()
verifyCartItemCount(count)
getAllCartItemNames()
getAllCartItemPrices()
getSubtotal()
getTax()
getTotal()
verifySubtotal(amount)
verifyTax(amount)
verifyTotal(amount)
clickContinueShoppingButton()
clickCheckoutButton()
verifyCartPageLoaded()
verifyCartIsEmpty()
verifyCartIsNotEmpty()
verifyItemExistsInCart(itemName)
verifyItemNotExistsInCart(itemName)
calculateExpectedSubtotal(prices)
calculateExpectedTax(subtotal)
calculateExpectedTotal(subtotal)
```

### CheckoutPage
```typescript
// Navigation
navigateToCheckoutStep1()
navigateToCheckoutStep2()
navigateToCheckoutComplete()

// Form Operations
fillCheckoutForm(firstName, lastName, postalCode)
completeCheckoutStep1(firstName, lastName, postalCode)
enterFirstName(firstName)
enterLastName(lastName)
enterPostalCode(postalCode)
getFirstNameValue()
getLastNameValue()
getPostalCodeValue()
clearFirstName()
clearLastName()
clearPostalCode()

// Navigation
clickContinueButton()
clickCancelButton()
clickFinishButton()
clickBackToHomeButton()

// Order Summary
getOrderSubtotal()
getOrderTax()
getOrderTotal()
getOrderItemsCount()
verifyOrderSummary(subtotal, tax, total)

// Completion
getCompleteHeaderText()
getCompleteMessageText()
verifyCheckoutStep1PageLoaded()
verifyCheckoutStep2PageLoaded()
verifyCheckoutCompletePageLoaded()

// Error Handling
getErrorMessage()
verifyErrorMessageDisplayed()
verifyErrorMessageContains(text)
```

## Helper Functions Quick Reference

### Price Utilities
```typescript
extractPriceValue(priceText)              // "$29.99" → 29.99
formatPrice(price)                        // 29.99 → "$29.99"
calculateTotalPrice(prices)               // [10, 20] → 30
calculateTax(subtotal, taxRate)           // 100, 0.08 → 8
calculateTotalWithTax(subtotal, taxRate)  // 100, 0.08 → 108
```

### Element Utilities
```typescript
waitAndClick(element, timeout)
fillInputWithDelay(element, text, delay)
getElementText(element)
getAllElementTexts(elements)
waitForElement(selector, timeout)
verifyElementVisible(element, message)
verifyElementHidden(element, message)
isElementEnabled(element)
isElementDisabled(element)
getElementAttribute(element, attributeName)
```

### Action Utilities
```typescript
wait(ms)
retryAction(action, maxRetries, delay)
getRandomProduct()
verifyPageTitle(page, expectedTitle)
verifyPageUrl(page, expectedUrl)
takeScreenshot(page, screenshotName)
```

## Common Test Patterns

### Login and Navigate
```typescript
await loginPage.navigateToLoginPage();
await loginPage.loginWithValidUser();
await productsPage.verifyProductsPageLoaded();
```

### Add to Cart and Verify
```typescript
await productsPage.addProductToCart(TEST_DATA.products.backpack.name);
const count = await productsPage.getCartBadgeCount();
expect(count).toBe(1);
```

### Complete Purchase Flow
```typescript
// Login
await loginPage.loginWithValidUser();

// Add Products
await productsPage.addProductToCart(TEST_DATA.products.backpack.name);
await productsPage.addProductToCart(TEST_DATA.products.bikeLight.name);

// Go to Cart
await productsPage.clickCartLink();

// Checkout Step 1
await cartPage.clickCheckoutButton();
await checkoutPage.completeCheckoutStep1(
  TEST_DATA.checkoutInfo.firstName,
  TEST_DATA.checkoutInfo.lastName,
  TEST_DATA.checkoutInfo.postalCode
);

// Checkout Step 2
await checkoutPage.clickFinishButton();
await checkoutPage.verifyCheckoutCompletePageLoaded();
```

### Sort and Verify
```typescript
await productsPage.sortProductsByPriceAsc();
await productsPage.verifyProductsSortedByPriceAsc();
```

### Error Handling
```typescript
await loginPage.loginWithLockedUser();
await loginPage.verifyErrorMessageContains(TEST_DATA.errorMessages.lockedOutUser);
```

## Tips & Best Practices

1. **Always initialize page objects in beforeEach**
   ```typescript
   test.beforeEach(async ({ page }) => {
     loginPage = new LoginPage(page);
     productsPage = new ProductsPage(page);
   });
   ```

2. **Use TEST_DATA for all test values**
   ```typescript
   // Good
   await loginPage.login(TEST_DATA.users.validUser.username, TEST_DATA.users.validUser.password);
   
   // Bad
   await loginPage.login('standard_user', 'secret_sauce');
   ```

3. **Use helper functions for common operations**
   ```typescript
   // Instead of calculating manually, use:
   const total = helpers.calculateTotalWithTax(subtotal);
   ```

4. **Use descriptive test names**
   ```typescript
   test('should complete full checkout with valid data');
   test('should display error when first name is missing');
   ```

5. **Verify intermediate steps**
   ```typescript
   await loginPage.verifyLoginPageLoaded();
   await productsPage.verifyProductsPageLoaded();
   ```

## Running Tests

```bash
# All tests
npx playwright test

# Specific file
npx playwright test tests/saucedemo.spec.ts

# Specific test
npx playwright test -g "should login successfully"

# With UI
npx playwright test --ui

# Debug mode
npx playwright test --debug

# View report
npx playwright show-report
```

## Test Statistics

| Category | Count |
|----------|-------|
| Page Objects | 5 |
| Page Methods | 130+ |
| Helper Functions | 25+ |
| Test Cases | 40+ |
| Test Data Objects | 50+ |
| User Types | 5 |
| Products | 6 |

---

**Note**: All selectors use `[data-test="..."]` attributes for reliability.
