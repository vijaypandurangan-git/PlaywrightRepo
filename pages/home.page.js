const { BasePage } = require('./base.page');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.homeBanner = this.bySelector('data-test=home-page-banner');
    this.signupLoginBtn = this.bySelector('data-test=signup-login-btn');
    this.productsBtn = this.bySelector('data-test=products-btn');
    this.loggedInUserLabel = this.bySelector('data-test=logged-in-user');
    this.deleteAccountBtn = this.bySelector('data-test=delete-account-btn');
    this.continueBtn = this.bySelector('data-test=continue-btn');
  }

  async open() {
    await this.navigate('/');
  }

  async goToSignupLogin() {
    await this.signupLoginBtn.click();
  }

  async goToProducts() {
    await this.productsBtn.click();
  }

  async continueAfterAccountAction() {
    await this.continueBtn.click();
  }

  async deleteAccount() {
    await this.deleteAccountBtn.click();
  }
}

module.exports = { HomePage };
