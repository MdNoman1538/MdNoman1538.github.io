import { PROJECTS } from '../projects/index.mjs';
import { row } from '../projects/render.mjs';

export default {
  path: '/projects/',
  out: 'projects/index.html',
  title: 'Projects | Md Abdullah Al Noman',
  description:
    'The AI build playbook, the Oulun Arctic Tigers club website, PR World, projectViewer, Finland Road Risk Intelligence, AI-Driven Development Learning, FarmAI and my M.Sc. thesis: what each one does and how it was built.',
  body: `
<h1>Projects, side by side</h1>
<p class="lead">How each app was built, and what kept the agent's work in check. The <a href="/projects/ai-build-playbook.html">AI build playbook</a> is the method behind them, and <a href="/projects/farmai.html">FarmAI</a> is an internal product at Chembiotech.</p>
<div class="table-scroll compare" tabindex="0" role="region" aria-label="How each app was built">
<table>
<thead><tr><th scope="col">Project</th><th scope="col">How it was built</th><th scope="col">Steers the agent</th><th scope="col">Checks the agent</th></tr></thead>
<tbody>
${PROJECTS.filter((p) => p.built?.harness).map(row).join('\n')}
</tbody>
</table>
</div>

<h2>Earlier work</h2>
<ul class="project-list">
<li>
<h3>StimuliGenerator<span class="where">M.Sc. thesis, University of Oulu</span></h3>
<div>
<p>Generates paired abstract and concrete text stimuli, with an image for each sentence, for design creativity research. A FastAPI backend with Gemini text and image models, automatic model fallback, and parallel image generation with timeouts and retries. I built it with Claude Code, OpenAI Codex and GitHub Copilot, and I reviewed and tested all generated code.</p>
<p class="stack">Python, FastAPI, Gemini, Sentence-BERT, spaCy</p>
</div>
</li>
<li>
<h3>Double Diamond Design Coach</h3>
<div>
<p>Coaches a user through Discover, Define, Develop and Deliver, including SCAMPER and TRIZ. It makes parallel LLM calls with model fallback, and keeps a three-layer memory (design brief, rolling summaries, FAISS search) for sessions of more than 100 turns.</p>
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
