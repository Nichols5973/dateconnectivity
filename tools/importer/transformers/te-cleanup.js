/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: TE.com site-wide DOM cleanup + parsys flattening.
 *
 * The import runner fetches the LIVE page, which carries two problems the block
 * parsers can't handle on their own:
 *
 *   1. Site chrome. The real editorial content lives entirely inside
 *      `div.industry-landing-page-content`. Everything else (TrustArc cookie
 *      banner, utility/header/mega-menu nav, breadcrumb, disclaimer, footer,
 *      Genesys/yellowmessenger chat) is chrome. beforeTransform isolates the
 *      main content so the live DOM matches the scraped cleaned.html the parsers
 *      were validated against.
 *
 *   2. Nested parsys. TE physically NESTS semantically-sibling sections: the
 *      "PRODUCTS CATEGORIES" grid (S9) contains — buried many levels deep — the
 *      Contact Us callout (S10), the media-bar 3-up (S11), the Podcasts/Videos
 *      two-up (S12) and the expert bios (S13). Because cards-promo parses S9 and
 *      calls replaceWith(), those nested blocks would be destroyed. beforeTransform
 *      HOISTS every buried block out to be a flat sibling (in document order)
 *      before any parser runs, then removes the now-empty product wrappers.
 *
 * afterTransform strips non-authorable Brightcove/VideoJS runtime chrome and
 * decorative icon glyphs (unchanged from the original cleanup).
 */

const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

// Block sections that must survive as flat, top-level blocks (in document order).
const BLOCK_SECTION_SELECTORS = [
  'div.hero-story.section',
  'div.interrupter-bar.section',
  'div.featured-alert.section',
  'div.featured-documents.section',
  'div.te-multi-column-video.section',
  'div.media-bar.section',
  'div.bio-container.section',
  // Top-level product/promo card grids (S3, S4, S9). The nested product wrapper
  // inside S9 is intentionally NOT hoisted as a block — its 10 tiles stay with
  // the S9 container; only the buried sibling-sections (above) are hoisted out.
];

