import { LIVE, evidence, file, live } from '../layout.mjs';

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
  ['Deploy', 'GitHub Pages or Render; FarmAI is designed for GitOps with Argo CD', false],
];

const gateItems = gates
  .map(
    ([name, what, stop], i) =>
      `<li${stop ? ' class="stop"' : ''} style="--i:${i}"><strong>${name}</strong><span>${what}</span>${
        stop ? '<span class="visually-hidden"> (this gate can stop a change)</span>' : ''
      }</li>`,
  )
  .join('\n');

export default {
  path: '/',
  out: 'index.html',
  title: 'Md Abdullah Al Noman – AI-driven software engineer',
  description:
    'Software engineer in Oulu, Finland. AI writes the code; I set the architecture, the rules and the tests, and I read every diff.',
  body: `
<section class="hero">
<h1>AI writes the code. I set the architecture, the rules and the tests, and I read every diff.</h1>
<p class="lead">I'm Noman, a software engineer in Oulu, Finland. I spent about five years on C#, .NET and Oracle PL/SQL in core banking. Today I build most of my software with AI coding agents, mainly Claude Code, and I'm the system architect of FarmAI at Chembiotech.</p>
<p class="actions"><a class="button" href="/how-i-work.html">See how I work</a> <a class="button secondary" href="/projects/">Browse the projects</a></p>
</section>

<section aria-labelledby="gates-h">
<h2 id="gates-h">Every change passes the same gates</h2>
<p>A change the agent writes goes through the same ten steps as one I write by hand. It reaches main only after all of them.</p>
<ol class="gates">
${gateItems}
</ol>
<p class="legend">A yellow bar marks a gate that can stop a change.</p>
${evidence(
  ['CONTRIBUTING.md', file('pv', 'CONTRIBUTING.md')],
  ['ADR-0004', file('pv', 'docs/decisions/0004-development-workflow.md')],
  ['.pre-commit-config.yaml', file('pv', '.pre-commit-config.yaml')],
)}
</section>

<section aria-labelledby="projects-h">
<h2 id="projects-h">Projects</h2>
<ul class="project-list">
<li>
<h3><a href="/projects/project-viewer.html">projectViewer</a><span class="where">Open source, November 2026</span></h3>
<div>
<p>A live map of a Python codebase that shows what every change touches. Its Claude Code plugin streams the agent's edits onto the map as they happen.</p>
<p class="stack">Python, React, deck.gl, Claude Code plugin and hooks${live(LIVE.pv, 'Try the demo')}</p>
</div>
</li>
<li>
<h3><a href="/projects/road-risk.html">Finland Road Risk Intelligence</a><span class="where">Open source, in progress</span></h3>
<div>
<p>180,734 Finnish road crashes in a spatial database, with a risk API and a Finnish and English map dashboard. I'm rebuilding it into an offline, in-car risk alert system.</p>
<p class="stack">Python, DuckDB, FastAPI, Streamlit${live(LIVE.rrDashboard, 'Open the map')}</p>
</div>
</li>
<li>
<h3><a href="/projects/pr-world.html">PR World</a><span class="where">Junction 2026 hackathon</span></h3>
<div>
<p>An evidence-first reviewer for pull requests written by AI agents, tested on a bank that agents built in C#. The AI reviews; a named person decides.</p>
<p class="stack">Python, FastAPI, Gemini, C# and .NET${live(LIVE.pw, 'See the 12-PR run')}</p>
</div>
</li>
<li>
<h3><a href="/projects/learning-site.html">AI-Driven Development Learning</a><span class="where">Public site</span></h3>
<div>
<p>A site that teaches the decisions behind these projects. It imports their records straight from the repositories, and the build fails if anything is left unexplained.</p>
<p class="stack">Astro, Starlight, TypeScript, GitHub Pages${live(LIVE.ls, 'Visit the site')}</p>
</div>
</li>
<li>
<h3><a href="/projects/ai-build-playbook.html">AI build playbook</a><span class="where">Public guide, December 2026</span></h3>
<div>
<p>How a product goes from one prompt to working software with AI agents, in six stages. The AI does the writing. A person makes every decision.</p>
<p class="stack">One HTML page, interactive SVG diagrams${live(LIVE.pb, 'Read the playbook')}</p>
</div>
</li>
<li>
<h3><a href="/projects/farmai.html">FarmAI</a><span class="where">At Chembiotech, 2026 to present</span></h3>
<div>
<p>IoT monitoring and alerting for fish and poultry farms. I'm the system architect, responsible for the codebase, the test suite and releases.</p>
<p class="stack">.NET 10, PostgreSQL, RabbitMQ, React, Kubernetes</p>
</div>
</li>
</ul>
<p><a href="/projects/">All projects, including my M.Sc. thesis</a></p>
</section>
`,
};
