/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-experts. Base: cards (container block).
 * Child model "card" (blocks/cards-experts/_cards-experts.json): image (reference),
 * imageAlt (collapsed), text (richtext).
 * People bio cards. Each expert = one row: 2 cells [portrait (field:image), text (field:text)].
 * Text cell = name (heading) + role + bio richtext (+ links).
 * Source: div.bio-container.section > .bio.section (each = one person):
 *   .bio-large-card: .bio-image img, h3.bio-grid-name, p.bio-grid-title, .bio-grid-download a
 *   .bio-grid-large: .bio-columns (expanded bio)
 */
export default function parse(element, { document }) {
  const people = Array.from(element.querySelectorAll('.bio.section'));

  const cells = [];

  people.forEach((person) => {
    // Portrait image
    const img = person.querySelector('.bio-image img, img');

    // Name + role
    const name = person.querySelector('h3.bio-grid-name, .bio-grid-name, h3');
    const role = person.querySelector('p.bio-grid-title, .bio-grid-title');

    // Expanded bio content (paragraphs, lists, links) — innermost richtext wrapper
    const bio = person.querySelector('.bio-columns')
      || person.querySelector('.bio-large-content');

    // "Download bio" link from the small card
    const dlLink = person.querySelector('.bio-grid-download a[href]');

    const nameText = name ? name.textContent.trim() : '';
    const roleText = role ? role.textContent.trim() : '';

    if (!nameText && !img && !bio) return;

    // Image cell (field:image)
    const imgCell = document.createElement('div');
    if (img) {
      imgCell.appendChild(document.createComment(' field:image '));
      imgCell.appendChild(img);
    }

    // Text cell (field:text): name heading, role, bio, download link
    const textCell = document.createElement('div');
    textCell.appendChild(document.createComment(' field:text '));
    if (nameText) {
      const h = document.createElement('h3');
      h.textContent = nameText;
      textCell.appendChild(h);
    }
    if (roleText) {
      const p = document.createElement('p');
      p.textContent = roleText;
      textCell.appendChild(p);
    }
    if (bio) {
      // Unwrap the bio container: move its element children directly into the
      // cell, preserving richtext (paragraphs, lists, links).
      Array.from(bio.children).forEach((child) => {
        if (child.textContent.trim() || child.querySelector('a,img,li')) {
          textCell.appendChild(child.cloneNode(true));
        }
      });
    }
    if (dlLink) {
      const label = dlLink.textContent.trim();
      if (dlLink.href && label) {
        const a = document.createElement('a');
        a.href = dlLink.href;
        a.textContent = label;
        const wrap = document.createElement('p');
        wrap.appendChild(a);
        textCell.appendChild(wrap);
      }
    }

    cells.push([img ? imgCell : '', textCell]);
  });

  // Empty-block guard
  if (cells.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-experts', cells });
  element.replaceWith(block);
}
