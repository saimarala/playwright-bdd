Feature: Login Feature

  Scenario: Valid login
    Given I launch the application
    When I login with "pavanol" and "test@123"
    Then I should see the dashboard
