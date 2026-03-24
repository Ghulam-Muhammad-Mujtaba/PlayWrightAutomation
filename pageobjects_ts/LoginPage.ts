import { Page , Locator } from "@playwright/test";

export class LoginPage {

    page: Page;
    userName: Locator;
    password: Locator;
    signInbutton: Locator;
   
    constructor(page : Page) {
        // These variables will initialized upon creation of class object
        this.page = page; // To use page in other methods of this class
        this.userName = page.locator('#userEmail');
        this.password = page.locator('#userPassword');
        this.signInbutton = page.locator('[value="Login"]');
    }

    async goTo() {
        await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    }

    async validLogin(username : string, password : string) {

        await this.userName.fill(username);
        await this.password.fill(password);
        await this.signInbutton.click();
        await  this.page.waitForLoadState('networkidle');
    }
}
