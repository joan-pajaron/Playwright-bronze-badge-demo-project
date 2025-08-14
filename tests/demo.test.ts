import { test, expect } from '@playwright/test';
import HomePage from '../pages/homePage';

const contactFormTestData = [
  {
    firstName: "Test",
    lastName: "User", 
    companyName: "3Cloud",
    email: "test.user@test.com",
    jobTitle: "", 
    phoneNumber: "", 
    comments: "", 
    fieldExpectedErrors: {
      "Job title": "Please complete this required field.",
      "Comments": "Please complete this required field.",
      "Phone number": "Please complete this required field.",
      "Email": "Please enter a different email address. This form does not accept addresses from test.com."
    },
    generalExpectedError: "Please complete all required fields."
  },
  {
    firstName: "",
    lastName: "User",
    companyName: "3Cloud", 
    email: "test.user@3cloud.com",
    jobTitle: "Consultant",
    phoneNumber: "1234567890",
    comments: "for demo purposes only",
    fieldExpectedErrors: {
      "First name": "Please complete this required field."
    },
    generalExpectedError: "Please complete all required fields."
  }
];

test.describe('Contact Form Validation', () => {
  contactFormTestData.forEach((data, index) => {
    test(`Form validation test case #${index + 1}`, async ({ page }) => {

      const home = new HomePage(page);
      const financial = await home.navigateToFinancialServicesPage();
      const contact = await financial.navigatingToGetStartedPage();

      await contact.fillForm(contactFormTestData[index]);
      await contact.submitForm();
      
      const actualErrors = await contact.getFieldErrorMessagesMap(Object.keys(data.fieldExpectedErrors));
      for (const [field, expectedMessage] of Object.entries(data.fieldExpectedErrors)) {
        expect(actualErrors[field]).not.toBeNull();
        expect(actualErrors[field]).toEqual(expectedMessage);
      }

      const generalErrorMessage = await contact.getGeneralFormErrorMessage();
      expect(generalErrorMessage).not.toBeNull();
      expect(generalErrorMessage).toEqual(data.generalExpectedError);
    });
  });
});
