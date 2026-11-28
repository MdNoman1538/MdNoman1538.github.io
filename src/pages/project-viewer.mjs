import { diagram } from '../diagram.mjs';
import { LIVE, REPO, evidence, file, live } from '../layout.mjs';

const architecture = diagram({
  id: 'pv-architecture',
  title: 'projectViewer architecture',
  desc:
    'Three sources feed a local server. Source files go through pass 1 (facts from each file, cached per file) and pass 2 (links across files) to become a world. Git commits and the working copy become change sets with Changes: notes. A Claude Code hook sends edits, prompts and stops as an activity feed. The local server on 127.0.0.1 serves all of it to a 2.5D city map in the browser.',
  width: 1000,
  height: 350,
  minWidth: 760,
  nodes: [
    { id: 'files', x: 20, y: 22, w: 170, h: 56, label: 'Python project\nsource files' },
    { id: 'pass1', x: 230, y: 22, w: 180, h: 56, label: 'Pass 1: facts\nfrom each file' },
    { id: 'cache', x: 230, y: 98, w: 180, h: 34, label: 'Per-file cache', kind: 'muted' },
    { id: 'pass2', x: 450, y: 22, w: 170, h: 56, label: 'Pass 2: links\nacross files' },
    { id: 'git', x: 20, y: 152, w: 170, h: 56, label: 'Git: commits and\nworking copy' },
    { id: 'changes', x: 230, y: 152, w: 180, h: 56, label: 'Change sets and\nChanges: notes' },
    { id: 'hook', x: 20, y: 272, w: 170, h: 56, label: 'Claude Code hook:\nedits, prompts, stops' },
    { id: 'server', x: 660, y: 22, w: 150, h: 306, label: 'Local server\non 127.0.0.1', kind: 'strong' },
    { id: 'viewer', x: 850, y: 152, w: 130, h: 56, label: 'Viewer:\n2.5D city map' },
  ],
  edges: [
    { from: 'files', to: 'pass1' },
    { from: 'pass1:bottom', to: 'cache:top', kind: 'dashed' },
    { from: 'pass1', to: 'pass2' },
    { from: 'pass2', to: 'server', toPoint: [660, 50] },
    { from: 'git', to: 'changes' },
    { from: 'changes', to: 'server', toPoint: [660, 180], label: 'impact' },
    { from: 'hook', to: 'server', toPoint: [660, 300], label: 'live activity feed' },
    { from: 'server', to: 'viewer', fromPoint: [810, 180] },
  ],
  caption:
    'Recording is deterministic: events come from git, a file watcher and Claude Code hooks, never from an LLM. Every link in the world carries a certainty: proven, inferred or pattern.',
});

const adrs = [
  ['0001-local-subscription-service.md', 'A local background service that projects subscribe to; recording is deterministic'],
  ['0002-world-format.md', 'A language-neutral world format with honest link certainty'],
  ['0003-incremental-cached-analysis.md', 'Two-pass analysis with a content-addressed per-file cache'],
  ['0004-development-workflow.md', 'GitHub Flow, small PRs, test-first fixes, human review of AI-written code'],
  ['0005-viewer-nested-treemap-city.md', 'A new viewer: a nested treemap shown as a 2.5D city'],
  ['0006-folder-levels-sized-by-functions.md', 'One folder level at a time; blocks sized by number of functions'],
  ['0007-merge-commits-keep-change-notes.md', 'Merge commits, so per-commit change notes survive'],
  ['0008-agent-ready-distribution.md', 'Agent-ready distribution: a Claude Code plugin, one-command setup, a packaged viewer'],
];

