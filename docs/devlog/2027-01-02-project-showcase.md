# 2027-01-02: The projects lead

The owner asked to turn the portfolio from "how I build" into a showcase of the projects, with real screenshots and links, and with each app's own build story on its page. Decision: [ADR-0004](../decisions/0004-the-projects-lead.md).

## Where the screenshots come from

- **Live pages:** the club website and the Road Risk dashboard.
- **The files that are deployed, served locally:** PR World, projectViewer, the learning site and the playbook.
- **FarmAI:** none. It is an internal product.

## Where the build stories come from

Devlogs, decision records, CLAUDE.md and CI files of each repository. The club website's repository is private, so its page has no links to files.

## Worth remembering

- The Road Risk dashboard sleeps when nobody uses it. The first visit can take a minute, and its page says so. Its hosting was listed as Streamlit Community Cloud. The link the owner uses is on Render.
- The live PR World run has three planted bugs (`answer_key.yaml`), not eight. Eight belonged to an earlier key, and that repository's README still says so. The earlier page also named FastAPI: the server is Starlette.
- No claim that PR World's own code went through a harness: its repository has no CLAUDE.md and no CI. Its page describes the steps and checks the agents inside it work under.
- A second review caught two more: the club site took over 15 past events from WordPress, not 56, and a festival poster in a screenshot showed a phone number. Zoom into captures before they go in.
- The club website was guided by a light edition of the playbook. The full method's stages 5 and 6 have still not been run end to end.
- This branch contains the open pull requests #4 and #5.
