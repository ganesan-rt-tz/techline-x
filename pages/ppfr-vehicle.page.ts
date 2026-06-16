import { Page, expect } from '@playwright/test';

export class PPFRVehiclePage {

  constructor(private page: Page) {}

  frameNo = () =>
    this.page.getByRole('textbox', {
      name: 'Enter Frame no'
    });

  engineNo = () =>
    this.page.getByRole('textbox', {
      name: 'Enter Engine no'
    });

  kms = () =>
    this.page.getByRole('textbox', {
      name: 'Enter KMs'
    });

  defectUom = () =>
    this.page.getByRole('textbox', {
      name: 'Enter Defect UOM'
    });

  async verifyVehiclePage() {

    await expect(
      this.frameNo()
    ).toBeVisible();

  }

  async enterFrameNo(frameNo: string) {

    await this.frameNo().fill(frameNo);

  }

  async enterEngineNo(engineNo: string) {

    await this.engineNo().fill(engineNo);

  }

  async enterKms(kms: string) {

    await this.kms().fill(kms);

  }

  async selectDateOfSale() {

    await this.page
      .getByRole('button', {
        name: 'Select date of sale'
      })
      .click();

    await this.page
      .getByRole('button', {
        name: '1',
        exact: true
      })
      .click();

  }

  async selectOccurrenceDate() {

    await this.page
      .getByRole('button', {
        name: 'Select occurrence date'
      })
      .click();

    await this.page
      .getByRole('button', {
        name: '9',
        exact: true
      })
      .click();

  }

  async selectIncidentCategory() {

    await this.page
      .getByRole('button', {
        name: 'Select Incident Category'
      })
      .click();

    await this.page
      .getByRole('button', {
        name: 'Body Parts'
      })
      .click();

  }

  async selectSubStage() {

    await this.page
      .getByRole('button', {
        name: 'Select Sub Stage'
      })
      .click();

    await this.page
      .getByRole('button', {
        name: 'PDI Dealer complaints'
      })
      .click();

  }

  async enterDefectUom(value: string) {

    await this.defectUom().fill(value);

  }

  async clickNext() {

    await this.page
      .getByRole('button', {
        name: 'Next'
      })
      .click();

  }
}