class InventoryPage {
  get inventoryContainer() {
    return '[data-test="inventory-container"]';
  }

  get cartBadge() {
    return ".shopping_cart_badge";
  }

  get cartLink() {
    return ".shopping_cart_link";
  }

  isVisible() {
    cy.get(this.inventoryContainer).should("be.visible");
    cy.url().should("include", "/inventory.html");
  }

  addProductToCart(productName) {
    cy.contains(".inventory_item", productName)
      .should("be.visible")
      .find("button")
      .should("contain.text", "Add to cart")
      .click();
  }

  verifyCartBadge(expectedCount) {
    cy.get(this.cartBadge).should("have.text", expectedCount);
  }

  goToCart() {
    cy.get(this.cartLink).click();
  }
}

export default InventoryPage;
