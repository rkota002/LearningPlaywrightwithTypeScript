import { test } from '@playwright/test';

test('Take screenshot', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/');

  await page.screenshot({path: `screenshots/the-internet-homepage+${Math.random().toString(36).substr(2, 9)}.png`,fullPage: true});
});