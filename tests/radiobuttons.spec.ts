import {test, expect} from '@playwright/test';

test('verify radio buttons', async({ page }) => {

    await page.goto('https://the-internet.herokuapp.com');
    await page.getByPlaceholder('Type a name or a word from the description').click();

    const searchbar = await page.getByPlaceholder('Type a name or a word from the description');
    await searchbar.fill('Radio Buttons');

    await page.getByRole('link', {name: 'Radio Buttons', exact:true}).click();

    const favoritecolor  = page.locator('#green');
    await favoritecolor.click();

    // Select "Tennis"
    await page.locator('input[name="sport"][value="tennis"]').check();

    // Verify "Tennis" is selected
    await expect(page.locator('input[name="sport"][value="tennis"]')).toBeChecked();

    await page.pause();

})