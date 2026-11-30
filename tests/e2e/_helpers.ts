/**
 * Shared helpers for block-component AND page-template screenshot specs
 * (Steps 5 + 6 of `_plans/arch-safety-net.md`).
 *
 * Originally authored at `tests/e2e/blocks/screenshots/_helpers.ts` for the
 * block-component suite; lifted to `tests/e2e/_helpers.ts` in Step 6 once the
 * page-template specs needed the same `prepareForScreenshot` /
 * `screenshotOptions` / `dynamicRegionMasks` primitives. Block specs import
 * via `'../../_helpers'`; page specs import via `'../_helpers'`.
 *
 * TEST SCOPE — IMPORTANT for future authors:
 *   These specs are VISUAL REGRESSION tests only:
 *     - All runs under `prefers-reduced-motion: reduce`. Motion-on variants
 *       are NOT baseline-tested. If a component has motion-sensitive layout,
 *       add a dedicated motion-on spec alongside the reduced-motion one.
 *     - No spec asserts ARIA, role, alt text, heading level, or keyboard
 *       behavior. A refactor that strips `alt`, drops `aria-label`, or
 *       promotes an `<h3>` to `<h2>` will NOT fail any test in this suite.
 *       Semantic regression coverage requires separate axe-core or role-
 *       assertion specs (not in this bundle).
 *     - Article-driven surfaces (home latest, blog archive, article page,
 *       latestArticlesRow) run `stabilizeArticleContent` first, which swaps
 *       published content for fixed specimen content. Publishing or editing
 *       a post must never require a baseline regen.
 *
 * Block-to-page mapping (canonical render surfaces on the running site):
 *
 *   --- blocklist (11 components) ---
 *   alertBanner             -> /guides/component-guide/ (.alert)
 *   codeSnippetRow          -> /guides/component-guide/ (pre:has(code))
 *   colorPaletteBlock       -> /guides/styleguide/ ([data-block-alias="colorPaletteBlock"])
 *   generalElementsBlock    -> /guides/styleguide/ ([data-block-alias="generalElementsBlock"])
 *   iconLinkRow             -> NO RENDER SURFACE on the demo site (skipped, see spec)
 *   imageCarouselRow        -> /guides/component-guide/ (.image-carousel, first)
 *   imageRow                -> /guides/component-guide/ (.image, first)
 *   latestArticlesRow       -> /guides/component-guide/ (.latest-articles-row, stabilized cards)
 *   richTextRow             -> /guides/component-guide/ (.richtext, first non-label instance)
 *   typographyShowcaseBlock -> /guides/styleguide/ ([data-block-alias="typographyShowcaseBlock"])
 *   videoRow                -> /guides/component-guide/ (.row:has(.youtube-player))
 *
 *   --- blockgrid (12 components) ---
 *   All blockgrid components render on the /experiments/ page. Each block is
 *   wrapped by Umbraco's `<div class="umb-block-grid__layout-item" data-content-element-type-alias="X">`,
 *   which gives a stable test selector regardless of the inner partial markup.
 *
 *   alertBanner          -> /experiments/ ([data-content-element-type-alias="alertBanner"])
 *                            (NOTE: not currently authored on /experiments/; falls back to
 *                             /guides/component-guide/ for the shim equivalence spec)
 *   commandBadge         -> /experiments/ ([data-content-element-type-alias="commandBadge"])
 *   embeddedSketch       -> /experiments/ ([data-content-element-type-alias="embeddedSketch"])
 *   featureCard          -> /experiments/ ([data-content-element-type-alias="featureCard"])
 *   iconLinkRow          -> NO RENDER SURFACE (skipped)
 *   imageRow             -> /experiments/ ([data-content-element-type-alias="imageRow"])
 *   pillarSection        -> /experiments/ ([data-content-element-type-alias="pillarSection"])
 *   pullQuoteBlock       -> /experiments/ ([data-content-element-type-alias="pullQuoteBlock"])
 *   richTextRow          -> /experiments/ ([data-content-element-type-alias="richTextRow"])
 *   showcaseHero         -> /experiments/ ([data-content-element-type-alias="showcaseHero"])
 *   statCallout          -> /experiments/ ([data-content-element-type-alias="statCallout"])
 *   timelineRow          -> /experiments/ ([data-content-element-type-alias="timelineRow"])
 *
 *   --- shim equivalence (4 components) ---
 *   The four blockgrid shims (alertBanner, iconLinkRow, imageRow, richTextRow)
 *   delegate to the matching blocklist partial via `Html.PartialAsync`. The
 *   equivalence specs assert the rendered output is pixel-identical across
 *   blocklist and blockgrid contexts.
 *
 * Page-to-template mapping (Step 6 — `tests/e2e/pages/*.screenshot.spec.ts`):
 *
 *   home                    -> `/` (always; root URL is structural, safe to hardcode)
 *                              stabilizeArticleContent (section.latest) + timestamp mask.
 *   articleList             -> Looked up via header/nav walk for a link whose
 *                              destination renders `<main class="archive-page">`
 *                              (the unique articleList.cshtml wrapper).
 *                              stabilizeArticleContent (cards, year group, count,
 *                              pager) + timestamp mask.
 *   article                 -> 2-hop: home → articleList nav → first
 *                              `.article-grid-card a[href]`, then
 *                              stabilizeArticleContent (head, hero, body, next).
 *   experimentsLandingPage  -> Looked up via header/nav/footer walk for a link
 *                              whose destination renders the blockgrid umb-block-grid
 *                              wrapper (the unique experiments surface).
 *                              Mask: time/.post-meta (timeline dates).
 *   search                  -> `/search?q=<NO_RESULTS_QUERY>` (deliberate
 *                              empty-state to avoid rank-dependent snippet thrash).
 *                              The query is a single opaque token (see the spec's
 *                              NO_RESULTS_QUERY constant); a hyphenated slug would
 *                              tokenize and keyword-match real content.
 *                              Mask: none -- the empty state is layout-stable.
 *   contact                 -> Looked up via header/nav/footer walk for a link
 *                              whose destination renders `form[method="post"]`
 *                              inside main (contact.cshtml's fingerprint).
 *                              Mask: time/.post-meta defensive only.
 *
 * Baseline generation policy (Step 5 key decisions, _plans/arch-safety-net.md):
 *   - Baselines are GENERATED ON LINUX ONLY via the `update-snapshots.yml`
 *     `workflow_dispatch` workflow. Mac-side regeneration is forbidden -- font
 *     rendering differs between macOS and Linux.
 *   - Default `maxDiffPixelRatio: 0.01` per block spec (tolerates anti-aliasing).
 *   - Shim equivalence specs use `maxDiffPixelRatio: 0` (byte-identical).
 *   - `.gitignore` rules assume Playwright's default `<spec>-snapshots/`
 *     directory naming; if `snapshotDir` is overridden later, revisit the
 *     `*-darwin.png` / `*-win32.png` exclusion rules.
 */

