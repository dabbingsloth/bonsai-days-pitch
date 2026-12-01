/* Bonsai Days pitch: drawing helpers shared by the slides.
   The motif is the player's maple, drawn by the game's own tree and pot code, growing a little
   on every slide and changing art style with the chapters of the game. */
(function () {
  const P = (window.PITCH = window.PITCH || {});
  const BD = window.BD;

  // The pot from the game's pot studio: Haruki-sensei's suggestion for a maple, with painted blossoms.
  const POT = {
    shape: 'oval', glaze: 'cobalt', feet: 'cloud', rim: 'rolled',
    stamps: [
      { m: 'blossom', u: -0.3, v: 0.45, s: 1, c: 'slip' },
      { m: 'blossom', u: -0.18, v: 0.6, s: 0.7, c: 'slip' },
      { m: 'wave', u: 0.26, v: 0.55, s: 1, c: 'slip' },
      { m: 'band', u: 0, v: 0.95, s: 1, c: 'gold' },
    ],
    strokes: [],
  };

  // g: growth from 0 (seedling) to 1 (mature). Returns an SVG of the tree in its pot.
  function bonsai(g, era, season, cls) {
    const o = { species: 'maple', seed: 2041, g, style: g > 0.3 ? 'informal' : 'none', sweep: g > 0.8 ? 'level' : null, sun: 'morning', season, era, ramif: Math.round(g * 6) };
    const t = BD.tree.render(o);
    const p = BD.tree.pot(POT, era);
    const moss = g > 0.15 ? BD.tree.moss(era, p.w, g, o.seed) : '';
    const xs = t.pads.flatMap((pd) => [pd.cx - pd.w / 2, pd.cx + pd.w / 2]).concat([-p.w / 2 - 14, p.w / 2 + 14]);
    const x0 = Math.min(...xs) - 12, x1 = Math.max(...xs) + 12;
    const top = Math.min(t.top, -40) - 16;
    return `<svg class="bonsai ${cls || ''}" viewBox="${x0.toFixed(0)} ${top.toFixed(0)} ${(x1 - x0).toFixed(0)} ${(p.h + 14 - top).toFixed(0)}" role="img" aria-label="The Bonsai Days maple, ${Math.round(g * 15) || 1} of 15 days grown">
      ${p.defs}<g>${p.soil}${t.svg}${moss}${p.body}</g></svg>`;
  }

  // Sources line for a slide footer, built from fact ids.
  function sources(ids) {
    const seen = new Set();
    return ids.map((id) => P.FACTS[id]).filter((f) => f && !seen.has(f.source) && seen.add(f.source)).map((f) => f.source).join('; ');
  }

  // A number with what it counts, right beside it.
  const stat = (value, counts, cls) => `<div class="stat ${cls || ''}"><b>${value}</b><span>${counts}</span></div>`;

  // A woodblock-style vertical cartouche (used once, on the title).
  const cartouche = (jp, en) => `<div class="cartouche"><span class="jp">${jp}</span><span class="en">${en}</span></div>`;

  P.UI = { POT, bonsai, sources, stat, cartouche };
})();
