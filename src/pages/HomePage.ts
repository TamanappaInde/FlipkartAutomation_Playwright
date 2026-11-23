import { Locator, Page, expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { env } from '../config/env';

export class HomePage extends BasePage {
    private readonly searchBox: Locator;

    constructor(page: Page) {
        super(page);

        this.searchBox = page.getByRole('textbox', { name: /search/i }).
            or(page.locator('input[name="q"]')).first();
    }

    async launchApplication(): Promise<void> {
        await this.page.goto(env.baseUrl, {
            waitUntil: 'domcontentloaded'
        })
    }

    async verifyHomePageDisplayed(): Promise<void> {
        await expect(this.page).toHaveURL(/flipkart\.com/i);
        await expect(this.searchBox).toBeVisible();
    }
}

