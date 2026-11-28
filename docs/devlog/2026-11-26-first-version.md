# 2026-11-26: First version of the portfolio

## What was built

Ten pages: home, How I work, a project index, one page each for projectViewer, Finland Road Risk Intelligence, PR World, AI-Driven Development Learning and FarmAI, Experience, and a 404 page. A build script, a link checker, and a CI workflow.

## How the content was gathered

Each project's own records were read first: `CLAUDE.md`, `CONTRIBUTING.md`, the CI workflows, the ADRs, `docs/project-status.md` and the git history. Numbers on the site come from those files, and each claim links back to them. FarmAI is described only at CV level (ADR-0002).

## Design

- One typeface (Schibsted Grotesk, self-hosted), cool paper background, deep ink text, lake blue for links.
- Road-sign yellow is used for one thing only: the gates that can stop a change.
- The home page opens with the ten gates every change passes, because that workflow is the point of the site.
- Diagrams are generated SVG with a text description for screen readers. They scroll sideways on small screens instead of shrinking the text.

## Open items

- Confirm the LinkedIn address in `src/layout.mjs`.
- After the first push, check that GitHub Pages serves the site from `main`.
