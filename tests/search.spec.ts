import { test, expect } from '../src/fixture/pageFixture';
import { CSVHelper } from '../src/utils/CSVHelper';


test.beforeEach('verify user on homepage seach is visible ' , async ({loginPage})=>{

   await  loginPage.goToLoginPage();
    await loginPage.dologin(process.env.USERNAME!, process.env.PASSWORD!);
   
})



let productTestDAta = CSVHelper.getCSVData('src/data/product.csv');

for(let row of productTestDAta){
test(`verify uer is able to search ${row.searchKey} : ${row.productName} ` , async ({homePage ,page})=>{

    await homePage.doSearch(row.searchKey!);

    expect(await page.title()).toBe(`Search - ${row.searchKey}`);


})
}