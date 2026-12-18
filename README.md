# ALiF ecosystem website

ALiF Standard v2.0 is the stable edition at [Zary Lab](https://alifstandard.zarylab.net/). The [production build](_zarylab/README.md) uses the same Markdown as the legacy GitHub Pages site on `main`. Publish the Zary Lab build separately after updating the sources.

## Structure

- `index.html`: the ALiF 2.0 Ecosystem Map (home page). Items with a detail page are links.
- `_layouts/item.html`: the shared template for every detail page.
- `assets/css/pages.css`, `assets/js/theme.js`: styles and the light/dark theme switch for detail pages.
- Detail pages (Markdown with a front matter header):
  - `standard/`: the Standard, v2.0 release notes, levels, conformance, Data Literacy First, Learning Conditions Statement
  - `standard/components/`: the five components and their sub-competencies
  - `companions/`: Implementation Pathway Model, Institutional Adoption Guide
  - `governance/`: Versioning and Review Policy
  - `instruments/`: ALiF self-assessment questionnaire

## Editing a page

Open the page's `.md` file on GitHub, click the pencil icon, edit, and commit to `main`. The header fields at the top (`status_label`, `version`, `v2_note`, `related`) control the status box, the ALiF 2.0 note and the related links.

## Rules

- Reader URLs stay stable. Structured data lives under `/data/v2.0/` so platforms can choose an edition.
- Self-assessment item wording is not published.
- The legacy document download switch stays off. The Zary Lab site exports only public competency text under the [published license](https://alifstandard.zarylab.net/governance/architecture-document/#licensing). The pilot record is generated locally in the browser.
- Cite external sources by name when comparing frameworks. Do not imply institutional adoption or endorsement.
