import { test, expect } from '@playwright/test';

test('Select Calendar', async ({ page }) => {
    
    const monthNumber = "06";
    const date = "10";
    const year = "2015";
    const expectedDate = `${year}-${monthNumber}-${date}`;
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/offers');

    // Open calender picker by clicking
    await page.locator('.react-date-picker__calendar-button').click();
    // Go to months
    await page.locator('.react-calendar__navigation__label').click();
    // Go to years
    await page.locator('.react-calendar__navigation__label').click();
    // Go to previous years
    await page.locator('.react-calendar__navigation__prev-button').click();
    // Select year
    await page.getByText(year).click();
    // Select Month
    await page.locator('.react-calendar__year-view__months__month').nth(Number(monthNumber) - 1).click(); // Since nth is array (June = 5)
    // Select Date
    await page.locator(`//button[${date}]`).click();

    // Assertion to check selected date

    // inputValue() - get the value="2015-06-10" from input
    expect(await page.locator('[name="date"]').inputValue() == expectedDate);

})