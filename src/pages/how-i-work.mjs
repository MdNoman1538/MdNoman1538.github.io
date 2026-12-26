import { stageStrip } from '../content.mjs';
import { diagram } from '../diagram.mjs';
import { HARNESS_ARTICLE, LIVE, SITE, commit, evidence, file, stage, tree } from '../layout.mjs';

const toc = [
  ['stages', 'Six stages'],
  ['feature', 'One feature, start to finish'],
  ['harness', 'The harness'],
  ['quality', 'Quality'],
  ['governance', 'Governance'],
  ['safety', 'Safety'],
  ['security', 'Security'],
  ['limits', 'Limits'],
];

const pipeline = diagram({
  id: 'feature-pipeline',
  title: 'One feature, from ready to merged',
  desc:
    'Eight steps. A script computes the risk class. The implementer writes a design note with the failure modes first, then the tests, which are seen to fail, then the code, and proves the tests catch faults. Independent reviewers check the code and the requirements. Every finding is fixed and the reviewer who raised it verifies the fix. A merge gate, which is a script, refuses the merge if a report is missing or a must-fix is open. Last, the records and the traceability are written.',
  width: 790,
  height: 205,
  minWidth: 640,
  nodes: [
    { id: 'class', x: 6, y: 15, w: 178, h: 60, label: '1. Risk class,\nset by a script' },
    { id: 'design', x: 206, y: 15, w: 178, h: 60, label: '2. Design note:\nfailure modes first' },
    { id: 'tests', x: 406, y: 15, w: 178, h: 60, label: '3. Tests first,\nseen to fail' },
    { id: 'code', x: 606, y: 15, w: 178, h: 60, label: '4. Code, then prove\nthe tests' },
    { id: 'reviews', x: 6, y: 130, w: 178, h: 60, label: '5. Independent\nreviews' },
    { id: 'fix', x: 206, y: 130, w: 178, h: 60, label: '6. Fix, and the\nreviewer verifies' },
    { id: 'gate', x: 406, y: 130, w: 178, h: 60, label: '7. Merge gate:\na script decides', kind: 'gate' },
    { id: 'records', x: 606, y: 130, w: 178, h: 60, label: '8. Records and\ntraceability' },
  ],
  edges: [
    { from: 'class', to: 'design' },
    { from: 'design', to: 'tests' },
    { from: 'tests', to: 'code' },
    { from: 'code:bottom', to: 'reviews:top', via: [[695, 103], [95, 103]] },
    { from: 'reviews', to: 'fix' },
    { from: 'fix', to: 'gate' },
    { from: 'gate', to: 'records' },
  ],
  caption:
    'The design note is written for high and critical features. A critical feature adds two more steps: a reviewer attacks the design note before any code exists, and attacks the finished change before the merge.',
});

const classes = [
  [
    'Critical',
    "Leave a user unprotected, show one customer's data to another, or lose money",
    'A written design note, attacked by a reviewer before any code is written',
    'Code review at the highest effort, an attacker review, a requirements check, deliberate fault injection, and a user-view review for screens',
  ],
  ['High', 'Weaken security, damage data in a migration, or break a deployment', 'A written design note', 'A code review and a requirements check'],
  [
    'Routine',
    'Cause an ordinary, visible defect',
    'Tests written first, as for every class',
    'A code review and a requirements check, plus a deeper review of every few merged features together',
  ],
];

