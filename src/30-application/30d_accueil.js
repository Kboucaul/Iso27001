/**
 * Page d'accueil
 *
 * Couverture, onglets Préparation / Audit éclair / Exercices et ateliers / Détente, plan sur 12 semaines, sauvegarde.
 */

// Plan sur 12 semaines : [semaine début, fin, contenu, modules]
const PLAN = [
  [1, 1, 'Les fondamentaux, la famille ISO 27000 et le cadre légal', ['fond', 'normes', 'smsi']],
  [2, 2, 'Lancer le projet, contexte et périmètre, leadership', ['projet', 'contexte', 'leader']],
  [
    3,
    4,
    'Appréciation et traitement des risques, DdA + atelier risques et atelier DdA',
    ['risques', 'traitement']
  ],
  [5, 5, 'Annexe A : mesures organisationnelles, personnes et physiques + 3D', ['aorg', 'app']],
  [6, 6, 'Annexe A : mesures technologiques + revue des accès', ['atech']],
  [7, 7, 'Objectifs, documentation, support et sensibilisation', ['objdoc', 'support']],
  [
    8,
    8,
    'Fonctionnement, fournisseurs, incidents et continuité + cellule de crise',
    ['fonction', 'incidents']
  ],
  [9, 9, 'Mesure, audit interne, revue de direction, amélioration', ['mesure', 'audit', 'amelio']],
  [10, 10, 'Préparer la certification + diagnostic express', ['certif']],
  [11, 11, 'Révisions : Ascension chaque jour, fiches mémo, mes erreurs', []],
  [12, 12, 'Deux examens blancs (80 questions, 3 h), retravailler les domaines faibles', []]
];
const DOMS = [
  ['Domaine 1', 'Principes et concepts du SMSI', 15],
  ['Domaine 2', 'Exigences et mesures du SMSI', 12],
  ['Domaine 3', 'Planifier la mise en œuvre', 18],
  ['Domaine 4', 'Mettre en œuvre le SMSI', 14],
  ['Domaine 5', 'Surveiller et mesurer', 10],
  ['Domaine 6', 'Amélioration continue', 6],
  ['Domaine 7', 'Préparer l’audit de certification', 5]
];
function monthIdx() {
  const a = new Date(S.start),
    b = new Date();
  return Math.max(1, Math.floor((b - a) / (7 * 864e5)) + 1);
}
function home() {
  const tab = S.htab || 'prep',
    on = (q, f) => {
      const e = $(q);
      if (e) e.onclick = f;
    };
  const p = totPct(),
    [l, t] = level(),
    mi = monthIdx();
  const modCard = m => {
    const pc = modPct(m);
    return `<button class="mod" style="--c:${m.col};--on:${onC(m.col)}" data-m="${m.id}"><span class="badge">${ic(m.ic)}</span><span style="flex:1"><h3>${esc(m.t)}</h3><span class="meta">${esc(m.ep)} · ${m.ex.length} exercices</span><span class="bar"><i style="width:${Math.round(pc * 100)}%"></i></span><span class="meta">${starsH(nStars(pc))} ${Math.round(pc * 100)} % maîtrisé</span></span></button>`;
  };
  app.innerHTML = `<div class="wrap">
 <section class="cover">
  <button class="cover-av" id="avc" aria-label="Ma photo">${avatarSvg(null, 96)}<span>${S.photo ? 'Modifier' : 'Ajouter ma photo'}</span></button>
  <h1>Mon cahier de l'apprentissage</h1>
  <p class="hello">${S.nom ? `Salut ${esc(S.nom)}, en route vers la certification !` : 'En route vers la certification'}</p>
  <p>Toute la théorie de la certification ISO/IEC 27001 Lead Implementer en cours courts et en jeux : textes à trous, mots croisés, Annexe A, analyse de risques, cellule de crise, audit… Un peu chaque jour, et ça rentre.</p>
  <div class="prog"><span>${Math.round(p * 100)} % du programme</span><span class="bar"><i style="width:${Math.max(2, Math.round(p * 100))}%"></i></span></div>
  <div class="row"><button class="btn main" id="daily">${ic('sun')} Ma page du jour</button><button class="btn" id="exam">${ic('exam')} Examen blanc</button><button class="btn" id="flash">${ic('cards')} Fiches mémo</button></div>
 </section>
 <div class="htabs">${[
   ['prep', 'book', 'Préparation ISO 27001'],
   ['brain', 'audit', 'Audit éclair'],
   ['work', 'wrench', 'Exercices et ateliers'],
   ['relax', 'coffee', 'Détente']
 ]
   .map(
     ([k, i, n]) =>
       `<button class="${tab === k ? 'on' : ''}" data-htab="${k}">${ic(i)}<span>${n}</span></button>`
   )
   .join('')}</div>
 ${
   tab === 'brain'
     ? (() => {
         const B = S.brainS || {},
           dn = (B.days || {})[today()],
           lastA = (B.hist || []).slice(-1)[0];
         return `<h2 class="sec">Audit éclair <small>ton check-up quotidien de Lead Implementer, quelques minutes par jour</small></h2>
 <div class="tools">
  <button class="tool brain-t" id="tb-day">${ic('sun')}<span>Ton audit éclair du jour${dn != null ? ' · fait ✓ ' + fr(dn) + '/20' : ''}<small>${dayPlan()
    .map(x => ACT[x].n)
    .join(' · ')}</small></span></button>
  <button class="tool" id="tb-age">${ic('matrix')}<span>Quel est ton niveau de maturité ?<small>${lastA ? `dernier test : ${calibreDe(calSc(lastA)).t.toLowerCase()}` : '5 épreuves de réflexes, du niveau 0 au niveau 5'}</small></span></button>
  <button class="tool" id="t-brain">${ic('cards')}<span>Séries à la carte<small>choisis tes mini-jeux, historique et records</small></span></button>
 </div>`;
       })()
     : ''
 }
 ${
   tab === 'work'
     ? `<h2 class="sec">Exercices et ateliers <small>pour s'entraîner en situation</small></h2>
 <div class="tools">${Object.entries(ATEL)
   .map(
     ([k, a]) =>
       `<button class="tool" data-at="${k}">${ic(a.ic)}<span>${esc(a.n)}<small>${esc(a.s)}</small></span></button>`
   )
   .join('')}
  <button class="tool" id="t-bul">${ic('bubbles')}<span>Bulles de mots<small>regroupe les mots qui vont ensemble · ${BUL_THEMES.length} thèmes ISO 27001</small></span></button>
  <button class="tool" id="t-sym">${ic('shield')}<span>Les 93 mesures de l'Annexe A<small>numéro ↔ titre, memory, tableau complet</small></span></button>
  <button class="tool" id="t-cwx">${ic('cw')}<span>Mots croisés<small>3 niveaux, un sujet ou tout mélangé</small></span></button>
  <button class="tool" id="t-calc">${ic('calc')}<span>Calculs à l'infini<small>niveau de risque, ALE, ROSI, RPO, disponibilité, délais…</small></span></button>
 </div>`
     : ''
 }
 ${
   tab === 'relax'
     ? `<h2 class="sec">Détente <small>pour souffler sans arrêter d'apprendre</small></h2>
 <div class="tools">
  <button class="tool" id="t-zen">${ic('coffee')}<span>Espace détente<small>${ANEC.length} anecdotes sur la sécurité de l'information</small></span></button>
  <button class="tool" id="t-yt">${ic('play')}<span>Espace lecteur<small>webinaires et tes chaînes YouTube</small></span></button>
 </div>`
     : ''
 }
 ${
   tab === 'prep'
     ? `<h2 class="sec">Bachotage <small>pour ancrer le cours</small></h2>
 <div class="tools">
  <button class="tool asc-t" id="t-asc">${ic('flame')}<span>L'Ascension<small>${ASC_TARGET} questions, du plus simple au plus dur · record ${((S.asc || {}).best || 0).toLocaleString('fr-FR')}</small></span></button>
  <button class="tool" id="t-search">${ic('search')}<span>Chercher dans le cours<small>un mot, une valeur, une règle : retrouve le passage</small></span></button>
  <button class="tool" id="t-bilan">${ic('chart')}<span>Mon bilan<small>régularité, modules à retravailler, examens blancs</small></span></button>
  <button class="tool" id="t-errs">${ic('err')}<span>Mes erreurs<small>${ALL.filter(e => S.items[e.id] && S.items[e.id].b < 2 && S.items[e.id].n > S.items[e.id].ok).length} exercices à retravailler</small></span></button>
 </div>

 ${DOMS.map(([d, n, q]) => {
   const ms = MODS.filter(m => m.ep.startsWith(d) || (d === 'Domaine 3' && m.ep.startsWith('Domaine 3-4')));
   return ms.length
     ? `<h2 class="sec">${d} · ${esc(n)} <small>${q} questions sur 80</small></h2><div class="grid">${ms.map(modCard).join('')}</div>`
     : '';
 }).join('')}
 <h2 class="sec">Mon plan sur 12 semaines <small>tu es à la semaine ${Math.min(mi, 12)}</small></h2>
 <div class="plan">${PLAN.map(
   ([a, b, txt, ids]) =>
     `<div class="${mi >= a && mi <= b ? 'now' : ''}"><b>Semaine${a === b ? ' ' + a : 's ' + a + '-' + b}</b><span>${esc(txt)}${
       ids.length
         ? ' — ' +
           ids
             .map(i => {
               const m = MODS.find(x => x.id === i);
               return starsH(nStars(modPct(m)));
             })
             .join(' ')
         : ''
     }</span></div>`
 ).join('')}</div>
 <p style="color:var(--ink2);font-size:14px;margin-top:8px">Rythme conseillé : 30 minutes par jour, 5 jours sur 7. Lis le cours d'un module, puis joue jusqu'à 3 étoiles. La page du jour te fait revoir automatiquement ce que tu oublies.</p>
 <h2 class="sec">L'examen en bref <small>PECB ISO/IEC 27001 Lead Implementer</small></h2>
 <div class="note">
  <div class="scroll"><table><thead><tr><th>Domaine de compétence</th><th>Questions</th></tr></thead><tbody>
  ${DOMS.map(([d, n, q]) => `<tr><td><b>${d}</b> ${esc(n)}</td><td>${q}</td></tr>`).join('')}
  <tr><td><b>Total</b></td><td><b>80</b></td></tr>
  </tbody></table></div>
  <ul class="corrl"><li><b>80 QCM</b> à <b>3 choix</b> (une seule bonne réponse), certains en <b>scénarios</b> de 5 questions.</li><li><b>3 heures</b> (30 minutes de plus si tu ne passes pas l'examen dans ta langue maternelle).</li><li><b>Livre ouvert</b> : version papier de l'ISO/IEC 27001, support de cours et notes personnelles.</li><li>Réussite à <b>70 %</b>, soit 56 bonnes réponses sur 80.</li><li>Ensuite, le titre dépend de ton expérience : Provisional Implementer (sans expérience), Implementer (2 ans dont 1 en sécurité, 200 h de projet), Lead Implementer (5 ans dont 2 en sécurité, 300 h de projet), Senior Lead Implementer (10 ans dont 7, 1 000 h).</li></ul>
  <p style="margin:10px 0 0">Les modalités exactes figurent dans le guide du candidat PECB à jour : vérifie-les à ton inscription.</p>
 </div>
 `
     : ''
 }
 ${compteHome()}
 <h2 class="sec">${compteLinked() ? 'Sauvegarde de secours' : 'Ma sauvegarde'}</h2>
 <div class="note"><p style="margin:0 0 10px">${compteLinked() ? 'Ta progression est déjà enregistrée sur ton compte. Tu peux en plus garder un fichier ou un code, par sécurité.' : "Ta progression est gardée dans ce navigateur seulement. Pour la mettre à l'abri ou la transférer sur un autre appareil, enregistre un fichier de sauvegarde (dans Fichiers ou iCloud) ou copie ton code."}</p>
  ${(() => {
    const a = backupAge();
    return S.xp < 100 || compteLinked()
      ? ''
      : `<p class="bkage ${a == null || a > 14 ? 'late' : ''}">${a == null ? "Tu n'as encore jamais sauvegardé ta progression." : a === 0 ? "Dernière sauvegarde : aujourd'hui ✓" : `Dernière sauvegarde : il y a ${a} jour${a > 1 ? 's' : ''}${a > 14 ? ', pense à en refaire une' : ''}.`}</p>`;
  })()}
  <div style="display:flex;flex-wrap:wrap;gap:8px">${canSaveFiles() ? `<button class="btn ghost" id="bkf">${ic('file')} Enregistrer un fichier</button><button class="btn ghost" id="rsf">Ouvrir un fichier</button>` : ''}<button class="btn ghost" id="exp">${ic('save')} Copier mon code</button><button class="btn ghost" id="imp">Coller un code</button></div>
  <div id="impbox"></div>
 </div>
 <p class="foot">Contenu basé sur l'ISO/IEC 27001:2022 (et son amendement de 2024), l'ISO/IEC 27002:2022, l'ISO/IEC 27005:2022 et le guide du candidat PECB. Les titres des mesures sont reformulés : la version officielle de la norme et ton formateur font foi, comme les textes officiels (RGPD, NIS2, DORA) pour les points réglementaires. ${esc(t)} · niveau ${l}.<br>© 2026 Kévin Boucault · Tous droits réservés.</p>
 </div>`;
  $$('[data-m]').forEach(b => (b.onclick = () => go(() => modView(b.dataset.m))));
  $('#avc').onclick = () => go(() => avatarEditor(home));
  compteBind();
  on('#tb-day', () =>
    go(() => runSeries({ acts: dayPlan(), mode: 'day', title: 'Audit éclair du jour' }, home))
  );
  on('#tb-age', () => go(() => runSeries({ acts: BRAIN, mode: 'brain', title: 'Test de maturité' }, home)));
  $$('[data-htab]').forEach(
    b =>
      (b.onclick = () => {
        S.htab = b.dataset.htab;
        save();
        const y = scrollY;
        home();
        scrollTo(0, Math.min(y, document.querySelector('.htabs').offsetTop - 70));
      })
  );
  $('#daily').onclick = () => go(daily);
  $('#exam').onclick = () => go(examIntro);
  $('#flash').onclick = () => go(() => flashView());
  on('#t-wire', () => go(wireList));
  on('#t-sim', () => go(simHome));
  on('#t-asc', () => go(ascHome));
  on('#t-cwx', () => go(cwxHome));
  on('#t-bul', () => go(() => bulHome(home)));
  on('#t-bul', () => go(() => bulHome(home)));
  on('#t-diag', () => go(diagHome));
  on('#t-norme', () => go(normeHome));
  on('#t-brain', () => go(brainHome));
  on('#t-zen', () => go(zen));
  on('#t-yt', () => go(lecteur));
  on('#t-sym', () => go(() => symView(home)));
  $$('[data-at]').forEach(b => (b.onclick = () => go(() => ATEL[b.dataset.at].go(home))));
  on('#t-calc', () =>
    go(() =>
      play(
        genItems(
          MODS.flatMap(m => allGens(m)),
          10
        ),
        { title: "Calculs à l'infini", c: '#00838f', back: home }
      )
    )
  );
  on('#t-errs', () => {
    if (!workList(ALL).length) return toast("Aucune erreur à retravailler pour l'instant !");
    playWork(ALL, { title: 'Mes erreurs', c: '#d32f2f', back: home });
  });
  on('#bkf', backupFile);
  proDecorateHome();
  on('#rsf', restoreFile);
  on('#t-search', () => go(() => searchView(home)));
  on('#t-bilan', () => go(() => bilan(home)));
  $('#exp').onclick = () => {
    S.lastBackup = today();
    save();
    const code = backupCode();
    navigator.clipboard.writeText(code).then(
      () => toast('Code copié !'),
      () => {
        $('#impbox').innerHTML =
          `<p style="font-weight:700">Copie ce code à la main :</p><textarea style="width:100%;min-height:90px;font-size:12px" readonly>${code}</textarea>`;
      }
    );
  };
  $('#imp').onclick = () => {
    $('#impbox').innerHTML =
      `<p style="font-weight:700;margin:12px 0 6px">Colle ton code ici :</p><textarea id="code" style="width:100%;min-height:90px;font-size:14px"></textarea><button class="btn y" id="doimp" style="margin-top:8px">Restaurer ma progression</button>`;
    $('#doimp').onclick = () => {
      try {
        restoreCode($('#code').value);
        toast('Progression restaurée !');
        home();
      } catch (e) {
        toast('Code invalide');
      }
    };
  };
}
