import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

import { fixture } from '../hooks/pageFixture';
import { LoginPage } from '../pages/login.page';

let loginPage: LoginPage;

Given(
  'User launches Techline Application',
  async function () {

    loginPage = new LoginPage(fixture.page);

    await loginPage.navigateToLoginPage();

    console.log('✅ Application Opened Successfully');
  }
);

When(
  'User enters mobile number {string}',
  async function (mobileNumber: string) {

    await loginPage.enterMobileNumber(mobileNumber);

    console.log(`✅ Mobile Number Entered : ${mobileNumber}`);
  }
);

When(
  'User clicks Send OTP button',
  async function () {

    await loginPage.clickSendOTP();

    console.log('✅ Send OTP Button Clicked');
  }
);

When(
  'User enters valid OTP',
  async function () {

    console.log('');
    console.log('====================================');
    console.log('📱 Enter OTP manually in browser');
    console.log('⌨️  After entering OTP press ENTER');
    console.log('====================================');
    console.log('');

    process.stdin.resume();

    await new Promise((resolve) => {
      process.stdin.once('data', resolve);
    });

    console.log('✅ OTP Entered Successfully');
  }
);

When(
  'User clicks Verify And Login button',
  async function () {

    await loginPage.clickVerifyAndLogin();

    console.log('✅ Verify & Login Clicked');
  }
);

Then(
  'User should be navigated to Dashboard',
  async function () {

    await fixture.page.waitForLoadState('networkidle');

    const currentUrl = fixture.page.url();

    console.log('Current URL :', currentUrl);

    expect(currentUrl).not.toContain('login');

    console.log('✅ Dashboard Verified Successfully');
  }
);