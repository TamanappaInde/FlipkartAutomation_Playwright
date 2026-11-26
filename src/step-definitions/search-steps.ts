import { When, Then } from "@cucumber/cucumber";
import { CustomWorld } from "../support/world";

When(
    'I click on the search box',
    async function (this: CustomWorld) {
        await this.homePage.clickonSearchBox();
    }
);

When(
    'I enter {string} in the search box',
    async function (this: CustomWorld, searchText: string) {
        await this.homePage.enterSearchText(searchText);
    }
);

When(
    'I submit the search',
    async function (this: CustomWorld) {
        await this.homePage.submitSearch();
    }
);

Then(
    'the search results should be displayed',
    async function (this: CustomWorld) {
        await this.homePage.verifySearchResults();
    }
);

