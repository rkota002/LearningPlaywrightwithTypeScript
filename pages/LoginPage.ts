import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username = page.getByPlaceholder('User Name');
    this.password = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'LOG IN' });
  }

  async navigateToLogin() 
  {
    await this.page.goto('https://ram.dev.razorsync.com/7/login');
  }

  async login(user: string, pass: string) 
  {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
  }
}
