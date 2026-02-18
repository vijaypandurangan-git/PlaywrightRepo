const { BasePage } = require('./base.page');

class AuthPage extends BasePage {
  constructor(page) {
    super(page);
    this.newUserSignupTitle = this.bySelector('data-test=new-user-signup-title');
    this.signupNameInput = this.bySelector('#signup-name-input');
    this.signupEmailInput = this.bySelector('#signup-email-input');
    this.signupBtn = this.bySelector('data-test=signup-btn');

    this.loginTitle = this.bySelector('data-test=login-title');
    this.loginEmailInput = this.bySelector('#email-input');
    this.loginPasswordInput = this.bySelector('#password-input');
    this.loginBtn = this.bySelector('data-test=login-btn');

    this.accountInfoTitle = this.bySelector('data-test=account-info-title');
    this.accountPasswordInput = this.bySelector('#account-password-input');
    this.birthDaySelect = this.bySelector('#birth-day-select');
    this.birthMonthSelect = this.bySelector('#birth-month-select');
    this.birthYearSelect = this.bySelector('#birth-year-select');
    this.newsletterCheckbox = this.bySelector('#newsletter-checkbox');
    this.offersCheckbox = this.bySelector('#offers-checkbox');

    this.firstNameInput = this.bySelector('#first-name-input');
    this.lastNameInput = this.bySelector('#last-name-input');
    this.companyInput = this.bySelector('#company-input');
    this.addressInput = this.bySelector('#address-input');
    this.countrySelect = this.bySelector('#country-select');
    this.stateInput = this.bySelector('#state-input');
    this.cityInput = this.bySelector('#city-input');
    this.zipcodeInput = this.bySelector('#zipcode-input');
    this.mobileNumberInput = this.bySelector('#mobile-number-input');
    this.createAccountBtn = this.bySelector('data-test=create-account-btn');

    this.accountCreatedTitle = this.bySelector('data-test=account-created-title');
    this.accountDeletedTitle = this.bySelector('data-test=account-deleted-title');
  }

  async startSignup(name, email) {
    await this.signupNameInput.fill(name);
    await this.signupEmailInput.fill(email);
    await this.signupBtn.click();
  }

  async login(email, password) {
    await this.loginEmailInput.fill(email);
    await this.loginPasswordInput.fill(password);
    await this.loginBtn.click();
  }

  async completeAccountInformation(user) {
    await this.accountPasswordInput.fill(user.password);
    await this.birthDaySelect.selectOption(user.birth.day);
    await this.birthMonthSelect.selectOption(user.birth.month);
    await this.birthYearSelect.selectOption(user.birth.year);
    await this.newsletterCheckbox.check();
    await this.offersCheckbox.check();

    await this.firstNameInput.fill(user.firstName);
    await this.lastNameInput.fill(user.lastName);
    await this.companyInput.fill(user.company);
    await this.addressInput.fill(user.address);
    await this.countrySelect.selectOption(user.country);
    await this.stateInput.fill(user.state);
    await this.cityInput.fill(user.city);
    await this.zipcodeInput.fill(user.zipcode);
    await this.mobileNumberInput.fill(user.mobileNumber);
    await this.createAccountBtn.click();
  }
}

module.exports = { AuthPage };
