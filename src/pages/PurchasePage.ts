import { Page, Locator } from '@playwright/test';

export class PurchasePage {
    readonly page: Page;
    readonly nameInput: Locator
    readonly addressInput: Locator
    readonly cityInput: Locator
    readonly stateInput: Locator
    readonly zipCodeInput: Locator
    readonly cardTypeSelect: Locator
    readonly creditCardNumber: Locator
    readonly creditCardMonth: Locator
    readonly creditCardYear: Locator
    readonly nameOnCard: Locator
    readonly purchaseButton: Locator
    
    constructor( page: Page) {
      this.page = page;
      this.nameInput = page.locator('#inputName');
      this.addressInput = page.locator('#address');
      this.cityInput = page.locator('#city');
      this.stateInput = page.locator('#state');
      this.zipCodeInput = page.locator('#zipCode');
      this.cardTypeSelect = page.locator('#cardType');
      this.creditCardNumber = page.locator('#creditCardNumber');
      this.creditCardMonth = page.locator('#creditCardMonth');
      this.creditCardYear = page.locator('#creditCardYear');
      this.nameOnCard = page.locator('#nameOnCard');
      this.purchaseButton = page.getByRole('button', { name: 'Purchase Flight' });

    }

  async fillForm(
    name: string,
    address: string,
    city: string,
    state: string,
    zipCode: string,
    cardType: string,
    creditCardNumber: string,
    creditCardMonth: string,
    creditCardYear: string,
    nameOnCard: string
  ) {
    await this.setNameInput(name);
    await this.setAddressInput(address);
    await this.setCityInput(city);
    await this.setStateInput(state);
    await this.setZipCodeInput(zipCode);
    await this.setCardType(cardType);
    await this.setCreditCardNumber(creditCardNumber);
    await this.setCreditCardMonth(creditCardMonth);
    await this.setCreditCardYear(creditCardYear);
    await this.setNameOnCard(nameOnCard);
  }

  async setNameInput(name: string) {
    await this.nameInput.fill(name);
  }

  async setAddressInput(address: string) {
    await this.addressInput.fill(address);
  }

  async setCityInput(city: string) {
    await this.cityInput.fill(city);
  }

  async setStateInput(state: string) {
    await this.stateInput.fill(state);
  }

  async setZipCodeInput(zipCode: string) {
    await this.zipCodeInput.fill(zipCode);
  }

  async setCardType(cardType: string) {
    await this.cardTypeSelect.selectOption(cardType);
  }

  async setCreditCardNumber(creditCardNumber: string) {
    await this.creditCardNumber.fill(creditCardNumber);
  }

  async setNameOnCard(nameOnCard: string) {
    await this.nameOnCard.fill(nameOnCard);
  }

  async setCreditCardMonth(creditCardMonth: string) {
    await this.creditCardMonth.fill(creditCardMonth);
  }

  async setCreditCardYear(creditCardYear: string) {
    await this.creditCardYear.fill(creditCardYear);
  }

  async purchase() {
    await this.purchaseButton.click();
  }
}