/**
 * Générateurs d'exercices
 *
 * Calculs et cas chiffrés générés à l'infini (GENS), avec des valeurs réalistes et une correction
 * qui montre le calcul. Chaque générateur renvoie un exercice (num ou qcm).
 */

const ORGS = [
  'une clinique de 120 lits',
  'une PME de e-commerce',
  'un cabinet d’avocats',
  'une mairie de 15 000 habitants',
  'une usine agroalimentaire',
  'un éditeur SaaS',
  'une mutuelle régionale',
  'un transporteur routier',
  'une école d’ingénieurs',
  'une agence de communication'
];
const HEURE = h => `${String(h).padStart(2, '0')} h`;
const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];

const GENS = {
  risque() {
    const v = ri(1, 4),
      g = ri(1, 4),
      s = pick([4, 6, 8]);
    if (Math.random() < 0.5)
      return num(
        `Dans ${pick(ORGS)}, un scénario a une vraisemblance de ${v} et une gravité de ${g} (échelles de 1 à 4). Calcule le niveau de risque (vraisemblance × gravité).`,
        v * g,
        '',
        0,
        `Niveau = ${v} × ${g} = ${v * g} sur 16.`
      );
    const n = v * g,
      ok = n <= s;
    return q(
      `Critère d'acceptation : un risque est acceptable si son niveau est ≤ ${s}. Un scénario a V = ${v} et G = ${g}. Que décider ?`,
      ok
        ? [
            'Il est acceptable (le propriétaire peut le maintenir)',
            'Il doit obligatoirement être traité',
            'Il faut refaire les critères'
          ]
        : [
            'Il doit être traité (niveau au-dessus du seuil)',
            'Il est acceptable sans action',
            'Il faut le cacher à la direction'
          ],
      `Niveau = ${v} × ${g} = ${n}, ${ok ? '≤' : '>'} ${s} : ${ok ? 'acceptable selon les critères' : 'traitement nécessaire'}.`
    );
  },
  ale() {
    const sle = pick([15, 20, 40, 50, 80, 120, 150, 200, 300, 500]) * 1000,
      per = pick([1, 2, 4, 5, 10]),
      aro = 1 / per;
    if (Math.random() < 0.5)
      return num(
        `Un incident coûterait ${frN(sle)} € et se produit en moyenne ${per === 1 ? 'une fois par an' : `une fois tous les ${per} ans`}. Calcule la perte annuelle attendue (ALE) en euros.`,
        sle * aro,
        '€',
        0.01,
        `ARO = 1/${per} = ${fr(aro)} ; ALE = SLE × ARO = ${frN(sle)} × ${fr(aro)} = ${frN(sle * aro)} €.`
      );
    const val = pick([50, 80, 100, 150, 200, 400]) * 1000,
      ef = pick([10, 20, 25, 30, 40, 50, 60, 75]);
    return num(
      `Un actif vaut ${frN(val)} €. Un dégât des eaux en détruirait ${ef} %. Calcule la perte par incident (SLE) en euros.`,
      (val * ef) / 100,
      '€',
      0.01,
      `SLE = valeur × facteur d’exposition = ${frN(val)} × ${ef} % = ${frN((val * ef) / 100)} €.`
    );
  },
  aro() {
    const n = pick([3, 6, 9, 12, 15, 20, 24, 30]),
      y = pick([3, 5, 6, 10]);
    return num(
      `L'historique montre ${n} incidents de ce type en ${y} ans. Calcule l'ARO (nombre moyen d'incidents par an).`,
      n / y,
      '/an',
      0.02,
      `ARO = ${n} / ${y} = ${fr(n / y)} incident(s) par an.`
    );
  },
  rosi() {
    const ale0 = pick([40, 60, 80, 100, 150, 200]) * 1000,
      red = pick([50, 60, 70, 75, 80, 90]),
      cost = pick([10, 15, 20, 25, 30, 40]) * 1000,
      gain = (ale0 * red) / 100,
      r = ((gain - cost) / cost) * 100;
    return num(
      `L'ALE d'un risque est de ${frN(ale0)} €. Une mesure à ${frN(cost)} € par an la réduit de ${red} %. Calcule le ROSI en %.`,
      r,
      '%',
      0.02,
      `Perte évitée = ${frN(ale0)} × ${red} % = ${frN(gain)} €. ROSI = (${frN(gain)} − ${frN(cost)}) / ${frN(cost)} = ${fr(r / 100)} soit ${fr(r, 1)} %.`
    );
  },
  residuel() {
    const v = ri(2, 4),
      g = ri(2, 4),
      dv = ri(0, v - 1),
      dg = ri(0, g - 1),
      v2 = v - dv,
      g2 = g - dg;
    return num(
      `Risque initial : vraisemblance ${v}, gravité ${g}. Les mesures retenues baissent la vraisemblance à ${v2} et la gravité à ${g2}. Calcule le niveau de risque résiduel.`,
      v2 * g2,
      '',
      0,
      `Initial = ${v} × ${g} = ${v * g} ; résiduel = ${v2} × ${g2} = ${v2 * g2}.`
    );
  },
  matrice() {
    const v = ri(1, 4),
      g = ri(1, 4),
      n = v * g,
      lv = n <= 3 ? 'Faible' : n <= 6 ? 'Moyen' : n <= 9 ? 'Élevé' : 'Critique';
    return q(
      `Matrice 4 × 4 de l'organisme : 1 à 3 Faible, 4 à 6 Moyen, 8 à 9 Élevé, 12 à 16 Critique. Un risque a V = ${v} et G = ${g}. Quelle est sa couleur ?`,
      [lv, ...['Faible', 'Moyen', 'Élevé', 'Critique'].filter(x => x !== lv).slice(0, 2)],
      `${v} × ${g} = ${n} → ${lv}.`
    );
  },
  dispo() {
    const p = pick([99, 99.5, 99.9, 99.95, 99.99]),
      per = pick([
        ['an', 8760],
        ['mois de 30 jours', 720]
      ]);
    const h = (per[1] * (100 - p)) / 100;
    const useMin = h < 2;
    return num(
      `Un contrat garantit une disponibilité de ${fr(p)} % sur un ${per[0]}. Calcule le temps d'arrêt maximal autorisé, en ${useMin ? 'minutes' : 'heures'}.`,
      useMin ? h * 60 : h,
      useMin ? 'min' : 'h',
      0.02,
      `Temps total = ${frN(per[1])} h ; arrêt = ${frN(per[1])} × ${fr(rd(100 - p, 2))} % = ${fr(h)} h${useMin ? ` = ${fr(h * 60, 1)} min` : ''}.`
    );
  },
  delai72() {
    const d = ri(0, 6),
      h = ri(7, 19),
      typ = pick(['rgpd', 'nis']);
    const add = typ === 'rgpd' ? 72 : 24;
    const tot = d * 24 + h + add,
      d2 = Math.floor(tot / 24) % 7,
      h2 = tot % 24;
    const good = `${JOURS[d2]} ${HEURE(h2)}`;
    const opts = new Set([good]);
    [48, 96, add === 72 ? 24 : 72].forEach(x => {
      const t = d * 24 + h + x;
      opts.add(`${JOURS[Math.floor(t / 24) % 7]} ${HEURE(t % 24)}`);
    });
    return q(
      typ === 'rgpd'
        ? `Une violation de données personnelles est découverte ${JOURS[d]} à ${HEURE(h)}. Au plus tard quand notifier l'autorité de contrôle (RGPD, art. 33) ?`
        : `Une entité essentielle prend connaissance d'un incident important ${JOURS[d]} à ${HEURE(h)}. Au plus tard quand envoyer l'alerte précoce NIS2 ?`,
      [...opts].slice(0, 3),
      `${typ === 'rgpd' ? 'RGPD : 72 heures' : 'NIS2 : alerte précoce sous 24 heures'} après la prise de connaissance → ${good}.`
    );
  },
  amende() {
    const ca = pick([50, 120, 300, 800, 2000, 5000]) * 1e6,
      typ = pick(['rgpd4', 'rgpd2', 'nisE', 'nisI']);
    const [pct, fix, lib] = {
      rgpd4: [4, 20e6, 'RGPD, manquement le plus grave (art. 83.5)'],
      rgpd2: [2, 10e6, 'RGPD, manquement aux obligations de sécurité (art. 83.4)'],
      nisE: [2, 10e6, 'NIS2, entité essentielle'],
      nisI: [1.4, 7e6, 'NIS2, entité importante']
    }[typ];
    const v = Math.max(fix, (ca * pct) / 100);
    return num(
      `Une entreprise réalise ${frN(ca / 1e6)} M€ de chiffre d'affaires mondial. Plafond d'amende (${lib}) : ${frN(fix / 1e6)} M€ ou ${fr(pct)} % du CA, le plus élevé. Calcule ce plafond en M€.`,
      v / 1e6,
      'M€',
      0.01,
      `${fr(pct)} % de ${frN(ca / 1e6)} M€ = ${fr((ca * pct) / 100 / 1e6)} M€ ; on retient le plus élevé entre ${frN(fix / 1e6)} M€ et ce montant : ${fr(v / 1e6)} M€.`
    );
  },
  entropie() {
    const [n, lib] = pick([
      [10, 'chiffres'],
      [26, 'lettres minuscules'],
      [36, 'minuscules et chiffres'],
      [52, 'minuscules et majuscules'],
      [62, 'minuscules, majuscules et chiffres'],
      [94, 'caractères imprimables du clavier']
    ]);
    const L = pick([6, 8, 10, 12, 14, 16]);
    const e = L * Math.log2(n);
    return num(
      `Un mot de passe de ${L} caractères est tiré au hasard parmi ${n} ${lib}. Calcule son entropie en bits (longueur × log2 de la taille de l'alphabet).`,
      e,
      'bits',
      0.02,
      `log2(${n}) ≈ ${fr(Math.log2(n))} ; ${L} × ${fr(Math.log2(n))} ≈ ${fr(e, 1)} bits.`
    );
  },
  ecart() {
    const t = pick([93, 100, 114, 120, 130]),
      c = ri(Math.round(t * 0.3), Math.round(t * 0.9));
    return num(
      `Lors de l'analyse d'écarts, ${c} exigences sur ${t} évaluées sont conformes. Calcule le taux de conformité en %.`,
      (c / t) * 100,
      '%',
      0.02,
      `${c} / ${t} × 100 = ${fr((c / t) * 100, 1)} %.`
    );
  },
  kpi() {
    const k = ri(0, 3);
    if (k === 0) {
      const n = pick([200, 350, 480, 600, 1200]),
        c = ri(Math.round(n * 0.02), Math.round(n * 0.2));
      return num(
        `Campagne de faux hameçonnage : ${frN(n)} courriels reçus, ${c} clics. Calcule le taux de clic en %.`,
        (c / n) * 100,
        '%',
        0.02,
        `${c} / ${frN(n)} × 100 = ${fr((c / n) * 100, 1)} %.`
      );
    }
    if (k === 1) {
      const n = pick([150, 400, 800, 1000]),
        a = ri(Math.round(n * 0.7), n);
      return num(
        `${frN(a)} postes sur ${frN(n)} ont reçu les correctifs critiques. Calcule le taux de couverture en %.`,
        (a / n) * 100,
        '%',
        0.02,
        `${frN(a)} / ${frN(n)} × 100 = ${fr((a / n) * 100, 1)} %.`
      );
    }
    if (k === 2) {
      const n = pick([12, 20, 24, 36, 48]),
        a = ri(Math.round(n * 0.6), n);
      return num(
        `Sur ${n} tests de restauration planifiés dans l'année, ${a} ont réussi. Calcule le taux de réussite en %.`,
        (a / n) * 100,
        '%',
        0.02,
        `${a} / ${n} × 100 = ${fr((a / n) * 100, 1)} %.`
      );
    }
    const n = pick([60, 120, 250, 400]),
      a = ri(Math.round(n * 0.5), n);
    return num(
      `${a} salariés sur ${n} ont suivi la sensibilisation annuelle. Calcule le taux de participation en %.`,
      (a / n) * 100,
      '%',
      0.02,
      `${a} / ${n} × 100 = ${fr((a / n) * 100, 1)} %.`
    );
  },
  tendance() {
    const a = pick([8, 10, 12, 15, 20, 25, 30, 40]),
      b = Math.max(1, a + ri(-Math.round(a * 0.6), Math.round(a * 0.5)));
    const ev = ((b - a) / a) * 100;
    return num(
      `Le délai moyen de correction des failles critiques passe de ${a} à ${b} jours. Calcule l'évolution en % (négative si baisse).`,
      ev,
      '%',
      0.02,
      `(${b} − ${a}) / ${a} × 100 = ${fr(ev, 1)} %.`
    );
  },
  patch() {
    const n = pick([12, 20, 30, 45]),
      tot = n * pick([3, 4, 5, 6, 8]) + ri(0, n);
    return num(
      `${n} vulnérabilités critiques ont été corrigées ce trimestre, en ${tot} jours cumulés. Calcule le délai moyen de correction en jours.`,
      tot / n,
      'j',
      0.02,
      `${tot} / ${n} = ${fr(tot / n, 1)} jours.`
    );
  },
  rpo() {
    const step = pick([1, 2, 4, 6, 12, 24]),
      last = pick([0, 1, 2, 3]) * 1,
      hs = ri(1, 23);
    // dernière sauvegarde : plus grande heure multiple de step ≤ hs (sauvegardes à 0 h, step h, 2·step h…)
    const lastB = Math.floor(hs / step) * step,
      lost = hs - lastB + last * 0;
    return num(
      `Les sauvegardes tournent toutes les ${step} h, à partir de minuit (0 h${step < 24 ? `, ${step} h, ${2 * step < 24 ? 2 * step + ' h…' : '…'}` : ''}). Un sinistre survient à ${hs} h. Combien d'heures de données au maximum sont perdues ?`,
      lost,
      'h',
      0,
      `Dernière sauvegarde : ${lastB} h. Perte = ${hs} − ${lastB} = ${lost} h. Pour un RPO plus court, il faut sauvegarder plus souvent.`
    );
  },
  restau() {
    const to = pick([0.5, 1, 2, 3, 4, 6, 8]),
      deb = pick([250, 400, 500, 800, 1000]),
      ver = pick([0.5, 1, 2]);
    const h = (to * 1000) / deb + ver;
    return num(
      `Il faut restaurer ${fr(to)} To de données à ${deb} Go/h, puis ${fr(ver)} h de vérifications. Combien d'heures faut-il au total (1 To = 1 000 Go) ?`,
      h,
      'h',
      0.02,
      `${frN(to * 1000)} / ${deb} = ${fr((to * 1000) / deb)} h + ${fr(ver)} h = ${fr(h)} h. À comparer au RTO exigé.`
    );
  },
  echant() {
    const n = pick([20, 25, 30, 40, 50]),
      k = ri(0, Math.round(n * 0.3));
    return num(
      `Un auditeur examine un échantillon de ${n} dossiers d'accès ; ${k} ne sont pas conformes. Calcule le taux de conformité de l'échantillon en %.`,
      ((n - k) / n) * 100,
      '%',
      0.02,
      `(${n} − ${k}) / ${n} × 100 = ${fr(((n - k) / n) * 100, 1)} %.`
    );
  },
  jours() {
    const tasks = pick([
      [
        ['analyse d’écarts', 10],
        ['appréciation des risques', 15],
        ['rédaction de la DdA', 5]
      ],
      [
        ['politiques thématiques', 12],
        ['procédures', 20],
        ['formation', 6]
      ],
      [
        ['audit interne', 8],
        ['revue de direction', 2],
        ['actions correctives', 10]
      ]
    ]);
    const tot = tasks.reduce((a, t) => a + t[1], 0),
      tj = pick([700, 800, 900, 1000, 1200]);
    if (Math.random() < 0.5)
      return num(
        `Charges estimées : ${tasks.map(t => `${t[0]} ${t[1]} jours`).join(', ')}. Calcule la charge totale en jours.`,
        tot,
        'j',
        0,
        `${tasks.map(t => t[1]).join(' + ')} = ${tot} jours.`
      );
    return num(
      `Un consultant facture ${frN(tj)} € par jour. La mission comprend ${tasks.map(t => `${t[0]} (${t[1]} j)`).join(', ')}. Calcule le coût en euros.`,
      tot * tj,
      '€',
      0.01,
      `${tot} jours × ${frN(tj)} € = ${frN(tot * tj)} €.`
    );
  },
  cycle() {
    const y = ri(2026, 2029),
      m = ri(1, 12),
      mois = [
        'janvier',
        'février',
        'mars',
        'avril',
        'mai',
        'juin',
        'juillet',
        'août',
        'septembre',
        'octobre',
        'novembre',
        'décembre'
      ];
    const k = ri(0, 1);
    if (k === 0)
      return q(
        `Un certificat ISO 27001 est délivré en ${mois[m - 1]} ${y}. Jusqu'à quand est-il valable (cycle standard) ?`,
        [`${mois[m - 1]} ${y + 3}`, `${mois[m - 1]} ${y + 1}`, `${mois[m - 1]} ${y + 5}`],
        'Le certificat vaut 3 ans, avec des audits de surveillance annuels.'
      );
    return q(
      `La décision de certification est prise en ${mois[m - 1]} ${y}. Au plus tard quand doit avoir lieu le premier audit de surveillance ?`,
      [`${mois[m - 1]} ${y + 1}`, `${mois[m - 1]} ${y + 3}`, `${mois[(m + 5) % 12]} ${y + 2}`],
      'Dans les 12 mois suivant la décision de certification (ISO/IEC 17021-1).'
    );
  }
};
