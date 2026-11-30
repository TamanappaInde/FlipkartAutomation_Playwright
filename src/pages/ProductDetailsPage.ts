import { Locator, Page, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ProductDetailsPage extends BasePage{
    private readonly productName: Locator;
    private readonly productPrice: Locator;
    private readonly productConfiguration: Locator;

    constructor(page: Page) {
        super(page);
        
    }
}