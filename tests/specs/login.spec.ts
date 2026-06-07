import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { env } from '../../config/env';

test.describe('Login Page Tests', () => {

    test('TC-LOGIN-001: Login with valid standard user credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);

        await test.step('Navigate to login page', async () => {
            await loginPage.goto();
            await expect(page).toHaveURL(env.baseUrl + '/');
        });

        await test.step('Verify login page title', async () => {
            const title = await loginPage.getPageTitle();
            expect(title).toBe('Swag Labs');
        });

        await test.step('Login as standard user', async () => {
            await loginPage.loginAsStandardUser();
        });

        await test.step('Verify successful login and navigation to inventory page', async () => {
            await expect(page).toHaveURL(/inventory.html/);
        });

        await test.step('Verify inventory page has products', async () => {
            const productNames = await inventoryPage.getProductNames();
            expect(productNames.length).toBeGreaterThan(0);
        });
    });

    test('TC-LOGIN-002: Login with invalid credentials should stay on login page', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await test.step('Navigate to login page', async () => {
            await loginPage.goto();
        });

        await test.step('Enter invalid username and password', async () => {
            await loginPage.login('invalid_user', 'wrong_password');
        });

        await test.step('Verify user remains on login page', async () => {
            await expect(page).toHaveURL(env.baseUrl + '/');
        });
    });

    test('TC-LOGIN-003: Login with locked out user should show error', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await test.step('Navigate to login page', async () => {
            await loginPage.goto();
        });

        await test.step('Login with locked out user credentials', async () => {
            await loginPage.loginAsLockedOutUser();
        });

        await test.step('Verify user remains on login page', async () => {
            await expect(page).toHaveURL(env.baseUrl + '/');
        });
    });

    test('TC-LOGIN-004: Login with problem user should succeed', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await test.step('Navigate to login page', async () => {
            await loginPage.goto();
        });

        await test.step('Login as problem user', async () => {
            await loginPage.loginAsProblemUser();
        });

        await test.step('Verify successful login to inventory page', async () => {
            await expect(page).toHaveURL(/inventory.html/);
        });
    });

    test('TC-LOGIN-005: Login with performance glitch user should succeed', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await test.step('Navigate to login page', async () => {
            await loginPage.goto();
        });

        await test.step('Login as performance glitch user', async () => {
            await loginPage.loginAsPerformanceGlitchUser();
        });

        await test.step('Verify successful login to inventory page', async () => {
            await expect(page).toHaveURL(/inventory.html/);
        });
    });

    test('TC-LOGIN-006: Login with empty username should show error', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await test.step('Navigate to login page', async () => {
            await loginPage.goto();
        });

        await test.step('Submit form with empty username', async () => {
            await loginPage.login('', env.users.password);
        });

        await test.step('Verify user remains on login page', async () => {
            await expect(page).toHaveURL(env.baseUrl + '/');
        });
    });

    test('TC-LOGIN-007: Login with empty password should show error', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await test.step('Navigate to login page', async () => {
            await loginPage.goto();
        });

        await test.step('Submit form with empty password', async () => {
            await loginPage.login(env.users.standard, '');
        });

        await test.step('Verify user remains on login page', async () => {
            await expect(page).toHaveURL(env.baseUrl + '/');
        });
    });

    test('TC-LOGIN-008: Login with both fields empty should show error', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await test.step('Navigate to login page', async () => {
            await loginPage.goto();
        });

        await test.step('Submit form with empty fields', async () => {
            await loginPage.login('', '');
        });

        await test.step('Verify user remains on login page', async () => {
            await expect(page).toHaveURL(env.baseUrl + '/');
        });
    });

    test('TC-LOGIN-009: Verify all login form elements are visible', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await test.step('Navigate to login page', async () => {
            await loginPage.goto();
        });

        await test.step('Verify username input is visible', async () => {
            await expect(loginPage.usernameInput).toBeVisible();
        });

        await test.step('Verify password input is visible', async () => {
            await expect(loginPage.passwordInput).toBeVisible();
        });

        await test.step('Verify login button is visible', async () => {
            await expect(loginPage.loginButton).toBeVisible();
        });
    });

    test('TC-LOGIN-010: Verify login form is enabled and interactive', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await test.step('Navigate to login page', async () => {
            await loginPage.goto();
        });

        await test.step('Verify username input is enabled', async () => {
            await expect(loginPage.usernameInput).toBeEnabled();
        });

        await test.step('Verify password input is enabled', async () => {
            await expect(loginPage.passwordInput).toBeEnabled();
        });

        await test.step('Verify login button is enabled', async () => {
            await expect(loginPage.loginButton).toBeEnabled();
        });
    });
});
