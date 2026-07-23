/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-feature. Base: columns.
 * This is a COLUMNS block (blocks/columns-feature/_columns-feature.json →
 * core/franklin/components/columns/v1/columns). Per field-hinting rules, Columns
 * blocks do NOT use field:* comments — cells hold default content only.
 *
 * One content row; each column = one cell. Handles two source shapes:
 *   1. te-multi-column-video: .cmp-te-multi-column-video__column-one/__column-two
 *      Each column: poster image (data-bg-image), overlay __title (heading),
 *      __description / __bottom-description (copy).
 *   2. media-bar: .media-bar-item (3-up bar). Each item: h2 heading, copy p, CTA link.
 * Source: div.te-multi-column-video.section / div.media-bar.section
 */
export default function parse(element, { document }) {
  const columnCells = [];

  // --- Shape 1: multi-column video ---
  const videoColumns = Array.from(
    element.querySelectorAll(
      '.cmp-te-multi-column-video__column-one, .cmp-te-multi-column-video__column-two',
    ),
  );

  if (videoColumns.length) {
    videoColumns.forEach((col) => {
      const cell = [];

      // Poster image lives on the video element's data-bg-image (real still),
      // not the decorative play-button glyph.
      const videoEl = col.querySelector('[data-bg-image]');
      const bg = videoEl ? videoEl.getAttribute('data-bg-image') : null;
      if (bg) {
        const img = document.createElement('img');
        img.src = bg;
        const title = col.querySelector('.cmp-te-video-overlay__title, .cmp-te-video__bottom-title');
        if (title && title.textContent.trim()) img.alt = title.textContent.trim();
        cell.push(img);
      }

      // Title → heading
      const titleEl = col.querySelector(
        '.cmp-te-video__bottom-title, .cmp-te-video-overlay__title',
      );
      if (titleEl && titleEl.textContent.trim()) {
        const h = document.createElement('h3');
        h.textContent = titleEl.textContent.trim();
        cell.push(h);
      }

      // Description copy (prefer the bottom/full description)
      const desc = col.querySelector(
        '.cmp-te-video__bottom-description, .cmp-te-video-overlay__description',
      );
      if (desc && desc.textContent.trim()) {
        Array.from(desc.children).forEach((c) => {
          if (c.textContent.trim()) cell.push(c.cloneNode(true));
        });
        if (!desc.children.length && desc.textContent.trim()) {
          const p = document.createElement('p');
          p.textContent = desc.textContent.trim();
          cell.push(p);
        }
      }

      if (cell.length) columnCells.push(cell);
    });
  }

  // --- Shape 2: media-bar (3-up) ---
  if (columnCells.length === 0) {
    const items = Array.from(element.querySelectorAll('.media-bar-item'));
    items.forEach((item) => {
      const cell = [];

      const heading = item.querySelector('h2, h3');
      if (heading && heading.textContent.trim()) {
        const h = document.createElement('h3');
        h.textContent = heading.textContent.trim();
        cell.push(h);
      }

      // Body copy — scope to the authorable media-bar copy only. A direct
      // querySelectorAll('p') would also capture Brightcove/VideoJS modal-dialog
      // chrome ("This is a modal window."), which the te-cleanup transformer only
      // strips in afterTransform (i.e. AFTER this parser runs).
      Array.from(
        item.querySelectorAll(
          '.media-bar-podcast > p, .media-bar-content > p, .media-bar-info > p',
        ),
      ).forEach((p) => {
        if (p.closest('.vjs-modal-dialog, .vjs-control-bar, .cmp-te-video__wrapper')) return;
        if (p.textContent.trim()) {
          const np = document.createElement('p');
          np.textContent = p.textContent.trim();
          cell.push(np);
        }
      });

      // CTA link
      const link = item.querySelector('a[href]');
      if (link) {
        const label = link.textContent.trim();
        if (link.href && label) {
          const a = document.createElement('a');
          a.href = link.href;
          a.textContent = label;
          const wrap = document.createElement('p');
          wrap.appendChild(a);
          cell.push(wrap);
        }
      }

      if (cell.length) columnCells.push(cell);
    });
  }

  // Empty-block guard
  if (columnCells.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  // Single content row: one cell per column (no field hints for Columns blocks).
  const cells = [columnCells];

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-feature', cells });
  element.replaceWith(block);
}
