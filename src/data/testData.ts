/**
 * Test Data for saucedemo.com
 * Contains all test data, credentials, and configuration
 */

export const TEST_DATA = {
  // User Credentials
  users: {
    validUser: {
      username: 'standard_user',
      password: 'secret_sauce',
    },
    performanceUser: {
      username: 'performance_glitch_user',
      password: 'secret_sauce',
    },
    problemUser: {
      username: 'problem_user',
      password: 'secret_sauce',
    },
    lockedUser: {
      username: 'locked_out_user',
      password: 'secret_sauce',
    },
    invalidUser: {
      username: 'invalid_user',
      password: 'invalid_password',
    },
  },

  // URL Configuration
  baseUrl: 'https://www.saucedemo.com',
  loginUrl: 'https://www.saucedemo.com/',
  inventoryUrl: 'https://www.saucedemo.com/inventory.html',
  cartUrl: 'https://www.saucedemo.com/cart.html',
  checkoutUrl: 'https://www.saucedemo.com/checkout-step-one.html',
  checkoutStepTwoUrl: 'https://www.saucedemo.com/checkout-step-two.html',
  checkoutCompleteUrl: 'https://www.saucedemo.com/checkout-complete.html',

  // Product Data
  products: {
    backpack: {
      name: 'Sauce Labs Backpack',
      id: 'sauce-labs-backpack',
      price: '$29.99',
      priceValue: 29.99,
    },
    bikeLight: {
      name: 'Sauce Labs Bike Light',
      id: 'sauce-labs-bike-light',
      price: '$9.99',
      priceValue: 9.99,
    },
    boltTshirt: {
      name: 'Sauce Labs Bolt T-Shirt',
      id: 'sauce-labs-bolt-t-shirt',
      price: '$15.99',
      priceValue: 15.99,
    },
    fleeceJacket: {
      name: 'Sauce Labs Fleece Jacket',
      id: 'sauce-labs-fleece-jacket',
      price: '$49.99',
      priceValue: 49.99,
    },
    onesie: {
      name: 'Sauce Labs Onesie',
      id: 'sauce-labs-onesie',
      price: '$7.99',
      priceValue: 7.99,
    },
    redTshirt: {
      name: 'Test.allTheThings() T-Shirt (Red)',
      id: 'test-allthethings-t-shirt-red',
      price: '$15.99',
      priceValue: 15.99,
    },
  },

  // Checkout Information
  checkoutInfo: {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '12345',
    email: 'john.doe@example.com',
  },

  // Error Messages
  errorMessages: {
    lockedOutUser: 'Sorry, this user has been locked out.',
    invalidCredentials: 'Username and password do not match any user in this service',
    emptyUsername: 'Username is required',
    emptyPassword: 'Password is required',
  },

  // Filter/Sort Options
  sortOptions: {
    nameAsc: 'az',
    nameDesc: 'za',
    priceAsc: 'lohi',
    priceDesc: 'hilo',
  },

  // Timeouts (in milliseconds)
  timeouts: {
    short: 5000,
    medium: 10000,
    long: 30000,
  },

  // Common wait times
  waitTimes: {
    pageLoad: 5000,
    elementAppear: 5000,
    elementDisappear: 5000,
  },
};
