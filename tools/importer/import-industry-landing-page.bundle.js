/* eslint-disable */
var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-industry-landing-page.js
  var import_industry_landing_page_exports = {};
  __export(import_industry_landing_page_exports, {
    default: () => import_industry_landing_page_default
  });

  // tools/importer/parsers/hero-banner.js
  function parse(element, { document }) {
    const image = element.querySelector(
      ".cmp-interrupter-bar__image img, .container > img, img"
    );
    const contentEls = [];
    const headings = Array.from(
      element.querySelectorAll(
        ".hero-copy h2, .hero-copy h3, .hero-copy h1, .cmp-interrupter-bar__heading"
      )
    ).filter((h) => h.textContent.trim());
    const paras = Array.from(
      element.querySelectorAll(".hero-copy p, .cmp-interrupter-bar__content p")
    ).filter((p) => p.textContent.trim());
    const ctaLinks = Array.from(
      element.querySelectorAll(
        ".cta-container a[href], .cmp-interrupter-bar__cta a[href], a.cta[href], a.te-cta-button[href]"
      )
    );
    contentEls.push(...headings);
    contentEls.push(...paras);
    ctaLinks.forEach((a) => {
      const label = (a.textContent || "").trim();
      if (a.href && label) {
        const link = document.createElement("a");
        link.href = a.href;
        link.textContent = label;
        const wrap = document.createElement("p");
        wrap.appendChild(link);
        contentEls.push(wrap);
      }
    });
    if (!image && contentEls.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [];
    if (image) {
      const imgCell = document.createElement("div");
      imgCell.appendChild(document.createComment(" field:image "));
      imgCell.appendChild(image);
      cells.push([imgCell]);
    } else {
      cells.push([""]);
    }
    const textCell = document.createElement("div");
    textCell.appendChild(document.createComment(" field:text "));
    contentEls.forEach((el) => textCell.appendChild(el));
    cells.push([textCell]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-banner", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero-callout.js
  function parse2(element, { document }) {
    const image = element.querySelector(
      ".cmp-featured-alert__image img, .container > img, img"
    );
    const contentEls = [];
    const copy = Array.from(
      element.querySelectorAll(
        ".cmp-featured-alert__copy, .cmp-featured-alert__heading, h1, h2, h3"
      )
    ).filter((el) => el.textContent.trim());
    const paras = Array.from(
      element.querySelectorAll(".cmp-featured-alert__content p")
    ).filter((p) => p.textContent.trim());
    const ctaLinks = Array.from(
      element.querySelectorAll(".cmp-featured-alert__cta[href], a.cta[href], a.te-cta-button[href]")
    );
    copy.forEach((el, i) => {
      if (el.tagName === "DIV" && i === 0) {
        const h = document.createElement("h2");
        h.textContent = el.textContent.trim();
        contentEls.push(h);
      } else {
        contentEls.push(el);
      }
    });
    contentEls.push(...paras);
    ctaLinks.forEach((a) => {
      const label = (a.textContent || "").trim();
      if (a.href && label) {
        const link = document.createElement("a");
        link.href = a.href;
        link.textContent = label;
        const wrap = document.createElement("p");
        wrap.appendChild(link);
        contentEls.push(wrap);
      }
    });
    if (!image && contentEls.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [];
    if (image) {
      const imgCell = document.createElement("div");
      imgCell.appendChild(document.createComment(" field:image "));
      imgCell.appendChild(image);
      cells.push([imgCell]);
    } else {
      cells.push([""]);
    }
    const textCell = document.createElement("div");
    textCell.appendChild(document.createComment(" field:text "));
    contentEls.forEach((el) => textCell.appendChild(el));
    cells.push([textCell]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-callout", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-promo.js
  function parse3(element, { document }) {
    let cards = Array.from(element.querySelectorAll(".bio-large-card"));
    let format = "bio";
    if (cards.length === 0) {
      const tePromos = Array.from(element.querySelectorAll(".te-promo"));
      if (tePromos.length) {
        cards = tePromos;
        format = "te-promo";
      } else {
        cards = Array.from(element.querySelectorAll(".bio-grid-small, .compact-product-promo"));
      }
    }
    const cells = [];
    cards.forEach((card) => {
      const link = card.querySelector("a[href]");
      const href = link ? link.getAttribute("href") : null;
      const img = card.querySelector(".bio-image img, .promo-media img, img");
      const imgCell = document.createElement("div");
      if (img) {
        imgCell.appendChild(document.createComment(" field:image "));
        imgCell.appendChild(img);
      }
      const textCell = document.createElement("div");
      let hasText = false;
      if (format === "te-promo") {
        const category = card.querySelector(".content-type");
        const titleEl = card.querySelector(".promo-content-title");
        const descEls = Array.from(card.querySelectorAll(".content-wrapper > p")).filter((p) => !p.classList.contains("content-type") && !p.classList.contains("promo-content-title"));
        const titleText = titleEl ? titleEl.textContent.trim() : "";
        const categoryText = category ? category.textContent.trim() : "";
        if (categoryText || titleText || descEls.length) {
          textCell.appendChild(document.createComment(" field:text "));
          if (categoryText) {
            const p = document.createElement("p");
            p.textContent = categoryText;
            textCell.appendChild(p);
          }
          if (titleText) {
            const heading = document.createElement("h3");
            if (href) {
              const a = document.createElement("a");
              a.href = href;
              a.textContent = titleText;
              heading.appendChild(a);
            } else {
              heading.textContent = titleText;
            }
            textCell.appendChild(heading);
          }
          descEls.forEach((p) => {
            const para = document.createElement("p");
            para.textContent = p.textContent.trim();
            if (para.textContent) textCell.appendChild(para);
          });
          hasText = true;
        }
      } else {
        const titleEl = card.querySelector(".bio-grid-name, h3, h2, p");
        const titleText = titleEl ? titleEl.textContent.trim() : "";
        if (titleText) {
          textCell.appendChild(document.createComment(" field:text "));
          const heading = document.createElement("h3");
          if (href) {
            const a = document.createElement("a");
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
      if (img || hasText) {
        cells.push([
          img ? imgCell : "",
          hasText ? textCell : ""
        ]);
      }
    });
    if (cells.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-promo", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-resource.js
  function parse4(element, { document }) {
    const items = Array.from(element.querySelectorAll(".featured-doc-item"));
    const cells = [];
    items.forEach((item) => {
      const link = item.querySelector("a[href]");
      const href = link ? link.getAttribute("href") : null;
      const docType = item.querySelector(".featured-docs-doctype");
      const fileName = item.querySelector(".featured-docs-filename");
      const typeText = docType ? docType.textContent.trim() : "";
      const nameText = fileName ? fileName.textContent.trim() : link ? link.textContent.trim() : "";
      if (!nameText && !typeText) return;
      const imgCell = "";
      const textCell = document.createElement("div");
      textCell.appendChild(document.createComment(" field:text "));
      if (typeText) {
        const typeP = document.createElement("p");
        typeP.textContent = typeText;
        textCell.appendChild(typeP);
      }
      if (nameText) {
        const heading = document.createElement("h3");
        if (href) {
          const a = document.createElement("a");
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
    if (cells.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-resource", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-experts.js
  function parse5(element, { document }) {
    const people = Array.from(element.querySelectorAll(".bio.section"));
    const cells = [];
    people.forEach((person) => {
      const img = person.querySelector(".bio-image img, img");
      const name = person.querySelector("h3.bio-grid-name, .bio-grid-name, h3");
      const role = person.querySelector("p.bio-grid-title, .bio-grid-title");
      const bio = person.querySelector(".bio-columns") || person.querySelector(".bio-large-content");
      const dlLink = person.querySelector(".bio-grid-download a[href]");
      const nameText = name ? name.textContent.trim() : "";
      const roleText = role ? role.textContent.trim() : "";
      if (!nameText && !img && !bio) return;
      const imgCell = document.createElement("div");
      if (img) {
        imgCell.appendChild(document.createComment(" field:image "));
        imgCell.appendChild(img);
      }
      const textCell = document.createElement("div");
      textCell.appendChild(document.createComment(" field:text "));
      if (nameText) {
        const h = document.createElement("h3");
        h.textContent = nameText;
        textCell.appendChild(h);
      }
      if (roleText) {
        const p = document.createElement("p");
        p.textContent = roleText;
        textCell.appendChild(p);
      }
      if (bio) {
        Array.from(bio.children).forEach((child) => {
          if (child.textContent.trim() || child.querySelector("a,img,li")) {
            textCell.appendChild(child.cloneNode(true));
          }
        });
      }
      if (dlLink) {
        const label = dlLink.textContent.trim();
        if (dlLink.href && label) {
          const a = document.createElement("a");
          a.href = dlLink.href;
          a.textContent = label;
          const wrap = document.createElement("p");
          wrap.appendChild(a);
          textCell.appendChild(wrap);
        }
      }
      cells.push([img ? imgCell : "", textCell]);
    });
    if (cells.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-experts", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-feature.js
  function parse6(element, { document }) {
    const columnCells = [];
    const videoColumns = Array.from(
      element.querySelectorAll(
        ".cmp-te-multi-column-video__column-one, .cmp-te-multi-column-video__column-two"
      )
    );
    if (videoColumns.length) {
      videoColumns.forEach((col) => {
        const cell = [];
        const videoEl = col.querySelector("[data-bg-image]");
        const bg = videoEl ? videoEl.getAttribute("data-bg-image") : null;
        if (bg) {
          const img = document.createElement("img");
          img.src = bg;
          const title = col.querySelector(".cmp-te-video-overlay__title, .cmp-te-video__bottom-title");
          if (title && title.textContent.trim()) img.alt = title.textContent.trim();
          cell.push(img);
        }
        const titleEl = col.querySelector(
          ".cmp-te-video__bottom-title, .cmp-te-video-overlay__title"
        );
        if (titleEl && titleEl.textContent.trim()) {
          const h = document.createElement("h3");
          h.textContent = titleEl.textContent.trim();
          cell.push(h);
        }
        const desc = col.querySelector(
          ".cmp-te-video__bottom-description, .cmp-te-video-overlay__description"
        );
        if (desc && desc.textContent.trim()) {
          Array.from(desc.children).forEach((c) => {
            if (c.textContent.trim()) cell.push(c.cloneNode(true));
          });
          if (!desc.children.length && desc.textContent.trim()) {
            const p = document.createElement("p");
            p.textContent = desc.textContent.trim();
            cell.push(p);
          }
        }
        if (cell.length) columnCells.push(cell);
      });
    }
    if (columnCells.length === 0) {
      const items = Array.from(element.querySelectorAll(".media-bar-item"));
      items.forEach((item) => {
        const cell = [];
        const heading = item.querySelector("h2, h3");
        if (heading && heading.textContent.trim()) {
          const h = document.createElement("h3");
          h.textContent = heading.textContent.trim();
          cell.push(h);
        }
        Array.from(
          item.querySelectorAll(
            ".media-bar-podcast > p, .media-bar-content > p, .media-bar-info > p"
          )
        ).forEach((p) => {
          if (p.closest(".vjs-modal-dialog, .vjs-control-bar, .cmp-te-video__wrapper")) return;
          if (p.textContent.trim()) {
            const np = document.createElement("p");
            np.textContent = p.textContent.trim();
            cell.push(np);
          }
        });
        const link = item.querySelector("a[href]");
        if (link) {
          const label = link.textContent.trim();
          if (link.href && label) {
            const a = document.createElement("a");
            a.href = link.href;
            a.textContent = label;
            const wrap = document.createElement("p");
            wrap.appendChild(a);
            cell.push(wrap);
          }
        }
        if (cell.length) columnCells.push(cell);
      });
    }
    if (columnCells.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [columnCells];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-feature", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/te-cleanup.js
  var TransformHook = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  var BLOCK_SECTION_SELECTORS = [
    "div.hero-story.section",
    "div.interrupter-bar.section",
    "div.featured-alert.section",
    "div.featured-documents.section",
    "div.te-multi-column-video.section",
    "div.media-bar.section",
    "div.bio-container.section"
    // Top-level product/promo card grids (S3, S4, S9). The nested product wrapper
    // inside S9 is intentionally NOT hoisted as a block — its 10 tiles stay with
    // the S9 container; only the buried sibling-sections (above) are hoisted out.
  ];
  function transform(hookName, element, payload) {
    if (hookName === TransformHook.beforeTransform) {
      let topLevelAnchor = function(el) {
        let cur = el;
        while (cur && cur.parentElement && !cur.parentElement.classList.contains("promo-grid-content-top")) {
          cur = cur.parentElement;
        }
        return cur && cur.parentElement ? cur : null;
      };
      const doc = payload && payload.document || element.ownerDocument;
      const main = element.querySelector("div.industry-landing-page-content");
      if (main) {
        const pageH1 = element.querySelector("div.te-simple-header h1") || element.querySelector("#te-body > div.te-simple-header h1");
        const h1Clone = pageH1 ? pageH1.cloneNode(true) : null;
        element.appendChild(main);
        [...element.children].forEach((child) => {
          if (child !== main) child.remove();
        });
        if (h1Clone) element.insertBefore(h1Clone, main);
      } else {
        WebImporter.DOMUtils.remove(element, [
          "div.top-nav",
          "div.te-simple-header",
          "header",
          "nav",
          "footer",
          "div.footer-wrapper",
          "#te-disclaimer",
          "#genesys-thirdparty",
          "#genesys-messenger",
          "#consent_blackbar",
          "div.trustarc-banner-container"
        ]);
      }
      const container = element.querySelector("div.industry-landing-page-content") || element;
      const allBlocks = [...container.querySelectorAll(BLOCK_SECTION_SELECTORS.join(","))];
      let buried = allBlocks.filter((el) => el.parentElement && el.parentElement.closest("div.compact-product-promo-container.section"));
      buried = buried.filter((el) => !buried.some((other) => other !== el && other.contains(el)));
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
          const contentWell = container.querySelector("div.content-well") || container;
          buried.forEach((el) => contentWell.appendChild(el));
        }
      }
      const wrappers = [...container.querySelectorAll("div.compact-product-promo-container.section")];
      wrappers.forEach((w) => {
        const hasBlock = w.querySelector(BLOCK_SECTION_SELECTORS.join(","));
        const hasTileImage = w.querySelector("div.compact-product-promo img, img");
        if (!hasBlock && !hasTileImage) w.remove();
      });
      WebImporter.DOMUtils.remove(element, [
        'div.background-mask[role="presentation"]',
        'div[style*="clear:both"]'
      ]);
    }
    if (hookName === TransformHook.afterTransform) {
      WebImporter.DOMUtils.remove(element, [
        "div.vjs-control-bar",
        "div.vjs-modal-dialog",
        "div.vjs-player-info-modal",
        "div.vjs-error-display",
        "div.vjs-text-track-display",
        "div.vjs-poster",
        "div.vjs-loading-spinner",
        "div.vjs-menu",
        "button.vjs-big-play-button",
        "video",
        "video-js",
        "source",
        "select",
        "button",
        "fieldset",
        "legend"
      ]);
      WebImporter.DOMUtils.remove(element, [
        'i.icon[role="presentation"]',
        "i.fal",
        "i.fa"
      ]);
      WebImporter.DOMUtils.remove(element, [
        'div[style*="clear:both"]'
      ]);
    }
  }

  // tools/importer/image-map.json
  var image_map_default = {
    "https://www.te.com/content/dam/te-com/images/aerospace-defense-and-marine/aerospace/global/story-hero-rendition/aeroplane-1024x400.jpg/jcr:content/renditions/hero-story.jpg": "d3a02cfbbb7c.jpg",
    "https://www.te.com/content/dam/te-com/images/aerospace-defense-and-marine/aerospace/global/story-hero-rendition/wide-body-narrow-body-page-hero-1024x400.jpg/jcr:content/renditions/compact-promo-grid.jpg": "be36b5b0b62a.jpg",
    "https://www.te.com/content/dam/te-com/images/aerospace-defense-and-marine/aerospace/global/story-hero-rendition/business-jet-hero-1024x400.jpg/jcr:content/renditions/compact-promo-grid.jpg": "acf714923f1d.jpg",
    "https://www.te.com/content/dam/te-com/images/aerospace-defense-and-marine/aerospace/global/story-hero-rendition/evtol-hero-image-470x445.jpg": "26e62f160d71.jpg",
    "https://www.te.com/content/dam/te-com/images/aerospace-defense-and-marine/aerospace/global/story-hero-rendition/high-power-1024x400.jpg": "61a699694508.jpg",
    "https://www.te.com/content/dam/te-com/images/aerospace-defense-and-marine/aerospace/global/story-hero-rendition/banner-1024x400.jpg/jcr:content/renditions/compact-promo-grid.jpg": "106c4b4ea41b.jpg",
    "https://www.te.com/content/dam/te-com/images/aerospace-defense-and-marine/aerospace/global/story-hero-rendition/embedded-computing-1024x400.jpg/jcr:content/renditions/compact-promo-grid.jpg": "31637c24ef0e.jpg",
    "https://www.te.com/content/dam/te-com/images/aerospace-defense-and-marine/aerospace/global/promo-pictures/adm-copalum-140x100.jpg": "c62b568ae3d6.jpg",
    "https://www.te.com/content/dam/te-com/images/aerospace-defense-and-marine/defense/global/products/multicore-cable-140x100.jpg": "9e110c98cc69.jpg",
    "https://www.te.com/content/dam/te-com/images/automotive/global/product-hero-rendition/auto-relays-micro-470x445.jpg/jcr:content/renditions/compact-promo-grid.jpg": "fb5508ec857d.jpg",
    "https://www.te.com/content/dam/te-com/images/aerospace-defense-and-marine/marine/global/product-hero-rendition/polamco-hero.jpg/jcr:content/renditions/compact-promo-grid.jpg": "18c06182ef31.jpg",
    "https://www.te.com/content/dam/te-com/images/aerospace-defense-and-marine/aerospace/global/promo-pictures/rf-cable-assemblies-140x100.jpg": "d49b19a0390e.jpg",
    "https://www.te.com/content/dam/te-com/images/aerospace-defense-and-marine/defense/global/products/fiber-optic-connectors-140x100.jpg": "9754442823c4.jpg",
    "https://www.te.com/content/dam/te-com/images/aerospace-defense-and-marine/aerospace/global/product-hero-rendition/DEUTSCH-hero-renditon/deutsch-dmc-m-connectors.jpg/jcr:content/renditions/compact-promo-grid.jpg": "6af480cb3de0.jpg",
    "https://www.te.com/content/dam/te-com/images/aerospace-defense-and-marine/aerospace/global/products/multigig-rt-140x100.jpg": "66d8436940c0.jpg",
    "https://www.te.com/content/dam/te-com/images/sensors/global/products/sensors-promo-140x100.jpg": "b85a239c9999.jpg",
    "https://www.te.com/content/dam/te-com/images/performance-material/global/product-hero-rendition-470-445/emi-shielding-470x445.png": "4d63d4c2e12b.png",
    "https://www.te.com/content/dam/te-com/images/corporate/marketing/global/image-row/martin-cullen-220-153.jpg": "cecd304146f0.jpg",
    "https://www.te.com/content/dam/te-com/images/corporate/marketing/global/author-driven/engineering-fellows/matt-mcalonis-220x153.jpg": "4f0cbcb992b6.jpg",
    "https://www.te.com/content/dam/te-com/images/corporate/marketing/global/image-row/mark-benton-220x153.jpg": "ce2023ac1db7.jpg",
    "https://www.te.com/content/dam/te-com/images/corporate/marketing/global/image-row/robert-moore-220x153.jpg": "bda07afbde93.jpg",
    "https://www.te.com/content/dam/te-com/images/corporate/marketing/global/image-row/mike-walmsley-220x153.jpg": "2eeb4bf1990c.jpg",
    "https://www.te.com/content/dam/te-com/images/aerospace-defense-and-marine/aerospace/global/Marketing-Hero-Rendition-1024x400/adm-paris-air-show-2025-promo-listing-1024x400.jpg/jcr:content/renditions/promo-medium.jpg": "bf94f1b7e0cb.jpg",
    "https://www.te.com/content/dam/te-com/images/aerospace-defense-and-marine/aerospace/global/story-hero-rendition/master-image-commercial-aerospace.jpg/jcr:content/renditions/promo-medium.jpg": "76526a83a0ca.jpg",
    "https://www.te.com/content/dam/te-com/images/aerospace-defense-and-marine/aerospace/global/story-hero-rendition/dmc-m-hero-1024x400.jpg/jcr:content/renditions/promo-medium.jpg": "136cdcfe4b76.jpg",
    "https://www.te.com/content/dam/te-com/images/aerospace-defense-and-marine/aerospace/global/image-row/aeroplane-375x250.jpg/jcr:content/renditions/cq5dam.web.1280.1280.jpeg": "2311351dcc51.jpg",
    "https://www.te.com/content/dam/te-com/images/video-hero-rendition/industrial/Aerospace,Defense,Marine/pas-2019-connected-aircraft-story.jpg.img.png/jcr:content/renditions/cq5dam.web.1280.1280.png": "6fc869d123da.png",
    "https://www.te.com/content/dam/te-com/images/video-hero-rendition/adm-video-thumbnail-making-aviation-smarter-with-sensors-new-620x363.jpg.img.png/jcr:content/renditions/cq5dam.web.1280.1280.png": "428cb4de7d7f.png",
    "https://www.te.com/content/dam/te-com/images/video-hero-rendition/adm-spe-video-hero-620x363.jpg.img.png/jcr:content/renditions/cq5dam.web.1280.1280.png": "c3ac691f7f6f.png",
    "https://www.te.com/content/dam/te-com/images/video-hero-rendition/minimrp-video-hero.jpg.img.png/jcr:content/renditions/cq5dam.web.1280.1280.png": "b48b67c53573.png",
    "https://www.te.com/_TEincludes/ver/1698/v2/images/ecc-untold-play-overlay.png": "7a99616c2ec0.png",
    "https://www.te.com/content/dam/te-com/images/aerospace-defense-and-marine/aerospace/global/story-hero-rendition/aeroplane-1024x400.jpg": "d3a02cfbbb7c.jpg"
  };

  // tools/importer/import-industry-landing-page.js
  function localizeImages(main) {
    main.querySelectorAll("img[src]").forEach((img) => {
      const clean = (img.getAttribute("src") || "").split("?")[0];
      const local = image_map_default[clean];
      if (local) {
        img.setAttribute("src", `./images/${local}`);
        img.removeAttribute("srcset");
      }
    });
  }
  var parsers = {
    "hero-banner": parse,
    "hero-callout": parse2,
    "cards-promo": parse3,
    "cards-resource": parse4,
    "cards-experts": parse5,
    "columns-feature": parse6
  };
  var transformers = [
    transform
  ];
  var PAGE_TEMPLATE = {
    name: "industry-landing-page",
    description: "TE.com industry landing page (aerospace) with hero banner, intro copy, application/product category card grids, brochure/whitepaper resource links, video features, expert contacts, and an insights/related content card grid.",
    urls: [
      "https://www.te.com/en/industries/aerospace.html"
    ],
    blocks: [
      {
        name: "hero-banner",
        instances: [
          "div.hero-container.editorial-parsys > div.hero-story.section",
          "div.promo-grid-content-bottom.editorial-parsys > div.interrupter-bar.section"
        ]
      },
      {
        name: "hero-callout",
        instances: [
          "div.featured-alert.section"
        ]
      },
      {
        name: "cards-promo",
        instances: [
          "div.promo-grid-content-top.editorial-parsys > div.compact-product-promo-container.section",
          "div.promo-grid-container.editorial-parsys"
        ]
      },
      {
        name: "cards-resource",
        instances: [
          "div.promo-grid-content-top.editorial-parsys > div.featured-documents.section"
        ]
      },
      {
        name: "cards-experts",
        instances: [
          "div.promo-grid-content-top.editorial-parsys > div.bio-container.section"
        ]
      },
      {
        name: "columns-feature",
        instances: [
          "div.te-multi-column-video.section",
          "div.media-bar.section"
        ]
      }
    ],
    sections: [
      {
        id: "S11",
        name: "Innovation Podcast Whitepaper Featured Story 3-up feature",
        selector: "div.media-bar.section",
        style: "dark",
        blocks: ["columns-feature"],
        defaultContent: []
      }
    ]
  };
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), {
      template: PAGE_TEMPLATE
    });
    transformers.forEach((transformerFn) => {
      try {
        transformerFn.call(null, hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
  function findBlocksOnPage(document, template) {
    const pageBlocks = [];
    const seen = /* @__PURE__ */ new Set();
    template.blocks.forEach((blockDef) => {
      blockDef.instances.forEach((selector) => {
        const elements = document.querySelectorAll(selector);
        if (elements.length === 0) {
          console.warn(`Block "${blockDef.name}" selector not found: ${selector}`);
        }
        elements.forEach((element) => {
          if (seen.has(element)) return;
          seen.add(element);
          pageBlocks.push({
            name: blockDef.name,
            selector,
            element,
            section: blockDef.section || null
          });
        });
      });
    });
    console.log(`Found ${pageBlocks.length} block instances on page`);
    return pageBlocks;
  }
  var import_industry_landing_page_default = {
    transform: (payload) => {
      const {
        document,
        url,
        html,
        params
      } = payload;
      const main = document.body;
      executeTransformers("beforeTransform", main, payload);
      const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);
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
      executeTransformers("afterTransform", main, payload);
      const hr = document.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      localizeImages(main);
      const path = WebImporter.FileUtils.sanitizePath(
        new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "")
      );
      return [{
        element: main,
        path,
        report: {
          title: document.title,
          template: PAGE_TEMPLATE.name,
          blocks: pageBlocks.map((b) => b.name)
        }
      }];
    }
  };
  return __toCommonJS(import_industry_landing_page_exports);
})();
