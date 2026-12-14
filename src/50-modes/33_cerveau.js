/**
 * Audit éclair : le check-up quotidien du Lead Implementer
 *
 * 12 mini-jeux rapides, test « Quel est ton niveau de maturité ? », audit éclair du jour et séries à la carte.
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
    h.innerHTML = `<div class="kind">${ic('calc')} Calcul éclair · ${i + 1} / ${N}</div><div class="flashq">${esc(
      q
    )
      .replace(/ (?=(k€|M€|h|%|j)(\s|\.|,|$))/g, '&nbsp;')
      .replace(
        / = /g,
        '&nbsp;=&nbsp;'
      )}</div><div class="kpv"><span id="v">${esc(v) || '&nbsp;'}</span> <small>${u}</small></div>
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
