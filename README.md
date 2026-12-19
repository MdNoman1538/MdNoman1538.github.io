# mdnoman1538.github.io

My portfolio: how I build software with AI agents, how I keep that work trustworthy, and the projects that show it.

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
| `src/content.mjs` | Content shown on more than one page, written once: the six stages and the project cards |
| `src/diagram.mjs` | A small SVG diagram builder: boxes and arrows written as data |
| `src/pages/` | One file per page |
| `assets/` | The stylesheet and the Schibsted Grotesk font |
| `docs/` | Decision records (ADRs) and the devlog |
| `CLAUDE.md` | Rules for AI agents working on this site |

## License

Text and design © Md Abdullah Al Noman. The Schibsted Grotesk font is licensed under the SIL Open Font License 1.1 (`assets/fonts/OFL.txt`).
