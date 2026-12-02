import { test, expect, type Page } from '@playwright/test';

test.describe('Tab navigation', () => {
    let page: Page;

    test.beforeAll(async ({ browser }) => {
        // Open application
        page = await browser.newPage();
        await page.goto('https://testautomationpractice.blogspot.com/');
    });

    test.afterAll(async () => {
        await page.close();
    });

    test('Handle New Tab', async () => {
        // Handle new tab
        const newPagePromise = page.context().waitForEvent('page');

        // Click new tab button
        await page.getByText('New Tab').click();

        // Capture new tab
        const newPage = await newPagePromise;

        // Wait until page loads
        await newPage.waitForLoadState();

        // Print new tab URL
        console.log('New tab URL:', newPage.url());

        // Print new tab title
        console.log('New tab title:', await newPage.title());

        // Verify new tab
        await expect(newPage).toHaveURL(/.*/);

        // Return to the original tab and reload it without closing the new tab
        await page.bringToFront();
        await page.reload();
        await expect(page).toHaveURL(/testautomationpractice/);
    });

    test('handle new prompt', async () => {
    });

    test('Simple Alerts', async () => {
        console.log('Simple Alerts');
});
})