/**
 * Exercices dérivés du vocabulaire
 *
 * Complète chaque module jusqu'à au moins 45 exercices : QCM « définition → mot », puis vrai/faux sur les
 * définitions, tirés de son glossaire (mauvaises réponses prises dans le même module). Ordre figé.
 */

(function deriveGloss() {
  const MIN = 45;
  for (const m of MODS) {
    const g = m.gloss || [];
    let k = 0;
    while (m.ex.length < MIN && k < g.length) {
      const [t, d] = g[k];
      // distracteurs : les deux termes suivants du glossaire (déterministe)
      const ds = [g[(k + 3) % g.length][0], g[(k + 7) % g.length][0]].filter(x => x !== t);
      m.ex.push(q(`Quel terme correspond à cette définition : « ${d} » ?`, [t, ...ds], `${t} : ${d}.`));
      k++;
    }
    // puis des vrai/faux sur les définitions (une sur deux est fausse : la définition d'un autre terme)
    let j = 0;
    while (m.ex.length < MIN && j < g.length) {
      const [t, d] = g[j],
        wrong = j % 2 === 1,
        d2 = wrong ? g[(j + 5) % g.length][1] : d;
      m.ex.push(
        vf(
          `« ${t} » : ${d2}.`,
          !wrong,
          wrong
            ? `Faux. ${t} : ${d}. La définition proposée était celle de « ${g[(j + 5) % g.length][0]} ».`
            : `Vrai. ${t} : ${d}.`
        )
      );
      j++;
    }
  }
})();
