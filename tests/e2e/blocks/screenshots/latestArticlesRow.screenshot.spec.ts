import { test } from '@umbraco/playwright-testhelpers';
import {
  discoverBlockOnPage,
  dynamicRegionMasks,
  expect,
  screenshotOptions,
  stabilizeArticleContent,
} from '../../_helpers';

// Canonical surface: /guides/component-guide/ -- partial emits
// `<section class="latest-articles-row">`. Its cards are driven by published
// articles (order, titles, excerpts, images), so `stabilizeArticleContent`
// swaps them for fixed specimen content before capture. The baseline then
// covers the section chrome AND card styling, and publishing or editing a
// post never changes it.

test.describe('Screenshot: Block List latestArticlesRow', () => {
  test('renders latestArticlesRow matching baseline', async ({ page }) => {
    const block = await discoverBlockOnPage(
      page,
      '/guides/component-guide/',
      '.latest-articles-row',
    );
    // One row of three keeps the block inside a single viewport. Taller
    // element captures are scroll-stitched, and the sticky .site-head gets
    // painted across the middle of the cards.
    await stabilizeArticleContent(page, { maxCards: 3 });
    const masks = dynamicRegionMasks(page);
    await expect(block).toHaveScreenshot(
      'latestArticlesRow.png',
      screenshotOptions({
        mask: [masks.publishedDates],
      }),
    );
  });
});
