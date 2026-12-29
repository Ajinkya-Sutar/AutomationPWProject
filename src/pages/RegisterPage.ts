import type { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";


export class RegisterPage extends BasePage{

//locators
private readonly fristname : Locator;
private readonly lastname : Locator;
private readonly email : Locator;
private readonly telephone : Locator;
private readonly password : Locator;
private readonly passwordConfirm : Locator;
private readonly newsletter:Locator;
private readonly privacypolicy:Locator;
private readonly registorBtn:Locator;




//constructor

constructor(page : Page) {
super(page)
this.fristname = page.getByRole('textbox', { name: '* First Name' });
this.lastname = page.getByRole('textbox', { name: '* Last Name' });
this.email = page.getByRole('textbox', { name: '* E-Mail' });
this.telephone = page.getByRole('textbox', { name: '* Telephone' });
this.password = page.getByRole('textbox', { name: '* Password' }).first();
this.passwordConfirm = page.getByRole('textbox', { name: '* Password Confirm' });
this.newsletter = page.getByRole('radio', { name: 'No' });
this.privacypolicy = page.getByRole('checkbox');
this.registorBtn = page.getByRole('button', { name: 'Continue' });
}


//public method

async gotoRegisterPage(){
    await this.page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
}

async registerUser(firstname : string , lastname : string, email : string, telephone : string, password : string, confirmPassword: string) : Promise<void>{

await this.fristname.fill(firstname);
await this.lastname.fill(lastname);
await this.email.fill(email);
await this.telephone.fill(telephone);
await this.password.fill(password);
await this.passwordConfirm.fill(confirmPassword);
await this.newsletter.click();
await this.privacypolicy.click();
await this.registorBtn.click();


}



}