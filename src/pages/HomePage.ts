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

    async clickonSearchBox(): Promise<void> {
        await this.searchBox.click();
    }

    async enterSearchText(searchText: string): Promise<void> {
        await this.searchBox.fill(searchText);
    }
    async submitSearch(): Promise<void> {
        await this.searchBox.press('Enter');
    }

    async verifySearchResults(): Promise<void> {
        await expect(this.page).toHaveURL(/search/i);
    }
}

