import { Page, Locator } from '@playwright/test';
import { loadTestData } from '../utils/JsonHelper';
import { testData } from '../interface/Module1TestData.interface';

export class HomePage {
    readonly page: Page;
    readonly departureSelect: Locator;
    readonly destinationSelect: Locator;
    readonly findFlightsButton: Locator;

    constructor(page: Page) {
      this.page = page;
      this.departureSelect = page.locator('select[name="fromPort"]');
      this.destinationSelect = page.locator('select[name="toPort"]');
      this.findFlightsButton = page.getByRole('button', { name: 'Find Flights' });
    }

  async goToURL() {
    if (process.env.TEST_EXECUTION_ENV == 'qa') {
      await this.page.goto(`${process.env.HOME_URL_QA}`);
      console.log('QA environment');
    } else if (process.env.TEST_EXECUTION_ENV == 'dev') {
      await this.page.goto(`${process.env.HOME_URL_DEV}`);
      console.log('DEV environment');
    }
  }

  async setFromDestination(from: string) {
    await this.departureSelect.selectOption(from);
  }

  async setToDestination(to: string) {
    await this.destinationSelect.selectOption(to);
  }
  
  async clickFindFlightsButton() {
    await this.findFlightsButton.click();
  }
}