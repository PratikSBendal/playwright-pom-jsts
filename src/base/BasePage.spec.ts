import {Page, Locator} from '@playwright/test';

export class BasePage {

  constructor(protected page: Page) {}

    async navigateTo(url: string) {
    await this.page.goto(url);
  }
  
    async click (selector: string | Locator)
    {
        const element = typeof selector === 'string' ? this.page.locator(selector) : selector;
        await element.waitFor({state:'visible'});
        await element.click();
    }

    async type(selector: string | Locator, text: string) {
    const element = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await element.fill(text);
  }

    async getText (element: Locator): Promise<String>
    {
        return await element.textContent() ?? '';
    }

    async getCount (element : Locator): Promise<number>
    {
       return await element.count();
    }

    async getArrayText(elements: Locator): Promise<string[]> {
       return await elements.allTextContents();
}
}