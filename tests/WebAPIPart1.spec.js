import { test, expect, request } from '@playwright/test'; // expect for assertion, request for API request

import { APIUtils } from '../Utils/APIUtils.js'; // To store API related functions

// Login details
const loginPayLoad = { userEmail: "abc@123example.com", userPassword: "IamKing@123" };

// Order Payload
const orderPayLoad = { orders: [{ country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3" }] };


// Run before all the test cases only once - For N test cases it runs only 1 time
let response;
test.beforeAll(async () => {
    // New instance for request
    const apiContext = await request.newContext();
    // New object of APIUtils class through constructor
    const apiUtils = new APIUtils(apiContext, loginPayLoad);
    // Get the response from createOrder class
    response = await apiUtils.createOrder(orderPayLoad);
});


test('API Place The Order', async ({ page }) => {

    // Add token in local storage using js
    // Required two arguments function and parameter
    await page.addInitScript(value => {
        // For token based authentication
        window.localStorage.setItem('token', value); // key,value
        // For session based authentication
        //window.sessionStorage.setItem('token', value);

    }, response.token);

    // 1. Go to link and login using token
    await page.goto('https://rahulshettyacademy.com/client/');

    // Wait all the network/API's calls before fetching data
    //await page.waitForLoadState('networkidle'); // Wait till network comes to idle state (all the API's calls are successfully made)
    await page.locator('.card-body b').last().waitFor(); // wait for all the cards to load
    await page.locator('button[routerlink*="myorders"]').click();
    await page.locator('tbody').waitFor(); // wait for table to be load

    const rows = page.locator('tbody tr'); // array of products section

    for (let i = 0; i < await rows.count(); i++) {
        const rowOrderId = await rows.nth(i).locator('th').textContent(); //get orderid of i'th row
        if (orderId.includes(rowOrderId)) {
            // click on view button
            await rows.nth(i).locator('text=View').click();
            break;
        }
    }

    // assertion to check if the orderid are same in orders page and view order page
    const orderIdDetails = await page.locator('.-main').textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();
    //await page.pause();

});