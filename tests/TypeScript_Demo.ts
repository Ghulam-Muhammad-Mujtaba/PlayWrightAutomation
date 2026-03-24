// Datatypes in Typescript
let message1: string = "Hello, World!";
let age: number = 30;
let isStudent: boolean = true;
let numbers: number[] = [1, 2, 3, 4, 5];

// Function In Typescript
function add(a: number, b: number): number {
    return a + b;
};
add(5, 10); // Returns 15

// Objects in Typescript
let person: { name: string; age: number } = {
    name: "John",
    age: 25
};

// Pageobject Class in Typescript
import { Page, Locator } from '@playwright/test';
class LoginPage {

    page: Page; // To declare page variable
    userName: Locator;
    password: Locator;
    signInbutton: Locator;
    constructor(page:Page) {
        // These variables will initialized upon creation of class object
        this.page = page;
        this.userName = page.locator('#userEmail');
        this.password = page.locator('#userPassword');
        this.signInbutton = page.locator('[value="Login"]');
    }

    async goTo() {
        await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    }

    async validLogin(userName: string, password: string) {

        await this.userName.fill(userName);
        await this.password.fill(password);
        await this.signInbutton.click();
        await  this.page.waitForLoadState('networkidle');
    }
}