import { expect, Page, Locator } from '@playwright/test';
import { test } from '@umbraco/playwright-testhelpers';

/**
 * Subset of Playwright's screenshot assertion options that this helper
 * surfaces. Keeps callers from passing arbitrary string values (e.g.
 * `{ maxDiffPixelRatio: 'banana' }`) and getting silent type widening.
 *
 * `fullPage` is only meaningful on `await expect(page).toHaveScreenshot(...)`
 * (Step 6, page-template specs). Locator-based block specs ignore it.
 */
export interface ScreenshotOptions {
  animations?: 'allow' | 'disabled';
  caret?: 'hide' | 'initial';
  fullPage?: boolean;
  maxDiffPixelRatio?: number;
  maxDiffPixels?: number;
  mask?: Locator[];
  threshold?: number;
  scale?: 'css' | 'device';
  timeout?: number;
}

/**
 * Standard page preparation for screenshot specs:
 *   1. Reduce motion (matches users with `prefers-reduced-motion: reduce`).
 *   2. Disable Bootstrap's carousel auto-cycle by forcing the play/pause toggle
 *      to the "paused" state where possible.
 *   3. Wait for fonts to load (custom typography would otherwise shift baselines).
 *   4. Wait for network idle so lazy-loaded images settle.
 *
 * Call this once per test, after the initial `page.goto(...)`.
 */
