import { test, expect } from '@playwright/test';

// Global variable to store and use browser storage
let webContext;

// Run before all the test cases in this file
test.beforeAll(async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('#userEmail').fill('abc@123example.com');
    await page.locator('#userPassword').fill('IamKing@123');
    await page.locator('[value="Login"]').click();
    // Wait all the network/API's calls before fetching data
    await page.waitForLoadState('networkidle');
    // Store all the browser data from logs (token, cookies, etc.) in json file
    await context.storageState({ path: 'state.json' });

    // Inject json data in new browser instance
    webContext = await browser.newContext({ storageState: 'state.json' });

})

test('Login Task', async () => {

    // Create a new page with injected storage state
    const page = await webContext.newPage();
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    const productName = 'ZARA COAT 3';
    const products = page.locator('.card-body'); // array of products section
    await page.locator('.card-body b').last().waitFor(); // wait for all the cards to load
    const count = await products.count();

    for (let i = 0; i < count; i++) {
        if (await products.nth(i).locator('b').textContent() === productName) {
            // add product to cart
            await products.nth(i).locator('text= Add To Cart').click();
            break;
        }
    }

    // 3. From dashboard click on card button and go to card page
    await page.locator('[routerlink="/dashboard/cart"]').click();

    // 4. Check if the product is in the cart

    await expect(page.locator("h3:has-text('ZARA COAT 3')")).toBeVisible(); // Assertion to fail the test if it is not present

    // 5. Checkout
    await page.locator('text=Checkout').click();

    await page.locator("//div[@class='payment__cc']//div[2]//input[1]").fill('123'); // CCV
    await page.locator("//div[@class='payment__cc']//div[3]//input[1]").fill('Sam Curran'); // Card Holder Name

    await page.locator('div.field.small').locator('select').nth(0).selectOption('05'); // expiray month
    await page.locator('div.field.small').locator('select').nth(1).selectOption('15'); // expiray date

    // Suggestion based select
    await page.locator('[placeholder*="Country"]').pressSequentially('ind', { delay: 150 }); //to display suggestion dropdown type sequetially, delay for api request after each digit is pressed
    const dropdown = page.locator('.ta-results');
    await dropdown.waitFor();
    const optionCounts = await dropdown.locator('button').count(); // count total suggested countries
    for (let i = 0; i < optionCounts; i++) {

        const text = await dropdown.locator("button").nth(i).textContent();
        if (text === " India") {
            // click on option with India
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }
    // assertion to validate email in checkout
    expect(page.locator('.user_name [type="text"]').first()).toHaveText('abc@123example.com');

    await page.locator('a:has-text("PLACE ORDER")').click(); // Click to place an order

    // 6. Verify order placement
    expect(page.locator('h1:has-text(" Thankyou for the order. ")')).toBeTruthy();
    //expect(page.locator('.hero-primary')).toHaveText(' Thankyou for the order. ');

    // print order id
    const orderId = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
    console.log(orderId);

    // 7. Go to order and view your order
    // go to orders link
    await page.locator('button[routerlink*="myorders"]').click();
    await page.locator('tbody').waitFor(); // wait for table to be load
    // grab all rows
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

})