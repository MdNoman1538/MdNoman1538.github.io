import { diagram } from '../diagram.mjs';
import { LIVE, REPO, evidence, file, tree } from '../layout.mjs';

const today = diagram({
  id: 'rr-modules',
  title: 'Finland Road Risk Intelligence: modules today',
  desc:
    'The Streamlit dashboard and the FastAPI service both call the scoring module. Scoring uses core, which holds the DuckDB connection with the spatial extension, and i18n for Finnish and English labels. Ingestion loads the CSV files into DuckDB through core. Dependencies point one way.',
  width: 780,
  height: 260,
  minWidth: 620,
  nodes: [
    { id: 'ui', x: 20, y: 20, w: 180, h: 50, label: 'ui: Streamlit\ndashboard' },
    { id: 'api', x: 20, y: 100, w: 180, h: 50, label: 'api: FastAPI' },
    { id: 'ingestion', x: 20, y: 190, w: 180, h: 50, label: 'ingestion: CSV\nto DuckDB' },
    { id: 'scoring', x: 290, y: 60, w: 180, h: 50, label: 'scoring: risk\nengine' },
    { id: 'core', x: 560, y: 20, w: 200, h: 50, label: 'core: DuckDB with\nthe spatial extension' },
    { id: 'i18n', x: 560, y: 100, w: 200, h: 50, label: 'i18n: Finnish and\nEnglish labels' },
  ],
  edges: [
    { from: 'ui', to: 'scoring' },
    { from: 'api', to: 'scoring' },
    { from: 'scoring', to: 'core', toPoint: [560, 54] },
    { from: 'scoring', to: 'i18n' },
    { from: 'ingestion', to: 'core', via: [[525, 215], [525, 32]], toPoint: [560, 32] },
  ],
  caption: 'Dependencies point one way. Nothing in core or scoring imports the API or the dashboard (ADR-0006).',
});

const target = diagram({
  id: 'rr-target',
  title: 'Finland Road Risk Intelligence: the planned in-car safety path',
  desc:
    'GPS goes to the engine, which matches the car to the road and looks at the road ahead. Scoring estimates risk per road segment, combined with live context: lighting, weather and road surface. The alert policy decides whether to warn the driver. The LLM only explains an alert afterwards and is not on the safety path.',
  width: 960,
  height: 250,
  minWidth: 720,
  nodes: [
    { id: 'gps', x: 20, y: 100, w: 110, h: 50, label: 'GPS' },
    { id: 'engine', x: 170, y: 100, w: 190, h: 50, label: 'Engine: map-match,\nroad ahead' },
    { id: 'context', x: 400, y: 10, w: 200, h: 50, label: 'Context: lighting,\nweather, surface' },
    { id: 'scoring', x: 400, y: 100, w: 200, h: 50, label: 'Scoring: risk per\nsegment and context' },
    { id: 'policy', x: 640, y: 100, w: 140, h: 50, label: 'Alert policy' },
    { id: 'driver', x: 820, y: 100, w: 120, h: 50, label: 'Driver', kind: 'strong' },
    { id: 'llm', x: 560, y: 195, w: 300, h: 46, label: 'LLM: explains an alert afterwards', kind: 'muted' },
  ],
  edges: [
    { from: 'gps', to: 'engine' },
    { from: 'engine', to: 'scoring' },
    { from: 'context:bottom', to: 'scoring:top' },
    { from: 'scoring', to: 'policy' },
    { from: 'policy', to: 'driver' },
    { from: 'policy:bottom', to: 'llm:top', kind: 'dashed' },
  ],
  caption: 'From Phase 5 onward. Scoring and alerting are deterministic or calibrated statistical code. The LLM never sits on this path (ADR-0001).',
});

const adrs = [
  ['0001-llm-is-not-the-risk-decision-maker.md', 'The LLM is not the risk decision-maker'],
  ['0002-lighting-from-sun-position-instead-of-clock-time.md', 'Lighting from the sun position instead of clock time'],
  ['0003-duckdb-as-data-factory-precomputed-tiles-in-car.md', 'DuckDB is the offline data factory; the car uses precomputed in-memory risk tiles'],
  ['0004-development-workflow.md', 'GitHub Flow, small PRs, test-first fixes, human review of AI-written code'],
  ['0005-ai-code-review-strategy.md', 'AI code review: a strong existing reviewer now, fine-tuning only after evals exist'],
  ['0006-module-architecture.md', 'One job per top-level module'],
  ['0007-database-as-versioned-release-asset.md', 'The crash database is a versioned release asset, pinned by a lock file'],
  ['0008-crash-key-and-missing-values.md', 'Crashes keyed by (year, accident_id); missing values are NULL; cleaning is code'],
];

