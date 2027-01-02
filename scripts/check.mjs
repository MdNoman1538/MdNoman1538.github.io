// Checks the generated pages: every internal link and asset exists, every #anchor exists,
// no page repeats an id, every page has exactly one h1, every screenshot is described, sized and light,
// and no page uses a long dash (CLAUDE.md, content rule 4). Exits 1 on any problem.
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join, posix } from 'node:path';
import { ROOT, pages } from './build.mjs';

// The largest size in KB for a screenshot, by width.
const IMAGE_KB = { '360w': 40, '720w': 70, '1440w': 120, '2160w': 200 };

const problems = [];
const cache = new Map();

function read(rel) {
  if (!cache.has(rel)) cache.set(rel, readFileSync(join(ROOT, rel), 'utf8'));
  return cache.get(rel);
}

function ids(html) {
  return [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
}

function resolve(fromRel, target) {
  // Root-relative ("/projects/") or relative to the page's folder.
  let p = target.startsWith('/') ? target.slice(1) : posix.join(posix.dirname(fromRel), target);
  if (p === '' || p.endsWith('/')) p += 'index.html';
  return posix.normalize(p);
}

for (const page of pages) {
  const rel = page.out;
  if (!existsSync(join(ROOT, rel))) {
    problems.push(`${rel}: missing; run node scripts/build.mjs`);
    continue;
  }
  const html = read(rel);

  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) problems.push(`${rel}: has ${h1s} h1 elements, expected 1`);

  // The owner's writing rule: no em or en dashes. A sentence that needs one is rewritten.
  const dashes = html.match(/[\u2013\u2014]|&mdash;|&ndash;/g);
  if (dashes) problems.push(`${rel}: has ${dashes.length} em or en dash(es); rewrite the sentence instead`);

  const seen = new Set();
  for (const id of ids(html)) {
    if (seen.has(id)) problems.push(`${rel}: id "${id}" is used more than once`);
    seen.add(id);
  }

  // Screenshots: described, sized (so the page does not jump) and light enough to load.
  for (const [tag] of html.matchAll(/<img [^>]*>/g)) {
    for (const attr of ['alt', 'width', 'height']) {
      if (!new RegExp(`\\s${attr}="[^"]+"`).test(tag)) problems.push(`${rel}: an image has no ${attr}: ${tag.slice(0, 90)}`);
    }
    for (const candidate of (tag.match(/srcset="([^"]*)"/)?.[1] || '').split(', ').filter(Boolean)) {
      const [src, width] = candidate.split(' ');
      const target = resolve(rel, src);
      if (!existsSync(join(ROOT, target))) problems.push(`${rel}: ${target} does not exist`);
      else if (statSync(join(ROOT, target)).size > IMAGE_KB[width] * 1024) problems.push(`${target} is over ${IMAGE_KB[width]} KB`);
    }
  }

  for (const [, attr, value] of html.matchAll(/\s(href|src)="([^"]*)"/g)) {
    if (/^(https?:|mailto:)/.test(value)) continue;
    const [path, hash] = value.split('#');
    const targetRel = path === '' ? rel : resolve(rel, path);
    if (!existsSync(join(ROOT, targetRel))) {
      problems.push(`${rel}: ${attr}="${value}" points at ${targetRel}, which does not exist`);
      continue;
    }
    if (hash && targetRel.endsWith('.html') && !ids(read(targetRel)).includes(hash)) {
      problems.push(`${rel}: ${attr}="${value}" points at #${hash}, which is not an id in ${targetRel}`);
    }
  }
}

if (problems.length) {
  console.error(problems.map((p) => `- ${p}`).join('\n'));
  console.error(`\n${problems.length} problem(s) found.`);
  process.exit(1);
}
console.log(`Checked ${pages.length} pages: every internal link, asset and anchor resolves, and no page uses a long dash.`);
