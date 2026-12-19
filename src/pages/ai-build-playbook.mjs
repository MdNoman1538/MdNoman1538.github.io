import { diagram } from '../diagram.mjs';
import { LIVE, REPO, evidence, file } from '../layout.mjs';

const stages = diagram({
  id: 'pb-stages',
  title: 'AI build playbook: six stages, each closed by an owner sign-off',
  desc:
    'Six stages in order: Inception, Requirements and backlog, Build setup, Build loop, Release and Deployment. Each takes the output of the one before it. AI agents draft the work in every stage, and the owner signs off at the exit gate of each stage before the next one starts.',
  width: 1000,
  height: 170,
  minWidth: 820,
  nodes: [
    { id: 's1', x: 10, y: 15, w: 145, h: 56, label: '1. Inception' },
    { id: 's2', x: 175, y: 15, w: 145, h: 56, label: '2. Requirements\nand backlog' },
    { id: 's3', x: 340, y: 15, w: 145, h: 56, label: '3. Build setup' },
    { id: 's4', x: 505, y: 15, w: 145, h: 56, label: '4. Build loop' },
    { id: 's5', x: 670, y: 15, w: 145, h: 56, label: '5. Release' },
    { id: 's6', x: 835, y: 15, w: 145, h: 56, label: '6. Deployment' },
    { id: 'g1', x: 10, y: 100, w: 145, h: 50, label: 'Owner signs off', kind: 'gate' },
    { id: 'g2', x: 175, y: 100, w: 145, h: 50, label: 'Owner signs off', kind: 'gate' },
    { id: 'g3', x: 340, y: 100, w: 145, h: 50, label: 'Owner signs off', kind: 'gate' },
    { id: 'g4', x: 505, y: 100, w: 145, h: 50, label: 'Owner signs off', kind: 'gate' },
    { id: 'g5', x: 670, y: 100, w: 145, h: 50, label: 'Go or no-go', kind: 'gate' },
    { id: 'g6', x: 835, y: 100, w: 145, h: 50, label: 'Release\naccepted', kind: 'gate' },
  ],
  edges: [
    { from: 's1', to: 's2' },
    { from: 's2', to: 's3' },
    { from: 's3', to: 's4' },
    { from: 's4', to: 's5' },
    { from: 's5', to: 's6' },
    { from: 's1', to: 'g1' },
    { from: 's2', to: 'g2' },
    { from: 's3', to: 'g3' },
    { from: 's4', to: 'g4' },
    { from: 's5', to: 'g5' },
    { from: 's6', to: 'g6' },
  ],
  caption: 'In every stage the AI drafts and a person decides. The work waits only at the marked gates.',
});

export default {
  path: '/projects/ai-build-playbook.html',
  out: 'projects/ai-build-playbook.html',
  title: 'AI build playbook – Md Abdullah Al Noman',
  description:
    'A stage-by-stage guide to building software with AI agents and a human owner in the loop, from one prompt to a staged rollout.',
  body: `
<p class="crumbs"><a href="/projects/">Projects</a></p>
<h1>AI build playbook</h1>
<p class="lead">How a product goes from one prompt to working software with AI agents and a human in the loop. The AI does the writing. A person makes every decision.</p>
<dl class="facts">
<dt>Published</dt><dd>December 2026</dd>
<dt>Form</dt><dd>One HTML page with interactive SVG diagrams, served by GitHub Pages</dd>
<dt>Read it</dt><dd><a href="${LIVE.pb}">mdnoman1538.github.io/FDD_ARCHITECTURE</a></dd>
<dt>Source</dt><dd><a href="${REPO.pb}">github.com/MdNoman1538/FDD_ARCHITECTURE</a> (public to read, not open source)</dd>
</dl>

<h2>Six stages, one rule</h2>
${stages}
<p>Each stage takes the output of the one before it. For each stage the playbook shows who acts, what the owner decides, which agents and Claude models do the work, and what the stage produces.</p>
<ol>
<li><strong>Inception.</strong> One prompt becomes a settled design, through questions, drafts and owner decisions.</li>
<li><strong>Requirements and backlog.</strong> The design becomes testable requirements, then issues, tasks and phases.</li>
<li><strong>Build setup.</strong> The rules, the agent team, the risk classes and the automated gates are fixed before any product code.</li>
<li><strong>Build loop.</strong> Each issue goes through design, tests, code, independent reviews, fixes and merge, with full traceability.</li>
<li><strong>Release.</strong> The whole product is tested to break it, and the owner decides go or no-go on evidence.</li>
<li><strong>Deployment.</strong> The release reaches users one group at a time, with a rehearsed way back.</li>
</ol>
${evidence(['README.md', file('pb', 'README.md')], ['index.html', file('pb', 'index.html')])}

<h2>The rules behind it</h2>
<ul>
<li><strong>Quality comes first.</strong> Every stage output is checked by reviewers that did not write it, and the documents everything else depends on are checked twice. When time or budget runs short, the work slows down. It never skips a check.</li>
<li><strong>One chat, many agents.</strong> The owner talks to one lead agent. The lead briefs specialist agents and reads their short reports. The documents and the project state live in files, so nothing is forgotten and the main chat stays short.</li>
<li><strong>Nobody talks sideways.</strong> Agents do not message each other, and the owner does not message agents. Everything goes through the lead or through a file, so nothing is said that is not recorded.</li>
<li><strong>Risk sets the depth.</strong> A script computes each issue's risk class, and the class decides how deep the issue is checked. Nobody sets or lowers it by hand.</li>
</ul>
<p>A separate section shows how the agents of each stage are connected and what they say to each other, row by row. I refined the method after a first real project. Model names are as of December 2026.</p>
${evidence(['index.html', file('pb', 'index.html')])}
`,
};
