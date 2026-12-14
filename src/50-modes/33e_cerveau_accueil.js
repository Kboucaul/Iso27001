/**
 * Audit éclair (suite)
 */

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

// ---------- « Quel est ton niveau de maturité ? » ----------
// Le score moyen des 5 épreuves (sur 100) donne un niveau de maturité, sur l'échelle 0 à 5 qu'on utilise
// pour l'analyse d'écarts (module « Lancer le projet SMSI »). Les noms gardés pour compatibilité : CALIBRES, calibreDe.
const CALIBRES = [
  {
    a: 0,
    min: 0,
    t: 'Niveau 0 · Inexistant',
    m: 'Rien n’est encore en place… mais tout commence par un premier audit. Refais le test demain !'
  },
  {
    a: 1,
    min: 30,
    t: 'Niveau 1 · Initial',
    m: 'Ça marche, mais au feeling. Un peu d’entraînement et tu passes au niveau géré.'
  },
  {
    a: 2,
    min: 50,
    t: 'Niveau 2 · Géré',
    m: 'Tes réflexes reviennent à chaque fois. Vise le niveau défini !'
  },
  { a: 3, min: 65, t: 'Niveau 3 · Défini', m: 'Solide et rapide : un SMSI bien documenté et appliqué.' },
  {
    a: 4,
    min: 78,
    t: 'Niveau 4 · Géré quantitativement',
    m: 'Mesuré et piloté : des réflexes de Lead Implementer.'
  },
  {
    a: 5,
    min: 90,
    t: 'Niveau 5 · Optimisé',
    m: 'Amélioration continue au sommet : l’auditeur n’a rien à redire !'
  }
];
const calibreDe = sc => CALIBRES.filter(c => sc >= c.min).pop();
// score d'un test enregistré (les anciens tests « âge du cerveau » sont convertis)
const calSc = x => (x.sc != null ? x.sc : clamp(Math.round(100 - (x.age - 20) / 0.6), 0, 100));
const calLast = () => {
  const h = ((S.brainS || {}).hist || []).slice(-1)[0];
  return h ? calibreDe(calSc(h)) : null;
};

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
    let weak = null;
    if (cfg.mode === 'brain') {
      const sc = Math.round(avg),
        cal = calibreDe(sc),
        nx = CALIBRES[CALIBRES.indexOf(cal) + 1],
        prev = B.hist.filter(x => x.d !== today()).slice(-1)[0],
        best = Math.max(0, ...B.hist.map(calSc));
      B.hist = B.hist
        .filter(x => x.d !== today())
        .concat([{ d: today(), sc, cal: cal.a }])
        .slice(-30);
      weak = res.reduce((a, r) => (r.sc < a.sc ? r : a));
      const dp = prev ? CALIBRES.indexOf(cal) - CALIBRES.indexOf(calibreDe(calSc(prev))) : 0;
      head = `<p class="mlab">Ton niveau de maturité</p><div class="age">${cal.a}<small> / 5</small></div><p class="calname">${cal.t}</p><p style="font-weight:800">${cal.m}</p>
  <div class="calsteps" role="img" aria-label="Niveaux de maturité de 0 à 5">${CALIBRES.map(c => `<span class="${c === cal ? 'on' : c.a < cal.a ? 'past' : ''}">${c.a}</span>`).join('')}</div>
  <p class="calnext"><b>${sc} points</b> sur 100${nx ? ` · niveau ${nx.a} à partir de ${nx.min} points` : ' · niveau maximum atteint'}${prev ? `<br>${dp > 0 ? `+${dp} niveau${dp > 1 ? 'x' : ''} depuis ton dernier test` : dp < 0 ? `${dp} niveau${dp < -1 ? 'x' : ''} depuis ton dernier test : ça arrive, on se remet en charge` : 'Même calibre qu’au dernier test'}${sc > best ? ' · nouveau record de points !' : ''}` : ''}</p>`;
    } else
      head = `<p class="mlab">Note globale</p><div class="age">${fr(note)}<small> / 20</small></div><p style="font-weight:800">${note >= 16 ? 'Excellent travail !' : note >= 12 ? 'Bien joué, c’est solide.' : note >= 8 ? 'Pas mal, continue comme ça.' : 'On recommence demain, ça va venir.'}</p>`;
    if (cfg.mode === 'day') {
      B.days[today()] = Math.max(B.days[today()] || 0, note);
    }
    save();
    bump(avg >= 50, Math.round(avg / 5));
    app.innerHTML = `<div class="wrap player" style="--c:#00897b"><div class="card res">${head}
  <div class="scores">${res.map(r => `<div><span><em class="sn">${ic(ACT[r.id].ic)} ${esc(ACT[r.id].n)}</em><small>${esc(r.det || '')}</small></span><b>${r.sc}</b><i style="width:${r.sc}%"></i></div>`).join('')}</div>
  ${
    weak && weak.sc < 100
      ? `<div class="note caltip"><b>Pour gagner un niveau</b><p>Ton épreuve la plus faible : <b>${esc(ACT[weak.id].n)}</b> (${weak.sc} points). Entraîne-toi dessus quelques fois, puis refais le test demain.</p><button class="btn ghost" id="train">${ic(ACT[weak.id].ic)} M'entraîner à ${esc(ACT[weak.id].n)}</button></div>`
      : ''
  }
  ${
    cfg.mode === 'brain' && B.hist.length > 1
      ? `<p class="mlab">Tes derniers tests</p><div class="hist">${B.hist
          .slice(-10)
          .map(x => {
            const v = calSc(x);
            return `<div title="${x.d} · ${v} points"><i style="height:${Math.max(4, v)}%"></i><small>niv. ${calibreDe(v).a}</small></div>`;
          })
          .join('')}</div>`
      : ''
  }
  <div class="acts" style="justify-content:center"><button class="btn" id="fin">Terminer</button><button class="btn y" id="re">${cfg.mode === 'day' ? 'Refaire l’audit éclair' : 'Recommencer'}</button></div></div></div>`;
    $('#fin').onclick = () => go(back);
    $('#re').onclick = () => go(() => runSeries(cfg, back));
    const tr = $('#train');
    if (tr && weak)
      tr.onclick = () =>
        go(() =>
          runSeries({ acts: [weak.id], mode: 'solo', title: ACT[weak.id].n }, () => runSeries(cfg, back))
        );
  };
  next();
}

// ---------- Audit éclair du jour ----------
function dayPlan(d = today()) {
  const seed = +d.replace(/-/g, '');
  return withSeed(seed, () => {
    const sp = shuf(BRAIN).slice(0, 2),
      ct = shuf(Object.keys(ACT).filter(x => !BRAIN.includes(x))).slice(0, 3);
    return shuf([...sp, ...ct]);
  });
}

// ---------- L'accueil de l'audit éclair ----------
function brainHome(back = home) {
  const B = S.brainS || (S.brainS = { hist: [], days: {}, best: {} });
  const plan = dayPlan(),
    last = B.hist[B.hist.length - 1],
    dn = B.days[today()];
  const cfg = S.serie || (S.serie = { acts: ['cw', 'pairs'], ids: null });
  const ids0 = cfg.ids && cfg.ids.length === 1 ? cfg.ids[0] : cfg.ids ? 'pro' : 'all';
  app.innerHTML = `<div class="wrap" style="--c:#00897b;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="mhead"><h2>${ic('audit')} Audit éclair</h2><p style="margin:6px 0 0;font-weight:700">Ton check-up quotidien de Lead Implementer : quelques minutes par jour pour garder les réflexes. Fais l'audit éclair du jour, mesure ton niveau de maturité ou compose ta propre série.</p>
 <div class="ascstats"><div><b>${last ? 'niv. ' + calibreDe(calSc(last)).a : '–'}</b><small>maturité au dernier test</small></div><div><b>${dn != null ? fr(dn) + '/20' : '–'}</b><small>audit du jour</small></div><div><b>${Object.keys(B.days).length}</b><small>jours entraînés</small></div></div></header>
 <div class="games" style="margin-top:16px">
  <button class="game big" id="g-test"><span class="gi">${ic('matrix')}</span><span><b>Quel est ton niveau de maturité ?</b><small>5 épreuves de réflexes (${BRAIN.map(x => ACT[x].n).join(', ')}) : du niveau 0 au niveau 5, progresse jour après jour</small></span></button>
  <button class="game big day" id="g-day"><span class="gi">${ic('sun')}</span><span><b>Ton audit éclair du jour${dn != null ? ' · fait ✓' : ''}</b><small>Au menu aujourd'hui : ${plan.map(x => ACT[x].n).join(' · ')}</small></span></button>
 </div>
 <h3 class="sec" style="font-size:24px">Ma série à la carte</h3>
 <div class="note"><p style="margin:0 0 8px;font-weight:700">Touche les activités dans l'ordre où tu veux les faire.</p>
  <div class="pickact">${Object.entries(ACT)
    .map(([id, a]) => {
      const p = cfg.acts.indexOf(id);
      return `<button data-a="${id}" class="${p >= 0 ? 'on' : ''}">${p >= 0 ? `<em>${p + 1}</em>` : ''}${ic(a.ic)}<span>${esc(a.n)}</span></button>`;
    })
    .join('')}</div>
  <label style="font-weight:800;display:block;margin-top:10px">Sujet <select id="subj"><option value="all">Tous les sujets mélangés</option>${MODS.map(m => `<option value="${m.id}">${esc(m.t)}</option>`).join('')}</select></label>
  <p style="font-size:13px;color:var(--ink2);font-weight:700;margin:6px 0 0">Le sujet s'applique aux mots croisés, memory, quiz, textes à trous, rafale… Les jeux de vitesse (calcul, couleurs, mesures, thèmes) restent généraux.</p>
  <div class="acts"><button class="btn ghost" id="clr">Vider</button><button class="btn y" id="g-free" ${cfg.acts.length ? '' : 'disabled'}>Lancer ma série (${cfg.acts.length})</button></div></div>
 <h3 class="sec" style="font-size:24px">S'entraîner à un mini-jeu</h3>
 <div class="games">${Object.entries(ACT)
   .map(
     ([id, a]) =>
       `<button class="game" data-solo="${id}"><span class="gi">${ic(a.ic)}</span><span><b>${esc(a.n)}</b><small>${esc(a.d)}${B.best[id] != null ? ` · record ${B.best[id]}` : ''}</small></span></button>`
   )
   .join('')}</div>
 <h3 class="sec" style="font-size:24px">Pause</h3>
 <div class="games"><button class="game" id="g-zen"><span class="gi">${ic('coffee')}</span><span><b>Espace détente</b><small>${ANEC.length} anecdotes sur la sécurité</small></span></button><button class="game" id="g-yt"><span class="gi">${ic('play')}</span><span><b>Espace lecteur</b><small>webinaires et vidéos</small></span></button></div></div>`;
  $('#subj').value = ids0;
  const me = () => brainHome(back);
  $('#bk').onclick = () => go(back);
  $('#g-test').onclick = () =>
    go(() => runSeries({ acts: BRAIN, mode: 'brain', title: 'Test de maturité' }, me));
  $('#g-day').onclick = () =>
    go(() => runSeries({ acts: plan, mode: 'day', title: 'Audit éclair du jour' }, me));
  $$('[data-a]').forEach(
    b =>
      (b.onclick = () => {
        const id = b.dataset.a,
          p = cfg.acts.indexOf(id);
        p >= 0 ? cfg.acts.splice(p, 1) : cfg.acts.push(id);
        save();
        const y = scrollY;
        me();
        scrollTo(0, y);
      })
  );
  $('#subj').onchange = e => {
    const v = e.target.value;
    cfg.ids = v === 'all' ? null : [v];
    save();
  };
  $('#clr').onclick = () => {
    cfg.acts = [];
    save();
    const y = scrollY;
    me();
    scrollTo(0, y);
  };
  $('#g-free').onclick = () =>
    go(() => runSeries({ acts: cfg.acts.slice(), ids: cfg.ids, mode: 'free', title: 'Ma série' }, me));
  $$('[data-solo]').forEach(
    b =>
      (b.onclick = () =>
        go(() => runSeries({ acts: [b.dataset.solo], mode: 'solo', title: ACT[b.dataset.solo].n }, me)))
  );
  $('#g-zen').onclick = () => go(() => zen(me));
  $('#g-yt').onclick = () => go(() => lecteur(me));
}
