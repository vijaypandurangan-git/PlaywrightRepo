const { BasePage } = require('./base.page');

class ProductsPage extends BasePage {
  constructor(page) {
    super(page);
    this.allProductsTitle = this.bySelector('data-test=all-products-title');
    this.searchInput = this.bySelector('#search-product-input');
    this.searchBtn = this.bySelector('data-test=search-product-btn');
    this.searchedProductsTitle = this.bySelector('data-test=searched-products-title');
    this.productCards = this.bySelector('.product-card');
    this.firstAddToCartBtn = this.bySelector('data-test=add-product-1-btn');
    this.secondAddToCartBtn = this.bySelector('data-test=add-product-2-btn');
    this.continueShoppingBtn = this.bySelector('data-test=continue-shopping-btn');
    this.viewCartBtn = this.bySelector('data-test=view-cart-btn');
  }

  async searchProduct(productName) {
    await this.searchInput.fill(productName);
    await this.searchBtn.click();
  }

  async addFirstProductToCart() {
    await this.firstAddToCartBtn.click();
  }

  async addSecondProductToCart() {
    await this.secondAddToCartBtn.click();
  }

  async continueShopping() {
    await this.continueShoppingBtn.click();
  }

  async viewCart() {
    await this.viewCartBtn.click();
  }
}

module.exports = { ProductsPage };
