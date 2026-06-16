import { Page, expect } from '@playwright/test';

export class PPFRListPage {

  constructor(private page: Page) {}

  async openPPFR() {

    await this.page.goto(
      'https://stage-techline.tamilzorous.com/ppfr',
      {
        waitUntil: 'networkidle',
        timeout: 60000
      }
    );

  }

  async verifyPPFRPage() {

    await expect(this.page)
      .toHaveURL(/ppfr/);

    await expect(
      this.page.getByRole('button', {
        name: /create/i
      })
    ).toBeVisible();

  }

async clickCreate() {

  const popupPromise =
    this.page.waitForEvent('popup');

  await this.page
    .getByRole('button', {
      name: 'Create'
    })
    .click();

  const popupPage =
    await popupPromise;

  await popupPage.waitForLoadState();

  this.page = popupPage;

}
}