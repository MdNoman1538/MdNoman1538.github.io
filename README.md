# mdnoman1538.github.io

My portfolio: the projects, with real screenshots and links, and how each one was built with AI agents.

Live at **https://mdnoman1538.github.io/**

## How it's built

- Plain HTML and CSS, with no framework and no JavaScript in the browser. Dark mode follows the system setting.
- The pages are generated from `src/` by a small Node script, so the header, footer and diagrams are written once. The generated HTML is committed, and GitHub Pages serves it from `main`.
- Every claim about a project links to the file in that project's public repository that supports it.
- CI rebuilds the pages and fails if the committed HTML is stale. It then checks that every internal link, asset and anchor resolves, and that no page uses an em or en dash.

## Work on it

Needs Node 22 or later. There are no dependencies to install.

```bash
node scripts/build.mjs        # regenerate the HTML from src/
node scripts/check.mjs        # check internal links, assets, anchors and the dash rule
python3 -m http.server 8000   # preview at http://localhost:8000
```

## Layout

| Path | What it holds |
|---|---|
| `src/layout.mjs` | Page frame, navigation, footer, and the helper that links claims to evidence |
| `src/projects/` | One file per project: screenshots, links, build steps, harness and tech. `render.mjs` shows them on Home, on Projects and on the project's page |
| `src/content.mjs` | The six stages, shown on more than one page |
| `src/diagram.mjs` | A small SVG diagram builder: boxes and arrows written as data |
| `src/pages/` | One file per page |
| `assets/` | The stylesheet, the Schibsted Grotesk font and the screenshots |
| `scripts/shots.py` | Turns full-size captures into the web images. Run by hand, never in CI |
| `docs/` | Decision records (ADRs) and the devlog |
| `CLAUDE.md` | Rules for AI agents working on this site |

## License

Text and design © Md Abdullah Al Noman. The Schibsted Grotesk font is licensed under the SIL Open Font License 1.1 (`assets/fonts/OFL.txt`).
