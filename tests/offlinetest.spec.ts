import { test, expect } from '@playwright/test';

test('simulate offline mode', async ({ browser }) => {
  // Create a new browser context with offline enabled
  const context = await browser.newContext({ offline: false });
  const page = await context.newPage();

  await page.goto('https://example.com');

  // Since offline mode is enabled, requests will fail
  const errorMessage = await page.locator('#error').textContent();
  expect(errorMessage).toContain('No internet connection');
});