export default {
  path: '/experience.html',
  out: 'experience.html',
  title: 'Experience | Md Abdullah Al Noman',
  description:
    'System architect at Chembiotech. About five years of C#, .NET and Oracle PL/SQL in core banking at LEADS. M.Sc. in Computer Science and Engineering from the University of Oulu.',
  body: `
<h1>Experience</h1>
<p class="lead">About five years of C#, .NET and Oracle PL/SQL in core banking, an M.Sc. in Finland, and now architecture and AI-driven development.</p>

<ol class="timeline">
<li>
<p class="when">2026 to present</p>
<div>
<h3>Software Architect and Developer</h3>
<p class="org">Chembiotech Ltd., remote</p>
<ul>
<li>Lead the architecture of FarmAI, an IoT monitoring and alerting platform for fish and poultry farms: a .NET 10 modular monolith deployed as five hosts, with PostgreSQL and TimescaleDB, RabbitMQ with MassTransit, and a React and TypeScript front end.</li>
<li>Wrote the versioned architecture and technology specification, with 41 C4, UML and data-model diagrams. It is the reference for the developers and for Claude.</li>
<li>Designed the alert path to reach farm staff within 60 seconds of a sensor reading, escalating across push, WhatsApp, SMS and voice calls.</li>
<li>Responsible for the codebase, the test suite, automated testing and product releases.</li>
</ul>
<p><a href="/projects/farmai.html">More about FarmAI</a></p>
</div>
</li>
<li>
<p class="when">09/2025 to 12/2025</p>
<div>
<h3>Teaching Assistant</h3>
<p class="org">Creative Design and Human and AI Creativity (H-AIC), University of Oulu</p>
<ul>
<li>Assisted with teaching, student guidance and assessment on creativity, design and AI-driven approaches.</li>
</ul>
</div>
</li>
<li>
<p class="when">02/2025 to 11/2025</p>
<div>
<h3>Reviewer, AI Training (Coding)</h3>
<p class="org">Outlier, remote</p>
<ul>
<li>Trained and evaluated AI coding models on UI development, coding logic and GitHub issue resolution in several programming languages.</li>
</ul>
</div>
</li>
<li>
<p class="when">06/2025 to 08/2025</p>
<div>
<h3>Research Assistant</h3>
<p class="org">Design Creativity, UBICOMP, University of Oulu</p>
<ul>
<li>Compared brain networks with semantic networks: prepared the data, including audio-to-text transcription, and analyzed semantic networks with spaCy and NLTK.</li>
</ul>
</div>
</li>
<li>
<p class="when">03/2019 to 08/2024</p>
<div>
<h3>Senior Software Engineer and Software Engineer</h3>
<p class="org">LEADS Corporation Limited, Dhaka, Bangladesh</p>
<ul>
<li>Developed and maintained BankUltimus, a core banking system, in ASP.NET Web Forms, C# and Oracle PL/SQL.</li>
<li>Wrote and tuned PL/SQL packages, procedures and dynamic SQL for high-volume transactions, using execution plans and indexing.</li>
<li>Product Owner for the Borrowing, Lawsuit and Loan Origination modules: requirement analysis, sprint planning and stakeholder communication in Scrum.</li>
<li>Built FrontMoney, a loan origination system that replaced paper-based approvals between branches and cut approval time from more than 90 days to about 14.</li>
<li>Built the User Defined Form framework: forms, validation and layout live in Oracle tables, so screens change without code changes.</li>
<li>Solved bank customers' problems directly, such as errors in bank reports, working between customers, developers and operations. Mentored junior developers.</li>
</ul>
</div>
</li>
</ol>

<h2>Other work with AI</h2>
<p>I use AI for routine work too, and automate what repeats.</p>
<ul>
<li>An OpenClaw agent on my own server sends me a daily Telegram summary: the status of the websites I look after, an API credit-balance reminder and tech headlines.</li>
<li>I maintain a company accounts web app and several WordPress sites with Claude, from new features and fixes to domains and hosting.</li>
<li>I draft architecture specifications, product vision and investor documents, and field guides with Claude.</li>
<li>I translate and prepare open data with AI before analysis. Finnish crash data, for example, was turned into English with Gemini and then analyzed in Python and JupyterLab.</li>
<li>I run small open models (Qwen) on my MacBook with vLLM-Metal and MLX to learn how agentic workflows behave up close.</li>
</ul>

<h2>Education</h2>
<ol class="timeline">
<li>
<p class="when">2024 to 2026</p>
<div>
<h3>M.Sc. in Computer Science and Engineering</h3>
<p class="org">University of Oulu, Finland</p>
<ul>
<li>Applied Computing track: NLP, AI, data science, IoT, VR and distributed systems.</li>
<li>Thesis: Semantically Grounded Text and Visual Stimuli Generation with Large Language Models: A System for Augmenting Design Creativity.</li>
</ul>
</div>
</li>
<li>
<p class="when">2014 to 2018</p>
<div>
<h3>B.Sc. in Software Engineering</h3>
<p class="org">American International University-Bangladesh (AIUB), Dhaka</p>
</div>
</li>
</ol>

<h2>Languages</h2>
<p>Bengali, native. English, C1 Advanced (IELTS 7.0).</p>
`,
};
