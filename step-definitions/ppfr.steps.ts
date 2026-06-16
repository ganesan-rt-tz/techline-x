import { Given, When, Then } from '@cucumber/cucumber';

import { fixture } from '../hooks/pageFixture';

import { PPFRListPage } from '../pages/ppfr-list.page';
import { PPFRVehiclePage } from '../pages/ppfr-vehicle.page';
import { PPFRIncidentPage } from '../pages/ppfr-incident.page';

const listPage = () =>
  new PPFRListPage(fixture.page);

const vehiclePage = () =>
  new PPFRVehiclePage(fixture.page);

const incidentPage = () =>
  new PPFRIncidentPage(fixture.page);

Given(
  'User is on PPFR Listing Page',
  async function () {

    await listPage().openPPFR();

    await listPage().verifyPPFRPage();

  }
);

When(
  'User clicks Create Button',
  async function () {

    const popupPromise =
      fixture.page.waitForEvent('popup');

    await fixture.page
      .getByRole('button', {
        name: 'Create'
      })
      .click();

    const popupPage =
      await popupPromise;

    await popupPage.waitForLoadState();

    fixture.page = popupPage;

  }
);

Then(
  'Vehicle Occurrence Page should open',
  async function () {

    await vehiclePage()
      .verifyVehiclePage();


  }
);

When(
  'User enters Frame Number {string}',
  async function (frameNo: string) {

    await vehiclePage()
      .enterFrameNo(frameNo);


  }
);

When(
  'User enters Engine Number {string}',
  async function (engineNo: string) {

    await vehiclePage()
      .enterEngineNo(engineNo);


  }
);

When(
  'User enters KM Value {string}',
  async function (kms: string) {

    await vehiclePage()
      .enterKms(kms);



  }
);

When(
  'User selects Date Of Sale',
  async function () {

    await vehiclePage()
      .selectDateOfSale();
  }
);

When(
  'User selects Occurrence Date',
  async function () {

    await vehiclePage()
      .selectOccurrenceDate();
  }
);

When(
  'User selects Incident Category',
  async function () {

    await vehiclePage()
      .selectIncidentCategory();

  }
);

When(
  'User selects Sub Stage',
  async function () {

    await vehiclePage()
      .selectSubStage();


  }
);

When(
  'User enters Defect UOM {string}',
  async function (uom: string) {

    await vehiclePage()
      .enterDefectUom(uom);


  }
);

When(
  'User clicks Next Button',
  async function () {

    await vehiclePage()
      .clickNext();
  }
);

Then(
  'Incident Details Page should open',
  async function () {

    await incidentPage()
      .verifyIncidentPage();
  }
);

When(
  'User enters Incident Title {string}',
  async function (title: string) {

    await incidentPage()
      .enterIncidentTitle(title);

  }
);

When(
  'User enters Incident Description {string}',
  async function (description: string) {

    await incidentPage()
      .enterIncidentDescription(
        description
      );
  }
);

When(
  'User enters Preliminary Analysis {string}',
  async function (analysis: string) {

    await incidentPage()
      .enterPreliminaryAnalysis(
        analysis
      );

  }
);

When(
  'User enters Action Taken At Dealer {string}',
  async function (action: string) {

    await incidentPage()
      .enterActionTakenDealer(
        action
      );

  }
);

When(
  'User selects Part Number',
  async function () {

    await incidentPage()
      .selectPartNumber();


  }
);

When(
  'User selects Severity',
  async function () {

    await incidentPage()
      .selectSeverity();

  }
);

When(
  'User selects Part Replacement Status',
  async function () {

    await incidentPage()
      .selectPartReplacementStatus();

  }
);

When(
  'User enters LR Number {string}',
  async function (lrNo: string) {

    await incidentPage()
      .enterLRNumber(lrNo);

  }
);

When(
  'User enters Courier Number {string}',
  async function (courierNo: string) {

    await incidentPage()
      .enterCourierNumber(courierNo);

  }
);

When(
  'User uploads attachment {string}',
  async function (filePath: string) {

    await incidentPage()
      .uploadAttachment(filePath);

    console.log(
      `✅ File Uploaded : ${filePath}`
    );

  }
);

When(
  'User clicks Final Submission',
  async function () {

    await incidentPage()
      .clickFinalSubmission();

  }
);

Then(
  'PPFR should be submitted successfully',
  async function () {

    await incidentPage()
      .verifySubmissionSuccess();



  }
);