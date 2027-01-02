// Renders one project in three places: a card on Home, a row on Projects, and its own page.
// The data is in the other files of this folder. A mistake in the data stops the build.
import { SITE } from '../layout.mjs';

const STATES = { done: 'done', partly: 'partly done', 'not-run': 'not run yet' };
const need = (ok, p, what) => {
  if (!ok) throw new Error(`src/projects/${p.slug}.mjs: ${what}`);
};

export function validate(p) {
  need(p.shots?.[0] || p.diagram, p, 'needs a screenshot or a diagram');
  for (const s of p.shots || []) need(s.alt && s.caption, p, `shot "${s.id}" needs alt and caption`);
  for (const s of p.built?.steps || []) {
    need(s.state in STATES, p, `step "${s.short}" has an unknown state`);
    need(s.state === 'done' || s.note, p, `step "${s.short}" is not done and needs a note`);
  }
  for (const h of p.built?.harness || []) need(['before', 'after'].includes(h.when), p, `harness part "${h.name}"`);
  return p;
}

// A screenshot in two or three widths. The browser picks the one that fits.
function shot(p, s, sizes, eager = false) {
  const widths = s.phone ? [360, 720] : [720, 1440, 2160];
  const src = (w) => `/assets/shots/${p.slug}/${s.id}-${w}.webp`;
  const [w, h] = s.phone ? [390, 664] : [1440, 900];
  return `<img src="${src(widths[1])}" srcset="${widths.map((x) => `${src(x)} ${x}w`).join(', ')}" sizes="${sizes}" width="${w}" height="${h}" ${
    eager ? 'fetchpriority="high"' : 'loading="lazy"'
  } decoding="async" alt="${s.alt}">`;
}

export function track(p) {
  if (!p.built?.steps) return '';
  return `<ol class="track" aria-label="Steps of this build">${p.built.steps
    .map((s) => `<li class="is-${s.state}">${s.short}<span class="visually-hidden">, ${STATES[s.state]}</span></li>`)
    .join('')}</ol>`;
}

const links = (p) =>
  [
    p.links.live && `<a href="${p.links.live}">${p.links.liveLabel}</a>`,
    p.links.code && `<a href="${p.links.code}">Code</a>`,
    p.links.codeNote && `<span>${p.links.codeNote}</span>`,
  ]
    .filter(Boolean)
    .join('\n');

// Home: one card. The first one spans the row.
export function card(p, i) {
  const sizes = i
    ? '(min-width: 70rem) 33rem, (min-width: 48rem) 46vw, calc(100vw - 2.5rem)'
    : '(min-width: 70rem) 40rem, (min-width: 62rem) 58vw, calc(100vw - 2.5rem)';
  const picture = p.shots?.[0] ? shot(p, p.shots[0], sizes, i === 0) : p.cardDiagram;
  return `<li class="work${i ? '' : ' first'}">
<div class="work-pic">${picture}</div>
<div class="work-text">
<h3><a href="/projects/${p.slug}.html">${p.name}</a></h3>
<p class="where">${p.kind}, ${p.when}</p>
<p>${p.summary}</p>
${p.built?.steps ? `<div class="work-built"><p class="how">${p.built.line}</p>${track(p)}</div>` : ''}
<p class="links">${links(p)}</p>
</div>
</li>`;
}

// Projects: one row of the comparison table.
export function row(p) {
  const parts = (when) =>
    p.built.harness
      .filter((h) => h.when === when)
      .map((h) => h.name)
      .join('<br>');
  return `<tr>
<th scope="row"><a class="thumb" href="/projects/${p.slug}.html">${shot(p, p.shots[0], '13rem')}<span>${p.name}</span></a><a class="out" href="${p.links.live}">${p.links.liveLabel}</a></th>
<td data-label="How it was built">${p.built.line}</td>
<td data-label="Steers the agent">${parts('before')}</td>
<td data-label="Checks the agent">${parts('after')}</td>
</tr>`;
}

const fold = (id, title, peek, body, open = false) => `<details class="fold" id="${id}"${open ? ' open' : ''}>
<summary><h3>${title}</h3><span class="peek">${peek}</span></summary>
<div class="fold-body">
${body}
</div>
</details>`;

const stepsHtml = (steps) => `<ol class="steps">
${steps
  .map(
    (s, i) => `<li class="is-${s.state}">
<div><h4>${i + 1}. ${s.name}</h4>${s.note ? `<p class="small">${s.note}</p>` : ''}${s.evidence ? `<p class="small">${s.evidence.map(([label, href]) => `<a href="${href}">${label}</a>`).join(', ')}</p>` : ''}</div>
<p>${s.agent}</p>
${s.owner ? `<p class="mine"><strong>${s.ownerLabel || 'I decided'}</strong> ${s.owner}</p>` : ''}
</li>`,
  )
  .join('\n')}
</ol>`;

