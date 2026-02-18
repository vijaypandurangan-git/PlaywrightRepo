const dotenv = require('dotenv');

dotenv.config();

const toBoolean = (value, fallback = true) => {
  if (value === undefined) {
    return fallback;
  }

  return value.toLowerCase() === 'true';
};

const env = {
  baseUrl: process.env.BASE_URL || 'https://automationexercise.com',
  headless: toBoolean(process.env.HEADLESS, true),
  userEmail: process.env.USER_EMAIL || 'placeholder-user@example.com',
  userPassword: process.env.USER_PASSWORD || 'placeholder-password'
};

module.exports = { env };
