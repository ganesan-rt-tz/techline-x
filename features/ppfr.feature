Feature: PPFR Management

  Scenario: Create New PPFR

    Given User is on PPFR Listing Page

    When User clicks Create Button

    Then Vehicle Occurrence Page should open

    When User enters Frame Number "MD637DE54M2G13751"

    And User enters Engine Number "FG3243523423"

    And User enters KM Value "112"

    And User selects Date Of Sale

    And User selects Occurrence Date

    And User selects Incident Category

    And User selects Sub Stage

    And User enters Defect UOM "1234"

    And User clicks Next Button

    Then Incident Details Page should open

    When User enters Incident Title "Bike stand Issue"

    And User enters Incident Description "bike stand Issue when the neutral is moved"

    And User enters Preliminary Analysis "Connection loss between Bikstand and neutral"

    And User enters Action Taken At Dealer "Issue Solved"

    And User selects Part Number

    And User selects Severity

    And User selects Part Replacement Status

    And User enters LR Number "455636455"

    And User enters Courier Number "dtdc4799239"

    And User uploads attachment "test-data/screenshot-1775453155092.png"

    And User clicks Final Submission

    Then PPFR should be submitted successfully