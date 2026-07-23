export default function decorate(block) {
  const rows = [...block.children];

  // Row 1 = image, Row 2 = text content (per authored table structure)
  const [imageRow, contentRow] = rows;

  if (imageRow) {
    imageRow.classList.add('hero-banner-image');
    const pic = imageRow.querySelector('picture');
    // Unwrap the <p> EDS places around the bare image so it can be positioned.
    if (pic && pic.parentElement.tagName === 'P') {
      const p = pic.parentElement;
      p.replaceWith(pic);
    }
  }

  if (contentRow) {
    contentRow.classList.add('hero-banner-content');
    const inner = contentRow.querySelector(':scope > div') || contentRow;
    inner.classList.add('hero-banner-copy');
  }

  // Distinguish the two visual patterns:
  //  - "overlay": full-bleed photo with a coloured panel + heading over it (top hero)
  //  - "strip": light two-column CTA bar with no heading (bottom interrupter)
  const hasHeading = block.querySelector('h1, h2, h3, h4, h5, h6');
  block.classList.add(hasHeading ? 'overlay' : 'strip');
}
