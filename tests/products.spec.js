const { expect } = require('@playwright/test');
const { test } = require('../fixtures/custom-fixtures');
const { HomePage } = require('../pages/home.page');
const { ProductsPage } = require('../pages/products.page');
const { CartPage } = require('../pages/cart.page');
const { loadJson } = require('../utils/test-data-loader');

const productsData = loadJson('test-data/products.json');

test.describe('Product discovery and cart flows', () => {
  test('Test 3 — Search Product @smoke', async ({ page }) => {
    const homePage = new HomePage(page);
    const productsPage = new ProductsPage(page);

    await homePage.open();
    await expect(homePage.homeBanner).toBeVisible();

    await homePage.goToProducts();
    await expect(productsPage.allProductsTitle).toBeVisible();

    await productsPage.searchProduct(productsData.searchTerm);
    await expect(productsPage.searchedProductsTitle).toBeVisible();

    await expect(productsPage.productCards.first()).toBeVisible();
  });

  test('Test 4 — Add Products to Cart @smoke', async ({ page }) => {
    const homePage = new HomePage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await homePage.open();
    await expect(homePage.homeBanner).toBeVisible();

    await homePage.goToProducts();
    await productsPage.addFirstProductToCart();
    await productsPage.continueShopping();
    await productsPage.addSecondProductToCart();
    await productsPage.viewCart();

    await expect(cartPage.cartRows).toHaveCount(2);
    await expect(cartPage.firstProductName).toHaveText(productsData.cartProducts[0].name);
    await expect(cartPage.secondProductName).toHaveText(productsData.cartProducts[1].name);

    await expect(cartPage.firstProductPrice).toHaveText(productsData.cartProducts[0].price);
    await expect(cartPage.firstProductQty).toHaveText(productsData.cartProducts[0].quantity);
    await expect(cartPage.firstProductTotal).toHaveText(productsData.cartProducts[0].total);

    await expect(cartPage.secondProductPrice).toHaveText(productsData.cartProducts[1].price);
    await expect(cartPage.secondProductQty).toHaveText(productsData.cartProducts[1].quantity);
    await expect(cartPage.secondProductTotal).toHaveText(productsData.cartProducts[1].total);
  });
});
