const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: 'ks6rjd',
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
