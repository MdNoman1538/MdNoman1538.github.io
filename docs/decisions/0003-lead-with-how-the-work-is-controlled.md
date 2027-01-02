# ADR-0003: Version 2 leads with how the work is controlled

- **Status:** Accepted (by the owner, merged 2026-12-19). The order of Home is superseded by [ADR-0004](0004-the-projects-lead.md)
- **Date:** 2026-12-19

## Context

Version 1 opened with a one-line statement about AI writing the code, followed by the ten gates of the repository workflow. Since then the owner has published the AI build playbook, which describes the whole method in six stages, from one prompt to a staged rollout.

On 2026-12-19 the owner asked for a second version with these goals:

- Present the work as feature-driven delivery, taken all the way to deployment.
- Put quality, governance, safety and security ahead of developer skills.
- Use the playbook as the overview of how the software is built.
- Read like a person wrote it, and look like a professional portfolio.

## Options considered

1. **Keep version 1 and add a section about the playbook.** Small change, but the first screen would still be about who writes the code, and the controls would stay spread over one long page.
2. **Reorganize the site around the six stages and four groups of controls**, and keep every existing claim and its evidence link.
3. **Fold the playbook into this site.** One place to read, but the playbook is a separate work with its own terms of use, and it would be copied instead of cited.

## Decision

Option 2.

- **Home** opens with who I am and how I deliver, then the six stages, then the controls grouped as quality, governance, safety and security, then the projects and my background.
- **How I build** (the address stays `/how-i-work.html`, so existing links keep working) walks through the stages, one feature from ready to merged, and each group of controls.
- **Two kinds of claim, kept apart.** A statement about the method links to the stage of the playbook that states it. A statement about what a repository does links to the file, as before (ADR-0002). The site summarizes the playbook and links to it. It does not copy its diagrams.
- **Limits are stated.** Stages 1 to 4 have been run end to end on the project that refined the playbook. Stages 5 and 6 have not, and the site says so wherever it relies on them.
- **One look with the playbook:** white cards on a tinted page, small monospace labels, and amber for a point where the work waits for a person or a gate can stop a change. Dark mode follows the reader's system setting. Still plain HTML and CSS with no JavaScript in the browser (ADR-0001).
- **Wording rule as a check.** `scripts/check.mjs` fails on an em or en dash in any page.

## Consequences

- The stages and the project cards are written once, in `src/content.mjs`, and shown on several pages.
- When the playbook changes a stage, `STAGES` in `src/content.mjs` has to follow. A mismatch is a bug.
- The "where this stands" notes must be updated after the first release that runs stages 5 and 6 end to end.
- Version 1 is kept on the branch `v1-backup`, which points at the last commit of version 1 on `main`.
