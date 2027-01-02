// Writes every page in src/pages/ as plain HTML, plus sitemap.xml. No dependencies: node scripts/build.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, layout } from '../src/layout.mjs';
import experience from '../src/pages/experience.mjs';
import home from '../src/pages/home.mjs';
import howIWork from '../src/pages/how-i-work.mjs';
import notFound from '../src/pages/not-found.mjs';
import projects from '../src/pages/projects.mjs';
import { projectPages } from '../src/projects/index.mjs';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

export const pages = [
  home,
  howIWork,
  projects,
  ...projectPages,
  experience,
  notFound,
];

function write(rel, text) {
  const out = join(ROOT, rel);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, text);
  console.log(`wrote ${rel}`);
}

// Run only when called directly, so check.mjs can import the page list.
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const page of pages) write(page.out, layout(page));

  const urls = pages
    .filter((p) => p !== notFound)
    .map((p) => `  <url><loc>${SITE.url}${p.path}</loc></url>`)
    .join('\n');
  write(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
}
