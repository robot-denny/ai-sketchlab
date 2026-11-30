import { test } from '@umbraco/playwright-testhelpers';
import { expect, prepareForScreenshot, screenshotOptions, stabilizeArticleContent } from '../_helpers';

// Page-template screenshot (Step 6, _plans/arch-safety-net.md).
//
// Canonical surface: `/` -- the Home document type renders home.cshtml. The
// page is composed of the home hero, the "latest" essays section, a pull
// quote, the manifesto, plus optional content rows.
//
// Content stability:
//   - `section.latest` is the home page's latest-articles widget
//     (`_LatestSection.cshtml`, NOT the blocklist `.latest-articles-row`).
//     Its titles, excerpts and images change with each publish, and a mask
//     can't absorb the resulting height change, so `stabilizeArticleContent`
//     swaps in fixed specimen content (including the "Updated <month>" label).
//   - `time, .post-meta, .article-meta` stays masked for any other timestamp
//     that creeps in via future blocks.

test.describe('Screenshot: home page template', () => {
  test('renders / matching baseline', async ({ page }) => {
    const resp = await page.goto('/');
    expect(resp?.ok(), 'navigation to / should succeed').toBeTruthy();
    await prepareForScreenshot(page);
    await stabilizeArticleContent(page);

    await expect(page).toHaveScreenshot(
      'home.png',
      screenshotOptions({
        fullPage: true,
        mask: [page.locator('time, .post-meta, .article-meta')],
      }),
    );
  });
});
