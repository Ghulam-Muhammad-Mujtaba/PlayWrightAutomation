import { Page, Locator } from '@playwright/test';
export class Checkout {

    checkout: Locator;
    ccv: Locator;
    cardHolderName: Locator;
    expirtMonth: Locator;
    expirtDate: Locator;
    country: Locator;
    countryDropdown: Locator;
    placeOrderBtn: Locator;

    constructor(page: Page) {
        this.checkout = page.locator('text=Checkout');
        this.ccv = page.locator("//div[@class='payment__cc']//div[2]//input[1]");
        this.cardHolderName = page.locator("//div[@class='payment__cc']//div[3]//input[1]");
        this.expirtMonth = page.locator('div.field.small').locator('select').nth(0);
        this.expirtDate = page.locator('div.field.small').locator('select').nth(1);
        this.country = page.locator('[placeholder*="Country"]');
        this.countryDropdown = page.locator('.ta-results');
        //this.optionCounts = page.Checkoutlocator('.ta-results');

        this.placeOrderBtn = page.locator('a:has-text("PLACE ORDER")');
    }

    async goToCheckout() {
        await this.checkout.click();
    }

    async placeOrder() {

        await this.ccv.fill('123');
        await this.cardHolderName.fill('Sam Curran');
        await this.expirtMonth.selectOption('05');
        await this.expirtDate.selectOption('15');
        await this.country.pressSequentially('ind', { delay: 150 });
        await this.countryDropdown.waitFor();
        const optionCounts = await this.countryDropdown.locator('button').count(); // count total suggested countries

        for (let i = 0; i < optionCounts; i++) {

            const text: any = await this.countryDropdown.locator("button").nth(i).textContent();
            if (text === " India") {
                // click on option with India
                await this.countryDropdown.locator("button").nth(i).click();
                break;
            }
        }

        await this.placeOrderBtn.click();

    }
}