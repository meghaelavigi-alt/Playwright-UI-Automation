
import { Page, Locator } from '@playwright/test';

export class ProductsPage {
    readonly page: Page;
    readonly products: Locator;
    readonly productNames: Locator;
    readonly sortDropdown: Locator;
    readonly cartLink: Locator;
    readonly cartBadge: Locator;

    constructor(page: Page) {
        this.page = page;
        this.products = page.locator('.inventory_item');
        this.productNames = page.locator('.inventory_item_name');
        this.sortDropdown = page.locator('[data-test="product-sort-container"]');
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    }

    async getProductCount() {
        return await this.products.count();
    }

    async sortProductsByPriceLowToHigh() {
        await this.sortDropdown.selectOption('lohi');
    }

    async addProductToCart(product: string) {
        await this.page.locator(`[data-test="add-to-cart-${product}"]`).click();
    }

    async removeProductFromCart(product: string) {
        await this.page.locator(`[data-test="remove-${product}"]`).click();
    }

    async openCart() {
        await this.cartLink.click();
    }

    async selectProductSortOption(option: string) {
    await this.sortDropdown.selectOption(option);
}

async getSelectedSortOption() {
    return await this.sortDropdown.inputValue();
}

}