// The harness: what surrounds the model. `when` follows the split in HARNESS_ARTICLE:
// before the agent acts, or after it.
const harness = [
  ['Written rules', 'Before', 'The agent reads CLAUDE.md first: the design rules, the workflow and what it must ask me about.', 'CLAUDE.md', file('rr', 'CLAUDE.md')],
  ['Project memory', 'Before', 'The roadmap, the status file, the decision records and the devlog tell a new session where the work stands.', 'docs/', tree('rr', 'docs')],
  ['Roles and procedures', 'Before', 'Each agent on the build team has a model, an effort level and a written procedure for its role.', 'playbook, stage 3', stage(3)],
  ['Skills', 'Before', 'The projectViewer plugin gives Claude Code step-by-step instructions for setting the tool up and using it.', 'plugin/skills/', tree('pv', 'plugin/skills')],
  ['Hooks', 'After', "Claude Code hooks put each of the agent's edits on the map of the code as it happens.", 'hooks.json', file('pv', 'plugin/hooks/hooks.json')],
  ['Automated checks', 'After', 'Pre-commit hooks, tests and CI give the same answer every time and need no model.', 'ci.yml', file('pv', '.github/workflows/ci.yml')],
  ['Review agents', 'After', 'Agents that did not write the change check the code and the requirements.', 'playbook, stage 4', stage(4)],
  ['Final approval', 'After', 'I read the whole diff before anything is merged.', 'pull_request_template.md', file('pv', '.github/pull_request_template.md')],
];

const harnessList = (moment) =>
  `<ul>\n${harness
    .filter(([, when]) => when === moment)
    .map(([part, , what, label, href]) => `<li><strong>${part}:</strong> ${what} <a href="${href}">${label}</a></li>`)
    .join('\n')}\n</ul>`;

const checks = [
  ['Tests', 'The machine, on every commit', 'Behavior that breaks', 'Criteria nobody wrote down, and weak tests'],
  ['Proving the tests', 'The implementer, then a reviewer on critical features', 'Tests that would not notice a broken feature', 'Faults nobody thought to try'],
  ['Code review', 'An agent that did not write the change', 'Poor design, security slips, unclear code', 'Whether it is the right feature'],
  ['Requirements check', 'The requirements verifier', 'Missing behavior, and extra behavior nobody asked for', 'A mistake in the requirement itself'],
  ['Attacker review', 'A different model, on critical features', 'Races, leaks between customers, ways around a rule', 'Ordinary usability'],
  ['User-view review', 'An agent that never sees the code', 'Screens that work but cannot be used', 'Anything behind the screen'],
  ['Merge gate', 'A script', 'A skipped step, a missing report, an open must-fix', 'Whether the reports are any good'],
];

const gates = [
  ['Plan', 'A roadmap phase, and an ADR for anything hard to reverse', false],
  ['Branch', 'Short-lived, named after the change, never on main', false],
  ['Failing test', 'Every bug is reproduced in a test before it is fixed', true],
  ['Agent writes', 'Claude Code works from the rules in CLAUDE.md', false],
  ['Local checks', 'Pre-commit: lint, format, lockfile, no keys, no commits to main', true],
  ['Commit', 'Conventional Commit with a Changes: note per function', false],
  ['Pull request', 'One purpose, under about 400 changed lines', false],
  ['CI', 'Lint, tests, lockfiles, and generated files that match their source', true],
  ['Review', 'Claude Code /code-review as a second opinion, then I read every line', true],
  ['Deploy', 'GitHub Pages or Render. FarmAI is designed for GitOps with Argo CD', false],
];

const gateItems = gates
  .map(
    ([name, what, stop]) =>
      `<li${stop ? ' class="stop"' : ''}><strong>${name}</strong><span>${what}</span>${
        stop ? '<span class="visually-hidden"> (this gate can stop a change)</span>' : ''
      }</li>`,
  )
  .join('\n');

const attacks = [
  ['Unexpected input, on every field of every screen and every interface', 'Each is refused safely. Nothing wrong is saved and nothing internal is shown.'],
  ["Access: every action, as every role, against another customer's data", 'Each is refused unless the requirement allows it.'],
  ['Sign-in and sessions: guessing, reuse of old sessions, altered proofs of identity', 'Each attempt fails, and repeated attempts are slowed or locked.'],
  ['Hostile content: text written to be run as a query or code, dangerous files, forged requests', 'Nothing hostile is run, stored unsafely or shown back to another user.'],
  ['Components, secrets and settings, scanned on every artifact, the code history and the deployment', 'No high or critical finding is open.'],
  ['Timing: the same request twice, two users on one record, a step interrupted', 'No duplicate, no lost update, no half-finished state.'],
  ['Failure and recovery: a server stopped, the network cut, a backup restored', 'The product survives or recovers within its target, and the data returns complete.'],
];

