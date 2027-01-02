import { stageStrip } from '../content.mjs';
import { LIVE, SITE } from '../layout.mjs';
import { PROJECTS } from '../projects/index.mjs';
import { card } from '../projects/render.mjs';

export default {
  path: '/',
  out: 'index.html',
  title: 'Md Abdullah Al Noman | Software engineer',
  description:
    'Software engineer in Oulu, Finland. Projects you can open and try, each built with AI agents under written rules, with how it was built explained on its page.',
  body: `
<section class="hero">
<h1>I take software from the first requirement to production, one feature at a time.</h1>
<p class="lead">I'm Noman, a software engineer in Oulu. I work close to the people who will use the system. AI agents write most of the code. I set the rules and sign off every stage.</p>
<p class="actions"><a class="button" href="${SITE.linkedin}">LinkedIn</a> <a class="button secondary" href="/how-i-work.html">How I build</a></p>
</section>

<section id="work" aria-labelledby="work-h">
<h2 id="work-h">Projects</h2>
<p>Each one was built differently. <span class="key"><span class="k is-done">done</span> <span class="k is-partly">partly</span> <span class="k is-not-run">not yet</span></span></p>
<ul class="works">
${PROJECTS.map(card).join('\n')}
</ul>
<p class="after-list"><a href="/projects/">Compare the builds side by side, and see earlier work</a></p>
</section>

<section id="method" aria-labelledby="method-h">
<h2 id="method-h">The method behind them</h2>
<p>Six stages. Agents draft the work, and a person signs off each one.</p>
${stageStrip()}
<p class="small">Stages 1 to 4 have been run end to end on a real project. Stages 5 and 6 of the full method have not yet. The club website was guided by a lighter edition. <a href="${LIVE.pb}">Read the playbook</a>, or see <a href="/how-i-work.html">how I build</a>, with its controls for quality, governance, safety and security.</p>
</section>

<section aria-labelledby="background-h">
<div class="section-head">
<h2 id="background-h">Where I learned to work with users</h2>
</div>
<p>From 2019 to 2024 I worked at LEADS Corporation in Dhaka on BankUltimus, a core banking system, in C#, ASP.NET Web Forms and Oracle PL/SQL. I was product owner for three modules and worked directly with the banks. I gathered requirements, clarified business rules with bank staff, and resolved the problems they reported.</p>
<p>One system I built there, FrontMoney, replaced paper-based loan approvals between branches. It cut approval time from more than 90 days to about 14.</p>
<p>Since 2026 I have been the system architect of FarmAI at Chembiotech. I hold an M.Sc. in Computer Science and Engineering from the University of Oulu.</p>
<p><a href="/experience.html">Full experience and education</a></p>
</section>
`,
};
