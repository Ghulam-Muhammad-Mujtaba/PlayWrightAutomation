import { LoginPage } from '../pageobjects/LoginPage.js';
import { DashboardPage } from '../pageobjects/DashboardPage.js';
import { Checkout } from '../pageobjects/Checkout.js';
import { OrderConfirmation } from '../pageobjects/OrderConfirmation.js';

export class POManager {
    constructor(page) {
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page);
        this.checkout = new Checkout(this.page);
        this.orderConfirmation = new OrderConfirmation(this.page);
    }

    getLoginPage() {
        return this.loginPage;
    }
    getDashboardPage() {
        return this.dashboardPage;
    }
    getCheckout()
    {
        return this.checkout;
    }
    getOrderConfirmation()
    {
        return this.orderConfirmation;
    }
}