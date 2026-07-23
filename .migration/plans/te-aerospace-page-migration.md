# TE.com Aerospace Page Migration Plan

## Objective
Migrate the single page **https://www.te.com/en/industries/aerospace.html** into this AEM Edge Delivery Services (crosswalk / Universal Editor) project, reproducing its content structure, blocks, and visual design.

## Project Context (detected)
- **Project type:** Crosswalk / Universal Editor (`models/`, `component-definition.json` present) — imported content will need JCR XML conversion for authoring.
- **Site:** `Nichols5973/dateconnectivity` (from `.migration/project.json`).
- **Available blocks:** hero, cards, columns, carousel, tabs, accordion, quote, table, embed, video, search, form, fragment, modal, header, footer.

## Migration Approach
Run the orchestrated single-page migration workflow: scrape → analyze structure → decide authoring/blocks → build import infrastructure → import content → convert to crosswalk XML → preview & visually validate against the original.

## Checklist

- [ ] **Confirm scope & options** with the user (see questions below) before executing
- [ ] **Scrape the page** — capture cleaned HTML, metadata, and download images from the aerospace URL
- [ ] **Analyze page structure** — identify sections, content sequences, and candidate blocks
- [ ] **Determine authoring approach** — map each sequence to default content vs. an existing/new block variant
- [ ] **Reuse or create block variants** — match against existing blocks (80% similarity) or scaffold new variants
- [ ] **Build import infrastructure** — generate page template, block parsers, and page transformers
- [ ] **Run the content import** — execute the bundled import script to produce page HTML in the content directory
- [ ] **Convert to crosswalk (JCR XML)** — run xwalk conversion so the page is Universal-Editor authorable, validating block models/field hints
- [ ] **Migrate design/styles** — extract design tokens and per-block CSS from the original site to match appearance
- [ ] **Preview & visually validate** — render locally, compare against the original, and iterate on styling/structure issues
- [ ] **Report results** — summarize migrated blocks, any new variants, and follow-ups

## Notes
- Navigation/header and footer are separate workflows and are **not** included unless requested.
- Execution requires **Execute mode**; this plan is prepared for approval first.

Before executing, I need a couple of clarifications.Updating the plan to reflect full scope (content + header + footer) with close visual matching.

# TE.com Aerospace Page Migration Plan

## Objective
Migrate **https://www.te.com/en/industries/aerospace.html** into this AEM Edge Delivery Services (crosswalk / Universal Editor) project — including page content, site navigation/header, and footer — reproducing structure, blocks, and visual design to closely match the original.

## Project Context (detected)
- **Project type:** Crosswalk / Universal Editor (`models/`, `component-definition.json` present) — imported content is converted to JCR XML for authoring.
- **Site:** `Nichols5973/dateconnectivity` (from `.migration/project.json`).
- **Available blocks:** hero, cards, columns, carousel, tabs, accordion, quote, table, embed, video, search, form, fragment, modal, header, footer.

## Scope & Fidelity (confirmed)
- **Scope:** Page content **+ header/navigation + footer**.
- **Fidelity:** Match the original closely — extract computed styles from te.com and iterate with visual comparison.

## Migration Approach
Run the orchestrated single-page migration: scrape → analyze structure → decide authoring/blocks → build import infrastructure → import content → convert to crosswalk XML → migrate design → instrument header & footer → preview and visually validate against the original, iterating until it closely matches.

## Checklist

- [ ] **Scrape the page** — capture cleaned HTML, metadata, and download images from the aerospace URL
- [ ] **Analyze page structure** — identify sections, content sequences, and candidate blocks
- [ ] **Determine authoring approach** — map each sequence to default content vs. existing/new block variant
- [ ] **Reuse or create block variants** — match against existing blocks (80% similarity) or scaffold new variants
- [ ] **Build import infrastructure** — generate page template, block parsers, and page transformers
- [ ] **Run the content import** — execute the bundled import script to produce page content
- [ ] **Convert to crosswalk (JCR XML)** — run xwalk conversion so the page is Universal-Editor authorable; validate block models/field hints
- [ ] **Migrate design/styles** — extract design tokens and per-block CSS from te.com to match appearance
- [ ] **Instrument header/navigation** — build and wire up the site nav from te.com (desktop + mobile, megamenu if present)
- [ ] **Build footer** — migrate the te.com footer (desktop + mobile) and validate structure
- [ ] **Preview & visually validate** — render locally, compare against the original, iterate on styling/structure until it closely matches
- [ ] **Report results** — summarize migrated blocks, new variants, header/footer status, and follow-ups

## Notes
- Header and footer are handled by dedicated orchestration workflows after the page content is migrated.
- Execution requires **Execute mode**; approve this plan to proceed.

The plan is ready for your approval. Once you switch to Execute mode, I'll start with scraping the aerospace page and work through the checklist.
