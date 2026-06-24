import { test, chromium, firefox, webkit } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';

//same interface but different Implementation
test('Cross-browser login test', async () => {
  for (const browserType of [chromium, firefox, webkit]) {
    const browser = await browserType.launch();
    const page = await browser.newPage();
    const loginPage = new LoginPage(page);

    await page.goto('https://example.com');
    await loginPage.login('admin', 'admin123');

    await browser.close();
  }
});