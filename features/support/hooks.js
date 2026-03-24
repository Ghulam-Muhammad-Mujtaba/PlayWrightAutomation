// Hooks are used for setup and teardown the environment before and after each scenario
import { After, Before, AfterStep, BeforeStep, Status } from '@cucumber/cucumber';
import { chromium } from '@playwright/test';
import { POManager } from '../../pageobjects/POManager.js'; // To store collection of 

// Runs before each scenario
// { tags: "@Regression" } run before Regression scenario only
Before(async function () {
    // Launch browser, Create context, Open page, Login setup

    const browser = await chromium.launch({ headless: false }); // To launch the browser
    const context = await browser.newContext();
    this.page = await context.newPage();
    // Using World Object to store the page and poManager, so that it can be used in other steps as well
    this.poManager = new POManager(this.page); // Scope is within this scenario
});

// Runs after each scenario
// Close browser, Clear cookies
// After(async function () {

//     console.log("Closing the browser");
// });

// Runs once before all scenarios in the entire test run
// Start browser once, Load test data, Setup global configuration
// BeforeAll(async function () {

// });

// Runs once after all scenarios finish
// Close global browser, Generate reports, Clean test environment
// AfterAll(async function () {

// });

// Runs before every step inside a scenario 
//Logging, Screenshot before step, Step tracking
// BeforeStep(async function () {

// });

// Runs after every step inside a scenario
// Take screenshot after step, Capture logs, Debugging
AfterStep(async function ({ result }) {

    if (result.status === Status.FAILED) {
        await this.page.takeScreenshot({ path: `screenshot-${Date.now()}.png` });
    }
});