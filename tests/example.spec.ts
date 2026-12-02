import {test, expect} from '@playwright/test';

test('Handle New Tab', async ({ page }) => {

  await page .goto('https://testautomationpractice.blogspot.com/');

//   const newpageHandle=  page.context().waitForEvent('page');
//  await page.getByText('New Tab').click(); 

//  const newpage= await newpageHandle;
//  await newpage.waitForLoadState();        

//   console.log('New tab URL:', await newpage.url());
//   console.log('New tab title:', await newpage.title());
//   console.log(page.context().pages());
//   await page.bringToFront();
//   await page.reload();

//   const popup= page.waitForEvent('popup');
//   await page.getByText('Popup Windows').click();

//   const popupPage= await popup;
//   await popupPage.waitForLoadState();
//   console.log('Popup tab URL:', await popupPage.url());
//   console.log('Popup tab title:', await popupPage.title()); 
//   console.log(popupPage.context().pages().length);
//   popupPage.close()

  await page.bringToFront();
  console.log(page.context().pages().length);
  await page.reload();
  await page.getByPlaceholder('Enter Name').fill('Girish');
  await page.getByRole('textbox',{name: 'Enter EMail'}).fill('Girish@gmail.com');
  await page.getByRole('radio',{name: 'Male', exact: true}).check();
  await page.getByRole('checkbox',{name: 'Sunday', exact: true}).check();
  await page.locator('#country').click();
  await page.getByRole('combobox').selectOption('India');
})