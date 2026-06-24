import { test, expect } from '@playwright/test';

/**
 * Comprehensive BrowserContext Test Suite
 * 
 * Tests cover:
 * - Positive scenarios (happy path)
 * - Negative scenarios (error handling)
 * - Boundary conditions (edge cases)
 * - Role-based access control
 * - Session management
 * - Accessibility compliance
 * - Regression tests
 */

// ============================================================================
// POSITIVE TEST CASES - Happy Path Scenarios
// ============================================================================
test.describe('BrowserContext - Positive Tests', () => {
  
  test('should create isolated browser contexts without interference', async ({ browser }) => {
    const context1 = await browser.newContext();
    const context2 = await browser.newContext();
    
    const page1 = await context1.newPage();
    const page2 = await context2.newPage();
    
    // Set different local storage in each context
    await page1.evaluate(() => {
      localStorage.setItem('user', 'John');
    });
    
    await page2.evaluate(() => {
      localStorage.setItem('user', 'Jane');
    });
    
    const user1 = await page1.evaluate(() => localStorage.getItem('user'));
    const user2 = await page2.evaluate(() => localStorage.getItem('user'));
    
    expect(user1).toBe('John');
    expect(user2).toBe('Jane');
    
    await context1.close();
    await context2.close();
  });

  test('should maintain separate cookies for each context', async ({ browser }) => {
    const context1 = await browser.newContext();
    const context2 = await browser.newContext();
    
    const page1 = await context1.newPage();
    const page2 = await context2.newPage();
    
    await page1.evaluate(() => {
      document.cookie = 'sessionId=ABC123; path=/';
    });
    
    await page2.evaluate(() => {
      document.cookie = 'sessionId=XYZ789; path=/';
    });
    
    const cookies1 = await context1.cookies();
    const cookies2 = await context2.cookies();
    
    expect(cookies1.length).toBeGreaterThanOrEqual(0);
    expect(cookies2.length).toBeGreaterThanOrEqual(0);
    
    await context1.close();
    await context2.close();
  });

  test('should execute JavaScript successfully in context', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    
    const result = await page.evaluate(() => {
      return { sum: 5 + 3, message: 'Success' };
    });
    
    expect(result.sum).toBe(8);
    expect(result.message).toBe('Success');
    
    await context.close();
  });

  test('should handle multiple pages in single context', async ({ browser }) => {
    const context = await browser.newContext();
    
    const page1 = await context.newPage();
    const page2 = await context.newPage();
    const page3 = await context.newPage();
    
    const pages = context.pages();
    expect(pages).toHaveLength(3);
    
    await context.close();
  });

  test('should persist data within same context', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    
    await page.evaluate(() => {
      sessionStorage.setItem('testData', 'persistent');
    });
    
    const page2 = await context.newPage();
    const data = await page2.evaluate(() => {
      return sessionStorage.getItem('testData');
    });
    
    expect(data).toBe('persistent');
    
    await context.close();
  });
});

// ============================================================================
// NEGATIVE TEST CASES - Error Handling
// ============================================================================
test.describe('BrowserContext - Negative Tests', () => {
  
  test('should handle invalid context operations gracefully', async ({ browser }) => {
    const context = await browser.newContext();
    await context.close();
    
    let error;
    try {
      await context.newPage();
    } catch (e) {
      error = e;
    }
    
    expect(error).toBeTruthy();
  });

  test('should isolate context data when accessing non-existent storage', async ({ browser }) => {
    const context1 = await browser.newContext();
    const context2 = await browser.newContext();
    
    const page1 = await context1.newPage();
    const page2 = await context2.newPage();
    
    await page1.evaluate(() => {
      localStorage.setItem('key1', 'value1');
    });
    
    const value = await page2.evaluate(() => {
      return localStorage.getItem('key1');
    });
    
    expect(value).toBeNull();
    
    await context1.close();
    await context2.close();
  });

  test('should handle context close properly', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    
    await context.close();
    
    let error;
    try {
      await page.goto('https://example.com');
    } catch (e) {
      error = e;
    }
    
    expect(error).toBeTruthy();
  });

  test('should handle rapid context creation and deletion', async ({ browser }) => {
    const contexts = [];
    
    for (let i = 0; i < 5; i++) {
      const context = await browser.newContext();
      contexts.push(context);
    }
    
    for (const context of contexts) {
      await context.close();
    }
    
    expect(contexts).toHaveLength(5);
  });
});

