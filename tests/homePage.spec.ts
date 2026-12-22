import {test,expect} from '@playwright/test';
test('Verify Login and Password tabs', async ({page})=>{

    await page.goto('https://www.saucedemo.com/');

    await expect(page).toHaveTitle(/Swag Labs/);
    await expect(page.locator('[data-test="username"]')).toBeVisible();
})