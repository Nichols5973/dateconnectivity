/* eslint-disable */
/* global WebImporter */
/**
 * Parser for hero-banner. Base: hero.
 * Model (blocks/hero-banner/_hero-banner.json): image (reference), imageAlt (collapsed), text (richtext).
 * xwalk 1-column block: row 2 = image (field:image), row 3 = text content (field:text).
 * Handles two source shapes:
 *   - te-story-hero: <img>, .content-type/h2, h3, p, .cta-link a
 *   - cmp-interrupter-bar: __image img, __heading span, __cta a
 * Source: div.hero-story.section / div.interrupter-bar.section
 */
export default function parse(element, { document }) {
  // Image (background/hero image)
  const image = element.querySelector(
    '.cmp-interrupter-bar__image img, .container > img, img',
  );

  // Text content: eyebrow/heading(s), intro copy, CTA link(s)
  const contentEls = [];

  // te-story-hero: h2.content-type (eyebrow) + h3 (title); interrupter: __heading span.
  const headings = Array.from(
    element.querySelectorAll(
      '.hero-copy h2, .hero-copy h3, .hero-copy h1, .cmp-interrupter-bar__heading',
    ),
  ).filter((h) => h.textContent.trim());

  const paras = Array.from(
    element.querySelectorAll('.hero-copy p, .cmp-interrupter-bar__content p'),
  ).filter((p) => p.textContent.trim());

  const ctaLinks = Array.from(
    element.querySelectorAll(
      '.cta-container a[href], .cmp-interrupter-bar__cta a[href], a.cta[href], a.te-cta-button[href]',
    ),
  );

  contentEls.push(...headings);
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

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-banner', cells });
  element.replaceWith(block);
}
