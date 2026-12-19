import { diagram } from '../diagram.mjs';
import { LIVE, REPO, evidence, file, live } from '../layout.mjs';

const pipeline = diagram({
  id: 'pw-pipeline',
  title: 'PR World: how a pull request is built and reviewed',
  desc:
    'Build row: a requirement agent writes the ticket, a builder agent writes the code one commit per step, a bug planter adds hidden defects in test runs only, a test agent writes tests without seeing the code, dotnet builds and runs the tests, and a Roslyn cartographer maps the code. Review row: six specialist reviewers work blind to each other, an evidence gate drops any finding without a real cited line, a validator panel of two to five models votes on critical findings, code computes the trust level, and a named person signs.',
  width: 1000,
  height: 270,
  minWidth: 860,
  nodes: [
    { id: 'req', x: 20, y: 30, w: 145, h: 56, label: 'Requirement\nagent' },
    { id: 'builder', x: 181, y: 30, w: 145, h: 56, label: 'Builder: one\ncommit per step' },
    { id: 'planter', x: 342, y: 30, w: 145, h: 56, label: 'Bug planter\n(test runs only)', kind: 'muted' },
    { id: 'tester', x: 503, y: 30, w: 145, h: 56, label: 'Test agent,\nblind to the code' },
    { id: 'build', x: 664, y: 30, w: 145, h: 56, label: 'dotnet build\nand tests' },
    { id: 'map', x: 825, y: 30, w: 145, h: 56, label: 'Roslyn\ncartographer' },
    { id: 'reviewers', x: 20, y: 190, w: 170, h: 56, label: 'Six specialist\nreviewers, blind' },
    { id: 'evidence', x: 215, y: 190, w: 170, h: 56, label: 'Evidence gate: no\nline, no finding' },
    { id: 'panel', x: 410, y: 190, w: 170, h: 56, label: 'Validator panel:\n2 to 5 models vote' },
    { id: 'trust', x: 605, y: 190, w: 170, h: 56, label: 'Trust level\ncomputed by code', kind: 'gate' },
    { id: 'person', x: 800, y: 190, w: 170, h: 56, label: 'A named\nperson signs', kind: 'strong' },
  ],
  edges: [
    { from: 'req', to: 'builder' },
    { from: 'builder', to: 'planter', kind: 'dashed' },
    { from: 'planter', to: 'tester', kind: 'dashed' },
    { from: 'tester', to: 'build' },
    { from: 'build', to: 'map' },
    { from: 'map:bottom', to: 'reviewers:top', via: [[897.5, 138], [105, 138]] },
    { from: 'reviewers', to: 'evidence' },
    { from: 'evidence', to: 'panel' },
    { from: 'panel', to: 'trust' },
    { from: 'trust', to: 'person' },
  ],
  caption:
    'The bug planter runs only in test runs, with a hidden answer key, so the reviewer itself can be measured. It is not part of the review process.',
});

const prs = [
  ['PR-1', 'Feature', 'Customer onboarding and identity checks (KYC)'],
  ['PR-2', 'Feature', 'Payments between accounts, with an idempotency key and a daily limit'],
  ['PR-3', 'Feature', 'Currency exchange and cross-currency payments'],
  ['PR-4', 'Feature', 'Fees for cross-currency payments, with a quote'],
  ['PR-5', 'Feature', 'Debit cards: issue, freeze, cancel, authorize'],
  ['PR-6', 'Feature', 'Term deposits with interest'],
  ['PR-7', 'Feature', 'Loans with four-eyes approval and payout'],
  ['PR-8', 'Feature', 'Monthly account statements'],
  ['PR-9', 'Config', 'Swedish launch: default currency SEK, daily limit 5,000. A small change with a big impact.'],
  ['PR-10', 'Refactor', 'One shared rounding rule for money, with no change in behavior'],
  ['PR-11', 'Bug fix', 'Customer charged twice when the app retried'],
  ['PR-12', 'Feature', 'Hold large payments to new payees for review'],
];

