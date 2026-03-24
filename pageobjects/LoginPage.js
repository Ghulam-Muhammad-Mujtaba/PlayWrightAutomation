export class LoginPage {

    constructor(page) {
        // These variables will initialized upon creation of class object
        this.page = page; // To use page in other methods of this class
        this.userName = page.locator('#userEmail');
        this.password = page.locator('#userPassword');
        this.signInbutton = page.locator('[value="Login"]');
    }

    async goTo() {
        await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    }

    async validLogin(username, password) {

        await this.userName.fill(username);
        await this.password.fill(password);
        await this.signInbutton.click();
        await  this.page.waitForLoadState('networkidle');
    }
}
