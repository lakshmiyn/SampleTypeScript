import {test, expect} from '@playwright/test'

test('test3', async({baseURL, page})=>{
     if (!baseURL) {
    throw new Error('No base URL is configured in playwright.config.ts');
  }

  console.log('Base URL:', baseURL);
  await page.goto(baseURL);
  await page.title()
  console.log("hello world")

})