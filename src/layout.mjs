// Shared page frame, site constants and small helpers used by every page in src/pages/.

export const SITE = {
  name: 'Md Abdullah Al Noman',
  url: 'https://mdnoman1538.github.io',
  github: 'https://github.com/MdNoman1538',
  linkedin: 'https://www.linkedin.com/in/md-abdulllah-al-noman/',
  source: 'https://github.com/MdNoman1538/MdNoman1538.github.io',
};

export const REPO = {
  pv: 'https://github.com/MdNoman1538/projectViewer',
  rr: 'https://github.com/MdNoman1538/Finland-Road-Risk-Intelligence',
  ls: 'https://github.com/MdNoman1538/ai-driven-development-learning',
  pw: 'https://github.com/MdNoman1538/pr-world',
  pb: 'https://github.com/MdNoman1538/FDD_ARCHITECTURE',
};

// Live, hosted versions. null = not confirmed yet: the link is left out, never guessed.
export const LIVE = {
  ls: 'https://mdnoman1538.github.io/ai-driven-development-learning/',
  rrDashboard: 'https://finland-road-risk-dashboard.onrender.com/', // Render, render.yaml; sleeps when idle
  rrApi: null, // Vercel, deploy/vercel; link to /docs
  pw: 'https://pr-world-showcase.vercel.app/', // Vercel, showcase/ (the finished 12-PR run, read-only)
  pv: 'https://projectviewer-demo.vercel.app/', // Vercel, demo/ (read-only snapshot)
  pb: 'https://mdnoman1538.github.io/FDD_ARCHITECTURE/', // GitHub Pages, index.html
  at: 'https://oulunarctictigers.com/', // the club's own server; the repository is private
};

// Where the site takes the term "harness engineering" from (Birgitta Böckeler, April 2026).
export const HARNESS_ARTICLE = 'https://martinfowler.com/articles/harness-engineering.html';

// A stage of the playbook, by number. The playbook opens the stage named in the address.
export const stage = (n) => `${LIVE.pb}#stage-${n}`;


// Link to a file on a project's main branch.
export const file = (repo, path) => `${REPO[repo]}/blob/main/${path}`;
// Link to a folder on a project's main branch.
export const tree = (repo, path) => `${REPO[repo]}/tree/main/${path}`;
// Link to a commit.
export const commit = (repo, sha) => `${REPO[repo]}/commit/${sha}`;

// The line under a claim that links to the files it rests on.
export function evidence(...items) {
  const links = items.map(([label, href]) => `<a href="${href}"><code>${label}</code></a>`);
  return `<p class="evidence">Evidence: ${links.join(', ')}</p>`;
}

const NAV = [
  { href: '/projects/', label: 'Projects' },
  { href: '/how-i-work.html', label: 'How I build' },
  { href: '/experience.html', label: 'Experience' },
];

export function layout({ path, title, description, body, image }) {
  const section = path.startsWith('/projects/') ? '/projects/' : path;
  const nav = NAV.map(
    (n) => `<li><a href="${n.href}"${n.href === section ? ' aria-current="page"' : ''}>${n.label}</a></li>`,
  ).join('');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${SITE.url}${path}">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${SITE.url}${path}">
<meta property="og:image" content="${SITE.url}${image || '/assets/shots/arctic-tigers/og.jpg'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/schibsted-grotesk-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
<div class="wrap header-inner">
<a class="site-name" href="/">${SITE.name}</a>
<nav aria-label="Main"><ul>${nav}</ul></nav>
</div>
</header>
<main id="main" class="wrap">
${body.trim()}
</main>
<footer class="site-footer">
<div class="wrap footer-inner">
<div>
<p class="footer-name">${SITE.name}</p>
<p>Software engineer in Oulu, Finland.</p>
</div>
<ul class="footer-links">
<li><a href="${SITE.github}">GitHub</a></li>
<li><a href="${SITE.linkedin}">LinkedIn</a></li>
<li><a href="${LIVE.pb}">AI build playbook</a></li>
</ul>
<p class="colophon">Built with Claude Code and reviewed line by line by me. <a href="${SITE.source}">Source of this site</a>.</p>
</div>
</footer>
</body>
</html>
`;
}
