/**
 * Atelier Déclaration d'applicabilité
 *
 * Moteur : le contexte de l'organisme (développement, cloud, locaux, télétravail…), ses risques et ses
 * exigences légales déterminent, mesure par mesure, si l'inclusion est obligatoire et quelles justifications
 * sont recevables. Une exclusion n'est valable que si l'activité est absente ET qu'aucun risque ni texte ne
 * l'exige.
 */

const DA_FLAGS = {
  dev: ['Nous développons nos propres logiciels', 'Aucun développement logiciel dans le périmètre'],
  devext: ['Une partie du code est développée par un prestataire', 'Aucun développement externalisé'],
  cloud: ['Nous utilisons des services en nuage', "Aucun service en nuage n'est utilisé"],
  locaux: [
    'Nous avons des locaux et une salle serveur',
    'Aucun local : 100 % télétravail, tout est hébergé chez des tiers'
  ],
  tele: ['Le personnel télétravaille', 'Aucun télétravail : tout le monde travaille sur site']
};
// Mesures à décider : [id, condition (drapeau) ou null si toujours applicable]
const DA_CTL = [
  ['5.1', null],
  ['5.15', null],
  ['5.24', null],
  ['8.13', null],
  ['8.7', null],
  ['8.5', null],
  ['8.15', null],
  ['6.3', null],
  ['8.25', 'dev'],
  ['8.28', 'dev'],
  ['8.4', 'dev'],
  ['8.31', 'dev'],
  ['8.30', 'devext'],
  ['5.23', 'cloud'],
  ['7.1', 'locaux'],
  ['7.2', 'locaux'],
  ['7.4', 'locaux'],
  ['7.11', 'locaux'],
  ['7.12', 'locaux'],
  ['6.7', 'tele'],
  ['7.9', 'tele']
];
const DA_RISK = [
  ['Rançongiciel sur les serveurs et les postes', null, ['8.13', '8.7']],
  ["Vol d'identifiants par hameçonnage", null, ['8.5', '6.3']],
  ['Accès conservés par des salariés partis', null, ['5.15']],
  ['Faille de sécurité dans notre application', 'dev', ['8.25', '8.28', '8.31']],
  ['Vol du code source par un ancien développeur', 'dev', ['8.4']],
  ['Porte dérobée dans le code livré par le prestataire', 'devext', ['8.30']],
  ['Stockage cloud mal configuré et ouvert à tous', 'cloud', ['5.23']],
  ['Intrusion physique dans les bureaux', 'locaux', ['7.1', '7.2', '7.4']],
  ['Coupure électrique en salle serveur', 'locaux', ['7.11']],
  ['Câble réseau arraché lors de travaux', 'locaux', ['7.12']],
  ['Vol de portable chez un télétravailleur', 'tele', ['6.7', '7.9']]
];
const DA_LEG = [
  ['Contrat client : traçabilité des accès pendant 1 an', ['8.15']],
  ['NIS2 : gestion et notification des incidents', ['5.24']],
  ['Politique groupe : politique de sécurité approuvée', ['5.1']]
];
const DA_BAD = [
  'Trop coûteux pour cette année',
  "L'auditeur ne la contrôle jamais",
  'Nos concurrents ne l’appliquent pas'
];
const DA_ORGS = [
  'Start-up FinTrack',
  'PME Logistique Ouest',
  'Cabinet comptable Morel',
  'Éditeur Planéo',
  'Agence 100 % à distance Nomad',
  'Laboratoire Biolys',
  'Collectivité Pays d’Arve',
  'Industriel Métalor',
  'Centre de formation Skillia',
  'Courtier en assurance Garanta'
];
const DA_SC = withSeed(2702, () => {
  const L = [];
  for (let i = 0; i < 30; i++) {
    const lvl = Math.min(3, Math.floor(i / 7.5));
    const f = {};
    Object.keys(DA_FLAGS).forEach(k => (f[k] = Math.random() < 0.5));
    if (i % 5 === 4) ((f.locaux = false), (f.cloud = true));
    if (!f.locaux) f.tele = true; // sans locaux, tout le monde travaille à distance
    if (f.devext && !f.dev && Math.random() < 0.5) f.dev = true;
    const risks = shuf(DA_RISK.filter(r => !r[1] || f[r[1]])).slice(0, 3 + Math.min(lvl, 2));
    const legs = shuf(DA_LEG).slice(0, 1 + (lvl >= 2 ? 1 : 0));
    const always = shuf(DA_CTL.filter(c => !c[1])).slice(0, 3 + (lvl >= 1 ? 1 : 0));
    const cond = shuf(DA_CTL.filter(c => c[1])).slice(0, 4 + lvl * 2);
    const ctl = [...always, ...cond].sort(
      (a, b) => parseFloat(a[0]) - parseFloat(b[0]) || a[0].localeCompare(b[0], 'fr', { numeric: true })
    );
    const org = DA_ORGS[i % DA_ORGS.length];
    L.push({
      id: 'da' + i,
      org,
      lvl,
      f,
      risks,
      legs,
      ctl,
      t: `${org} · ${ctl.length} mesures`,
      d: `${risks.length} risques, ${legs.length} exigence(s)`
    });
  }
  return L;
});
// Justifications recevables pour chaque mesure (calculées)
function daTruth(sc, id) {
  const c = DA_CTL.find(x => x[0] === id),
    inc = [];
  sc.risks.forEach((r, i) => r[2].includes(id) && inc.push('r' + i));
  sc.legs.forEach((l, i) => l[1].includes(id) && inc.push('l' + i));
  if (!c[1]) inc.push('socle');
  else if (sc.f[c[1]]) inc.push('act:' + c[1]);
  const exclOK =
    c[1] && !sc.f[c[1]] && !sc.risks.some(r => r[2].includes(id)) && !sc.legs.some(l => l[1].includes(id));
  return { app: !exclOK, inc, exc: exclOK ? 'non:' + c[1] : null };
}
function daOptions(sc, app) {
  if (app)
    return [
      ...sc.risks.map((r, i) => ['r' + i, `Risque R${i + 1} : ${r[0]}`]),
      ...sc.legs.map((l, i) => ['l' + i, `Exigence : ${l[0]}`]),
      ['socle', 'Mesure socle exigée par notre politique'],
      ...Object.keys(DA_FLAGS).map(k => ['act:' + k, `Activité présente : ${DA_FLAGS[k][0].toLowerCase()}`])
    ];
  return [
    ...Object.keys(DA_FLAGS).map(k => ['non:' + k, DA_FLAGS[k][1]]),
    ...DA_BAD.map((b, i) => ['bad' + i, b])
  ];
}
function daGraph(sc, st) {
  const ctl = sc.ctl,
    H = Math.max(sc.risks.length, ctl.length) * 26 + 20;
  let s = `<svg viewBox="0 0 340 ${H}" class="dagraph" role="img" aria-label="Couverture des risques">`;
  const ry = i => 20 + i * ((H - 30) / Math.max(1, sc.risks.length - 1 || 1)),
    cy = i => 14 + i * 26;
  sc.risks.forEach((r, i) => {
    const cov = r[2].some(id => st[id] && st[id].a === 'app');
    r[2].forEach(id => {
      const j = ctl.findIndex(c => c[0] === id);
      if (j >= 0 && st[id] && st[id].a === 'app')
        s += `<path d="M64 ${ry(i)} C150 ${ry(i)} 170 ${cy(j)} 250 ${cy(j)}" fill="none" stroke="#2e7d32" stroke-width="2"/>`;
    });
    s += `<circle cx="40" cy="${ry(i)}" r="15" fill="${cov ? '#a5d6a7' : '#ef9a9a'}" stroke="#1d2b4f" stroke-width="2"/><text x="40" y="${ry(i) + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="#1d2b4f">R${i + 1}</text>`;
  });
  ctl.forEach((c, j) => {
    const a = st[c[0]] && st[c[0]].a;
    s += `<rect x="250" y="${cy(j) - 10}" width="80" height="20" rx="6" fill="${a === 'app' ? '#c8e6c9' : a === 'exc' ? '#eceff1' : '#fff'}" stroke="#1d2b4f" stroke-width="1.5"/><text x="290" y="${cy(j) + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="#1d2b4f">A.${c[0]}</text>`;
  });
  return s + '</svg>';
}
function daPlay(sc, back) {
  const st = {},
    log = [];
  const again = () => daPlay(sc, back);
  const draw = () => {
    app.innerHTML = `<div class="wrap player" style="--c:#ad1457"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><div class="alt"><b>${esc(sc.org)}</b><small>${LVL[sc.lvl]} · Déclaration d’applicabilité</small></div></div>
  <div class="card"><p class="brief"><b>Briefing.</b> Rédige la DdA pour ces mesures de l'Annexe A : applicable ou exclue, avec une justification recevable.</p>
  <ul class="corrl">${Object.keys(DA_FLAGS)
    .map(k => `<li>${esc(DA_FLAGS[k][sc.f[k] ? 0 : 1])}</li>`)
    .join('')}</ul>
  <p class="mlab">Risques retenus</p><ul class="corrl">${sc.risks.map((r, i) => `<li><b>R${i + 1}</b> ${esc(r[0])}</li>`).join('')}</ul>
  <p class="mlab">Exigences</p><ul class="corrl">${sc.legs.map(l => `<li>${esc(l[0])}</li>`).join('')}</ul>
  ${daGraph(sc, st)}<p style="font-size:13px;font-weight:700;color:var(--ink2);margin:0">Rouge : risque sans aucune mesure applicable reliée.</p></div>
  ${sc.ctl
    .map(([id]) => {
      const c = CTRL.find(x => x.id === id),
        s = st[id] || {};
      return `<div class="note dac"><b>A.${id} ${esc(c.n)}</b><div class="chips"><button class="chip${s.a === 'app' ? ' on' : ''}" data-c="${id}" data-a="app">Applicable</button><button class="chip${s.a === 'exc' ? ' on' : ''}" data-c="${id}" data-a="exc">Exclue</button></div>${
        s.a
          ? `<select data-j="${id}" aria-label="Justification"><option value="">Justification…</option>${daOptions(
              sc,
              s.a === 'app'
            )
              .map(([k, t]) => `<option value="${esc(k)}" ${s.j === k ? 'selected' : ''}>${esc(t)}</option>`)
              .join('')}</select>`
          : ''
      }</div>`;
    })
    .join('')}
  ${logH(log)}<div class="acts"><button class="btn y" id="val">Valider la DdA</button></div><div id="res"></div></div>`;
    $('#quit').onclick = () => go(back);
    const keep = () => {
      const y = scrollY;
      draw();
      scrollTo(0, y);
    };
    $$('[data-a]').forEach(
      b =>
        (b.onclick = () => {
          st[b.dataset.c] = { a: b.dataset.a, j: '' };
          log.push(`A.${b.dataset.c} : ${b.dataset.a === 'app' ? 'applicable' : 'exclue'}`);
          keep();
        })
    );
    $$('[data-j]').forEach(
      s =>
        (s.onchange = () => {
          st[s.dataset.j].j = s.value;
          keep();
        })
    );
    $('#val').onclick = () => {
      let pts = 0;
      const lines = sc.ctl.map(([id]) => {
        const t = daTruth(sc, id),
          s = st[id] || {},
          c = CTRL.find(x => x.id === id);
        const goodA = (s.a === 'app') === t.app && !!s.a,
          goodJ = goodA && (t.app ? t.inc.includes(s.j) : s.j === t.exc);
        pts += goodA ? (goodJ ? 1 : 0.5) : 0;
        const exp = t.app
          ? `applicable (${t.inc.map(k => (k[0] === 'r' ? 'R' + (+k.slice(1) + 1) : k[0] === 'l' ? 'exigence ' + sc.legs[+k.slice(1)][0].split(' :')[0] : k === 'socle' ? 'mesure socle' : 'activité présente')).join(', ')})`
          : `exclue : ${DA_FLAGS[t.exc.slice(4)][1].toLowerCase()}`;
        return `${goodJ ? '✓' : goodA ? '½' : '✗'} <b>A.${id}</b> ${esc(c.n)} → ${esc(exp)}`;
      });
      const score = (pts / sc.ctl.length) * 100;
      atelSave('dda', sc.id, score);
      atelResult(
        $('#res'),
        score,
        lines,
        'une exclusion se fonde sur un fait (l’activité n’existe pas dans le périmètre) ET sur l’absence de risque ou d’exigence qui la rendrait nécessaire. « Trop cher » n’est jamais une justification. Chaque mesure retenue se relie à un risque, une exigence ou un socle assumé.',
        again,
        back
      );
    };
  };
  draw();
}
atelReg('dda', {
  n: 'Atelier Déclaration d’applicabilité',
  s: `${DA_SC.length} organismes : inclure, exclure, justifier`,
  ic: 'check',
  mods: ['traitement', 'aorg', 'atech'],
  go: back =>
    atelHome('dda', back, {
      title: 'Atelier Déclaration d’applicabilité',
      c: '#ad1457',
      ic: 'check',
      intro:
        'Pour chaque organisme, décide si chaque mesure est applicable ou exclue et choisis la justification. Le moteur la vérifie à partir du contexte, des risques et des exigences.',
      list: DA_SC,
      open: daPlay
    })
});
