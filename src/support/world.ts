import {
  IWorldOptions,
  setWorldConstructor,
  World
} from '@cucumber/cucumber'

import {
  Browser,
  BrowserContext,
  Page
} from '@playwright/test'

import { HomePage } from '../pages/HomePage'
import { SearchResultsPage } from '../pages/SearchResultsPage';


export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  homePage!: HomePage;
  searchResultsPage!: SearchResultsPage;

  constructor(options: IWorldOptions) {
    super(options);
  }
}
setWorldConstructor(CustomWorld)
