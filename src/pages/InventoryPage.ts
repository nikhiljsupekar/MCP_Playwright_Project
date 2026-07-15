import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  readonly productsHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.productsHeading = this.page.getByText('Products');
  }

  async goto(): Promise<void> {
    await this.page.goto('https://www.saucedemo.com/inventory.html');
    await this.waitForReady();
    await this.productsHeading.waitFor();
  }
}
