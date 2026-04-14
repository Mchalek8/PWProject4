import { test, expect} from '../src/fixtures/fixtures';

test('E2E flight booking', async ({
  homePage,
  flightsPage,
  purchasePage,
  confirmationPage,
}) => {

  // Open home page
  await homePage.goToURL();

  // Select Destination
  await homePage.setFromDestination(`${process.env.FROM}`);
  await homePage.setToDestination(`${process.env.TO}`);
  await homePage.clickFindFlightsButton();

  // Select Flight
  //await flightsPage.selectFirstFlight();
  await flightsPage.selectCheapestFlight();

  // Fill the form and confirm
  // Note the page does not validate if the form is filled
  //await purchasePage.fillForm();

  await purchasePage.purchase();

  // Validate confirmation header
  const confirmationHeader = await confirmationPage.getConfirmationPageHeader();
  //expect(confirmationHeader).toContain(String(testData.Module1TestData?.messages?.confirmationHeaderMsg));
  expect(confirmationHeader).toContain(`${process.env.CONFIRMATION_HEADER_MSG}`); 
});