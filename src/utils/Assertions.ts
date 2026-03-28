import { Page, expect } from '@playwright/test';

export class Assertions {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async toBeVisible(locator: string): Promise<void> {
    await expect(this.page.locator(locator)).toBeVisible();
  }

  async toBeHidden(locator: string): Promise<void> {
    await expect(this.page.locator(locator)).toBeHidden();
  }

  async toBeEnabled(locator: string): Promise<void> {
    await expect(this.page.locator(locator)).toBeEnabled();
  }

  async toBeDisabled(locator: string): Promise<void> {
    await expect(this.page.locator(locator)).toBeDisabled();
  }

  async toBeChecked(locator: string): Promise<void> {
    await expect(this.page.locator(locator)).toBeChecked();
  }

  async toBeUnchecked(locator: string): Promise<void> {
    await expect(this.page.locator(locator)).not.toBeChecked();
  }

  async toHaveText(locator: string, text: string): Promise<void> {
    await expect(this.page.locator(locator)).toHaveText(text);
  }

  async toContainText(locator: string, text: string): Promise<void> {
    await expect(this.page.locator(locator)).toContainText(text);
  }

  async toHaveValue(locator: string, value: string): Promise<void> {
    await expect(this.page.locator(locator)).toHaveValue(value);
  }

  async toHaveAttribute(locator: string, attribute: string, value: string): Promise<void> {
    await expect(this.page.locator(locator)).toHaveAttribute(attribute, value);
  }

  async toHaveClass(locator: string, className: string): Promise<void> {
    await expect(this.page.locator(locator)).toHaveClass(className);
  }

  async toHaveCount(locator: string, count: number): Promise<void> {
    await expect(this.page.locator(locator)).toHaveCount(count);
  }

  async toHaveURL(url: string): Promise<void> {
    await expect(this.page).toHaveURL(url);
  }

  async toHaveTitle(title: string): Promise<void> {
    await expect(this.page).toHaveTitle(title);
  }

  async toContainURL(urlPart: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(urlPart));
  }

  async toBePresent(locator: string): Promise<void> {
    const count = await this.page.locator(locator).count();
    expect(count).toBeGreaterThan(0);
  }

  async toBeAbsent(locator: string): Promise<void> {
    const count = await this.page.locator(locator).count();
    expect(count).toBe(0);
  }

  async toHaveCSS(locator: string, property: string, value: string): Promise<void> {
    await expect(this.page.locator(locator)).toHaveCSS(property, value);
  }

  async toBeFocused(locator: string): Promise<void> {
    await expect(this.page.locator(locator)).toBeFocused();
  }

  async toBeEmpty(locator: string): Promise<void> {
    await expect(this.page.locator(locator)).toBeEmpty();
  }

  async toBeEditable(locator: string): Promise<void> {
    await expect(this.page.locator(locator)).toBeEditable();
  }

  async isVisible(locator: string): Promise<boolean> {
    return await this.page.isVisible(locator);
  }

  async isHidden(locator: string): Promise<boolean> {
    return await this.page.isHidden(locator);
  }

  async isEnabled(locator: string): Promise<boolean> {
    return await this.page.isEnabled(locator);
  }

  async isDisabled(locator: string): Promise<boolean> {
    return await this.page.isDisabled(locator);
  }

  async isChecked(locator: string): Promise<boolean> {
    return await this.page.isChecked(locator);
  }
}
