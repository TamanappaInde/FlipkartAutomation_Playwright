import { When, Then } from "@cucumber/cucumber";
import { CustomWorld } from "../support/world";

Then(
    'mobile products should be displayed',
    async function (this: CustomWorld) {
        await this.searchResultsPage.verifyProductDisplayed();
    }
);

When(
    'I select the first product',
    async function (this: CustomWorld) {
        await this.searchResultsPage.selectFirstProduct();
    }
);

