// The six stages, written once and shown on several pages. The projects are in src/projects/.
import { stage } from './layout.mjs';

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
<h3><a href="${stage(s.n)}">${s.n}. ${s.name}</a></h3>
<p>${detail ? s.what : s.short}</p>
</div>
${foot}
</li>`;
  });
  return `<ol class="stages${detail ? ' detail' : ''}">\n${items.join('\n')}\n</ol>`;
}
