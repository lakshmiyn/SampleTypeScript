import { test } from '@playwright/test';

test('Print configured base URL', async ({ baseURL, page }) => {
  if (!baseURL) {
    throw new Error('No base URL is configured in playwright.config.ts');
  }

  console.log('Base URL:', baseURL);
  await page.goto(baseURL);
  await page.setDefaultTimeout(2000);
});
