import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { SearchCustomerPage } from '../pages/SearchCustomerPage';

test('Search for a customer after successful login', async ({ page }) => {
  const username = process.env.RAZORSYNC_USERNAME;
  const password = process.env.RAZORSYNC_PASSWORD;
  const customerName = process.env.RAZORSYNC_CUSTOMER_SEARCH_TERM ?? '7.49 Regression';

  if (!username || !password) {
    throw new Error('Set RAZORSYNC_USERNAME and RAZORSYNC_PASSWORD');
  }

  const loginPage = new LoginPage(page);
  const searchCustomerPage = new SearchCustomerPage(page);

  await loginPage.navigateToLogin();
  await expect(loginPage.username).toBeVisible();
  await Promise.all([
    searchCustomerPage.waitUntilLoaded(),
    loginPage.login(username, password),
  ]);
  await expect(loginPage.username).toBeHidden();

  await searchCustomerPage.searchCustomer(customerName);
  await expect(searchCustomerPage.customerCount).toHaveText(/^[1-9]\d* Customers$/);
  await expect(page.getByText(customerName, { exact: true }).first()).toBeVisible();
});