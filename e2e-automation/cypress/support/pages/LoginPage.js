class LoginPage {
  get usernameInput() {
    return '[data-test="username"]';
  }

  get passwordInput() {
    return '[data-test="password"]';
  }

  get loginButton() {
    return '[data-test="login-button"]';
  }

  get errorMessage() {
    return '[data-test="error"]';
  }

  visit() {
    cy.visit("/");
  }

  isVisible() {
    cy.get(this.loginButton).should("be.visible");
  }

  enterUsername(username) {
    cy.get(this.usernameInput).clear().type(username);
  }

  enterPassword(password) {
    cy.get(this.passwordInput).clear().type(password);
  }

  clickLogin() {
    cy.get(this.loginButton).click();
  }

  login(username, password) {
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickLogin();
  }
}

export default LoginPage;
