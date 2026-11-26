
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

  



    