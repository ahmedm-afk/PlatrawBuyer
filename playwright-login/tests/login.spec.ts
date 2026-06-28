// @ts-ignore
import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('user signin and verify otp', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();

  await loginPage.clickSignUp();

  await loginPage.enterMobileNumber('+9661123787849');


await loginPage.continue();


await loginPage.enterOTP('1234');


await loginPage.verify();
await loginPage.waitforTimeout(5000);
await loginPage.assertLoggedIn() ;
});


