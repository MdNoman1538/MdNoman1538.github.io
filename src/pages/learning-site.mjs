import { diagram } from '../diagram.mjs';
import { REPO, evidence, file } from '../layout.mjs';

const LIVE = 'https://mdnoman1538.github.io/ai-driven-development-learning/';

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

export default {
  path: '/projects/learning-site.html',
  out: 'projects/learning-site.html',
  title: 'AI-Driven Development Learning – Md Abdullah Al Noman',
  description:
    'A public site that teaches the reasoning behind real projects built with an AI coding agent. Its records are imported from the project repositories, and the build fails on any gap.',
  body: `
<p class="crumbs"><a href="/projects/">Projects</a></p>
<h1>AI-Driven Development Learning</h1>
<p class="lead">A public site that teaches the reasoning behind my projects: the architecture, the decisions and the trade-offs, and how they were built with an AI coding agent.</p>
<dl class="facts">
<dt>Built</dt><dd>November 2026</dd>
<dt>Stack</dt><dd>Astro, Starlight, React, TypeScript, GitHub Actions</dd>
<dt>Live</dt><dd><a href="${LIVE}">mdnoman1538.github.io/ai-driven-development-learning</a></dd>
<dt>Code</dt><dd><a href="${REPO.ls}">github.com/MdNoman1538/ai-driven-development-learning</a></dd>
</dl>

<h2>How it stays accurate</h2>
${flow}
<ul>
<li>Records such as ADRs, devlogs, roadmaps and status files are imported unchanged from the projects' public repositories. To correct one, I fix the source project and sync again.</li>
<li>Facts such as dependencies, CI jobs and history are generated, never typed by hand.</li>
<li>The coverage check fails the build if a dependency has no tool card, an ADR has no decision card, or a link points at nothing.</li>
<li>Code shown on the site is copied from the source, and the build checks it word for word.</li>
<li>Only public repositories are used, and no personal data, local paths or secrets are published. The sync enforces part of this.</li>
</ul>
${evidence(
  ['CLAUDE.md', file('ls', 'CLAUDE.md')],
  ['sources.config.json', file('ls', 'sources.config.json')],
  ['deploy.yml', file('ls', '.github/workflows/deploy.yml')],
)}

<h2>Decisions</h2>
<ol>
${adrs.map(([f, t]) => `<li><a href="${file('ls', `docs/decisions/${f}`)}">${t}</a></li>`).join('\n')}
</ol>
`,
};
