import { Before, After, setDefaultTimeout, Status } from '@cucumber/cucumber';
import { chromium, firefox, webkit, Browser, BrowserContext, Page } from '@playwright/test';
import config from '../config/config';
import * as fs from 'fs';
import * as path from 'path';

setDefaultTimeout(120000);

Before({ timeout: 120000 }, async function () {
  const browserType = config.browser;
  
  let browser: Browser;
  if (browserType === 'firefox') {
    browser = await firefox.launch({ 
      headless: config.headless,
      slowMo: config.slowMo
    });
  } else if (browserType === 'webkit') {
    browser = await webkit.launch({ 
      headless: config.headless,
      slowMo: config.slowMo
    });
  } else {
    browser = await chromium.launch({ 
      headless: config.headless,
      slowMo: config.slowMo
    });
  }
  
  this.browser = browser;
  this.context = await this.browser.newContext({ 
    viewport: config.viewport 
  });
  this.page = await this.context.newPage();
  await this.page.goto(config.baseUrl, { waitUntil: 'domcontentloaded', timeout: 60000 });
});

After({ timeout: 120000 }, async function (scenario) {
  try {
    // Take screenshot only for failed tests
    if (this.page && scenario.result?.status === Status.FAILED) {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const screenshotName = `${scenario.pickle.name.replace(/\s+/g, '_')}_${timestamp}.png`;
      const screenshotPath = path.join(config.screenshotPath, screenshotName);
      
      if (!fs.existsSync(config.screenshotPath)) {
        fs.mkdirSync(config.screenshotPath, { recursive: true });
      }
      
      // Take screenshot and store it
      this.screenshot = await this.page.screenshot({ fullPage: true });
      fs.writeFileSync(screenshotPath, this.screenshot);
    }
    
    if (this.page) await this.page.close();
    if (this.context) await this.context.close();
    if (this.browser) await this.browser.close();
  } catch (error: any) {
    console.log('Error in After hook:', error.message);
    // Force close browser even if error occurs
    try {
      if (this.page) await this.page.close();
      if (this.context) await this.context.close();
      if (this.browser) await this.browser.close();
    } catch (e: any) {
      console.log('Force close error:', e.message);
    }
  }
});