export async function prepareForScreenshot(page: Page): Promise<void> {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  // Some components (image carousel) also respond to a JS-level pause; the
  // reduced-motion media query handles the CSS animation side, this covers
  // the JS-driven `setInterval` slide rotation.
  await page.evaluate(() => {
    document.querySelectorAll<HTMLElement>('.carousel.slide').forEach((el) => {
      // Best-effort: nothing crashes if Bootstrap isn't loaded.
      const w = window as unknown as {
        bootstrap?: { Carousel: { getInstance(el: HTMLElement): { pause?: () => void } | null } };
      };
      const inst = w.bootstrap?.Carousel?.getInstance(el);
      inst?.pause?.();
    });
  });
  await page.waitForLoadState('networkidle').catch(() => {
    // networkidle can flake when the dev backend leaves long-poll connections
    // open; treat as best-effort.
  });
  await page.evaluate(() => document.fonts?.ready);
}

/**
 * Block until webfonts have actually applied.
 *
 * Any assertion that measures a box against its own content — clipping,
 * equal-height, overflow — is measuring TEXT, so it is only meaningful once the
 * real face is in play. Before `document.fonts.ready` resolves, the browser
 * lays out with the fallback, and the fallback's metrics are platform-specific:
 * macOS falls back to `-apple-system`, which is close enough to Source Sans 3
 * that a box still fits, while a Linux CI runner falls back to DejaVu Sans and
 * renders the same copy taller. That asymmetry is why an unwaited geometry
 * assertion passes on a developer's machine and fails only on CI — it is not
 * flake, and it is not a rendering defect: the same runner reports a correct,
 * non-clipping box once the fonts have settled.
 *
 * `prepareForScreenshot` already does this as part of its wider settling work.
 * Use this when you want only the font guarantee and none of the rest.
 */
export async function waitForWebfonts(page: Page): Promise<void> {
  // Resolve to `undefined` rather than the FontFaceSet — the set is not
  // serializable across the CDP boundary.
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
}

/**
 * Default screenshot options. Override `mask`/`maxDiffPixelRatio` etc. via the
 * `overrides` argument; the returned object can be spread into `toHaveScreenshot`.
 */
export function screenshotOptions(overrides: ScreenshotOptions = {}): ScreenshotOptions {
  return {
    animations: 'disabled',
    caret: 'hide',
    maxDiffPixelRatio: 0.01,
    ...overrides,
  };
}

/**
 * Navigate to `path`, wait for the target locator to be in view, run
 * prepareForScreenshot, and return the locator. Fails the test loudly when
 * the locator isn't found (so missing canonical content surfaces clearly).
 * Specs that want a soft skip on missing content should probe with a
 * `domcontentloaded` goto + count check before calling this helper.
 */
export async function discoverBlockOnPage(
  page: Page,
  path: string,
  selector: string,
): Promise<Locator> {
  const resp = await page.goto(path);
  // Content-transfer gate: on an environment where the canonical guide page
  // hasn't been authored/transferred yet — e.g. Dev before the local→Live→Dev
  // content transfer — the page 404s. SKIP that specific case (so a code-only
  // master merge keeps Gate 2 green); the spec auto-runs once the content lands.
  // Only a 404 is content-absence — any OTHER non-OK status (5xx, etc.) is a real
  // failure (asserted just below), and a page that LOADS but is missing the block
  // still fails further down. This deliberately does NOT skip on non-404 errors.
  if (resp?.status() === 404) {
    test.skip(true, `guide content not on this environment yet (404): ${path}`);
  }
  expect(resp?.ok(), `navigation to ${path} should succeed`).toBeTruthy();
  await prepareForScreenshot(page);
  const locator = page.locator(selector).first();
  await expect(locator, `selector "${selector}" should exist on ${path}`).toBeVisible({
    timeout: 10_000,
  });
  await locator.scrollIntoViewIfNeeded();
  // prepareForScreenshot already waited for networkidle once. The post-scroll
  // wait was best-effort (.catch on timeout), and across 22 active specs it
  // adds 11-33s of intentional idle waiting that rarely catches anything the
  // first wait missed. If a specific block needs a post-scroll settle
  // (large below-the-fold images, etc.), add it in that spec only.
  return locator;
}

