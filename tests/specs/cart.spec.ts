import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test.describe('Cart Page Tests', () => {

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.loginAsStandardUser();
        await expect(page).toHaveURL(/inventory.html/);
    });

    test('TC-CART-001: Verify cart page elements are visible', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);

        await test.step('Navigate to cart page', async () => {
            await inventoryPage.goToCart();
            await expect(page).toHaveURL(/cart.html/);
        });

        await test.step('Verify cart title is displayed', async () => {
            await expect(cartPage.cartTitle).toBeVisible();
            const title = await cartPage.cartTitle.textContent();
            expect(title).toBe('Your Cart');
        });

        await test.step('Verify checkout button is visible', async () => {
            await expect(cartPage.checkoutButton).toBeVisible();
        });

        await test.step('Verify continue shopping button is visible', async () => {
            await expect(cartPage.continueShoppingButton).toBeVisible();
        });
    });

    test('TC-CART-002: Verify empty cart shows no items', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);

        await test.step('Navigate to cart page with no items', async () => {
            await inventoryPage.goToCart();
            await expect(page).toHaveURL(/cart.html/);
        });

        await test.step('Verify cart item count is zero', async () => {
            const itemCount = await cartPage.getCartItemCount();
            expect(itemCount).toBe(0);
        });

        await test.step('Verify cart is empty', async () => {
            const isEmpty = await cartPage.isCartEmpty();
            expect(isEmpty).toBe(true);
        });
    });

    test('TC-CART-003: Add single item and verify in cart', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);

        await test.step('Add Sauce Labs Backpack to cart', async () => {
            await inventoryPage.addItemToCart('sauce-labs-backpack');
        });

        await test.step('Verify cart badge shows 1 item', async () => {
            const badgeCount = await inventoryPage.getCartItemCount();
            expect(badgeCount).toBe('1');
        });

        await test.step('Navigate to cart page', async () => {
            await inventoryPage.goToCart();
            await expect(page).toHaveURL(/cart.html/);
        });

        await test.step('Verify cart has 1 item', async () => {
            const itemCount = await cartPage.getCartItemCount();
            expect(itemCount).toBe(1);
        });

        await test.step('Verify item name is Sauce Labs Backpack', async () => {
            const itemName = await cartPage.getItemName();
            expect(itemName).toBe('Sauce Labs Backpack');
        });

        await test.step('Verify item quantity is 1', async () => {
            const quantity = await cartPage.getItemQuantity('Sauce Labs Backpack');
            expect(quantity).toBe('1');
        });

        await test.step('Verify item price is $29.99', async () => {
            const price = await cartPage.getItemPrice();
            expect(price).toBe('$29.99');
        });
    });

    test('TC-CART-004: Add multiple items and verify cart count', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);

        await test.step('Add Sauce Labs Backpack to cart', async () => {
            await inventoryPage.addItemToCart('sauce-labs-backpack');
        });

        await test.step('Add Sauce Labs Bike Light to cart', async () => {
            await inventoryPage.addItemToCart('sauce-labs-bike-light');
        });

        await test.step('Add Sauce Labs Bolt T-Shirt to cart', async () => {
            await inventoryPage.addItemToCart('sauce-labs-bolt-t-shirt');
        });

        await test.step('Verify cart badge shows 3 items', async () => {
            const badgeCount = await inventoryPage.getCartItemCount();
            expect(badgeCount).toBe('3');
        });

        await test.step('Navigate to cart page', async () => {
            await inventoryPage.goToCart();
            await expect(page).toHaveURL(/cart.html/);
        });

        await test.step('Verify cart has 3 items', async () => {
            const itemCount = await cartPage.getCartItemCount();
            expect(itemCount).toBe(3);
        });

        await test.step('Verify all item names are displayed', async () => {
            const itemNames = await cartPage.getAllItemNames();
            expect(itemNames).toContain('Sauce Labs Backpack');
            expect(itemNames).toContain('Sauce Labs Bike Light');
            expect(itemNames).toContain('Sauce Labs Bolt T-Shirt');
        });
    });

    test('TC-CART-005: Remove item from cart', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);

        await test.step('Add Sauce Labs Backpack to cart', async () => {
            await inventoryPage.addItemToCart('sauce-labs-backpack');
        });

        await test.step('Add Sauce Labs Bike Light to cart', async () => {
            await inventoryPage.addItemToCart('sauce-labs-bike-light');
        });

        await test.step('Navigate to cart page', async () => {
            await inventoryPage.goToCart();
            await expect(page).toHaveURL(/cart.html/);
        });

        await test.step('Verify cart has 2 items', async () => {
            const itemCount = await cartPage.getCartItemCount();
            expect(itemCount).toBe(2);
        });

        await test.step('Remove Sauce Labs Backpack from cart', async () => {
            await cartPage.removeItem('Sauce Labs Backpack');
        });

        await test.step('Verify cart now has 1 item', async () => {
            const itemCount = await cartPage.getCartItemCount();
            expect(itemCount).toBe(1);
        });

        await test.step('Verify remaining item is Sauce Labs Bike Light', async () => {
            const itemName = await cartPage.getItemName();
            expect(itemName).toBe('Sauce Labs Bike Light');
        });
    });

    test('TC-CART-006: Continue shopping returns to inventory page', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);

        await test.step('Navigate to cart page', async () => {
            await inventoryPage.goToCart();
            await expect(page).toHaveURL(/cart.html/);
        });

        await test.step('Click continue shopping button', async () => {
            await cartPage.continueShopping();
        });

        await test.step('Verify navigation back to inventory page', async () => {
            await expect(page).toHaveURL(/inventory.html/);
        });
    });

    test('TC-CART-007: Checkout button navigates to checkout page', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);

        await test.step('Add item to cart', async () => {
            await inventoryPage.addItemToCart('sauce-labs-backpack');
        });

        await test.step('Navigate to cart page', async () => {
            await inventoryPage.goToCart();
            await expect(page).toHaveURL(/cart.html/);
        });

        await test.step('Click checkout button', async () => {
            await cartPage.checkout();
        });

        await test.step('Verify navigation to checkout step one', async () => {
            await expect(page).toHaveURL(/checkout-step-one.html/);
        });
    });

    test('TC-CART-008: Verify item description in cart', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);

        await test.step('Add Sauce Labs Backpack to cart', async () => {
            await inventoryPage.addItemToCart('sauce-labs-backpack');
        });

        await test.step('Navigate to cart page', async () => {
            await inventoryPage.goToCart();
            await expect(page).toHaveURL(/cart.html/);
        });

        await test.step('Verify item description is displayed', async () => {
            const description = await cartPage.getItemDescription('Sauce Labs Backpack');
            expect(description).toBeTruthy();
            expect(description).toContain('carry.allTheThings()');
        });
    });

    test('TC-CART-009: Remove all items and verify cart is empty', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);

        await test.step('Add multiple items to cart', async () => {
            await inventoryPage.addItemToCart('sauce-labs-backpack');
            await inventoryPage.addItemToCart('sauce-labs-bike-light');
        });

        await test.step('Navigate to cart page', async () => {
            await inventoryPage.goToCart();
            await expect(page).toHaveURL(/cart.html/);
        });

        await test.step('Remove first item', async () => {
            await cartPage.removeItem('Sauce Labs Backpack');
        });

        await test.step('Remove second item', async () => {
            await cartPage.removeItem('Sauce Labs Bike Light');
        });

        await test.step('Verify cart is empty', async () => {
            const isEmpty = await cartPage.isCartEmpty();
            expect(isEmpty).toBe(true);
        });

        await test.step('Verify cart item count is zero', async () => {
            const itemCount = await cartPage.getCartItemCount();
            expect(itemCount).toBe(0);
        });
    });

    test('TC-CART-010: Verify cart badge updates after removing items', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);

        await test.step('Add Sauce Labs Backpack to cart', async () => {
            await inventoryPage.addItemToCart('sauce-labs-backpack');
        });

        await test.step('Add Sauce Labs Bike Light to cart', async () => {
            await inventoryPage.addItemToCart('sauce-labs-bike-light');
        });

        await test.step('Verify cart badge shows 2', async () => {
            const badgeCount = await inventoryPage.getCartItemCount();
            expect(badgeCount).toBe('2');
        });

        await test.step('Navigate to cart and remove an item', async () => {
            await inventoryPage.goToCart();
            await cartPage.removeItem('Sauce Labs Backpack');
        });

        await test.step('Continue shopping to return to inventory', async () => {
            await cartPage.continueShopping();
        });

        await test.step('Verify cart badge now shows 1', async () => {
            const badgeCount = await inventoryPage.getCartItemCount();
            expect(badgeCount).toBe('1');
        });
    });
});
