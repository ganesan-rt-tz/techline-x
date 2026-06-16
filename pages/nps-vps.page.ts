import { Page, expect } from '@playwright/test';
import path from 'path';

export class NPSVPSPage {

  constructor(private page: Page) {}
async openNPSVPS() {

  await this.page.goto(
    'https://stage-techline.tamilzorous.com/nps-vps/upload'
  );

  await expect(
    this.page.getByText('NPS VPS Upload')
  ).toBeVisible();

}
async uploadFile(filePath: string) {

  const fullPath = path.resolve(filePath);

  await this.page
    .locator('input[type="file"]')
    .setInputFiles(fullPath);

}
  

  async clickUpload() {

    await this.page
      .getByRole('button', {
        name: 'Upload'
      })
      .click();

  }

  async verifyUploadSuccess() {

    await this.page.waitForTimeout(3000);

  }

async clickViewRecords() {

  await this.page.waitForLoadState('networkidle');

  await this.page.waitForTimeout(3000);

  await this.page
    .getByRole('button', {
      name: 'View Records'
    })
    .click();

}

  async verifyRecordsPage() {

    await expect(
      this.page.getByText(
        'NPS VPS Records'
      )
    ).toBeVisible();

  }

  async selectDealerNPSVPS() {

    await this.page
      .getByRole('button', {
        name: 'Dealer NPS VPS'
      })
      .click();

  }

  async selectDealerCode() {

    await this.page
      .getByRole('button', {
        name: 'Select dealer code'
      })
      .click();

    await this.page
      .getByRole('button', {
        name: '— A.K.B.MOTORS'
      })
      .click();

  }

  async selectBranch() {

    await this.page
      .getByRole('button', {
        name: 'Select branch'
      })
      .click();

    await this.page
      .getByRole('button', {
        name: 'B2'
      })
      .click();

  }

  async clickSearch() {

    await this.page
      .getByRole('button', {
        name: 'Search'
      })
      .click();

  }

  async verifyDealerData() {

    await expect(
      this.page.locator('table')
    ).toBeVisible();

  }

  async selectModelWiseVPS() {

    await this.page
      .getByRole('button', {
        name: 'Model Wise VPS'
      })
      .click();

  }

  async selectModelDealerCode() {

    await this.page
      .getByRole('button', {
        name: 'Select dealer code'
      })
      .click();

    await this.page
      .getByRole('button', {
        name: '14370— A K GANDHI AUTO'
      })
      .click();

  }

  async selectModelName() {

    await this.page
      .getByRole('button', {
        name: 'Select model name'
      })
      .click();

    await this.page
      .getByRole('button', {
        name: 'APACHE RTR 200 4V'
      })
      .click();

  }

  async clickModelSearch() {

    await this.page
      .getByRole('button', {
        name: 'Search'
      })
      .click();

  }

  async verifyModelData() {

    await expect(
      this.page.locator('table')
    ).toBeVisible();

  }

}