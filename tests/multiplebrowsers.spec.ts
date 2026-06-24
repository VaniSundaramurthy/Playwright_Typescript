import { test, expect } from '@playwright/test';
import { GeneralPage } from '../src/pages/GeneralPage';

test.describe('Multiple Browsers Test', () => {
  let generalPage: GeneralPage;

  test.beforeEach(async ({ page }) => {
    generalPage = new GeneralPage(page);
  });

  test('Chromium browser test', async () => {
    await generalPage.navigateToUrl('https://google.com');
    await generalPage.logPageTitle();
    const isTitleValid = await generalPage.isTitleValid();
    expect(isTitleValid).toBe(true);
  });

  test('Firefox browser test', async () => {
    await generalPage.navigateToUrl('https://google.com');
    await generalPage.logPageTitle();
    const isTitleValid = await generalPage.isTitleValid();
    expect(isTitleValid).toBe(true);
  });

  test('WebKit browser test', async () => {
    await generalPage.navigateToUrl('https://google.com');
    await generalPage.logPageTitle();
    const isTitleValid = await generalPage.isTitleValid();
    expect(isTitleValid).toBe(true);
  });
});