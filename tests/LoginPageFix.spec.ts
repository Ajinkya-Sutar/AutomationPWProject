import { test, expect } from '../src/fixture/pageFixture';
import { LoginPage } from '../src/pages/LoginPage';
import { CSVHelper } from '../src/utils/CSVHelper';
import { ExcelHelper } from '../src/utils/ExcelHelper';
import { JsonHelper } from '../src/utils/JsonHelper';


test.beforeEach(async ({ loginPage }) => {
  await loginPage.goToLoginPage();

})


test('login page test', async ({ loginPage }) => {

  let pageTitle: string = await loginPage.getloginPageTitle();

  expect(pageTitle).toBe('Account Login');

})

test('forgot password is visible', async ({ loginPage }) => {

  expect(await loginPage.isforgotPasswordLinksexists()).not.toBeFalsy();

})

test(' verify user navigates to ', async ({ loginPage, homePage }) => {

  await loginPage.dologin(process.env.USERNAME!, process.env.PASSWORD!);

  expect(await homePage.gethomePageTitle()).toBe('My Account');

})

//with fixture running only 1 test sequencially
test('verify', { tag: ['@fix'] }, async ({ loginPage, testdata }) => {

  for (let row of testdata) {
    await loginPage.dologin(row.username!, row.password!)
    expect(await loginPage.isInvalidLoginErrorAlertPresent()).toBeTruthy();

  }
})


//without fixute running parallely
let testdata = CSVHelper.getCSVData('src/data/login.csv');

for (let row of testdata) {
  test(`verify invalid username using csv file ${row.username} ${row.password}`, async ({ loginPage }) => {
    await loginPage.dologin(row.username!, row.password!)
    expect(await loginPage.isInvalidLoginErrorAlertPresent()).toBeTruthy();

  })
}


let testdatausingExcel = ExcelHelper.readExcel('src/data/login.csv');

for (let row of testdatausingExcel) {
  test(`verify invalid username using excel file${row.username} ${row.password}`, async ({ loginPage }) => {
    await loginPage.dologin(row.username!, row.password!)
    expect(await loginPage.isInvalidLoginErrorAlertPresent()).toBeTruthy();
  })
}


let testdataJson = JsonHelper.readJson('src/data/login.json')


for (let row of testdataJson) {
  test(`verify invalid username using json ${row.username} ${row.password}`, async ({ loginPage }) => {
    await loginPage.dologin(row.username!, row.password!)
    expect(await loginPage.isInvalidLoginErrorAlertPresent()).toBeTruthy();
  })
}



