import { Page, Locator} from "@playwright/test";
export class DashboardPage {

    products: Locator;
    productsText: Locator;
    cart: Locator;

    constructor(page: Page) {

        this.products = page.locator('.card-body');
        this.productsText = page.locator('.card-body b');
        this.cart = page.locator('[routerlink="/dashboard/cart"]');
    }

    async searchProductAddCart(productName : string) {


        const titles: any = await this.productsText.allTextContents();
        console.log(titles);
        const count: number = await this.products.count();
        for (let i = 0; i < count; i++) {
            if (await this.products.nth(i).locator('b').textContent() === productName) {
                // add product to cart
                await this.products.nth(i).locator('text= Add To Cart').click();
                break;
            }
        }
    }

    async goToCart() {
        await this.cart.click();
    }
}