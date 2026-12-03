import { expect, test } from '@playwright/test';
import { promptAlerts } from '../pageObjects/prompt.pages';
import { DataEnterPage } from '../pageObjects/dataEnter.page';

test.describe('Prompt alert', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
  });

  test('accepts the prompt alert', async ({ page }) => {
    const promptAlert = new promptAlerts(page);
    const dialogPromise = page.waitForEvent('dialog');
    const clickPromise = promptAlert.clickOnPromptAlert();

    const dialog = await dialogPromise;
    const dialogType = dialog.type();
    const msg= dialog.message();
    await dialog.accept('hello');
     await new Promise((f) => setTimeout(f, 5000));
    await clickPromise;

    expect(dialogType).toBe('prompt');
    console.log("dialog type::",dialogType)
  });

  test('Enter data', async({page})=>{
 const dataPage = new DataEnterPage(page);

 await dataPage.enterName();
 await dataPage.enterEmail();
 await dataPage.enterPhoneNumber();
 await page.setDefaultTimeout(1000);
});
});
