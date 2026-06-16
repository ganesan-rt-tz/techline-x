import { Given, When, Then } from '@cucumber/cucumber';

import { fixture } from '../hooks/pageFixture';
import { NPSVPSPage } from '../pages/nps-vps.page';

const npsvps = () =>
  new NPSVPSPage(fixture.page);

Given(
  'User is on NPS VPS Upload Page',
  async function () {

    await npsvps()
      .openNPSVPS();

  }
);

When(
  'User uploads VPS file {string}',
  async function (filePath: string) {

    await npsvps()
      .uploadFile(filePath);

  }
);

When(
  'User clicks Upload Button',
  async function () {

    await npsvps()
      .clickUpload();

  }
);

Then(
  'Upload should be successful',
  async function () {

    await npsvps()
      .verifyUploadSuccess();

  }
);

When(
  'User clicks View Records',
  async function () {

    await npsvps()
      .clickViewRecords();

  }
);

Then(
  'NPS VPS Records Page should open',
  async function () {

    await npsvps()
      .verifyRecordsPage();

  }
);

When(
  'User selects Dealer NPS VPS',
  async function () {

    await npsvps()
      .selectDealerNPSVPS();

  }
);

When(
  'User selects Dealer Code',
  async function () {

    await npsvps()
      .selectDealerCode();

  }
);

When(
  'User selects Branch',
  async function () {

    await npsvps()
      .selectBranch();

  }
);

When(
  'User clicks Search Button',
  async function () {

    await npsvps()
      .clickSearch();

  }
);

Then(
  'Dealer NPS VPS data should be displayed',
  async function () {

    await npsvps()
      .verifyDealerData();

  }
);

When(
  'User selects Model Wise VPS',
  async function () {

    await npsvps()
      .selectModelWiseVPS();

  }
);

When(
  'User selects Model Dealer Code',
  async function () {

    await npsvps()
      .selectModelDealerCode();

  }
);

When(
  'User selects Model Name',
  async function () {

    await npsvps()
      .selectModelName();

  }
);

When(
  'User clicks Model Search Button',
  async function () {

    await npsvps()
      .clickModelSearch();

  }
);

Then(
  'Model Wise VPS data should be displayed',
  async function () {

    await npsvps()
      .verifyModelData();

  }
);