
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { testUsers, products, customerDetails } from '../../utils/testData';

test.describe('E-commerce Functionality', () => {

    let productsPage: ProductsPage;

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        productsPage = new ProductsPage(page);

        await loginPage.navigateToLoginPage();

        await loginPage.login(
            testUsers.validUser.username,
            testUsers.validUser.password
        );

        await expect(page).toHaveURL(/inventory.html/);
    });

    test('TC04 - Verify products are displayed', async () => {
        await expect(productsPage.products).toHaveCount(6);
        await expect(productsPage.products.first()).toBeVisible();
    });

    test('TC05 - Sort products by price low to high', async ({ page }) => {
        await productsPage.sortProductsByPriceLowToHigh();

        await expect(productsPage.productNames.first())
            .toHaveText(products.onesie.name);
    });

    test('TC06 - Add product to cart', async ({ page }) => {
        await productsPage.addProductToCart(products.backpack.id);

        await expect(productsPage.cartBadge).toHaveText('1');
    });

    test('TC07 - Remove product from cart', async ({ page }) => {
        await productsPage.addProductToCart(products.backpack.id);
        await productsPage.removeProductFromCart(products.backpack.id);

        await expect(productsPage.cartBadge).toHaveCount(0);
    });

    test('TC08 - Verify product details in cart', async ({ page }) => {
        const cartPage = new CartPage(page);

        await productsPage.addProductToCart(products.backpack.id);
        await productsPage.openCart();

        await expect(cartPage.productName)
            .toHaveText(products.backpack.name);

        await expect(cartPage.productPrice)
            .toHaveText(products.backpack.price);
    });

    test('TC09 - Validate mandatory checkout fields', async ({ page }) => {
        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);

        await productsPage.addProductToCart(products.backpack.id);
        await productsPage.openCart();
        await cartPage.proceedToCheckout();

        await checkoutPage.continueCheckout();

        await expect(checkoutPage.errorMessage)
            .toContainText('First Name is required');
    });

    test('TC10 - Complete successful checkout', async ({ page }) => {
        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);

        await productsPage.addProductToCart(products.backpack.id);
        await productsPage.openCart();
        await cartPage.proceedToCheckout();

        await checkoutPage.enterCustomerDetails(
            customerDetails.firstName,
            customerDetails.lastName,
            customerDetails.postalCode
        );

        await checkoutPage.continueCheckout();

        await expect(page).toHaveURL(/checkout-step-two.html/);

        await expect(cartPage.productName)
            .toHaveText(products.backpack.name);

        await checkoutPage.finishOrder();

        await expect(page).toHaveURL(/checkout-complete.html/);

        await expect(checkoutPage.confirmationMessage)
            .toHaveText('Thank you for your order!');
    });

    test('TC11 - Verify product sorting dropdown options', async () => {
    await expect(productsPage.sortDropdown).toBeVisible();

    await expect(productsPage.sortDropdown.locator('option'))
        .toHaveCount(4);
});

test('TC12 - Sort products by price high to low', async () => {
    await productsPage.selectProductSortOption('hilo');

    await expect(productsPage.productNames.first())
        .toHaveText('Sauce Labs Fleece Jacket');

    expect(await productsPage.getSelectedSortOption()).toBe('hilo');
});

test('TC13 - Sort products alphabetically A to Z', async () => {
    await productsPage.selectProductSortOption('az');

    await expect(productsPage.productNames.first())
        .toHaveText('Sauce Labs Backpack');
});

});
