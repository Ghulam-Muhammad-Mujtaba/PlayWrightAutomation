import { When, Then, Given } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { POManager } from '../../pageobjects/POManager.js'; // To store collection of objects

// In cucumber the maximum timelimit for the execution of a step is 5 seconds.
Given('a login to ecommerce application with username {string} and password {string}', { timeout: 10000 }, async function (username, password) {

    // browser, context, page, and poManager are stored in the World Object in hooks.js, so that it can be used in other steps as well
    const loginPage = await this.poManager.getLoginPage();
    // 1. Login
    await loginPage.goTo();
    await loginPage.validLogin(username, password);

});

When('Add {string} to the cart', async function (productName) {

    // 2. Dashboard - Iterate all the products and 'add to card' one product
    await this.page.locator('.card-body b').last().waitFor(); // wait for all the cards to load
    const dashboardPage = await this.poManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(productName);
    await dashboardPage.goToCart();

});

Then('Verify {string} is displayed in the cart', async function (productName) {
    // 3. Check if the product is in the cart
    await expect(this.page.locator(`h3:has-text('${productName}')`)).toBeVisible(); // Assertion to fail the test if it is not present

});

When('Enter valid details for checkout and place the order', async function () {
    // 4. Checkout
    const checkout = await this.poManager.getCheckout();
    await checkout.goToCheckout();
    await checkout.placeOrder();
});

Then('Verify that the order is placed in the order history with correct details', async function () {
    // 5. Order Confirmation
    const orderConfirmation = await this.poManager.getOrderConfirmation();
    await orderConfirmation.validateOrder();
});

// ErrorValidation - Negative Scenario
Given('a login to Ecommercew application with username {string} and password {string}', function (string, string2) {
    // Write code here that turns the phrase above into concrete actions
    return 'pending';
});

Then('Verify Error message is displayed', async function () {
    return 'pending';
});