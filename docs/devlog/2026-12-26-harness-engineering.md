# 2026-12-26: Harness engineering

The owner asked for harness engineering on the portfolio and in the CV.

## What changed

- **How I build** has a new section, "The harness", between the feature pipeline and Quality. It
  explains the term, lists eight parts of the harness with a link for each, and says how the harness
  is built and corrected in the playbook.
- **Home** names the term in the Controls section and links to the new section.

## Reasoning

- **The work was already on the site, but the term was not.** The rules, gates and reviews were
  described under other names. The new section names them as one thing and does not repeat the detail.
- **The term is not the owner's.** The section credits the split between steering before and checking
  after to Birgitta Böckeler's article on martinfowler.com (April 2026).
- **Method and practice stay apart (ADR-0003).** Roles and review agents link to the playbook. Rules,
  memory, skills, hooks and checks link to files in the repositories.
- **The projectViewer hooks are described as recording.** They never block the agent, so the
  section does not call them a gate.
