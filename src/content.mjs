// Content that more than one page shows, written once: the six stages and the project cards.
import { LIVE, REPO, live, stage } from './layout.mjs';

// The six stages of the AI build playbook. `what` and `decides` follow the playbook's own wording.
export const STAGES = [
  {
    n: 1,
    name: 'Inception',
    short: 'One prompt becomes a settled design.',
    what: 'One prompt becomes a settled design, through questions, drafts and owner decisions.',
    decides: ["Answers to the AI's questions", 'Each assumption: accept or reject', 'Scope and technology, on every pass'],
    gate: 'Owner signs off',
  },
  {
    n: 2,
    name: 'Requirements and backlog',
    short: 'The design becomes testable requirements and an ordered backlog.',
    what: 'The design becomes numbered, testable requirements, then issues, tasks and phases.',
    decides: ['Priority of each requirement', 'What the first release holds', 'Order of the phases'],
    gate: 'Owner signs off',
  },
  {
    n: 3,
    name: 'Build setup',
    short: 'The rules and the automated gates are fixed before any product code.',
    what: 'The rules, the agent team, the risk classes and the automated gates are fixed before any product code.',
    decides: ['What blocks a merge', 'What counts as critical', 'Budget, pace and models'],
    gate: 'Owner signs off',
  },
  {
    n: 4,
    name: 'Build loop',
    short: 'Each feature is tested, built, reviewed and merged, one at a time.',
    what: 'Each issue goes through design, tests, code, independent reviews, fixes and merge.',
    decides: ['Answers to open questions', 'Pace and other levers, at any time', 'Changes to scope or rules'],
    gate: 'Owner signs off',
  },
  {
    n: 5,
    name: 'Release',
    short: 'The product is attacked on a test environment and approved on evidence.',
    what: 'The whole product is tested to break it and used by a person. The owner decides on evidence.',
    decides: ['Whether the product is accepted', 'What security coverage is measured against', 'Go or no-go'],
    gate: 'Go or no-go',
  },
  {
    n: 6,
    name: 'Deployment',
    short: 'The release reaches users one group at a time, with a rehearsed way back.',
    what: 'The approved release reaches users one group at a time, and is watched in use.',
    decides: ['The rollout plan', 'Each widening to a new group', 'Hold, or go back'],
    gate: 'Owner accepts',
  },
];

// The stages as a row of cards. `detail` adds the list of decisions that wait for the owner.
export function stageStrip({ detail = false } = {}) {
  const items = STAGES.map((s) => {
    const foot = detail
      ? `<div class="decides"><p>Owner decides</p><ul>${s.decides.map((d) => `<li>${d}</li>`).join('')}<li>${
          s.n < 6 ? 'Sign-off at the exit gate' : 'Whether the release is accepted'
        }</li></ul></div>`
      : `<p class="gate">${s.gate}</p>`;
    return `<li class="stage">
<div class="stage-body">
<p class="eyebrow">Stage ${s.n}</p>
<h3><a href="${stage(s.n)}">${s.name}</a></h3>
<p>${detail ? s.what : s.short}</p>
</div>
${foot}
</li>`;
  });
  return `<ol class="stages${detail ? ' detail' : ''}">\n${items.join('\n')}\n</ol>`;
}

