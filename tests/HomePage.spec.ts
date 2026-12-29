import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage.js';
import { HomePage } from '../src/pages/HomePage.js';

let loginPage: LoginPage;
let homePage: HomePage;

test.beforeEach(async ({ page }) => {

  loginPage = new LoginPage(page);
  homePage = new HomePage(page);
  await loginPage.goToLoginPage();
  await loginPage.dologin('pwtestbatch@open.com' , "pw123");

})


test('home page title test', async ({ page }) => {


  let pageTitle: string = await homePage.gethomePageTitle();

  expect(pageTitle).toBe('My Account');

})

test('verify logout is  visible', async ({ page }) => {

  expect(await homePage.islogoutLinkexists()).toBeTruthy;

})

test(' verify home page headers ', async () => {

  console.log(await homePage.getHeaders());
   

  expect(await homePage.getHeaders()).toHaveLength(4);
  expect(await homePage.getHeaders()).toEqual(['My Account' , 'My Orders' , "My Affiliate Account",'Newsletter']);


})
