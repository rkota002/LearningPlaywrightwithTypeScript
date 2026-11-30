import { test } from '@playwright/test';

test('verify print table data', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/tables');

  const rows = page.locator('#table1 tr');
  const rowCount = await rows.count();

  for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
    const cells = await rows.nth(rowIndex).locator('th, td').allInnerTexts();
    console.log(`Row ${rowIndex + 1}: ${cells.join(' | ')}`);
  }
});
