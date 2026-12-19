import { LIVE, REPO, live } from '../layout.mjs';

export default {
  path: '/projects/',
  out: 'projects/index.html',
  title: 'Projects – Md Abdullah Al Noman',
  description:
    'projectViewer, Finland Road Risk Intelligence, PR World, AI-Driven Development Learning, the AI build playbook, FarmAI and my M.Sc. thesis: what each one does and how it was built.',
  body: `
<h1>Projects</h1>
<p class="lead">My public projects are built with Claude Code under the workflow described on <a href="/how-i-work.html">How I work</a>. Each page shows the architecture, the decisions and the numbers, with links to the evidence in the repository.</p>

<ul class="project-list">
<li>
<h3><a href="/projects/project-viewer.html">projectViewer</a><span class="where">Open source, November 2026</span></h3>
<div>
<p>A live, explorable map of a Python codebase. It shows what each change touches and why, and its Claude Code plugin follows the agent's edits as they happen.</p>
<p class="stack">Python, React, deck.gl, Claude Code plugin and hooks. <a href="${REPO.pv}">Code</a>${live(LIVE.pv, 'Try the demo')}</p>
</div>
</li>
<li>
<h3><a href="/projects/road-risk.html">Finland Road Risk Intelligence</a><span class="where">Open source, in progress</span></h3>
<div>
<p>180,734 Finnish road crashes from 2014 to 2025 in a spatial database, with a risk API and a map dashboard in Finnish and English, being rebuilt into an offline in-car alert system.</p>
<p class="stack">Python, DuckDB, FastAPI, Streamlit. <a href="${REPO.rr}">Code</a>${live(LIVE.rrDashboard, 'Open the map')}${live(LIVE.rrApi, 'API')}</p>
</div>
</li>
<li>
<h3><a href="/projects/pr-world.html">PR World: Seeing Is Believing</a><span class="where">Junction 2026 hackathon</span></h3>
<div>
<p>An evidence-first reviewer for pull requests written by AI agents, tested on a bank that agents built in C# over 12 pull requests. Six blind specialist reviewers, trust computed by code, and a named person who signs.</p>
<p class="stack">Python, FastAPI, Gemini, C# and .NET. <a href="${REPO.pw}">Code</a>${live(LIVE.pw, 'See the 12-PR run')}</p>
</div>
</li>
<li>
<h3><a href="/projects/learning-site.html">AI-Driven Development Learning</a><span class="where">Public site</span></h3>
<div>
<p>Teaches the reasoning behind these projects. It imports their ADRs, devlogs and CI facts from the repositories, and a coverage check fails the build if anything is unexplained.</p>
<p class="stack">Astro, Starlight, TypeScript, GitHub Pages. <a href="${REPO.ls}">Code</a>${live(LIVE.ls, 'Visit the site')}</p>
</div>
</li>
<li>
<h3><a href="/projects/ai-build-playbook.html">AI build playbook</a><span class="where">Public guide, December 2026</span></h3>
<div>
<p>A stage-by-stage guide to building software with AI agents, from one prompt to a staged rollout. Each stage shows who acts, what the owner decides, and which agents and models do the work.</p>
<p class="stack">One HTML page, interactive SVG diagrams, GitHub Pages. <a href="${REPO.pb}">Source</a>${live(LIVE.pb, 'Read the playbook')}</p>
</div>
</li>
<li>
<h3><a href="/projects/farmai.html">FarmAI</a><span class="where">At Chembiotech, 2026 to present</span></h3>
<div>
<p>IoT monitoring and alerting for fish and poultry farms. Alerts reach farm staff within 60 seconds of a sensor reading. I'm the system architect.</p>
<p class="stack">.NET 10, PostgreSQL and TimescaleDB, RabbitMQ, React, Kubernetes</p>
</div>
</li>
</ul>

<h2>Earlier work</h2>
<ul class="project-list">
<li>
<h3>StimuliGenerator<span class="where">M.Sc. thesis, University of Oulu</span></h3>
<div>
<p>Generates paired abstract and concrete text stimuli, with an image for each sentence, for design creativity research. A FastAPI backend with Gemini text and image models, automatic model fallback, and parallel image generation with timeouts and retries. Built with Claude Code, OpenAI Codex and GitHub Copilot; I reviewed and tested all generated code.</p>
<p class="stack">Python, FastAPI, Gemini, Sentence-BERT, spaCy</p>
</div>
</li>
<li>
<h3>Double Diamond Design Coach</h3>
<div>
<p>Coaches a user through Discover, Define, Develop and Deliver, including SCAMPER and TRIZ. Parallel LLM calls with model fallback, and a three-layer memory (design brief, rolling summaries, FAISS search) for sessions of more than 100 turns.</p>
<p class="stack">Python, FastAPI, OpenAI, FAISS</p>
</div>
</li>
<li>
<h3>Core banking at LEADS<span class="where">2019 to 2024</span></h3>
<div>
<p>A metadata-driven form framework that lets banks change screens without code changes, and FrontMoney, a loan origination system that cut approval time from more than 90 days to about 14. See <a href="/experience.html">Experience</a>.</p>
<p class="stack">ASP.NET Web Forms, C#, Oracle PL/SQL</p>
</div>
</li>
</ul>
`,
};
