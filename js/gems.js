/* Draws face-up facet diagrams. gemSVG("oval") returns an <svg> string. */
const GEMS = (() => {
  const TAU = Math.PI * 2;
  const curve = (f, a, b, n = 400) => Array.from({ length: n }, (_, i) => f(a + (b - a) * i / n));
  // Half-outline by height: w(y) is the half-width at y, from bottom (-1) to top (1)
  const mirror = w => { const r = curve(y => [w(y), y], -1, 1); return [...r, ...r.slice().reverse().map(([x, y]) => [-x, y])]; };
  const poly = pts => pts.flatMap((p, i) => { const q = pts[(i + 1) % pts.length]; return Array.from({ length: 80 }, (_, k) => [p[0] + (q[0] - p[0]) * k / 80, p[1] + (q[1] - p[1]) * k / 80]); });
  const cutRect = (w, h, c) => [[w, h - c], [w - c, h], [-w + c, h], [-w, h - c], [-w, -h + c], [-w + c, -h], [w - c, -h], [w, -h + c]];

  const brilliant = {
    round: curve(t => [Math.cos(t), Math.sin(t)], 0, TAU),
    oval: curve(t => [.72 * Math.cos(t), Math.sin(t)], 0, TAU),
    cushion: curve(t => { const c = Math.cos(t), s = Math.sin(t), p = 2 / 3.4; return [.92 * Math.sign(c) * Math.abs(c) ** p, .92 * Math.sign(s) * Math.abs(s) ** p]; }, 0, TAU),
    pear: mirror(y => y < -.36 ? Math.sqrt(Math.max(0, .64 ** 2 - (y + .36) ** 2)) : .64 * (1 - ((y + .36) / 1.36) ** 1.9)),
    marquise: mirror(y => .5 * (1 - y * y)),
    heart: curve(t => [Math.sin(t) ** 3, (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t) + 2) / 16], 0, TAU),
    princess: poly([[.86, .86], [-.86, .86], [-.86, -.86], [.86, -.86]]),
    radiant: poly(cutRect(.74, .96, .2))
  };
  const step = { emerald: [.7, 1, .22], asscher: [.88, .88, .3] };
  const f = n => (+n).toFixed(3);
  const path = pts => "M" + pts.map(([x, y]) => `${f(x)} ${f(-y)}`).join("L") + "Z";
  const line = (a, b) => `M${f(a[0])} ${f(-a[1])}L${f(b[0])} ${f(-b[1])}`;

  function drawBrilliant(outline) {
    const at = (deg, r) => { // outline point at this angle, scaled towards the centre
      const t = ((deg * Math.PI / 180) % TAU + TAU) % TAU;
      let best = outline[0], d = 9;
      for (const p of outline) { let e = Math.abs(Math.atan2(p[1], p[0]) - t) % TAU; e = Math.min(e, TAU - e); if (e < d) { d = e; best = p; } }
      return [best[0] * r, best[1] * r];
    };
    const T = .55, M = .77; let lines = "", table = [];
    for (let k = 0; k < 8; k++) {
      const a = k * 45, corner = at(a, T), mid = at(a + 22.5, M);
      table.push(corner);
      lines += line(corner, mid) + line(at(a + 45, T), mid) + line(mid, at(a, 1)) + line(mid, at(a + 45, 1)) + line(mid, at(a + 22.5, 1));
    }
    return { outline: path(outline), table: path(table), lines };
  }
  function drawStep([w, h, c]) {
    const rings = [1, .85, .7, .55].map(s => { const inset = Math.min(w, h) * (1 - s); return cutRect(w - inset, h - inset, c * s); });
    let lines = rings.slice(1, 3).map(path).join("");
    for (let i = 0; i < 8; i++) lines += line(rings[0][i], rings[3][i]);
    return { outline: path(rings[0]), table: path(rings[3]), lines };
  }
  return Object.fromEntries([...Object.entries(brilliant).map(([k, v]) => [k, drawBrilliant(v)]), ...Object.entries(step).map(([k, v]) => [k, drawStep(v)])]);
})();

function gemSVG(shape, stroke = .012) {
  const g = GEMS[shape];
  return `<svg viewBox="-1.08 -1.08 2.16 2.16" aria-hidden="true"><g class="gem" stroke-width="${stroke}"><path d="${g.outline}" stroke-width="${stroke * 1.8}"/><path class="table" d="${g.table}"/><path fill="none" d="${g.lines}"/></g></svg>`;
}
