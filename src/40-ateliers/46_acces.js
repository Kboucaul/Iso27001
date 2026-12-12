/**
 * Atelier revue des droits d'accès
 *
 * Moteur : chaque poste a des droits autorisés et des droits indispensables. Le moteur calcule en direct les
 * anomalies : départs encore actifs, comptes génériques, droits en trop, conflits de séparation des tâches,
 * comptes à privilèges sans MFA, et les droits indispensables retirés par erreur.
 */

const AC_R = {
  saisie: ['Saisie fournisseurs', 'SF'],
  paie: ['Validation des paiements', 'VP'],
  rh: ['Dossiers RH', 'RH'],
  crm: ['CRM clients', 'CRM'],
  dir: ['Partage Direction', 'DIR'],
  dev: ['Dépôt de code', 'DEV'],
  prod: ['Mise en production', 'PRD'],
  adm: ['Admin du domaine', 'ADM'],
  sav: ['Admin des sauvegardes', 'SAV'],
  vpn: ['Accès VPN', 'VPN']
};
const AC_PRIV = ['adm', 'sav', 'prod'];
const AC_SOD = [
  ['saisie', 'paie', 'créer un fournisseur et payer ce fournisseur'],
  ['dev', 'prod', 'écrire du code et le mettre seul en production'],
  ['adm', 'sav', 'administrer le domaine et pouvoir effacer les sauvegardes']
];
// poste : [droits autorisés, droits indispensables]
const AC_POSTE = {
  Comptable: [['saisie', 'vpn'], ['saisie']],
  Trésorier: [['paie', 'vpn'], ['paie']],
  'Gestionnaire RH': [['rh', 'vpn'], ['rh']],
  Commercial: [
    ['crm', 'vpn'],
    ['crm', 'vpn']
  ],
  'Administrateur système': [['adm', 'vpn'], ['adm']],
  'Responsable sauvegardes': [['sav', 'vpn'], ['sav']],
  Développeur: [['dev', 'vpn'], ['dev']],
  'Responsable exploitation': [['prod', 'vpn'], ['prod']],
  Directeur: [['dir', 'crm', 'vpn'], ['dir']],
  'Assistant de direction': [['dir'], ['dir']]
};
const AC_NOMS = [
  'Alice Martin',
  'Bruno Petit',
  'Chloé Garnier',
  'David Roux',
  'Emma Faure',
  'Farid Benali',
  'Gaëlle Morel',
  'Hugo Lambert',
  'Inès Caron',
  'Julien Perrin',
  'Karima Haddad',
  'Louis Mercier',
  'Manon Blanc',
  'Nicolas Fabre',
  'Océane Girard',
  'Pierre Lemoine',
  'Quentin Royer',
  'Rose Aubert'
];
const AC_SC = withSeed(2705, () => {
  const L = [],
    postes = Object.keys(AC_POSTE);
  for (let i = 0; i < 30; i++) {
    const lvl = Math.min(3, Math.floor(i / 7.5)),
      n = 5 + lvl * 2;
    const names = shuf(AC_NOMS).slice(0, n);
    const users = names.map((nm, k) => {
      const p = postes[(k + i) % postes.length];
      return {
        nm,
        p,
        act: true,
        on: true,
        mfa: AC_POSTE[p][0].some(r => AC_PRIV.includes(r)) || Math.random() < 0.5,
        r: [...AC_POSTE[p][0]],
        gen: false
      };
    });
    // anomalies injectées
    const nA = 2 + lvl,
      kinds = shuf(['parti', 'trop', 'sod', 'mfa', 'gen', 'trop', 'sod', 'parti']).slice(0, nA);
    kinds.forEach((kd, j) => {
      const u = users[(j * 3 + i) % users.length];
      if (kd === 'parti')
        ((u.act = false), (u.quit = `${ri(1, 28)}/${String(ri(1, 9)).padStart(2, '0')}/2026`));
      if (kd === 'trop') {
        const extra = pick(Object.keys(AC_R).filter(r => !u.r.includes(r) && !AC_PRIV.includes(r)));
        if (extra) u.r.push(extra);
      }
      if (kd === 'sod') {
        const pair =
          AC_SOD.find(pp => u.r.includes(pp[0]) && !u.r.includes(pp[1])) ||
          AC_SOD.find(pp => u.r.includes(pp[1]) && !u.r.includes(pp[0]));
        if (pair) u.r.push(u.r.includes(pair[0]) ? pair[1] : pair[0]);
        else u.r.push('paie', 'saisie');
        u.r = [...new Set(u.r)];
      }
      if (kd === 'mfa') {
        if (!u.r.some(r => AC_PRIV.includes(r))) u.r.push('adm');
        u.mfa = false;
      }
    });
    if (kinds.includes('gen'))
      users.push({
        nm: pick(['admin_temp', 'stagiaire2023', 'compta_partage']),
        p: 'Compte générique',
        act: true,
        on: true,
        mfa: false,
        r: ['vpn', pick(['dir', 'crm', 'saisie'])],
        gen: true
      });
    const cols = Object.keys(AC_R).filter(r =>
      users.some(u => u.r.includes(r) || (AC_POSTE[u.p] && AC_POSTE[u.p][0].includes(r)))
    );
    L.push({
      id: 'ac' + i,
      lvl,
      users,
      cols,
      org: [
        'PME Logistique Ouest',
        'Mutuelle Horizon',
        'Éditeur Factulo',
        'Mairie de Valbrune',
        'Usine Agrolac'
      ][i % 5],
      t: `Revue n° ${i + 1} · ${users.length} comptes`,
      d: `${['PME Logistique Ouest', 'Mutuelle Horizon', 'Éditeur Factulo', 'Mairie de Valbrune', 'Usine Agrolac'][i % 5]}`
    });
  }
  return L;
});
// Anomalies calculées à partir de l'état
function acCheck(U) {
  const out = [];
  U.forEach(u => {
    const has = r => u.r.includes(r);
    if (u.gen && u.on) out.push([u.nm, 'compte générique actif : un compte = une personne (5.16)']);
    if (!u.act && (u.on || u.r.length))
      out.push([
        u.nm,
        `parti le ${u.quit} mais compte ${u.on ? 'actif' : 'avec des droits'} : désactiver et retirer les droits (5.18)`
      ]);
    if (u.act && !u.gen) {
      const [allow, need] = AC_POSTE[u.p];
      u.r
        .filter(r => !allow.includes(r))
        .forEach(r =>
          out.push([u.nm, `droit en trop pour un ${u.p.toLowerCase()} : ${AC_R[r][0]} (moindre privilège)`])
        );
      need
        .filter(r => !has(r) || !u.on)
        .forEach(r =>
          out.push([u.nm, `droit indispensable retiré : ${AC_R[r][0]} — il ne peut plus travailler`, 'casse'])
        );
      AC_SOD.forEach(
        ([a, b, why]) =>
          has(a) && has(b) && out.push([u.nm, `conflit de séparation des tâches : ${why} (5.3)`])
      );
      if (u.on && u.r.some(r => AC_PRIV.includes(r)) && !u.mfa)
        out.push([u.nm, 'droit à privilèges sans MFA (8.2, 8.5)']);
    }
  });
  return out;
}
function acSolution(sc) {
  return sc.users.map(u => {
    if (u.gen || !u.act) return { ...u, on: false, r: [] };
    const [allow] = AC_POSTE[u.p];
    const r = u.r.filter(x => allow.includes(x));
    return { ...u, r, mfa: u.mfa || r.some(x => AC_PRIV.includes(x)) };
  });
}
function acPlay(sc, back) {
  const U = sc.users.map(u => ({ ...u, r: [...u.r] })),
    log = [],
    again = () => acPlay(sc, back);
  const draw = () => {
    const n = acCheck(U).length;
    app.innerHTML = `<div class="wrap player" style="--c:#6a1b9a"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><div class="alt"><b>${esc(sc.org)}</b><small>${LVL[sc.lvl]} · revue des droits d’accès</small></div></div>
  <div class="card"><p class="brief"><b>Briefing.</b> C’est la revue trimestrielle (mesure 5.18). Retire les droits en trop, désactive les comptes des partants et les comptes génériques, active le MFA des comptes à privilèges. Attention : chacun doit garder les droits indispensables à son poste.</p>
  <p class="anom" style="font-weight:800">Anomalies restantes : <span style="color:${n ? 'var(--ko)' : 'var(--ok)'}">${n}</span></p>
  <div class="scroll"><table class="acmat"><thead><tr><th>Compte</th>${sc.cols.map(c => `<th title="${esc(AC_R[c][0])}">${AC_R[c][1]}</th>`).join('')}<th>MFA</th><th>Actif</th></tr></thead><tbody>${U.map(
    (u, i) =>
      `<tr class="${u.on ? '' : 'off'}"><td><b>${esc(u.nm)}</b><small>${esc(u.p)}${u.act ? '' : ` · <b style="color:var(--ko)">parti le ${u.quit}</b>`}</small></td>${sc.cols
        .map(
          c =>
            `<td><button class="acc${u.r.includes(c) ? ' on' : ''}${AC_PRIV.includes(c) ? ' pv' : ''}" data-u="${i}" data-r="${c}" aria-label="${esc(u.nm)} ${esc(AC_R[c][0])}">${u.r.includes(c) ? '●' : ''}</button></td>`
        )
        .join(
          ''
        )}<td><button class="acc${u.mfa ? ' on' : ''}" data-u="${i}" data-x="mfa" aria-label="MFA ${esc(u.nm)}">${u.mfa ? '✓' : ''}</button></td><td><button class="acc${u.on ? ' on' : ''}" data-u="${i}" data-x="on" aria-label="Compte actif ${esc(u.nm)}">${u.on ? '✓' : ''}</button></td></tr>`
  ).join('')}</tbody></table></div>
  <p style="font-size:13px;font-weight:700;color:var(--ink2)">${sc.cols.map(c => `${AC_R[c][1]} = ${AC_R[c][0]}`).join(' · ')}. Cases bordées : droits à privilèges.</p>
  <details class="note"><summary style="font-weight:800">Les droits autorisés par poste</summary><ul class="corrl">${[...new Set(U.filter(u => !u.gen).map(u => u.p))].map(p => `<li><b>${esc(p)}</b> : ${AC_POSTE[p][0].map(r => AC_R[r][0]).join(', ')} (indispensable : ${AC_POSTE[p][1].map(r => AC_R[r][0]).join(', ')})</li>`).join('')}</ul><p style="margin:4px 0">Séparation des tâches : ${AC_SOD.map(x => esc(x[2])).join(' ; ')}.</p></details></div>
  ${logH(log)}<div class="acts"><button class="btn y" id="val">Clore la revue</button></div><div id="res"></div></div>`;
    $('#quit').onclick = () => go(back);
    $$('.acc').forEach(
      b =>
        (b.onclick = () => {
          const u = U[+b.dataset.u];
          if (b.dataset.r) {
            const r = b.dataset.r;
            u.r = u.r.includes(r) ? u.r.filter(x => x !== r) : [...u.r, r];
            log.push(`${u.nm} : ${u.r.includes(r) ? 'ajout' : 'retrait'} de ${AC_R[r][0]}`);
          } else {
            u[b.dataset.x] = !u[b.dataset.x];
            log.push(
              `${u.nm} : ${b.dataset.x === 'mfa' ? 'MFA' : 'compte'} ${u[b.dataset.x] ? 'activé' : 'désactivé'}`
            );
          }
          const y = scrollY;
          draw();
          scrollTo(0, y);
        })
    );
    $('#val').onclick = () => {
      const an = acCheck(U),
        casse = an.filter(a => a[2]).length;
      const score = Math.max(0, 100 - 15 * (an.length - casse) - 20 * casse);
      const lines = an.length
        ? an.map(a => `✗ <b>${esc(a[0])}</b> : ${esc(a[1])}`)
        : ['✓ Aucune anomalie : moindre privilège, séparation des tâches, départs et MFA respectés.'];
      const before = acCheck(sc.users);
      atelSave('acces', sc.id, score);
      atelResult(
        $('#res'),
        score,
        lines,
        `la revue de départ contenait ${before.length} anomalie(s) : ${before.map(a => esc(a[0]) + ' (' + esc(a[1].split(' :')[0].split(' (')[0]) + ')').join(' ; ')}.`,
        again,
        back
      );
    };
  };
  draw();
}
atelReg('acces', {
  n: 'Atelier revue des droits d’accès',
  s: `${AC_SC.length} revues : moindre privilège, séparation des tâches, départs`,
  ic: 'key',
  mods: ['aorg', 'atech'],
  go: back =>
    atelHome('acces', back, {
      title: 'Atelier revue des droits d’accès',
      c: '#6a1b9a',
      ic: 'key',
      intro:
        'Une matrice comptes × droits. Le moteur compte en direct les anomalies, sans te dire où elles sont : à toi de les trouver, sans casser le travail de personne.',
      list: AC_SC,
      open: acPlay
    })
});
