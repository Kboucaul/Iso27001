/**
 * Diagnostic express : interlocuteurs, déroulé d'un appel et notation
 *
 * Même moteur que l'app Électricien : le scénario s'affiche d'emblée, chaque question est un indice qui coûte
 * des points, les pistes sont visibles et on donne son diagnostic quand on veut. Cas : 48_diag.js et 48ab.
 */

const DPERS = [
  ['Mme Lefèvre', 'directrice générale'],
  ['M. Garcia', 'DSI'],
  ['Mme Nguyen', 'DAF'],
  ['M. Rousseau', 'RSSI'],
  ['Mme Bertin', 'DRH'],
  ['M. Chevalier', 'DPO'],
  ['Mme Colin', 'responsable qualité'],
  ['M. Perret', 'directeur commercial'],
  ['Mme Haddad', 'responsable des achats'],
  ['M. Lambert', 'directeur des opérations']
];
diagApplyExtra();
const DSC = DCASES.flatMap((c, ci) => c.calls.map((call, k) => ({ ci, k, call })));
function diagHome(back = home) {
  const st = S.diag || (S.diag = { n: 0, ok: 0, perfect: 0, done: {} });
  app.innerHTML = `<div class="wrap" style="--c:#5e35b1;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="mhead"><h2>Diagnostic express</h2><p style="margin:6px 0 0;font-weight:700">Ton téléphone de Lead Implementer sonne : un dirigeant, un DSI, une DRH… décrit une situation avec ses mots. Tu lis son problème, tu peux demander des indices (chaque question coûte des points), et tu donnes ton diagnostic avec le moins de questions possible.</p>
 <div class="ascstats"><div><b>${st.n}</b><small>appels traités</small></div><div><b>${st.ok}</b><small>bons diagnostics</small></div><div><b>${Object.keys(st.done).length}/${DSC.length}</b><small>cas découverts</small></div></div></header>
 <div class="games" style="margin-top:16px"><button class="game big" id="go"><span class="gi">${ic('phone')}</span><span><b>Décrocher le téléphone</b><small>un appel au hasard parmi ${DSC.length} situations réelles, tous niveaux</small></span></button></div>
 <h3 class="sec" style="font-size:24px">Par niveau</h3><div class="dlevels">${DLVL.map((n, i) => {
   const cs = DCASES.map((c, ci) => [c, ci]).filter(([c]) => c.lvl === i + 1),
     seen = cs.filter(([, ci]) => Object.keys(st.done).some(k => k.startsWith(ci + '-'))).length;
   return `<button class="dlv l${i + 1}" data-l="${i + 1}"><b>${n}</b><small>${cs.length} situations · ${seen} vues</small><span class="dots">${'●'.repeat(i + 1)}${'○'.repeat(3 - i)}</span></button>`;
 }).join('')}</div>
 <h3 class="sec" style="font-size:24px">Par famille</h3><div class="games">${Object.entries(DFAM)
   .map(
     ([k, n]) =>
       `<button class="game" data-f="${k}"><span class="gi">${ic('phone')}</span><span><b>${n.charAt(0).toUpperCase() + n.slice(1)}</b><small>${DSC.filter(x => DCASES[x.ci].fam === k).length} appels</small></span></button>`
   )
   .join('')}</div></div>`;
  $('#bk').onclick = () => go(back);
  const me = () => diagHome(back);
  $('#go').onclick = () => go(() => diagCall(null, me));
  $$('[data-l]').forEach(b => (b.onclick = () => go(() => diagCall(null, me, +b.dataset.l))));
  $$('[data-f]').forEach(b => (b.onclick = () => go(() => diagCall(b.dataset.f, me))));
}
/** Étoiles selon le nombre d'indices utilisés (pour un bon diagnostic). */
const diagStars = n => (n <= 2 ? 3 : n <= 4 ? 2 : 1);

/**
 * Un appel : le scénario est affiché d'emblée, chaque question est un indice qui coûte
 * des points, et les pistes possibles sont visibles : on donne son diagnostic quand on veut.
 */
