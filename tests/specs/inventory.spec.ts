import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Inventory Page Tests', () => {

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.loginAsStandardUser();
        await expect(page).toHaveURL(/inventory.html/);
    });

    test('TC-INV-001: Verify inventory page displays all 6 products', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);

        await test.step('Verify inventory page is loaded', async () => {
            await expect(inventoryPage.productsTitle).toBeVisible();
            await expect(inventoryPage.productsTitle).toHaveText('Products');
        });

        await test.step('Get all product names', async () => {
            const productNames = await inventoryPage.getProductNames();
            expect(productNames.length).toBe(6);
        });

        await test.step('Verify Sauce Labs Backpack is displayed', async () => {
            const productNames = await inventoryPage.getProductNames();
            expect(productNames).toContain('Sauce Labs Backpack');
        });

        await test.step('Verify Sauce Labs Bike Light is displayed', async () => {
            const productNames = await inventoryPage.getProductNames();
            expect(productNames).toContain('Sauce Labs Bike Light');
        });

        await test.step('Verify Sauce Labs Bolt T-Shirt is displayed', async () => {
            const productNames = await inventoryPage.getProductNames();
            expect(productNames).toContain('Sauce Labs Bolt T-Shirt');
        });

        await test.step('Verify Sauce Labs Fleece Jacket is displayed', async () => {
            const productNames = await inventoryPage.getProductNames();
            expect(productNames).toContain('Sauce Labs Fleece Jacket');
        });

        await test.step('Verify Sauce Labs Onesie is displayed', async () => {
            const productNames = await inventoryPage.getProductNames();
            expect(productNames).toContain('Sauce Labs Onesie');
        });

        await test.step('Verify Test.allTheThings() T-Shirt is displayed', async () => {
            const productNames = await inventoryPage.getProductNames();
            expect(productNames).toContain('Test.allTheThings() T-Shirt (Red)');
        });
    });

    test('TC-INV-002: Add single item to cart and verify cart badge', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);

        await test.step('Add Sauce Labs Backpack to cart', async () => {
            await inventoryPage.addItemToCart('sauce-labs-backpack');
        });

        await test.step('Verify cart badge shows count 1', async () => {
            const cartCount = await inventoryPage.getCartItemCount();
            expect(cartCount).toBe('1');
        });

        await test.step('Verify item is marked as added (Remove button visible)', async () => {
            const isInCart = await inventoryPage.isItemInCart('sauce-labs-backpack');
            expect(isInCart).toBe(true);
        });
    });

    test('TC-INV-003: Add multiple items to cart and verify cart badge', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);

        await test.step('Add Sauce Labs Backpack to cart', async () => {
            await inventoryPage.addItemToCart('sauce-labs-backpack');
        });

        await test.step('Add Sauce Labs Bike Light to cart', async () => {
            await inventoryPage.addItemToCart('sauce-labs-bike-light');
        });

        await test.step('Add Sauce Labs Bolt T-Shirt to cart', async () => {
            await inventoryPage.addItemToCart('sauce-labs-bolt-t-shirt');
        });

        await test.step('Verify cart badge shows count 3', async () => {
            const cartCount = await inventoryPage.getCartItemCount();
            expect(cartCount).toBe('3');
        });
    });

    test('TC-INV-004: Add all 6 items to cart and verify cart badge', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);

        await test.step('Add all 6 items to cart', async () => {
            await inventoryPage.addItemToCart('sauce-labs-backpack');
            await inventoryPage.addItemToCart('sauce-labs-bike-light');
            await inventoryPage.addItemToCart('sauce-labs-bolt-t-shirt');
            await inventoryPage.addItemToCart('sauce-labs-fleece-jacket');
            await inventoryPage.addItemToCart('sauce-labs-onesie');
            await inventoryPage.addItemToCart('test.allthethings()-t-shirt-(red)');
        });

        await test.step('Verify all 6 items are in cart', async () => {
            const isBackpackInCart = await inventoryPage.isItemInCart('sauce-labs-backpack');
            const isBikeLightInCart = await inventoryPage.isItemInCart('sauce-labs-bike-light');
            const isBoltInCart = await inventoryPage.isItemInCart('sauce-labs-bolt-t-shirt');
            const isFleeceInCart = await inventoryPage.isItemInCart('sauce-labs-fleece-jacket');
            const isOnesieInCart = await inventoryPage.isItemInCart('sauce-labs-onesie');
            const isRedTShirtInCart = await inventoryPage.isItemInCart('test.allthethings()-t-shirt-(red)');
            expect(isBackpackInCart).toBe(true);
            expect(isBikeLightInCart).toBe(true);
            expect(isBoltInCart).toBe(true);
            expect(isFleeceInCart).toBe(true);
            expect(isOnesieInCart).toBe(true);
            expect(isRedTShirtInCart).toBe(true);
        });

        await test.step('Verify cart badge shows count 6', async () => {
            const cartCount = await inventoryPage.getCartItemCount();
            expect(cartCount).toBe('6');
        });
    });

    test('TC-INV-005: Remove item from cart and verify cart badge updates', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);

        await test.step('Add 2 items to cart', async () => {
            await inventoryPage.addItemToCart('sauce-labs-backpack');
            await inventoryPage.addItemToCart('sauce-labs-bike-light');
        });

        await test.step('Verify cart badge shows count 2', async () => {
            const cartCount = await inventoryPage.getCartItemCount();
            expect(cartCount).toBe('2');
        });

        await test.step('Remove Sauce Labs Backpack from cart', async () => {
            await inventoryPage.removeItemFromCart('sauce-labs-backpack');
        });

        await test.step('Verify cart badge shows count 1', async () => {
            const cartCount = await inventoryPage.getCartItemCount();
            expect(cartCount).toBe('1');
        });
    });

    test('TC-INV-006: Verify product prices are displayed correctly', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);

        await test.step('Verify Sauce Labs Backpack price is $29.99', async () => {
            const price = await inventoryPage.getProductPrice('Sauce Labs Backpack');
            expect(price).toBe('$29.99');
        });

        await test.step('Verify Sauce Labs Bike Light price is $9.99', async () => {
            const price = await inventoryPage.getProductPrice('Sauce Labs Bike Light');
            expect(price).toBe('$9.99');
        });

        await test.step('Verify Sauce Labs Bolt T-Shirt price is $15.99', async () => {
            const price = await inventoryPage.getProductPrice('Sauce Labs Bolt T-Shirt');
            expect(price).toBe('$15.99');
        });

        await test.step('Verify Sauce Labs Fleece Jacket price is $49.99', async () => {
            const price = await inventoryPage.getProductPrice('Sauce Labs Fleece Jacket');
            expect(price).toBe('$49.99');
        });

        await test.step('Verify Sauce Labs Onesie price is $7.99', async () => {
            const price = await inventoryPage.getProductPrice('Sauce Labs Onesie');
            expect(price).toBe('$7.99');
        });

        await test.step('Verify Test.allTheThings() T-Shirt price is $15.99', async () => {
            const price = await inventoryPage.getProductPrice('Test.allTheThings() T-Shirt (Red)');
            expect(price).toBe('$15.99');
        });
    });

    test('TC-INV-007: Navigate to cart page from inventory', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);

        await test.step('Click on shopping cart link', async () => {
            await inventoryPage.goToCart();
        });

        await test.step('Verify navigation to cart page', async () => {
            await expect(page).toHaveURL(/cart.html/);
        });
    });

    test('TC-INV-008: Cart badge is not visible when cart is empty', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);

        await test.step('Verify cart badge is not visible initially', async () => {
            const isVisible = await inventoryPage.cartBadge.isVisible();
            expect(isVisible).toBe(false);
        });
    });
});
