import { test } from '@umbraco/playwright-testhelpers';
import {
  expect,
  findNavLinkForTemplate,
  prepareForScreenshot,
  screenshotOptions,
  stabilizeArticleContent,
} from '../_helpers';

// Page-template screenshot (Step 6, _plans/arch-safety-net.md).
//
// Canonical surface: the ArticleList document type (articleList.cshtml). On
// this site the document is published as "Blog" with URL `/blog/`, but the
// URL is looked up dynamically from header/nav/footer anchors to honour the
// E2E test resilience rules (no hardcoded slugs). The articleList.cshtml
// template emits `<main class="archive-page">`, which is its fingerprint.
//
// Content stability: the archive's card count, year groups, essay count,
// pager, and every card's title/excerpt/image change as posts are published
// or edited — and masking can't help, because they change the page HEIGHT.
// `stabilizeArticleContent` collapses the archive to one year group of six
// specimen cards with a fixed count and pager, so the baseline tests the
// template and card styling and never needs a regen for a content change.

test.describe('Screenshot: articleList page template', () => {
  test('renders article-list page matching baseline', async ({ page }) => {
    const articleListUrl = await findNavLinkForTemplate(page, 'main.archive-page');
    await page.goto(articleListUrl);
    await prepareForScreenshot(page);
    await stabilizeArticleContent(page);

    await expect(page).toHaveScreenshot(
      'articleList.png',
      screenshotOptions({
        fullPage: true,
        mask: [page.locator('time, .post-meta, .article-meta')],
      }),
    );
  });
});
