// helper for api calls with json headers + no auto-fail on non-2xx
Cypress.Commands.add("apiRequest", (method, url, body = null) => {
  const options = {
    method,
    url,
    failOnStatusCode: false,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  };

  if (body) {
    options.body = body;
  }

  return cy.request(options);
});
