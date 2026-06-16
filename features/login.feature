@ignore
Feature: Login

  Scenario: Login Successfully

    Given User launches Techline Application

    When User enters mobile number "9751989694"

    And User clicks Send OTP button

    And User enters valid OTP

    And User clicks Verify And Login button

    Then User should be navigated to Dashboard