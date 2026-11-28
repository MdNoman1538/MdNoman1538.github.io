// A small, dependency-free SVG diagram builder: boxes and arrows, styled by assets/site.css.
// Diagrams are written as data (nodes + edges) so they stay easy to review and change.

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const LINE = 19; // line height of node text, px

function side(n, s) {
  const cx = n.x + n.w / 2;
  const cy = n.y + n.h / 2;
  if (s === 'left') return [n.x, cy];
  if (s === 'right') return [n.x + n.w, cy];
  if (s === 'top') return [cx, n.y];
  if (s === 'bottom') return [cx, n.y + n.h];
  throw new Error(`Unknown side "${s}"`);
}

// Picks the side of `n` that faces the point (px, py).
function facing(n, px, py) {
  if (px >= n.x + n.w) return 'right';
  if (px <= n.x) return 'left';
  return py <= n.y ? 'top' : 'bottom';
}

function parseEnd(spec) {
  const [id, s] = spec.split(':');
  return { id, side: s };
}

function nodeSvg(n) {
  const lines = String(n.label).split('\n');
  const cx = n.x + n.w / 2;
  const top = n.y + n.h / 2 - ((lines.length - 1) * LINE) / 2;
  const tspans = lines
    .map((l, i) => `<tspan x="${cx}" y="${top + i * LINE}">${esc(l)}</tspan>`)
    .join('');
  const cls = ['dg-node', n.kind].filter(Boolean).join(' ');
  return `<g class="${cls}"><rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="4"/><text dominant-baseline="middle" text-anchor="middle">${tspans}</text></g>`;
}

function edgeSvg(e, byId, markerId) {
  const a = parseEnd(e.from);
  const b = parseEnd(e.to);
  const na = byId.get(a.id);
  const nb = byId.get(b.id);
  if (!na || !nb) throw new Error(`Edge ${e.from} -> ${e.to} names an unknown node`);
  const via = e.via || [];
  const firstTarget = via[0] || [nb.x + nb.w / 2, nb.y + nb.h / 2];
  const lastSource = via[via.length - 1] || [na.x + na.w / 2, na.y + na.h / 2];
  // fromPoint / toPoint pin an end to an exact spot, e.g. to enter a tall box level with the source.
  const start = e.fromPoint || side(na, a.side || facing(na, ...firstTarget));
  const end = e.toPoint || side(nb, b.side || facing(nb, ...lastSource));
  const pts = [start, ...via, end];
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');
  const cls = ['dg-edge', e.kind].filter(Boolean).join(' ');
  let label = '';
  if (e.label) {
    // Put the label on the longest segment, just above it.
    let best = 0;
    let bestLen = -1;
    for (let i = 0; i < pts.length - 1; i++) {
      const len = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
      if (len > bestLen) {
        bestLen = len;
        best = i;
      }
    }
    const mx = (pts[best][0] + pts[best + 1][0]) / 2;
    const my = (pts[best][1] + pts[best + 1][1]) / 2;
    const w = e.label.length * 7 + 10;
    label = `<rect class="dg-label-bg" x="${mx - w / 2}" y="${my - 21}" width="${w}" height="18" rx="3"/><text x="${mx}" y="${my - 12}" dominant-baseline="middle" text-anchor="middle">${esc(e.label)}</text>`;
  }
  const marker = e.kind === 'plain' ? '' : ` marker-end="url(#${markerId})"`;
  return `<g class="${cls}"><path d="${d}"${marker}/>${label}</g>`;
}

export function diagram({ id, title, desc, width, height, minWidth = 640, nodes, edges, caption }) {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const markerId = `${id}-arrow`;
  return `<figure class="diagram" id="${id}">
<div class="diagram-scroll" tabindex="0" aria-label="${esc(title)} (scrolls sideways on small screens)">
<svg viewBox="0 0 ${width} ${height}" style="min-width:${minWidth}px;max-width:${width}px" role="img" aria-labelledby="${id}-t ${id}-d" xmlns="http://www.w3.org/2000/svg">
<title id="${id}-t">${esc(title)}</title>
<desc id="${id}-d">${esc(desc)}</desc>
<defs><marker id="${markerId}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="dg-arrow" d="M0 0 L10 5 L0 10 z"/></marker></defs>
${edges.map((e) => edgeSvg(e, byId, markerId)).join('\n')}
${nodes.map(nodeSvg).join('\n')}
</svg>
</div>
${caption ? `<figcaption>${caption}</figcaption>` : ''}
</figure>`;
}
