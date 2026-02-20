import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
    readonly inventoryItems: Locator;
    readonly productTitle: Locator;
    readonly shoppingCart: Locator;

    constructor(page: Page) {
        super(page);
        this.inventoryItems = page.locator('.inventory_item');
        this.productTitle = page.locator('.title');
        this.shoppingCart = page.locator('.shopping_cart_link');
    }

    async getInventoryCount(): Promise<number> {
        return await this.inventoryItems.count();
    }

    async getPageTitle(): Promise<string> {
        return await this.productTitle.innerText();
    }
}
