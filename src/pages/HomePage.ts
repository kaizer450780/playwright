import { Page, Locator, expect } from '@playwright/test';

const BASE_URL = process.env.BASE_URL ?? '';

export class HomePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async open(url: string = BASE_URL) {
    if (!url) {
      throw new Error('HomePage.open requires a URL. Define BASE_URL in env or pass a value explicitly.');
    }
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
    await this.dismissCookiesIfAny();
  }

   private async dismissCookiesIfAny() {
    const candidates = [
      '#onetrust-accept-btn-handler',
      'button:has-text("Aceptar")',
      'button:has-text("ACEPTAR")',
      'button:has-text("Accept")'
    ];
    for (const sel of candidates) {
      const btn = this.page.locator(sel).first();
      if (await btn.isVisible().catch(() => false)) {
        await btn.click().catch(() => {});
        break;
      }
    }
  }

    async search(query: string) {
        const searchToggle = this.page.locator('#search-toggle').first();
        await expect(searchToggle).toBeVisible();
        await searchToggle.scrollIntoViewIfNeeded();

        const searchSelectors = [
            'input#search-form-2',
            '#search-form input[type="search"]',
            '#search-menu input[type="search"]',
            'form[role="search"] input[name="s"]',
            'input[type="search"][name="s"]'
        ];

        const resolveVisibleInput = async () => {
            for (const selector of searchSelectors) {
                const candidate = this.page.locator(selector).first();
                try {
                    await candidate.waitFor({ state: 'visible', timeout: 1500 });
                    return candidate;
                } catch {
                    continue;
                }
            }
            return null;
        };

        let searchInput = await resolveVisibleInput();

        if (!searchInput) {
            await searchToggle.click();
            await this.page.waitForTimeout(400);
            searchInput = await resolveVisibleInput();
        }

        if (!searchInput) {
            const searchUrl = new URL(`/?s=${encodeURIComponent(query)}`, this.page.url());
            await this.page.goto(searchUrl.toString(), { waitUntil: 'domcontentloaded' });
            return;
        }

        await searchInput.click({ force: true });
        await searchInput.fill(query);
        await searchInput.press('Enter');
    }


}
