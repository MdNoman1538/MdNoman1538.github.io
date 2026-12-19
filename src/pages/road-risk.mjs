import { diagram } from '../diagram.mjs';
import { LIVE, REPO, evidence, file, live } from '../layout.mjs';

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

export default {
  path: '/projects/road-risk.html',
  out: 'projects/road-risk.html',
  title: 'Finland Road Risk Intelligence | Md Abdullah Al Noman',
  description:
    'Twelve years of Finnish road crashes in a spatial DuckDB database, a risk API and a bilingual map dashboard, being rebuilt into an offline in-car risk alert system.',
  body: `
<p class="crumbs"><a href="/projects/">Projects</a></p>
<h1>Finland Road Risk Intelligence</h1>
<p class="lead">Twelve years of Finnish road crashes in a spatial database, with a risk API and a map dashboard in Finnish and English. I'm now rebuilding it, phase by phase, into an offline road-risk alert system that runs in the car.</p>
<dl class="facts">
<dt>Built</dt><dd>November 2026. Phase 0 is in progress.</dd>
<dt>Stack</dt><dd>Python 3.12, DuckDB with the spatial extension, FastAPI, Streamlit and Folium, uv</dd>
<dt>Data</dt><dd>Väylävirasto open crash data, CC BY 4.0</dd>
<dt>Code</dt><dd><a href="${REPO.rr}">github.com/MdNoman1538/Finland-Road-Risk-Intelligence</a></dd>
${LIVE.rrDashboard ? `<dt>Live</dt><dd><a href="${LIVE.rrDashboard}">Map dashboard</a>${live(LIVE.rrApi, 'API docs')}</dd>` : ''}
<dt>Hosting</dt><dd>Dashboard on Streamlit Community Cloud (<a href="${file('rr', 'streamlit_app.py')}"><code>streamlit_app.py</code></a>), API on Vercel (<a href="${file('rr', 'deploy/vercel/README.md')}"><code>deploy/vercel/</code></a>)</dd>
</dl>

<h2>The data</h2>
<p>180,734 crashes and 309,834 participant records from 2014 to 2025, merged from two schema eras and three text encodings by one reproducible pipeline. Looking hard at the data changed the design:</p>
<ul>
<li>No year records the time of day, so lighting comes from the sun position instead of the clock (ADR-0002).</li>
<li>The source reuses crash IDs across years for different crashes, so the key is the year and the ID together (ADR-0008).</li>
<li>"Missing" was written eight different ways. Cleaning rules in code now turn all of them into NULL, and the database is rebuilt from raw files, never edited by hand.</li>
<li>173 crashes without coordinates are kept in a rejects table with the reason, not dropped silently.</li>
</ul>
${evidence(['project-status.md', file('rr', 'docs/project-status.md')], ['CLAUDE.md', file('rr', 'CLAUDE.md')])}

<h2>Architecture today</h2>
${today}

<h2>Where it is going</h2>
<p>Counting crashes inside a radius does not measure risk. The next phases estimate risk per road segment, relative to traffic, and conditioned on the lighting, surface and weather right now. The car will use precomputed risk tiles in memory rather than live database queries (ADR-0003).</p>
${target}

<h2>Roadmap</h2>
<p>Each phase ends with an exit criterion that can be checked.</p>
<ol start="0">
${phases.map(([name, exit]) => `<li><strong>${name}.</strong>${exit ? ` ${exit}` : ''}</li>`).join('\n')}
</ol>
${evidence(['docs/roadmap.md', file('rr', 'docs/roadmap.md')])}

<h2>Decisions</h2>
<ol>
${adrs.map(([f, t]) => `<li><a href="${file('rr', `docs/decisions/${f}`)}">${t}</a></li>`).join('\n')}
</ol>

<h2>Quality and measurements</h2>
<p>117 tests run on every pull request, and main only accepts changes with green CI. The crash database is a GitHub release asset pinned by a checksum in a lock file, so CI and every developer test against exactly the same data.</p>
<p>Point-risk lookups, measured on an Apple M3 with 16 GB: the median of 25 lookups at five Finnish city points.</p>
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
${evidence(['project-status.md', file('rr', 'docs/project-status.md')], ['ci.yml', file('rr', '.github/workflows/ci.yml')])}
`,
};
