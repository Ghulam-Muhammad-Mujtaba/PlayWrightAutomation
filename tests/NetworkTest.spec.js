import { test, expect, request } from '@playwright/test'; // expect for assertion, request for API request

import  {APIUtils} from '../Utils/APIUtils';

// Login details
const loginPayLoad = { userEmail: "abc@123example.com", userPassword: "IamKing@123" };

// Order Payload
const orderPayLoad = { orders: [{ country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3" }] };

// To alter api response
const fakePayloadOrders = { "data": [], "message": "No Orders" };

// Global variable for API response
let response;

// Run before all the test cases only once - For N test cases it runs only 1 time
test.beforeAll(async () => {
    // New instance for request
    const apiContext = await request.newContext();
    // New object of APIUtils class through constructor
    const apiUtils = new APIUtils(apiContext, loginPayLoad);
    // Get the response from createOrder class
    response = await apiUtils.createOrder(orderPayLoad);
});


test('API Intercept No Order', async ({ page }) => {

    // 1. Add token in local storage using js
    // Required two arguments function and parameter
    await page.addInitScript(value => {
        // For token based authentication
        window.localStorage.setItem('token', value); // key,value
        // For session based authentication
        //window.sessionStorage.setItem('token', value);

    }, response.token);

    // 2. Go to link and login using token
    await page.goto('https://rahulshettyacademy.com/client/');

    // 3. Intercept API response before action to call API - Two arguments 1. URL, 2. Function
    await page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/69977c631fe6115f6a965914',
        async route => {
            // API response -> (alter response) browser -> render data on frontend
            const response = await page.request.fetch(route.request()); // get response
            // Reponse body
            let body = JSON.stringify(fakePayloadOrders); // convert into json object
            route.fulfill({
                response,
                body,
            }); // send response to browser
        });

    // Click orders button to request response
    await page.locator('button[routerlink*="myorders"]').click(); // Here we get altered response
    page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/69977c631fe6115f6a965914");
    
    console.log(await page.locator(".mt-4").textContent());


});