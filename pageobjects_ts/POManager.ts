import { LoginPage } from '../pageobjects_ts/LoginPage';
import { DashboardPage } from '../pageobjects_ts/DashboardPage';
import { Checkout } from '../pageobjects_ts/Checkout';
import { OrderConfirmation } from '../pageobjects_ts/OrderConfirmation';
import { Page } from '@playwright/test';

export class POManager {
    // Object type = Class name
    page: Page;
    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    checkout: Checkout;
    orderConfirmation: OrderConfirmation;
    constructor(page : Page) {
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