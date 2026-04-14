import { Page, Locator } from '@playwright/test';

export class FlightsPage {
  readonly page: Page;
  readonly flightRows: Locator;
  readonly chooseFirstFlightButton: Locator;
  readonly flightHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.flightRows = page.locator('table.table tbody tr');
    this.chooseFirstFlightButton = page.locator('input[value="Choose This Flight"]').first();
    this.flightHeader = page.locator("div[class='container'] h3");
  }

  async selectFirstFlight() {
    await this.chooseFirstFlightButton.click();
  }

  async selectCheapestFlight() {
    //const i = 2;
    const priceColumn = 6;
    const buttonColumn = 1;
    var priceCompare = 0;
    var flightRow = 0;
    for (var row = 1; row <= 5; row++) {
      var lowestPriceFlightLocator: Locator = this.page.locator("//table[@class='table']//tr[position()=" + row + "]//td[position()=" + priceColumn + "]");
      var text = (await lowestPriceFlightLocator.textContent())?.replace('$', '');
      var number = Number(text);
      console.log(`Row ${row} price: `, number);

      if (row == 1) priceCompare = number;

      if (number <= priceCompare) {
        priceCompare = number;
        flightRow = row;
      }
    }
    console.log('Lowest price flight row: ', flightRow);
    console.log('Lowest price: ', priceCompare);

    const lowestPriceButtonLocator: Locator = this.page.locator("//table[@class='table']//tr[position()=" + flightRow + "]//td[position()=" + buttonColumn + "]//input");
    await lowestPriceButtonLocator.click();
  }

  async getFlightHeader() {
    return await this.flightHeader.textContent();
  }
}