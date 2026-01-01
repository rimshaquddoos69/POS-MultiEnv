const { defineConfig } = require("cypress");
require('dotenv').config({ path: '.env.staging' }); 

module.exports = defineConfig({
  e2e: {
    baseUrl: process.env.BASE_URL,
    setupNodeEvents(on, config) {
      config.env.stagingEmail = process.env.STAGING_EMAIL;
      config.env.stagingPassword = process.env.STAGING_PASSWORD;
      return config;
    },
  },
});