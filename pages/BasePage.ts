import { Page, Locator } from '@playwright/test';

export class BasePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateTo(path: string = '') {
        await this.page.goto(path);
    }

    async waitAndClick(locator: Locator) {
        await locator.waitFor({ state: 'visible' });
        await locator.click();
    }

    async getElementText(locator: Locator): Promise<string> {
        await locator.waitFor({ state: 'visible' });
        return (await locator.innerText()).trim();
    }
}
