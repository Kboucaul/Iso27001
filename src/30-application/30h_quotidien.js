/**
 * Page du jour, examen blanc, fiches mémo
 *
 * Répétition espacée, examen blanc chronométré noté sur 20, cartes recto-verso.
 */

function daily() {
  const seen = ALL.filter(e => S.items[e.id]);
  const weak = shuf(seen.filter(e => S.items[e.id].b < 2 && e.k !== 'cw'))
    .sort((a, b) => S.items[a.id].b - S.items[b.id].b)
    .slice(0, 5);
  const due = shuf(
    seen.filter(
      e =>
        S.items[e.id].b >= 2 &&
        S.items[e.id].b < 5 &&
        Date.now() - S.items[e.id].t > [0, 0, 2, 5, 12, 30][S.items[e.id].b] * 864e5 &&
        e.k !== 'cw'
    )
  ).slice(0, 2);
  const order = PLAN.flatMap(p => p[3]);
  const curMods = order
    .map(id => MODS.find(m => m.id === id))
    .filter(m => modPct(m) < 0.9)
    .slice(0, 2);
  const fresh2 = shuf(
    (curMods.length ? curMods : MODS).flatMap(m => m.ex.filter(e => !S.items[e.id] && e.k !== 'cw'))
  ).slice(0, 10 - weak.length - due.length - 1);
  const items = shuf([...weak, ...due, ...fresh2]);
  items.push(
    ...genItems(allGens(curMods[0] || MODS[0]).length ? allGens(curMods[0] || MODS[0]) : ['risque', 'ale'], 1)
  );
  play(items, { title: 'Page du jour', c: '#f4b400', back: home, showMod: true });
}
// Domaine PECB de chaque module
const MOD_DOM = {
  fond: 1,
  normes: 1,
  smsi: 1,
  aorg: 2,
  app: 2,
  atech: 2,
  projet: 3,
  contexte: 3,
  leader: 3,
  risques: 3,
  traitement: 3,
  objdoc: 3,
  support: 4,
  fonction: 4,
  incidents: 4,
  mesure: 5,
  audit: 5,
  amelio: 6,
  certif: 7
};
function examIntro() {
  app.innerHTML = `<div class="wrap player"><button class="back" id="bk">${ic('back')} Accueil</button><div class="card" style="--c:#1d2b4f"><div class="kind">${ic('exam')} Examen blanc</div><h2 style="font-size:36px;margin:8px 0">80 questions, 3 heures</h2><p>Comme l'examen PECB, à livre ouvert (garde ta norme et tes notes sous la main) : des QCM à 3 choix répartis sur les 7 domaines (15, 12, 18, 14, 10, 6 et 5 questions), dont deux études de cas de 5 questions. Réussite à 70 %. Correction après chaque réponse, puis ton détail par domaine.</p><p style="font-weight:700">Pas le temps aujourd'hui ? Lance la version courte : 20 questions en 45 minutes, même répartition.</p>${
    S.exams.length
      ? `<p style="font-weight:800">Tes derniers examens : ${S.exams
          .slice(-5)
          .map(e => `${e.pct != null ? e.pct + ' %' : String(e.s).replace('.', ',') + '/20'}`)
          .join(' · ')}</p>`
      : ''
  }<div class="acts"><button class="btn" id="go2">Version courte</button><button class="btn y" id="go">${ic('clock')} Examen complet</button></div></div></div>`;
  $('#bk').onclick = () => go(home);
  $('#go').onclick = () => go(() => exam(1));
  $('#go2').onclick = () => go(() => exam(0.25));
}
function exam(f = 1) {
  const quota = { 1: 15, 2: 12, 3: 18, 4: 14, 5: 10, 6: 6, 7: 5 };
  Object.keys(quota).forEach(d => (quota[d] = Math.max(1, Math.round(quota[d] * f))));
  const items = [];
  // études de cas (5 questions chacune) : 2 en version complète, 1 en version courte
  shuf(EXSC_ITEMS)
    .slice(0, f === 1 ? 2 : 1)
    .forEach(sc =>
      sc.forEach(x => {
        items.push(x);
        quota[x.dom] = Math.max(0, quota[x.dom] - 1);
      })
    );
  const three = e => (e.fixed ? e : { ...e, a: [e.a[0], ...shuf(e.a.slice(1)).slice(0, 2)] });
  for (const d of Object.keys(quota)) {
    const pool = shuf(
      MODS.filter(m => MOD_DOM[m.id] === +d).flatMap(m => m.ex.filter(e => e.k === 'qcm' && e.a.length >= 3))
    );
    pool.slice(0, quota[d]).forEach(e => items.push(three(e)));
  }
  const all = shuf(items);
  const domOf = e => (e.dom ? e.dom : MOD_DOM[e.m.id]);
  play(all, {
    title: 'Examen blanc',
    c: '#1d2b4f',
    timer: Math.round(180 * 60 * (all.length / 80)),
    showMod: true,
    onEnd: res => {
      const ok = res.filter(Boolean).length,
        pct = Math.round((ok / all.length) * 100),
        note = Math.round((ok / all.length) * 20 * 10) / 10;
      S.exams.push({ d: today(), s: note, pct, n: all.length });
      save();
      const byD = {};
      all.forEach((e, k) => {
        const d = domOf(e);
        (byD[d] || (byD[d] = [0, 0]))[1]++;
        if (res[k]) byD[d][0]++;
      });
      app.innerHTML = `<div class="wrap player" style="--c:#1d2b4f"><div class="card res"><h2>${pct >= 70 ? 'Réussi !' : 'Pas encore : il faut 70 %'}</h2><div class="big">${pct} %</div><p style="font-weight:700">${ok} bonnes réponses sur ${all.length} · ${String(note).replace('.', ',')}/20</p></div>
  <h3 class="sec">Détail par domaine</h3><div class="note"><div class="scroll"><table><thead><tr><th>Domaine</th><th>Réussite</th></tr></thead><tbody>${Object.entries(
    byD
  )
    .sort((a, b) => a[0] - b[0])
    .map(
      ([d, [a, b]]) =>
        `<tr><td>${esc(DOMS[d - 1][0] + ' · ' + DOMS[d - 1][1])}</td><td style="color:${a / b < 0.7 ? 'var(--ko)' : 'var(--ok)'};font-weight:800">${a}/${b}</td></tr>`
    )
    .join('')}</tbody></table></div></div>
  <div class="acts"><button class="btn" id="re">Nouvel examen</button><button class="btn y" id="fin">Accueil</button></div></div>`;
      $('#re').onclick = () => go(examIntro);
      $('#fin').onclick = () => go(home);
    }
  });
}
function flashView(m, back = home) {
  const deck = (m ? [m] : MODS).flatMap(mm =>
    (mm.gloss || []).map(([a, b]) => ({ key: mm.id + '|' + a, a, b, m: mm }))
  );
  const now = Date.now();
  const due = deck.filter(c => S.cards[c.key] && S.cards[c.key].due <= now),
    nw = deck.filter(c => !S.cards[c.key]);
  let q2 = shuf([...shuf(due), ...shuf(nw).slice(0, Math.max(5, 15 - due.length))]).slice(0, 20);
  if (!q2.length) q2 = shuf(deck).slice(0, 10);
  let i = 0,
    okc = 0;
  const show = () => {
    if (i >= q2.length) {
      app.innerHTML = `<div class="wrap player"><div class="card res" style="--c:#2457c5"><h2>Paquet terminé !</h2><div class="big">${okc}/${q2.length}</div><p style="font-weight:700">cartes sues. Les autres reviendront plus tôt.</p><div class="acts" style="justify-content:center"><button class="btn" id="again">Un autre paquet</button><button class="btn y" id="fin">Terminer</button></div></div></div>`;
      $('#again').onclick = () => go(() => flashView(m, back));
      $('#fin').onclick = () => go(back);
      return;
    }
    const c = q2[i];
    app.innerHTML = `<div class="wrap player" style="--c:${c.m.col}"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><span class="bar"><i style="width:${Math.round((i / q2.length) * 100)}%"></i></span><b>${i + 1}/${q2.length}</b></div>
  <p class="tag">${esc(c.m.t)}</p><button class="flip" id="fl" style="width:100%;display:block;padding:0"><div class="in"><div class="f">${esc(c.a)}</div><div class="b">${esc(c.b)}</div></div></button><p style="text-align:center;color:var(--ink2);font-weight:700">Touche la carte pour la retourner</p><div class="acts" id="ac" style="justify-content:center;visibility:hidden"><button class="btn" id="no">À revoir</button><button class="btn y" id="yes">Je savais</button></div></div>`;
    $('#quit').onclick = () => go(back);
    $('#fl').onclick = () => {
      $('#fl').classList.toggle('on');
      $('#ac').style.visibility = 'visible';
    };
    const ans = ok => {
      const r = S.cards[c.key] || { b: 0, due: 0 };
      r.b = ok ? Math.min(5, r.b + 1) : 0;
      r.due = Date.now() + (ok ? [1, 2, 4, 8, 16, 30][r.b] : 0.01) * 864e5;
      S.cards[c.key] = r;
      if (ok) okc++;
      bump(ok, ok ? 3 : 1);
      i++;
      show();
    };
    $('#yes').onclick = () => ans(true);
    $('#no').onclick = () => ans(false);
  };
  show();
}
