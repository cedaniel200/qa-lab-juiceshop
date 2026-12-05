import { World as CucumberWorld } from "@cucumber/cucumber";
import { BrowserContext, Page } from "playwright";
import { AxeResults } from "axe-core"

export interface ScreenplayWorld extends CucumberWorld {
  context: BrowserContext;
  page: Page;
  auditoria?: AxeResults
}