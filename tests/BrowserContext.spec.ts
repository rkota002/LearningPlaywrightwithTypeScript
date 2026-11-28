import { test, expect, BrowserContext, Page } from '@playwright/test';

test('Admin and User login', async ({ browser }) => {

  // Admin Context
  const adminContext: BrowserContext = await browser.newContext();
  const adminPage: Page = await adminContext.newPage();

  await adminPage.goto('https://ram.dev.razorsync.com/7/login');

  await adminPage.getByPlaceholder('User Name').fill('ram');
  await adminPage.getByPlaceholder('Password').fill('Razor@3333');
  await adminPage.getByRole('button', { name: 'LOG IN' }).click();

  await expect(adminPage).toHaveURL(/\/7\/customer(?:[?#].*)?$/);

  // User Context
  const userContext: BrowserContext = await browser.newContext();
  const userPage: Page = await userContext.newPage();

  await userPage.goto('https://ram.dev.razorsync.com/7/login');

  await userPage.getByPlaceholder('User Name').fill('userrole');
  await userPage.getByPlaceholder('Password').fill('Razor@33333');
  await userPage.getByRole('button', { name: 'LOG IN' }).click();

  await expect(userPage).toHaveURL(/\/7\/customer(?:[?#].*)?$/);

  console.log('Admin and User logged in successfully');

  await adminContext.close();
  await userContext.close();
});