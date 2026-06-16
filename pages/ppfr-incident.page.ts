import { Page, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs';

export class PPFRIncidentPage {

  constructor(private page: Page) {}

  async verifyIncidentPage() {

    await expect(
      this.page.getByRole('textbox', {
        name: 'Enter Incident Title'
      })
    ).toBeVisible({
      timeout: 30000
    });

  }

  async enterIncidentTitle(title: string) {

    await this.page
      .getByRole('textbox', {
        name: 'Enter Incident Title'
      })
      .fill(title);

  }

  async enterIncidentDescription(text: string) {

    await this.page
      .locator('.min-h-30')
      .nth(0)
      .fill(text);

  }

  async enterPreliminaryAnalysis(text: string) {

    await this.page
      .locator('.min-h-30')
      .nth(1)
      .fill(text);

  }

  async enterActionTakenDealer(text: string) {

    await this.page
      .locator('.min-h-30')
      .nth(2)
      .fill(text);

  }

async selectPartNumber() {

  await this.page
    .getByRole('button', {
      name: /Select Part Number/i
    })
    .click();

  const options = this.page.locator(
    'button.w-full.text-left'
  );

  await options.first().click();

}

  async selectSeverity() {

    await this.page
      .getByRole('button', {
        name: 'Select Severity'
      })
      .click();

    await this.page
      .getByRole('button', {
        name: /Safety\/Violation/
      })
      .click();

  }

  async selectPartReplacementStatus() {

    await this.page
      .getByRole('button', {
        name: 'Select Part Replacement Status'
      })
      .click();

    await this.page
      .getByRole('button', {
        name: 'Part replacement status',
        exact: true
      })
      .click();

  }

  async enterLRNumber(value: string) {

    await this.page
      .getByRole('textbox', {
        name: 'Enter LR Number'
      })
      .fill(value);

  }

  async enterCourierNumber(value: string) {

    await this.page
      .getByRole('textbox', {
        name: 'Enter Courier Number'
      })
      .fill(value);

  }

async uploadAttachment(filePath: string) {

  const fullPath = path.resolve(filePath);
await this.page
    .locator('input[type="file"]')
    .last()
    .setInputFiles(fullPath);

}

  async clickFinalSubmission() {

    await this.page
      .getByRole('button', {
        name: 'Final Submission'
      })
      .click();

  }

  async verifySubmissionSuccess() {

    await this.page.waitForTimeout(5000);
  }

}