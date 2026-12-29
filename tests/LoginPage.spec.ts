import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { HomePage } from '../src/pages/HomePage';

let loginPage: LoginPage;
let homePage: HomePage;

test.beforeEach(async ({ page }) => {

  loginPage = new LoginPage(page);
  homePage = new HomePage(page);

  await loginPage.goToLoginPage();

})


test('login page test', async ({ page }) => {

  let pageTitle: string = await loginPage.getloginPageTitle();

  expect(pageTitle).toBe('Account Login');

})

test('forgot password is visible', async ({ page }) => {

  expect(await loginPage.isforgotPasswordLinksexists()).not.toBeFalsy();

})

test(' verify user navigates to ', async () => {

  await loginPage.dologin('pwtestbatch@open.com', 'pw123');

  expect(await homePage.gethomePageTitle()).toBe('My Account');

})



