# CLAUDE.md

Rules for AI coding agents working on this portfolio site. Humans: see [README.md](README.md).

## What this is

A static portfolio at https://mdnoman1538.github.io/. Pages are generated from `src/` by `scripts/build.mjs`, and the generated HTML is committed and served by GitHub Pages from `main`. Decisions: [docs/decisions/](docs/decisions/).

## Content rules (ADR-0002)

1. **Facts only from evidence.** Every claim about a project comes from that project's public repository (README, `docs/project-status.md`, ADRs, CI files) or from the owner. Link it with `evidence()` from `src/layout.mjs`. Never round numbers up, and never invent results.
2. **Public content only.** No phone number, no email address, no local paths, no secrets.
3. **FarmAI is an internal Chembiotech product.** Describe it only at the level of the owner's CV: purpose, role, stack and a simplified overview. No internal documents or diagrams.
4. **Plain, human language.** First person, short sentences, no buzzwords, no slogans, American spelling. No em or en dashes: `check.mjs` fails on them.
5. **Method and practice are separate claims (ADR-0003).** A statement about the method links to its stage in the AI build playbook. A statement about what a repository does links to the file. Stages 5 and 6 of the playbook have not been run end to end yet, so say so wherever the site relies on them.

6. **Screenshots are real (ADR-0004).** Each one shows the live product, or the same files that are deployed. No mockups, no error or loading states, no personal data, no admin screens of the club site. FarmAI has no screenshots.
7. **Each project page tells its own build.** Steps, harness parts and technologies come from that project's repository. A step that is not finished says so. "I decided" is only for a decision the owner made.

## Workflow rules

- Edit `src/`, never the generated HTML. A project is one file in `src/projects/`, shown on Home, on Projects and on its own page. Run `node scripts/build.mjs` and `node scripts/check.mjs` before every commit.
- GitHub Flow, as in the owner's other projects: branches named `<type>/<short-description>`, Conventional Commits with a `Changes:` section, a pull request with green CI, and the owner reads every diff before merging. Never commit to `main`; the only exception was the first version, because an empty repository has no base for a pull request.
- Ask the owner before pushing, opening or merging pull requests, or changing GitHub settings.
- Record significant decisions as ADRs in `docs/decisions/` and add a devlog entry in `docs/devlog/` for each working session.

## Commands

```bash
python3 scripts/shots.py DIR  # by hand: captures to web images (needs Pillow)
node scripts/build.mjs        # regenerate the HTML
node scripts/check.mjs        # links, assets, anchors, one h1 per page, no long dashes
python3 -m http.server 8000   # preview
```
