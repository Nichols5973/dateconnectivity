/* eslint-disable */
/* global WebImporter */

// PARSER IMPORTS
import heroBannerParser from './parsers/hero-banner.js';
import heroCalloutParser from './parsers/hero-callout.js';
import cardsPromoParser from './parsers/cards-promo.js';
import cardsResourceParser from './parsers/cards-resource.js';
import cardsExpertsParser from './parsers/cards-experts.js';
import columnsFeatureParser from './parsers/columns-feature.js';

// TRANSFORMER IMPORTS
import teCleanupTransformer from './transformers/te-cleanup.js';

// Image localization map — absolute te.com DAM URL (query stripped) -> local hash filename.
// The source images are hotlink/bot-protected, so imported pages must reference the
// locally downloaded copies (served from ./images relative to the page) instead.
import imageMap from './image-map.json' assert { type: 'json' };

function localizeImages(main) {
  main.querySelectorAll('img[src]').forEach((img) => {
    const clean = (img.getAttribute('src') || '').split('?')[0];
    const local = imageMap[clean];
    if (local) {
      img.setAttribute('src', `./images/${local}`);
      img.removeAttribute('srcset');
    }
  });
}

// PARSER REGISTRY
const parsers = {
  'hero-banner': heroBannerParser,
  'hero-callout': heroCalloutParser,
  'cards-promo': cardsPromoParser,
  'cards-resource': cardsResourceParser,
  'cards-experts': cardsExpertsParser,
  'columns-feature': columnsFeatureParser,
};

// TRANSFORMER REGISTRY
const transformers = [
  teCleanupTransformer,
];

// PAGE TEMPLATE CONFIGURATION - Embedded from page-templates.json
const PAGE_TEMPLATE = {
  name: 'industry-landing-page',
  description: 'TE.com industry landing page (aerospace) with hero banner, intro copy, application/product category card grids, brochure/whitepaper resource links, video features, expert contacts, and an insights/related content card grid.',
  urls: [
    'https://www.te.com/en/industries/aerospace.html',
  ],
  blocks: [
    {
      name: 'hero-banner',
      instances: [
        'div.hero-container.editorial-parsys > div.hero-story.section',
        'div.promo-grid-content-bottom.editorial-parsys > div.interrupter-bar.section',
      ],
    },
    {
      name: 'hero-callout',
      instances: [
        'div.featured-alert.section',
      ],
    },
    {
      name: 'cards-promo',
      instances: [
        'div.promo-grid-content-top.editorial-parsys > div.compact-product-promo-container.section',
        'div.promo-grid-container.editorial-parsys',
      ],
    },
    {
      name: 'cards-resource',
      instances: [
        'div.promo-grid-content-top.editorial-parsys > div.featured-documents.section',
      ],
    },
    {
      name: 'cards-experts',
      instances: [
        'div.promo-grid-content-top.editorial-parsys > div.bio-container.section',
      ],
    },
    {
      name: 'columns-feature',
      instances: [
        'div.te-multi-column-video.section',
        'div.media-bar.section',
      ],
    },
  ],
  sections: [
    {
      id: 'S11',
      name: 'Innovation Podcast Whitepaper Featured Story 3-up feature',
      selector: 'div.media-bar.section',
      style: 'dark',
      blocks: ['columns-feature'],
      defaultContent: [],
    },
  ],
};

/**
 * Execute all page transformers for a specific hook
 */
function executeTransformers(hookName, element, payload) {
  const enhancedPayload = {
    ...payload,
    template: PAGE_TEMPLATE,
  };

  transformers.forEach((transformerFn) => {
    try {
      transformerFn.call(null, hookName, element, enhancedPayload);
    } catch (e) {
      console.error(`Transformer failed at ${hookName}:`, e);
    }
  });
}

/**
 * Find all blocks on the page based on the embedded template configuration
 */
function findBlocksOnPage(document, template) {
  const pageBlocks = [];
  const seen = new Set();

  template.blocks.forEach((blockDef) => {
    blockDef.instances.forEach((selector) => {
      const elements = document.querySelectorAll(selector);
      if (elements.length === 0) {
        console.warn(`Block "${blockDef.name}" selector not found: ${selector}`);
      }
      elements.forEach((element) => {
        if (seen.has(element)) return; // avoid double-mapping the same node
        seen.add(element);
        pageBlocks.push({
          name: blockDef.name,
          selector,
          element,
          section: blockDef.section || null,
        });
      });
    });
  });

  console.log(`Found ${pageBlocks.length} block instances on page`);
  return pageBlocks;
}

// EXPORT DEFAULT CONFIGURATION
export default {
  transform: (payload) => {
    const {
      document, url, html, params,
    } = payload;

    const main = document.body;

    // 1. beforeTransform cleanup
    executeTransformers('beforeTransform', main, payload);

    // 2. Find blocks on page
    const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);

    // 3. Parse each block (skip nodes already replaced/detached by an earlier parser)
    pageBlocks.forEach((block) => {
      if (!block.element.parentNode) return;
      const parser = parsers[block.name];
      if (parser) {
        try {
          parser(block.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      } else {
        console.warn(`No parser found for block: ${block.name}`);
      }
    });

    // 4. afterTransform cleanup
    executeTransformers('afterTransform', main, payload);

    // 5. WebImporter built-in rules
    const hr = document.createElement('hr');
    main.appendChild(hr);
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
    localizeImages(main);

    // 6. Generate sanitized path
    const path = WebImporter.FileUtils.sanitizePath(
      new URL(params.originalURL).pathname.replace(/\/$/, '').replace(/\.html$/, ''),
    );

    return [{
      element: main,
      path,
      report: {
        title: document.title,
        template: PAGE_TEMPLATE.name,
        blocks: pageBlocks.map((b) => b.name),
      },
    }];
  },
};