export default {
  path: '/projects/project-viewer.html',
  out: 'projects/project-viewer.html',
  title: 'projectViewer – Md Abdullah Al Noman',
  description:
    'A live, explorable map of a Python codebase that shows what every change touches, with a Claude Code plugin that records what the agent does.',
  body: `
<p class="crumbs"><a href="/projects/">Projects</a></p>
<h1>projectViewer</h1>
<p class="lead">A live, explorable map of a Python codebase that shows what every change touches, whether I wrote the code or an AI agent did.</p>
<dl class="facts">
<dt>Built</dt><dd>November 2026, version 0.2.0</dd>
<dt>Stack</dt><dd>Python 3.12, React, deck.gl, Vite, uv</dd>
<dt>Scope</dt><dd>Python projects for now; other languages are planned</dd>
<dt>Code</dt><dd><a href="${REPO.pv}">github.com/MdNoman1538/projectViewer</a></dd>
${LIVE.pv ? `<dt>Demo</dt><dd><a href="${LIVE.pv}">A read-only snapshot</a> of Road Risk, projectViewer itself and a sample project</dd>` : ''}
<dt>Hosting</dt><dd>The tool runs on your own machine. The demo is a static export (<a href="${file('pv', 'src/projectviewer/export.py')}"><code>export.py</code></a>, <a href="${file('pv', 'demo/README.md')}"><code>demo/</code></a>) served by Vercel</dd>
</dl>

<h2>What it does</h2>
<ul>
<li>Shows the architecture: folders as blocks, one level at a time, sized by how many functions they hold, with the calls, API endpoints, database tables and tests that link them.</li>
<li>Shows the impact of a change, for uncommitted work or any commit: what changed in red, what moved in purple, and what it affects in orange. A text diff only shows the red part.</li>
<li>Shows the reason: a Changes: section in the commit message puts a note on each changed function.</li>
<li>Follows the AI: with the Claude Code plugin installed, a live feed shows every file the agent edits, and the map flies to it.</li>
</ul>

<h2>Architecture</h2>
${architecture}

<h2>Built for work with an AI agent</h2>
<p>The Claude Code plugin adds two skills and a hook. The setup skill installs and checks projectViewer in a project, asking before it installs anything. The usage skill makes the agent check which code a change affects before it finishes, and write commit messages with Changes: notes. The hook reports edits, prompts and stops to the local viewer; it prints nothing and always succeeds, so it can never slow down or block the agent.</p>
${evidence(['plugin/', `${REPO.pv}/tree/main/plugin`], ['CLAUDE.md', file('pv', 'CLAUDE.md')])}

<h2>Decisions</h2>
<ol>
${adrs.map(([f, t]) => `<li><a href="${file('pv', `docs/decisions/${f}`)}">${t}</a></li>`).join('\n')}
</ol>

<h2>Measured, not guessed</h2>
<p>Timings from an Apple M3 (8 cores) with Python 3.12, best of several runs.</p>
<div class="table-scroll">
<table>
<thead><tr><th scope="col">Case</th><th scope="col" class="num">Time</th></tr></thead>
<tbody>
<tr><td>projectViewer itself (10 files), no cache</td><td class="num">45 ms</td></tr>
<tr><td>projectViewer itself, warm cache</td><td class="num">18 ms</td></tr>
<tr><td>pandas source (1,440 files, 30,954 functions), serial, no cache</td><td class="num">11.9 s</td></tr>
<tr><td>pandas, parallel with 8 workers, no cache</td><td class="num">4.3 s</td></tr>
<tr><td>pandas, warm cache</td><td class="num">1.6 s</td></tr>
<tr><td>pandas, one file edited</td><td class="num">1.65 s</td></tr>
</tbody>
</table>
</div>
<p>On a real private project checked by hand, it found 13 of 13 known links, each with a sensible certainty label.</p>
${evidence(['project-status.md', file('pv', 'docs/project-status.md')])}

<h2>How it was built</h2>
<p>36 commits in two days, merged through seven pull requests, each with green CI. Eight ADRs, a devlog, 74 Python tests and 18 viewer tests. CI checks lint, formatting, the lock file, the tests, and that the viewer bundled into the Python package matches its source.</p>
${evidence(['ci.yml', file('pv', '.github/workflows/ci.yml')], ['CONTRIBUTING.md', file('pv', 'CONTRIBUTING.md')])}

<h2>Honest limits</h2>
<ul>
<li>Only Python is analyzed. Projects in other languages get live changes and the activity feed, but an almost empty map.</li>
<li>The full pandas map is 31 MB of JSON, too much for the browser at once. Compressed transport and on-demand loading are planned.</li>
<li>Linking re-runs over the whole project, about 0.9 s on pandas. Keeping facts in memory in a background service is planned.</li>
</ul>
`,
};
