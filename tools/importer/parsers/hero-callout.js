/* eslint-disable */
/* global WebImporter */
/**
 * Parser for hero-callout. Base: hero.
 * Model (blocks/hero-callout/_hero-callout.json): image (reference), imageAlt (collapsed), text (richtext).
 * Compact CTA band — 1-column block: row 2 = image (field:image, usually empty),
 * row 3 = text (field:text): callout copy + single CTA link.
 * Source: div.featured-alert.section (cmp-featured-alert__copy + __cta).
 */
export default function parse(element, { document }) {
  // Optional image (compact callout band rarely has one)
  const image = element.querySelector(
    '.cmp-featured-alert__image img, .container > img, img',
  );

  const contentEls = [];

  // Callout copy — becomes the heading/message of the band
  const copy = Array.from(
    element.querySelectorAll(
      '.cmp-featured-alert__copy, .cmp-featured-alert__heading, h1, h2, h3',
    ),
  ).filter((el) => el.textContent.trim());

  const paras = Array.from(
    element.querySelectorAll('.cmp-featured-alert__content p'),
  ).filter((p) => p.textContent.trim());

  const ctaLinks = Array.from(
    element.querySelectorAll('.cmp-featured-alert__cta[href], a.cta[href], a.te-cta-button[href]'),
  );

  // Promote first copy div to a heading for banner styling
  copy.forEach((el, i) => {
    if (el.tagName === 'DIV' && i === 0) {
      const h = document.createElement('h2');
      h.textContent = el.textContent.trim();
      contentEls.push(h);
    } else {
      contentEls.push(el);
    }
  });
  contentEls.push(...paras);
  ctaLinks.forEach((a) => {
    const label = (a.textContent || '').trim();
    if (a.href && label) {
      const link = document.createElement('a');
      link.href = a.href;
      link.textContent = label;
      const wrap = document.createElement('p');
      wrap.appendChild(link);
      contentEls.push(wrap);
    }
  });

  // Empty-block guard
  if (!image && contentEls.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  // Row 2: image (field:image)
  if (image) {
    const imgCell = document.createElement('div');
    imgCell.appendChild(document.createComment(' field:image '));
    imgCell.appendChild(image);
    cells.push([imgCell]);
  } else {
    cells.push(['']);
  }

  // Row 3: text (field:text)
  const textCell = document.createElement('div');
  textCell.appendChild(document.createComment(' field:text '));
  contentEls.forEach((el) => textCell.appendChild(el));
  cells.push([textCell]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-callout', cells });
  element.replaceWith(block);
}
