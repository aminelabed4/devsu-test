// Custom commands

Cypress.Commands.add("login", (username, password) => {
  cy.get('[data-test="username"]').clear().type(username);
  cy.get('[data-test="password"]').clear().type(password);
  cy.get('[data-test="login-button"]').click();
});

Cypress.Commands.add("addProductToCart", (productName) => {
  cy.contains(".inventory_item", productName).find("button").click();
});

Cypress.Commands.add("verifyCartBadge", (expectedCount) => {
  cy.get(".shopping_cart_badge").should("have.text", expectedCount.toString());
});
