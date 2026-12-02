class CartPage {
  get cartList() {
    return ".cart_list";
  }

  get cartItems() {
    return ".cart_item";
  }

  get checkoutButton() {
    return '[data-test="checkout"]';
  }

  get continueShoppingButton() {
    return '[data-test="continue-shopping"]';
  }

  isVisible() {
    cy.get(this.cartList).should("be.visible");
    cy.url().should("include", "/cart.html");
  }

  verifyProductInCart(productName) {
    cy.get(this.cartList).should("contain.text", productName);
  }

  verifyItemCount(expectedCount) {
    cy.get(this.cartItems).should("have.length", expectedCount);
  }

  clickCheckout() {
    cy.get(this.checkoutButton).click();
  }

  clickContinueShopping() {
    cy.get(this.continueShoppingButton).click();
  }
}

export default CartPage;
