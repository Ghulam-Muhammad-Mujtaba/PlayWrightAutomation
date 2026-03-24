import { test, expect } from '@playwright/test';

import { request } from 'node:http';
import { url } from 'node:inspector';

// Anonymous function - no name
// Create new browser instance without context
test('Login test', async ({ browser }) => {

    // variable without browser context (cookies, plugins, etc.)
    const context = await browser.newContext();
    const page = await context.newPage();
    // Block .css file with network call
    page.route('**/*.css', route => route.abort());
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    // Get every network request call
    page.on('request', request => console.log(request.url()));
    // Get every network response call
    page.on('response', response => console.log(response.url(),response.status()));

    // CSS selectors
    await page.locator('#username').fill('rahulshettyacademy');
    await page.locator('[type="password"]').fill('Learning@830$3mK2');
    await page.locator('[type="submit"]').click();

    // get the error message if the form fails to submit
    console.log(await page.locator('[style*="block"]').textContent()); // get the error message

    // check for error message
    await expect(page.locator('[style*="block"]')).toContainText('Incorrect');

    // Grab the title of the first product after login
    console.log(await page.locator(".card-body a").first().textContent());
    //console.log(await page.locator(".card-body a").nth(0).textContent());
})

test('Get all Title After Login', async ({ browser }) => {

    // Open browser and goto login page
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    // Fill the login form
    await page.locator('#username').fill('rahulshettyacademy');
    await page.locator('[type="password"]').fill('Learning@830$3mK2');
    await page.locator('[type="submit"]').click();

    await page.locator(".card-body a").first().waitFor();
    const cardTitles = page.locator(".card-body a");

    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);


})

// Same as above
test('Page PlayWright Test', async ({ page }) => {

    await page.goto("https://www.google.com/");
    console.log(await page.title());
})

// Run only this test in this file

test('Only Test', async ({ page }) => {

    await page.goto("https://www.google.com/");

    // Page title assertion
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");

})