import {test, expect} from '@playwright/test';

test('verify drag and drop functionality', async ({page}) => {
await page.goto('https://the-internet.herokuapp.com/');
await page.getByRole('link', {name: 'Drag and Drop'}).click();

const sourceElement = page.locator('#column-a');
const targetElement = page.locator('#column-b');

await page.pause();

await sourceElement.dragTo(targetElement);
await expect(sourceElement).toHaveText('B');
await expect(targetElement).toHaveText('A');

await page.pause();

});