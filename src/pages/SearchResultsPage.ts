import { Locator, Page, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class SearchResultsPage extends BasePage {

    private readonly productsResults: Locator;

    constructor(page: Page) {
        super(page);
        this.productsResults = page.locator(
            '//*[@id="container"]/div/div[3]/div/div[2]/div[1]/div/div/span'
        );
    }

    async verifyProductDisplayed(): Promise<void> {
        await expect(this.productsResults.first()).toBeVisible();
        const productCount = await this.productsResults.count();
        expect(productCount).toBeGreaterThan(0);
        console.log('Total Product links found: ${productCount}');
    }

    async selectFirstProduct(): Promise<Page> {
        const firstProduct = this.productsResults.first();
        await firstProduct.scrollIntoViewIfNeeded();
        const newPagePromise = this.page.context().waitForEvent('page', {
            timeout: 5000
        }).catch(() => null);
        await firstProduct.click();

        const newPage = await newPagePromise;
        if (newPage) {
            await newPage.waitForLoadState(
                'domcontentloaded'
            );
            return newPage;
        }
        await this.page.waitForLoadState(
            'domcontentloaded'
        );
        return this.page;
    }
}