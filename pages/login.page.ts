import { Page } from '@playwright/test';

export class LoginPage {

    constructor(private page: Page) {}

    async navigateToLoginPage() {
        await this.page.goto(
            'https://stage-techline.tamilzorous.com'
        );
    }

    async enterMobileNumber(mobileNumber: string) {
        await this.page
            .locator('input')
            .first()
            .fill(mobileNumber);
    }

    async clickSendOTP() {
        await this.page
            .getByRole('button', {
                name: /send otp/i
            })
            .click();
    }

    async clickVerifyAndLogin() {
        await this.page
            .getByRole('button', {
                name: /verify/i
            })
            .click();
    }
}