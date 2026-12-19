import { stageStrip } from '../content.mjs';
import { LIVE, REPO, evidence, file, stage } from '../layout.mjs';

export default {
  path: '/projects/ai-build-playbook.html',
  out: 'projects/ai-build-playbook.html',
  title: 'AI build playbook | Md Abdullah Al Noman',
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

<h2>Six stages</h2>
<p>Each stage takes the output of the one before it, and closes only when the gate at its foot is passed.</p>
${stageStrip()}
<p>For each stage the playbook shows who acts, what the owner decides, which agents and Claude models do the work, what the stage produces, and a checklist to pass before leaving it. A separate section shows how the agents of each stage are connected and what they say to each other, row by row.</p>
${evidence(['README.md', file('pb', 'README.md')], ['index.html', file('pb', 'index.html')])}

<h2>The rules behind it</h2>
<ul>
<li><strong>Quality comes first.</strong> Every stage output is checked by reviewers that did not write it, and the documents everything else depends on are checked twice. When time or budget runs short, the work slows down. It never skips a check.</li>
<li><strong>One chat, many agents.</strong> The owner talks to one lead agent. The lead briefs specialist agents and reads their short reports. The documents and the project state live in files, so nothing is forgotten and the main chat stays short.</li>
<li><strong>Nobody talks sideways.</strong> Agents do not message each other, and the owner does not message agents. Everything goes through the lead or through a file, so nothing is said that is not recorded.</li>
<li><strong>Risk sets the depth.</strong> A script computes each issue's risk class, and the class decides how deep the issue is checked. Nobody sets or lowers it by hand.</li>
</ul>
${evidence(['playbook, overview', `${LIVE.pb}#overview`], ['playbook, stage 3', stage(3)], ['playbook, stage 4', stage(4)])}

<h2>Where it stands</h2>
<p>I refined the method after a first real project. Stages 1 to 4 have been run end to end on that project. Stages 5 and 6 have not yet. They are built on tooling written and tested there and on established practice, and the playbook says so on those pages.</p>
<p>Each stage also ends with a note on what it cannot catch. Model names in the playbook are as of December 2026.</p>
${evidence(['playbook, stage 5', stage(5)], ['playbook, stage 6', stage(6)])}

<h2>How I use it</h2>
<p><a href="/how-i-work.html">How I build</a> walks through the same method, with the controls grouped under quality, governance, safety and security and linked to my repositories.</p>
`,
};
