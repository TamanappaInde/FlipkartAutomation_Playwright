
Feature: Flipkart application launch

  As an online shopper
  I want to launch the Flipkart application
  So that I can start shopping

  @launch
  Scenario: Launch the Flipkart application
    Given I launch the Flipkart application
    Then the Flipkart home page should be displayed
    And the browser URL should contain "flipkart.com"

  @search
  Scenario: Search for mobiles under 50000
  Given I launch the Flipkart application
  When I click on the search box
  And I enter "mobiles under 50000" in the search box
  And I submit the search
  Then the search results should be displayed

  @products
  Scenario: Validate search results and select a mobile
    Given I launch the Flipkart application
    When I click on the search box
    And I enter "mobiles under 50000" in the search box
    And I submit the search
    Then mobile products should be displayed
    When I select the first product


  @productDetails
  Scenario: Validate the selected mobile product details
    Given I launch the Flipkart application
    When I click on the search box
    And I enter "mobiles under 50000" in the search box
    And I submit the search
    Then mobile products should be displayed
    When I select the first product
    Then the product details page should be displayed
    And the product name should be displayed
    And the product price should be displayed
    And the product configuration should be displayed
    



    