import type { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";



export class ProductPage  extends BasePage{

    private readonly productImages: Locator;

    private readonly productMetaData: Locator;

    private readonly priceData: Locator;

    private readonly productHeader: Locator;

    private map: Map<string, string | number>


    constructor(page: Page) {
        super(page);
        this.productImages = page.locator('.image-additional');

        this.productHeader = page.getByRole('heading', { level: 1 });

        this.productMetaData = page.locator('.col-sm-4 ul.list-unstyled:nth-of-type(1) li');
        this.priceData = page.locator('.col-sm-4 ul.list-unstyled:nth-of-type(2) li');
        this.map = new Map();




    }


    async getHeader(): Promise<string> {
         await this.productHeader.waitFor({ state: 'visible' });

        return await this.productHeader.innerText();

    }


    async getImagesCount(): Promise<number> {

        await this.productImages.first().waitFor({ state: 'visible' });
        let arr: Locator[] = await this.productImages.all();
        return arr.length;
    }



    async getProductMetaData(): Promise<void> {
        await this.productMetaData.first().waitFor();
        let metaData: string[] = await this.productMetaData.allInnerTexts();
        for (let data of metaData) {
            let arr = data.split(':');
            let mapKey: string = arr[0]?.trim() ?? " ";
            let mapValue: string = arr[1]?.trim() ?? " ";
            this.map.set(mapKey, mapValue);
        }
    }

    async getProductPrice(): Promise<void> {
        await this.priceData.first().waitFor();
        let metaData: string[] = await this.priceData.allInnerTexts();
        console.log(' meta data price ', metaData);

        const [price = '', exTaxLine = ''] = metaData;
        const exTax = exTaxLine.split(':')[1]?.trim() ?? '';

        this.map.set('Product price', price.trim());
        this.map.set('Ex Tax', exTax);



    }

    async productInfo(): Promise<Map<string, string | number>> {
        this.map.set('productImageCount', await this.getImagesCount());
        this.map.set('productHeader', await this.getHeader());
        await this.getProductMetaData();
        await this.getProductPrice();

        return this.map;

    }


}