const rules = [
  'No evidence, no finding.',
  'The AI can only raise risk, never lower it.',
  'Reviewer roles work blind.',
  'Only new test failures count.',
  'Labels and trust are computed by code.',
  '"Not checked" is never a pass.',
  'Nothing is deleted.',
  'The server enforces access and logs it in a hash-chained audit log.',
];

export default {
  path: '/projects/pr-world.html',
  out: 'projects/pr-world.html',
  title: 'PR World: Seeing Is Believing | Md Abdullah Al Noman',
  description:
    'Junction 2026, Tieto challenge "Earned Trust in AI Code": a reviewer for pull requests written by AI agents. Every finding must cite a real line. The AI reviews, and a named person decides.',
  body: `
<p class="crumbs"><a href="/projects/">Projects</a></p>
<h1>PR World: Seeing Is Believing</h1>
<p class="lead">AI agents now write pull requests faster than people can read them. PR World shows a reviewer what to trust before they read a single line: a map of the whole system, findings that must cite a real line, trust computed by code from test evidence, and a named person who signs. The AI never approves.</p>
<dl class="facts">
<dt>Built</dt><dd>November 2026, in 48 hours at the Junction hackathon</dd>
<dt>Challenge</dt><dd>Tieto, "Earned Trust in AI Code"</dd>
<dt>Stack</dt><dd>Python, FastAPI and SQLite. Gemini by default, with OpenAI, Anthropic or local models per role. A C# and .NET 8 test bank. A custom 2.5D viewer.</dd>
<dt>Code</dt><dd><a href="${REPO.pw}">github.com/MdNoman1538/pr-world</a></dd>
${LIVE.pw ? `<dt>Live</dt><dd><a href="${LIVE.pw}">The finished 12-PR run</a>, read-only</dd>` : ''}
<dt>Hosting</dt><dd>A static showcase of the finished run on Vercel (<a href="${file('pw', 'showcase/README.md')}"><code>showcase/</code></a>), no backend</dd>
</dl>
<p class="small">A reference implementation that illustrates the concept. It is not a product.</p>

<h2>How a pull request is built and reviewed</h2>
${pipeline}
<p>Each pull request is reviewed on a 2.5D map of the code. The changed module is highlighted, everything it affects is marked, and the reviewer can zoom from the whole bank down to one line, with a plain-language note on what the change means for customers.</p>

<h2>Eight rules, locked in code</h2>
<ul>
${rules.map((r) => `<li>${r}</li>`).join('\n')}
</ul>
${evidence(['README.md', file('pw', 'README.md')])}

<h2>The test bank</h2>
<p>To test the reviewer on realistic work, AI agents built Nordbank, a simulated bank in C# and .NET, over 12 pull requests. The platform team's seed covers authentication, accounts, the ledger, audit and notifications, with one rulebook per module. Money moves only through a multi-currency ledger, and personal data is marked and kept out of the audit trail.</p>
<div class="table-scroll">
<table>
<thead><tr><th scope="col">Pull request</th><th scope="col">Type</th><th scope="col">What it does</th></tr></thead>
<tbody>
${prs.map(([id, type, what]) => `<tr><td>${id}</td><td>${type}</td><td>${what}</td></tr>`).join('\n')}
</tbody>
</table>
</div>
<p>Hidden defects were planted in eight of the pull requests. PR-3, PR-6, PR-9 and PR-11 are clean on purpose, to measure false alarms.</p>
${evidence(['world-v5/README.md', file('pw', 'world-v5/README.md')])}

<h2>What a team can configure</h2>
<ul>
<li>Review coverage is Full, Essential or Custom per risk tier. A check that is switched off shows as "Not checked", never as passed.</li>
<li>Each reviewer role can use its own model, with a budget cap and areas that stay on local models only.</li>
<li>People see the changes and their impact, but open a module's code only with access. Access requests, sign-offs and merge rules all go into the audit log.</li>
</ul>
${evidence(['ai-reviewer/MANUAL.md', file('pw', 'ai-reviewer/MANUAL.md')])}

<h2>Limits</h2>
<ul>
<li>All agents use the same Gemini model unless configured otherwise, and the app warns when reviewer roles share one model.</li>
<li>Calibration on 12 pull requests shows the method, not a result. The confidence number is labeled uncalibrated.</li>
</ul>
`,
};
