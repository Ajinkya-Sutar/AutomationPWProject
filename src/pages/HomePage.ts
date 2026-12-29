import {BasePage} from "./BasePage.js";

import type { Locator, Page } from "@playwright/test";

export class HomePage extends BasePage  {

    //Locator 
    private readonly headers : Locator;
    private readonly logoutLink : Locator;
   

    //constructor
    constructor(page : Page){
        super(page); 
        this.headers = page.getByRole('heading', { level : 2 });
        this.logoutLink = page.getByRole('link', { name: 'Logout' });
      
    }
    //public methods


    async gethomePageTitle (): Promise<string>{

        let title : string =await this.page.title();

    return await this.page.title();
    }
    
    async islogoutLinkexists() : Promise<boolean>{

        return await this.logoutLink.isVisible();

    }

    async getHeaders():Promise <string[]>{

        return await this.headers.allInnerTexts();
    }

    async doSearch(productName : string):Promise<void>{
      await this.search.fill(productName);
       await this.searchIcon.click();
    }

 


}
