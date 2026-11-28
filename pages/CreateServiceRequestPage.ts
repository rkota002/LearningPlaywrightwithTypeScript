import { expect, Locator, Page } from '@playwright/test';

export class CreateServiceRequestPage {
  readonly page: Page;
  readonly title: Locator;
  readonly address: Locator;
  readonly addressId: Locator;
  readonly contactId: Locator;
  readonly addButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('input[name="Summary"]');
    this.address = page.locator('[role="combobox"][aria-required="true"]');
    this.addressId = page.locator('input[name="AddressId"]');
    this.contactId = page.locator('input[name="ContactId"]');
    this.addButton = page.getByRole('button', { name: 'Add', exact: true });
  }

  async openForSelectedCustomer(): Promise<void> {
    await this.page.getByRole('link', { name: 'Service Requests', exact: true }).click();
    await this.page.waitForURL(/\/7\/customer\/\d+\/sr(?:[?#]|$)/);
    await this.page.getByRole('link', { name: 'Add New', exact: true }).click();
    await this.page.getByText('Add New Service Request', { exact: true }).waitFor();
  }

  async createServiceRequest(title: string, addressSearch: string): Promise<void> {
    if (!title.trim() || !addressSearch.trim()) {
      throw new Error('Service request title and address search must not be empty');
    }

    await this.title.fill(title);
    await this.address.fill(addressSearch);

    const addressOption = this.page.getByRole('option', {
      name: new RegExp(addressSearch, 'i'),
    });
    await addressOption.click();
    await expect(this.addressId).not.toHaveValue('');
    await expect(this.contactId).not.toHaveValue('');

    await this.addButton.click();
    await this.page.waitForURL(/\/7\/schedule\/calendar(?:[?#].*)?$/);
    await expect(this.page.getByText(title, { exact: true })).toBeVisible();
  }
}