/**
 * Replace editor-authored article content with fixed specimen content, in
 * place, so article-driven screenshots test the TEMPLATE (layout, CSS, card
 * chrome) rather than whatever was published last.
 *
 * Why not masks: a mask paints over a region but keeps its box, and every
 * article-driven surface changes SIZE with its content — a longer title wraps
 * a card, a new post adds a grid row, a different "first article" has a
 * different body length. Size changes fail `toHaveScreenshot` regardless of
 * masking, so publishing or editing any post used to force a baseline regen.
 * Normalising the content first makes the geometry deterministic, which also
 * lets these regions be baseline-tested instead of masked out.
 *
 * Covers every surface that renders article data, each only if present:
 *   - `.article-grid-card` (blog archive, latestArticlesRow, search): thumb,
 *     meta, title, excerpt. Each `.entries` grid is trimmed to `maxCards`.
 *   - `main.archive-page`: collapsed to one year group; `.filters .count` and
 *     `.pager` get fixed contents.
 *   - Home `section.latest`: featured + 3-up entries, "Updated <month>" label.
 *   - Article page: kicker, H1, dek, byline, hero image, rich-text body, and
 *     the previous/next section. Missing optional parts are created so every
 *     article renders the same structure.
 *
 * Not covered here: Razor rendering of rich-text content (covered by the
 * richTextRow block specs) and the imageless-card placeholder (covered by
 * articleCardPlaceholder.spec.ts) — every thumb gets the specimen image.
 *
 * Call AFTER `prepareForScreenshot`; it waits for the swapped images to decode.
 */
