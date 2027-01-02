import { diagram } from '../diagram.mjs';
import { LIVE, REPO, evidence, file, tree } from '../layout.mjs';

const flow = diagram({
  id: 'ls-flow',
  title: 'AI-Driven Development Learning: how the site stays accurate',
  desc:
    'The sync script reads the public project repositories. It imports records such as ADRs, devlogs and status files unchanged, and generates facts such as dependencies and CI jobs. Together with the typed teaching layer, they go through a coverage check that fails on any gap, then the build, then GitHub Pages.',
  width: 1000,
  height: 230,
  minWidth: 820,
  nodes: [
    { id: 'repos', x: 20, y: 85, w: 160, h: 56, label: 'Public project\nrepositories' },
    { id: 'sync', x: 215, y: 85, w: 140, h: 56, label: 'npm run sync' },
    { id: 'records', x: 390, y: 15, w: 190, h: 56, label: 'Records: ADRs, devlogs,\nstatus (unchanged)' },
    { id: 'facts', x: 390, y: 85, w: 190, h: 56, label: 'Facts: dependencies,\nCI jobs (generated)' },
    { id: 'teach', x: 390, y: 155, w: 190, h: 56, label: 'Teaching layer:\ntyped YAML, pages' },
    { id: 'coverage', x: 615, y: 85, w: 150, h: 56, label: 'Coverage check:\nfails on gaps', kind: 'gate' },
    { id: 'build', x: 800, y: 85, w: 80, h: 56, label: 'Build' },
    { id: 'pages', x: 905, y: 85, w: 80, h: 56, label: 'GitHub\nPages' },
  ],
  edges: [
    { from: 'repos', to: 'sync' },
    { from: 'sync', to: 'records' },
    { from: 'sync', to: 'facts' },
    { from: 'records', to: 'coverage', toPoint: [615, 99] },
    { from: 'facts', to: 'coverage', toPoint: [615, 113] },
    { from: 'teach', to: 'coverage', toPoint: [615, 127] },
    { from: 'coverage', to: 'build' },
    { from: 'build', to: 'pages' },
  ],
  caption: 'What is merged in a project is what gets taught. Nothing in the records or facts is typed by hand.',
});

const adrs = [
  ['0001-static-site-astro-starlight.md', 'A static site built with Astro and Starlight, interactive only where it teaches'],
  ['0002-imported-records-and-typed-teaching-layer.md', 'Two layers: imported records and a typed teaching layer'],
  ['0003-coverage-check-fails-the-build.md', 'The build fails when an explanation is missing'],
  ['0004-public-content-rules.md', 'Public content rules, enforced by the sync'],
  ['0005-pick-first-then-reveal.md', 'Pick first, then reveal'],
  ['0006-scoped-projects-and-combined-knowledge.md', 'Scoped projects and a separate combined-knowledge area'],
  ['0007-code-level-teaching-verified-against-source.md', 'Code-level teaching, read from the code and verified against it'],
  ['0008-stage-aligned-learning-paths.md', "Learning aligned with each project's development stages"],
];

const devlog = (name) => file('ls', `docs/devlog/${name}.md`);

