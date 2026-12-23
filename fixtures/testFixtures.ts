import { test as base, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import users from '../test-data/users.json';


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
            users.standardUser.username,
            users.standardUser.password
        );

        // Provide logged-in page to test
        await use(page);

    }

});

export { expect };