E2E Automation for SauceDemo Purchase Flow

Automated E2E test for the purchase flow on https://www.saucedemo.com/
using Cypress with Cucumber (BDD).

Test Coverage:
1. Login with standard_user / secret_sauce
2. Add two products to cart (Backpack + Bike Light)
3. Go to cart and verify both are there
4. Checkout - fill in name and zip
5. Review order summary
6. Finish and verify "Thank you for your order!"

Prerequisites
- Node.js v18+
- npm

How to run
1. cd e2e-automation
2. npm install
3. npm test                   (headless)
   npm run test:headed        (opens browser)
   npm run test:chrome        (chrome specifically)
   npm run open               (cypress UI)

Reports
- Videos get saved to cypress/videos/
- Screenshots on failure go to cypress/screenshots/
- Cucumber HTML report: cypress/reports/cucumber-html/cucumber-report.html

Project structure
cypress/
  e2e/features/               Gherkin feature files
  support/step_definitions/   Step implementations
  support/pages/              Page objects (login, inventory, cart, checkout)
  fixtures/                   Test data

Tech stack
- Cypress 13.x
- Cucumber / Gherkin (via @badeball/cypress-cucumber-preprocessor)
- Page Object Model
- JavaScript
