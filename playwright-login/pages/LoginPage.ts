import { expect, Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async open() {
    await this.page.goto(
      'https://platraw-buyer-test-373575790277.europe-west1.run.app/en'
    );
  }

  async clickSignUp() {
    await this.page.getByRole('button', { name: 'Sign up' }).click();
  }

  async enterMobileNumber(mobile: string) {
    await this.page
      .getByRole('textbox', { name: 'Mobile Number' })
      .fill(mobile);
  }

  async continue() {
  
    await this.page.getByRole('button', { name: 'Continue'}).click();
  }

  async enterOTP(otp: string) {
    await this.page.getByRole('spinbutton', { name: 'Please enter OTP character 1' }).click();
    await this.page.getByRole('spinbutton', { name: 'Please enter OTP character 1' }).fill(otp[0]);
    await this.page.getByRole('spinbutton', { name: 'Please enter OTP character 2' }).fill(otp[1]);
    await this.page.getByRole('spinbutton', { name: 'Please enter OTP character 3' }).fill(otp[2]);
    await this.page.getByRole('spinbutton', { name: 'Please enter OTP character 4' }).fill(otp[3]);
  }

  async verify() {
    await this.page.getByRole('button', { name: 'Verify' }).click();
  }
  
async assertLoggedIn() {
 await this.page.getByRole('button', { name: 'Hi, mawada' }).click();
 
  await expect(this.page.getByRole('button', { name: 'Logout' })).toBeVisible();

}
async waitforTimeout(timeout: number) {
  await this.page.waitForTimeout(timeout);
}
}