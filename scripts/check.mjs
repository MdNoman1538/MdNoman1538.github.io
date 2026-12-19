// Checks the generated pages: every internal link and asset exists, every #anchor exists,
// no page repeats an id, every page has exactly one h1, and no page uses a long dash
// (CLAUDE.md, content rule 4). Exits 1 on any problem.
import { existsSync, readFileSync } from 'node:fs';
import { join, posix } from 'node:path';
import { ROOT, pages } from './build.mjs';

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
