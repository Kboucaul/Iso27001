/**
 * Cerveau : écran d'accueil (test d'âge, programme du jour, séries à la carte, records)
 */

function brainHome(back = home) {
  const B = S.brainS || (S.brainS = { hist: [], days: {}, best: {} });
  const plan = dayPlan(),
    last = B.hist[B.hist.length - 1],
    dn = B.days[today()];
  const cfg = S.serie || (S.serie = { acts: ['cw', 'pairs'], ids: null });
  const ids0 = cfg.ids && cfg.ids.length === 1 ? cfg.ids[0] : cfg.ids ? 'pro' : 'all';
  app.innerHTML = `<div class="wrap" style="--c:#00897b;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="mhead"><h2>Cerveau de Lead Implementer</h2><p style="margin:6px 0 0;font-weight:700">Quelques minutes par jour pour garder les réflexes du métier. Teste l'âge de ton cerveau, fais le programme du jour ou compose ta propre série.</p>
 <div class="ascstats"><div><b>${last ? last.age : '–'}</b><small>âge au dernier test</small></div><div><b>${dn != null ? fr(dn) + '/20' : '–'}</b><small>programme du jour</small></div><div><b>${Object.keys(B.days).length}</b><small>jours entraînés</small></div></div></header>
 <div class="games" style="margin-top:16px">
  <button class="game big" id="g-test"><span class="gi">${ic('brain')}</span><span><b>Test : l'âge de ton cerveau</b><small>5 mini-jeux de vitesse : ${BRAIN.map(x => ACT[x].n).join(', ')}</small></span></button>
  <button class="game big day" id="g-day"><span class="gi">${ic('sun')}</span><span><b>Le programme du jour${dn != null ? ' · fait ✓' : ''}</b><small>Au menu aujourd'hui : ${plan.map(x => ACT[x].n).join(' · ')}</small></span></button>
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
  $('#g-test').onclick = () => go(() => runSeries({ acts: BRAIN, mode: 'brain', title: 'Test d’âge' }, me));
  $('#g-day').onclick = () =>
    go(() => runSeries({ acts: plan, mode: 'day', title: 'Programme du jour' }, me));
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
