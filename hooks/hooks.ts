import {
  Before,
  After,
  BeforeAll,
  AfterAll,
  setDefaultTimeout
} from '@cucumber/cucumber';

import {
  chromium,
  Browser,
  BrowserContext,
  Page
} from '@playwright/test';

import { fixture } from './pageFixture';

setDefaultTimeout(60 * 1000);

let browser: Browser;
let context: BrowserContext;
let page: Page;

BeforeAll(async function () {

  console.log('Launching Browser...');

  browser = await chromium.launch({
    headless: false,
    args: ['--start-maximized']
  });

});

Before(async function () {

  //console.log('📂 Loading auth.json...');

  context = await browser.newContext({
    storageState: 'auth.json',
    viewport: null
  });

  page = await context.newPage();

  fixture.page = page;


});

After(async function () {


  await page.close();

  await context.close();

});

AfterAll(async function () {

  console.log('Closing Browser...');

  await browser.close();

});