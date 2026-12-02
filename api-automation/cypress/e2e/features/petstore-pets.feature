Feature: PetStore API - Pet CRUD Operations
  As an API tester
  I want to perform CRUD operations on the PetStore API
  So that I can verify the Pet endpoints work correctly

  Scenario: Complete pet lifecycle - Create, Read, Update, and Search
    Given I have a new pet with the following details:
      | id     | name   | status    | category |
      | 999001 | Firulais | available | Dogs     |
    When I send a POST request to add the pet
    Then the response status code should be 200
    And the response should contain the pet name "Firulais"
    And the response should contain the status "available"

    When I send a GET request to find the pet by ID 999001
    Then the response status code should be 200
    And the response should contain the pet name "Firulais"
    And the response should contain the status "available"
    And the response should contain the category "Dogs"

    Given I update the pet with ID 999001 to name "Firulais Updated" and status "sold"
    When I send a PUT request to update the pet
    Then the response status code should be 200
    And the response should contain the pet name "Firulais Updated"
    And the response should contain the status "sold"

    When I send a GET request to find pets by status "sold"
    Then the response status code should be 200
    And the response should be a non-empty array
    And the response should contain a pet with ID 999001
