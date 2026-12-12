/**
 * Atelier sauvegardes et continuité
 *
 * Moteur : selon la stratégie choisie (fréquence, copies, immuabilité, rétention, site de secours), un sinistre
 * est simulé. On calcule quelles copies survivent, la perte de données réelle (comparée au RPO), la durée de
 * reprise réelle (comparée au RTO) et le coût mensuel (comparé au budget). Un solveur prouve chaque scénario.
 */

const PC_FREQ = [
  [24, 'Toutes les 24 h', 1],
  [12, 'Toutes les 12 h', 1.3],
  [4, 'Toutes les 4 h', 1.8],
  [1, 'Toutes les heures', 2.6],
  [0.25, 'Réplication continue (15 min)', 4]
];
const PC_RET = [
  [7, '7 jours', 1],
  [30, '30 jours', 1.6],
  [90, '90 jours', 2.4]
];
// Copies possibles : id, libellé, coût €/To/mois, débit de restauration Go/h, en ligne ?, sur site ?
const PC_COP = {
  nas: ['Copie sur un NAS du site', 15, 1000, true, true],
  cloud: ['Copie dans le cloud', 25, 300, true, false],
  off: ['Copie hors ligne (disques déconnectés)', 20, 500, false, null]
};
const PC_EVT = {
  ransom: [
    'Rançongiciel',
    'Le rançongiciel chiffre tout ce qui est joignable en ligne : serveur, NAS, copies cloud non immuables.'
  ],
  fire: [
    'Incendie du site',
    'Le bâtiment est détruit : serveur et tout ce qui est stocké sur place sont perdus.'
  ],
  corrupt: [
    'Corruption silencieuse',
    'Un bug corrompt les données depuis plusieurs jours sans que personne ne le voie : les copies récentes sont corrompues aussi.'
  ],
  disk: ['Panne du serveur', 'Les disques du serveur principal lâchent. Le reste fonctionne.']
};
const PC_SYS = [
  ['ERP de production', 2, 4, 24, 'Usine Agrolac'],
  ['Dossier patient informatisé', 4, 1, 8, 'Clinique Saint-Roch'],
  ['Site de vente en ligne', 1, 1, 4, 'Boutique Mélo'],
  ['Serveur de fichiers', 3, 24, 48, 'Cabinet Durand'],
  ['Paie et RH', 0.5, 24, 72, 'Mairie de Valbrune'],
  ['Plateforme SaaS Factulo', 6, 0.25, 4, 'Éditeur Factulo'],
  ['Comptabilité', 1, 12, 24, 'Mutuelle Horizon'],
  ['Messagerie', 2, 4, 12, 'Transports Rival'],
  ['Base de recherche', 8, 24, 72, 'Laboratoire Biolys'],
  ['Extranet élèves', 1.5, 12, 48, 'École ESTA']
];
// [système, volume To, RPO h, RTO h, organisme]
function pcCost(sc, c) {
  const fq = PC_FREQ.find(f => f[0] === c.freq)[2],
    rt = PC_RET.find(r => r[0] === c.ret)[2];
  let e = 0;
  ['nas', 'cloud', 'off'].forEach(k => c[k] && (e += PC_COP[k][1] * sc.vol * fq * rt));
  if (c.cloud && c.immu) e += 8 * sc.vol * rt;
  if (c.off && c.offLoc === 'hors') e += 60;
  if (c.site) e += 400 + 40 * sc.vol;
  return Math.round(e);
}
// Simulation du sinistre
function pcSim(sc, c) {
  const L = [],
    surv = [];
  const copies = ['nas', 'cloud', 'off'].filter(k => c[k]);
  if (!copies.length)
    return { ok: false, lost: Infinity, rto: Infinity, L: ['Aucune copie : tout est perdu.'], surv };
  copies.forEach(k => {
    let alive = true,
      why = '';
    const online = k === 'cloud' ? !c.immu : PC_COP[k][3];
    const onsite = k === 'off' ? c.offLoc === 'site' : PC_COP[k][4];
    if (sc.evt === 'ransom' && online)
      ((alive = false), (why = 'joignable en ligne, chiffrée par le rançongiciel'));
    if (sc.evt === 'fire' && onsite) ((alive = false), (why = 'stockée sur le site détruit'));
    if (sc.evt === 'corrupt' && c.ret <= sc.dwell)
      ((alive = false),
        (why = `rétention de ${c.ret} j < corruption depuis ${sc.dwell} j : toutes les versions sont corrompues`));
    L.push(
      `${alive ? '✓' : '✗'} ${PC_COP[k][0]}${c.cloud && k === 'cloud' && c.immu ? ' (immuable)' : ''}${alive ? ' survit' : ' : ' + why}`
    );
    if (alive) surv.push(k);
  });
  if (!surv.length)
    return { ok: false, lost: Infinity, rto: Infinity, L: [...L, 'Aucune copie exploitable.'], surv };
  // Perte : copie hors ligne = 1 jeu par jour au mieux ; autres = fréquence choisie ; corruption = durée de la corruption
  const lag = k => (k === 'off' ? Math.max(24, c.freq) : c.freq);
  const best = surv.reduce((a, k) => (lag(k) < lag(a) ? k : a), surv[0]);
  let lost = lag(best);
  if (sc.evt === 'corrupt') lost = sc.dwell * 24 + lag(best);
  // Reprise : rachat de matériel si site détruit sans secours, ou panne sans secours
  const fastest = surv.reduce((a, k) => (PC_COP[k][2] > PC_COP[a][2] ? k : a), surv[0]);
  const hw = c.site ? 1 : sc.evt === 'fire' ? 72 : sc.evt === 'disk' ? 24 : 2;
  const rest = (sc.vol * 1000) / PC_COP[fastest][2];
  const rto = hw + rest + 1;
  L.push(
    `Données perdues : ${fr(lost, 2)} h (RPO exigé ${sc.rpo} h). Reprise : ${fr(hw, 1)} h de remise en route + ${fr(rest, 1)} h de restauration depuis « ${PC_COP[fastest][0].toLowerCase()} » + 1 h de vérification = ${fr(rto, 1)} h (RTO exigé ${sc.rto} h).`
  );
  return { ok: lost <= sc.rpo && rto <= sc.rto, lost, rto, L, surv };
}
function pcAll() {
  const out = [];
  for (const f of PC_FREQ)
    for (const r of PC_RET)
      for (let m = 1; m < 8; m++)
        for (const immu of [false, true])
          for (const offLoc of ['site', 'hors'])
            for (const site of [false, true]) {
              const c = {
                freq: f[0],
                ret: r[0],
                nas: !!(m & 1),
                cloud: !!(m & 2),
                off: !!(m & 4),
                immu,
                offLoc,
                site
              };
              if (!c.cloud && immu) continue;
              if (!c.off && offLoc === 'hors') continue;
              out.push(c);
            }
  return out;
}
function pcSolve(sc) {
  let best = null;
  for (const c of pcAll()) {
    if (!pcSim(sc, c).ok) continue;
    const k = pcCost(sc, c);
    if (!best || k < best.cost) best = { c, cost: k };
  }
  return best;
}
const PC_SC = withSeed(2704, () => {
  const L = [],
    evs = ['disk', 'ransom', 'fire', 'corrupt'];
  let i = 0;
  for (const s of PC_SYS)
    for (let k = 0; k < 3; k++) {
      const lvl = Math.min(3, Math.floor(i / 7.5));
      let sc = null,
        sol = null;
      // on essaie les sinistres dans l'ordre jusqu'à trouver un scénario faisable
      for (let e = 0; e < 4 && !sol; e++) {
        const evt = evs[(i + k + e) % 4];
        sc = {
          id: 'pc' + i,
          sys: s[0],
          vol: s[1],
          rpo: s[2],
          rto: s[3],
          org: s[4],
          evt,
          dwell: evt === 'corrupt' ? pick([3, 10, 20, 45]) : 0,
          lvl
        };
        if (evt === 'corrupt') sc.rpo = Math.max(sc.rpo, sc.dwell * 24 + 24);
        if (evt === 'fire') sc.rto = Math.max(sc.rto, Math.ceil((sc.vol * 1000) / 500 + 3));
        sol = pcSolve(sc);
      }
      i++;
      if (!sol) continue;
      sc.budget = Math.ceil((sol.cost * [1.7, 1.35, 1.15, 1.02][lvl]) / 10) * 10;
      sc.t = `${s[4]} · ${s[0]}`;
      sc.d = `${PC_EVT[sc.evt][0].toLowerCase()} · RPO ${sc.rpo} h, RTO ${sc.rto} h`;
      L.push(sc);
    }
  return L;
});
function pcTimeline(sc, c, sim) {
  const W = 320,
    H = 120,
    span = 72,
    x = h => 20 + ((span - h) / span) * (W - 40);
  let s = `<svg viewBox="0 0 ${W} ${H}" class="pctl" role="img" aria-label="Frise des sauvegardes"><line x1="20" y1="100" x2="${W - 20}" y2="100" stroke="currentColor" stroke-width="2"/>`;
  [0, 24, 48, 72].forEach(
    h =>
      (s += `<text x="${x(h)}" y="116" font-size="9" text-anchor="middle" fill="currentColor">${h ? '−' + h + ' h' : 'sinistre'}</text>`)
  );
  const rows = [
    ['nas', 30],
    ['cloud', 52],
    ['off', 74]
  ];
  rows.forEach(([k, y]) => {
    if (!c[k]) return;
    const step = k === 'off' ? Math.max(24, c.freq) : c.freq,
      alive = sim.surv.includes(k);
    s += `<text x="${W - 18}" y="${y + 4}" font-size="9" text-anchor="end" font-weight="800" fill="currentColor">${k === 'nas' ? 'NAS' : k === 'cloud' ? 'Cloud' : 'Hors ligne'}</text>`;
    for (let h = 0; h <= span; h += Math.max(step, 1))
      s += `<circle cx="${x(h)}" cy="${y}" r="${step < 1 ? 1.5 : 3.5}" fill="${alive ? '#2e7d32' : '#e53935'}"/>`;
  });
  if (isFinite(sim.lost) && sim.lost <= span)
    s += `<rect x="${x(Math.min(span, sim.lost))}" y="20" width="${x(0) - x(Math.min(span, sim.lost))}" height="64" fill="#e53935" opacity=".12"/>`;
  s += `<line x1="${x(0)}" y1="14" x2="${x(0)}" y2="100" stroke="#e53935" stroke-width="2.5"/>`;
  return s + '</svg>';
}
function pcPlay(sc, back) {
  const c = {
      freq: 24,
      ret: 7,
      nas: false,
      cloud: false,
      off: false,
      immu: false,
      offLoc: 'site',
      site: false
    },
    log = [],
    again = () => pcPlay(sc, back);
  let sim = null;
  const draw = () => {
    const cost = pcCost(sc, c);
    const opt = (k, v, lab) =>
      `<button class="chip${c[k] === v ? ' on' : ''}" data-k="${k}" data-v="${v}">${esc(lab)}</button>`;
    app.innerHTML = `<div class="wrap player" style="--c:#0277bd"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><div class="alt"><b>${esc(sc.org)}</b><small>${LVL[sc.lvl]} · ${esc(sc.sys)} (${fr(sc.vol)} To)</small></div></div>
  <div class="card"><p class="brief"><b>Briefing.</b> Le BIA fixe pour « ${esc(sc.sys)} » un <b>RPO de ${sc.rpo} h</b> et un <b>RTO de ${sc.rto} h</b>. Budget : <b>${sc.budget} € par mois</b>. Choisis la stratégie de sauvegarde, puis lance la simulation : un sinistre surprise va frapper.</p>
  <div class="rkbud"><span>Coût : <b style="color:${cost > sc.budget ? 'var(--ko)' : 'inherit'}">${cost} €</b> / ${sc.budget} € par mois</span><span class="bar"><i style="width:${Math.min(100, (cost / sc.budget) * 100)}%;background:${cost > sc.budget ? 'var(--ko)' : 'var(--ok)'}"></i></span></div>
  ${sim ? pcTimeline(sc, c, sim) : ''}</div>
  <p class="mlab">Fréquence</p><div class="chips">${PC_FREQ.map(f => opt('freq', f[0], f[1])).join('')}</div>
  <p class="mlab">Copies</p><div class="chips">${['nas', 'cloud', 'off'].map(k => `<button class="chip${c[k] ? ' on' : ''}" data-k="${k}" data-v="${!c[k]}">${c[k] ? '✓ ' : '+ '}${esc(PC_COP[k][0])}</button>`).join('')}</div>
  ${c.cloud ? `<p class="mlab">Copie cloud</p><div class="chips">${opt('immu', false, 'Modifiable')}${opt('immu', true, 'Immuable (verrouillée)')}</div>` : ''}
  ${c.off ? `<p class="mlab">Disques hors ligne rangés…</p><div class="chips">${opt('offLoc', 'site', 'dans un coffre sur le site')}${opt('offLoc', 'hors', 'hors site (navette hebdo)')}</div>` : ''}
  <p class="mlab">Rétention</p><div class="chips">${PC_RET.map(r => opt('ret', r[0], r[1])).join('')}</div>
  <p class="mlab">Site de secours</p><div class="chips">${opt('site', false, 'Non')}${opt('site', true, 'Oui, serveurs prêts ailleurs')}</div>
  ${logH(log)}<div class="acts"><button class="btn y" id="sim">Lancer la simulation</button></div><div id="res"></div></div>`;
    $('#quit').onclick = () => go(back);
    $$('[data-k]').forEach(
      b =>
        (b.onclick = () => {
          const k = b.dataset.k,
            v = b.dataset.v;
          c[k] = v === 'true' ? true : v === 'false' ? false : isNaN(+v) ? v : +v;
          if (['nas', 'cloud', 'off'].includes(k)) c[k] = v === 'true';
          log.push(
            `${k === 'freq' ? 'Fréquence' : k === 'ret' ? 'Rétention' : k === 'site' ? 'Site de secours' : k === 'immu' ? 'Immuabilité' : k === 'offLoc' ? 'Rangement hors ligne' : PC_COP[k][0]} : ${b.textContent.replace(/^[✓+] /, '')}`
          );
          sim = null;
          const y = scrollY;
          draw();
          scrollTo(0, y);
        })
    );
    $('#sim').onclick = () => {
      sim = pcSim(sc, c);
      const cost = pcCost(sc, c),
        sol = pcSolve(sc);
      const lines = [
        `<b>Sinistre : ${PC_EVT[sc.evt][0]}</b>. ${esc(PC_EVT[sc.evt][1])}${sc.dwell ? ` (depuis ${sc.dwell} jours)` : ''}`,
        ...sim.L.map(esc)
      ];
      if (cost > sc.budget) lines.push(`✗ Budget dépassé : ${cost} € pour ${sc.budget} €.`);
      const okAll = sim.ok && cost <= sc.budget;
      const score = okAll
        ? cost === sol.cost
          ? 100
          : 75 + 25 * Math.max(0, (sc.budget - cost) / Math.max(1, sc.budget - sol.cost))
        : sim.ok
          ? 50
          : isFinite(sim.lost)
            ? 30
            : 0;
      const sd = sol.c;
      const ref = `stratégie la moins chère qui tient (${sol.cost} €/mois) : ${PC_FREQ.find(f => f[0] === sd.freq)[1].toLowerCase()}, ${[
        'nas',
        'cloud',
        'off'
      ]
        .filter(k => sd[k])
        .map(
          k =>
            PC_COP[k][0].toLowerCase() +
            (k === 'cloud' && sd.immu ? ' immuable' : '') +
            (k === 'off' ? (sd.offLoc === 'hors' ? ' stockée hors site' : ' sur site') : '')
        )
        .join(
          ' + '
        )}, rétention ${sd.ret} j${sd.site ? ', site de secours' : ''}. Règle 3-2-1-1-0 : plusieurs copies, dont une hors site et une hors ligne ou immuable, et des restaurations testées.`;
      atelSave('pca', sc.id, score);
      draw();
      atelResult($('#res'), score, lines, ref, again, back);
    };
  };
  draw();
}
atelReg('pca', {
  n: 'Atelier sauvegardes et continuité',
  s: `${PC_SC.length} systèmes : RPO, RTO, sinistre simulé`,
  ic: 'backup',
  mods: ['incidents', 'atech'],
  go: back =>
    atelHome('pca', back, {
      title: 'Atelier sauvegardes et continuité',
      c: '#0277bd',
      ic: 'backup',
      intro:
        'Choisis fréquence, copies, immuabilité, rétention et site de secours. Un sinistre est simulé : le moteur calcule ce qui survit, la perte de données (RPO) et le temps de reprise (RTO).',
      list: PC_SC,
      open: pcPlay
    })
});
