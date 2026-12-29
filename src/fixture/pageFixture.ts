import { test as baseTest } from '@playwright/test'
import { HomePage } from "../pages/HomePage"
import { LoginPage } from "../pages/LoginPage"
import { RegisterPage } from "../pages/RegisterPage"
import { CSVHelper } from '../utils/CSVHelper'

import { ProductPage } from '../pages/ProductPage'
import { SearchResultPage } from '../pages/SearchResultPage'


type pageFixture = {
    loginPage: LoginPage,
    homePage: HomePage,
    registerPage: RegisterPage,
    searchResultPage:SearchResultPage,
    productPage:ProductPage,
    testdata: Record<string, string>[]
}


export let test = baseTest.extend<pageFixture>(
    {


        loginPage: async ({ page }, use) => {

            let loginPage = new LoginPage(page);

            await use(loginPage)
        },

        homePage: async ({ page }, use) => {

            let homePage = new HomePage(page);

            await use(homePage)
        },

        registerPage: async ({ page }, use) => {
            let registerPage = new RegisterPage(page);

            await use(registerPage)
        },

        searchResultPage: async ({ page }, use) => {
            let searchResultPage = new SearchResultPage(page);

            await use(searchResultPage)
        },
        productPage: async ({ page }, use) => {
            let productPage = new ProductPage(page);

            await use(productPage)
        },


        testdata: async ({ }, use) => {
            let testdata = CSVHelper.getCSVData('src/data/login.csv');

            await use(testdata);
        }




    }

)

export { expect } from '@playwright/test';




