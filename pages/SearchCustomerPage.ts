import { expect, Locator, Page } from '@playwright/test';

export class SearchCustomerPage {
  readonly page: Page;
  readonly customerSearch: Locator;
  readonly customerCount: Locator;

  constructor(page: Page) {
    this.page = page;
    this.customerSearch = page.locator('input[name="CustomerSearch"]');
    this.customerCount = page.getByText(/^\d+ Customers$/);
  }

  async waitUntilLoaded(): Promise<void> {
    await this.page.waitForURL(/\/7\/customer(?:\/|[?#]|$)/, { timeout: 15000 });
    await this.customerSearch.waitFor({ state: 'visible' });
    await expect(this.customerCount).not.toHaveText('0 Customers');
  }

  async searchCustomer(customerName: string): Promise<void> {
    if (!customerName.trim()) {
      throw new Error('Customer search term must not be empty');
    }

    const previousCount = await this.customerCount.innerText();
    await this.customerSearch.fill(customerName);
    await expect(this.customerCount).not.toHaveText(previousCount);
  }
}
