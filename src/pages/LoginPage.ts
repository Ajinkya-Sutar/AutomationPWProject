
import {BasePage} from "./BasePage.js";

import type { Locator, Page } from "@playwright/test";

export class LoginPage extends BasePage  {

    //Locator 

    private readonly username : Locator;
    private readonly passWord : Locator;
    private readonly loginbtn : Locator;
    private readonly forgotPassword : Locator;
    private readonly logo : Locator;
    private readonly alertText : Locator;



    //constructor
    constructor(page : Page){
        super(page);
        this.username = page.getByRole('textbox', { name: 'E-Mail Address' });
        this.passWord = page.getByLabel('Password');
        this.loginbtn = page.getByRole('button', { name: 'Login' });
        this.forgotPassword = page.getByRole('link', { name: 'Forgotten Password' }).first();
        this.logo = page.getByRole('img', { name: 'naveenopencart' });
        this.alertText = page.locator('.alert.alert-danger.alert-dismissible');
    }



    //public methods

    
     enterUsername (userName : string): Promise<void> {

        
       return this.username.fill(userName);
    }


    async goToLoginPage():Promise<void> {
       await this.page.goto('opencart/index.php?route=account/login');
    }


    async getloginPageTitle (): Promise<string>{

        let title : string =await this.page.title();

    return await this.page.title();
    }
    
    async isforgotPasswordLinksexists() : Promise<boolean>{

        return await this.forgotPassword.isVisible();

    }

    async dologin(username : string , passWord : string) : Promise<void>{

        console.log(`${username} : ${passWord}`);

        await this.username.fill(username);
        await this.passWord.fill(passWord);
        await this.loginbtn.click();
        
        
    }

     async isInvalidLoginErrorAlertPresent() : Promise<boolean>{

        return await this.alertText.isVisible();

    }


}
