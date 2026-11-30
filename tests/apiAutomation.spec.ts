import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { SearchCustomerPage } from '../pages/SearchCustomerPage';

test('GET-Verify Customer Details', async ({ page }) => {
  const username = process.env.RAZORSYNC_USERNAME;
  const password = process.env.RAZORSYNC_PASSWORD;

  if (!username || !password) {
    throw new Error('Set RAZORSYNC_USERNAME and RAZORSYNC_PASSWORD');
  }

  const loginPage = new LoginPage(page);
  const searchCustomerPage = new SearchCustomerPage(page);

  await loginPage.navigateToLogin();
  await Promise.all([
    searchCustomerPage.waitUntilLoaded(),
    loginPage.login(username, password),
  ]);

  const response = await page.request.get(
    'https://ram.dev.razorsync.com/ReactApi/customer/8085'
  );

  console.log('Status Code:', response.status());
  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  console.log('Response Body:', JSON.stringify(responseBody, null, 2));

expect(responseBody.Id).toBe(8085);
expect(responseBody.DisplayName).toBe('7.49 Regression');
expect(responseBody.CompanyName).toBe('MOTS');
});