function diagCall(fam, back, lvl = 0, forced = null) {
  const st = S.diag || (S.diag = { n: 0, ok: 0, perfect: 0, done: {} });
  const pool = DSC.filter(x => (!fam || DCASES[x.ci].fam === fam) && (!lvl || DCASES[x.ci].lvl === lvl)),
    fresh = pool.filter(x => !st.done[x.ci + '-' + x.k]);
  const sc = forced || pick(fresh.length ? fresh : pool),
    c = DCASES[sc.ci],
    who = DPERS[(sc.ci + sc.k) % DPERS.length];
  const ans = Object.fromEntries(DQ.map(([k, , d]) => [k, c.a[k] || (DQ_VAR[k] ? pick(DQ_VAR[k]) : d)]));
  const useful = new Set(Object.keys(c.a));
  // pistes proposées : plus le niveau monte, plus elles sont proches (même famille) et nombreuses
  const same = shuf(DCASES.filter((x, i) => i !== sc.ci && x.fam === c.fam)),
    diff = shuf(DCASES.filter(x => x.fam !== c.fam)),
    nSame = [0, 0, 1, 3, 4][c.lvl] || 2,
    nOpt = c.lvl >= 4 ? 5 : 4,
    picks = same
      .slice(0, nSame)
      .concat(diff)
      .slice(0, nOpt - 1);
  const opts = shuf([c.diag, ...picks.map(x => x.diag)]);
  const asked = [],
    MAXQ = 10;
  let answered = false;

  const draw = () => {
    const n = asked.length;
    app.innerHTML = `<div class="wrap player" style="--c:#5e35b1">
  <div class="phead"><button class="x" id="quit" aria-label="Raccrocher">${ic('x')}</button>
   <div class="alt"><b>Diagnostic express · ${DLVL[c.lvl - 1]}</b><small>${n} indice${n > 1 ? 's' : ''} utilisé${n > 1 ? 's' : ''} · gain possible ${starsH(diagStars(n))}</small></div></div>
  <section class="card dcall"><div class="kind">${ic('phone')} L'appel de ${esc(who[0])} · ${esc(who[1])}</div>
   <p class="dsay">« ${esc(sc.call)} »</p></section>
  ${n ? `<div class="call">${asked.map(k => `<div class="msg m">${esc(DQ.find(x => x[0] === k)[1])}</div><div class="msg c">${esc(ans[k])}</div>`).join('')}</div>` : ''}
  ${
    answered
      ? ''
      : n < MAXQ
        ? `<h3 class="dh">Demander un indice <small>chaque indice coûte des points : 2 au plus pour 3 étoiles</small></h3>
  ${DQ_GROUPS.map(
    ([t, keys]) =>
      `<p class="mlab">${t}</p><div class="dclues${t.startsWith('Lui') ? ' chk' : ''}">${keys
        .filter(k => !asked.includes(k) && DQ.some(q => q[0] === k))
        .map(k => `<button data-q="${k}">${esc(DQS[k] || k)}</button>`)
        .join('')}</div>`
  ).join('')}`
        : `<div class="fb ko">« Bon, j’ai assez répondu ! Votre avis ? »</div>`
  }
  <h3 class="dh" id="dgsec">Ton diagnostic <small>${answered ? '' : 'choisis dès que tu es sûr de toi'}</small></h3>
  <div class="opts">${opts.map((o, i) => `<button class="opt" data-o="${i}">${esc(o)}</button>`).join('')}</div>
  <div id="fb"></div>
  ${answered ? '' : `<button class="btn y dgo" id="todg">Donner mon diagnostic ↓</button>`}</div>`;
    $('#quit').onclick = () => go(back);
    const todg = $('#todg');
    if (todg) todg.onclick = () => $('#dgsec').scrollIntoView({ behavior: 'smooth', block: 'start' });
    $$('[data-q]').forEach(
      b =>
        (b.onclick = () => {
          asked.push(b.dataset.q);
          draw();
          const last = $$('.call .msg');
          if (last.length) last[last.length - 2].scrollIntoView({ block: 'center', behavior: 'smooth' });
        })
    );
    $$('[data-o]').forEach(b => (b.onclick = () => answer(b)));
  };

  const answer = b => {
    if (answered) return;
    answered = true;
    const ok = opts[+b.dataset.o] === c.diag,
      n = asked.length,
      nu = asked.filter(k => useful.has(k)).length,
      stars = ok ? diagStars(n) : 0;
    st.n++;
    st.done[sc.ci + '-' + sc.k] = 1;
    if (ok) st.ok++;
    if (stars === 3) st.perfect++;
    bump(ok, ok ? 10 + stars * 5 : 2);
    save();
    $$('[data-o]').forEach(x => {
      x.disabled = true;
      if (opts[+x.dataset.o] === c.diag) x.classList.add('ok');
      else if (x === b) x.classList.add('ko');
    });
    $$('[data-q]').forEach(x => (x.disabled = true));
    const tb = $('#todg');
    if (tb) tb.remove();
    $('#fb').innerHTML =
      `<div class="fb ${ok ? 'ok' : 'ko'}">${ok ? `Bon diagnostic avec ${n} indice${n > 1 ? 's' : ''} ! ${starsH(stars)}` : 'Raté : c’était « ' + esc(c.diag) + ' ».'}<span class="ex"><b>Pourquoi :</b> ${esc(c.why)}<br><b>À faire :</b> ${esc(c.fix)}<br><small>Les questions qui donnaient la piste : ${[
        ...useful
      ]
        .filter(k => DQS[k])
        .map(k => '« ' + esc(DQS[k]) + ' »')
        .join(
          ', '
        )}.</small>${n ? `<br><small>${nu} de tes ${n} question${n > 1 ? 's' : ''} étai${nu > 1 ? 'ent' : 't'} utile${nu > 1 ? 's' : ''}.</small>` : ''}</span></div>
   <div class="acts"><button class="btn" id="fin">Terminer</button><button class="btn y" id="nx">Appel suivant</button></div>`;
    $('#fin').onclick = () => go(back);
    $('#nx').onclick = () => go(() => diagCall(fam, back, lvl));
    $('#fb').scrollIntoView({ block: 'start', behavior: 'smooth' });
  };
  draw();
}

atelReg('diag', {
  n: 'Diagnostic express',
  s: `${DSC.length} appels à diagnostiquer, 4 niveaux`,
  ic: 'phone',
  mods: ['projet', 'certif'],
  go: diagHome
});
