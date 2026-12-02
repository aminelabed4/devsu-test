import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../pages/LoginPage";
import InventoryPage from "../pages/InventoryPage";
import CartPage from "../pages/CartPage";
import CheckoutPage from "../pages/CheckoutPage";

const loginPage = new LoginPage();
const inventoryPage = new InventoryPage();
const cartPage = new CartPage();
const checkoutPage = new CheckoutPage();

// Background
Given("I am on the SauceDemo login page", () => {
  loginPage.visit();
  loginPage.isVisible();
});

// Login
When(
  "I login with username {string} and password {string}",
  (username, password) => {
    loginPage.enterUsername(username);
    loginPage.enterPassword(password);
    loginPage.clickLogin();
  }
);

Then("I should be on the inventory page", () => {
  inventoryPage.isVisible();
});

// Products & cart
When("I add {string} to the cart", (productName) => {
  inventoryPage.addProductToCart(productName);
});

Then("the cart badge should show {string} items", (count) => {
  inventoryPage.verifyCartBadge(count);
});

When("I navigate to the shopping cart", () => {
  inventoryPage.goToCart();
});

Then("I should see {string} in the cart", (productName) => {
  cartPage.verifyProductInCart(productName);
});

// Checkout
When("I proceed to checkout", () => {
  cartPage.clickCheckout();
});

When(
  "I fill in the checkout information with first name {string} last name {string} and zip code {string}",
  (firstName, lastName, zipCode) => {
    checkoutPage.fillInformation(firstName, lastName, zipCode);
  }
);

When("I continue to the overview", () => {
  checkoutPage.clickContinue();
});

Then("I should see the order summary", () => {
  checkoutPage.verifyOverviewPage();
});

When("I finish the purchase", () => {
  checkoutPage.clickFinish();
});

Then("I should see the confirmation message {string}", (message) => {
  checkoutPage.verifyConfirmationMessage(message);
});
