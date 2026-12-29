import {expect, test} from "../src/fixture/pageFixture";



test.beforeEach('User is on product page' , async ({loginPage,searchResultPage,homePage})=>{

      await loginPage.goToLoginPage();
    await loginPage.dologin(process.env.USERNAME!, process.env.PASSWORD!);
     
})

test('verify log is visible ' , async ({ productPage})=>{
   expect (await productPage.isLogoVisible()).toBeTruthy();

})

test('verify product header ' , async ({productPage,homePage,searchResultPage})=>{
   await homePage.doSearch('macbook');
    await searchResultPage.selectProduct('MacBook Pro');
   let header : string = await productPage.getHeader();

   expect(header).toBe('MacBook Pro');
})

test('verify Image count ' , async({homePage,searchResultPage , productPage}) =>{
   await homePage.doSearch('macbook');
    await searchResultPage.selectProduct('MacBook Pro');
    expect( await productPage.getImagesCount()).toBe(3);

})


test('verify product Info' , async({homePage,searchResultPage , productPage}) =>{
    await homePage.doSearch('macbook');
    await searchResultPage.selectProduct('MacBook Pro');
    let actualProductMap = await productPage.productInfo();

    console.log('Apple Product', actualProductMap);  
    expect.soft( actualProductMap.get('Brand')).toBe('Apple');
    expect.soft( actualProductMap.get('productHeader')).toBe('MacBook Pro');
    expect.soft( actualProductMap.get('Product Code')).toBe('Product 18');
    expect.soft( actualProductMap.get('Reward Points')).toBe('800');

   
})