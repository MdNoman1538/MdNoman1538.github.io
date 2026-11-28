import { commit, evidence, file, tree } from '../layout.mjs';

const toc = [
  ['architecture', 'Architecture first'],
  ['rules', 'Written rules for the agent'],
  ['small-changes', 'Small, reviewed changes'],
  ['tests', 'Tests as the contract'],
  ['ci', 'CI/CD'],
  ['on-track', 'Staying on track'],
  ['hooks', 'Claude Code hooks'],
  ['failure-modes', 'AI failure modes'],
  ['everyday', 'AI outside coding'],
];

export default {
  path: '/how-i-work.html',
  out: 'how-i-work.html',
  title: 'How I work with AI coding agents – Md Abdullah Al Noman',
  description:
    'Architecture first, written rules for the agent, small reviewed changes, tests, CI/CD, Claude Code hooks, and how I handle the ways AI-written code goes wrong.',
  body: `
<div class="with-toc">
<nav class="toc" aria-label="On this page">
<p>On this page</p>
<ul>${toc.map(([id, label]) => `<li><a href="#${id}">${label}</a></li>`).join('')}</ul>
</nav>
<div>
<h1>How I work with AI coding agents</h1>
<p class="lead">Claude Code writes most of my code. Everything around it is there for two reasons: so I can check what it writes before it reaches main, and so the next session starts from what is written down rather than from what anyone remembers.</p>

<section id="architecture">
<h2>Architecture first</h2>
<p>Each project has a roadmap of phases with exit criteria, an architecture description, and decision records (ADRs) for anything hard to reverse. Accepted ADRs are never rewritten. A later decision supersedes them, so the reasoning stays readable.</p>
<p>Exit criteria are concrete. The road-risk project leaves Phase 0 only when CI is green on a clean machine, the API works in a fresh environment, setup takes one command, and main is protected. FarmAI's architecture is a versioned specification with 41 C4, UML and data-model diagrams.</p>
${evidence(
  ['docs/roadmap.md', file('rr', 'docs/roadmap.md')],
  ['docs/architecture.md', file('rr', 'docs/architecture.md')],
  ['docs/decisions/', tree('pv', 'docs/decisions')],
)}
</section>

<section id="rules">
<h2>Written rules for the agent</h2>
<p>Every repository has a CLAUDE.md that the agent reads first. It holds three kinds of rules:</p>
<ul>
<li>Design rules the code must keep, such as "the LLM never makes the safety decision" in the road-risk project, or "recording is deterministic, never an LLM" in projectViewer.</li>
<li>Workflow rules: never commit to main, fix bugs test-first, measure instead of guessing, and ask me before pushing, opening or merging pull requests, or changing GitHub settings.</li>
<li>Documentation duties for every session, described under <a href="#on-track">Staying on track</a>.</li>
</ul>
<p>Rules that must never break are also tests. In projectViewer, tests check that the Claude Code hook can never block the agent and that a user's settings file is merged, never replaced.</p>
${evidence(['CLAUDE.md (road risk)', file('rr', 'CLAUDE.md')], ['CLAUDE.md (projectViewer)', file('pv', 'CLAUDE.md')])}
</section>

<section id="small-changes">
<h2>Small, reviewed changes</h2>
<p>I use GitHub Flow: main always works, and every change arrives on a short-lived branch through a pull request. Commits follow Conventional Commits and explain why. A pull request has one purpose and aims at under 400 changed lines. Review is the bottleneck on purpose, because an agent writes code faster than a person can verify it.</p>
<p>Pre-commit hooks refuse commits to main and any file containing a private key. Branch protection requires green CI. Claude Code's /code-review gives a second opinion on each pull request, and I decide which findings are real. The pull request template ends with a box I tick myself: I have read and understood every line of this diff, including AI-written code.</p>
${evidence(
  ['CONTRIBUTING.md', file('pv', 'CONTRIBUTING.md')],
  ['pull_request_template.md', file('pv', '.github/pull_request_template.md')],
  ['.pre-commit-config.yaml', file('pv', '.pre-commit-config.yaml')],
  ['ADR-0005 (AI code review)', file('rr', 'docs/decisions/0005-ai-code-review-strategy.md')],
)}
</section>

<section id="tests">
<h2>Tests as the contract</h2>
<p>Tests decide when the agent's work is done. Every bug fix starts with a test that fails for the right reason. In the road-risk project, the commit that reproduced a failure on a fresh environment came first, and the fix followed in the next commit.</p>
<p>Some tests guard the architecture itself: a layout test fails if a moved file points at the wrong folder. Finland Road Risk Intelligence runs 117 tests and projectViewer over 90, on every pull request.</p>
${evidence(
  ['failing test', commit('rr', 'b6c6c9b')],
  ['the fix', commit('rr', '45e94f4')],
  ['test_project_layout.py', file('rr', 'tests/test_project_layout.py')],
  ['project-status.md', file('rr', 'docs/project-status.md')],
)}
</section>

<section id="ci">
<h2>CI/CD</h2>
<p>CI checks what people forget, not only what they get wrong. In the Python projects it installs exactly the locked dependency versions, and it fails when a generated file drifts from its source.</p>
<div class="table-scroll">
<table>
<thead><tr><th scope="col">Project</th><th scope="col">Checked on every pull request</th><th scope="col">Delivered to</th></tr></thead>
<tbody>
<tr><td><a href="/projects/project-viewer.html">projectViewer</a></td><td>Ruff lint and format; lock file matches pyproject.toml; pytest; viewer unit tests and production build; the viewer shipped inside the Python package matches its source</td><td>Installed from GitHub with uv; Claude Code plugin marketplace</td></tr>
<tr><td><a href="/projects/road-risk.html">Finland Road Risk Intelligence</a></td><td>Ruff lint and format; lock file matches pyproject.toml; Render's requirements file matches the lock file; pytest against the checksum-verified crash database</td><td>Render (dashboard and API)</td></tr>
<tr><td><a href="/projects/learning-site.html">AI-Driven Development Learning</a></td><td>Coverage check: every dependency and decision is explained; type check; build</td><td>GitHub Pages, deployed by GitHub Actions</td></tr>
<tr><td><a href="/projects/farmai.html">FarmAI</a> (designed)</td><td>Build, test, scan and sign every change; architecture tests keep module boundaries</td><td>Kubernetes, with Helm and Argo CD (GitOps)</td></tr>
<tr><td>This site</td><td>Pages rebuilt from source match the committed HTML; every internal link and anchor resolves</td><td>GitHub Pages</td></tr>
</tbody>
</table>
</div>
${evidence(
  ['ci.yml (projectViewer)', file('pv', '.github/workflows/ci.yml')],
  ['ci.yml (road risk)', file('rr', '.github/workflows/ci.yml')],
  ['deploy.yml (learning site)', file('ls', '.github/workflows/deploy.yml')],
)}
</section>

<section id="on-track">
<h2>Staying on track</h2>
<p>An agent forgets everything between sessions, so the project has to remember. Every session ends with a devlog entry that records the reasoning, the surprises and the dead ends, an updated project-status file, and an ADR for any significant decision. The next session, mine or the agent's, starts by reading them.</p>
<p>Performance and data claims come only from measurements that were actually run, with the method written down. In the road-risk project a point-risk lookup took 78 ms. Measuring showed that most of it went on opening a database connection and loading the spatial extension on every call. Reusing one connection brought it to 15 ms.</p>
${evidence(['project-status.md', file('rr', 'docs/project-status.md')], ['docs/devlog/', tree('rr', 'docs/devlog')])}
</section>

<section id="hooks">
<h2>Claude Code hooks</h2>
<p>I use Claude Code hooks to record how the code is built, without slowing the agent down. projectViewer's plugin registers three: after every edit, on every prompt, and when the agent stops.</p>
<pre><code>"PostToolUse": [
  { "matcher": "Edit|Write|MultiEdit",
    "hooks": [{ "type": "command",
                "command": "projectviewer hook &gt;/dev/null 2&gt;&amp;1 || true",
                "timeout": 5 }] }
]</code></pre>
<p>Each event goes to a local server and shows up on a live map of the codebase. The command prints nothing and always succeeds, so it can never block the agent. Prompt text is recorded only if I opt in, and nothing leaves the machine.</p>
<p>The other half is the commit message. Every commit has a Changes: section with one line per changed function, and projectViewer shows each note on the code it names:</p>
<pre><code>fix(tax): new VAT rate

Changes:
- shop/tax.py::rate: changed. Returns the new rate.
- shop/tax.py::label: new. Name shown on receipts.
Refs #7</code></pre>
<p>The same records feed my <a href="/projects/learning-site.html">learning site</a>: a sync script imports each project's ADRs, devlogs and CI facts, so what I learn while building is published without being retyped.</p>
${evidence(
  ['hooks.json', file('pv', 'plugin/hooks/hooks.json')],
  ['README.md (projectViewer)', file('pv', 'README.md')],
  ['sources.config.json', file('ls', 'sources.config.json')],
)}
</section>

<section id="failure-modes">
<h2>AI failure modes, and what I do about them</h2>
<div class="table-scroll">
<table>
<thead><tr><th scope="col">What goes wrong with AI-written code</th><th scope="col">What I do about it</th><th scope="col">Where it lives</th></tr></thead>
<tbody>
<tr><td>The agent sounds sure about something that isn't true</td><td>Every link or finding carries evidence or a certainty label (proven, inferred, pattern). No cited line, no finding.</td><td><a href="${file('pv', 'docs/decisions/0002-world-format.md')}">projectViewer ADR-0002</a>; <a href="${file('pw', 'README.md')}">PR World rules</a></td></tr>
<tr><td>Context is lost between sessions</td><td>The agent reads the roadmap, the status file and the ADRs before non-trivial work. Each session leaves a devlog entry.</td><td><a href="${file('rr', 'CLAUDE.md')}">CLAUDE.md</a></td></tr>
<tr><td>More code than a person can review</td><td>Small, single-purpose pull requests, and a map of what each change affects</td><td><a href="${file('pv', 'CONTRIBUTING.md')}">CONTRIBUTING.md</a>; <a href="/projects/project-viewer.html">projectViewer</a></td></tr>
<tr><td>Tests share the agent's blind spots</td><td>Bug fixes start with a failing test. In PR World, a test agent writes tests from the ticket without seeing the code.</td><td><a href="${file('rr', 'CLAUDE.md')}">CLAUDE.md</a>; <a href="/projects/pr-world.html">PR World</a></td></tr>
<tr><td>An LLM ends up making a safety decision</td><td>Risk scoring stays deterministic. The LLM only explains, after the fact.</td><td><a href="${file('rr', 'docs/decisions/0001-llm-is-not-the-risk-decision-maker.md')}">Road risk ADR-0001</a></td></tr>
<tr><td>Secrets or private data reach the repository</td><td>Pre-commit detects private keys. Environment files and raw data are never committed. Public repositories follow written content rules.</td><td><a href="${file('pv', '.pre-commit-config.yaml')}">.pre-commit-config.yaml</a>; <a href="${file('ls', 'docs/decisions/0004-public-content-rules.md')}">ADR-0004</a></td></tr>
<tr><td>The agent acts outside its task</td><td>It asks me before pushing, opening or merging pull requests, or changing GitHub settings.</td><td><a href="${file('pv', 'CLAUDE.md')}">CLAUDE.md</a></td></tr>
</tbody>
</table>
</div>
</section>

<section id="everyday">
<h2>AI outside coding</h2>
<p>I use AI for routine work too, and automate what repeats.</p>
<ul>
<li>An OpenClaw agent on my own server sends me a daily Telegram summary: the status of the websites I look after, an API credit-balance reminder and tech headlines.</li>
<li>I maintain a company accounts web app and several WordPress sites with Claude, from new features and fixes to domains and hosting.</li>
<li>I draft architecture specifications, product vision and investor documents, and field guides with Claude.</li>
<li>I translate and prepare open data with AI before analysis. Finnish crash data, for example, was turned into English with Gemini and then analyzed in Python and JupyterLab.</li>
<li>I run small open models (Qwen) on my MacBook with vLLM-Metal and MLX to learn how agentic workflows behave up close.</li>
</ul>
</section>
</div>
</div>
`,
};
