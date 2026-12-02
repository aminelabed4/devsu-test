import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

const BASE_URL = "https://petstore.swagger.io/v2";

let petPayload = {};
let apiResponse = null;

// Setup
Given("I have a new pet with the following details:", (dataTable) => {
  const data = dataTable.hashes()[0];
  petPayload = {
    id: parseInt(data.id),
    name: data.name,
    status: data.status,
    category: {
      id: 1,
      name: data.category,
    },
    photoUrls: ["https://example.com/photo.jpg"],
    tags: [
      {
        id: 1,
        name: "test-automation",
      },
    ],
  };
});

Given(
  "I update the pet with ID {int} to name {string} and status {string}",
  (id, name, status) => {
    petPayload = {
      ...petPayload,
      id: id,
      name: name,
      status: status,
    };
  }
);

// API calls
When("I send a POST request to add the pet", () => {
  cy.request({
    method: "POST",
    url: `${BASE_URL}/pet`,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: petPayload,
    failOnStatusCode: false,
  }).then((res) => {
    apiResponse = res;
  });
});

When("I send a GET request to find the pet by ID {int}", (petId) => {
  cy.request({
    method: "GET",
    url: `${BASE_URL}/pet/${petId}`,
    headers: { Accept: "application/json" },
    failOnStatusCode: false,
  }).then((res) => {
    apiResponse = res;
  });
});

When("I send a PUT request to update the pet", () => {
  cy.request({
    method: "PUT",
    url: `${BASE_URL}/pet`,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: petPayload,
    failOnStatusCode: false,
  }).then((res) => {
    apiResponse = res;
  });
});

When("I send a GET request to find pets by status {string}", (status) => {
  cy.request({
    method: "GET",
    url: `${BASE_URL}/pet/findByStatus`,
    qs: { status },
    headers: { Accept: "application/json" },
    failOnStatusCode: false,
  }).then((res) => {
    apiResponse = res;
  });
});

// Assertions
Then("the response status code should be {int}", (statusCode) => {
  expect(apiResponse.status).to.equal(statusCode);
});

Then("the response should contain the pet name {string}", (expectedName) => {
  expect(apiResponse.body.name).to.equal(expectedName);
});

Then("the response should contain the status {string}", (expectedStatus) => {
  expect(apiResponse.body.status).to.equal(expectedStatus);
});

Then(
  "the response should contain the category {string}",
  (expectedCategory) => {
    expect(apiResponse.body.category.name).to.equal(expectedCategory);
  }
);

Then("the response should be a non-empty array", () => {
  expect(apiResponse.body).to.be.an("array");
  expect(apiResponse.body.length).to.be.greaterThan(0);
});

Then("the response should contain a pet with ID {int}", (expectedId) => {
  const found = apiResponse.body.find((pet) => pet.id === expectedId);
  expect(found).to.not.be.undefined;
  expect(found.id).to.equal(expectedId);
});
