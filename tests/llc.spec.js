import { test, expect } from '@playwright/test';

test.only('Playwright Special Locators', async ({ page }) => {

    await page.goto('https://rahulshettyacademy.com/angularpractice/');

    // checkbox selection
    await page.getByLabel('Check me out if you Love IceCreams!').check();
    await page.getByLabel('Employed').check();
    await page.getByLabel('Gender').selectOption('Male');
    await page.getByPlaceholder('Password').fill('123456789');
    await page.getByRole("button", {name: 'Submit'}).click();
    await page.getByText("Success! the Form has been submitted successfully.").isVisible();
    await page.getByRole("link", {name: 'Shop'}).click();

    // get all cards, select one with 'Nokia Edge', get its button and then click.
    await page.locator('app-card').filter({hasText: 'Nokia Edge'}).getByRole('button').click();

    await page.pause();
}) 