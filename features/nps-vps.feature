Feature: NPS VPS Upload

  Scenario: Upload NPS VPS File And Verify Records

    Given User is on NPS VPS Upload Page

    When User uploads VPS file "C:\Users\TZ\PPFR-Automation\test-data\VPS SCORE - DEALER  MODEL WISE - Jan'25 (2) 1 2 4.xlsx"

    And User clicks Upload Button

    Then Upload should be successful

    When User clicks View Records

    Then NPS VPS Records Page should open

    When User selects Dealer NPS VPS

    And User selects Dealer Code

    And User selects Branch

    And User clicks Search Button

    Then Dealer NPS VPS data should be displayed

    When User selects Model Wise VPS

    And User selects Model Dealer Code

    And User selects Model Name

    And User clicks Model Search Button

    Then Model Wise VPS data should be displayed