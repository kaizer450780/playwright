import { test, expect } from '@playwright/test';
import { HomePage } from '../src/pages/HomePage';
import { ArticlesPage } from '../src/pages/ArticlesPage';
import { ReedArticlePage } from '../src/pages/ReedArticlePage';
import { NewsletterPage } from '../src/pages/NewsletterPage';

const EMAIL = process.env.NEWSLETTER_EMAIL
const URL = process.env.BASE_URL

test.describe('Hipertextual flow', () => {
  test('Search Steve Jobs using the search button', async ({ page }) => {
    const home = new HomePage(page);
    const result = new ArticlesPage(page);
    const reedResult = new ReedArticlePage(page);
    const newsletter = new NewsletterPage(page)

    await test.step('Open Home', async () => {
      await home.open(URL);
      await home.search("Steve Jobs");
      await result.openFirstReedJobsArticle();
      await reedResult.getTitleText();
      await reedResult.printTitle();
      await reedResult.validateUrl();
      await reedResult.openNewsletter();
      await newsletter.subscribe(EMAIL);
      await page.pause()
    });

  });
});