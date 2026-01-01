const { defineConfig } = require("cypress");
require('dotenv').config({ path: '.env.uat' }); 

module.exports = defineConfig({
  e2e: {
    baseUrl: process.env.BASE_URL, 
    setupNodeEvents(on, config) {
      config.env.uatEmail = process.env.UAT_EMAIL;
      config.env.uatPassword = process.env.UAT_PASSWORD;
      return config;
    },
  },
});