const phases = [
  ['Engineering foundations', 'CI green on a clean machine, one-command setup, main protected. In progress.'],
  ['Data foundation v2', 'Every crash has a road-segment ID.'],
  ['Statistical risk baseline', 'Risk per corner in the dark and on ice, with confidence intervals.'],
  ['Real-time context service', 'Current conditions for any point in under 100 ms.'],
  ['ML conditional risk model', 'Beats the Phase 2 baseline on held-out years, with inference under 10 ms.'],
  ['Road-ahead and alert engine', 'Replayed drives meet the targets for latency, alerts per 100 km and false alarms.'],
  ['LLM layer, no fine-tuning', '"Why did you warn me?" answered correctly, with citations.'],
  ['Fine-tuning a small LLM', 'Matches the larger model on the task evals at a fraction of the latency.'],
  ['Edge deployment', 'A real drive with working alerts and no internet.'],
  ['MLOps and continuous learning', 'New yearly data reaches the car with no manual steps.'],
  ['Industry readiness', ''],
];

const devlog = (name) => file('rr', `docs/devlog/${name}.md`);

export default {
  slug: 'road-risk',
  name: 'Finland Road Risk Intelligence',
  kind: 'Public code, in progress',
  when: 'since November 2026',
  summary: '180,734 Finnish road crashes on a map, with a risk score for any point. It is becoming an offline alert system for the car.',
  description:
    'Twelve years of Finnish road crashes in a spatial DuckDB database, a risk API and a bilingual map dashboard, being rebuilt into an offline in-car risk alert system.',
  lead: 'Twelve years of Finnish road crashes, with a risk score for any point on the map. I am rebuilding it, phase by phase, into an offline alert system for the car.',
  links: { live: LIVE.rrDashboard, liveLabel: 'Open the map', code: REPO.rr, codeNote: 'Free hosting: the first visit can take a minute.' },
  facts: [
    ['Data', 'Väylävirasto open crash data, 2014 to 2025, CC BY 4.0'],
    ['Languages', 'Finnish and English'],
    ['Status', 'Phase 0 of the rebuild is in progress'],
  ],
  does: [
    'Scores the risk of any point from the crashes around it: severity, age and distance.',
    'Filters by region, municipality, winter surface and road user, and jumps to the worst spots.',
    'Gives the same scores through an API, for a point or a route.',
  ],
  shots: [
    { id: 'main', alt: 'Dashboard with a risk score of 57.8, a map of central Oulu and a chart of crash severity', caption: 'Central Oulu in the live dashboard. Map data from OpenStreetMap contributors.' },
    { id: 'finnish', alt: 'The same dashboard in Finnish and in dark mode', caption: 'The same view in Finnish. Map data from OpenStreetMap contributors.' },
  ],
  built: {
    line: 'It began as a prototype. Rules, tests and CI went around it before the rebuild started.',
    steps: [
      { short: 'Review', name: 'Review the prototype', state: 'done', agent: 'Read all the code and checked the data. Found that counting crashes does not measure risk.', owner: 'Lighting matters more than the clock. That became a design rule.', evidence: [['devlog, review', devlog('2026-11-21-repo-review-and-planning')]] },
      { short: 'Rules', name: 'Write the rules', state: 'done', agent: 'Drafted the workflow, the decision records and CLAUDE.md. First rule: the LLM never decides on risk.', evidence: [['ADR-0001', file('rr', 'docs/decisions/0001-llm-is-not-the-risk-decision-maker.md')]] },
      { short: 'CI', name: 'Tests and CI', state: 'done', agent: 'Locked the dependencies and added tests, pre-commit hooks and CI. Main was then protected.', evidence: [['devlog, phase 0', devlog('2026-11-21-phase-0-workflow')]] },
      { short: 'Fix', name: 'Fix, test first', state: 'done', agent: 'Reproduced the failure of a fresh server in a test, then fixed it. Lookups went from 78 ms to 15 ms.' },
      { short: 'Clean data', name: 'Clean the data', state: 'done', agent: 'Put the cleaning rules in code and rebuilt the database from the raw files.', owner: 'No cleaning by hand. Write code and run it.', evidence: [['ADR-0008', file('rr', 'docs/decisions/0008-crash-key-and-missing-values.md')]] },
      { short: 'Put online', name: 'Put it online', state: 'done', agent: 'Set up hosting for the dashboard and the API.', evidence: [['render.yaml', file('rr', 'render.yaml')]] },
      { short: 'In the car', name: 'In-car alerts', state: 'not-run', note: 'Planned, in phases.', agent: 'Risk per road segment, live conditions, then alerts without internet.', evidence: [['roadmap.md', file('rr', 'docs/roadmap.md')]] },
    ],
    harness: [
      { name: 'CLAUDE.md', when: 'before', what: 'Five design rules the agent may not break, and the facts about the data it must remember.', evidence: ['CLAUDE.md', file('rr', 'CLAUDE.md')] },
      { name: 'Project memory', when: 'before', what: 'Roadmap, status, eight decision records and a devlog.', evidence: ['docs/', tree('rr', 'docs')] },
      { name: 'Streamlit skill', when: 'before', what: 'Written guidance for building the dashboard.', evidence: ['.claude/skills/', tree('rr', '.claude/skills')] },
      { name: 'Pre-commit', when: 'after', stops: true, what: 'Lint, format, lock file, no keys, no commits to main.', evidence: ['.pre-commit-config.yaml', file('rr', '.pre-commit-config.yaml')] },
      { name: 'Tests and CI', when: 'after', stops: true, what: '117 tests on every pull request, against a checksum-verified database.', evidence: ['ci.yml', file('rr', '.github/workflows/ci.yml')] },
      { name: 'Layout tests', when: 'after', stops: true, what: 'Fail when a moved file points at the wrong folder.', evidence: ['test_project_layout.py', file('rr', 'tests/test_project_layout.py')] },
      { name: 'My review', when: 'after', stops: true, what: 'I read the whole diff. Claude Code gives a second opinion.', evidence: ['ADR-0005', file('rr', 'docs/decisions/0005-ai-code-review-strategy.md')] },
    ],
    tech: [
      { group: 'Data', items: [['DuckDB', 'Crash database with a spatial index'], ['Python 3.12', 'Merges two file formats and three text encodings'], ['uv', 'The same locked versions everywhere']] },
      { group: 'App', items: [['FastAPI', 'Risk for a point or a route'], ['Streamlit', 'The dashboard'], ['Folium', 'The clickable map']] },
      { group: 'Delivery', items: [['GitHub Actions', 'Lint, lock files and tests'], ['GitHub Releases', 'The database as a versioned file'], ['Render and Vercel', 'Hosting for the dashboard and the API']] },
    ],
  },
  sections: [
    { id: 'architecture', title: 'Architecture today', html: today },
    { id: 'target', title: 'Where it is going', html: `<p>Counting crashes inside a radius does not measure risk. The next phases estimate risk per road segment, relative to traffic, and conditioned on the lighting, surface and weather right now. The car will use precomputed risk tiles in memory rather than live database queries (ADR-0003).</p>
${target}` },
    { id: 'data', title: 'What the data taught me', peek: 'No time of day, reused IDs, eight ways to write "missing"', html: `<p>180,734 crashes and 309,834 participant records from 2014 to 2025, merged from two schema eras and three text encodings by one reproducible pipeline. Looking hard at the data changed the design:</p>
<ul>
<li>No year records the time of day, so lighting comes from the sun position instead of the clock (ADR-0002).</li>
<li>The source reuses crash IDs across years for different crashes, so the key is the year and the ID together (ADR-0008).</li>
<li>"Missing" was written eight different ways. Cleaning rules in code now turn all of them into NULL, and the database is rebuilt from raw files, never edited by hand.</li>
<li>173 crashes without coordinates are kept in a rejects table with the reason, not dropped silently.</li>
</ul>
${evidence(['project-status.md', file('rr', 'docs/project-status.md')], ['CLAUDE.md', file('rr', 'CLAUDE.md')])}` },
    { id: 'roadmap', title: 'Roadmap', peek: `${phases.length} phases, ${phases.filter(([, exit]) => exit).length} with an exit criterion`, html: `<p>A phase ends when its exit criterion is met. The last one has none yet.</p>
<ol start="0">
${phases.map(([name, exit]) => `<li><strong>${name}.</strong>${exit ? ` ${exit}` : ''}</li>`).join('\n')}
</ol>
${evidence(['docs/roadmap.md', file('rr', 'docs/roadmap.md')])}` },
    { id: 'decisions', title: 'Decisions', peek: `${adrs.length} decision records`, html: `<ol>
${adrs.map(([f, t]) => `<li><a href="${file('rr', `docs/decisions/${f}`)}">${t}</a></li>`).join('\n')}
</ol>` },
    { id: 'measurements', title: 'Measurements', peek: 'From 78 ms to 15 ms per lookup', html: `<p>Point-risk lookups, measured on an Apple M3 with 16 GB: the median of 25 lookups at five Finnish city points.</p>
<div class="table-scroll">
<table>
<thead><tr><th scope="col">Approach</th><th scope="col" class="num">Latency per point</th></tr></thead>
<tbody>
<tr><td>Original lookup, 250 m radius</td><td class="num">78 ms</td></tr>
<tr><td>of which opening a connection and loading the spatial extension on every call</td><td class="num">about 56 ms</td></tr>
<tr><td>After the fix: one connection, a cursor per call</td><td class="num">15.3 ms</td></tr>
<tr><td>In-memory KD-tree lookup, the direction for the car</td><td class="num">0.004 ms</td></tr>
</tbody>
</table>
</div>
${evidence(['project-status.md', file('rr', 'docs/project-status.md')], ['ci.yml', file('rr', '.github/workflows/ci.yml')])}` },
  ],
  limits: [
    'The score counts crashes around a point. It does not yet account for traffic, so busy roads look worse than they are.',
    'The in-car system does not exist yet.',
  ],
};
