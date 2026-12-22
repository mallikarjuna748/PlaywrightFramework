
import { test, expect } from '@playwright/test';

test('Verify website title', async ({ page }) => {

    // Open website
    await page.goto('https://www.saucedemo.com/');

    // Verify page title
    await expect(page).toHaveTitle(/Swag Labs/);

    // Verify login button is visible
    await expect(
        page.locator('[data-test="login-button"]')
    ).toBeVisible();

});
