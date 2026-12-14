/**
 * L'Ascension (suite) : écrans de jeu
 */

function ascData() {
  if (!ASC) ASC = buildAsc();
  return ASC;
}
function ascState() {
  let A = S.asc;
  if (!A || A.v !== ASC_V) {
    A = S.asc = { v: ASC_V, best: 0, pal: 0, pos: 0, runs: 0, chrono: (A && A.chrono) || 0 };
    save();
  }
  return A;
}
function ascHome(back = home) {
  ascData();
  const A = ascState();
  const pals = [];
  for (let p = 0; p <= A.pal; p += ASC_PAL) pals.push(p);
  app.innerHTML = `<div class="wrap" style="--c:#e65100;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="mhead asc-h"><h2>L'Ascension</h2><p style="margin:6px 0 0;font-weight:700">Grimpe le pylône : ${ASC_N.toLocaleString('fr-FR')} questions classées de la plus simple à la plus dure, tous les thèmes mélangés. L'ordre ne change jamais : idéal pour bachoter.</p>
 <div class="ascstats"><div><b>${A.best.toLocaleString('fr-FR')}</b><small>record (étage)</small></div><div><b>${A.pal.toLocaleString('fr-FR')}</b><small>dernier palier</small></div><div><b>${A.chrono}</b><small>record chrono</small></div></div></header>
 <div class="games" style="margin-top:16px">
  <button class="game big" id="g1"><span class="gi">${ic('flame')}</span><span><b>Ascension · 3 boucliers</b><small>chaque erreur brise un bouclier ; à 0, la montée s'arrête. Un palier tous les ${ASC_PAL} étages.</small></span></button>
  <button class="game" id="g2"><span class="gi">${ic('book')}</span><span><b>Bachotage libre</b><small>sans boucliers, reprends là où tu t'étais arrêté (étage ${(A.pos + 1).toLocaleString('fr-FR')} · ${lvl(A.pos)})</small></span></button>
  <button class="game" id="g3"><span class="gi">${ic('bolt')}</span><span><b>Contre-la-montre · 60 s</b><small>un maximum de bonnes réponses en une minute (questions des 6 premiers niveaux, au hasard)</small></span></button>
 </div>
 <div class="note" style="margin-top:12px"><label style="font-weight:800">Partir du palier <select id="pal">${pals.map(p => `<option value="${p}">${p === 0 ? 'Sol (question 1)' : 'Étage ' + p.toLocaleString('fr-FR') + ' · ' + lvl(p)}</option>`).join('')}</select></label>
 <p style="margin:8px 0 0;font-size:14px;color:var(--ink2)">Chaque palier de ${ASC_PAL} étages atteint pendant une ascension est débloqué : tu pourras repartir de là.</p></div>
 <h3 class="sec" style="font-size:24px">Les 10 niveaux</h3><div class="note route">${ascRoute()}</div></div>`;
  $('#bk').onclick = () => go(back);
  $('#g1').onclick = () => go(() => ascRun(+$('#pal').value, true, () => ascHome(back)));
  $('#g2').onclick = () => go(() => ascRun(A.pos, false, () => ascHome(back)));
  $('#g3').onclick = () => go(() => ascChrono(() => ascHome(back)));
}
function ascRoute() {
  const L = ascData(),
    n = Math.ceil(ASC_N / 10),
    out = [];
  for (let k = 0; k < 10; k++) {
    const sl = L.slice(k * n, (k + 1) * n),
      c = {};
    sl.forEach(x => (c[x.m.t] = (c[x.m.t] || 0) + 1));
    const top = Object.entries(c)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(x => x[0]);
    const calc = Math.round((sl.filter(x => x.k === 'num').length / sl.length) * 100);
    out.push(
      `<li><b>${(k * n + 1).toLocaleString('fr-FR')} · ${LEVELS[k]}</b><br><small>surtout : ${esc(top.join(', '))} · ${calc} % de calculs</small></li>`
    );
  }
  return `<ul class="chk lv">${out.join('')}</ul>`;
}
function ascChrono(back) {
  const A = ascState(),
    pool = ascData()
      .slice(0, isPro() ? Math.ceil(ASC_N * 0.6) : FREE.asc)
      .filter(x => x.k === 'qcm' || x.k === 'vf');
  const T = 60,
    t0 = Date.now();
  let n = 0,
    ko = 0,
    timer = null,
    stop = false;
  const end = () => {
    stop = true;
    clearInterval(timer);
    const rec = n > A.chrono;
    if (rec) A.chrono = n;
    save();
    topbar();
    app.innerHTML = `<div class="wrap player" style="--c:#e65100"><div class="card res"><h2>${rec ? 'Nouveau record !' : 'Temps écoulé !'}</h2><div class="big">${n}</div><p style="font-weight:700">bonnes réponses en ${T} s · ${ko} erreur${ko > 1 ? 's' : ''} · record : ${A.chrono}</p>
  <div class="acts" style="justify-content:center"><button class="btn" id="re">Rejouer</button><button class="btn y" id="fin">Terminer</button></div></div></div>`;
    $('#fin').onclick = () => go(back);
    $('#re').onclick = () => go(() => ascChrono(back));
  };
  const step = () => {
    if (stop) return;
    const it = pick(pool);
    app.innerHTML = `<div class="wrap player" style="--c:#e65100"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><div class="alt"><b id="tm">${T}</b><small>secondes</small></div><div class="alt" style="text-align:right"><b>${n}</b><small>bonnes réponses</small></div></div>
  <div class="altbar"><i id="tb" style="width:100%"></i></div><div class="card"><div class="kind">${ic(KINDS[it.k][1])} ${KINDS[it.k][0]}</div><div id="ex"></div><div id="fb"></div></div></div>`;
    $('#quit').onclick = () => {
      stop = true;
      clearInterval(timer);
      go(back);
    };
    tick();
    let done = false;
    R[it.k](it, $('#ex'), (ok, extra) => {
      if (done || stop) return;
      done = true;
      bump(ok, ok ? 1 : 0);
      if (ok) {
        n++;
        setTimeout(step, 350);
        return;
      }
      ko++;
      $('#fb').innerHTML =
        `<div class="fb ko">${esc(extra || (it.k === 'vf' ? `C'était ${it.v ? 'VRAI' : 'FAUX'}.` : ''))}</div>`;
      setTimeout(step, 1600);
    });
  };
  const tick = () => {
    const left = Math.max(0, T - (Date.now() - t0) / 1000);
    const tm = $('#tm'),
      tb = $('#tb');
    if (tm) tm.textContent = Math.ceil(left);
    if (tb) tb.style.width = (left / T) * 100 + '%';
    if (left <= 0) end();
  };
  timer = setInterval(tick, 250);
  step();
}
function ascRun(start, lives, back) {
  const L = ascData(),
    A = ascState();
  let i = start,
    fuses = lives ? 3 : 0,
    okRun = 0,
    koRun = 0;
  const over = () => {
    const reached = i;
    if (lives) {
      A.runs++;
      A.best = Math.max(A.best, reached);
      A.pal = Math.max(A.pal, Math.floor(reached / ASC_PAL) * ASC_PAL);
    }
    save();
    topbar();
    app.innerHTML = `<div class="wrap player" style="--c:#e65100"><div class="card res"><h2>${lives ? 'Plus de boucliers !' : 'Pause'}</h2><div class="big">Étage ${reached.toLocaleString('fr-FR')}</div><p style="font-weight:700">${okRun} bonnes réponses · ${koRun} erreurs${lives ? ` · record : ${A.best.toLocaleString('fr-FR')}` : ''}</p>${lives ? `<p style="font-weight:700">Palier débloqué : ${A.pal.toLocaleString('fr-FR')}</p>` : ''}
  <div class="acts" style="justify-content:center">${lives ? `<button class="btn" id="pal">Repartir du palier ${A.pal.toLocaleString('fr-FR')}</button>` : ''}<button class="btn y" id="fin">Terminer</button></div></div></div>`;
    $('#fin').onclick = () => go(back);
    const p = $('#pal');
    if (p) p.onclick = () => go(() => ascRun(A.pal, true, back));
  };
  const step = () => {
    // version découverte : la montée s'arrête après les premières questions
    if (!isPro() && i >= FREE.asc) return go(() => proScreen(back, "la suite de l'Ascension"));
    if (i >= L.length) {
      A.best = L.length;
      save();
      app.innerHTML = `<div class="wrap player"><div class="card res"><h2>Sommet atteint !</h2><div class="big">${L.length.toLocaleString('fr-FR')}</div><p>Tu as gravi tout le pylône. Respect.</p><div class="acts" style="justify-content:center"><button class="btn y" id="fin">Terminer</button></div></div></div>`;
      $('#fin').onclick = () => go(back);
      return;
    }
    const it = L[i],
      [kn, ki] = KINDS[it.k] || ['Question', 'bolt'];
    const pc = (i / L.length) * 100;
    app.innerHTML = `<div class="wrap player" style="--c:${(it.m && it.m.col) || '#e65100'}">
  <div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><div class="alt"><b>Étage ${(i + 1).toLocaleString('fr-FR')}</b><small>/ ${L.length.toLocaleString('fr-FR')} · ${lvl(i)}${lives ? ` · record ${A.best.toLocaleString('fr-FR')}` : ' · bachotage'}</small></div>${lives ? `<div class="fuses" style="margin:0">${[0, 1, 2].map(k => `<svg viewBox="0 0 24 24" fill="none" stroke="${k < fuses ? 'var(--ink)' : 'var(--ko)'}" stroke-width="2" style="opacity:${k < fuses ? 1 : 0.35}">${IC.fuse}${k < fuses ? '' : '<path d="M10 9l4 6"/>'}</svg>`).join('')}</div>` : ''}</div>
  <div class="altbar"><i style="width:${Math.max(0.5, pc)}%"></i>${[1, 2, 3, 4, 5, 6, 7, 8, 9]
    .map(k => k * ASC_PAL)
    .map(v => `<span style="left:${(v / L.length) * 100}%"></span>`)
    .join('')}</div>
  <div class="card"><div class="kind">${ic(ki)} ${kn}${it.m ? ` <span class="tag" style="font-family:Nunito">${esc(it.m.t)}</span>` : ''}</div><div id="ex"></div><div id="fb"></div></div></div>`;
    $('#quit').onclick = () => {
      if (!lives) {
        A.pos = i;
        save();
      }
      over();
    };
    let done = false;
    withSeed(777 + i, () =>
      R[it.k](it, $('#ex'), (ok, extra) => {
        if (done) return;
        done = true;
        bump(ok, ok ? 2 : 0);
        if (ok) {
          okRun++;
          i++;
          if (!lives) A.pos = i;
          if (i % ASC_PAL === 0) {
            if (lives) {
              A.pal = Math.max(A.pal, i);
              A.best = Math.max(A.best, i);
            }
            save();
            toast(
              i % (ASC_N / 10) === 0
                ? `Niveau « ${lvl(i)} » atteint !`
                : `Palier ${i.toLocaleString('fr-FR')} atteint !`
            );
          }
          $('#fb').innerHTML =
            `<div class="fb ok">${pick(BRAVO)}${explainHTML(it, true, extra)}</div><div class="acts"><button class="btn y" id="nx2">Continuer →</button></div>`;
          $('#nx2').onclick = step;
          return;
        }
        koRun++;
        if (lives) fuses--;
        const x = explainHTML(it, false, extra);
        $('#fb').innerHTML =
          `<div class="fb ko">${lives ? (fuses ? `Un bouclier brisé ! Il en reste ${fuses}.` : 'Dernier bouclier brisé…') : 'Raté, retiens bien la bonne réponse :'}${x}</div><div class="acts"><button class="btn y" id="nx">${lives && !fuses ? 'Voir mon score' : 'Continuer'} →</button></div>`;
        $('#nx').onclick = () => {
          if (lives && !fuses) return over();
          i++;
          if (!lives) {
            A.pos = i;
            save();
          }
          step();
        };
        $('#fb').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      })
    );
  };
  step();
}
