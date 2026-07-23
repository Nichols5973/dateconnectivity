/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-promo. Base: cards (container block).
 * Child model "card" (blocks/cards-promo/_cards-promo.json): image (reference),
 * imageAlt (collapsed), text (richtext).
 * Each card = one row with 2 cells: [image (field:image), text (field:text)].
 * Source: div.compact-product-promo-container.section / div.promo-grid-container.editorial-parsys
 * Each card = .bio-large-card > a[href] containing .bio-image img + .bio-grid-name.
 */
export default function parse(element, { document }) {
  // Two card formats appear across instances:
  //  - Product/application grids (S3/S4/S9): `.bio-large-card` (img + .bio-grid-name).
  //  - Insightful Reads grid (S14): `.te-promo` (`.promo-media img` +
  //    `.content-type` / `.promo-content-title` / description in `.content-wrapper`).
  let cards = Array.from(element.querySelectorAll('.bio-large-card'));
  let format = 'bio';
  if (cards.length === 0) {
    const tePromos = Array.from(element.querySelectorAll('.te-promo'));
    if (tePromos.length) {
      cards = tePromos;
      format = 'te-promo';
    } else {
      cards = Array.from(element.querySelectorAll('.bio-grid-small, .compact-product-promo'));
    }
  }

  const cells = [];

  cards.forEach((card) => {
    const link = card.querySelector('a[href]');
    const href = link ? link.getAttribute('href') : null;

    // Image cell (field:image)
    const img = card.querySelector('.bio-image img, .promo-media img, img');
    const imgCell = document.createElement('div');
    if (img) {
      imgCell.appendChild(document.createComment(' field:image '));
      imgCell.appendChild(img);
    }

    // Text cell (field:text)
    const textCell = document.createElement('div');
    let hasText = false;

    if (format === 'te-promo') {
      // Insightful Reads card: optional category label, linked title, description.
      const category = card.querySelector('.content-type');
      const titleEl = card.querySelector('.promo-content-title');
      const descEls = Array.from(card.querySelectorAll('.content-wrapper > p'))
        .filter((p) => !p.classList.contains('content-type') && !p.classList.contains('promo-content-title'));
      const titleText = titleEl ? titleEl.textContent.trim() : '';
      const categoryText = category ? category.textContent.trim() : '';

      if (categoryText || titleText || descEls.length) {
        textCell.appendChild(document.createComment(' field:text '));
        if (categoryText) {
          const p = document.createElement('p');
          p.textContent = categoryText;
          textCell.appendChild(p);
        }
        if (titleText) {
          const heading = document.createElement('h3');
          if (href) {
            const a = document.createElement('a');
            a.href = href;
            a.textContent = titleText;
            heading.appendChild(a);
          } else {
            heading.textContent = titleText;
          }
          textCell.appendChild(heading);
        }
        descEls.forEach((p) => {
          const para = document.createElement('p');
          para.textContent = p.textContent.trim();
          if (para.textContent) textCell.appendChild(para);
        });
        hasText = true;
      }
    } else {
      // Product/application card: linked title only.
      const titleEl = card.querySelector('.bio-grid-name, h3, h2, p');
      const titleText = titleEl ? titleEl.textContent.trim() : '';
      if (titleText) {
        textCell.appendChild(document.createComment(' field:text '));
        const heading = document.createElement('h3');
        if (href) {
          const a = document.createElement('a');
          a.href = href;
          a.textContent = titleText;
          heading.appendChild(a);
        } else {
          heading.textContent = titleText;
        }
        textCell.appendChild(heading);
        hasText = true;
      }
    }

    // Only push a card row if it has any content
    if (img || hasText) {
      cells.push([
        img ? imgCell : '',
        hasText ? textCell : '',
      ]);
    }
  });

  // Empty-block guard
  if (cells.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-promo', cells });
  element.replaceWith(block);
}