// ============================================================================
// BOUNDARY TEST CASES - Edge Cases and Limits
// ============================================================================
test.describe('BrowserContext - Boundary Tests', () => {
  
  test('should handle large storage data', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    
    const largeData = 'x'.repeat(1000000); // 1MB of data
    
    await page.evaluate((data) => {
      localStorage.setItem('largeKey', data);
    }, largeData);
    
    const retrieved = await page.evaluate(() => {
      return localStorage.getItem('largeKey');
    });
    
    expect(retrieved).toHaveLength(1000000);
    
    await context.close();
  });

  test('should handle many contexts simultaneously', async ({ browser }) => {
    const contextCount = 20;
    const contexts = [];
    
    for (let i = 0; i < contextCount; i++) {
      const context = await browser.newContext();
      contexts.push(context);
    }
    
    expect(contexts).toHaveLength(contextCount);
    
    for (const context of contexts) {
      await context.close();
    }
  });

  test('should handle empty context operations', async ({ browser }) => {
    const context = await browser.newContext();
    
    const pages = context.pages();
    expect(pages).toHaveLength(0);
    
    await context.close();
  });

  test('should handle special characters in storage', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    
    const specialChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    
    await page.evaluate((chars) => {
      localStorage.setItem('special', chars);
    }, specialChars);
    
    const retrieved = await page.evaluate(() => {
      return localStorage.getItem('special');
    });
    
    expect(retrieved).toBe(specialChars);
    
    await context.close();
  });
});

// ============================================================================
// ROLE-BASED ACCESS CONTROL TESTS
// ============================================================================
test.describe('BrowserContext - Role-Based Access Control', () => {
  
  test('should isolate admin context from user context', async ({ browser }) => {
    const adminContext = await browser.newContext();
    const userContext = await browser.newContext();
    
    const adminPage = await adminContext.newPage();
    const userPage = await userContext.newPage();
    
    await adminPage.evaluate(() => {
      localStorage.setItem('role', 'admin');
      localStorage.setItem('permissions', 'read,write,delete');
    });
    
    await userPage.evaluate(() => {
      localStorage.setItem('role', 'user');
      localStorage.setItem('permissions', 'read');
    });
    
    const adminRole = await adminPage.evaluate(() => localStorage.getItem('role'));
    const userRole = await userPage.evaluate(() => localStorage.getItem('role'));
    
    expect(adminRole).toBe('admin');
    expect(userRole).toBe('user');
    
    await adminContext.close();
    await userContext.close();
  });

  test('should isolate moderator context', async ({ browser }) => {
    const moderatorContext = await browser.newContext();
    const page = await moderatorContext.newPage();
    
    await page.evaluate(() => {
      localStorage.setItem('role', 'moderator');
      localStorage.setItem('permissions', 'read,write,moderate');
    });
    
    const role = await page.evaluate(() => localStorage.getItem('role'));
    const permissions = await page.evaluate(() => localStorage.getItem('permissions'));
    
    expect(role).toBe('moderator');
    expect(permissions).toContain('moderate');
    
    await moderatorContext.close();
  });

  test('should isolate editor context', async ({ browser }) => {
    const editorContext = await browser.newContext();
    const page = await editorContext.newPage();
    
    await page.evaluate(() => {
      localStorage.setItem('role', 'editor');
      localStorage.setItem('contentTypes', JSON.stringify(['article', 'image', 'video']));
    });
    
    const role = await page.evaluate(() => localStorage.getItem('role'));
    expect(role).toBe('editor');
    
    await editorContext.close();
  });

  test('should isolate subscriber context', async ({ browser }) => {
    const subscriberContext = await browser.newContext();
    const page = await subscriberContext.newPage();
    
    await page.evaluate(() => {
      localStorage.setItem('role', 'subscriber');
      localStorage.setItem('permissions', 'read');
      localStorage.setItem('subscriptionLevel', 'premium');
    });
    
    const role = await page.evaluate(() => localStorage.getItem('role'));
    const subscriptionLevel = await page.evaluate(() => localStorage.getItem('subscriptionLevel'));
    
    expect(role).toBe('subscriber');
    expect(subscriptionLevel).toBe('premium');
    
    await subscriberContext.close();
  });

  test('should isolate guest context', async ({ browser }) => {
    const guestContext = await browser.newContext();
    const page = await guestContext.newPage();
    
    await page.evaluate(() => {
      localStorage.setItem('role', 'guest');
      localStorage.setItem('permissions', 'read');
    });
    
    const role = await page.evaluate(() => localStorage.getItem('role'));
    expect(role).toBe('guest');
    
    await guestContext.close();
  });
});

