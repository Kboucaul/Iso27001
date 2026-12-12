/**
 * Diagnostic express : interlocuteurs, déroulé d'un appel et notation
 *
 * Les cas sont dans 48_diag.js (DQ, DFAM, DCASES).
 */

const DPERS = [
  ['Mme Lefèvre', 'directrice générale'],
  ['M. Garcia', 'DSI'],
  ['Mme Nguyen', 'DAF'],
  ['M. Rousseau', 'RSSI'],
  ['Mme Bertin', 'DRH'],
  ['M. Chevalier', 'DPO'],
  ['Mme Colin', 'responsable qualité'],
  ['M. Perret', 'directeur commercial']
];
const DSC = DCASES.flatMap((c, ci) => c.calls.map((call, k) => ({ ci, k, call })));
function diagHome(back = home) {
  const st = S.diag || (S.diag = { n: 0, ok: 0, perfect: 0, done: {} });
  app.innerHTML = `<div class="wrap" style="--c:#5e35b1;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="mhead"><h2>Diagnostic express</h2><p style="margin:6px 0 0;font-weight:700">Ton téléphone de Lead Implementer sonne : un dirigeant, un DSI, une DRH… décrit une situation avec ses mots. Pose les bonnes questions, le moins possible, puis donne ton diagnostic.</p>
 <div class="ascstats"><div><b>${st.n}</b><small>appels traités</small></div><div><b>${st.ok}</b><small>bons diagnostics</small></div><div><b>${Object.keys(st.done).length}/${DSC.length}</b><small>appels découverts</small></div></div></header>
 <div class="games" style="margin-top:16px"><button class="game big" id="go"><span class="gi">${ic('phone')}</span><span><b>Décrocher le téléphone</b><small>un appel au hasard parmi ${DSC.length} situations réelles</small></span></button></div>
 <h3 class="sec" style="font-size:24px">Par famille</h3><div class="games">${Object.entries(DFAM)
   .map(
     ([k, n]) =>
       `<button class="game" data-f="${k}"><span class="gi">${ic('phone')}</span><span><b>${n.charAt(0).toUpperCase() + n.slice(1)}</b><small>${DSC.filter(x => DCASES[x.ci].fam === k).length} appels</small></span></button>`
   )
   .join('')}</div></div>`;
  $('#bk').onclick = () => go(back);
  const me = () => diagHome(back);
  $('#go').onclick = () => go(() => diagCall(null, me));
  $$('[data-f]').forEach(b => (b.onclick = () => go(() => diagCall(b.dataset.f, me))));
}
function diagCall(fam, back, forced) {
  const st = S.diag || (S.diag = { n: 0, ok: 0, perfect: 0, done: {} });
  const pool = DSC.filter(x => !fam || DCASES[x.ci].fam === fam),
    fresh = pool.filter(x => !st.done[x.ci + '-' + x.k]);
  const sc = forced || pick(fresh.length ? fresh : pool),
    c = DCASES[sc.ci],
    who = DPERS[(sc.ci + sc.k) % DPERS.length];
  const ans = Object.fromEntries(DQ.map(([k, , d]) => [k, c.a[k] || d]));
  const useful = new Set(Object.keys(c.a));
  const others = shuf(DCASES.filter((x, i) => i !== sc.ci && x.fam === c.fam)).concat(
    shuf(DCASES.filter(x => x.fam !== c.fam))
  );
  const opts = shuf([c.diag, ...others.slice(0, 3).map(x => x.diag)]);
  const asked = [],
    chat = [['c', sc.call]];
  const MAXQ = 7;
  const draw = () => {
    app.innerHTML = `<div class="wrap player" style="--c:#5e35b1"><div class="phead"><button class="x" id="quit" aria-label="Raccrocher">${ic('x')}</button><div class="alt"><b>${esc(who[0])}</b><small>${esc(who[1])} · ${asked.length} question${asked.length > 1 ? 's' : ''}</small></div></div>
  <div class="call">${chat.map(([w, t]) => `<div class="bub ${w}">${esc(t)}</div>`).join('')}</div>
  ${
    asked.length < MAXQ
      ? `<p class="mlab">Ta question :</p><div class="qlist">${DQ.filter(([k]) => !asked.includes(k))
          .map(([k, q2]) => `<button data-q="${k}">${esc(q2)}</button>`)
          .join('')}</div>`
      : `<div class="fb ko">« Bon, j’ai assez répondu ! Votre avis ? »</div>`
  }
  <div class="acts"><button class="btn y" id="dg" ${asked.length ? '' : 'disabled'}>Donner mon diagnostic</button></div></div>`;
    $('#quit').onclick = () => go(back);
    $$('[data-q]').forEach(
      b =>
        (b.onclick = () => {
          const k = b.dataset.q;
          asked.push(k);
          chat.push(['m', DQ.find(x => x[0] === k)[1]], ['c', ans[k]]);
          draw();
          scrollTo(0, document.body.scrollHeight);
        })
    );
    $('#dg').onclick = choose;
  };
  const choose = () => {
    app.innerHTML = `<div class="wrap player" style="--c:#5e35b1"><div class="phead"><button class="x" id="quit">${ic('x')}</button><div class="alt"><b>Ton diagnostic</b><small>${asked.length} question${asked.length > 1 ? 's' : ''}</small></div></div>
  <div class="card"><div class="qt">« ${esc(sc.call)} »</div>${c.sec ? '<p class="mlab">Et d’abord : ta consigne immédiate ?</p><div class="chips" id="secq"><button class="chip" data-s="0">Agir tout de suite, dans les délais légaux</button><button class="chip" data-s="1">Attendre d’en savoir plus avant de bouger</button></div>' : ''}<p class="mlab">Selon toi, quel est le problème ?</p><div class="opts">${opts.map((o, i) => `<button class="opt" data-o="${i}">${esc(o)}</button>`).join('')}</div><div id="fb"></div></div>
  <details class="note" style="margin-top:12px"><summary style="font-weight:800">Revoir l'appel</summary>${chat.map(([w, t]) => `<p style="margin:6px 0"><b>${w === 'c' ? esc(who[0]) : 'Toi'} :</b> ${esc(t)}</p>`).join('')}</details></div>`;
    $('#quit').onclick = () => go(back);
    let secOK = !c.sec;
    $$('[data-s]').forEach(
      b =>
        (b.onclick = () => {
          secOK = b.dataset.s === '0';
          $$('[data-s]').forEach(x => x.classList.toggle('on', x === b));
        })
    );
    $$('[data-o]').forEach(
      b =>
        (b.onclick = () => {
          const ok = opts[+b.dataset.o] === c.diag,
            nu = asked.filter(k => useful.has(k)).length,
            waste = asked.length - nu;
          const stars = ok
            ? Math.max(
                1,
                (asked.length <= 3 ? 3 : asked.length <= 5 ? 2 : 1) - (waste > 2 ? 1 : 0) - (secOK ? 0 : 1)
              )
            : 0;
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
          $('#fb').innerHTML =
            `<div class="fb ${ok ? 'ok' : 'ko'}">${ok ? 'Bon diagnostic ! ' + starsH(stars) : 'Raté : c’était « ' + esc(c.diag) + ' ».'}<span class="corr"><b>Correction :</b> ${esc(c.diag)}.</span><span class="ex"><b>Explication :</b> ${esc(c.why)}</span><span class="ex"><b>À faire :</b> ${esc(c.fix)}</span>${c.sec && !secOK ? '<span class="ex"><b>Sécurité :</b> attendre était une erreur : le délai de notification court depuis la prise de connaissance.</span>' : ''}<span class="ex"><small>${nu} question${nu > 1 ? 's' : ''} vraiment utile${nu > 1 ? 's' : ''} sur ${asked.length}.</small></span></div>
   <div class="acts"><button class="btn" id="fin">Terminer</button><button class="btn y" id="nx">Appel suivant</button></div>`;
          $('#fin').onclick = () => go(back);
          $('#nx').onclick = () => go(() => diagCall(fam, back));
        })
    );
  };
  draw();
}
atelReg('diag', {
  n: 'Diagnostic express',
  s: `${DSC.length} appels à diagnostiquer`,
  ic: 'phone',
  mods: ['projet', 'certif'],
  go: diagHome
});
