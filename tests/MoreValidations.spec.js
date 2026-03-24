import { test, expect } from '@playwright/test';

test('Popup Validation', async ({ page }) => {

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    // await page.goto('https://www.google.com/');
    // await page.goBack();
    // await page.goForward();

    // Assertion to check if it is visible
    await expect(page.getByPlaceholder('Hide/Show Example')).toBeVisible();
    // Click to hide textbox
    await page.locator('#hide-textbox').click();
    // Assertion to check if it is hidden
    await expect(page.getByPlaceholder('Hide/Show Example')).toBeHidden();

    // Diaglog (Popup) - Can't deal with traditional method as popup is js event not html
    // Open dialog
    await page.locator('#confirmbtn').click();
    // if dialog (popup) occur
    page.on('dialog', dialog => dialog.accept()); // ok/accept
    //page.on('dialog', dialog => dialog.dismiss()); // cancel/reject

    // Hover
    await page.locator('#mousehover').hover();

    // Select IFrame or sub frame
    const framepage = page.frameLocator('#courses-iframe');
    await framepage.locator('li a[href*="lifetime-access"]:visible').click(); // select only visible link when one is hidden
    const textcheck = await framepage.locator('.text h2').textContent();
    console.log(textcheck.split(" ")[1]); // split string from " " and get the [2-1] 1 string

    //await page.pause();

});

test('Screenshot & Visual comparison', async ({ page }) => {

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    // Assertion to check if it is visible
    await expect(page.getByPlaceholder('Hide/Show Example')).toBeVisible();

    // Take screenshot of this locator only
    await page.locator('#displayed-text').screenshot({ path: 'screenshot_locator.png' });

    // Click to hide textbox
    await page.locator('#hide-textbox').click();

    // Take screenshot of whole page and save it to this path
    await page.screenshot({ path: 'screenshot.png' });


    // Assertion to check if it is hidden
    await expect(page.getByPlaceholder('Hide/Show Example')).toBeHidden();

});

// Perform visual testing by comparing two screenshots pixel by pixel
test.only('Visual testing Comparison', async ({ page }) => {

    // On first run this test will fail as there is no landing.png, So it will create one
    // On the second run it will compare this two screenshots
    await page.goto('https://www.facebook.com/');
    expect(await page.screenshot().toMatchSnapshot('facebook_login.png'));

})