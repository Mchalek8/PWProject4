import { Page, expect, Locator } from '@playwright/test';

export class ConfirmationPage {
    readonly page: Page
    readonly confirmationText: Locator
    readonly orderId: Locator
    
    constructor( page: Page) {
      this.page = page
      this.confirmationText = page.locator('h1');
      this.orderId = page.locator('td:has-text("Id") + td');
    }

  async getConfirmationPageHeader() {
    return await this.confirmationText.textContent();
  }
}