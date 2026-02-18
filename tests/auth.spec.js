const { expect } = require('@playwright/test');
const { test } = require('../fixtures/custom-fixtures');
const { HomePage } = require('../pages/home.page');
const { AuthPage } = require('../pages/auth.page');
const { loadJson } = require('../utils/test-data-loader');
const { generateEmail } = require('../utils/data-generator');

const usersData = loadJson('test-data/users.json');

test.describe('Authentication flows', () => {
  test('Test 1 — Register User @smoke', async ({ page }) => {
    const homePage = new HomePage(page);
    const authPage = new AuthPage(page);

    const userPayload = {
      ...usersData.registerUser,
      email: generateEmail(usersData.registerUser.emailPrefix)
    };

    await homePage.open();
    await expect(homePage.homeBanner).toBeVisible();

    await homePage.goToSignupLogin();
    await expect(authPage.newUserSignupTitle).toBeVisible();

    await authPage.startSignup(userPayload.name, userPayload.email);
    await expect(authPage.accountInfoTitle).toBeVisible();

    await authPage.completeAccountInformation(userPayload);
    await expect(authPage.accountCreatedTitle).toBeVisible();

    await homePage.continueAfterAccountAction();
    await expect(homePage.loggedInUserLabel).toContainText(userPayload.name);

    await homePage.deleteAccount();
    await expect(authPage.accountDeletedTitle).toBeVisible();
  });

  test('Test 2 — Login User @smoke', async ({ page, loggedInUser }) => {
    const homePage = new HomePage(page);
    const authPage = new AuthPage(page);

    await expect(homePage.homeBanner).toBeVisible();
    await expect(homePage.loggedInUserLabel).toContainText(loggedInUser.name);

    await homePage.deleteAccount();
    await expect(authPage.accountDeletedTitle).toBeVisible();
  });
});
