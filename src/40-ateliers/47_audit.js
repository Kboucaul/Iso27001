/**
 * Atelier audit : classer les constats
 *
 * Chaque constat a une nature (exigence absente, défaillance systémique, écart ponctuel, simple faiblesse,
 * conforme) ; le classement attendu est calculé par une règle (absente ou systémique → NC majeure, ponctuel → NC
 * mineure, faiblesse → observation). L'élève choisit le classement et l'exigence concernée.
 */

const AU_RULE = { absent: 'maj', sys: 'maj', ponct: 'min', faible: 'obs', ok: 'conf' };
const AU_CAT = [
  ['maj', 'NC majeure'],
  ['min', 'NC mineure'],
  ['obs', 'Observation'],
  ['conf', 'Conforme']
];
// [constat, exigence, nature, pourquoi]
const AU_C = [
  [
    'Aucun audit interne n’a été réalisé depuis la mise en place du SMSI il y a 14 mois.',
    '9.2',
    'absent',
    'L’exigence n’est pas du tout mise en œuvre.'
  ],
  [
    'La Déclaration d’applicabilité n’existe pas ; le RSSI explique que « tout est dans l’Annexe A ».',
    '6.1.3',
    'absent',
    'La DdA est une information documentée exigée : son absence est majeure.'
  ],
  [
    'Aucune revue de direction n’a eu lieu ; la direction reçoit un courriel mensuel sans décision.',
    '9.3',
    'absent',
    'Pas de revue, pas de décisions tracées : exigence non satisfaite.'
  ],
  [
    'Sur 25 départs de l’année, 9 comptes étaient encore actifs plus d’un mois après le départ.',
    'A.5.18',
    'sys',
    'Défaillance répétée du processus : majeure.'
  ],
  [
    'Les critères d’acceptation des risques changent à chaque appréciation ; les résultats ne sont pas comparables.',
    '6.1.2',
    'sys',
    'Le processus ne garantit pas des résultats cohérents et comparables.'
  ],
  [
    'Aucune sauvegarde n’a été restaurée en test depuis 2 ans, alors que la politique exige un test trimestriel.',
    'A.8.13',
    'sys',
    'L’efficacité n’est jamais vérifiée : défaillance du dispositif.'
  ],
  [
    'Les objectifs de sécurité ne sont ni mesurés ni suivis ; personne ne sait s’ils sont atteints.',
    '6.2',
    'sys',
    'Objectifs non surveillés de manière générale.'
  ],
  [
    'Le domaine d’application n’est documenté nulle part.',
    '4.3',
    'absent',
    'Information documentée exigée absente.'
  ],
  [
    'La politique de sécurité n’a jamais été approuvée par la direction.',
    '5.2',
    'absent',
    'La politique doit être établie par la direction.'
  ],
  [
    'Aucune preuve de compétence n’existe pour les administrateurs système.',
    '7.2',
    'absent',
    'Information documentée exigée absente pour un rôle clé.'
  ],
  [
    'Les non-conformités de l’audit précédent n’ont fait l’objet d’aucune action corrective.',
    '10.2',
    'sys',
    'Le processus d’amélioration ne fonctionne pas.'
  ],
  [
    'Les journaux des pare-feu sont effacés chaque nuit faute de place ; aucune analyse n’est possible.',
    'A.8.15',
    'sys',
    'La journalisation ne remplit pas son rôle.'
  ],
  [
    'Une procédure sur 40 n’a pas été revue à la date prévue (retard de 3 semaines).',
    '7.5',
    'ponct',
    'Écart isolé dans un système qui fonctionne.'
  ],
  [
    'Sur 30 comptes échantillonnés, 1 ancien stagiaire avait encore accès au CRM depuis 5 jours.',
    'A.5.18',
    'ponct',
    'Défaillance ponctuelle, le processus fonctionne pour les 29 autres.'
  ],
  [
    'Le registre des visiteurs n’est pas rempli pour la journée du 12 mars (accueil en sous-effectif).',
    'A.7.2',
    'ponct',
    'Écart isolé.'
  ],
  [
    'Un compte rendu de revue de direction n’indique pas l’état des actions précédentes.',
    '9.3',
    'ponct',
    'Un élément d’entrée manque une fois : mineure.'
  ],
  [
    'Une formation d’administrateur n’a pas été évaluée (efficacité non mesurée).',
    '7.2',
    'ponct',
    'Point isolé d’une exigence par ailleurs appliquée.'
  ],
  [
    'Un correctif critique a été appliqué en 25 jours au lieu des 15 fixés par la politique.',
    'A.8.8',
    'ponct',
    'Dépassement isolé du délai interne.'
  ],
  [
    'Un poste de l’accueil n’était pas verrouillé pendant la pause déjeuner.',
    'A.7.7',
    'ponct',
    'Écart constaté une fois.'
  ],
  [
    'Un contrat fournisseur récent ne contient pas la clause de notification des incidents.',
    'A.5.20',
    'ponct',
    'Un contrat sur l’ensemble : mineure.'
  ],
  [
    'L’indicateur de sensibilisation est calculé à la main dans un tableur, avec un risque d’erreur.',
    '9.1',
    'faible',
    'Aucune exigence violée, mais une fragilité : observation.'
  ],
  [
    'La politique de sauvegarde est correcte mais compte 35 pages : peu de personnes l’ont lue.',
    'A.5.1',
    'faible',
    'Piste de progrès : rendre la politique plus lisible.'
  ],
  [
    'Le plan de continuité a été testé sur table, mais jamais en bascule technique réelle.',
    'A.5.30',
    'faible',
    'Test existant ; un test technique serait un progrès.'
  ],
  [
    'Les revues de droits sont faites à temps, mais sur papier, sans trace de qui a validé.',
    'A.5.18',
    'faible',
    'Risque de perte de preuve : observation.'
  ],
  [
    'Le RSSI est la seule personne à savoir restaurer l’ERP.',
    '7.2',
    'faible',
    'Dépendance à une personne : risque, pas encore une NC.'
  ],
  [
    'Toutes les revues de droits du semestre sont faites, signées et archivées.',
    'A.5.18',
    'ok',
    'L’exigence est satisfaite, preuves à l’appui.'
  ],
  [
    'La DdA liste les 93 mesures avec justifications et état de mise en œuvre, approuvée en comité.',
    '6.1.3',
    'ok',
    'Contenu conforme à 6.1.3 d.'
  ],
  [
    'Le programme d’audit couvre tout le périmètre sur 3 ans ; les auditeurs n’auditent pas leur propre service.',
    '9.2',
    'ok',
    'Programme et impartialité conformes.'
  ],
  [
    'La revue de direction de mars a traité tous les éléments d’entrée et décidé trois actions, avec responsables.',
    '9.3',
    'ok',
    'Éléments d’entrée et décisions tracés.'
  ],
  [
    'Les 12 tests de restauration de l’année ont réussi et sont documentés.',
    'A.8.13',
    'ok',
    'Efficacité prouvée.'
  ],
  [
    'Les enjeux externes et internes n’ont jamais été déterminés ; personne ne sait ce que sont les parties intéressées.',
    '4.1',
    'absent',
    'Exigences 4.1 et 4.2 non mises en œuvre.'
  ],
  [
    'Aucun risque n’a de propriétaire identifié.',
    '6.1.2',
    'sys',
    'Exigence 6.1.2 c 2 non satisfaite pour l’ensemble des risques.'
  ],
  [
    'Le plan de traitement des risques n’a jamais été approuvé par les propriétaires des risques.',
    '6.1.3',
    'absent',
    'Exigence 6.1.3 f non satisfaite.'
  ],
  [
    'Les incidents ne sont jamais analysés après coup ; les mêmes se répètent.',
    'A.5.27',
    'sys',
    'Pas de retour d’expérience, défaillance générale.'
  ],
  [
    'Aucun moyen n’est prévu pour que le personnel signale un événement de sécurité.',
    'A.6.8',
    'absent',
    'Mesure retenue dans la DdA mais pas mise en œuvre.'
  ],
  [
    'Les fournisseurs critiques n’ont jamais été évalués ni suivis.',
    'A.5.22',
    'sys',
    'Défaillance générale de la surveillance des fournisseurs.'
  ],
  [
    'Les copies de sauvegarde sont toutes en ligne, sur le même réseau que les serveurs.',
    'A.8.13',
    'faible',
    'Si la politique ne l’interdit pas : forte faiblesse à signaler (observation, à traiter vite).'
  ],
  ['Un ordinateur portable sur 120 n’avait pas le chiffrement activé.', 'A.8.1', 'ponct', 'Écart isolé.'],
  [
    'Les résultats de mesure ne sont pas conservés : seul le dernier tableau de bord existe.',
    '9.1',
    'sys',
    'Information documentée exigée non conservée.'
  ],
  [
    'La communication sur le SMSI est planifiée : sujets, fréquence, destinataires et canaux sont définis.',
    '7.4',
    'ok',
    'Les quatre questions de 7.4 sont traitées.'
  ],
  [
    'Un changement de pare-feu a été fait sans demande ni approbation, une seule fois, en urgence la nuit.',
    'A.8.32',
    'ponct',
    'Écart isolé au processus de changement.'
  ],
  [
    'Les modifications du SMSI (nouveau site intégré) ont été réalisées sans aucune planification.',
    '6.3',
    'absent',
    'Exigence 6.3 non appliquée.'
  ],
  [
    'Le tableau de bord contient 45 indicateurs dont personne n’utilise la plupart.',
    '9.1',
    'faible',
    'Pas de NC, mais une piste de simplification.'
  ],
  [
    'Les salariés interrogés ne connaissent pas l’existence d’une politique de sécurité.',
    '7.3',
    'sys',
    'Sensibilisation inefficace de manière générale.'
  ],
  [
    'Les clés de chiffrement sont stockées dans un fichier texte sur le même serveur que les données.',
    'A.8.24',
    'sys',
    'La gestion des clés ne protège pas les données.'
  ]
];
const AU_SC = withSeed(2706, () => {
  const L = [],
    idx = AU_C.map((_, i) => i);
  for (let m = 0; m < 30; m++) {
    const lvl = Math.min(3, Math.floor(m / 7.5)),
      pickN = shuf(idx).slice(0, 4 + Math.min(2, lvl));
    L.push({
      id: 'au' + m,
      lvl,
      cs: pickN,
      t: `Mission d’audit n° ${m + 1}`,
      d: `${pickN.length} constats à classer`
    });
  }
  return L;
});
const auReqs = [...new Set(AU_C.map(c => c[1]))];
const auLabel = r =>
  r.startsWith('A.')
    ? `${r} ${(CTRL.find(c => 'A.' + c.id === r) || {}).n || ''}`
    : `${r} ${(CLAUSES.find(c => c[0] === r) || [, ''])[1]}`;
