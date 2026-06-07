import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Checkout Page Tests', () => {

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);

        await loginPage.goto();
        await loginPage.loginAsStandardUser();
        await expect(page).toHaveURL(/inventory.html/);

        await inventoryPage.addItemToCart('sauce-labs-backpack');
        await inventoryPage.goToCart();
        await cartPage.checkout();
        await expect(page).toHaveURL(/checkout-step-one.html/);
    });

    test('TC-CHECK-001: Verify checkout step one form elements are visible', async ({ page }) => {
        const checkoutPage = new CheckoutPage(page);

        await test.step('Verify first name input is visible', async () => {
            await expect(checkoutPage.firstNameInput).toBeVisible();
        });

        await test.step('Verify last name input is visible', async () => {
            await expect(checkoutPage.lastNameInput).toBeVisible();
        });

        await test.step('Verify postal code input is visible', async () => {
            await expect(checkoutPage.postalCodeInput).toBeVisible();
        });

        await test.step('Verify continue button is visible', async () => {
            await expect(checkoutPage.continueButton).toBeVisible();
        });

        await test.step('Verify cancel button is visible', async () => {
            await expect(checkoutPage.cancelButton).toBeVisible();
        });
    });

    test('TC-CHECK-002: Fill personal info and continue to step two', async ({ page }) => {
        const checkoutPage = new CheckoutPage(page);

        await test.step('Fill first name', async () => {
            await checkoutPage.firstNameInput.fill('John');
        });

        await test.step('Fill last name', async () => {
            await checkoutPage.lastNameInput.fill('Doe');
        });

        await test.step('Fill postal code', async () => {
            await checkoutPage.postalCodeInput.fill('12345');
        });

        await test.step('Click continue button', async () => {
            await checkoutPage.continue();
        });

        await test.step('Verify navigation to checkout step two', async () => {
            await expect(page).toHaveURL(/checkout-step-two.html/);
        });
    });

    test('TC-CHECK-003: Continue with empty first name shows error', async ({ page }) => {
        const checkoutPage = new CheckoutPage(page);

        await test.step('Fill last name and postal code only', async () => {
            await checkoutPage.lastNameInput.fill('Doe');
            await checkoutPage.postalCodeInput.fill('12345');
        });

        await test.step('Click continue button', async () => {
            await checkoutPage.continue();
        });

        await test.step('Verify user remains on checkout step one', async () => {
            await expect(page).toHaveURL(/checkout-step-one.html/);
        });
    });

    test('TC-CHECK-004: Continue with empty last name shows error', async ({ page }) => {
        const checkoutPage = new CheckoutPage(page);

        await test.step('Fill first name and postal code only', async () => {
            await checkoutPage.firstNameInput.fill('John');
            await checkoutPage.postalCodeInput.fill('12345');
        });

        await test.step('Click continue button', async () => {
            await checkoutPage.continue();
        });

        await test.step('Verify user remains on checkout step one', async () => {
            await expect(page).toHaveURL(/checkout-step-one.html/);
        });
    });

    test('TC-CHECK-005: Continue with empty postal code shows error', async ({ page }) => {
        const checkoutPage = new CheckoutPage(page);

        await test.step('Fill first name and last name only', async () => {
            await checkoutPage.firstNameInput.fill('John');
            await checkoutPage.lastNameInput.fill('Doe');
        });

        await test.step('Click continue button', async () => {
            await checkoutPage.continue();
        });

        await test.step('Verify user remains on checkout step one', async () => {
            await expect(page).toHaveURL(/checkout-step-one.html/);
        });
    });

    test('TC-CHECK-006: Cancel checkout returns to cart page', async ({ page }) => {
        const checkoutPage = new CheckoutPage(page);

        await test.step('Click cancel button', async () => {
            await checkoutPage.cancel();
        });

        await test.step('Verify navigation back to cart page', async () => {
            await expect(page).toHaveURL(/cart.html/);
        });
    });

    test('TC-CHECK-007: Verify order summary on checkout step two', async ({ page }) => {
        const checkoutPage = new CheckoutPage(page);

        await test.step('Fill personal info', async () => {
            await checkoutPage.fillPersonalInfo('John', 'Doe', '12345');
        });

        await test.step('Continue to step two', async () => {
            await checkoutPage.continue();
            await expect(page).toHaveURL(/checkout-step-two.html/);
        });

        await test.step('Verify item quantity is 1', async () => {
            const quantity = await checkoutPage.getOrderItemQuantity();
            expect(quantity).toBe('1');
        });

        await test.step('Verify item name is Sauce Labs Backpack', async () => {
            const name = await checkoutPage.getOrderItemName();
            expect(name).toBe('Sauce Labs Backpack');
        });

        await test.step('Verify item price is $29.99', async () => {
            const price = await checkoutPage.getOrderItemPrice();
            expect(price).toBe('$29.99');
        });
    });

    test('TC-CHECK-008: Verify payment and shipping info on step two', async ({ page }) => {
        const checkoutPage = new CheckoutPage(page);

        await test.step('Fill personal info and continue', async () => {
            await checkoutPage.fillPersonalInfo('John', 'Doe', '12345');
            await checkoutPage.continue();
            await expect(page).toHaveURL(/checkout-step-two.html/);
        });

        await test.step('Verify payment info is displayed', async () => {
            const paymentInfo = await checkoutPage.getPaymentInfo();
            expect(paymentInfo).toBeTruthy();
        });

        await test.step('Verify shipping info is displayed', async () => {
            const shippingInfo = await checkoutPage.getShippingInfo();
            expect(shippingInfo).toBeTruthy();
        });
    });

    test('TC-CHECK-009: Verify order totals on step two', async ({ page }) => {
        const checkoutPage = new CheckoutPage(page);

        await test.step('Fill personal info and continue', async () => {
            await checkoutPage.fillPersonalInfo('John', 'Doe', '12345');
            await checkoutPage.continue();
            await expect(page).toHaveURL(/checkout-step-two.html/);
        });

        await test.step('Verify subtotal is $29.99', async () => {
            const subtotal = await checkoutPage.getSubtotal();
            expect(subtotal).toContain('$29.99');
        });

        await test.step('Verify tax is displayed', async () => {
            const tax = await checkoutPage.getTax();
            expect(tax).toContain('Tax:');
        });

        await test.step('Verify total is $32.39', async () => {
            const total = await checkoutPage.getTotal();
            expect(total).toContain('$32.39');
        });
    });

    test('TC-CHECK-010: Finish checkout and navigate to complete page', async ({ page }) => {
        const checkoutPage = new CheckoutPage(page);

        await test.step('Fill personal info and continue', async () => {
            await checkoutPage.fillPersonalInfo('John', 'Doe', '12345');
            await checkoutPage.continue();
            await expect(page).toHaveURL(/checkout-step-two.html/);
        });

        await test.step('Click finish button', async () => {
            await checkoutPage.finish();
        });

        await test.step('Verify navigation to checkout complete page', async () => {
            await expect(page).toHaveURL(/checkout-complete.html/);
        });
    });
});
