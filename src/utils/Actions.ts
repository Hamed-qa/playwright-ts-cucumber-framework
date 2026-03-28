import { Page } from '@playwright/test';

export class Actions {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async click(locator: string): Promise<void> {
    await this.page.click(locator);
  }

  async doubleClick(locator: string): Promise<void> {
    await this.page.dblclick(locator);
  }

  async rightClick(locator: string): Promise<void> {
    await this.page.click(locator, { button: 'right' });
  }

  async fill(locator: string, text: string): Promise<void> {
    await this.page.fill(locator, text);
  }

  async type(locator: string, text: string, delay: number = 100): Promise<void> {
    await this.page.type(locator, text, { delay });
  }

  async clear(locator: string): Promise<void> {
    await this.page.fill(locator, '');
  }

  async selectOption(locator: string, value: string): Promise<void> {
    await this.page.selectOption(locator, value);
  }

  async check(locator: string): Promise<void> {
    await this.page.check(locator);
  }

  async uncheck(locator: string): Promise<void> {
    await this.page.uncheck(locator);
  }

  async hover(locator: string): Promise<void> {
    await this.page.hover(locator);
  }

  async scrollToElement(locator: string): Promise<void> {
    await this.page.locator(locator).scrollIntoViewIfNeeded();
  }

  async scrollToTop(): Promise<void> {
    await this.page.evaluate(() => window.scrollTo(0, 0));
  }

  async scrollToBottom(): Promise<void> {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }

  async scrollBy(x: number, y: number): Promise<void> {
    await this.page.evaluate(({ x, y }) => window.scrollBy(x, y), { x, y });
  }

  async press(locator: string, key: string): Promise<void> {
    await this.page.press(locator, key);
  }

  async focus(locator: string): Promise<void> {
    await this.page.focus(locator);
  }

  async blur(locator: string): Promise<void> {
    await this.page.evaluate((selector) => {
      (document.querySelector(selector) as HTMLElement)?.blur();
    }, locator);
  }

  async dragAndDrop(sourceLocator: string, targetLocator: string): Promise<void> {
    await this.page.dragAndDrop(sourceLocator, targetLocator);
  }

  async uploadFile(locator: string, filePath: string): Promise<void> {
    await this.page.setInputFiles(locator, filePath);
  }

  async getText(locator: string): Promise<string | null> {
    return await this.page.textContent(locator);
  }

  async getAttribute(locator: string, attribute: string): Promise<string | null> {
    return await this.page.getAttribute(locator, attribute);
  }

  async getValue(locator: string): Promise<string> {
    return await this.page.inputValue(locator);
  }

  async waitForElement(locator: string, timeout: number = 30000): Promise<void> {
    await this.page.waitForSelector(locator, { timeout });
  }

  async waitForElementHidden(locator: string, timeout: number = 30000): Promise<void> {
    await this.page.waitForSelector(locator, { state: 'hidden', timeout });
  }

  async waitForNavigation(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }
}