function auPlay(sc, back) {
  const ans = {},
    log = [],
    again = () => auPlay(sc, back);
  const opts = withSeed(sc.id.length * 97 + +sc.id.slice(2), () =>
    sc.cs.map(ci => shuf([AU_C[ci][1], ...shuf(auReqs.filter(r => r !== AU_C[ci][1])).slice(0, 2)]))
  );
  const draw = () => {
    app.innerHTML = `<div class="wrap player" style="--c:#4e342e"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><div class="alt"><b>${esc(sc.t)}</b><small>${LVL[sc.lvl]} · audit interne</small></div></div>
  <div class="card"><p class="brief"><b>Briefing.</b> Tu rédiges le rapport. Pour chaque constat, choisis le classement et l’exigence concernée. Règle : exigence absente ou défaillance générale = NC majeure ; écart isolé = NC mineure ; faiblesse sans exigence violée = observation.</p></div>
  ${sc.cs
    .map((ci, k) => {
      const a = ans[k] || {};
      return `<div class="note dac"><b>Constat ${k + 1}</b><p style="margin:4px 0 8px">${esc(AU_C[ci][0])}</p><div class="chips">${AU_CAT.map(([c, n]) => `<button class="chip${a.c === c ? ' on' : ''}" data-k="${k}" data-c="${c}">${n}</button>`).join('')}</div><div class="chips">${opts[k].map(r => `<button class="chip${a.r === r ? ' on' : ''}" data-k="${k}" data-r="${esc(r)}">${esc(auLabel(r))}</button>`).join('')}</div></div>`;
    })
    .join('')}
  ${logH(log)}<div class="acts"><button class="btn y" id="val">Remettre le rapport</button></div><div id="res"></div></div>`;
    $('#quit').onclick = () => go(back);
    $$('[data-k]').forEach(
      b =>
        (b.onclick = () => {
          const k = +b.dataset.k,
            a = (ans[k] = ans[k] || {});
          if (b.dataset.c) a.c = b.dataset.c;
          if (b.dataset.r) a.r = b.dataset.r;
          log.push(
            `Constat ${k + 1} : ${b.dataset.c ? AU_CAT.find(x => x[0] === b.dataset.c)[1] : 'exigence ' + b.dataset.r}`
          );
          const y = scrollY;
          draw();
          scrollTo(0, y);
        })
    );
    $('#val').onclick = () => {
      let pts = 0;
      const lines = sc.cs.map((ci, k) => {
        const c = AU_C[ci],
          want = AU_RULE[c[2]],
          a = ans[k] || {};
        const okC = a.c === want,
          okR = a.r === c[1];
        pts += (okC ? 0.6 : 0) + (okR ? 0.4 : 0);
        return `${okC && okR ? '✓' : okC || okR ? '½' : '✗'} Constat ${k + 1} : <b>${AU_CAT.find(x => x[0] === want)[1]}</b>, exigence <b>${esc(auLabel(c[1]))}</b>. ${esc(c[3])}`;
      });
      const score = (pts / sc.cs.length) * 100;
      atelSave('audit', sc.id, score);
      atelResult(
        $('#res'),
        score,
        lines,
        'une NC majeure signale une exigence absente ou une défaillance qui met en doute la capacité du SMSI à atteindre ses résultats ; une NC mineure, un écart isolé ; une observation, un risque ou une piste de progrès sans exigence violée.',
        again,
        back
      );
    };
  };
  draw();
}
atelReg('audit', {
  n: 'Atelier audit : classer les constats',
  s: `${AU_SC.length} missions, ${AU_C.length} constats réels`,
  ic: 'audit',
  mods: ['audit', 'certif'],
  go: back =>
    atelHome('audit', back, {
      title: 'Atelier audit : classer les constats',
      c: '#4e342e',
      ic: 'audit',
      intro:
        'Chaque mission te donne des constats d’audit. Classe-les (NC majeure, NC mineure, observation, conforme) et rattache-les à la bonne exigence.',
      list: AU_SC,
      open: auPlay
    })
});
