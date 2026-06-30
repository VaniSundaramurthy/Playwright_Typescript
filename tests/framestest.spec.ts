/* Example: Frame Validation in Playwright (TypeScript)
Stripe Payment Iframe
This is a common real-world scenario where payment fields are embedded inside an iframe.

typescript */
import { test, expect } from '@playwright/test';

test('Complete payment inside Stripe iframe', async ({ page }) => {
  await page.goto('https://checkout.stripe.com'); // Example checkout page

  // Locate the iframe by title or selector
  const paymentFrame = page.frameLocator('iframe[title="Secure payment"]');

  // Fill card details inside the iframe
  await paymentFrame.getByLabel('Card number').fill('4242424242424242');
  await paymentFrame.getByLabel('Expiry').fill('12/28');
  await paymentFrame.getByLabel('CVC').fill('123');

  // Submit payment
  await paymentFrame.getByRole('button', { name: 'Pay' }).click();

  // Validate success message inside iframe
  await expect(paymentFrame.getByText('Payment successful')).toBeVisible();

  // Validate confirmation outside iframe
  await expect(page.getByRole('heading', { name: 'Order confirmed' })).toBeVisible();
});