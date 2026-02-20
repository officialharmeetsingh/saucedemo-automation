import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Sauce Demo Login and Inventory Flow', () => {
    let loginPage: LoginPage;
    let inventoryPage: InventoryPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);

        // Navigate to the base URL (defined in config)
        await loginPage.navigateTo('/');
    });

    test('User should be able to login and see inventory items', async () => {
        // Perform login with standard_user
        await loginPage.login('standard_user', 'secret_sauce');

        // Verify successful login by checking the URL and title
        await expect(page).toHaveURL(/.*inventory.html/);

        const pageTitle = await inventoryPage.getPageTitle();
        expect(pageTitle).toBe('Products');

        // Verify inventory items are loaded
        const itemCount = await inventoryPage.getInventoryCount();
        console.log(`Found ${itemCount} items in inventory`);
        expect(itemCount).toBeGreaterThan(0);
    });

    test('User should see error with locked_out_user', async () => {
        await loginPage.login('locked_out_user', 'secret_sauce');

        // Verify error message is visible
        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out.');
    });
});
