import {
    Given,
    Then
} from '@cucumber/cucumber';

import { CustomWorld } from '../support/world';

Given(
    'I launch the Flipkart application',
    async function (this: CustomWorld) {
        await this.homePage.launchApplication();
    }
);

Then(
    'the Flipkart home page should be displayed',
    async function (this: CustomWorld) {
        await this.homePage.verifyHomePageDisplayed();
    }
);

Then(
    'the browser URL should contain {string}',
    async function (
        this: CustomWorld,
        expectedText: string
    ) {
        await this.homePage.expectUrlContains(expectedText);
    }
);