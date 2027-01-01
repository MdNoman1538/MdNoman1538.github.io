import { projectList } from '../content.mjs';

export default {
  path: '/projects/',
  out: 'projects/index.html',
  title: 'Projects | Md Abdullah Al Noman',
  description:
    'The AI build playbook, the Oulun Arctic Tigers club website, PR World, projectViewer, Finland Road Risk Intelligence, AI-Driven Development Learning, FarmAI and my M.Sc. thesis: what each one does and how it was built.',
  body: `
<h1>Projects</h1>
<p class="lead">My public projects are built with Claude Code under the method described on <a href="/how-i-work.html">How I build</a>. Each page shows the architecture, the decisions and the numbers, with links to the evidence in the repository. The club website and FarmAI have private code, so their pages describe them without it.</p>

${projectList('full')}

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
