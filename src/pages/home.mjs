import { projectList, stageStrip } from '../content.mjs';
import { LIVE, REPO, SITE, evidence, file, stage } from '../layout.mjs';

// The four groups of controls. Each bullet is a rule of the playbook or something a repository shows;
// the evidence line under the group says where to check it.
const pillars = [
  {
    id: 'quality',
    name: 'Quality',
    points: [
      'Tests are written before the code, one for each acceptance criterion, and seen to fail first.',
      'No agent reviews its own work. Every change gets a code review and a requirements check from agents that did not write it.',
      'A script works out how risky a change is from the files it touches. Riskier changes get deeper checks, and nobody can lower the class by hand.',
    ],
    proof: [
      ['playbook, stage 3', stage(3)],
      ['playbook, stage 4', stage(4)],
      ['CONTRIBUTING.md', file('pv', 'CONTRIBUTING.md')],
    ],
  },
  {
    id: 'governance',
    name: 'Governance',
    points: [
      'Each stage lists the decisions that belong to the owner. The work waits for them, and none can be handed to an agent.',
      'The rules, the decisions and the state of the project live in files in the repository. Nothing depends on what a chat remembers.',
      'Every requirement has an ID that its issue, its tests, its commits and its pull request carry. A script builds the trace and fails on any gap.',
    ],
    proof: [
      ['playbook, stage 2', stage(2)],
      ['CLAUDE.md', file('pv', 'CLAUDE.md')],
      ['docs/decisions/', `${REPO.rr}/tree/main/docs/decisions`],
    ],
  },
  {
    id: 'safety',
    name: 'Safety',
    points: [
      'Where a wrong answer can hurt someone, the model does not decide. My road-risk project has it as a written rule: risk scoring stays in deterministic or statistical code, and an LLM may only explain an alert afterwards.',
      'In review, the AI can raise a risk but never lower it or approve. A named person signs.',
      'A release goes to a small pilot group first, and the rollback is rehearsed with data before any user is reached.',
    ],
    proof: [
      ['ADR-0001', file('rr', 'docs/decisions/0001-llm-is-not-the-risk-decision-maker.md')],
      ['README.md (PR World)', file('pw', 'README.md')],
      ['playbook, stage 6', stage(6)],
    ],
  },
  {
    id: 'security',
    name: 'Security',
    points: [
      "Before a release, one agent uses every screen correctly and a second one tries to break it: bad input, steps out of order, another customer's data.",
      'Coverage is measured against a named security checklist. An item with no passing test and no approved reason blocks the release.',
      'Secrets stay out of the repository. Pre-commit hooks refuse private keys, and the CI of this site runs with read-only access.',
    ],
    proof: [
      ['playbook, stage 5', stage(5)],
      ['.pre-commit-config.yaml', file('pv', '.pre-commit-config.yaml')],
      ['ci.yml', `${SITE.source}/blob/main/.github/workflows/ci.yml`],
    ],
  },
];

const pillarCards = pillars
  .map(
    (p) => `<article class="pillar">
<h3><a href="/how-i-work.html#${p.id}">${p.name}</a></h3>
<ul>
${p.points.map((t) => `<li>${t}</li>`).join('\n')}
</ul>
${evidence(...p.proof)}
</article>`,
  )
  .join('\n');

