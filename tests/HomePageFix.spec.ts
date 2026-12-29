import { test, expect } from '../src/fixture/pageFixture';


test.beforeEach(async ({ loginPage }) => {

  
  await loginPage.goToLoginPage();
  await loginPage.dologin('pwtestbatch@open.com' , "pw123");

})


test('home page title test', async ({ homePage }) => {


  let pageTitle: string = await homePage.getPageTitle();

  expect(pageTitle).toBe('My Account');

})

test('verify logout is  visible', async ({ homePage }) => {

  expect(await homePage.islogoutLinkexists()).toBeTruthy;

})

test(' verify home page headers ', async ({homePage}) => {

  console.log(await homePage.getHeaders());
   

  expect(await homePage.getHeaders()).toHaveLength(4);
  expect(await homePage.getHeaders()).toEqual(['My Account' , 'My Orders' , "My Affiliate Account",'Newsletter']);


})
