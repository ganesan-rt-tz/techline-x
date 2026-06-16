import { chromium } from '@playwright/test';

(async () => {

  console.log('🚀 Launching Browser...');

  const browser = await chromium.launch({
    headless: false
  });

  const page = await browser.newPage();

  console.log('🌐 Opening Techline...');

  await page.goto(
    'https://stage-techline.tamilzorous.com',
    { waitUntil: 'networkidle' }
  );

  console.log('');
  console.log('=================================');
  console.log('1. Enter Mobile Number');
  console.log('2. Click Send OTP');
  console.log('3. Enter OTP');
  console.log('4. Click Verify & Login');
  console.log('5. Wait Until Dashboard Loads');
  console.log('=================================');
  console.log('');
  console.log('After Login Success, Press ENTER Here');

  process.stdin.resume();

  await new Promise((resolve) => {
    process.stdin.once('data', resolve);
  });

  await page.context().storageState({
    path: 'auth.json'
  });

  console.log('✅ auth.json Created Successfully');

  await browser.close();

})();