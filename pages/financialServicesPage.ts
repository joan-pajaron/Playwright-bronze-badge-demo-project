import { Page } from "@playwright/test";   
import ContactPage from "./contactPage";

export default class FinancialServicesPage { 

  constructor(public page: Page) { 
    
  }


async navigatingToGetStartedPage(): Promise<ContactPage>  {

    const letsTalkButton = this.page
      .locator('section') 
      .filter({ hasText: 'How 3Cloud Supports the' }) 
      .getByRole('link'); 
    
    await letsTalkButton.scrollIntoViewIfNeeded();
    await letsTalkButton.waitFor({ state: 'visible' });

    try {
        const [newPage] = await Promise.all([
            this.page.context().waitForEvent('page'),
            letsTalkButton.click()
        ]);

        await newPage.waitForLoadState('load');
        const contactPageHeader = await newPage
            .getByRole('heading', { name: 'Get Started with 3Cloud' })
            .isVisible();

        if (!contactPageHeader) {
            throw new Error('Get Started page did not load correctly');
        }
        return new ContactPage(newPage);
    } catch (error) {
        console.error('Error clicking Lets Talk button:', error);
        throw error;
    }
  }
}