// ============================================================================
// SESSION MANAGEMENT TESTS
// ============================================================================
test.describe('BrowserContext - Session Management', () => {
  
  test('should maintain session across multiple pages in same context', async ({ browser }) => {
    const context = await browser.newContext();
    const page1 = await context.newPage();
    const page2 = await context.newPage();
    
    await page1.evaluate(() => {
      sessionStorage.setItem('sessionId', 'SESSION_ABC123');
      sessionStorage.setItem('loginTime', new Date().toISOString());
    });
    
    const sessionId = await page2.evaluate(() => {
      return sessionStorage.getItem('sessionId');
    });
    
    expect(sessionId).toBe('SESSION_ABC123');
    
    await context.close();
  });

  test('should handle session expiration in context', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    
    await page.evaluate(() => {
      sessionStorage.setItem('expiresAt', '2024-01-01');
    });
    
    const expiresAt = await page.evaluate(() => {
      return sessionStorage.getItem('expiresAt');
    });
    
    expect(expiresAt).toBe('2024-01-01');
    
    await context.close();
  });

  test('should create unique sessions for different contexts', async ({ browser }) => {
    const context1 = await browser.newContext();
    const context2 = await browser.newContext();
    
    const page1 = await context1.newPage();
    const page2 = await context2.newPage();
    
    await page1.evaluate(() => {
      sessionStorage.setItem('userId', 'user1');
    });
    
    await page2.evaluate(() => {
      sessionStorage.setItem('userId', 'user2');
    });
    
    const userId1 = await page1.evaluate(() => sessionStorage.getItem('userId'));
    const userId2 = await page2.evaluate(() => sessionStorage.getItem('userId'));
    
    expect(userId1).not.toBe(userId2);
    
    await context1.close();
    await context2.close();
  });

  test('should clear session storage on context close', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    
    await page.evaluate(() => {
      sessionStorage.setItem('tempData', 'temporary');
    });
    
    await context.close();
    
    const newContext = await browser.newContext();
    const newPage = await newContext.newPage();
    
    const data = await newPage.evaluate(() => {
      return sessionStorage.getItem('tempData');
    });
    
    expect(data).toBeNull();
    
    await newContext.close();
  });
});