const harnessHtml = (parts) => `<div class="pillars">
${[
  ['before', 'Before the agent acts'],
  ['after', 'After the agent acts'],
]
  .map(
    ([when, title]) => `<div class="pillar"><h4>${title}</h4>
<ul>
${parts
  .filter((h) => h.when === when)
  .map(
    (h) =>
      `<li><strong>${h.name}</strong>${h.stops ? ' <span class="stops">can stop a change</span>' : ''}<br>${h.what}${
        h.evidence ? ` <a href="${h.evidence[1]}">${h.evidence[0]}</a>` : ''
      }</li>`,
  )
  .join('\n')}
</ul></div>`,
  )
  .join('\n')}
</div>`;

const techHtml = (groups) => `<div class="tech">
${groups
  .map(
    (g) => `<div><h4>${g.group}</h4>
<dl>${g.items.map(([name, use]) => `<div><dt>${name}</dt><dd>${use}</dd></div>`).join('')}</dl></div>`,
  )
  .join('\n')}
</div>`;

function builtHtml(p) {
  const b = p.built;
  if (!b && !p.tech) return '';
  const tech = b?.tech || p.tech;
  const names = tech.flatMap((g) => g.items.map(([n]) => n));
  const peekNames = (list, n = 3) => `${list.slice(0, n).join(', ')}${list.length > n ? ` and ${list.length - n} more` : ''}`;
  return `<section id="built">
<h2>How this one was built</h2>
${b ? `<p>${b.intro || b.line}</p>` : ''}
${b?.steps ? fold('playbook', 'Its AI playbook', `${b.steps.length} steps, from ${b.steps[0].short.toLowerCase()} to ${b.steps.at(-1).short.toLowerCase()}`, stepsHtml(b.steps), true) : ''}
${b?.harness ? fold('harness', 'The harness around the agent', peekNames(b.harness.map((h) => h.name)), harnessHtml(b.harness)) : ''}
${fold('tech', 'Tech and what it does here', peekNames(names, 4), techHtml(tech))}
</section>`;
}

export function projectPage(p, prev, next) {
  const [hero, ...rest] = p.shots || [];
  const figure = (s, sizes, eager) =>
    `<figure class="shot${s.phone ? ' phone' : ''}"><a href="/assets/shots/${p.slug}/${s.id}-${s.phone ? 720 : 2160}.webp">${shot(p, s, sizes, eager)}</a><figcaption>${s.caption}</figcaption></figure>`;
  const open = (p.sections || []).filter((s) => !s.peek);
  const folded = (p.sections || []).filter((s) => s.peek);
  return {
    path: `/projects/${p.slug}.html`,
    out: `projects/${p.slug}.html`,
    title: `${p.name} | ${SITE.name}`,
    description: p.description,
    image: hero ? `/assets/shots/${p.slug}/og.jpg` : undefined,
    body: `
<p class="crumbs"><a href="/projects/">Projects</a></p>
<h1>${p.name}</h1>
<p class="lead">${p.lead}</p>
<p class="actions">${p.links.live ? `<a class="button" href="${p.links.live}">${p.links.liveLabel}</a>` : ''}
${p.links.code ? `<a class="button secondary" href="${p.links.code}">Code on GitHub</a>` : ''}
${p.links.codeNote ? `<span class="small">${p.links.codeNote}</span>` : ''}</p>
${hero ? figure(hero, '(min-width: 70rem) 66rem, calc(100vw - 2.5rem)', true) : p.diagram}

<section id="what" class="split">
<div>
<h2>What it does</h2>
<ul>
${p.does.map((d) => `<li>${d}</li>`).join('\n')}
</ul>
</div>
<dl class="glance side">
${p.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('\n')}
</dl>
</section>
${rest.length ? `<div class="shots">\n${rest.map((s) => figure(s, s.phone ? '15rem' : '(min-width: 70rem) 33rem, (min-width: 48rem) 46vw, calc(100vw - 2.5rem)')).join('\n')}\n</div>` : ''}

${builtHtml(p)}

${open.map((s) => `<section id="${s.id}">\n<h2>${s.title}</h2>\n${s.html}\n</section>`).join('\n\n')}
${folded.length ? `<section id="more">\n<h2>More detail</h2>\n${folded.map((s) => fold(s.id, s.title, s.peek, s.html)).join('\n')}\n</section>` : ''}
${p.limits ? `<section id="limits">\n<h2>Limits</h2>\n<ul>\n${p.limits.map((l) => `<li>${l}</li>`).join('\n')}\n</ul>\n</section>` : ''}
<nav class="next" aria-label="Other projects">
<a href="/projects/${prev.slug}.html">Previous: ${prev.name}</a>
<a href="/projects/${next.slug}.html">Next: ${next.name}</a>
</nav>
`,
  };
}
