@launch @smoke
Feature: Flipkart application launch

  As an online shopper
  I want to launch the Flipkart application
  So that I can start shopping

  Scenario: Launch the Flipkart application
    Given I launch the Flipkart application
    Then the Flipkart home page should be displayed
    And the browser URL should contain "flipkart.com"


    