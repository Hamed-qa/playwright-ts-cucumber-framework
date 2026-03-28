import { Page } from '@playwright/test';
import { Actions } from '../utils/Actions';
import { Assertions } from '../utils/Assertions';

export class HomePage {
  private page: Page;
  public actions: Actions;
  public assertions: Assertions;

  // Locators
  private searchBox = 'input[name="search"]';
  private searchButton = 'button.btn-default';
  private logo = '#logo';
  private myAccountDropdown = 'a[title="My Account"]';
  private registerLink = 'a[href*="register"]';
  private loginLink = 'a[href*="login"]';

  constructor(page: Page) {
    this.page = page;
    this.actions = new Actions(page);
    this.assertions = new Assertions(page);
  }

  async search(query: string): Promise<void> {
    await this.actions.fill(this.searchBox, query);
    await this.actions.click(this.searchButton);
  }

  async clickMyAccount(): Promise<void> {
    await this.actions.click(this.myAccountDropdown);
  }

  async clickRegister(): Promise<void> {
    await this.actions.click(this.registerLink);
  }

  async clickLogin(): Promise<void> {
    await this.actions.click(this.loginLink);
  }

  async verifyLogoVisible(): Promise<void> {
    await this.assertions.toBeVisible(this.logo);
  }

  async verifySearchBoxPresent(): Promise<void> {
    await this.assertions.toBePresent(this.searchBox);
  }
}