// One entry per project. `home` is the text on the home page, `full` the text on the Projects page.
export const PROJECTS = [
  {
    href: '/projects/ai-build-playbook.html',
    name: 'AI build playbook',
    where: 'Public guide, December 2026',
    home: 'The method I build with, written down: six stages from one prompt to a staged rollout, with the decisions that wait for a person marked in each.',
    full: 'A stage-by-stage guide to building software with AI agents, from one prompt to a staged rollout. Each stage shows who acts, what the owner decides, and which agents and models do the work.',
    stack: 'One HTML page with interactive SVG diagrams',
    links: [[LIVE.pb, 'Read the playbook']],
  },
  {
    href: '/projects/arctic-tigers.html',
    name: 'Oulun Arctic Tigers',
    where: 'Club website, live since January 2027',
    home: 'The website of a sports and culture club in Oulu, with event registration, member accounts and an admin panel. I led it from the requirements to the launch.',
    full: 'The website of a sports and culture club in Oulu, in English and Finnish, with event registration, a waiting list, member accounts and an admin panel. I led it from the requirements to hosting and launch, and Claude Code wrote the code.',
    stack: 'Next.js, TypeScript, Payload CMS, PostgreSQL, Docker',
    links: [[LIVE.at, 'Visit the site']],
  },
  {
    href: '/projects/pr-world.html',
    name: 'PR World',
    where: 'Junction 2026 hackathon',
    home: 'A reviewer for pull requests written by AI agents. Every finding must cite a real line, trust is computed by code, and a named person signs.',
    full: 'A reviewer for pull requests written by AI agents, tested on a bank that agents built in C# over 12 pull requests. Six specialist reviewers work blind to each other, trust is computed by code, and a named person signs.',
    stack: 'Python, FastAPI, Gemini, C# and .NET',
    code: REPO.pw,
    links: [[LIVE.pw, 'See the 12-PR run']],
  },
  {
    href: '/projects/project-viewer.html',
    name: 'projectViewer',
    where: 'Open source, November 2026',
    home: "A live map of a Python codebase that shows what each change touches. Its Claude Code plugin puts the agent's edits on the map as they happen.",
    full: "A live map of a Python codebase that you can explore. It shows what each change touches and why, and its Claude Code plugin follows the agent's edits as they happen.",
    stack: 'Python, React, deck.gl, Claude Code plugin and hooks',
    code: REPO.pv,
    links: [[LIVE.pv, 'Try the demo']],
  },
  {
    href: '/projects/road-risk.html',
    name: 'Finland Road Risk Intelligence',
    where: 'Open source, in progress',
    home: "180,734 Finnish road crashes in a spatial database, with a risk API and a map dashboard in Finnish and English. I'm rebuilding it into an offline in-car alert system in which the LLM never makes the risk decision.",
    full: '180,734 Finnish road crashes from 2014 to 2025 in a spatial database, with a risk API and a map dashboard in Finnish and English. I am rebuilding it into an offline in-car alert system.',
    stack: 'Python, DuckDB, FastAPI, Streamlit',
    code: REPO.rr,
    links: [
      [LIVE.rrDashboard, 'Open the map'],
      [LIVE.rrApi, 'API'],
    ],
  },
  {
    href: '/projects/learning-site.html',
    name: 'AI-Driven Development Learning',
    where: 'Public site',
    home: 'A site that teaches the decisions behind these projects. It imports their records from the repositories, and the build fails if a decision is left unexplained.',
    full: 'Teaches the reasoning behind these projects. It imports their ADRs, devlogs and CI facts from the repositories, and a coverage check fails the build if anything is unexplained.',
    stack: 'Astro, Starlight, TypeScript, GitHub Pages',
    code: REPO.ls,
    links: [[LIVE.ls, 'Visit the site']],
  },
  {
    href: '/projects/farmai.html',
    name: 'FarmAI',
    where: 'At Chembiotech, 2026 to present',
    home: "IoT monitoring and alerting for fish and poultry farms. I'm the system architect, responsible for the codebase, the test suite and releases.",
    full: "IoT monitoring and alerting for fish and poultry farms. The alert path is designed to reach farm staff within 60 seconds of a sensor reading. I'm the system architect.",
    stack: '.NET 10, PostgreSQL and TimescaleDB, RabbitMQ, React, Kubernetes',
    links: [],
  },
];

// The project cards. `text` picks which description to show: 'home' or 'full'.
export function projectList(text) {
  const items = PROJECTS.map((p) => {
    const code = text === 'full' && p.code ? `. <a href="${p.code}">Code</a>` : '';
    const links = p.links.map(([href, label]) => live(href, label)).join('');
    return `<li>
<h3><a href="${p.href}">${p.name}</a><span class="where">${p.where}</span></h3>
<div>
<p>${p[text]}</p>
<p class="stack">${p.stack}${code}${links}</p>
</div>
</li>`;
  });
  return `<ul class="project-list">\n${items.join('\n')}\n</ul>`;
}
