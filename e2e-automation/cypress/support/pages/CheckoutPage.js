class CheckoutPage {
  // Step one - your information
  get firstNameInput() {
    return '[data-test="firstName"]';
  }

  get lastNameInput() {
    return '[data-test="lastName"]';
  }

  get zipCodeInput() {
    return '[data-test="postalCode"]';
  }

  get continueButton() {
    return '[data-test="continue"]';
  }

  get cancelButton() {
    return '[data-test="cancel"]';
  }

  // Step two - overview
  get summaryInfo() {
    return ".summary_info";
  }

  get finishButton() {
    return '[data-test="finish"]';
  }

  get summaryTotalLabel() {
    return ".summary_total_label";
  }

  // Complete page
  get completeHeader() {
    return ".complete-header";
  }

  get completeText() {
    return ".complete-text";
  }

  get backHomeButton() {
    return '[data-test="back-to-products"]';
  }

  fillInformation(firstName, lastName, zipCode) {
    cy.get(this.firstNameInput).clear().type(firstName);
    cy.get(this.lastNameInput).clear().type(lastName);
    cy.get(this.zipCodeInput).clear().type(zipCode);
  }

  clickContinue() {
    cy.get(this.continueButton).click();
  }

  verifyOverviewPage() {
    cy.get(this.summaryInfo).should("be.visible");
    cy.get(this.summaryTotalLabel).should("be.visible");
    cy.url().should("include", "/checkout-step-two.html");
  }

  clickFinish() {
    cy.get(this.finishButton).click();
  }

  verifyConfirmationMessage(expectedMessage) {
    cy.url().should("include", "/checkout-complete.html");
    cy.get(this.completeHeader)
      .should("be.visible")
      .and("contain.text", expectedMessage);
  }
}

export default CheckoutPage;
