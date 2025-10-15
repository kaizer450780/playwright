import { Page, Locator, expect } from '@playwright/test';

const EMAIL = process.env.NEWSLETTER_EMAIL ?? '';

export class NewsletterPage {

  constructor(private page: Page) {}

  
  private get embedFrame() {
    return this.page
      .frameLocator('iframe[data-test-id="beehiv-embed"], iframe[src*="embeds.beehiiv.com"]');
  }

  private get emailInput(): Locator {
    return this.embedFrame.locator('input[type="email"], input[name="email"]').first();
  }

  async subscribe(email: string = EMAIL) {
    const iframeRoot = this.page.locator('iframe[data-test-id="beehiv-embed"], iframe[src*="embeds.beehiiv.com"]').first();
    await expect(iframeRoot).toBeVisible({ timeout: 10_000 });
    const input = this.emailInput;
    await expect(input).toBeVisible({ timeout: 10_000 });
    await input.fill(email);

}

}

