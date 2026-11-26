import { After, Before, Status, setDefaultTimeout } from "@cucumber/cucumber";
import { chromium, firefox, webkit } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { SearchResultsPage } from "../pages/SearchResultsPage";
import { env } from "../config/env";
import { CustomWorld } from "./world";
import { fail } from "node:assert";

setDefaultTimeout(60 * 1000);

Before(async function (this: CustomWorld) {
    switch (env.browser.toLowerCase()) {
        case 'firefox':
            this.browser = await firefox.launch({
                headless: env.headless,
                slowMo: env.slowMo
            });
            break;
        case 'webkit':
            this.browser = await webkit.launch({
                headless: env.headless,
                slowMo: env.slowMo
            });
            break;
        default:
            this.browser = await chromium.launch({
                headless: env.headless,
                slowMo: env.slowMo
            });

    }

    this.context = await this.browser.newContext({
        viewport: {
            width: 1440,
            height: 900
        }
    });

    this.page = await this.context.newPage();
    this.page.setDefaultTimeout(env.actionTimeout);
    this.page.setDefaultNavigationTimeout(
        env.navigationTimeout
    );

    this.homePage = new HomePage(this.page);
    this.searchResultsPage = new SearchResultsPage(this.page);

});

After(async function (this: CustomWorld, scenario) {
    if (scenario.result?.status === Status.FAILED) {
        const screenshot = await this.page.screenshot({
            fullPage: true
        });

        await this.attach(screenshot, 'image/png');
    }

    await this.context?.close();
    await this.browser?.close();
});