export async function stabilizeArticleContent(page: Page, options: { maxCards?: number } = {}): Promise<void> {
  const maxCards = options.maxCards ?? 6;
  await page.evaluate(async (max) => {
    const specimenImage = (w: number, h: number): string =>
      'data:image/svg+xml,' +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
          `<rect width="${w}" height="${h}" fill="#252530"/>` +
          `<polygon points="0,0 ${w * 0.46},0 ${w * 0.3},${h} 0,${h}" fill="#1A1A1E"/>` +
          `<line x1="${w * 0.62}" y1="0" x2="${w * 0.48}" y2="${h}" stroke="#C23D2E" stroke-width="${w * 0.012}"/>` +
          `</svg>`,
      );
    const TITLE = 'A specimen article title that wraps onto two lines';
    const SUB =
      'A fixed excerpt used by visual regression tests so card height never depends on published content.';
    const META = 'Jan 1, 2026';
    const READ = '5 min read';
    const PARA =
      'Specimen body copy. This paragraph stands in for editor-authored content so the article template ' +
      'renders at a fixed length, letting the screenshot catch layout and typography changes without ' +
      'reacting to new or edited posts.';

    const setText = (root: ParentNode, sel: string, text: string): void => {
      root.querySelectorAll<HTMLElement>(sel).forEach((el) => {
        el.textContent = text;
      });
    };
    const setImages = (root: ParentNode, sel: string, w: number, h: number): void => {
      root.querySelectorAll<HTMLImageElement>(sel).forEach((img) => {
        img.removeAttribute('srcset');
        img.loading = 'eager';
        img.src = specimenImage(w, h);
      });
    };
    const ensureThumbImage = (thumb: Element, w: number, h: number): void => {
      if (!thumb.querySelector('img')) {
        thumb.replaceChildren(Object.assign(document.createElement('img'), { alt: '' }));
      }
      setImages(thumb, 'img', w, h);
    };
    const ensureChild = (parent: Element, sel: string, html: string, after?: Element | null): Element => {
      const existing = parent.querySelector(sel);
      if (existing) return existing;
      const tpl = document.createElement('template');
      tpl.innerHTML = html.trim();
      const el = tpl.content.firstElementChild!;
      if (after) after.after(el);
      else parent.prepend(el);
      return el;
    };

    // ── Archive page: one year group, fixed count + pager ──────────
    const archive = document.querySelector('main.archive-page');
    if (archive) {
      const years = Array.from(archive.querySelectorAll('h2.year'));
      const groups = Array.from(archive.querySelectorAll(':scope > .entries'));
      years.slice(1).forEach((el) => el.remove());
      groups.slice(1).forEach((el) => el.remove());
      if (years[0]) years[0].textContent = '2026';
      const pager = archive.querySelector('.pager, .pagination');
      if (pager) {
        pager.innerHTML = '<span class="on">1</span> <a href="#">2</a> <a href="#">Next →</a>';
      }
    }
    setText(document, '.filters .count', '12 essays · 2026');

    // ── Article cards (archive, latestArticlesRow, search) ─────────
    document.querySelectorAll('.entries').forEach((grid) => {
      Array.from(grid.querySelectorAll(':scope > .article-grid-card'))
        .slice(max)
        .forEach((el) => el.remove());
    });
    document.querySelectorAll('.article-grid-card').forEach((card) => {
      const thumb = card.querySelector('.card-thumb');
      if (thumb) ensureThumbImage(thumb, 640, 480);
      const num = card.querySelector('.card-num');
      if (num) num.innerHTML = `${META} <span> · </span> ${READ}`;
      setText(card, '.card-title a', TITLE);
      const title = card.querySelector('.card-title');
      if (title) ensureChild(card, '.card-sub', `<p class="card-sub"></p>`, title);
      setText(card, '.card-sub', SUB);
      setText(card, '.byline', 'by Specimen Author');
    });

    // ── Home "The latest" section ──────────────────────────────────
    const latest = document.querySelector('section.latest');
    if (latest) {
      setText(latest, '.section-head .m', 'Updated January 2026');
      const feature = latest.querySelector('article.feature');
      if (feature) {
        const thumb = feature.querySelector('.thumb');
        if (thumb) ensureThumbImage(thumb, 960, 768);
        setText(feature, '.num', `01 · ${META} · ${READ}`);
        setText(feature, 'h2 a', TITLE);
        const h2 = feature.querySelector('h2');
        if (h2?.parentElement) ensureChild(h2.parentElement, '.sub', '<p class="sub"></p>', h2);
        setText(feature, '.sub', SUB);
        setText(feature, '.meta', 'Posted by Specimen Author');
      }
      latest.querySelectorAll('.grid > article.entry').forEach((entry, i) => {
        const thumb = entry.querySelector('.thumb');
        if (thumb) ensureThumbImage(thumb, 640, 480);
        setText(entry, '.num', `0${i + 2} · ${META} · ${READ}`);
        setText(entry, 'h3 a', TITLE);
        const h3 = entry.querySelector('h3');
        if (h3) ensureChild(entry, '.sub', '<p class="sub"></p>', h3);
        setText(entry, '.sub', SUB);
        setText(entry, '.meta', 'Posted by Specimen Author');
      });
    }

    // ── Article page ───────────────────────────────────────────────
    const artHead = document.querySelector('header.art-head');
    if (artHead) {
      ensureChild(artHead, '.kicker', '<p class="kicker"></p>');
      setText(artHead, '.kicker', 'Specimen Topic');
      setText(artHead, 'h1', TITLE);
      ensureChild(artHead, '.dek', '<p class="dek"></p>', artHead.querySelector('h1'));
      setText(artHead, '.dek', SUB);
      const byline = artHead.querySelector('.byline');
      if (byline) {
        byline.innerHTML =
          '<span>by <b>Specimen Author</b></span> <span class="sep">·</span> ' +
          `<span>January 1, 2026</span> <span class="sep">·</span> <span>${READ}</span>`;
      }
      const article = artHead.closest('article');
      if (article) {
        const hero = ensureChild(article, 'figure.art-hero', '<figure class="art-hero"></figure>', artHead);
        hero.querySelector('figcaption')?.remove();
        ensureThumbImage(hero, 1600, 900);
        const body = article.querySelector('.art-body');
        if (body) {
          body.innerHTML =
            '<div class="umb-block-list"><div class="richtext">' +
            `<p class="lead">${PARA}</p><p>${PARA}</p>` +
            `<h2>A specimen section heading</h2><p>${PARA}</p>` +
            `<ul><li><p>First specimen list item.</p></li><li><p>Second specimen list item.</p></li>` +
            `<li><p>Third specimen list item.</p></li></ul>` +
            `<h3>A specimen subheading</h3><p>${PARA} <a href="#">An inline link</a> and <code>inline code</code>.</p>` +
            `<blockquote><p>${SUB}</p></blockquote><p>${PARA}</p>` +
            '</div></div>';
        }
      }
    }
    const next = document.querySelector('section.next');
    if (next) {
      next.innerHTML =
        '<div><p class="eye" id="next-heading">Previously</p>' +
        `<h4><a href="#">${TITLE}</a></h4><p>${SUB}</p></div>` +
        '<div><p class="eye">Next</p>' +
        `<h4><a href="#">${TITLE}</a></h4><p>${SUB}</p></div>`;
    }

    // Swapped images must be decoded before the screenshot is taken.
    await Promise.all(
      Array.from(document.images)
        .filter((img) => img.src.startsWith('data:image/svg+xml'))
        .map((img) => img.decode().catch(() => undefined)),
    );
  }, maxCards);
}

