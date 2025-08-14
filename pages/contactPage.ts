import { Page, Locator} from "@playwright/test"; 

export default class ContactPage {
  private page: Page;
  private firstNameInput: Locator;
  private lastNameInput: Locator;
  private companyNameInput: Locator;
  private emailInput: Locator;
  private jobTitleInput: Locator;
  private phoneNumberInput: Locator;
  private commentsInput: Locator;
  private submitButton: Locator;
  private formErrorMessage: Locator;
  private readonly contactForm_iFrame = 'iframe#hs-form-iframe-0';

  constructor(page: Page) {
    this.page = page; 
    this.firstNameInput = page
      .frameLocator(this.contactForm_iFrame)
      .getByRole('textbox', { name: 'First Name*' });
    this.lastNameInput = page
      .frameLocator(this.contactForm_iFrame)
      .getByRole('textbox', { name: 'Last name*' });
    this.companyNameInput = page
      .frameLocator(this.contactForm_iFrame)
      .getByRole('textbox', { name: 'Company name*' });
    this.emailInput = page
      .frameLocator(this.contactForm_iFrame)
      .getByRole('textbox', { name: 'Email*' });
    this.jobTitleInput = page
      .frameLocator(this.contactForm_iFrame)
      .getByRole('textbox', { name: 'Job title*' });
    this.phoneNumberInput = page
      .frameLocator(this.contactForm_iFrame)
      .getByRole('textbox', { name: 'Phone number*' });
    this.commentsInput = page
      .frameLocator(this.contactForm_iFrame)
      .getByRole('textbox', { name: 'Comments*' });
    this.submitButton = page
      .frameLocator(this.contactForm_iFrame)
      .getByRole('button', { name: 'SUBMIT' });
    this.formErrorMessage = page
      .frameLocator(this.contactForm_iFrame)
      .locator('div.hs_error_rollup ul.hs-error-msgs label.hs-main-font-element');
  }

async fillForm(contactFormData: {
  firstName: string;
  lastName: string;
  companyName: string;
  email: string;
  jobTitle: string;
  phoneNumber: string;
  comments: string;
}) {
  try {
    await this.firstNameInput.scrollIntoViewIfNeeded();
    await Promise.all([
        this.firstNameInput.fill(contactFormData.firstName),
        this.lastNameInput.fill(contactFormData.lastName),
        this.companyNameInput.fill(contactFormData.companyName),
        this.emailInput.fill(contactFormData.email),
        this.jobTitleInput.fill(contactFormData.jobTitle),
        this.phoneNumberInput.fill(contactFormData.phoneNumber),
        this.commentsInput.fill(contactFormData.comments)
    ]);
  } catch (error) {
    console.error('Error filling contact form:', error);
    throw error;
  }
}

async submitForm() {
  try {
    await this.submitButton.scrollIntoViewIfNeeded();
    await this.submitButton.click();
  } catch (error) {
    console.error('Error submitting form:', error);
    throw error;
  }
  
}


async getFieldErrorMessagesMap(fieldLabels: string[]): Promise<Record<string, string | null>> {
    const frame = await this.page.frameLocator(this.contactForm_iFrame); 
    const errorMap: Record<string, string | null> = {}; 

    for (const label of fieldLabels) {
        try {
            const fieldContainer = frame.locator(`label:has-text("${label}")`).locator('xpath=ancestor::div[contains(@class, "hs-form-field")]');
            const errorMessage = fieldContainer.locator('ul.hs-error-msgs label.hs-error-msg');

            await errorMessage.waitFor({ state: 'visible', timeout: 3000 });
            const text = await errorMessage.textContent();
            errorMap[label] = text?.trim() ?? null;
        } catch (error) {
            console.error(`No error message found for field: ${label}`);
            errorMap[label] = null;
        }
    }

    return errorMap;
}


async getGeneralFormErrorMessage(): Promise<string | null> {
  try {
    await this.formErrorMessage.scrollIntoViewIfNeeded();
    await this.formErrorMessage.waitFor({ state: 'visible' });
    const errorText = await this.formErrorMessage.textContent();

    return errorText?.trim() ?? null;
  } catch (error) {
    console.error('Error getting general error message:', error);
    throw error;
  }
  }
}