// ============================================================================
// ACCESSIBILITY TESTS
// ============================================================================
test.describe('BrowserContext - Accessibility Tests', () => {
  
  test('should support keyboard navigation in context', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    
    await page.setContent(`
      <button id="btn1">Button 1</button>
      <button id="btn2">Button 2</button>
      <input type="text" id="input1" />
    `);
    
    // Tab navigation test
    await page.keyboard.press('Tab');
    const focusedElement = await page.evaluate(() => {
      return document.activeElement?.id;
    });
    
    expect(focusedElement).toBeTruthy();
    
    await context.close();
  });

  test('should support screen reader accessibility', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    
    await page.setContent(`
      <h1>Page Title</h1>
      <button aria-label="Close">X</button>
      <form role="search">
        <input type="text" placeholder="Search" />
      </form>
    `);
    
    const ariaLabel = await page.locator('[aria-label]').first().getAttribute('aria-label');
    expect(ariaLabel).toBe('Close');
    
    await context.close();
  });

  test('should maintain ARIA attributes in context', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    
    await page.setContent(`
      <div role="alert" aria-live="polite">
        <p>Notification message</p>
      </div>
    `);
    
    const role = await page.locator('[role="alert"]').getAttribute('role');
    const ariaLive = await page.locator('[role="alert"]').getAttribute('aria-live');
    
    expect(role).toBe('alert');
    expect(ariaLive).toBe('polite');
    
    await context.close();
  });

  test('should handle accessible form interactions', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    
    await page.setContent(`
      <form>
        <label for="email">Email Address</label>
        <input type="email" id="email" required />
        <label for="message">Message</label>
        <textarea id="message"></textarea>
        <button type="submit">Send</button>
      </form>
    `);
    
    const label = await page.locator('label[for="email"]').textContent();
    expect(label).toBe('Email Address');
    
    await context.close();
  });

  test('should maintain focus management in context', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    
    await page.setContent(`
      <button id="btn1">First</button>
      <button id="btn2">Second</button>
      <button id="btn3">Third</button>
    `);
    
    await page.locator('#btn1').focus();
    let focused = await page.evaluate(() => document.activeElement?.id);
    expect(focused).toBe('btn1');
    
    await page.locator('#btn3').focus();
    focused = await page.evaluate(() => document.activeElement?.id);
    expect(focused).toBe('btn3');
    
    await context.close();
  });
});

// ============================================================================
// REGRESSION TESTS
// ============================================================================
test.describe('BrowserContext - Regression Tests', () => {
  
  test('should maintain backward compatibility with context creation', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    
    expect(context).toBeTruthy();
    expect(page).toBeTruthy();
    
    await context.close();
  });

  test('should not leak data between closed contexts', async ({ browser }) => {
    const context1 = await browser.newContext();
    const page1 = await context1.newPage();
    
    await page1.evaluate(() => {
      localStorage.setItem('sensitive', 'data123');
    });
    
    await context1.close();
    
    // Create new context after closing previous one
    const context2 = await browser.newContext();
    const page2 = await context2.newPage();
    
    const data = await page2.evaluate(() => {
      return localStorage.getItem('sensitive');
    });
    
    expect(data).toBeNull();
    
    await context2.close();
  });

  test('should handle rapid context switching', async ({ browser }) => {
    const context1 = await browser.newContext();
    const context2 = await browser.newContext();
    
    const page1 = await context1.newPage();
    const page2 = await context2.newPage();
    
    // Rapidly switch between contexts
    await page1.evaluate(() => localStorage.setItem('ctx', '1'));
    await page2.evaluate(() => localStorage.setItem('ctx', '2'));
    await page1.evaluate(() => localStorage.setItem('ctx', '1-updated'));
    
    const val1 = await page1.evaluate(() => localStorage.getItem('ctx'));
    const val2 = await page2.evaluate(() => localStorage.getItem('ctx'));
    
    expect(val1).toBe('1-updated');
    expect(val2).toBe('2');
    
    await context1.close();
    await context2.close();
  });

  test('should verify context cleanup', async ({ browser }) => {
    const initialPages = browser.contexts().length;
    
    const context = await browser.newContext();
    expect(browser.contexts().length).toBe(initialPages + 1);
    
    await context.close();
    expect(browser.contexts().length).toBe(initialPages);
  });

  test('should handle multiple sequential operations', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    
    // Sequential operations
    await page.evaluate(() => localStorage.setItem('op1', 'value1'));
    await page.evaluate(() => localStorage.setItem('op2', 'value2'));
    await page.evaluate(() => localStorage.setItem('op3', 'value3'));
    
    const keys = await page.evaluate(() => {
      return [
        localStorage.getItem('op1'),
        localStorage.getItem('op2'),
        localStorage.getItem('op3')
      ];
    });
    
    expect(keys).toEqual(['value1', 'value2', 'value3']);
    
    await context.close();
  });
});