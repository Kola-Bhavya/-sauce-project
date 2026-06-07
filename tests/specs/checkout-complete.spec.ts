import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';

test.describe('Checkout Complete Page Tests', () => {

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);

        await loginPage.goto();
        await loginPage.loginAsStandardUser();
        await expect(page).toHaveURL(/inventory.html/);

        await inventoryPage.addItemToCart('sauce-labs-backpack');
        await inventoryPage.goToCart();
        await cartPage.checkout();
        await checkoutPage.fillPersonalInfo('John', 'Doe', '12345');
        await checkoutPage.continue();
        await checkoutPage.finish();
        await expect(page).toHaveURL(/checkout-complete.html/);
    });

    test('TC-COMPLETE-001: Verify checkout complete page elements are visible', async ({ page }) => {
        const checkoutCompletePage = new CheckoutCompletePage(page);

        await test.step('Verify on checkout complete page', async () => {
            await expect(page).toHaveURL(/checkout-complete.html/);
        });

        await test.step('Verify success header is visible', async () => {
            await expect(checkoutCompletePage.completeHeader).toBeVisible();
        });

        await test.step('Verify complete text is visible', async () => {
            await expect(checkoutCompletePage.completeText).toBeVisible();
        });

        await test.step('Verify back home button is visible', async () => {
            await expect(checkoutCompletePage.backHomeButton).toBeVisible();
        });

        await test.step('Verify Pony Express image is visible', async () => {
            await expect(checkoutCompletePage.ponyExpressImage).toBeVisible();
        });
    });

    test('TC-COMPLETE-002: Verify success message text is correct', async ({ page }) => {
        const checkoutCompletePage = new CheckoutCompletePage(page);

        await test.step('Get success message', async () => {
            const message = await checkoutCompletePage.getSuccessMessage();
            expect(message).toBe('Thank you for your order!');
        });
    });

    test('TC-COMPLETE-003: Verify complete description text is displayed', async ({ page }) => {
        const checkoutCompletePage = new CheckoutCompletePage(page);

        await test.step('Get complete text', async () => {
            const text = await checkoutCompletePage.getCompleteText();
            expect(text).toBeTruthy();
        });

        await test.step('Verify complete text contains dispatch information', async () => {
            const text = await checkoutCompletePage.getCompleteText();
            expect(text).toContain('dispatched');
        });
    });

    test('TC-COMPLETE-004: Verify isOnCompletePage returns true', async ({ page }) => {
        const checkoutCompletePage = new CheckoutCompletePage(page);

        await test.step('Verify isOnCompletePage method returns true', async () => {
            const isOnPage = await checkoutCompletePage.isOnCompletePage();
            expect(isOnPage).toBe(true);
        });
    });

    test('TC-COMPLETE-005: Verify Pony Express image is visible', async ({ page }) => {
        const checkoutCompletePage = new CheckoutCompletePage(page);

        await test.step('Verify Pony Express image visibility', async () => {
            const isVisible = await checkoutCompletePage.isPonyExpressImageVisible();
            expect(isVisible).toBe(true);
        });
    });

    test('TC-COMPLETE-006: Click back home button navigates to inventory page', async ({ page }) => {
        const checkoutCompletePage = new CheckoutCompletePage(page);

        await test.step('Click back home button', async () => {
            await checkoutCompletePage.goBackHome();
        });

        await test.step('Verify navigation to inventory page', async () => {
            await expect(page).toHaveURL(/inventory.html/);
        });
    });

    test('TC-COMPLETE-007: Verify back home button text is correct', async ({ page }) => {
        const checkoutCompletePage = new CheckoutCompletePage(page);

        await test.step('Verify back home button text', async () => {
            const buttonText = await checkoutCompletePage.backHomeButton.textContent();
            expect(buttonText?.toLowerCase()).toContain('back home');
        });
    });

    test('TC-COMPLETE-008: Verify cart is empty after successful order', async ({ page }) => {
        const checkoutCompletePage = new CheckoutCompletePage(page);

        await test.step('Click back home button', async () => {
            await checkoutCompletePage.goBackHome();
            await expect(page).toHaveURL(/inventory.html/);
        });

        await test.step('Verify cart badge is not visible (cart is empty after order)', async () => {
            const cartBadge = page.locator('.shopping_cart_badge');
            const isVisible = await cartBadge.isVisible();
            expect(isVisible).toBe(false);
        });
    });
});
