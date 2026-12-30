# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: LoginPageFix.spec.ts >> verify invalid username using json abc@o2pe1n.com abc@op212en.com
- Location: tests/LoginPageFix.spec.ts:73:3

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

```
Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
Call log:
  - navigating to "https://naveenautomationlabs.com/opencart/index.php?route=account/login", waiting until "load"

```

# Test source

```ts
  1  | 
  2  | import {BasePage} from "./BasePage.js";
  3  | 
  4  | import type { Locator, Page } from "@playwright/test";
  5  | 
  6  | export class LoginPage extends BasePage  {
  7  | 
  8  |     //Locator 
  9  | 
  10 |     private readonly username : Locator;
  11 |     private readonly passWord : Locator;
  12 |     private readonly loginbtn : Locator;
  13 |     private readonly forgotPassword : Locator;
  14 |     private readonly logo : Locator;
  15 |     private readonly alertText : Locator;
  16 | 
  17 | 
  18 | 
  19 |     //constructor
  20 |     constructor(page : Page){
  21 |         super(page);
  22 |         this.username = page.getByRole('textbox', { name: 'E-Mail Address' });
  23 |         this.passWord = page.getByLabel('Password');
  24 |         this.loginbtn = page.getByRole('button', { name: 'Login' });
  25 |         this.forgotPassword = page.getByRole('link', { name: 'Forgotten Password' }).first();
  26 |         this.logo = page.getByRole('img', { name: 'naveenopencart' });
  27 |         this.alertText = page.locator('.alert.alert-danger.alert-dismissible');
  28 |     }
  29 | 
  30 | 
  31 | 
  32 |     //public methods
  33 | 
  34 |     
  35 |      enterUsername (userName : string): Promise<void> {
  36 | 
  37 |         
  38 |        return this.username.fill(userName);
  39 |     }
  40 | 
  41 | 
  42 |     async goToLoginPage():Promise<void> {
> 43 |        await this.page.goto('opencart/index.php?route=account/login');
     |                        ^ Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
  44 |     }
  45 | 
  46 | 
  47 |     async getloginPageTitle (): Promise<string>{
  48 | 
  49 |         let title : string =await this.page.title();
  50 | 
  51 |     return await this.page.title();
  52 |     }
  53 |     
  54 |     async isforgotPasswordLinksexists() : Promise<boolean>{
  55 | 
  56 |         return await this.forgotPassword.isVisible();
  57 | 
  58 |     }
  59 | 
  60 |     async dologin(username : string , passWord : string) : Promise<void>{
  61 | 
  62 |         console.log(`${username} : ${passWord}`);
  63 | 
  64 |         await this.username.fill(username);
  65 |         await this.passWord.fill(passWord);
  66 |         await this.loginbtn.click();
  67 |         
  68 |         
  69 |     }
  70 | 
  71 |      async isInvalidLoginErrorAlertPresent() : Promise<boolean>{
  72 | 
  73 |         return await this.alertText.isVisible();
  74 | 
  75 |     }
  76 | 
  77 | 
  78 | }
  79 | 
```