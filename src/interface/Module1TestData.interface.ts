export interface Customer {
  nameInput: string;
  addressInput: string;
  cityInput: string;
  stateInput: string;
  zipCodeInput: string;
  cardTypeSelect: string;
  creditCardNumber: string;
  creditCardMonth: string;
  creditCardYear: string;
  nameOnCard: string;
}

export interface Flight {
  fromDestination: string;
  toDestination: string;
}

export interface Messages {
  confirmationHeaderMsg: string;
}

export interface Module1TestData {
  customer: Customer;
  flight: Flight;
  messages: Messages;
}

export interface testData {
  Module1TestData?: Module1TestData;
}