import type { Locator, Page } from "@playwright/test";


export class BasePage {

    protected readonly page : Page;
    protected readonly logo : Locator;
    protected readonly search : Locator;
    protected readonly searchIcon : Locator;
    protected readonly currency : Locator;
    protected readonly cartButton : Locator;
    protected readonly footerLink : Locator;
  

    constructor(page : Page){
        this.page=page;
        this.logo = page.getByAltText('naveenopencart');
        this.search=page.getByRole('textbox', { name: 'Search' });
        this.searchIcon=page.locator('button.btn.btn-default.btn-lg');
        this.currency = page.getByRole('button',{name:'Currency'});
        this.cartButton = page.locator('#cart-total');
        this.footerLink = page.locator('.row .list-unstyled li a');
    }

    async isCartButtonVisible() : Promise<boolean>{
       return await this.cartButton.isVisible();

    }

      async isLogoVisible() : Promise<boolean>{
       return await this.logo.isVisible();

    }

      async isCurrencyVisile() : Promise<boolean>{
       return await this.currency.isVisible();

    }

     async getFooterCount() : Promise<number>{
       return await this.footerLink.count();

    }

    async getFooters() : Promise<string[]>{
        await this.footerLink.first().waitFor();
       return await this.footerLink.allInnerTexts();


    }


    //page level generic method

    async getPageTitle():Promise<string>
    {
      return  this.page.title();
    }

      getCurrentURL():string
    {
      return  this.page.url();
    }



    

}