import { Locator, Page, expect } from '@playwright/test';

export class ArticlesPage {

  constructor(private page: Page) {}

    private get reedJobsLink(): Locator {
        return this.page.locator('//a[contains(text(), \'Reed Jobs, hijo de Steve Jobs, lanza un fondo millonario para financiar nuevos tratamientos contra el cáncer\')]');
    }

  async openFirstReedJobsArticle() {
    const link = this.reedJobsLink;
    await expect(link).toBeVisible();
    await link.scrollIntoViewIfNeeded();
    await link.click();
  }

}