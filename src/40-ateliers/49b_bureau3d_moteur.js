/**
 * Atelier Annexe A en 3D : moteur de rendu isométrique et déroulé d'une inspection
 *
 * Les pièces sont dans 49_bureau3d.js (B3_SC).
 */

// Projection isométrique avec rotation (0 à 3)
function b3View(R, rot, k = 52) {
  const dims = rot % 2 ? [R.D, R.W] : [R.W, R.D];
  const tr = (x, y) =>
    [
      [x, y],
      [y, R.W - x],
      [R.W - x, R.D - y],
      [R.D - y, x]
    ][rot];
  const c = 0.866,
    s = 0.5,
    ox = dims[1] * c * k + 14,
    oy = 2.7 * k + 18;
  const P = (a, b, z) => [ox + (a - b) * c * k, oy + (a + b) * s * k - z * k];
  return { P, tr, dims, Wd: (dims[0] + dims[1]) * c * k + 28, Hd: oy + (dims[0] + dims[1]) * s * k + 14 };
}
const poly = (pts, st) =>
  `<polygon points="${pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}" ${st}/>`;
function b3Svg(R, rot, found, wrong) {
  const V = b3View(R, rot),
    { P, dims } = V;
  let s = `<svg viewBox="0 0 ${V.Wd.toFixed(0)} ${V.Hd.toFixed(0)}" class="b3" role="img" aria-label="${esc(R.t)}">`;
  s += poly(
    [P(0, 0, 0), P(dims[0], 0, 0), P(dims[0], dims[1], 0), P(0, dims[1], 0)],
    'fill="#eef1e6" stroke="#1d2b4f" stroke-width="2"'
  );
  s += poly(
    [P(0, 0, 0), P(dims[0], 0, 0), P(dims[0], 0, 2.6), P(0, 0, 2.6)],
    'fill="#dfe6f0" stroke="#1d2b4f" stroke-width="2"'
  );
  s += poly(
    [P(0, 0, 0), P(0, dims[1], 0), P(0, dims[1], 2.6), P(0, 0, 2.6)],
    'fill="#cfd8e6" stroke="#1d2b4f" stroke-width="2"'
  );
  const boxes = R.o.map((o, i) => {
    const [x, y, w, d, h] = o,
      cs = [V.tr(x, y), V.tr(x + w, y), V.tr(x, y + d), V.tr(x + w, y + d)];
    const a0 = Math.min(...cs.map(p => p[0])),
      b0 = Math.min(...cs.map(p => p[1])),
      a1 = Math.max(...cs.map(p => p[0])),
      b1 = Math.max(...cs.map(p => p[1]));
    return { i, o, a0, b0, a1, b1, z0: o[9] || 0 };
  });
  boxes.sort((A, B) => A.a1 + A.b1 + A.z0 * 0.01 - (B.a1 + B.b1 + B.z0 * 0.01));
  for (const b of boxes) {
    const { a0, b0, a1, b1, z0 } = b,
      z1 = z0 + b.o[4],
      col = b.o[5];
    const st = found.has(b.i)
      ? ' stroke="#2e7d32" stroke-width="3"'
      : wrong.has(b.i)
        ? ' stroke="#e53935" stroke-width="2.5"'
        : ' stroke="#1d2b4f" stroke-width="1.6"';
    s += `<g class="b3o" data-o="${b.i}" tabindex="0" role="button" aria-label="${esc(b.o[6])}">`;
    s += poly(
      [P(a0, b1, z0), P(a1, b1, z0), P(a1, b1, z1), P(a0, b1, z1)],
      `fill="color-mix(in srgb, ${col} 82%, #000)"${st}`
    );
    s += poly(
      [P(a1, b0, z0), P(a1, b1, z0), P(a1, b1, z1), P(a1, b0, z1)],
      `fill="color-mix(in srgb, ${col} 66%, #000)"${st}`
    );
    s += poly([P(a0, b0, z1), P(a1, b0, z1), P(a1, b1, z1), P(a0, b1, z1)], `fill="${col}"${st}`);
    if (found.has(b.i)) {
      const [cx, cy] = P((a0 + a1) / 2, (b0 + b1) / 2, z1);
      s += `<circle cx="${cx}" cy="${cy - 10}" r="9" fill="#2e7d32"/><path d="M${cx - 4} ${cy - 10}l3 3 5-6" stroke="#fff" stroke-width="2.4" fill="none"/>`;
    }
    s += '</g>';
  }
  return s + '</svg>';
}
const B3_LIST = B3_SC.map((r, i) => ({
  id: 'b3-' + i,
  t: r.t,
  lvl: Math.min(3, Math.floor(i / 2.5)),
  d: `${r.o.filter(o => o[7]).length} non-conformités cachées`,
  r
}));
function b3Play(sc, back) {
  const R = sc.r,
    found = new Set(),
    wrong = new Set(),
    log = [],
    nErr = R.o.filter(o => o[7]).length;
  let rot = 0,
    msg = '';
  const again = () => b3Play(sc, back);
  const draw = () => {
    app.innerHTML = `<div class="wrap player" style="--c:#ef6c00"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><div class="alt"><b>${esc(R.t)}</b><small>${found.size} / ${nErr} non-conformités · ${wrong.size} fausse(s) alerte(s)</small></div></div>
  <div class="card"><p class="brief">Touche les objets qui posent problème au regard de l’Annexe A. Tourne la pièce pour tout voir.</p>${b3Svg(R, rot, found, wrong)}
  <div class="acts" style="justify-content:center"><button class="btn ghost" id="rl">${ic('rotate')} Tourner</button></div>${msg}</div>
  <details class="note"><summary style="font-weight:800">Liste des objets (lecture sans la vue 3D)</summary><div class="chips">${R.o.map((o, i) => `<button class="chip${found.has(i) ? ' on' : ''}" data-o="${i}">${esc(o[6])}</button>`).join('')}</div></details>
  ${logH(log)}<div class="acts"><button class="btn y" id="fin">J’ai fini l’inspection</button></div><div id="res"></div></div>`;
    $('#quit').onclick = () => go(back);
    $('#rl').onclick = () => {
      rot = (rot + 1) % 4;
      draw();
    };
    $$('[data-o]').forEach(
      g =>
        (g.onclick = () => {
          const i = +g.dataset.o,
            o = R.o[i];
          if (o[7]) {
            if (!found.has(i)) log.push(`Trouvé : ${o[6]} (A.${o[7][0]})`);
            found.add(i);
            msg = `<div class="fb ok"><b>Non-conformité !</b> ${esc(o[6])}<span class="ex"><b>A.${o[7][0]} ${esc((CTRL.find(c => c.id === o[7][0]) || {}).n || '')}</b> : ${esc(o[7][1])}</span></div>`;
          } else {
            if (!wrong.has(i)) log.push(`Fausse alerte : ${o[6]}`);
            wrong.add(i);
            msg = `<div class="fb ko"><b>Rien à signaler.</b> ${esc(o[8] || o[6] + ' : conforme.')}</div>`;
          }
          const y = scrollY;
          draw();
          scrollTo(0, y);
        })
    );
    $('#fin').onclick = () => {
      const score = Math.max(0, (found.size / nErr) * 100 - wrong.size * 8);
      const lines = R.o
        .map((o, i) =>
          o[7] ? `${found.has(i) ? '✓' : '✗'} ${esc(o[6])} → <b>A.${o[7][0]}</b> : ${esc(o[7][1])}` : null
        )
        .filter(Boolean);
      if (wrong.size) lines.push(`${wrong.size} fausse(s) alerte(s) : −${wrong.size * 8} points.`);
      atelSave('b3', sc.id, score);
      atelResult($('#res'), score, lines, null, again, back);
    };
  };
  draw();
}
atelReg('b3', {
  n: 'Annexe A en 3D : chasse aux erreurs',
  s: `${B3_SC.length} pièces en 3D, ${B3_SC.reduce((a, r) => a + r.o.filter(o => o[7]).length, 0)} non-conformités cachées`,
  ic: 'cube',
  mods: ['app'],
  go: back =>
    atelHome('b3', back, {
      title: 'Annexe A en 3D',
      c: '#ef6c00',
      ic: 'cube',
      intro:
        'Des pièces dessinées en 3D isométrique. Fais le tour, touche ce qui cloche : chaque erreur est expliquée avec la mesure de l’Annexe A.',
      list: B3_LIST,
      open: b3Play
    })
});
