import { test, expect } from '@playwright/test';

//test.describe.configure({mode: 'parallel'}); // To run tests in parallel, we can also use 'serial' to run tests one by one

test('Login Task', async ({ page }) => {

    // 1. Go to link and login
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

    await page.locator('#userEmail').fill('abc@123example.com');
    await page.locator('#userPassword').fill('IamKing@123');
    await page.locator('[value="Login"]').click();

    // Wait all the network/API's calls before fetching data
    //await page.waitForLoadState('networkidle'); // Wait till network comes to idle state (all the API's calls are successfully made)
    await page.locator('.card-body b').last().waitFor(); // wait for all the cards to load

    //const titles = await page.locator(".card-body b").allTextContents();
    //console.log(titles);

    // 2. Iterate all the products and 'add to card' one product
    // Get all the product titles and find the required one
    const productName = 'ZARA COAT 3';
    const products = page.locator('.card-body'); // array of products section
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

    await page.pause();

})

test('End To End Testing', async ({ page }) => {

    // 1. Go to link and login
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

    await page.getByPlaceholder('email@example.com').fill('abc@123example.com');
    await page.getByPlaceholder('enter your passsword').fill('IamKing@123');
    await page.getByRole('button').click();

    // Wait all the network/API's calls before fetching data
    //await page.waitForLoadState('networkidle'); // Wait till network comes to idle state (all the API's calls are successfully made)
    await page.locator('.card-body b').last().waitFor(); // wait for all the cards to load

    // 2. Iterate all the products and 'add to card' one product
    await page.locator('.card').filter({hasText: 'ZARA COAT 3'}).getByRole('button', {name: ' Add To Cart'}).click();

    // 3. From dashboard click on card button and go to card page
    await page.getByRole('listitem').getByRole('button', {name: 'Cart'}).click();

    // 4. Check if the product is in the cart

    await expect(page.getByText('ZARA COAT 3')).toBeVisible(); // Assertion to fail the test if it is not present

    // 5. Checkout
    //await page.locator('text=Checkout').click();
    await page.getByRole('button', { name: 'Checkout' }).click();

    await page.locator("//div[@class='payment__cc']//div[2]//input[1]").fill('123'); // CCV
    await page.locator("//div[@class='payment__cc']//div[3]//input[1]").fill('Sam Curran'); // Card Holder Name

    await page.locator('div.field.small').locator('select').nth(0).selectOption('05'); // expiray month
    await page.locator('div.field.small').locator('select').nth(1).selectOption('15'); // expiray date

    // Suggestion based select
    await page.getByPlaceholder('Select Country').pressSequentially('ind', { delay: 150 }); //to display suggestion dropdown type sequetially, delay for api request after each digit is pressed
    
    await page.getByRole('button', {name: 'India'}).nth(1).click();

    await page.getByText('Place Order').click(); // Click to place an order


    // 6. Verify order placement
    await expect(page.getByText('Thankyou for the order.')).toBeVisible();
    //expect(page.locator('.hero-primary')).toHaveText(' Thankyou for the order. ');

    // print order id
    const orderId = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
    console.log(orderId);

    // 7. Go to order and view your order
    // go to orders link
    await page.getByRole('button', { name: 'ORDERS' }).click();
    await page.locator('tbody').waitFor(); // wait for table to be load

    const newOrderId = orderId.substring(3,27)//| 69a22ba4415d779f9b4a9de9 |
    
    
    console.log(orderId); // | 69a22ba4415d779f9b4a9de9 |
    console.log(newOrderId);//69a22ba4415d779f9b4a9de9

    // Select tr with order id and click view button
    await page.locator('tr').filter({hasText : newOrderId}).getByRole('button', {name : "View"}).click();

    //await page.pause();

})

test('UI Selection', async ({ page }) => {

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    await page.locator('#username').fill('rahulshettyacademy');
    await page.locator('[type="password"]').fill('Learning@830$3mK2');
    //await page.locator('[type="submit"]').click();
    await page.locator('select.form-control').selectOption('consult');
    await page.locator('input[type="radio"][value="user"]').check();

    // Assertion to return true if button is checked, fail the test if not checked
    await expect(page.locator('input[type="radio"][value="user"]')).toBeChecked();

    await page.locator('#okayBtn').click();
    await page.locator('[type="checkbox"]').check();

    // Assertion to check blinking link
    const documentLink = page.locator("[href*='documents-request']");
    await expect(documentLink).toHaveAttribute("class", "blinkingText"); // return true if class exists, else return false & fail the test

    await page.pause();

})

test('Child Window Handling', async ({ browser }) => {

    // Original context - browser
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const documentLink = page.locator("[href*='documents-request']");

    // wait till all the promises are fulfilled and return object of newPage, we need to perform these two steps in parallel
    const [newPage] = await Promise.all(
        [
            context.waitForEvent('page'), // returns new page object, js 'Promise' for sync action fulfilled, pending, rejected
            documentLink.click()
        ]
    )

    const text = await newPage.locator('.red').textContent();
    //console.log(text);
    // get the email from newpage (child) and put it in the page (parent) email field
    // text = Please email us at mentor@rahulshettyacademy.com with below template to receive response

    const arrayText = text.split('@'); // split text into two arrays 1. left to @, 2. right to @

    const domain = arrayText[1].split(" ")[0]; // rahulshettyacademy.com
    //console.log(domain);

    //const userName = page.locator('#username');
    await page.locator('#username').fill(domain);

    console.log(await page.locator('#username').inputValue()); // get the dynamic text from input field i.e. text that does not belongs to DOM.

})

test('Signup Task', async ({ page }) => {

    // Signup Form
    await page.goto('https://rahulshettyacademy.com/client/#/auth/register');

    // CSS Selector
    await page.locator('#firstName').fill('Sami');
    await page.locator('#lastName').fill('Ahmed');
    await page.locator('#userEmail').fill('abc123@example.com'); // use date time for dynamic emails
    await page.locator('#userMobile').fill('1234567891');
    await page.locator('select').selectOption('Student');
    await page.locator('input[type="radio"][value="Male"]').check();
    await page.locator('#userPassword').fill('IamKing@123');
    await page.locator('#confirmPassword').fill('IamKing@123');
    await page.locator('[type="checkbox"]').check();

    await page.locator('#login').click();

    // Assertion
    await expect(page.locator('.invalid-feedback')).not.toBeVisible();

})