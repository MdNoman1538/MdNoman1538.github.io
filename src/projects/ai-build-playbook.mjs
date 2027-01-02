import { stageStrip } from '../content.mjs';
import { LIVE, REPO, evidence, file, stage } from '../layout.mjs';

export default {
  slug: 'ai-build-playbook',
  name: 'AI build playbook',
  kind: 'Public guide',
  when: 'December 2026',
  summary: 'My method, written down: six stages from one prompt to a staged rollout. The AI does the writing. A person makes every decision.',
  description:
    'A stage-by-stage guide to building software with AI agents and a human owner in the loop, from one prompt to a staged rollout.',
  lead: 'How a product goes from one prompt to working software, with AI agents doing the writing and a person making every decision.',
  links: { live: LIVE.pb, liveLabel: 'Read the playbook', code: REPO.pb, codeNote: 'Public to read, not open source.' },
  facts: [
    ['Published', 'December 2026'],
    ['Stages 1 to 4', 'Run end to end on a real project'],
    ['Stages 5 and 6', 'Not yet run end to end'],
  ],
  does: [
    'Shows for each stage who acts, what the owner decides and what comes out.',
    'Names the agents and the Claude models that do the work.',
    'Ends each stage with a checklist, and a note on what it cannot catch.',
  ],
  shots: [
    { id: 'main', alt: 'Overview of the playbook with six stages and the decisions that belong to the owner', caption: 'Six stages. The amber blocks are decisions no agent may take.' },
    { id: 'loop', alt: 'Diagram of the build loop with its steps, agents and records', caption: 'Stage 4, where each feature is tested, built, reviewed and merged.' },
    { id: 'agents', alt: 'Diagram of the agents in stage 1 and how they are connected', caption: 'Agents never talk to each other. Everything goes through the lead or a file.' },
  ],
  tech: [{ group: 'The guide', items: [['One HTML page', 'No framework and no build step'], ['SVG', 'Interactive diagrams of the agents and the steps'], ['GitHub Pages', 'Hosting']] }],
  built: null,
  sections: [
    { id: 'stages', title: 'Six stages', html: stageStrip() },
    { id: 'rules', title: 'The rules behind it', peek: 'Quality comes first, and risk sets the depth', html: `<ul>
<li><strong>Quality comes first.</strong> Every stage output is checked by reviewers that did not write it, and the documents everything else depends on are checked twice. When time or budget runs short, the work slows down. It never skips a check.</li>
<li><strong>One chat, many agents.</strong> The owner talks to one lead agent. The lead briefs specialist agents and reads their short reports. The documents and the project state live in files, so nothing is forgotten and the main chat stays short.</li>
<li><strong>Nobody talks sideways.</strong> Agents do not message each other, and the owner does not message agents. Everything goes through the lead or through a file, so nothing is said that is not recorded.</li>
<li><strong>Risk sets the depth.</strong> A script computes each issue's risk class, and the class decides how deep the issue is checked. Nobody sets or lowers it by hand.</li>
</ul>
${evidence(['playbook, overview', `${LIVE.pb}#overview`], ['playbook, stage 3', stage(3)], ['playbook, stage 4', stage(4)])}` },
  ],
  limits: [
    `I refined the method after a first real project, which ran stages 1 to 4. Stages 5 and 6 rest on tooling tested there and on established practice. The <a href="/projects/arctic-tigers.html">club website</a> was guided by a lighter edition.`,
    'Model names in the playbook are as of December 2026.',
  ],
};
