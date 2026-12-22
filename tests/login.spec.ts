import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Verify Successful Login', async ({page})=>{
    const loginpage = new LoginPage(page);
    await loginpage.navigate();
    await loginpage.login('standard_user','secret_sauce');
    await expect(page).toHaveURL(/inventory.html/);
})