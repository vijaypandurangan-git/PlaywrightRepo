const { test: base, request } = require('@playwright/test');
const { env } = require('../config/env');
const { HomePage } = require('../pages/home.page');
const { AuthPage } = require('../pages/auth.page');
const { loadJson } = require('../utils/test-data-loader');

const usersData = loadJson('test-data/users.json');

const test = base.extend({
  apiContext: async ({}, use) => {
    const context = await request.newContext({
      baseURL: env.baseUrl,
      extraHTTPHeaders: {
        Accept: 'application/json'
      }
    });

    await use(context);
    await context.dispose();
  },

  loggedInUser: async ({ page }, use) => {
    const homePage = new HomePage(page);
    const authPage = new AuthPage(page);

    await homePage.open();
    await homePage.goToSignupLogin();
    await authPage.login(usersData.loginUser.email, usersData.loginUser.password);

    await use(usersData.loginUser);
  }
});

module.exports = { test };
