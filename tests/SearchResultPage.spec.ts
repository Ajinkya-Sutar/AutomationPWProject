import { test, expect } from '../src/fixture/pageFixture'

test.beforeEach('verify user on homepage seach is visible ', async ({ loginPage }) => {

    await loginPage.goToLoginPage();
    await loginPage.dologin(process.env.USERNAME!, process.env.PASSWORD!);

})

test('verify search result is not empty', async ({ searchResultPage, homePage }) => {
    await homePage.doSearch('macbook');
    expect(await searchResultPage.countSearchResult()).toBeGreaterThan(0);

})


test('verify specific product is clicked', async ({ searchResultPage, page,homePage }) => {
     await homePage.doSearch('macbook');
    await searchResultPage.selectProduct('MacBook Pro');
    console.log(await page.title());
    expect(await page.title()).toMatch('MacBook Pro');
})






