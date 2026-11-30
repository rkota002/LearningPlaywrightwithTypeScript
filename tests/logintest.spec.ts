
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { SearchCustomerPage } from '../pages/SearchCustomerPage';

test('Verify Razorsync login functionality', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const searchCustomerPage = new SearchCustomerPage(page);

  const username = process.env.RAZORSYNC_USERNAME;
  const password = process.env.RAZORSYNC_PASSWORD;

  if (!username || !password) 
  {
    throw new Error('Set RAZORSYNC_USERNAME and RAZORSYNC_PASSWORD');
  }

  await loginPage.navigateToLogin();
  await expect(loginPage.username).toBeVisible();
  await expect(page).toHaveURL(/\/7\/login(?:[?#].*)?$/);

  await Promise.all([
    searchCustomerPage.waitUntilLoaded(),
    loginPage.login(username, password),
  ]);

  await expect(loginPage.username).toBeHidden();
});