function isMainContent(el) {
  return el && el.classList && el.classList.contains('industry-landing-page-content');
}

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    const doc = (payload && payload.document) || element.ownerDocument;

    // ---- 1. Isolate main content ------------------------------------------
    const main = element.querySelector('div.industry-landing-page-content');
    if (main) {
      // Preserve the page H1 (breadcrumb header). On the live page it lives in
      // div.te-simple-header, which is a sibling of main under #te-page — capture
      // it BEFORE we tear the chrome down.
      const pageH1 = element.querySelector('div.te-simple-header h1')
        || element.querySelector('#te-body > div.te-simple-header h1');
      const h1Clone = pageH1 ? pageH1.cloneNode(true) : null;

      // Promote main content to be a direct child of the body, then drop every
      // other body child (the entire #te-page chrome wrapper, scripts, chat, etc.).
      // main is typically nested under #te-page, so appendChild detaches it first.
      element.appendChild(main);
      [...element.children].forEach((child) => {
        if (child !== main) child.remove();
      });

      // Re-insert the page H1 above main so the page title survives.
      if (h1Clone) element.insertBefore(h1Clone, main);
    } else {
      // Fallback: main content not found — strip chrome by explicit selectors.
      WebImporter.DOMUtils.remove(element, [
        'div.top-nav',
        'div.te-simple-header',
        'header',
        'nav',
        'footer',
        'div.footer-wrapper',
        '#te-disclaimer',
        '#genesys-thirdparty',
        '#genesys-messenger',
        '#consent_blackbar',
        'div.trustarc-banner-container',
      ]);
    }

    // ---- 2. Flatten nested parsys -----------------------------------------
    // Hoist every buried block section out to be a direct child of main content,
    // preserving document order. A block is "buried" if it has an ancestor that
    // is also a block section, OR if it sits inside a nested product wrapper.
    const container = element.querySelector('div.industry-landing-page-content') || element;

    // Collect all block sections in document order.
    const allBlocks = [...container.querySelectorAll(BLOCK_SECTION_SELECTORS.join(','))];

    // A block is "buried" if it lives inside a `compact-product-promo-container`
    // wrapper (TE's nesting device) — i.e. it is one of the sibling-sections
    // (S10 callout, S11 media-bar, S12 videos, S13 bios) that TE physically
    // nested inside the S9 products grid. Top-level blocks (S1/S5/S7/S8/S3/S4/S9)
    // sit directly under promo-grid-content/content-well and are NOT buried.
    let buried = allBlocks.filter((el) => (
      el.parentElement && el.parentElement.closest('div.compact-product-promo-container.section')
    ));
    // Drop any buried block that is itself nested inside another buried block
    // (e.g. the inner bio-container inside the outer bio-container) so we hoist
    // each logical block exactly once and keep its children intact.
    buried = buried.filter((el) => !buried.some((other) => other !== el && other.contains(el)));

    // The buried sections (S10 callout, S11 media-bar, S12 videos, S13 bios) all
    // live inside the top-level S9 "PRODUCTS CATEGORIES" container. To preserve
    // document order (S9 → S10..S13 → S14), hoist them to sit immediately AFTER
    // that top-level container. Anchor = highest ancestor of each buried block
    // that is a direct child of `div.promo-grid-content-top.editorial-parsys`.
    function topLevelAnchor(el) {
      let cur = el;
      while (cur && cur.parentElement
        && !cur.parentElement.classList.contains('promo-grid-content-top')) {
        cur = cur.parentElement;
      }
      return (cur && cur.parentElement) ? cur : null;
    }

    // Insert buried blocks in document order after the anchor, advancing a moving
    // reference node so relative order (S9 → S10 → S11 → S12 → S13 → S14) holds.
    if (buried.length) {
      const anchor = topLevelAnchor(buried[0]);
      const parent = anchor && anchor.parentElement;
      if (parent) {
        let ref = anchor;
        buried.forEach((el) => {
          parent.insertBefore(el, ref.nextSibling);
          ref = el;
        });
      } else {
        const contentWell = container.querySelector('div.content-well') || container;
        buried.forEach((el) => contentWell.appendChild(el));
      }
    }

    // ---- 3. Remove now-empty / non-authorable product wrappers ------------
    // The nested "compact-product-promo-container" that only existed to hold the
    // buried sections is now empty of block content — but the TOP-level S9
    // container still holds its 10 tiles, so only prune wrappers that no longer
    // contain any block section or product tile with an image.
    const wrappers = [...container.querySelectorAll('div.compact-product-promo-container.section')];
    wrappers.forEach((w) => {
      const hasBlock = w.querySelector(BLOCK_SECTION_SELECTORS.join(','));
      const hasTileImage = w.querySelector('div.compact-product-promo img, img');
      if (!hasBlock && !hasTileImage) w.remove();
    });

    // Decorative masks/spacers.
    WebImporter.DOMUtils.remove(element, [
      'div.background-mask[role="presentation"]',
      'div[style*="clear:both"]',
    ]);
  }

  if (hookName === TransformHook.afterTransform) {
    // Non-authorable Brightcove/VideoJS runtime chrome (posters/captions already
    // extracted by the columns-feature parser).
    WebImporter.DOMUtils.remove(element, [
      'div.vjs-control-bar',
      'div.vjs-modal-dialog',
      'div.vjs-player-info-modal',
      'div.vjs-error-display',
      'div.vjs-text-track-display',
      'div.vjs-poster',
      'div.vjs-loading-spinner',
      'div.vjs-menu',
      'button.vjs-big-play-button',
      'video',
      'video-js',
      'source',
      'select',
      'button',
      'fieldset',
      'legend',
    ]);

    // Decorative icon glyphs (play carets / font-awesome / TE icon font).
    WebImporter.DOMUtils.remove(element, [
      'i.icon[role="presentation"]',
      'i.fal',
      'i.fa',
    ]);

    // Remaining decorative float-clear spacers.
    WebImporter.DOMUtils.remove(element, [
      'div[style*="clear:both"]',
    ]);
  }
}
