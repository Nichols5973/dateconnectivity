import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

export default function decorate(block) {
  // Classify each row: the one with just a picture is the background image,
  // the other holds the heading/intro/CTA text.
  [...block.children].forEach((row) => {
    const inner = row.firstElementChild || row;
    if (inner.querySelector('picture') && inner.children.length === 1) {
      row.classList.add('hero-banner-image');
    } else {
      row.classList.add('hero-banner-content');
    }
  });

  block.querySelectorAll('picture > img').forEach((img) => {
    const optimizedPic = createOptimizedPicture(img.src, img.alt, false, [{ width: '1600' }]);
    moveInstrumentation(img, optimizedPic.querySelector('img'));
    img.closest('picture').replaceWith(optimizedPic);
  });
}
