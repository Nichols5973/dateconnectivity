# TE.com Aerospace — Restore Brand Styling & Fix Blue Text

## Problem
The workspace was reset to the default EDS boilerplate. The custom TE design work is gone:
- **Links render blue** (`--link-color: #3b63fb`) — this is why "Need Help", "Chat", the language selector, and all card headline links appear blue.
- **Headings** use the default (dark grey, Roboto Condensed) rather than TE navy/Avenir.
- **No `brand.css`**; `styles.css`, `header.css`, `footer.css` are all boilerplate.
- The **6 custom block CSS files** (hero-banner, hero-callout, cards-promo, cards-resource, cards-experts, columns-feature) no longer exist.

The content HTML, `nav.plain.html`, and `footer.plain.html` fragments are all intact — only the styling layer needs rebuilding.

## Confirmed scope
**Full TE design restore** — recreate the brand system, fix colors, re-brand header + footer, and restore all block styling so the page matches te.com again. User approved proceeding.

## TE brand tokens (to re-establish)
- Body font **Hind**; heading font **Avenir** (system fallback)
- `--text-color` grey `#666`; `--heading-color` navy `#2e4957`
- `--link-color` `#007bc1`; `--link-hover-color` cyan `#3db7e4`
- `--te-navy #2e4957`, `--te-cyan #3db7e4`, `--te-orange #ff6200`, `--light-color #f0f2f3`

## Checklist

- [ ] **Recreate `styles/brand.css`** with TE color/font/spacing tokens and `@import` it at the top of `styles.css`
- [ ] **Fix `styles/styles.css`** — override boilerplate `:root` colors (kill the `#3b63fb` blue), set links to TE navy/cyan, headings to navy Avenir (h2 uppercase, bold weights), body font Hind, TE cyan pill buttons, and `.section.dark` variant
- [ ] **Load TE fonts** — add Hind (Google Fonts) `<link>` to `head.html`
- [ ] **Re-brand `blocks/header/header.css`** — restore 4-section layout (utility bar + brand + nav + tools), navy text, reset EDS auto-`.button` pills in utility/tools back to plain links (the specific cause of blue "Need Help/Chat/language"), horizontal utility-bar spacing
- [ ] **Update `blocks/header/header.js`** — restore 4-section class mapping (`utility, brand, sections, tools`) and `/content/nav` fragment path
- [ ] **Re-brand `blocks/footer/footer.css`** — navy footer, white headings, light-grey links, 4-column layout; confirm `footer.js` uses `/content/footer` path
- [ ] **Restore the 6 block CSS files** — `hero-banner`, `hero-callout`, `cards-promo`, `cards-resource`, `cards-experts`, `columns-feature` (card grids, navy titles → cyan hover, dark media-bar, expert grid, hero banners). Also restore any missing block JS/model files if absent.
- [ ] **Verify block variants exist** — check `blocks/hero-banner/…` etc. still have JS + `_*.json`; recreate if the reset removed them
- [ ] **Lint** — `stylelint` on all touched CSS and `eslint` on header/footer JS, fix issues
- [ ] **Visual verification** — render the page in preview at desktop width; confirm no blue links/headlines, header utility bar and nav are navy, footer is navy 4-column, all blocks styled

## Notes
- Root cause of the reported blue: boilerplate `--link-color: #3b63fb` applied to all `<a>` (utility links + card `<h3><a>` headlines), plus EDS auto-decorating utility/tools links as blue pill buttons.
- **Execution requires Execute mode.** This plan is approved and ready to run — switch to Execute mode to begin the restore.
