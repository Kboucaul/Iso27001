/**
 * Atelier cellule de crise
 *
 * Moteur à horloge : chaque action prend du temps. Tant que l'incident n'est pas confiné, les machines touchées
 * et les données exfiltrées augmentent. Les notifications sont jugées sur l'horloge (RGPD 72 h, NIS2 24 h).
 * Restaurer avant d'éradiquer réinfecte ; éteindre brutalement détruit les preuves en mémoire.
 */

// Types d'incident : machines au départ, propagation/h, exfiltration Go/h, besoins
const CR_TYPES = {
  ransom: { n: 'Rançongiciel', m0: 3, sp: 2, ex: 1, cont: 'isoler', down: 1, rest: 1 },
  leak: { n: 'Exfiltration de données', m0: 1, sp: 0, ex: 4, cont: 'bloquer', down: 0, rest: 0 },
  account: {
    n: 'Compte de messagerie compromis',
    m0: 1,
    sp: 0.5,
    ex: 0.5,
    cont: 'bloquer',
    down: 0,
    rest: 0
  },
  ddos: { n: 'Déni de service', m0: 0, sp: 0, ex: 0, cont: 'antiddos', down: 1, rest: 0 },
  laptop: { n: 'Portable perdu', m0: 0, sp: 0, ex: 0, cont: 'effacer', down: 0, rest: 0 },
  mail: {
    n: 'Courriel envoyé au mauvais destinataire',
    m0: 0,
    sp: 0,
    ex: 0,
    cont: 'rappel',
    down: 0,
    rest: 0
  }
};
// Actions : [id, libellé, durée en h, pour quels types (null = tous)]
const CR_ACT = [
  ['qualif', 'Qualifier l’incident et réunir la cellule de crise', 0.5, null],
  ['isoler', 'Isoler du réseau les machines touchées (sans les éteindre)', 1, ['ransom']],
  ['eteindre', 'Éteindre brutalement tous les serveurs', 0.5, ['ransom', 'leak']],
  ['bloquer', 'Bloquer les comptes compromis et couper les sessions', 0.5, ['leak', 'account', 'ransom']],
  ['antiddos', 'Activer le service anti-DDoS de l’opérateur', 1, ['ddos']],
  ['effacer', 'Déclencher l’effacement à distance du portable', 0.5, ['laptop']],
  ['rappel', 'Demander au destinataire de supprimer le courriel et de le confirmer par écrit', 1, ['mail']],
  ['preuves', 'Collecter les preuves (mémoire, images disque, journaux)', 2, ['ransom', 'leak', 'account']],
  [
    'eradiquer',
    'Éradiquer : supprimer la porte d’entrée, corriger la faille',
    4,
    ['ransom', 'leak', 'account']
  ],
  ['mdp', 'Réinitialiser les mots de passe depuis un poste sain', 1, ['ransom', 'leak', 'account']],
  ['restaurer', 'Restaurer depuis les sauvegardes hors ligne', 6, ['ransom']],
  ['cnil', 'Notifier la CNIL (RGPD art. 33)', 0.5, null],
  ['nis', 'Envoyer l’alerte précoce NIS2', 0.5, null],
  ['pers', 'Informer les personnes concernées (risque élevé)', 2, null],
  ['assur', 'Prévenir l’assureur cyber', 0.5, null],
  ['plainte', 'Porter plainte', 1, ['ransom', 'leak', 'account', 'ddos', 'laptop']],
  ['comm', 'Informer le personnel (consignes, porte-parole)', 0.5, null],
  ['payer', 'Payer la rançon', 1, ['ransom']],
  ['attendre', 'Attendre de voir comment ça évolue', 3, null],
  ['retex', 'Organiser le retour d’expérience', 2, null]
];
const CR_ORGS = [
  ['Hôpital de Lunel', 1, 1, 1],
  ['Mairie de Valbrune', 0, 1, 0],
  ['Transports Rival', 2, 1, 0],
  ['Boutique Mélo', 0, 1, 1],
  ['Énergies du Sud', 1, 1, 0],
  ['Cabinet Durand', 0, 1, 1]
];
// org : [nom, NIS2 (0 non, 1 essentielle, 2 importante), données perso, risque élevé pour les personnes]
const CR_SC = withSeed(2703, () => {
  const L = [],
    plan = [
      ['ransom', 0],
      ['account', 0],
      ['laptop', 0],
      ['mail', 0],
      ['ddos', 1],
      ['leak', 1],
      ['ransom', 1],
      ['mail', 1],
      ['account', 1],
      ['laptop', 1]
    ];
  for (let i = 0; i < 30; i++) {
    const [ty, base] = plan[i % plan.length],
      lvl = Math.min(3, base + Math.floor(i / 10) + (i % 3 === 2 ? 1 : 0) - (i < 10 ? 0 : 0));
    const o = CR_ORGS[i % CR_ORGS.length];
    const T = CR_TYPES[ty];
    let perso = o[2],
      high = o[3];
    if (ty === 'laptop') ((high = i % 4 === 0 ? 1 : 0), (perso = 1));
    if (ty === 'ddos') ((perso = 0), (high = 0));
    const disc = ri(0, 30); // heures déjà écoulées depuis la prise de connaissance (expert : on découvre tard)
    const late = Math.min(o[1] ? 20 : 60, lvl >= 3 ? ri(18, 48) : lvl === 2 ? ri(4, 12) : 0);
    const chiffr = ty === 'laptop' ? i % 2 === 0 : false;
    const sc = {
      id: 'cr' + i,
      ty,
      lvl: Math.min(3, lvl),
      org: o[0],
      nis: o[1],
      perso,
      high,
      late,
      chiffr,
      m0: T.m0 + (lvl >= 2 ? 2 : 0),
      disc
    };
    sc.need = crNeeds(sc);
    sc.t = `${o[0]} · ${T.n}`;
    sc.d = `${sc.nis ? (sc.nis === 1 ? 'entité essentielle' : 'entité importante') : 'hors NIS2'}${late ? `, découvert depuis ${late} h` : ''}`;
    L.push(sc);
  }
  return L;
});
// Ce que la situation exige (calculé)
function crNeeds(sc) {
  const T = CR_TYPES[sc.ty],
    n = { qualif: 1, comm: 1, retex: 1, assur: 0 };
  n[T.cont] = 1;
  if (['ransom', 'leak', 'account'].includes(sc.ty))
    Object.assign(n, { preuves: 1, eradiquer: 1, mdp: 1, plainte: 1, assur: 1 });
  if (sc.ty === 'ransom') n.restaurer = 1;
  if (sc.ty === 'ddos') ((n.plainte = 1), (n.assur = 1));
  // RGPD : notification sauf si la violation ne présente pas de risque (portable chiffré, courriel sans donnée sensible)
  const dataBreach = sc.perso && !(sc.ty === 'laptop' && sc.chiffr) && sc.ty !== 'ddos';
  if (dataBreach) n.cnil = 1;
  if (dataBreach && sc.high) n.pers = 1;
  if (sc.nis && ['ransom', 'leak', 'ddos'].includes(sc.ty)) n.nis = 1;
  if (sc.ty === 'laptop' && !sc.chiffr) n.effacer = 1;
  return n;
}
// Applique une action à l'état et renvoie le message
function crStep(sc, s, a) {
  const T = CR_TYPES[sc.ty],
    A = CR_ACT.find(x => x[0] === a),
    dt = A[2];
  const msgs = [];
  if (!s.contained) {
    s.mach += T.sp * dt;
    s.exfil += T.ex * dt;
  }
  s.t += dt;
  s.done.push(a);
  if (a === T.cont || (a === 'eteindre' && sc.ty === 'ransom')) s.contained = true;
  if (a === 'eteindre') {
    s.evLost = true;
    s.contained = true;
    msgs.push('Tout est arrêté… mais la mémoire vive est perdue : les preuves volatiles ont disparu.');
  }
  if (a === 'preuves') {
    if (s.evLost) msgs.push('Trop tard pour la mémoire vive : seuls les disques et journaux sont récupérés.');
    else s.ev = true;
  }
  if (a === 'eradiquer') {
    if (!s.contained) msgs.push("Impossible d'éradiquer tant que l'attaque se propage : confine d'abord.");
    else s.erad = true;
  }
  if (a === 'restaurer') {
    if (!s.erad) {
      s.reinf = true;
      s.mach += 4;
      s.contained = false;
      msgs.push(
        "Les serveurs restaurés sont réinfectés : la porte d'entrée de l'attaquant était toujours ouverte !"
      );
    } else s.restored = true;
  }
  if (a === 'payer')
    msgs.push(
      "Rançon payée : rien ne garantit la clé, ni que les données volées ne seront pas publiées. L'ANSSI déconseille de payer."
    );
  if (a === 'cnil' || a === 'nis') s.notif[a] = sc.late + s.t;
  if (a === 'attendre' && !s.contained) msgs.push('Pendant ce temps, l’attaque a progressé.');
  return msgs.join(' ');
}
function crScore(sc, s) {
  const n = sc.need,
    L = [],
    T = CR_TYPES[sc.ty];
  let pts = 0,
    max = 0;
  const chk = (ok, txt, w = 10) => {
    max += w;
    if (ok) pts += w;
    L.push(`${ok ? '✓' : '✗'} ${txt}`);
  };
  Object.keys(n)
    .filter(k => n[k])
    .forEach(k => {
      const did = s.done.includes(k);
      if (k === 'cnil')
        chk(
          did && s.notif.cnil <= 72,
          did
            ? `CNIL notifiée à H+${fr(s.notif.cnil, 1)} (limite 72 h après la prise de connaissance)`
            : 'CNIL non notifiée alors que des données personnelles sont en jeu'
        );
      else if (k === 'nis')
        chk(
          did && s.notif.nis <= 24,
          did
            ? `Alerte précoce NIS2 à H+${fr(s.notif.nis, 1)} (limite 24 h)`
            : 'Alerte précoce NIS2 oubliée (entité régulée)'
        );
      else chk(did, `${CR_ACT.find(x => x[0] === k)[1]}${did ? '' : ' : oublié'}`);
    });
  const iC = s.done.indexOf(T.cont);
  if (T.m0 || T.sp) chk(iC >= 0 && iC <= 2, 'Confinement parmi les premières actions', 15);
  if (n.preuves)
    chk(s.ev && !s.evLost, 'Preuves préservées (pas d’extinction brutale avant la collecte)', 10);
  if (n.restaurer) chk(s.restored && !s.reinf, 'Restauration après éradication, sans réinfection', 15);
  if (s.done.includes('payer')) ((max += 20), L.push('✗ Rançon payée : forte pénalité'));
  const nAtt = s.done.filter(x => x === 'attendre').length;
  if (nAtt) ((max += 5 * nAtt), L.push(`✗ ${nAtt} fois « attendre » : du temps perdu`));
  if (s.done.indexOf('retex') >= 0 && s.done.indexOf('retex') < s.done.length - 2)
    L.push('½ Le retour d’expérience se fait plutôt à la fin de la crise.');
  if (sc.ty === 'laptop' && sc.chiffr && s.done.includes('cnil'))
    L.push(
      'Info : portable chiffré, clé non compromise → pas de risque, la notification CNIL n’était pas obligatoire (mais il faut documenter la violation en interne).'
    );
  L.push(
    `Bilan : ${Math.round(s.mach)} machine(s) touchée(s), ${fr(s.exfil, 1)} Go exfiltrés, crise close à H+${fr(sc.late + s.t, 1)}.`
  );
  return { score: (pts / max) * 100, L };
}
// Solution de référence (ordre recommandé)
function crRef(sc) {
  const n = sc.need,
    T = CR_TYPES[sc.ty];
  const order = [
    'qualif',
    T.cont,
    'nis',
    'preuves',
    'mdp',
    'eradiquer',
    'restaurer',
    'effacer',
    'rappel',
    'cnil',
    'pers',
    'assur',
    'plainte',
    'comm',
    'retex'
  ];
  return [...new Set(order)].filter(k => n[k]);
}
function crNet(sc, s) {
  const N = 16,
    bad = Math.min(N, Math.round(s.mach));
  let g = `<svg viewBox="0 0 300 150" class="crnet" role="img" aria-label="État du réseau">`;
  for (let i = 0; i < N; i++) {
    const x = 20 + (i % 8) * 36,
      y = 18 + Math.floor(i / 8) * 46,
      inf = i < bad;
    g += `<rect x="${x}" y="${y}" width="26" height="20" rx="3" fill="${inf ? '#e53935' : '#c8e6c9'}" stroke="#1d2b4f" stroke-width="1.6"/><rect x="${x + 9}" y="${y + 20}" width="8" height="5" fill="#1d2b4f"/>`;
  }
  const t = sc.late + s.t,
    bar = (lim, y, lab) =>
      `<text x="20" y="${y - 3}" font-size="10" font-weight="800" fill="currentColor">${lab} : H+${fr(t, 1)} / ${lim} h</text><rect x="20" y="${y}" width="260" height="8" rx="4" fill="#eceff1" stroke="#1d2b4f" stroke-width="1"/><rect x="20" y="${y}" width="${Math.min(260, (t / lim) * 260)}" height="8" rx="4" fill="${t > lim ? '#e53935' : '#ffcf1a'}"/>`;
  g += bar(72, 112, 'Délai RGPD');
  if (sc.nis) g += bar(24, 138, 'Alerte NIS2');
  return g + '</svg>';
}
function crPlay(sc, back) {
  const s = {
    t: 0,
    mach: sc.m0,
    exfil: 0,
    contained: CR_TYPES[sc.ty].m0 === 0 && CR_TYPES[sc.ty].sp === 0,
    ev: false,
    evLost: false,
    erad: false,
    restored: false,
    reinf: false,
    done: [],
    notif: {}
  };
  if (sc.ty === 'ddos' || sc.ty === 'laptop' || sc.ty === 'mail') s.contained = false;
  const log = [],
    again = () => crPlay(sc, back);
  const T = CR_TYPES[sc.ty];
  const brief = {
    ransom: `Lundi 7 h 40 : plusieurs serveurs affichent une demande de rançon. ${sc.m0} machines sont chiffrées et le chiffrement progresse.`,
    leak: 'Un chercheur en sécurité signale qu’un fichier de vos clients est en vente sur un forum. Les journaux montrent un transfert sortant en cours depuis un serveur.',
    account:
      'Des clients reçoivent des fausses factures envoyées depuis la boîte de la comptable. Son compte a été piraté.',
    ddos: 'Le site de commande en ligne est inaccessible : des millions de requêtes arrivent de partout.',
    laptop: `Un commercial a perdu son portable dans le train. ${sc.chiffr ? 'Le disque est chiffré et la clé n’était pas avec l’ordinateur.' : 'Le disque n’est PAS chiffré et il contient des fichiers clients.'}`,
    mail: 'Une assistante a envoyé le fichier des arrêts maladie du personnel à un fournisseur au lieu du service RH.'
  }[sc.ty];
  const draw = msg => {
    app.innerHTML = `<div class="wrap player" style="--c:#e53935"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><div class="alt"><b>${esc(sc.org)}</b><small>${esc(T.n)} · H+${fr(sc.late + s.t, 1)}</small></div></div>
  <div class="card"><p class="brief"><b>Briefing.</b> ${esc(brief)}${sc.late ? ` <b>L'événement est connu depuis ${sc.late} h</b> : l'horloge des notifications tourne déjà.` : ''}</p>
  <p style="font-weight:700;margin:6px 0">${sc.nis ? `Entité ${sc.nis === 1 ? 'essentielle' : 'importante'} au sens de NIS2.` : 'Pas soumis à NIS2.'} ${sc.perso ? 'Des données personnelles sont concernées' + (sc.high ? ', avec un risque élevé pour les personnes.' : '.') : 'Aucune donnée personnelle en jeu.'}</p>
  ${crNet(sc, s)}${msg ? `<div class="fb ko" style="margin-top:8px">${esc(msg)}</div>` : ''}</div>
  <h3 class="sec" style="font-size:22px">Que fais-tu maintenant ?</h3>
  <div class="qlist">${CR_ACT.filter(
    a => (!a[3] || a[3].includes(sc.ty)) && (a[0] === 'attendre' || !s.done.includes(a[0]))
  )
    .map(a => `<button data-a="${a[0]}">${esc(a[1])} <small>· ${fr(a[2], 1)} h</small></button>`)
    .join('')}</div>
  ${logH(log)}<div class="acts"><button class="btn y" id="fin" ${s.done.length ? '' : 'disabled'}>Clore la crise</button></div><div id="res"></div></div>`;
    $('#quit').onclick = () => go(back);
    $$('[data-a]').forEach(
      b =>
        (b.onclick = () => {
          const m = crStep(sc, s, b.dataset.a);
          log.push(
            `H+${fr(sc.late + s.t, 1)} · ${CR_ACT.find(x => x[0] === b.dataset.a)[1]}${m ? ' — ' + m : ''}`
          );
          draw(m);
        })
    );
    $('#fin').onclick = () => {
      const r = crScore(sc, s);
      atelSave('crise', sc.id, r.score);
      $$('[data-a]').forEach(b => (b.disabled = true));
      atelResult(
        $('#res'),
        r.score,
        r.L,
        `ordre conseillé : ${crRef(sc)
          .map(k => CR_ACT.find(x => x[0] === k)[1].toLowerCase())
          .join(' → ')}.`,
        again,
        back
      );
    };
  };
  draw();
}
atelReg('crise', {
  n: 'Cellule de crise',
  s: `${CR_SC.length} incidents chronométrés : confiner, notifier, rétablir`,
  ic: 'siren',
  mods: ['incidents', 'smsi'],
  go: back =>
    atelHome('crise', back, {
      title: 'Cellule de crise',
      c: '#e53935',
      ic: 'siren',
      intro:
        'Chaque action prend du temps. Tant que tu n’as pas confiné, l’attaque progresse. Les notifications sont jugées sur l’horloge : 72 h pour la CNIL, 24 h pour l’alerte précoce NIS2.',
      list: CR_SC,
      open: crPlay
    })
});
