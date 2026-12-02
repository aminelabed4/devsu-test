API Automation - PetStore Pet CRUD

Automated API tests for the PetStore Swagger API using Cypress + Cucumber

API: https://petstore.swagger.io/
Base URL: https://petstore.swagger.io/v2

Test Coverage:
1. POST /pet              - Create a new pet
2. GET /pet/{petId}       - Find pet by ID
3. PUT /pet               - Update name and status to "sold"
4. GET /pet/findByStatus  - Search by status and verify the pet shows up

Test data
 Pet ID:        999001
 Initial name:  Firulais
 Updated name:  Firulais Updated
 Status:        available -> sold
 Category:      Dogs

Prerequisites
- Node.js v18+
- npm

How to run
1. cd api-automation
2. npm install
3. npm test                   (headless)
   npm run test:headed        (opens browser - shows request log)
   npm run open               (cypress UI)

Reports
- Cucumber HTML report: cypress/reports/cucumber-html/cucumber-report.html

Project structure
cypress/
  e2e/features/               Gherkin feature files
  support/step_definitions/   Step implementations
  fixtures/                   Test data / payloads

Tech stack
- Cypress 13.x (cy.request for API calls)
- Cucumber / Gherkin (via @badeball/cypress-cucumber-preprocessor)
- JavaScript