export default {
  slug: 'learning-site',
  name: 'AI-Driven Development Learning',
  kind: 'Public site',
  when: 'November 2026',
  summary: 'Teaches the decisions behind my projects, with records taken straight from their repositories.',
  description:
    'A public site that teaches the reasoning behind real projects built with an AI coding agent. Its records are imported from the project repositories, and the build fails on any gap.',
  lead: 'The architecture, decisions and trade-offs behind my projects, and how they were built with an AI coding agent.',
  links: { live: LIVE.ls, liveLabel: 'Visit the site', code: REPO.ls },
  facts: [
    ['Built', 'November 2026'],
    ['Covers', 'Road Risk, projectViewer and the site itself'],
    ['Source', 'Public repositories only'],
  ],
  does: [
    'Walks through each system: architecture, code, algorithms and design patterns.',
    'Shows a decision as a question first. You pick, then see what was chosen and why.',
    "Imports decision records, devlogs and status files unchanged from the projects.",
  ],
  shots: [
    { id: 'main', alt: 'Road Risk overview page with the problem, the goal and counts of decisions and walkthroughs', caption: 'The overview of one project.' },
    { id: 'home', alt: 'Home page of the learning site', caption: 'The home page.' },
  ],
  built: {
    line: 'I asked for it because I was not learning from fast builds. It refuses to publish if a decision is left unexplained.',
    steps: [
      { short: 'Need', name: 'Say what is missing', state: 'done', agent: 'Proposed doing less and explaining more, in a site of its own.', owner: 'I was not learning in the fast workflow. I wanted the reasoning, not the code.', evidence: [['devlog', devlog('2026-11-22-building-the-learning-app')]] },
      { short: 'Stack', name: 'Choose the stack', state: 'done', agent: 'Compared five options on paper before building.', evidence: [['ADR-0001', file('ls', 'docs/decisions/0001-static-site-astro-starlight.md')]] },
      { short: 'Risk first', name: 'Prove the riskiest part', state: 'done', agent: 'Built a throwaway skeleton first. It caught a breaking change at once.' },
      { short: 'Content', name: 'Import and teach', state: 'done', agent: 'Imported the records unchanged, then wrote the teaching layer on top.', evidence: [['ADR-0002', file('ls', 'docs/decisions/0002-imported-records-and-typed-teaching-layer.md')]] },
      { short: 'Checks', name: 'Build the checks', state: 'done', agent: 'Broke a snippet, a reference and a constant on purpose, to see each check fail.' },
      { short: 'Version 2', name: 'Version 2, after use', state: 'done', agent: 'Added code walkthroughs and learning paths that follow each project.', owner: 'One project at a time, and every acronym written out.', evidence: [['devlog', devlog('2026-11-22-version-2-code-level-learning')]] },
    ],
    harness: [
      { name: 'CLAUDE.md', when: 'before', what: 'How the site works, and when a change counts as done.', evidence: ['CLAUDE.md', file('ls', 'CLAUDE.md')] },
      { name: 'Imported records', when: 'before', what: 'Facts come from the repositories. The agent may not edit them.', evidence: ['sources.config.json', file('ls', 'sources.config.json')] },
      { name: 'Coverage check', when: 'after', stops: true, what: 'Fails if a tool or a decision has no explanation, or a code snippet no longer matches its source.', evidence: ['check-coverage.mjs', file('ls', 'scripts/check-coverage.mjs')] },
      { name: 'Privacy guard', when: 'after', stops: true, what: 'Refuses records with home folder paths or email addresses.', evidence: ['ADR-0004', file('ls', 'docs/decisions/0004-public-content-rules.md')] },
      { name: 'CI', when: 'after', stops: true, what: 'Coverage, types and build, then publishing.', evidence: ['deploy.yml', file('ls', '.github/workflows/deploy.yml')] },
    ],
    tech: [
      { group: 'Site', items: [['Astro and Starlight', 'Static pages with navigation and search'], ['React', 'Interactive parts, only where they teach'], ['TypeScript and Zod', 'Every teaching card has a checked shape']] },
      { group: 'Content and delivery', items: [['Sync script', 'Imports records, dependencies and CI facts'], ['Python ast', 'Reads code for the references'], ['GitHub Actions and Pages', 'Checks, builds and publishes']] },
    ],
  },
  sections: [
    { id: 'flow', title: 'How it stays accurate', html: `${flow}\n${evidence(['CLAUDE.md', file('ls', 'CLAUDE.md')], ['sources.config.json', file('ls', 'sources.config.json')])}` },
    { id: 'decisions', title: 'Decisions', peek: `${adrs.length} decision records`, html: `<ol>
${adrs.map(([f, t]) => `<li><a href="${file('ls', `docs/decisions/${f}`)}">${t}</a></li>`).join('\n')}
</ol>` },
  ],
};
