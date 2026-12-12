/**
 * Ascension : questions tirées du référentiel et des ateliers
 *
 * Annexe A (thème, finalité, nouveauté), articles 4 à 10, appels du diagnostic express, constats d'audit,
 * non-conformités de l'atelier 3D et procédures. add(item, module, source) les place dans l'Ascension.
 */

function ascReferentiel(add) {
  // questions tirées du référentiel (Annexe A, articles) et des ateliers
  const mo = id => MODS.find(m => m.id === id) || MODS[0];
  const thMod = { O: 'aorg', P: 'app', Ph: 'app', T: 'atech' };
  CTRL.forEach((c, ci) => {
    const m = mo(thMod[c.th]),
      pos = ci / CTRL.length;
    add(
      {
        ...q(
          `À quel thème de l'Annexe A appartient la mesure ${c.id} « ${c.n} » ?`,
          [
            THEMES[c.th][0],
            ...Object.values(THEMES)
              .map(v => v[0])
              .filter(v => v !== THEMES[c.th][0])
              .slice(0, 2)
          ],
          `Mesure ${c.id} : thème ${THEMES[c.th][0].toLowerCase()}.`
        ),
        pos
      },
      m,
      'qcmS'
    );
    const others = shuf(CTRL.filter(x => x !== c)).slice(0, 2);
    add(
      {
        ...q(
          `À quoi sert la mesure ${c.id} « ${c.n} » ?`,
          [c.but, ...others.map(x => x.but)],
          `Mesure ${c.id} : ${c.but}.`
        ),
        pos
      },
      m,
      'qcmS'
    );
    add(
      {
        ...vf(
          `La mesure ${c.id} « ${c.n} » fait partie des 11 nouvelles mesures de l'ISO 27001:2022.`,
          c.nw,
          c.nw
            ? `Vrai : ${c.id} est apparue en 2022.`
            : `Faux : ${c.id} existait déjà, sous une autre forme, en 2013.`
        ),
        pos
      },
      m,
      'vfS'
    );
  });
  CLAUSES.forEach(([n, t, ex, doc], i) => {
    const others = shuf(CLAUSES.filter(c => c[0] !== n))
      .slice(0, 2)
      .map(c => c[0]);
    const m = mo(
      +n[0] === 4
        ? 'contexte'
        : +n[0] === 5
          ? 'leader'
          : n.startsWith('6.1')
            ? 'risques'
            : +n[0] === 6
              ? 'objdoc'
              : +n[0] === 7
                ? 'support'
                : +n[0] === 8
                  ? 'fonction'
                  : +n[0] === 9
                    ? 'audit'
                    : 'amelio'
    );
    add(
      {
        ...q(`Quel article de l'ISO 27001 exige de ${ex} ?`, [n, ...others], `Article ${n} « ${t} ».`),
        pos: i / CLAUSES.length
      },
      m,
      'qcmS'
    );
    add(
      {
        ...q(
          `Quel est le titre de l'article ${n} de l'ISO 27001 ?`,
          [
            t,
            ...shuf(CLAUSES.filter(c => c[0] !== n))
              .slice(0, 2)
              .map(c => c[1])
          ],
          `Article ${n} : ${t}.`
        ),
        pos: i / CLAUSES.length
      },
      m,
      'qcmS'
    );
    if (doc)
      add(
        {
          ...vf(`L'article ${n} exige une information documentée : ${doc}.`, true, `Vrai : article ${n}.`),
          pos: i / CLAUSES.length
        },
        m,
        'vfS'
      );
  });
  DCASES.forEach((c, ci) =>
    c.calls.forEach((call, k) => {
      const others = DCASES.filter((x, j) => j !== ci && x.fam === c.fam).concat(
        DCASES.filter(x => x.fam !== c.fam)
      );
      add(
        {
          ...q(
            `Appel au Lead Implementer : « ${call} » Quel diagnostic est le plus probable ?`,
            [c.diag, others[(ci + k) % others.length].diag, others[(ci + k + 3) % others.length].diag],
            `${c.why} ${c.fix}`
          ),
          pos: 0.6 + k * 0.1
        },
        mo(
          {
            perim: 'contexte',
            risque: 'risques',
            doc: 'objdoc',
            incid: 'incidents',
            fourn: 'fonction',
            acces: 'aorg',
            humain: 'support',
            audit: 'audit'
          }[c.fam]
        ),
        'qcmS'
      );
    })
  );
  AU_C.forEach((c, i) => {
    const want = AU_CAT.find(x => x[0] === AU_RULE[c[2]])[1];
    add(
      {
        ...q(
          `Constat d'audit : « ${c[0]} » Comment le classer ?`,
          [
            want,
            ...AU_CAT.map(x => x[1])
              .filter(x => x !== want)
              .slice(0, 2)
          ],
          c[3]
        ),
        pos: 0.5 + i / AU_C.length / 2
      },
      mo('audit'),
      'qcmS'
    );
  });
  B3_SC.forEach(r =>
    r.o.forEach(o => {
      if (!o[7]) return;
      const c = CTRL.find(x => x.id === o[7][0]),
        ds = shuf(CTRL.filter(x => x.th === c.th && x !== c)).slice(0, 2);
      add(
        {
          ...q(
            `Inspection « ${r.t} » : ${o[6]}. Quelle mesure de l'Annexe A est en défaut ?`,
            [`${c.id} ${c.n}`, ...ds.map(x => `${x.id} ${x.n}`)],
            o[7][1]
          ),
          pos: 0.5
        },
        mo('app'),
        'qcmS'
      );
    })
  );
  PROC_ITEMS.forEach(it => add({ ...it, pos: 0.7 }, mo('fonction'), 'ordS'));
}