export default {
  path: '/how-i-work.html',
  out: 'how-i-work.html',
  title: 'How I build | Md Abdullah Al Noman',
  description:
    'The method I build software with: six stages from one prompt to a staged rollout, and the controls for quality, governance, safety and security, with links to where each can be checked.',
  body: `
<div class="with-toc">
<nav class="toc" aria-label="On this page">
<p>On this page</p>
<ul>${toc.map(([id, label]) => `<li><a href="#${id}">${label}</a></li>`).join('')}</ul>
</nav>
<div>
<h1>How I build</h1>
<p class="lead">AI agents write the code and most of the documents. The method around them decides what they may do, who checks their work, and where a person has to sign. This page walks through that method and links to the places where you can check it.</p>

<section id="stages">
<h2>Six stages</h2>
<p>Each stage takes the output of the one before it. Agents draft, and the owner of the product decides. In my own projects I am the owner. The amber blocks list the decisions that wait for a person. None of them can be handed to an agent.</p>
${stageStrip({ detail: true })}
<p class="note"><strong>Where this stands.</strong> I wrote the method down as the <a href="${LIVE.pb}">AI build playbook</a> and refined it after a first real project. Stages 1 to 4 have been run end to end on that project. Stages 5 and 6 have not. They are built on tooling written and tested there and on established practice, so I treat them as the plan until my first full release.</p>
${evidence(['playbook, overview', `${LIVE.pb}#overview`], ['playbook, stage 5', stage(5)], ['README.md', file('pb', 'README.md')])}
</section>

<section id="feature">
<h2>One feature, start to finish</h2>
<p>The backlog from stage 2 is a list of issues. Each issue delivers a small set of requirements, and that is what I mean by a feature. In stage 4 every feature goes through the same pipeline, with one branch and one pull request each.</p>
${pipeline}
<p>How deep the checking goes depends on the risk class. A script works the class out from the files the feature changes, and nobody may lower it by hand.</p>
<div class="table-scroll">
<table>
<thead><tr><th scope="col">Class</th><th scope="col">A missed bug here could</th><th scope="col">Before the code</th><th scope="col">Checks before the merge</th></tr></thead>
<tbody>
${classes.map(([c, harm, before, after]) => `<tr><th scope="row">${c}</th><td>${harm}</td><td>${before}</td><td>${after}</td></tr>`).join('\n')}
</tbody>
</table>
</div>
<p>No agent reviews its own work. The implementer writes the tests and the code. A code reviewer and a requirements verifier read every change. For screens, a blind reviewer sees only the requirement and the running feature, never the code.</p>
${evidence(['playbook, stage 3', stage(3)], ['playbook, stage 4', stage(4)])}
</section>

<section id="harness">
<h2>The harness</h2>
<p>A coding agent is a model and everything around it: the instructions it reads, the tools it can use and the checks its work has to pass. The part around the model is called the harness, and building it is called harness engineering. When agents write the code, this is a large part of my engineering work.</p>
<p>The harness works at two moments. Some parts steer the agent before it acts, and others check the result afterwards. I take that split from <a href="${HARNESS_ARTICLE}">Birgitta Böckeler's article on harness engineering</a>. These are the parts I use:</p>
<p><strong>Before the agent acts</strong></p>
${harnessList('Before')}
<p><strong>After the agent acts</strong></p>
${harnessList('After')}
<p>In the playbook the harness is built in stage 3, before any product code. Every automated gate has to be seen refusing a bad change before it is trusted. In stage 4 the harness learns from the work: when reviews raise the same kind of finding twice, it goes on a list that every implementer reads, and later into the written procedure for that role.</p>
${evidence(['playbook, stage 3', stage(3)], ['playbook, stage 4', stage(4)])}
</section>

<section id="quality">
<h2>Quality</h2>
<p>No single check is trusted alone. Each one compares the work with something different, and each has a blind spot that another covers.</p>
<div class="table-scroll">
<table>
<thead><tr><th scope="col">Check</th><th scope="col">Done by</th><th scope="col">Catches</th><th scope="col">Misses</th></tr></thead>
<tbody>
${checks.map(([c, by, catches, misses]) => `<tr><th scope="row">${c}</th><td>${by}</td><td>${catches}</td><td>${misses}</td></tr>`).join('\n')}
</tbody>
</table>
</div>
<p>Pace is a separate setting from quality. The owner can change how many features run at once, at any time. That never changes a review, a test or a fix rule. When time or budget runs short, the build slows down and no check is skipped.</p>
${evidence(['playbook, stage 4', stage(4)], ['playbook, stage 3', stage(3)])}

<h3 id="gates">In my repositories: every change passes the same gates</h3>
<p>These are the ten steps a change goes through in my public projects, whether the agent wrote it or I did. It reaches main only after all of them.</p>
<ol class="gates">
${gateItems}
</ol>
<p class="legend">An amber bar marks a gate that can stop a change.</p>
${evidence(
  ['CONTRIBUTING.md', file('pv', 'CONTRIBUTING.md')],
  ['ADR-0004', file('pv', 'docs/decisions/0004-development-workflow.md')],
  ['.pre-commit-config.yaml', file('pv', '.pre-commit-config.yaml')],
)}

<h3 id="tests">Tests are the contract</h3>
<p>Tests decide when the agent's work is done. Every bug fix starts with a test that fails for the right reason. In the road-risk project, the commit that reproduced a failure on a fresh environment came first, and the fix followed in the next commit.</p>
<p>Some tests guard the architecture itself. A layout test fails if a moved file points at the wrong folder. Finland Road Risk Intelligence runs 117 tests and projectViewer over 90, on every pull request.</p>
${evidence(
  ['failing test', commit('rr', 'b6c6c9b')],
  ['the fix', commit('rr', '45e94f4')],
  ['test_project_layout.py', file('rr', 'tests/test_project_layout.py')],
  ['project-status.md', file('rr', 'docs/project-status.md')],
)}

<h3 id="ci">What CI checks</h3>
<p>CI also checks the things people forget. In the Python projects it installs exactly the locked dependency versions, and it fails when a generated file drifts from its source.</p>
<div class="table-scroll">
<table>
<thead><tr><th scope="col">Project</th><th scope="col">Checked on every pull request</th><th scope="col">Delivered to</th></tr></thead>
<tbody>
<tr><td><a href="/projects/project-viewer.html">projectViewer</a></td><td>Ruff lint and format. The lock file matches pyproject.toml. pytest. Viewer unit tests and production build. The viewer shipped inside the Python package matches its source.</td><td>Installed from GitHub with uv, and the Claude Code plugin marketplace</td></tr>
<tr><td><a href="/projects/road-risk.html">Finland Road Risk Intelligence</a></td><td>Ruff lint and format. The lock file matches pyproject.toml. Render's requirements file matches the lock file. pytest against the checksum-verified crash database.</td><td>Render (dashboard and API)</td></tr>
<tr><td><a href="/projects/learning-site.html">AI-Driven Development Learning</a></td><td>Coverage check: every dependency and decision is explained. Type check. Build.</td><td>GitHub Pages, deployed by GitHub Actions</td></tr>
<tr><td><a href="/projects/farmai.html">FarmAI</a> (designed)</td><td>Build, test, scan and sign every change. Architecture tests keep module boundaries.</td><td>Kubernetes, with Helm and Argo CD (GitOps)</td></tr>
<tr><td>This site</td><td>Pages rebuilt from source match the committed HTML. Every internal link and anchor resolves.</td><td>GitHub Pages</td></tr>
</tbody>
</table>
</div>
${evidence(
  ['ci.yml (projectViewer)', file('pv', '.github/workflows/ci.yml')],
  ['ci.yml (road risk)', file('rr', '.github/workflows/ci.yml')],
  ['deploy.yml (learning site)', file('ls', '.github/workflows/deploy.yml')],
)}
</section>

<section id="governance">
<h2>Governance</h2>
<p>A person makes every decision that matters, the rules are written where the agent reads them, and what happened can be traced afterwards.</p>

<h3 id="decides">A person decides</h3>
<p>Each stage lists the decisions that belong to the owner, and the work waits for them. The owner sets what blocks a merge, what counts as critical, the budget, and go or no-go for a release. A rule change that reduces checking needs the owner's approval and is recorded as a decision. A change that adds checking needs no approval.</p>
<p>In my repositories the agent asks me before pushing, opening or merging a pull request, or changing GitHub settings. The pull request template ends with a box I tick myself: I have read and understood every line of this diff, including AI-written code.</p>
${evidence(
  ['playbook, stage 4', stage(4)],
  ['CLAUDE.md', file('pv', 'CLAUDE.md')],
  ['pull_request_template.md', file('pv', '.github/pull_request_template.md')],
)}

<h3 id="rules">Written rules for the agent</h3>
<p>Every repository has a CLAUDE.md that the agent reads first. It holds three kinds of rules:</p>
<ul>
<li>Design rules the code must keep, such as "the LLM never makes the safety decision" in the road-risk project, or "recording is deterministic, never an LLM" in projectViewer.</li>
<li>Workflow rules: never commit to main, fix bugs test-first, measure instead of guessing.</li>
<li>Documentation duties for every session: a devlog entry, an updated status file, and an ADR for any significant decision.</li>
</ul>
<p>Rules that must never break are also tests. In projectViewer, tests check that the Claude Code hook can never block the agent and that a user's settings file is merged, never replaced.</p>
${evidence(['CLAUDE.md (road risk)', file('rr', 'CLAUDE.md')], ['CLAUDE.md (projectViewer)', file('pv', 'CLAUDE.md')])}

<h3 id="records">Records and traceability</h3>
<p>In the playbook every requirement gets an ID. The issue lists the requirement IDs it delivers, a test's name begins with the ID, and every commit message ends with the requirement and the task. A script fills the traceability matrix from those names and fails on any gap. Nobody fills it in by hand.</p>
<p>An agent forgets everything between sessions, so the project has to remember. Each project has a roadmap of phases with exit criteria, and decision records (ADRs) for anything hard to reverse. Accepted ADRs are never rewritten. A later decision supersedes them, so the reasoning stays readable. Every session ends with a devlog entry that records the reasoning, the surprises and the dead ends.</p>
<p>The commit message is part of the record. Every commit has a Changes: section with one line per changed function, and projectViewer shows each note on the code it names:</p>
<pre><code>fix(tax): new VAT rate

Changes:
- shop/tax.py::rate: changed. Returns the new rate.
- shop/tax.py::label: new. Name shown on receipts.
Refs #7</code></pre>
<p>projectViewer's Claude Code plugin also records every edit, prompt and stop on a local server. The hook prints nothing and always succeeds, so it can never block the agent. Prompt text is recorded only if I opt in, and nothing leaves the machine.</p>
${evidence(
  ['playbook, stage 2', stage(2)],
  ['docs/roadmap.md', file('rr', 'docs/roadmap.md')],
  ['docs/decisions/', tree('pv', 'docs/decisions')],
  ['docs/devlog/', tree('rr', 'docs/devlog')],
  ['hooks.json', file('pv', 'plugin/hooks/hooks.json')],
)}

<h3 id="lead">One lead, no side channels</h3>
<p>The owner talks to one lead agent. The lead briefs specialist agents and reads their short reports. Agents do not message each other, and the owner does not message agents, so nothing is said that is not recorded. Files are the source of truth. If a report and a file disagree, the file is right.</p>
${evidence(['playbook, agents', `${LIVE.pb}#agents`])}
</section>

<section id="safety">
<h2>Safety</h2>

<h3 id="final-call">The model never makes the final call</h3>
<p>The road-risk project fixes this in its first decision record. The risk decision and the alert trigger come from deterministic code and a calibrated statistical model. An LLM may explain an alert afterwards, and if it fails the alerts still work.</p>
<p>In PR World the AI can raise a risk but never lower it. A check that did not run shows as "Not checked", never as a pass, and a named person signs.</p>
${evidence(
  ['ADR-0001 (road risk)', file('rr', 'docs/decisions/0001-llm-is-not-the-risk-decision-maker.md')],
  ['CLAUDE.md (road risk)', file('rr', 'CLAUDE.md')],
  ['README.md (PR World)', file('pw', 'README.md')],
)}

<h3 id="measured">Claims come from measurements</h3>
<p>Performance and data claims come only from measurements that were actually run, with the method written down. In the road-risk project a point-risk lookup took 78 ms. Measuring showed that most of that time went on opening a database connection and loading the spatial extension on every call. Reusing one connection brought it to 15 ms.</p>
${evidence(['project-status.md', file('rr', 'docs/project-status.md')], ['CONTRIBUTING.md', file('pv', 'CONTRIBUTING.md')])}

<h3 id="rollout">A release goes out in steps</h3>
<p>In the playbook, go or no-go is decided on a pack of evidence, and a missing report means no-go. The approved release goes to a small pilot group first. Each wider group waits for the owner's decision on the numbers from the last one.</p>
<p>The rollback is rehearsed with data before any user is reached. If something breaks in production, the rule is to go back first and investigate second. A business date can cut scope. It never cuts a check.</p>
${evidence(['playbook, stage 5', stage(5)], ['playbook, stage 6', stage(6)])}

<h3 id="failure-modes">What goes wrong with AI-written code, and what I do about it</h3>
<div class="table-scroll">
<table>
<thead><tr><th scope="col">What goes wrong</th><th scope="col">What I do about it</th><th scope="col">Where it lives</th></tr></thead>
<tbody>
<tr><td>The agent sounds sure about something that isn't true</td><td>Every link or finding carries evidence or a certainty label (proven, inferred, pattern). No cited line, no finding.</td><td><a href="${file('pv', 'docs/decisions/0002-world-format.md')}">projectViewer ADR-0002</a>, <a href="${file('pw', 'README.md')}">PR World rules</a></td></tr>
<tr><td>Context is lost between sessions</td><td>The agent reads the roadmap, the status file and the ADRs before non-trivial work. Each session leaves a devlog entry.</td><td><a href="${file('rr', 'CLAUDE.md')}">CLAUDE.md</a></td></tr>
<tr><td>More code than a person can review</td><td>Small pull requests with one purpose, and a map of what each change affects</td><td><a href="${file('pv', 'CONTRIBUTING.md')}">CONTRIBUTING.md</a>, <a href="/projects/project-viewer.html">projectViewer</a></td></tr>
<tr><td>Tests share the agent's blind spots</td><td>Bug fixes start with a failing test. In PR World, a test agent writes tests from the ticket without seeing the code.</td><td><a href="${file('rr', 'CLAUDE.md')}">CLAUDE.md</a>, <a href="/projects/pr-world.html">PR World</a></td></tr>
<tr><td>An LLM ends up making a safety decision</td><td>Risk scoring stays deterministic. The LLM only explains, after the fact.</td><td><a href="${file('rr', 'docs/decisions/0001-llm-is-not-the-risk-decision-maker.md')}">Road risk ADR-0001</a></td></tr>
<tr><td>Secrets or private data reach the repository</td><td>Pre-commit detects private keys. Environment files and raw data are never committed. Public repositories follow written content rules.</td><td><a href="${file('pv', '.pre-commit-config.yaml')}">.pre-commit-config.yaml</a>, <a href="${file('ls', 'docs/decisions/0004-public-content-rules.md')}">ADR-0004</a></td></tr>
<tr><td>The agent acts outside its task</td><td>It asks me before pushing, opening or merging pull requests, or changing GitHub settings.</td><td><a href="${file('pv', 'CLAUDE.md')}">CLAUDE.md</a></td></tr>
</tbody>
</table>
</div>
</section>

<section id="security">
<h2>Security</h2>

<h3 id="attack">The product is attacked before release</h3>
<p>In stage 5 two agents work every screen of the product on a test environment. One uses it correctly. The other tries to break it. They never share a context, so the second does not inherit the first one's idea of how the product is meant to be used. Each path they take is saved as a script, so the whole campaign runs again on every new release candidate.</p>
<div class="table-scroll">
<table>
<thead><tr><th scope="col">What is tried</th><th scope="col">Passes when</th></tr></thead>
<tbody>
${attacks.map(([what, pass]) => `<tr><td>${what}</td><td>${pass}</td></tr>`).join('\n')}
</tbody>
</table>
</div>
<p>On critical features the attack starts earlier. A reviewer tries to break the design note before any code is written, and then tries to break the finished change.</p>
${evidence(['playbook, stage 5', stage(5)], ['playbook, stage 4', stage(4)])}

<h3 id="coverage">Coverage against a named checklist</h3>
<p>Coverage is measured against a recognized security checklist, chosen for the kind of product. Every item is mapped to the test that covers it. An item with no passing test, and no reason approved by the owner by name, blocks the release.</p>
<p>Full coverage means every item on that list has a passing test. It does not mean the product has no weakness, because no list contains the weakness nobody has thought of yet. That is why the release still goes out in steps and keeps a rehearsed way back.</p>
${evidence(['playbook, stage 5', stage(5)])}

<h3 id="repo-security">In my repositories</h3>
<ul>
<li>Pre-commit hooks refuse a commit that contains a private key, and refuse commits to main.</li>
<li>Environment files, raw data and personal data are never committed.</li>
<li>The public sites follow written content rules: no phone number, no email address, no local paths, no secrets.</li>
<li>The CI of this site runs with read-only access to the repository.</li>
<li>In PR World the server enforces access and logs it in a hash-chained audit log.</li>
<li>FarmAI's delivery pipeline is designed to build, test, scan and sign every change.</li>
</ul>
${evidence(
  ['.pre-commit-config.yaml', file('pv', '.pre-commit-config.yaml')],
  ['CLAUDE.md (road risk)', file('rr', 'CLAUDE.md')],
  ['ADR-0002 (this site)', `${SITE.source}/blob/main/docs/decisions/0002-public-content-rules.md`],
  ['ci.yml (this site)', `${SITE.source}/blob/main/.github/workflows/ci.yml`],
  ['README.md (PR World)', file('pw', 'README.md')],
)}
</section>

<section id="limits">
<h2>Limits</h2>
<ul>
<li>Stages 5 and 6 have not been run end to end yet. Until my first full release they are the plan.</li>
<li>The build loop is AI checking AI against written requirements. That catches broken code, missed criteria and security holes. It does not show whether real users can use the product. The first check that is not AI checking AI is a person using the product in stage 5.</li>
<li>Agents built on the same models share blind spots. Where a product holds other people's data or money, the playbook recommends a test by people outside the project.</li>
<li>Many small agents use more tokens than one long conversation, because each one starts cold and reads its inputs again. What that buys is a project that survives any interrupted session.</li>
</ul>
${evidence(['playbook, stage 4', stage(4)], ['playbook, stage 5', stage(5)], ['playbook, agents', `${LIVE.pb}#agents`])}
</section>
</div>
</div>
`,
};