export default {
  path: '/',
  out: 'index.html',
  title: 'Md Abdullah Al Noman | Software engineer',
  description:
    'Software engineer in Oulu, Finland. I take software from the first requirement to production, one feature at a time, with AI agents writing the code and a person signing off every stage.',
  body: `
<section class="hero">
<div class="hero-text">
<p class="eyebrow">Software engineer · Oulu, Finland</p>
<h1>I take software from the first requirement to production, one feature at a time.</h1>
<p class="lead">I'm Noman. I work the way a forward-deployed engineer does: close to the people who will use the system, from their first description of the problem to the rollout.</p>
<p>The work is feature-driven, and AI agents write most of the code. I set the architecture and the rules they work under, and a person signs off every stage. Most of this site is about how I keep that work trustworthy: quality, governance, safety and security.</p>
<p class="actions"><a class="button" href="/how-i-work.html">See how I build</a> <a class="button secondary" href="/projects/">Browse the projects</a></p>
</div>
<dl class="glance">
<div><dt>Now</dt><dd>System architect of <a href="/projects/farmai.html">FarmAI</a> at Chembiotech</dd></div>
<div><dt>Before</dt><dd>About five years in core banking, in C#, .NET and Oracle PL/SQL</dd></div>
<div><dt>Education</dt><dd>M.Sc. in Computer Science and Engineering, University of Oulu</dd></div>
<div><dt>Method</dt><dd>The <a href="/projects/ai-build-playbook.html">AI build playbook</a>, public since December 2026</dd></div>
</dl>
</section>

<section aria-labelledby="build-h">
<div class="section-head">
<p class="eyebrow">How I build</p>
<h2 id="build-h">Six stages, and a person signs off each one</h2>
</div>
<p>Each stage takes the output of the one before it. AI agents draft the work, and the owner of the product decides. In my own projects that is me. A stage closes only when the gate at its foot is passed.</p>
${stageStrip()}
<p class="note">I wrote this method down as the <a href="${LIVE.pb}">AI build playbook</a> and refined it after a first real project. Stages 1 to 4 have been run end to end on that project. Stages 5 and 6 have not yet, so I treat them as the plan until my first full release.</p>
<p class="actions"><a class="button" href="/how-i-work.html">How I build, step by step</a> <a class="button secondary" href="${LIVE.pb}">Read the playbook</a></p>
</section>

<section aria-labelledby="controls-h">
<div class="section-head">
<p class="eyebrow">Controls</p>
<h2 id="controls-h">Quality, governance, safety and security</h2>
</div>
<p>The agent is fast, but the tests are what make its work safe. Clear written rules let me change requirements without things drifting apart. And keeping the final approval with me is what lets me trust the result.</p>
<p>The rules, tools and checks around the agent are called its harness, and building them is called harness engineering. <a href="/how-i-work.html#harness">See the parts of mine</a>.</p>
<p>Each point below is a rule of the playbook or something one of my repositories shows. The evidence line says where to check it.</p>
<div class="pillars">
${pillarCards}
</div>
</section>

<section aria-labelledby="projects-h">
<div class="section-head">
<p class="eyebrow">Work</p>
<h2 id="projects-h">Projects</h2>
</div>
<p>My public projects are built with Claude Code under these rules. Each project page links its claims to files in the repository. The club website and FarmAI have private code, so their pages describe them without it.</p>
${projectList('home')}
<p class="after-list"><a href="/projects/">All projects, including my M.Sc. thesis</a></p>
</section>

<section aria-labelledby="background-h">
<div class="section-head">
<p class="eyebrow">Experience</p>
<h2 id="background-h">Where I learned to work with users</h2>
</div>
<div class="split">
<div>
<p>From 2019 to 2024 I worked at LEADS Corporation in Dhaka on BankUltimus, a core banking system, in C#, ASP.NET Web Forms and Oracle PL/SQL. I was product owner for three modules and worked directly with the banks. I gathered requirements, clarified business rules with bank staff, and resolved the problems they reported.</p>
<p>One system I built there, FrontMoney, replaced paper-based loan approvals between branches. It cut approval time from more than 90 days to about 14.</p>
<p>Since 2026 I have been the system architect of FarmAI at Chembiotech, a monitoring and alerting platform for fish and poultry farms.</p>
<p><a href="/experience.html">Full experience and education</a></p>
</div>
<dl class="glance side">
<div><dt>Core banking</dt><dd>2019 to 2024, LEADS Corporation</dd></div>
<div><dt>Product owner</dt><dd>Borrowing, Lawsuit and Loan Origination modules</dd></div>
<div><dt>FrontMoney</dt><dd>Loan approval time from more than 90 days to about 14</dd></div>
</dl>
</div>
</section>
`,
};
