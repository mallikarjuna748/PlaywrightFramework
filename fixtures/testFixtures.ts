import { test as base, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

type MyFixtures = {
    loggedInPage: Page;
};

export const test = base.extend<MyFixtures>({

    loggedInPage: async ({ page }, use) => {

        // Create LoginPage object
        const loginPage = new LoginPage(page);

        // Navigate to application
        await loginPage.navigate();

        // Perform login
        await loginPage.login(
            'standard_user',
            'secret_sauce'
        );

        // Provide logged-in page to test
        await use(page);

    }

});

export { expect };