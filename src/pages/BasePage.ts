import { Page, expect } from '@playwright/test'

export class BasePage {
    protected readonly page: Page

    constructor(page: Page) {
        this.page = page
    }
    async waitForPageLoad(): Promise<void> {
        await this.page.waitForLoadState('domcontentloaded')
    }
    async getPageTitle(): Promise<string> {
        return await this.page.title()
    }
    async expectUrlContains(expectedText: string): Promise<void> {
        await expect(this.page).toHaveURL(
            new RegExp(expectedText, 'i')
        );
    }

}

