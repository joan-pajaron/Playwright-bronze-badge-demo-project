import { Page } from "@playwright/test";   
import FinancialServicesPage from "./financialServicesPage";

export default class HomePage {
  constructor(public page: Page) { 

  }


async goTo3CloudWebpage() {
  try {
    await this.page.goto('https://3cloudsolutions.com');
    const homepageHeader= await this.page
      .getByRole('heading', { name: 'Fueling bigger, bolder impact – in the era of AI' })
      .isVisible();
    if (!homepageHeader) {
      throw new Error('3Cloud homepage did not load correctly');
    }

  } catch (error) {
    console.error('Error navigating to 3Cloud webpage:', error);
    throw error;
  }
}
    
async navigateToFinancialServicesPage(): Promise<FinancialServicesPage> {
    try {
        await this.goTo3CloudWebpage();
        await this.page.getByRole('link', { name: 'Who We Serve' }).hover();
        await this.page.getByRole('link', { name: 'Financial Services' }).click();
        await this.page.waitForLoadState('load');

        const financialServicesHeader = await this.page
            .getByRole('heading', { name: 'Financial Services Technology Solutions' })
            .isVisible();

        if (!financialServicesHeader) {
            throw new Error('Financial Services page did not load correctly');
        }
        return new FinancialServicesPage(this.page);
    } catch (error) {
        console.error('Error navigating to Financial Services page:', error);
        throw error;
    }
  }
}


