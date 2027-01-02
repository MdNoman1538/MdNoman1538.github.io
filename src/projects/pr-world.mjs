import { diagram } from '../diagram.mjs';
import { LIVE, REPO, evidence, file, tree } from '../layout.mjs';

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
  slug: 'pr-world',
  name: 'PR World',
  kind: 'Junction 2026 hackathon',
  when: 'November 2026',
  summary: 'A reviewer for pull requests written by AI agents. Every finding cites a real line, and a named person signs.',
  description:
    'Junction 2026, Tieto challenge "Earned Trust in AI Code": a reviewer for pull requests written by AI agents. Every finding must cite a real line. The AI reviews, and a named person decides.',
  lead: 'AI agents write pull requests faster than people can read them. PR World shows a reviewer what to trust before they read a single line.',
  links: { live: LIVE.pw, liveLabel: 'See the 12-PR run', code: REPO.pw },
  facts: [
    ['Built', 'In 48 hours at the Junction hackathon'],
    ['Challenge', 'Tieto, "Earned Trust in AI Code"'],
    ['Status', 'A reference implementation of the idea, not a product'],
  ],
  does: [
    'Puts each pull request on a 2.5D map of the code: what changed, and everything it affects.',
    'Zooms from the whole bank down to one line, with a plain note on what the change means for customers.',
    'Six specialist reviewers work blind to each other. A finding without a real cited line is dropped.',
    'Code computes the trust level from test evidence. The AI never approves.',
  ],
  shots: [
    { id: 'main', alt: 'Pull request 7 on the map of the bank, with the changed modules in red and the reviewer findings beside it', caption: 'PR-7, loans. The reviewer found that officers could approve their own loans, a bug planted on purpose.' },
    { id: 'list', alt: 'List of pull requests with verdict, trust level and findings', caption: 'The run with its verdicts. Three had a planted bug. The rest of the red is the reviewer on code the agents wrote.' },
    { id: 'bank', alt: 'The whole simulated bank as a map of connected blocks', caption: 'The whole bank. Height is the amount inside, color is risk.' },
  ],
  built: {
    line: 'Agents built a bank in 12 pull requests, with bugs hidden on purpose, so the reviewer itself could be tested.',
    intro: 'A reviewer needs something real to review. So agents built Nordbank, a simulated bank, one pull request at a time, and other agents hid bugs in it. These are the steps each pull request went through.',
    steps: [
      { short: 'Ticket', name: 'Requirement', state: 'done', agent: 'One agent writes the ticket for the next pull request in the plan.', evidence: [['plan/prs.yaml', file('pw', 'world-v5/plan/prs.yaml')]] },
      { short: 'Build', name: 'Build', state: 'done', agent: 'A builder writes the C# code, one commit per step.', evidence: [['agents.py', file('pw', 'world-v5/agents/agents.py')]] },
      { short: 'Hide bugs', name: 'Hide bugs', state: 'done', agent: 'A planter hid three defects, in PR-2, PR-7 and PR-12. The reviewer caught all three.', evidence: [['answer_key.yaml', file('pw', 'world-v5/plan/answer_key.yaml')]] },
      { short: 'Blind tests', name: 'Blind tests', state: 'done', agent: 'A test agent writes tests without seeing the code. Then the real build and tests run.', evidence: [['world-v5/README.md', file('pw', 'world-v5/README.md')]] },
      { short: 'Review', name: 'Review', state: 'done', agent: 'Six blind specialists, an evidence gate, and two to five models that vote on critical findings.', evidence: [['reviewer/', tree('pw', 'ai-reviewer/backend/reviewer')]] },
      { short: 'Sign', name: 'Sign', state: 'partly', note: 'Part of the app. The public showcase is read only and has no signing.', agent: 'Prepares the feedback. It cannot approve.', ownerLabel: 'A named person', owner: 'signs each changed module, or writes down the risk they accept.', evidence: [['server/README.md', file('pw', 'world-v5/server/README.md')]] },
    ],
    harness: [
      { name: 'Module rulebooks', when: 'before', what: 'Each module of the bank has written rules the builder must keep.', evidence: ['world-v5/README.md', file('pw', 'world-v5/README.md')] },
      { name: 'Blind roles', when: 'before', what: 'The builder, the test agent and the reviewers never see the answer key.', evidence: ['world-v5/README.md', file('pw', 'world-v5/README.md')] },
      { name: 'Team policy', when: 'before', what: 'Coverage, models per role, a budget cap and areas that stay on local models.', evidence: ['MANUAL.md', file('pw', 'ai-reviewer/MANUAL.md')] },
      { name: 'Evidence gate', when: 'after', stops: true, what: 'No real line, no finding.', evidence: ['gate.py', file('pw', 'ai-reviewer/backend/reviewer/gate.py')] },
      { name: 'Validator panel', when: 'after', what: 'Several models vote on each critical finding. A lost vote lowers it but never deletes it.', evidence: ['validator.py', file('pw', 'ai-reviewer/backend/reviewer/validator.py')] },
      { name: 'Sign-off', when: 'after', stops: true, what: 'A person signs, and the audit log records it.', evidence: ['server/README.md', file('pw', 'world-v5/server/README.md')] },
    ],
    tech: [
      { group: 'Reviewer', items: [['Python and Starlette', 'Runs the agents and serves the app'], ['Gemini', 'Default model. OpenAI, Anthropic or local models can take any role'], ['SQLite', 'Stores the reviewer\'s records']] },
      { group: 'Test bank', items: [['C# and .NET 8', 'The simulated bank the agents built'], ['Roslyn', 'Reads the C# code and draws the map from it']] },
      { group: 'Viewer', items: [['React and deck.gl', 'The 2.5D map in the browser'], ['Vercel', 'Hosts the finished run as a static site']] },
    ],
  },
  sections: [
    { id: 'pipeline', title: 'From ticket to signature', peek: 'The whole pipeline in one diagram', html: pipeline },
    { id: 'rules', title: 'Eight rules, locked in code', peek: 'No evidence, no finding', html: `<ul>\n${rules.map((r) => `<li>${r}</li>`).join('\n')}\n</ul>\n${evidence(['README.md', file('pw', 'README.md')])}` },
    {
      id: 'bank',
      title: 'The 12 pull requests',
      peek: 'KYC, payments, loans and more',
      html: `<div class="table-scroll" tabindex="0" role="region" aria-label="The 12 pull requests">
<table>
<thead><tr><th scope="col">Pull request</th><th scope="col">Type</th><th scope="col">What it does</th></tr></thead>
<tbody>
${prs.map(([id, type, what]) => `<tr><td>${id}</td><td>${type}</td><td>${what}</td></tr>`).join('\n')}
</tbody>
</table>
</div>
<p>PR-2, PR-7 and PR-12 each had one planted bug. The other nine had none.</p>
${evidence(['answer_key.yaml', file('pw', 'world-v5/plan/answer_key.yaml')])}`,
    },
  ],
  limits: [
    'Seven of the nine pull requests without a planted bug also got a critical finding. Whether each one is right is for a person to judge.',
    'All agents use the same Gemini model unless configured otherwise. The app warns when reviewer roles share one model.',
    'Calibration on 12 pull requests shows the method, not a result. The confidence number is labeled uncalibrated.',
  ],
};