/**
 * Common dynamic-region masks. Use individually per-spec -- most blocks don't
 * need them. Article-card grids are NOT masked; use `stabilizeArticleContent`.
 */
export function dynamicRegionMasks(page: Page): { publishedDates: Locator } {
  return {
    publishedDates: page.locator('time, .post-meta, .article-meta'),
  };
}

/**
 * Discover the URL of a page template by walking the site's navigation and
 * probing each link's destination for a CSS selector unique to that template.
 *
 * Used by the page-template screenshot specs (Step 6) so no slug like
 * `/contact/` or `/experiments/` is hardcoded — slug changes survive without
 * rewriting tests.
 *
 * Probe gotos use `{ waitUntil: 'domcontentloaded' }` rather than the default
 * `'load'` so the discovery loop doesn't pay full image/font wait cost on
 * pages it's about to discard.
 *
 * @param page     a Playwright page; on success it ends up on the discovered URL.
 * @param fingerprint a CSS selector that ONLY the target template renders
 *                    (e.g., `'main.archive-page'` for articleList,
 *                    `'form[method="post"]'` inside main for contact).
 * @param navSelectors comma-separated selectors for nav containers to walk;
 *                     defaults to header + nav + footer anchors.
 * @returns the URL of the page rendering the fingerprint, or throws if
 *          no nav link resolved to the template.
 */
export async function findNavLinkForTemplate(
  page: Page,
  fingerprint: string,
  navSelectors: string = 'header a, nav a, footer a',
): Promise<string> {
  await page.goto('/');
  const navLinks = await page.locator(navSelectors).evaluateAll((els) =>
    els
      .map((el) => (el as HTMLAnchorElement).getAttribute('href') ?? '')
      .filter((href) => href.startsWith('/') && href !== '/' && !href.startsWith('/assets')),
  );

  // De-duplicate (footer often re-lists header links).
  const unique = Array.from(new Set(navLinks));

  for (const href of unique) {
    const resp = await page.goto(href, { waitUntil: 'domcontentloaded' });
    if (!resp?.ok()) continue;
    if ((await page.locator(fingerprint).count()) > 0) {
      return href;
    }
  }

  throw new Error(
    `Could not find a nav link whose destination renders \`${fingerprint}\`. ` +
      `Walked: ${navSelectors}. Visited ${unique.length} candidate URL(s).`,
  );
}

// --- Keyword-search availability (beta.9 Examine corruption guard) ----------
//
// Umbraco.Cms.Search.Provider.Examine 1.0.0-beta.9 corrupts the
// `Umb_PublishedContent` keyword index after every Cloud deploy, so SHORT /
// keyword queries return 0 results on Dev until a Portal restart rebuilds it.
// Semantic (AI vector, UmbAI_Search) search is unaffected. Tests that
// hard-depend on keyword results self-skip when keyword search is confirmed
// down — so they still run locally, post-restart, and once a stable
// Provider.Examine lands (v18). The skip is CONDITIONAL on keyword being down,
// so a failure while keyword is UP (a genuine regression) is NOT masked.
// Remove the guards + this helper when a stable Provider.Examine ships.
// See docs/ci-failure-recipes.md → "cold AI.Search".
export const KEYWORD_SEARCH_SKIP_REASON =
  'Keyword search (Examine Umb_PublishedContent) is corrupt on this environment after a Cloud deploy ' +
  '(beta.9 Provider.Examine); short queries return 0 until a Portal restart. Semantic search is unaffected. ' +
  'Re-enable when a stable Provider.Examine ships (v18). See docs/ci-failure-recipes.md.';

/**
 * True if the Examine keyword index is serving. NOTE: this NAVIGATES `page` to
 * `/search?q=article` (a short/keyword query) and counts rendered result cards —
 * the same reliable signal the search specs use (a plain `page.request` fetch
 * proved flaky re: baseURL/caching). Callers that need a specific page state
 * must navigate again afterward. Any error is treated as "down".
 */
export async function keywordSearchAvailable(page: Page): Promise<boolean> {
  try {
    await page.goto('/search?q=article');
    return (await page.locator('.article-grid-card').count()) > 0;
  } catch {
    return false;
  }
}

// Re-export `expect` so spec files don't need to import it directly from
// playwright/test alongside the testhelpers `test`.
export { expect };
