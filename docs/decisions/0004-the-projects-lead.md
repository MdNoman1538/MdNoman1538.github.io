# ADR-0004: The projects lead, and each tells how it was built

- **Status:** Proposed (the owner accepts it by merging the pull request)
- **Date:** 2027-01-02

## Context

Version 2 opened with the method and its controls. The owner asked to change that: show the projects first, with actual screenshots and links. Each project was built differently, so that story belongs on the project's own page. He also asked for each app's own AI playbook, its harness and its technologies, in sections that open and close.

## Options considered

1. **Add screenshots to the version 2 pages.** Small, but the method would still come first.
2. **Projects first, one page template fed by one data file per project.** The method stays on its own page and in a short section on Home.
3. **A separate playbook page per project.** More room, but twice as many pages, and the build story would be a click away from the app it explains.

## Decision

Option 2.

- **Home** shows seven cards with real screenshots, the steps each build went through, and the links. The method follows in short.
- **A project page** goes from the live link and screenshots to what the app does, then how it was built: playbook (open), harness and tech (closed). Deep detail is closed, limits are always open.
- **The steps are the project's own,** not forced into the six stages of the playbook. Method and practice stay separate claims (ADR-0003).
- **Open and close is the browser's own `<details>`,** so the site still has no JavaScript (ADR-0001).
- **Screenshots** are WebP in two or three widths. `scripts/check.mjs` fails on a missing description, a missing size or a file that is too heavy.
- **FarmAI** is an internal product (ADR-0002), so a simplified diagram takes the place of a screenshot.

## Consequences

- A new project is one file in `src/projects/` and a set of captures.
- Screenshots go stale when an app changes. Take them again with the change that matters.
- `scripts/shots.py` needs Pillow. It is run by hand, so the build keeps no dependencies.
- The repository grows by about 4 MB.
