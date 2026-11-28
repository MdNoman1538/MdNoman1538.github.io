# 2026-11-28: Live links and hosting

The projects now have hosted versions, so the site links to them.

- `LIVE` in `src/layout.mjs` is the single list of hosted URLs. **A link is shown only once its URL is
  confirmed.** `null` leaves it out, following content rule 1 (facts only from evidence).
- Project cards (home, Projects) get "Try the demo", "Open the map", "See the 12-PR run" or "Visit the site".
- The facts box on each project page gets a **Live** or **Demo** row, and a **Hosting** row that links to
  the files proving it: `streamlit_app.py` and `deploy/vercel/` (Road Risk), `showcase/` (PR World),
  `export.py` and `demo/` (projectViewer). I checked that each file exists on GitHub (HTTP 200).
- The projectViewer demo shows the owner's own public repositories. That was the owner's choice,
  recorded in projectViewer's CLAUDE.md.

## Two links confirmed

The Vercel project names come from the deployment statuses on GitHub. Their default addresses
returned 200 with the right page and data: https://projectviewer-demo.vercel.app/ (its project list
is Finland-Road-Risk-Intelligence, projectViewer and bookshop) and https://pr-world-showcase.vercel.app/
(`data/index.json` 200). Still `null`: the Road Risk API (its Vercel project is named `vercel`, so the
address can't be predicted) and the Streamlit dashboard.
