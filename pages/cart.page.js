const { BasePage } = require('./base.page');

class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.cartRows = this.bySelector('.cart-row');
    this.firstProductName = this.bySelector('data-test=cart-product-1-name');
    this.secondProductName = this.bySelector('data-test=cart-product-2-name');
    this.firstProductPrice = this.bySelector('data-test=cart-product-1-price');
    this.firstProductQty = this.bySelector('data-test=cart-product-1-qty');
    this.firstProductTotal = this.bySelector('data-test=cart-product-1-total');
    this.secondProductPrice = this.bySelector('data-test=cart-product-2-price');
    this.secondProductQty = this.bySelector('data-test=cart-product-2-qty');
    this.secondProductTotal = this.bySelector('data-test=cart-product-2-total');
  }
}

module.exports = { CartPage };
