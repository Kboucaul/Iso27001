/**
 * Atelier analyse de risques
 *
 * Moteur : chaque risque a une vraisemblance et une gravité (1 à 4). Les mesures choisies baissent l'une ou
 * l'autre ; l'assurance baisse la gravité des risques financiers « partagés ». Le résiduel est calculé, comparé
 * au seuil d'acceptation, et le coût total au budget. Un solveur trouve la solution la moins chère.
 */

const RK_LIB = {
  ransom: { t: 'Rançongiciel qui chiffre les serveurs', v: 3, g: 4, fin: 1 },
  phish: { t: "Vol d'identifiants par hameçonnage", v: 4, g: 3 },
  leak: { t: 'Fuite du fichier clients par un salarié', v: 2, g: 3, fin: 1 },
  laptop: { t: "Vol d'un portable non chiffré", v: 3, g: 2 },
  ddos: { t: 'Déni de service sur le site web', v: 2, g: 3, fin: 1 },
  fire: { t: 'Incendie de la salle serveur', v: 1, g: 4, fin: 1 },
  host: { t: "Défaillance de l'hébergeur", v: 2, g: 3, fin: 1 },
  vuln: { t: 'Faille non corrigée sur le VPN exploitée', v: 3, g: 4 },
  fraud: { t: 'Fraude interne au paiement fournisseur', v: 2, g: 3, fin: 1 },
  mail: { t: 'Courriel sensible envoyé au mauvais destinataire', v: 4, g: 2 },
  usb: { t: 'Clé USB infectée branchée sur un poste', v: 2, g: 2 },
  cards: {
    t: 'Vol des numéros de carte stockés en base',
    v: 2,
    g: 4,
    fin: 1,
    ev: 30,
    evT: 'ne plus stocker les cartes (paiement externalisé)'
  },
  extranet: {
    t: 'Piratage du vieil extranet partenaires',
    v: 3,
    g: 3,
    ev: 15,
    evT: "fermer l'extranet (peu utilisé)"
  },
  shadow: { t: 'Données de travail sur un cloud personnel', v: 3, g: 2 }
};
// [id, nom, réf Annexe A, coût k€/an, effets {risque: [baisse V, baisse G]}]
const MS_LIB = [
  ['bkp', 'Sauvegardes hors ligne testées', '8.13', 12, { ransom: [0, 2], fire: [0, 1], host: [0, 1] }],
  ['edr', 'EDR sur tous les postes et serveurs', '8.7', 15, { ransom: [1, 0], usb: [1, 0], phish: [1, 0] }],
  ['mfa', 'Authentification multifacteur', '8.5', 6, { phish: [2, 0], vuln: [1, 0] }],
  [
    'aware',
    'Programme de sensibilisation',
    '6.3',
    5,
    { phish: [1, 0], mail: [1, 0], usb: [1, 0], shadow: [1, 0], leak: [1, 0] }
  ],
  ['patch', 'Gestion des correctifs sous 15 jours', '8.8', 8, { vuln: [2, 0], ransom: [1, 0] }],
  ['dlp', 'Prévention de la fuite de données', '8.12', 18, { leak: [1, 1], mail: [2, 0], shadow: [1, 0] }],
  ['crypto', 'Chiffrement des disques des portables', '8.24', 4, { laptop: [0, 1] }],
  ['sod', 'Séparation saisie / validation des paiements', '5.3', 3, { fraud: [2, 0] }],
  ['site', 'Site de secours et redondance', '8.14', 25, { fire: [0, 2], host: [0, 1], ddos: [0, 1] }],
  ['addos', 'Service anti-DDoS', '8.20', 10, { ddos: [1, 1] }],
  ['supp', 'Clauses et suivi de l’hébergeur', '5.20', 2, { host: [1, 0] }],
  ['feu', 'Détection et extinction automatique', '7.5', 9, { fire: [0, 2] }],
  ['revue', 'Revue trimestrielle des droits', '5.18', 3, { leak: [1, 0], fraud: [1, 0], extranet: [1, 0] }],
  ['seg', 'Cloisonnement du réseau', '8.22', 7, { ransom: [0, 1], vuln: [0, 1], extranet: [0, 1] }],
  ['web', 'Filtrage web', '8.23', 4, { phish: [1, 0], shadow: [1, 0] }]
];
const ASSUR = 8; // assurance cyber, k€/an
const RK_ORGS = [
  ['Clinique Saint-Roch', ['ransom', 'phish', 'leak', 'fire', 'vuln', 'mail', 'usb']],
  ['Boutique en ligne Mélo', ['cards', 'ddos', 'phish', 'host', 'ransom', 'shadow']],
  ['Cabinet Durand Avocats', ['mail', 'laptop', 'phish', 'leak', 'ransom', 'shadow']],
  ['Mairie de Valbrune', ['ransom', 'phish', 'usb', 'extranet', 'mail', 'fire']],
  ['Usine Agrolac', ['ransom', 'vuln', 'fraud', 'fire', 'usb', 'extranet']],
  ['Éditeur SaaS Factulo', ['host', 'vuln', 'ddos', 'leak', 'phish', 'ransom', 'cards']],
  ['Mutuelle Horizon', ['leak', 'phish', 'fraud', 'mail', 'ransom', 'laptop']],
  ['Transports Rival', ['ransom', 'laptop', 'fraud', 'phish', 'host', 'usb']],
  ['École d’ingénieurs ESTA', ['phish', 'shadow', 'extranet', 'ransom', 'laptop', 'ddos']],
  ['Agence de com Pixel', ['shadow', 'laptop', 'phish', 'mail', 'host', 'ransom']]
];
// Calcul du résiduel d'un risque selon les mesures et la décision
function rkRes(r, sel, dec) {
  let v = r.v,
    g = r.g;
  for (const m of MS_LIB) if (sel.has(m[0]) && m[4][r.k]) ((v -= m[4][r.k][0]), (g -= m[4][r.k][1]));
  v = Math.max(1, v);
  g = Math.max(1, g);
  if (dec === 'part' && r.fin) g = Math.max(1, g - 1);
  if (dec === 'evit') return { v: 0, g: 0, n: 0 };
  return { v, g, n: v * g };
}
const rkTouched = (r, sel) => MS_LIB.some(m => sel.has(m[0]) && m[4][r.k]);
// Évalue une proposition : renvoie coût, validité et explications par risque
function rkEval(sc, sel, decs) {
  let cost = [...sel].reduce((a, id) => a + MS_LIB.find(m => m[0] === id)[3], 0);
  const out = [];
  if (sc.risks.some((r, i) => decs[i] === 'part')) cost += ASSUR;
  sc.risks.forEach((r, i) => {
    const d = decs[i],
      res = rkRes(r, sel, d),
      ini = r.v * r.g;
    let ok = true,
      why = '';
    if (!d) ((ok = false), (why = 'aucune décision'));
    else if (d === 'acc') {
      ok = ini <= sc.seuil;
      why = ok
        ? `acceptable d'emblée (${ini} ≤ ${sc.seuil})`
        : `accepter un risque de niveau ${ini} > ${sc.seuil} sort des critères d'acceptation`;
    } else if (d === 'red') {
      ok = rkTouched(r, sel) && res.n <= sc.seuil;
      why = !rkTouched(r, sel)
        ? 'aucune mesure choisie ne réduit ce risque'
        : ok
          ? `résiduel ${res.v} × ${res.g} = ${res.n} ≤ ${sc.seuil}`
          : `résiduel ${res.v} × ${res.g} = ${res.n} > ${sc.seuil} : mesures insuffisantes`;
    } else if (d === 'part') {
      ok = !!r.fin && res.n <= sc.seuil;
      why = !r.fin
        ? "l'assurance ne couvre pas ce risque (pas de perte financière assurable)"
        : ok
          ? `assurance + mesures : résiduel ${res.n} ≤ ${sc.seuil} (la responsabilité reste à l'organisme)`
          : `même assuré, le résiduel ${res.n} dépasse ${sc.seuil}`;
    } else if (d === 'evit') {
      ok = !!r.ev;
      if (ok) cost += r.ev;
      why = ok
        ? `évité : ${r.evT} (manque à gagner ${r.ev} k€)`
        : "cette activité est indispensable : impossible de l'arrêter";
    }
    out.push({ ok, why, res, ini });
  });
  return { cost, out, okAll: out.every(o => o.ok), inBudget: cost <= sc.budget };
}
// Solveur : la solution valide la moins chère (sous-ensembles de mesures × décisions)
function rkSolve(sc) {
  const ids = sc.ms;
  let best = null;
  for (let mask = 0; mask < 1 << ids.length; mask++) {
    const sel = new Set(ids.filter((_, i) => mask & (1 << i)));
    for (const ins of [false, true]) {
      const decs = sc.risks.map(r => {
        const ini = r.v * r.g;
        if (ini <= sc.seuil) return 'acc';
        if (rkTouched(r, sel) && rkRes(r, sel, 'red').n <= sc.seuil) return 'red';
        if (ins && r.fin && rkRes(r, sel, 'part').n <= sc.seuil) return 'part';
        if (r.ev) return 'evit';
        return null;
      });
      if (decs.includes(null)) continue;
      if (ins && !decs.includes('part')) continue;
      const e = rkEval({ ...sc, budget: 1e9 }, sel, decs);
      if (e.okAll && (!best || e.cost < best.cost)) best = { sel, decs, cost: e.cost };
    }
  }
  return best;
}
// 30 scénarios générés une fois, toujours identiques (graine fixe)
const RK_SC = withSeed(2701, () => {
  const L = [];
  RK_ORGS.forEach(([org, pool], oi) => {
    [0, 1, 2].forEach(k => {
      const lvl = Math.min(3, Math.floor((oi * 3 + k) / 7.5));
      const n = [3, 4, 5, 6][lvl],
        rs = shuf(pool).slice(0, Math.min(n, pool.length));
      const risks = rs.map((id, i) => ({ k: id, id: 'R' + (i + 1), ...RK_LIB[id] }));
      // mesures proposées : utiles + 2 leurres
      const useful = MS_LIB.filter(m => rs.some(r => m[4][r])).map(m => m[0]);
      const lure = shuf(MS_LIB.filter(m => !useful.includes(m[0])).map(m => m[0])).slice(0, 2);
      const ms = shuf([...useful, ...lure]);
      const seuil = lvl >= 2 ? 4 : 6;
      if (!risks.some(r => r.v * r.g > seuil)) risks[0] = { k: 'ransom', id: 'R1', ...RK_LIB.ransom };
      const sc = { id: `rk${oi}-${k}`, org, lvl, risks, ms, seuil, budget: 1e9 };
      const sol = rkSolve(sc);
      if (!sol) return;
      sc.budget = Math.ceil(sol.cost * [1.6, 1.3, 1.12, 1][lvl]);
      sc.t = `${org} · ${risks.length} risques`;
      sc.d = `seuil ≤ ${seuil}, budget ${sc.budget} k€/an`;
      L.push(sc);
    });
  });
  return L;
});
// Matrice 4 × 4 en SVG avec les points des risques
function rkMatrix(sc, sel, decs) {
  const S0 = 54,
    col = n => (n <= 3 ? '#a5d6a7' : n <= 6 ? '#fff59d' : n <= 9 ? '#ffcc80' : '#ef9a9a');
  let s = `<svg viewBox="0 0 ${S0 * 4 + 44} ${S0 * 4 + 40}" class="rkmat" role="img" aria-label="Matrice des risques">`;
  for (let v = 1; v <= 4; v++)
    for (let g = 1; g <= 4; g++)
      s += `<rect x="${30 + (g - 1) * S0}" y="${(4 - v) * S0 + 4}" width="${S0}" height="${S0}" fill="${col(v * g)}" stroke="${v * g > sc.seuil ? '#1d2b4f' : '#fff'}" stroke-width="${v * g > sc.seuil ? 1.5 : 1}"/>`;
  s += `<text x="${30 + 2 * S0}" y="${S0 * 4 + 34}" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">Gravité →</text><text x="12" y="${2 * S0 + 4}" font-size="13" font-weight="800" fill="currentColor" transform="rotate(-90 12 ${2 * S0 + 4})" text-anchor="middle">Vraisemblance →</text>`;
  const cnt = {};
  sc.risks.forEach((r, i) => {
    const res = rkRes(r, sel, decs[i]);
    if (decs[i] === 'evit') return;
    const key = res.v + '-' + res.g,
      k = (cnt[key] = (cnt[key] || 0) + 1) - 1;
    const x = 30 + (res.g - 1) * S0 + 14 + (k % 3) * 14,
      y = (4 - res.v) * S0 + 18 + Math.floor(k / 3) * 16;
    s += `<g><circle cx="${x}" cy="${y}" r="8" fill="#1d2b4f"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">${r.id.slice(1)}</text></g>`;
  });
  return s + '</svg>';
}
const RK_DEC = [
  ['red', 'Réduire'],
  ['acc', 'Accepter'],
  ['part', 'Partager'],
  ['evit', 'Éviter']
];
function rkPlay(sc, back) {
  const sel = new Set(),
    decs = sc.risks.map(() => null),
    log = [];
  const again = () => rkPlay(sc, back);
  const draw = () => {
    const e = rkEval(sc, sel, decs);
    app.innerHTML = `<div class="wrap player" style="--c:#d32f2f"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><div class="alt"><b>${esc(sc.org)}</b><small>${LVL[sc.lvl]} · seuil d'acceptation ≤ ${sc.seuil}</small></div></div>
  <div class="card"><p class="brief"><b>Briefing.</b> Le comité de direction te confie le plan de traitement. Critère : tout risque de niveau supérieur à ${sc.seuil} doit être traité. Budget : <b>${sc.budget} k€ par an</b>. Choisis les mesures, puis une décision pour chaque risque.</p>
  <div class="rkgrid"><div>${rkMatrix(sc, sel, decs)}</div><div class="rkbud"><span>Coût : <b style="color:${e.cost > sc.budget ? 'var(--ko)' : 'inherit'}">${e.cost} k€</b> / ${sc.budget} k€</span><span class="bar"><i style="width:${Math.min(100, (e.cost / sc.budget) * 100)}%;background:${e.cost > sc.budget ? 'var(--ko)' : 'var(--ok)'}"></i></span><small>Assurance cyber : ${ASSUR} k€/an, comptée dès qu'un risque est « partagé ».</small></div></div></div>
  <h3 class="sec" style="font-size:22px">Les risques</h3>
  ${sc.risks
    .map((r, i) => {
      const res = rkRes(r, sel, decs[i]);
      return `<div class="note rkr"><b>${r.id} · ${esc(r.t)}</b><small>Initial ${r.v} × ${r.g} = <b>${r.v * r.g}</b> → résiduel <b>${decs[i] === 'evit' ? '0 (activité arrêtée)' : res.n}</b>${r.fin ? ' · assurable' : ''}${r.ev ? ' · activité arrêtable' : ''}</small>
     <div class="chips">${RK_DEC.map(([k, n]) => `<button class="chip${decs[i] === k ? ' on' : ''}" data-r="${i}" data-d="${k}">${n}</button>`).join('')}</div></div>`;
    })
    .join('')}
  <h3 class="sec" style="font-size:22px">Les mesures proposées</h3>
  <div class="mslist">${sc.ms
    .map(id => {
      const m = MS_LIB.find(x => x[0] === id);
      return `<label class="note msi"><input type="checkbox" data-m="${id}" ${sel.has(id) ? 'checked' : ''}><span><b>${esc(m[1])}</b><small>A.${m[2]} · ${m[3]} k€/an</small></span></label>`;
    })
    .join('')}</div>
  ${logH(log)}
  <div class="acts"><button class="btn y" id="val">Présenter au comité</button></div><div id="res"></div></div>`;
    $('#quit').onclick = () => go(back);
    $$('[data-m]').forEach(
      c =>
        (c.onchange = () => {
          const m = MS_LIB.find(x => x[0] === c.dataset.m);
          if (c.checked) sel.add(m[0]);
          else sel.delete(m[0]);
          log.push(`${c.checked ? 'Ajout' : 'Retrait'} : ${m[1]} (${m[3]} k€)`);
          const y = scrollY;
          draw();
          scrollTo(0, y);
        })
    );
    $$('[data-d]').forEach(
      b =>
        (b.onclick = () => {
          const i = +b.dataset.r;
          decs[i] = b.dataset.d;
          log.push(`${sc.risks[i].id} : ${RK_DEC.find(x => x[0] === b.dataset.d)[1].toLowerCase()}`);
          const y = scrollY;
          draw();
          scrollTo(0, y);
        })
    );
    $('#val').onclick = () => {
      const e = rkEval(sc, sel, decs),
        sol = rkSolve(sc);
      const nOk = e.out.filter(o => o.ok).length;
      let score =
        e.okAll && e.inBudget
          ? 70 + 30 * Math.max(0, Math.min(1, (sc.budget - e.cost) / Math.max(1, sc.budget - sol.cost)))
          : (50 * nOk) / sc.risks.length;
      if (e.okAll && e.inBudget && e.cost === sol.cost) score = 100;
      const lines = e.out.map((o, i) => `${o.ok ? '✓' : '✗'} <b>${sc.risks[i].id}</b> : ${esc(o.why)}`);
      if (!e.inBudget) lines.push(`✗ Budget dépassé : ${e.cost} k€ pour ${sc.budget} k€ autorisés.`);
      const ref = `solution la moins chère à ${sol.cost} k€ : ${[...sol.sel].map(id => MS_LIB.find(m => m[0] === id)[1]).join(', ') || 'aucune mesure'}${sol.decs.includes('part') ? ' + assurance cyber' : ''} ; décisions ${sol.decs.map((d, i) => sc.risks[i].id + ' ' + RK_DEC.find(x => x[0] === d)[1].toLowerCase()).join(', ')}. Le partage transfère une partie des pertes, jamais la responsabilité ; l'évitement supprime l'activité et son manque à gagner.`;
      atelSave('risk', sc.id, score);
      atelResult($('#res'), score, lines, ref, again, back);
    };
  };
  draw();
}
atelReg('risk', {
  n: 'Atelier analyse de risques',
  s: `${RK_SC.length} scénarios : matrice, budget, seuil d'acceptation`,
  ic: 'matrix',
  mods: ['risques', 'traitement'],
  go: back =>
    atelHome('risk', back, {
      title: 'Atelier analyse de risques',
      c: '#d32f2f',
      ic: 'matrix',
      intro:
        'Choisis les mesures et une option de traitement pour chaque risque. Le moteur calcule les niveaux résiduels sur la matrice, le coût et la conformité aux critères d’acceptation.',
      list: RK_SC,
      open: rkPlay
    })
});
