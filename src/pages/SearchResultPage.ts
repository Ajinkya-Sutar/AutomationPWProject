import type { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";


export class SearchResultPage extends BasePage{

//locators
private readonly productRes : Locator;
//private readonly specificProduct : Locator;


//constructor

constructor(page : Page) {
super(page)
this.productRes = page.locator('div.product-layout.product-grid.col-lg-3.col-md-3.col-sm-6.col-xs-12');


}
//public method
 selectProductDynamically (product : string): Locator{
       return this.page.getByRole('link', { name: `${product}` }).last();
}

async countSearchResult(): Promise<Number>{
   let products : Locator[] = await this.productRes.all();
   return products.length;
}


async selectProduct(productName : string) : Promise<void>{

   await  this.selectProductDynamically(productName).click();

}

}