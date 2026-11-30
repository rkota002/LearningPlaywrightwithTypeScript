import {test, expect} from '@playwright/test';

test('google search functionaality', async ({page}) => {

    await page.goto('https://www.google.com/');

    await page.getByRole('button', {name: 'Do Not Use Chrome'}).click();
   // await page.pause();
    await page.getByRole('combobox', {name: 'Search'}).click();

    const searchbox=page.getByRole('combobox', {name: 'Search'});
    await searchbox.fill('Playwright');
    await searchbox.press('Enter');

    await expect(page).toHaveURL(/.*search.*/); 
    
    
});