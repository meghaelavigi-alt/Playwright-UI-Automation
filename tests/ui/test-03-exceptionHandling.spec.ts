import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('TC14 - Handle an error during login', async ({ page }) => {

    const loginPage = new LoginPage(page);

    try {
        await loginPage.navigateToLoginPage();

        // Intentionally use invalid credentials
        await loginPage.login('wrong_user', 'wrong_password');

        await expect(loginPage.errorMessage)
            .toBeVisible();

        console.log('Login error handled successfully');

    } catch (error) {
        console.error('An unexpected error occurred:', error);

        throw error;
    }
});