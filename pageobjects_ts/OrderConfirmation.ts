import { expect, Page, Locator } from '@playwright/test';

export class OrderConfirmation {

    verifyOrderPlacement: Locator;
    orderId: Locator;
    myOrders: Locator;
    body: Locator;
    orderRows: Locator;
    orderIdDetails: Locator;

    constructor(page: Page) {

        this.verifyOrderPlacement = page.locator('h1:has-text(" Thankyou for the order. ")');
        this.orderId = page.locator('.em-spacer-1 .ng-star-inserted');
        this.myOrders = page.locator('button[routerlink*="myorders"]');
        this.body = page.locator('tbody');
        this.orderRows = page.locator('tbody tr');
        this.orderIdDetails = page.locator('.-main');
    }

    async validateOrder() {
        await expect(this.verifyOrderPlacement).toBeVisible();
        const actualOrderId: any = await this.orderId.textContent();
        console.log("Created Order ID:", actualOrderId);
        await this.myOrders.click();
        await this.orderRows.first().waitFor();

        const rowCount = await this.orderRows.count();

        for (let i = 0; i < rowCount; i++) {
            const rowOrderId: any = await this.orderRows.nth(i).locator('th').textContent(); //get orderid of i'th row
            if (actualOrderId.includes(rowOrderId.trim())) {
                // click on view button
                await this.orderRows.nth(i).locator('text=View').click();
                break;
            }
        }

        // assertion to check if the orderid are same in orders page and view order page
        const detailsId: any = await this.orderIdDetails.textContent();
        expect(actualOrderId.includes(detailsId.trim())).toBeTruthy();

    }
}