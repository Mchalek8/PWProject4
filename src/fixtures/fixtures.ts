import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { FlightsPage } from '../pages/FlightsPage';
import { PurchasePage } from '../pages/PurchasePage';
import { ConfirmationPage } from '../pages/ConfirmationPage';

import { loadTestData } from '../utils/JsonHelper';
import { testData } from '../interface/Module1TestData.interface';


type MyFixtures = {
  homePage: HomePage;
  flightsPage: FlightsPage;
  purchasePage: PurchasePage;
  confirmationPage: ConfirmationPage;
  testData: testData;
};

export const test = base.extend<MyFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  flightsPage: async ({ page }, use) => {
    await use(new FlightsPage(page));
  },

  purchasePage: async ({ page }, use) => {
    await use(new PurchasePage(page));
  },

  confirmationPage: async ({ page }, use) => {
    await use(new ConfirmationPage(page));
  },

  testData: async ({}, use) => {
    await use(await loadTestData());
  },
});

export { expect } from '@playwright/test';