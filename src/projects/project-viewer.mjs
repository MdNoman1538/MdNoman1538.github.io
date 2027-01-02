import { diagram } from '../diagram.mjs';
import { LIVE, REPO, evidence, file, tree } from '../layout.mjs';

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

const devlog = (name) => file('pv', `docs/devlog/${name}.md`);

export default {
  slug: 'project-viewer',
  name: 'projectViewer',
  kind: 'Developer tool',
  when: 'November 2026',
  summary: "A live map of a Python codebase. It shows what each change touches and follows an AI agent's edits as they happen.",
  description:
    'A live, explorable map of a Python codebase that shows what every change touches, with a Claude Code plugin that records what the agent does.',
  lead: 'A text diff shows what changed. projectViewer also shows what the change affects, whether I wrote the code or an agent did.',
  links: { live: LIVE.pv, liveLabel: 'Try the demo', code: REPO.pv },
  facts: [
    ['Built', 'November 2026, version 0.2.0'],
    ['Scope', 'Python projects for now'],
    ['Runs', 'On your own machine. The demo is a read-only snapshot.'],
  ],
  does: [
    '<strong>Architecture:</strong> folders as blocks, one level at a time, with the calls, endpoints, tables and tests that link them.',
    '<strong>Impact:</strong> what changed in red, what moved in purple, what it affects in orange.',
    '<strong>Reason:</strong> notes in the commit message appear on each changed function.',
    '<strong>Live view:</strong> with the Claude Code plugin, the map flies to every file the agent edits.',
  ],
  shots: [
    { id: 'main', alt: 'Map of the projectViewer code with changed files in red, affected files in orange, and the diff beside it', caption: 'A recorded Claude Code session, replayed: the agent edits cli.py, and the map shows what depends on it.' },
    { id: 'test', alt: 'Map of the test files with one changed test file and its diff', caption: 'The same session a few seconds earlier. The agent wrote the test first.' },
    { id: 'map', alt: 'Map of the road risk project with its folders and the links between them', caption: 'My road risk project on the map.' },
  ],
  built: {
    line: 'Tests came first, then a check by hand on a real project. I used it, and had the viewer redesigned.',
    steps: [
      { short: 'Design', name: 'Start from a prototype', state: 'done', agent: 'Read the PR World code and wrote the first decision records. The map stayed, the simulation and the AI reviewer went.', evidence: [['devlog, 21 Nov', devlog('2026-11-21-python-cartographer')]] },
      { short: 'Tests', name: 'Tests as the specification', state: 'done', agent: 'Wrote 19 behavior tests, then the code.' },
      { short: 'Real check', name: 'Check on a real project', state: 'done', agent: 'Found 12 of 13 known links. The missing kind got a failing test, then a fix: 13 of 13.' },
      { short: 'Redesign', name: 'Redesign after use', state: 'done', agent: 'Rebuilt the viewer to open one folder level at a time.', owner: 'The first version showed everything at once. I found it clumsy and asked for real folders.', evidence: [['ADR-0006', file('pv', 'docs/decisions/0006-folder-levels-sized-by-functions.md')]] },
      { short: 'Review', name: 'Review the change view', state: 'done', agent: 'A code review found six real issues. Each got a failing test, then a fix.' },
      { short: 'Package', name: 'Make it ready for agents', state: 'done', agent: 'Added the plugin, a one-command setup and a doctor command.', evidence: [['devlog, 23 Nov', devlog('2026-11-23-agent-ready')]] },
      { short: 'Demo', name: 'Publish a demo', state: 'done', agent: "Exported the real server's answers as static files.", owner: 'Which of my public repositories it may show.', evidence: [['demo/', tree('pv', 'demo')]] },
    ],
    harness: [
      { name: 'CLAUDE.md', when: 'before', what: 'Design rules such as "recording is deterministic, never an LLM".', evidence: ['CLAUDE.md', file('pv', 'CLAUDE.md')] },
      { name: 'Project memory', when: 'before', what: 'Roadmap, status, eight decision records and a devlog.', evidence: ['docs/', tree('pv', 'docs')] },
      { name: 'Skills', when: 'before', what: 'The plugin tells Claude to check what a change affects before it finishes.', evidence: ['plugin/skills/', tree('pv', 'plugin/skills')] },
      { name: 'Hook', when: 'after', what: "Puts each edit on the map. It can never slow down or block the agent.", evidence: ['hooks.json', file('pv', 'plugin/hooks/hooks.json')] },
      { name: 'Pre-commit', when: 'after', stops: true, what: 'Lint, format, lock file, no keys, no commits to main.', evidence: ['.pre-commit-config.yaml', file('pv', '.pre-commit-config.yaml')] },
      { name: 'CI', when: 'after', stops: true, what: 'Tests, and a check that the shipped viewer matches its source.', evidence: ['ci.yml', file('pv', '.github/workflows/ci.yml')] },
      { name: 'My review', when: 'after', stops: true, what: 'I read the whole diff before a merge.', evidence: ['pull_request_template.md', file('pv', '.github/pull_request_template.md')] },
    ],
    tech: [
      { group: 'Analysis', items: [['Python 3.12', 'Reads the code in two passes, cached per file'], ['Git', 'Source of every change set'], ['uv', 'Locked dependencies, and one-command install']] },
      { group: 'Viewer', items: [['React', 'Panels, search and controls'], ['deck.gl', 'Draws the 2.5D map'], ['Vite', 'Builds the viewer into the Python package']] },
      { group: 'Agent and delivery', items: [['Claude Code plugin', 'Two skills and a hook'], ['GitHub Actions', 'Lint, tests and the viewer check'], ['Vercel', 'Hosts the demo']] },
    ],
  },
  sections: [
    { id: 'architecture', title: 'Architecture', html: architecture },
    { id: 'decisions', title: 'Decisions', peek: `${adrs.length} decision records`, html: `<ol>
${adrs.map(([f, t]) => `<li><a href="${file('pv', `docs/decisions/${f}`)}">${t}</a></li>`).join('\n')}
</ol>` },
    { id: 'measurements', title: 'Measurements', peek: 'pandas, 1,440 files, mapped in 4.3 s', html: `<p>Timings from an Apple M3 (8 cores) with Python 3.12, best of several runs.</p>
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
${evidence(['project-status.md', file('pv', 'docs/project-status.md')])}` },
  ],
  limits: [
    'Only Python is analyzed. Other languages get live changes, but an almost empty map.',
    'The full pandas map is 31 MB of JSON, too much for the browser at once. On-demand loading is planned.',
  ],
};
