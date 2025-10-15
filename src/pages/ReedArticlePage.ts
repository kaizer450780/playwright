import { Locator, Page, expect } from '@playwright/test';

const BASE_URL = process.env.BASE_URL ?? 'https://hipertextual.com';

export class ReedArticlePage {

    constructor(private page: Page) {}

    async getTitleText(): Promise<string> {
        const h1 = this.page.locator('h1').first();
        await expect(h1).toBeVisible();
        const text = (await h1.textContent()) ?? '';
        return text.trim();
    }

    async printTitle(): Promise<void> {
        const title = await this.getTitleText();
        console.log('🧾 Article title:', title);
    }


    async validateUrl(parts: string[] = ['reed', 'jobs']): Promise<void> {
        const url = this.page.url().toLowerCase();
        for (const p of parts) {
        expect(url).toContain(p.toLowerCase());
        }
        console.log('🔗 URL validated:', this.page.url());
    }

    async openNewsletter(): Promise<void> {
        const selectors = [
            'nav#site-navigation a[href*="/newsletter"]',
            '#site-navigation a[href*="/newsletter"]',
            'header a[href*="/newsletter"]',
            'footer a[href*="/newsletter"]',
            'a[href="https://hipertextual.com/newsletter/"]'
        ];

        const findVisibleLink = async (): Promise<Locator | null> => {
            for (const selector of selectors) {
                const candidate = this.page.locator(selector, { hasText: 'Newsletter' }).first();
                if (await candidate.isVisible().catch(() => false)) {
                    return candidate;
                }
            }
            return null;
        };

        let newsletterLink = await findVisibleLink();

        if (!newsletterLink) {
            const menuToggle = this.page.locator('button[aria-controls="site-navigation"], button[aria-controls="menu-header-1"]').first();
            if (await menuToggle.isVisible().catch(() => false)) {
                await menuToggle.click().catch(() => {});
                await this.page.waitForTimeout(300);
                newsletterLink = await findVisibleLink();
            }
        }

        if (!newsletterLink) {
            const base = BASE_URL || this.page.url();
            const fallbackUrl = new URL('/newsletter/', base);
            await this.page.goto(fallbackUrl.toString(), { waitUntil: 'domcontentloaded' });
            return;
        }

        await newsletterLink.scrollIntoViewIfNeeded();
        await newsletterLink.click();
    }

}
