Feature: SauceDemo Purchase Flow
  As a registered user of SauceDemo
  I want to complete a full purchase flow
  So that I can verify the end-to-end shopping experience

  Background:
    Given I am on the SauceDemo login page

  Scenario: Complete purchase of two products
    When I login with username "standard_user" and password "secret_sauce"
    Then I should be on the inventory page

    When I add "Sauce Labs Backpack" to the cart
    And I add "Sauce Labs Bike Light" to the cart
    Then the cart badge should show "2" items

    When I navigate to the shopping cart
    Then I should see "Sauce Labs Backpack" in the cart
    And I should see "Sauce Labs Bike Light" in the cart

    When I proceed to checkout
    And I fill in the checkout information with first name "John" last name "Doe" and zip code "12345"
    And I continue to the overview
    Then I should see the order summary

    When I finish the purchase
    Then I should see the confirmation message "Thank you for your order!"
