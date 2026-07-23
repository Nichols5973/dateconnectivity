/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-resource. Base: cards (container block).
 * Child model "card" (blocks/cards-resource/_cards-resource.json): image (reference),
 * imageAlt (collapsed), text (richtext).
 * Resource/document download list. Each doc = one row: 2 cells [image (empty), text (field:text)].
 * Text cell = doc-type label + linked document title.
 * Source: div.featured-documents.section > .featured-doc-item > a[href] (icon + __doctype + __filename).
 */
export default function parse(element, { document }) {
  const items = Array.from(element.querySelectorAll('.featured-doc-item'));

  const cells = [];

  items.forEach((item) => {
    const link = item.querySelector('a[href]');
    const href = link ? link.getAttribute('href') : null;

    const docType = item.querySelector('.featured-docs-doctype');
    const fileName = item.querySelector('.featured-docs-filename');
    const typeText = docType ? docType.textContent.trim() : '';
    const nameText = fileName
      ? fileName.textContent.trim()
      : (link ? link.textContent.trim() : '');

    if (!nameText && !typeText) return;

    // Image cell — resource items use only icon glyphs (no DAM image); keep empty
    const imgCell = '';

    // Text cell (field:text): doc-type label (paragraph) + linked title (heading)
    const textCell = document.createElement('div');
    textCell.appendChild(document.createComment(' field:text '));
    if (typeText) {
      const typeP = document.createElement('p');
      typeP.textContent = typeText;
      textCell.appendChild(typeP);
    }
    if (nameText) {
      const heading = document.createElement('h3');
      if (href) {
        const a = document.createElement('a');
        a.href = href;
        a.textContent = nameText;
        heading.appendChild(a);
      } else {
        heading.textContent = nameText;
      }
      textCell.appendChild(heading);
    }

    cells.push([imgCell, textCell]);
  });

  // Empty-block guard
  if (cells.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-resource', cells });
  element.replaceWith(block);
}
