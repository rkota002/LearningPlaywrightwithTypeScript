import { test, expect } from '@playwright/test';
import { CreateServiceRequestPage } from '../pages/CreateServiceRequestPage';
import { LoginPage } from '../pages/LoginPage';
import { SearchCustomerPage } from '../pages/SearchCustomerPage';

test('Login, search customer, and create a service request', async ({ page }) => {
  const username = process.env.RAZORSYNC_USERNAME;
  const password = process.env.RAZORSYNC_PASSWORD;
  const customerName = '7.49 Regression';
  const serviceRequestTitle =
    process.env.RAZORSYNC_SERVICE_REQUEST_TITLE ??
    `Automated Service Request - ${customerName} - ${Date.now()}`;
  const addressSearch = process.env.RAZORSYNC_SERVICE_ADDRESS_SEARCH ?? 'Myra Avenue';

  if (!username || !password) {
    throw new Error('Set RAZORSYNC_USERNAME and RAZORSYNC_PASSWORD');
  }

  const loginPage = new LoginPage(page);
  const searchCustomerPage = new SearchCustomerPage(page);
  const createServiceRequestPage = new CreateServiceRequestPage(page);

  await test.step('Login', async () => {
    await loginPage.navigateToLogin();
    await expect(loginPage.username).toBeVisible();
    await Promise.all([
      searchCustomerPage.waitUntilLoaded(),
      loginPage.login(username, password),
    ]);
    await expect(loginPage.username).toBeHidden();
  });

  await test.step(`Search for ${customerName}`, async () => {
    await searchCustomerPage.searchCustomer(customerName);
    await expect(searchCustomerPage.customerCount).toHaveText(/^[1-9]\d* Customers$/);
    await expect(page.getByText(customerName, { exact: true }).first()).toBeVisible();
  });

  await test.step('Create service request', async () => {
    await createServiceRequestPage.openForSelectedCustomer();
    await createServiceRequestPage.createServiceRequest(serviceRequestTitle, addressSearch);
  });
});
