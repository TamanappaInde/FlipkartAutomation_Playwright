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
    }

    async selectFirstProduct(): Promise<void> {
        await this.productsResults.first().click();
    }
}