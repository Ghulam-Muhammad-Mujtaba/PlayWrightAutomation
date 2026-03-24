import { test, expect } from '@playwright/test';

import { customTest } from '../Utils_ts/test-base'; // To import the base test data for all the tests

import { POManager } from '../pageobjects_ts/POManager'; // To store collection of objects

import testData from '../Utils_ts/placeorderTestData.json' with { type: 'json' };

//const testData = JSON.parse(JSON.stringify(require("../Utils_ts/placeorderTestData.json")));

for (const data of testData) {

    // To store test data in json file and import it here, JSON Array->String->JS Object
    test(`Multiple Login Task - ${data.username}`, async ({ page }) => {

        const username = data.username;
        const password = data.password;
        const poManager = new POManager(page);

        const loginPage = poManager.getLoginPage();
        // 1. Login
        await loginPage.goTo();
        await loginPage.validLogin(username, password);

        await page.locator('.card-body b').last().waitFor(); // wait for all the cards to load

        // 2. Dashboard - Iterate all the products and 'add to card' one product
        const dashboardPage = poManager.getDashboardPage();
        const productName = data.productName;
        await dashboardPage.searchProductAddCart(productName);
        await dashboardPage.goToCart();

        // 3. Check if the product is in the cart

        await expect(page.locator(`h3:has-text('${productName}')`)).toBeVisible(); // Assertion to fail the test if it is not present

        // 4. Checkout
        const checkout = poManager.getCheckout();
        await checkout.goToCheckout();
        await checkout.placeOrder();

        // 5. Order Confirmation
        const orderConfirmation = poManager.getOrderConfirmation();
        await orderConfirmation.validateOrder();

        //await page.pause();

    })
}

customTest.only(`Custom Fixture`, async ({ page, testDataForOrder }) => {

    const username = testDataForOrder.username;
    const password = testDataForOrder.password;
    const poManager = new POManager(page);

    const loginPage = poManager.getLoginPage();
    // 1. Login
    await loginPage.goTo();
    await loginPage.validLogin(username, password);

    //await page.waitForLoadState('networkidle');
    await page.locator('.card-body b').first().waitFor(); // wait for all the cards to load

    // 2. Dashboard - Iterate all the products and 'add to card' one product
    const dashboardPage = poManager.getDashboardPage();
    const productName = testDataForOrder.productName;
    await dashboardPage.searchProductAddCart(productName);
    await dashboardPage.goToCart();

    // 3. Check if the product is in the cart

    await expect(page.locator(`h3:has-text('${productName}')`)).toBeVisible(); // Assertion to fail the test if it is not present

    // 4. Checkout
    const checkout = poManager.getCheckout();
    await checkout.goToCheckout();
    await checkout.placeOrder();

    // 5. Order Confirmation
    const orderConfirmation = poManager.getOrderConfirmation();
    await orderConfirmation.validateOrder();

    //await page.pause();

})