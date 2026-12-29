
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { testUsers } from '../../utils/testData';

test.describe('Login Functionality', () => {

    test('TC01 - Login with valid credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.navigateToLoginPage();
        await loginPage.login(
            testUsers.validUser.username,
            testUsers.validUser.password
        );

        await expect(page).toHaveURL(/inventory.html/);
        await expect(page.getByText('Products', { exact: true }))
            .toBeVisible();
    });

    test('TC02 - Login with invalid credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.navigateToLoginPage();
        await loginPage.login(
            testUsers.invalidUser.username,
            testUsers.invalidUser.password
        );

        await expect(loginPage.errorMessage)
            .toContainText('Username and password do not match');
    });

    test('TC03 - Login with locked-out user', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.navigateToLoginPage();
        await loginPage.login(
            testUsers.lockedUser.username,
            testUsers.lockedUser.password
        );

        await expect(loginPage.errorMessage)
            .toContainText('Sorry, this user has been locked out');
    });

});
