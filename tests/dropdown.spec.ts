import {test, expect} from '@playwright/test';

test('Verify the dropdown functionality', async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/');

    await page.getByRole('link', {name: 'Dropdown', exact: true}).click();
    await page.locator('#dropdown').selectOption('2');
    await expect(page.locator('#dropdown')).toHaveValue('2');
    await page.pause();
})
