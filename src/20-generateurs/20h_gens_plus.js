/**
 * Générateurs de calculs (suite) : plus de variété
 *
 * Comme dans l'app Électricien : de nouveaux calculs pour « Calculs », « Tout mélangé » et « Calculs à
 * l'infini », avec plusieurs formulations, contextes et inconnues (on cherche tantôt le résultat, tantôt la
 * donnée de départ). Rangés dans m.gens2 pour ne pas changer l'ordre fixe de l'Ascension (qui lit m.gens).
 */

Object.assign(GENS, {
  // ---------- risque : inconnue variable ----------
  risquePlus() {
    const v = ri(1, 4),
      g = ri(1, 4),
      k = ri(0, 2),
      org = pick(ORGS);
    if (k === 0)
      return num(
        `Dans ${org}, un risque a un niveau de ${v * g} et une gravité de ${g}. Quelle est sa vraisemblance ?`,
        v,
        '',
        0,
        `Vraisemblance = niveau / gravité = ${v * g} / ${g} = ${v}.`
      );
    if (k === 1)
      return num(
        `Dans ${org}, un risque a un niveau de ${v * g} et une vraisemblance de ${v}. Quelle est sa gravité ?`,
        g,
        '',
        0,
        `Gravité = niveau / vraisemblance = ${v * g} / ${v} = ${g}.`
      );
    const s = pick([4, 6, 8]),
      need = Math.ceil((v * g - s) / g);
    if (v * g <= s) return GENS.risquePlus();
    return num(
      `Seuil d'acceptation : niveau ≤ ${s}. Un risque a V = ${v} et G = ${g}. De combien de crans au minimum faut-il baisser la vraisemblance (la gravité ne change pas) ?`,
      need,
      'cran(s)',
      0,
      `Il faut V × ${g} ≤ ${s}, donc V ≤ ${fr(s / g)} : V passe de ${v} à ${v - need}, soit ${need} cran(s).`
    );
  },
  // ---------- ALE et fréquences ----------
  alePlus() {
    const k = ri(0, 2);
    if (k === 0) {
      const mois = pick([3, 4, 6, 18, 24, 36]),
        sle = pick([5, 8, 12, 20, 30, 45]) * 1000;
      return num(
        `Un incident coûtant ${frN(sle)} € survient en moyenne tous les ${mois} mois. Calcule l'ALE en euros par an.`,
        (sle * 12) / mois,
        '€',
        0.01,
        `ARO = 12 / ${mois} = ${fr(12 / mois)} par an ; ALE = ${frN(sle)} × ${fr(12 / mois)} = ${frN((sle * 12) / mois)} €.`
      );
    }
    if (k === 1) {
      const aro = pick([0.25, 0.5, 2, 4]),
        ale = pick([10, 20, 40, 60, 80]) * 1000;
      return num(
        `L'ALE d'un risque est de ${frN(ale)} € et l'ARO de ${fr(aro)}. Quelle est la perte par incident (SLE) en euros ?`,
        ale / aro,
        '€',
        0.01,
        `SLE = ALE / ARO = ${frN(ale)} / ${fr(aro)} = ${frN(ale / aro)} €.`
      );
    }
    const val = pick([200, 400, 500, 800]) * 1000,
      sle = pick([40, 50, 80, 100, 120]) * 1000;
    return num(
      `Un actif vaut ${frN(val)} € ; un incident en détruirait ${frN(sle)} €. Quel est le facteur d'exposition en % ?`,
      (sle / val) * 100,
      '%',
      0.01,
      `FE = SLE / valeur = ${frN(sle)} / ${frN(val)} = ${fr((sle / val) * 100, 1)} %.`
    );
  },
  // ---------- disponibilité : sens inverse ----------
  dispoPlus() {
    const h = pick([2, 4, 6, 8.76, 12, 24, 43.8]),
      tot = 8760;
    return num(
      `Un service a été indisponible ${fr(h)} heures sur l'année (8 760 h). Quel est son taux de disponibilité en % ?`,
      ((tot - h) / tot) * 100,
      '%',
      0.0005,
      `(${frN(tot)} − ${fr(h)}) / ${frN(tot)} × 100 = ${fr(((tot - h) / tot) * 100, 3)} %.`
    );
  },
  // ---------- MTTR / MTBF ----------
  mttr() {
    const n = pick([4, 5, 6, 8, 10]),
      durs = Array.from({ length: n }, () => pick([0.5, 1, 1.5, 2, 3, 4, 6]));
    const tot = durs.reduce((a, b) => a + b, 0);
    if (Math.random() < 0.5)
      return num(
        `Durées de résolution de ${n} incidents (en heures) : ${durs.map(d => fr(d)).join(' ; ')}. Calcule le temps moyen de résolution (MTTR).`,
        tot / n,
        'h',
        0.02,
        `MTTR = ${fr(tot)} / ${n} = ${fr(tot / n)} h.`
      );
    const fonct = pick([720, 2160, 4380, 8760]),
      p = pick([2, 3, 4, 6]);
    return num(
      `Un serveur a fonctionné ${frN(fonct)} heures et subi ${p} pannes. Calcule le temps moyen entre deux pannes (MTBF) en heures.`,
      fonct / p,
      'h',
      0.02,
      `MTBF = temps de fonctionnement / nombre de pannes = ${frN(fonct)} / ${p} = ${fr(fonct / p, 1)} h.`
    );
  },
  // ---------- objectifs et indicateurs ----------
  objectif() {
    const n = pick([80, 120, 250, 400, 600]),
      deja = ri(Math.round(n * 0.4), Math.round(n * 0.8)),
      cible = pick([85, 90, 95]);
    const need = Math.max(0, Math.ceil((n * cible) / 100) - deja);
    return num(
      `Objectif : ${cible} % des ${n} salariés sensibilisés. ${deja} le sont déjà. Combien faut-il encore en former, au minimum ?`,
      need,
      'pers.',
      0,
      `${cible} % de ${n} = ${fr((n * cible) / 100, 1)}, soit ${Math.ceil((n * cible) / 100)} personnes ; ${Math.ceil((n * cible) / 100)} − ${deja} = ${need}.`
    );
  },
  sla() {
    const n = pick([20, 25, 40, 50, 80]),
      late = ri(0, Math.round(n * 0.3));
    return num(
      `Sur ${n} vulnérabilités critiques, ${late} ont été corrigées après le délai fixé par la politique. Quel pourcentage a respecté le délai ?`,
      ((n - late) / n) * 100,
      '%',
      0.02,
      `(${n} − ${late}) / ${n} × 100 = ${fr(((n - late) / n) * 100, 1)} %.`
    );
  },
  // ---------- budget ----------
  budget() {
    const it = pick([400, 800, 1200, 2000, 5000]) * 1000,
      pct = pick([5, 6, 8, 10, 12]);
    if (Math.random() < 0.5)
      return num(
        `Le budget informatique est de ${frN(it)} €. La direction consacre ${pct} % à la sécurité. Quel est le budget sécurité en euros ?`,
        (it * pct) / 100,
        '€',
        0.01,
        `${frN(it)} × ${pct} % = ${frN((it * pct) / 100)} €.`
      );
    const sec = (it * pct) / 100;
    return num(
      `Le budget sécurité est de ${frN(sec)} € pour un budget informatique de ${frN(it)} €. Quelle part en % ?`,
      pct,
      '%',
      0.01,
      `${frN(sec)} / ${frN(it)} × 100 = ${pct} %.`
    );
  },
  // ---------- délais de notification en jours et heures ----------
  delaiPlus() {
    const hd = ri(0, 23),
      typ = pick([
        ['RGPD', 72],
        ['NIS2 (notification)', 72],
        ['NIS2 (alerte précoce)', 24]
      ]);
    const late = ri(1, typ[1] - 1);
    return num(
      `Incident connu à ${hd} h. ${late} heures se sont écoulées. Combien d'heures reste-t-il pour respecter le délai ${typ[0]} de ${typ[1]} h ?`,
      typ[1] - late,
      'h',
      0,
      `${typ[1]} − ${late} = ${typ[1] - late} h. Le délai part de la prise de connaissance.`
    );
  }
});

// Ajout des nouveaux calculs aux modules concernés
{
  const add = {
    fond: ['risquePlus'],
    risques: ['risquePlus', 'alePlus'],
    traitement: ['risquePlus', 'alePlus'],
    projet: ['alePlus', 'budget'],
    smsi: ['delaiPlus'],
    incidents: ['delaiPlus', 'mttr'],
    fonction: ['dispoPlus', 'sla', 'mttr'],
    atech: ['dispoPlus'],
    mesure: ['objectif', 'sla', 'mttr'],
    support: ['objectif'],
    objdoc: ['objectif'],
    leader: ['budget']
  };
  for (const m of MODS) if (add[m.id]) m.gens2 = [...(m.gens2 || []), ...add[m.id]];
}
