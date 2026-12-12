/**
 * Cerveau de Lead Implementer
 *
 * 12 mini-jeux rapides, test d'âge du cerveau, programme du jour et séries à la carte (inspiré du Dr Kawashima).
 */

IC.brain =
  '<path d="M9 3a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 1 5 3 3 0 0 0 4 4V3z"/><path d="M15 3a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-1 5 3 3 0 0 1-4 4V3z"/>';
IC.coffee =
  '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9z"/><path d="M17 11h2a2 2 0 0 1 0 4h-2"/><path d="M8 3c0 2 2 2 2 4M12 3c0 2 2 2 2 4"/>';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const spd = (t, fast, slow) => clamp((slow - t) / (slow - fast), 0, 1);
const modsOf = ids => (ids ? MODS.filter(m => ids.includes(m.id)) : MODS);
function exPool(kinds, ids) {
  let p = modsOf(ids).flatMap(m => m.ex.filter(e => kinds.includes(e.k)));
  if (p.length < 3) p = MODS.flatMap(m => m.ex.filter(e => kinds.includes(e.k)));
  return p;
}

// cadre commun d'une activité
function actFrame(ctx, title, right = '') {
  app.innerHTML = `<div class="wrap player" style="--c:#00897b"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><div class="alt"><b>${esc(title)}</b><small>${ctx.n > 1 ? `activité ${ctx.k + 1} / ${ctx.n}` : 'entraînement'}</small></div><div class="alt" style="text-align:right;flex:none" id="rt">${right}</div></div>
 <div class="card" id="act"></div></div>`;
  $('#quit').onclick = () => {
    ctx.stop = true;
    clearInterval(ctx.tm);
    go(ctx.back);
  };
  return $('#act');
}
// enchaîne des exercices classiques (R.*) et renvoie le % de réussite
function runItems(ctx, title, items, end) {
  let i = 0,
    ok = 0;
  const step = () => {
    if (ctx.stop) return;
    if (i >= items.length)
      return end(Math.round((ok / items.length) * 100), `${ok} / ${items.length} justes`);
    const it = items[i],
      h = actFrame(ctx, title, `<b>${i + 1}/${items.length}</b><small>exercice</small>`);
    h.innerHTML = `<div class="kind">${ic(KINDS[it.k][1])} ${KINDS[it.k][0]}</div><div id="ex"></div><div id="fb"></div>`;
    let done = false;
    R[it.k](it, $('#ex'), (good, extra) => {
      if (done) return;
      done = true;
      if (good) ok++;
      bump(good, good ? 5 : 1);
      $('#fb').innerHTML =
        `<div class="fb ${good ? 'ok' : 'ko'}">${good ? pick(BRAVO) : pick(OUPS)}${explainHTML(it, good, extra)}</div><div class="acts"><button class="btn y" id="nx">Suivant →</button></div>`;
      $('#nx').onclick = () => {
        i++;
        step();
      };
      $('#fb').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  };
  step();
}

// ---------- Calcul éclair ----------
function calcQ() {
  const k = ri(0, 7);
  if (k === 0) {
    const v = ri(1, 4),
      g = ri(1, 4);
    return [`Risque : V = ${v}, G = ${g}. Niveau ?`, v * g, ''];
  }
  if (k === 1) {
    const s = pick([10, 20, 40, 50, 100]),
      a = pick([2, 4, 5, 10]);
    return [`SLE ${s} k€, un incident tous les ${a} ans. ALE ?`, s / a, 'k€'];
  }
  if (k === 2) {
    const h = pick([24, 72]);
    return [`Délai ${h === 24 ? 'd’alerte NIS2' : 'de notification RGPD'} en heures ?`, h, 'h'];
  }
  if (k === 3) {
    const n = pick([20, 25, 40, 50]),
      c = pick([2, 4, 5, 10]);
    return [`${c} clics sur ${n} courriels. Taux ?`, (c / n) * 100, '%'];
  }
  if (k === 4) {
    const f = pick([1, 2, 4, 6, 12]),
      h = ri(1, 23);
    return [`Sauvegarde toutes les ${f} h dès 0 h, sinistre à ${h} h. Perte ?`, h % f, 'h'];
  }
  if (k === 5) {
    const t = pick([93, 37, 34, 14, 8]),
      th = {
        93: 'Annexe A au total',
        37: 'mesures organisationnelles',
        34: 'mesures technologiques',
        14: 'mesures physiques',
        8: 'mesures liées aux personnes'
      }[t];
    return [`Nombre de ${th} ?`, t, ''];
  }
  if (k === 6) {
    const v = ri(2, 4),
      g = ri(2, 4),
      dv = ri(1, v - 1);
    return [`V ${v}→${v - dv}, G = ${g}. Résiduel ?`, (v - dv) * g, ''];
  }
  const y = pick([2026, 2027, 2028]);
  return [`Certificat délivré en ${y}. Expire en ?`, y + 3, ''];
}
function actCalc(ctx, end) {
  const N = 12,
    Q = Array.from({ length: N }, calcQ);
  let i = 0,
    ok = 0,
    tt = 0,
    t0 = Date.now(),
    v = '',
    busy = false;
  const h = actFrame(ctx, 'Calcul éclair');
  const draw = () => {
    busy = false;
    const [q, , u] = Q[i];
    h.innerHTML = `<div class="kind">${ic('calc')} Calcul éclair · ${i + 1} / ${N}</div><div class="flashq">${esc(q).replace(/ (?=(k€|h|%|j)(\s|\.|,|$))/g, '&nbsp;')}</div><div class="kpv"><span id="v">${esc(v) || '&nbsp;'}</span> <small>${u}</small></div>
  <div class="kp">${['7', '8', '9', '4', '5', '6', '1', '2', '3', ',', '0', '⌫'].map(x => `<button data-x="${x}">${x}</button>`).join('')}</div><div class="acts"><button class="btn ghost" id="pass">Passer</button><button class="btn y" id="go">OK</button></div>`;
    $$('.kp button', h).forEach(
      b =>
        (b.onclick = () => {
          if (busy) return;
          const x = b.dataset.x;
          v = x === '⌫' ? v.slice(0, -1) : (v + x).slice(0, 8);
          $('#v', h).innerHTML = esc(v) || '&nbsp;';
          if (+v.replace(',', '.') === Q[i][1]) next(true);
        })
    );
    $('#go', h).onclick = () => {
      if (!busy) next(+v.replace(',', '.') === Q[i][1]);
    };
    $('#pass', h).onclick = () => {
      if (!busy) next(false);
    };
  };
  const next = good => {
    if (busy || ctx.stop) return;
    busy = true;
    if (good) ok++;
    tt += (Date.now() - t0) / 1000;
    flash(h, good, good ? '' : `${Q[i][1].toLocaleString('fr-FR')} ${Q[i][2]}`);
    i++;
    v = '';
    t0 = Date.now();
    if (i >= N)
      return setTimeout(
        () =>
          end(
            Math.round((ok / N) * 70 + (spd(tt / N, 3, 10) * 30 * ok) / N),
            `${ok} / ${N} justes · ${fr(tt / N, 1)} s par calcul`
          ),
        400
      );
    setTimeout(draw, good ? 150 : 700);
  };
  draw();
}
function flash(h, good, txt) {
  const d = document.createElement('div');
  d.className = 'flashfb ' + (good ? 'ok' : 'ko');
  d.innerHTML = good ? '✓' : '✗ ' + esc(txt);
  h.appendChild(d);
}

// ---------- Code couleurs (façon Stroop) ----------
const FILC = [
  ['vert', '#2e7d32', 'Faible'],
  ['jaune', '#fdd835', 'Moyen'],
  ['orange', '#ef6c00', 'Élevé'],
  ['rouge', '#c62828', 'Critique']
];
function actColor(ctx, end) {
  const N = 16;
  let i = 0,
    ok = 0,
    tt = 0,
    t0;
  const h = actFrame(ctx, 'Couleurs de risque');
  const intro = () => {
    h.innerHTML = `<div class="kind">${ic('matrix')} Couleurs de risque</div><p class="qt">Une case de la matrice des risques apparaît avec un niveau écrit dessus. <b>Ignore le mot</b> : touche le niveau qui correspond à sa <b>vraie couleur</b> (vert faible, jaune moyen, orange élevé, rouge critique). Va le plus vite possible !</p><div class="acts"><button class="btn y" id="go">Je suis prêt</button></div>`;
    $('#go', h).onclick = () => {
      t0 = Date.now();
      draw();
    };
  };
  const draw = () => {
    const f = pick(FILC),
      w = pick(FILC.filter(x => x !== f));
    h.innerHTML = `<div class="kind">${ic('matrix')} Couleurs de risque · ${i + 1} / ${N}</div><div class="cwire" style="background:${f[1]}"><span>${w[2].toUpperCase()}</span></div>
  <div class="opts c2">${FILC.map(x => `<button class="opt" data-r="${x[2]}">${x[2]}</button>`).join('')}</div>`;
    let busy = false;
    $$('[data-r]', h).forEach(
      b =>
        (b.onclick = () => {
          if (busy || ctx.stop) return;
          busy = true;
          $$('[data-r]', h).forEach(x => (x.disabled = true));
          const good = b.dataset.r === f[2];
          if (good) ok++;
          tt += (Date.now() - t0) / 1000;
          flash(h, good, `${f[0]} = ${f[2]}`);
          i++;
          if (i >= N)
            return setTimeout(
              () =>
                end(
                  Math.round((ok / N) * 60 + (spd(tt / N, 1.2, 4) * 40 * ok) / N),
                  `${ok} / ${N} justes · ${fr(tt / N, 1)} s par case`
                ),
              400
            );
          setTimeout(
            () => {
              t0 = Date.now();
              draw();
            },
            good ? 120 : 900
          );
        })
    );
  };
  intro();
}

// ---------- Mesure flash (Annexe A) ----------
function actSym(ctx, end) {
  const N = 10,
    L = shuf(SYM).slice(0, N);
  let i = 0,
    ok = 0,
    tt = 0,
    t0 = Date.now();
  const h = actFrame(ctx, 'Mesure flash');
  const draw = () => {
    const s = L[i],
      op = shuf([s, ...shuf(SYM.filter(x => x !== s && x.c === s.c)).slice(0, 3)]);
    h.innerHTML = `<div class="kind">${ic('shield')} Mesure flash · ${i + 1} / ${N}</div><div class="symbig">${symSvg(s)}</div><div class="opts">${op.map((o, k) => `<button class="opt" data-k="${k}">${esc(o.n)}</button>`).join('')}</div>`;
    let busy = false;
    $$('[data-k]', h).forEach(
      b =>
        (b.onclick = () => {
          if (busy || ctx.stop) return;
          busy = true;
          $$('[data-k]', h).forEach(x => (x.disabled = true));
          const good = op[+b.dataset.k] === s;
          if (good) ok++;
          tt += (Date.now() - t0) / 1000;
          flash(h, good, s.n);
          i++;
          if (i >= N)
            return setTimeout(
              () =>
                end(
                  Math.round((ok / N) * 70 + (spd(tt / N, 2.5, 8) * 30 * ok) / N),
                  `${ok} / ${N} justes · ${fr(tt / N, 1)} s par mesure`
                ),
              400
            );
          setTimeout(
            () => {
              t0 = Date.now();
              draw();
            },
            good ? 150 : 900
          );
        })
    );
  };
  draw();
}

// ---------- Mémoire de l'auditeur ----------
function actMemo(ctx, end) {
  const PRO = MODS,
    ok = x => x.w.length >= 4 && x.w.length <= 10 && !/\(\d mots\)$/.test(x.c);
  const pool = shuf(cwxPool(ctx.ids ? modsOf(ctx.ids) : PRO).filter(ok));
  const all = pool.length >= 16 ? pool : shuf(cwxPool(PRO).filter(ok));
  const seen = all.slice(0, 8),
    other = all.slice(8, 16),
    T = 25;
  const h = actFrame(ctx, 'Mémoire de l’auditeur');
  let left = T;
  h.innerHTML = `<div class="kind">${ic('book')} Mémoire de l’auditeur</div><p class="qt">Retiens ces 8 mots. Tu devras les retrouver parmi 16.</p><div class="memw">${seen.map(x => `<span>${x.w}</span>`).join('')}</div><div class="altbar"><i id="tb" style="width:100%"></i></div><div class="acts"><button class="btn y" id="go">J'ai tout retenu</button></div>`;
  const test = () => {
    if (ctx.memoTest) return;
    ctx.memoTest = true;
    clearInterval(ctx.tm);
    const grid = shuf([...seen, ...other]),
      sel = new Set();
    h.innerHTML = `<div class="kind">${ic('book')} Mémoire de l’auditeur</div><p class="qt">Touche les 8 mots que tu as vus.</p><div class="memw pick">${grid.map((x, k) => `<button data-k="${k}">${x.w}</button>`).join('')}</div><p id="cnt" style="font-weight:800">0 / 8</p><div class="acts"><button class="btn y" id="ok">Valider</button></div>`;
    $$('[data-k]', h).forEach(
      b =>
        (b.onclick = () => {
          const k = +b.dataset.k;
          sel.has(k) ? sel.delete(k) : sel.add(k);
          b.classList.toggle('on');
          $('#cnt', h).textContent = sel.size + ' / 8';
        })
    );
    $('#ok', h).onclick = () => {
      if (ctx.memoDone) return;
      ctx.memoDone = true;
      let g = 0,
        w = 0;
      sel.forEach(k => (seen.includes(grid[k]) ? g++ : w++));
      $$('[data-k]', h).forEach(b => {
        const x = grid[+b.dataset.k];
        b.disabled = true;
        if (seen.includes(x)) b.classList.add(sel.has(+b.dataset.k) ? 'good' : 'miss');
        else if (sel.has(+b.dataset.k)) b.classList.add('bad');
      });
      setTimeout(
        () =>
          end(
            Math.round(clamp((g - w) / 8, 0, 1) * 100),
            `${g} mots retrouvés${w ? `, ${w} erreur${w > 1 ? 's' : ''}` : ''}`
          ),
        1600
      );
    };
  };
  ctx.tm = setInterval(() => {
    left -= 0.25;
    const tb = $('#tb');
    if (tb) tb.style.width = (left / T) * 100 + '%';
    if (left <= 0) test();
  }, 250);
  $('#go', h).onclick = test;
}

// ---------- Vrai / faux en rafale ----------
function actRafale(ctx, end) {
  let pool = ascData()
    .slice(0, 4500)
    .filter(x => x.k === 'vf' && x.t.length < 160 && (!ctx.ids || ctx.ids.includes(x.m.id)));
  if (pool.length < 30)
    pool = ascData()
      .slice(0, 4500)
      .filter(x => x.k === 'vf' && x.t.length < 160);
  const T = 45;
  let g = 0,
    b = 0,
    t0 = Date.now(),
    over = false;
  const h = actFrame(ctx, 'Vrai ou faux en rafale', `<b id="tm">${T}</b><small>secondes</small>`);
  const draw = () => {
    if (over) return;
    const it = pick(pool);
    h.innerHTML = `<div class="kind">${ic('vf')} Rafale · ${g} juste${g > 1 ? 's' : ''}</div><div class="qt" style="min-height:96px">${esc(it.t)}</div><div class="vfrow"><button class="opt" data-v="1">Vrai</button><button class="opt" data-v="0">Faux</button></div>`;
    let busy = false;
    $$('[data-v]', h).forEach(
      x =>
        (x.onclick = () => {
          if (over || busy) return;
          busy = true;
          $$('[data-v]', h).forEach(y => (y.disabled = true));
          const good = (x.dataset.v === '1') === it.v;
          good ? g++ : b++;
          flash(h, good, it.v ? 'c’était VRAI' : 'c’était FAUX');
          setTimeout(draw, good ? 150 : 1100);
        })
    );
  };
  ctx.tm = setInterval(() => {
    const l = Math.max(0, T - (Date.now() - t0) / 1000),
      e = $('#tm');
    if (e) e.textContent = Math.ceil(l);
    if (l <= 0 && !over) {
      over = true;
      clearInterval(ctx.tm);
      end(
        Math.round(clamp((g - b) / 15, 0, 1) * 100),
        `${g} justes, ${b} erreur${b > 1 ? 's' : ''} en ${T} s`
      );
    }
  }, 250);
  draw();
}

// ---------- Activités basées sur les jeux existants ----------
function actCw(ctx, end) {
  const it = cwxGrid(0, ctx.ids),
    h = actFrame(ctx, 'Mots croisés');
  h.innerHTML = `<div class="kind">${ic('cw')} Mots croisés</div><div id="ex"></div>`;
  R.cw(it, $('#ex'), (good, msg) => {
    const sc = good ? 100 : /révélée/.test(msg || '') ? 0 : 50;
    setTimeout(
      () => end(sc, good ? 'grille réussie' : sc ? 'réussie avec beaucoup d’aide' : 'grille révélée'),
      900
    );
  });
}
function actPairs(ctx, end) {
  const ms = modsOf(ctx.ids);
  let P = shuf(ms.flatMap(m => (m.gloss || []).filter(([t, d]) => t.length <= 22 && d.length <= 48))).slice(
    0,
    6
  );
  if (P.length < 6)
    P = P.concat(shuf(ms.flatMap(m => m.ex.filter(e => e.k === 'rel').flatMap(r => r.p)))).slice(0, 6);
  if (P.length < 6)
    P = shuf(MODS.flatMap(m => (m.gloss || []).filter(([t, d]) => t.length <= 22 && d.length <= 48))).slice(
      0,
      6
    );
  const h = actFrame(ctx, 'Memory : mot et définition');
  h.innerHTML = `<div class="kind">${ic('mem')} Memory · retrouve chaque mot et sa définition</div><div id="ex"></div>`;
  R.mem({ k: 'mem', p: P.map(x => [x[0], x[1]]) }, $('#ex'), (good, msg) => {
    const mv = +((msg || '').match(/(\d+) coups/) || [0, 30])[1];
    setTimeout(
      () => end(Math.round(clamp(100 - (mv - P.length) * 7, 0, 100)), `${mv} coups pour ${P.length} paires`),
      700
    );
  });
}
function actQuiz(ctx, end) {
  let pool = ascData()
    .slice(1500, 8000)
    .filter(x => x.k === 'qcm' && (!ctx.ids || ctx.ids.includes(x.m.id)));
  if (pool.length < 10)
    pool = ascData()
      .slice(1500, 8000)
      .filter(x => x.k === 'qcm');
  runItems(ctx, 'Quiz express', shuf(pool).slice(0, 6), end);
}
const actKind = (k, n, title) => (ctx, end) =>
  runItems(ctx, title, shuf(exPool([k], ctx.ids)).slice(0, n), end);

const ACT = {
  calc: {
    n: 'Calcul éclair',
    ic: 'calc',
    d: '12 calculs de tête à taper au clavier',
    speed: true,
    run: actCalc
  },
  color: {
    n: 'Couleurs de risque',
    ic: 'matrix',
    d: 'le niveau de risque d’après la couleur, sans te faire piéger par le mot',
    speed: true,
    run: actColor
  },
  sym: {
    n: 'Mesure flash',
    ic: 'shield',
    d: '10 numéros de l’Annexe A à reconnaître vite',
    speed: true,
    run: actSym
  },
  memo: {
    n: 'Mémoire de l’auditeur',
    ic: 'book',
    d: 'retiens 8 mots, retrouve-les parmi 16',
    speed: true,
    run: actMemo
  },
  rafale: {
    n: 'Vrai ou faux en rafale',
    ic: 'vf',
    d: 'un maximum de bonnes réponses en 45 secondes',
    speed: true,
    run: actRafale
  },
  cw: { n: 'Mots croisés', ic: 'cw', d: 'une grille Apprenti', run: actCw },
  pairs: { n: 'Memory mot ↔ définition', ic: 'mem', d: '6 paires à retrouver', run: actPairs },
  quiz: { n: 'Quiz express', ic: 'qcm', d: '6 questions de QCM', run: actQuiz },
  trou: {
    n: 'Texte à trous',
    ic: 'trou',
    d: '2 textes à compléter',
    run: actKind('trou', 2, 'Texte à trous')
  },
  err: { n: 'Trouve l’erreur', ic: 'err', d: '2 phrases piégées', run: actKind('err', 2, 'Trouve l’erreur') },
  ord: {
    n: 'Remets dans l’ordre',
    ic: 'ord',
    d: '2 procédures à ordonner',
    run: actKind('ord', 2, 'Remets dans l’ordre')
  },
  theme: {
    n: 'Le bon thème',
    ic: 'org',
    d: '12 mesures à ranger : organisationnelle, personnes, physique ou technologique',
    speed: true,
    run: actTheme
  }
};
const BRAIN = ['calc', 'color', 'sym', 'memo', 'rafale'];

// ---------- Enchaînement d'une série ----------
function runSeries(cfg, back) {
  const res = [],
    n = cfg.acts.length;
  let k = 0;
  const ctx0 = { n, back, ids: cfg.ids || null };
  const next = () => {
    if (k >= n) return final();
    const a = ACT[cfg.acts[k]];
    if (n === 1) return start();
    app.innerHTML = `<div class="wrap player" style="--c:#00897b"><div class="card res"><p class="mlab">${cfg.title} · activité ${k + 1} / ${n}</p><div class="bigic">${ic(a.ic)}</div><h2>${esc(a.n)}</h2><p style="font-weight:700">${esc(a.d)}</p>
  <div class="dots">${cfg.acts.map((x, j) => `<i class="${j < k ? 'done' : j === k ? 'cur' : ''}"></i>`).join('')}</div>
  <div class="acts" style="justify-content:center"><button class="btn ghost" id="q">Arrêter</button><button class="btn y" id="go">C'est parti !</button></div></div></div>`;
    $('#q').onclick = () => go(back);
    $('#go').onclick = start;
  };
  const start = () => {
    const ctx = { ...ctx0, k };
    let ended = false;
    ACT[cfg.acts[k]].run(ctx, (sc, det) => {
      clearInterval(ctx.tm);
      if (ctx.stop || ended) return;
      ended = true;
      res.push({ id: cfg.acts[k], sc: clamp(sc, 0, 100), det });
      k++;
      next();
    });
  };
  const final = () => {
    const avg = res.reduce((a, r) => a + r.sc, 0) / res.length,
      note = Math.round((avg / 5) * 2) / 2;
    let head = '';
    const B = S.brainS || (S.brainS = { hist: [], days: {}, best: {} });
    res.forEach(r => (B.best[r.id] = Math.max(B.best[r.id] || 0, r.sc)));
    if (cfg.mode === 'brain') {
      const age = clamp(Math.round(20 + (100 - avg) * 0.6), 20, 80);
      B.hist = B.hist
        .filter(x => x.d !== today())
        .concat([{ d: today(), age }])
        .slice(-30);
      head = `<p class="mlab">Âge de ton cerveau de Lead Implementer</p><div class="age">${age}<small> ans</small></div><p style="font-weight:800">${age <= 22 ? 'Cerveau de Lead Implementer chevronné ! Rien ne t’échappe.' : age <= 30 ? 'Très vif : les réflexes de l’auditeur sont là.' : age <= 42 ? 'Bon niveau. Encore un peu d’entraînement et tu rajeunis.' : age <= 60 ? 'Ça tourne, mais avec des non-conformités mineures. Entraîne-toi chaque jour !' : 'Ton cerveau demande une action corrective : refais le test demain.'}</p>`;
    } else
      head = `<p class="mlab">Note globale</p><div class="age">${fr(note)}<small> / 20</small></div><p style="font-weight:800">${note >= 16 ? 'Excellent travail !' : note >= 12 ? 'Bien joué, c’est solide.' : note >= 8 ? 'Pas mal, continue comme ça.' : 'On recommence demain, ça va venir.'}</p>`;
    if (cfg.mode === 'day') {
      B.days[today()] = Math.max(B.days[today()] || 0, note);
    }
    save();
    bump(avg >= 50, Math.round(avg / 5));
    app.innerHTML = `<div class="wrap player" style="--c:#00897b"><div class="card res">${head}
  <div class="scores">${res.map(r => `<div><span>${ic(ACT[r.id].ic)} ${esc(ACT[r.id].n)}<small>${esc(r.det || '')}</small></span><b>${r.sc}</b><i style="width:${r.sc}%"></i></div>`).join('')}</div>
  ${
    cfg.mode === 'brain' && B.hist.length > 1
      ? `<p class="mlab">Tes derniers tests</p><div class="hist">${B.hist
          .slice(-10)
          .map(
            x =>
              `<div title="${x.d}"><i style="height:${((80 - x.age) / 60) * 100}%"></i><small>${x.age}</small></div>`
          )
          .join('')}</div>`
      : ''
  }
  <div class="acts" style="justify-content:center"><button class="btn" id="fin">Terminer</button><button class="btn y" id="re">${cfg.mode === 'day' ? 'Refaire le programme' : 'Recommencer'}</button></div></div></div>`;
    $('#fin').onclick = () => go(back);
    $('#re').onclick = () => go(() => runSeries(cfg, back));
  };
  next();
}

// ---------- Programme du jour ----------
function dayPlan(d = today()) {
  const seed = +d.replace(/-/g, '');
  return withSeed(seed, () => {
    const sp = shuf(BRAIN).slice(0, 2),
      ct = shuf(Object.keys(ACT).filter(x => !BRAIN.includes(x))).slice(0, 3);
    return shuf([...sp, ...ct]);
  });
}

// ---------- L'accueil du cerveau ----------
