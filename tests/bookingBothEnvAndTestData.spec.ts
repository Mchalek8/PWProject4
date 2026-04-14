import { test, expect } from '../src/fixtures/fixtures';

test('E2E flight booking', async ({
    page,
    homePage,
    flightsPage,
    purchasePage,
    confirmationPage,
    testData,
}) => {

    // Open home page
    await homePage.goToURL();

    // Select Destination
    await homePage.setFromDestination(String(testData.Module1TestData?.flight?.fromDestination));
    await homePage.setToDestination(String(testData.Module1TestData?.flight?.toDestination));
    await page.waitForTimeout(2000);
    await homePage.clickFindFlightsButton();

    // Validate selected destinations
    const flightHeader = await flightsPage.getFlightHeader();
    expect(flightHeader).toContain("from " +String(testData.Module1TestData?.flight?.fromDestination));
    expect(flightHeader).toContain("to " +String(testData.Module1TestData?.flight?.toDestination));

    // Select Flight
    //await flightsPage.selectFirstFlight();
    await flightsPage.selectCheapestFlight();

    // Fill the form and confirm
    await purchasePage.fillForm(
        String(testData.Module1TestData?.customer?.nameInput),
        String(testData.Module1TestData?.customer?.addressInput),
        String(testData.Module1TestData?.customer?.cityInput),
        String(testData.Module1TestData?.customer?.stateInput),
        String(testData.Module1TestData?.customer?.zipCodeInput),
        String(testData.Module1TestData?.customer?.cardTypeSelect),
        String(testData.Module1TestData?.customer?.creditCardNumber),
        String(testData.Module1TestData?.customer?.creditCardMonth),
        String(testData.Module1TestData?.customer?.creditCardYear),
        String(testData.Module1TestData?.customer?.nameOnCard)
    );
    await page.waitForTimeout(2000);

    await purchasePage.purchase();
    await page.waitForTimeout(2000);

    // Validate confirmation header
    const confirmationHeader = await confirmationPage.getConfirmationPageHeader();
    expect(confirmationHeader).toContain(String(testData.Module1TestData?.messages?.confirmationHeaderMsg));
});