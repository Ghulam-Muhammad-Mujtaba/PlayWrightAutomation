import { test, expect } from '@playwright/test'; // expect for assertion, request for API request

// Other Account
// const loginPayLoad = { userEmail: "abc@456example.com", userPassword: "IamKing@123" };
// This account order_id = 69acab04415d779f9b6115c3

// Test to access order which belongs to other customer
test('Security Test Request Intercept', async ({ page }) => {

    // 1. Go to link and login
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('#userEmail').fill('abc@123example.com');
    await page.locator('#userPassword').fill('IamKing@123');
    await page.locator('[value="Login"]').click();
    // Wait all the network/API's calls before fetching data

    await page.locator('.card-body b').last().waitFor();

    // 2 URL 1 - Actual Order, URL 2 - Other Users Order
    await page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*', route => route.continue({ url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=69acab04415d779f9b6115c3' })); // Means - when I click the first link change it with the second so that I can fetch order of other customer.

    await page.locator('button[routerlink*="myorders"]').click();
    await page.waitForLoadState('networkidle');
    // Product View Button
    await page.locator("button:has-text('View')").first().click();
    await expect(page.locator('.blink_me')).toHaveText('You are not authorize to view this order');

})