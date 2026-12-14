/**
 * Atelier « Quiz par section de la formation »
 *
 * Reprend le découpage des quatre jours de formation : une série de questions par section (PECB_Q, fichiers
 * 28b à 28e) et des études de cas façon examen (EXSC_PECB). Meilleur score gardé dans S.best['pecb:…'].
 */

const PECB_DAYS = [
  ['Jour 1 · Normes, concepts, lancement, contexte, périmètre', 1, 6],
  ['Jour 2 · Leadership, organisation, écarts, politique, risques, DdA', 7, 13],
  ['Jour 3 · Mesures, documentation, technologies, communication, compétences, opérations', 14, 21],
  ['Jour 4 · Mesure, audit, revue, non-conformités, amélioration, certification', 22, 28]
];
const PECB_SC_ITEMS = EXSC_PECB.map((s, si) =>
  s.qs.map(([d, t, a, x], k) => ({
    ...q(`Étude de cas « ${s.n} » : ${s.c} ${t}`, a, x),
    id: `exscp:${si}:${k}`,
    dom: d,
    m: { t: 'Étude de cas', id: 'cas' }
  }))
);
function pqRec(key) {
  const B = S.best[key];
  return B && B.p >= 0 ? ` · record ${B.ok}/${B.n}` : '';
}
function pqHome(back = home) {
  const me = () => pqHome(back),
    opt = (key, title) => ({ title, c: '#00695c', key, back: me });
  app.innerHTML = `<div class="wrap" style="--c:#00695c;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="mhead"><h2>Quiz par section de la formation</h2><p style="margin:6px 0 0;font-weight:700">Le même découpage que tes quatre jours de cours : une série de questions par section, puis des études de cas comme à l’examen (3 choix, une seule bonne réponse).</p></header>
 <div class="games" style="margin-top:14px"><button class="game big" id="mix"><span class="gi">${ic('exam')}</span><span><b>Série mélangée</b><small>20 questions tirées de toutes les sections</small></span></button></div>
 ${PECB_DAYS.map(
   ([t, a, b]) =>
     `<h3 class="sec" style="font-size:24px">${esc(t)}</h3><div class="games">${PECB_Q.filter(
       s => s.n >= a && s.n <= b
     )
       .map(
         s =>
           `<button class="game" data-q="${s.n}"><span class="gi">${ic('qcm')}</span><span><b>${s.n}. ${esc(s.t)}</b><small>${s.items.length} questions${pqRec('pecb:' + s.n)}</small></span></button>`
       )
       .join('')}</div>`
 ).join('')}
 <h3 class="sec" style="font-size:24px">Études de cas</h3><div class="games">${EXSC_PECB.map(
   (s, i) =>
     `<button class="game" data-c="${i}"><span class="gi">${ic('book')}</span><span><b>${esc(s.n)}</b><small>5 questions sur un scénario${pqRec('pecbsc:' + i)}</small></span></button>`
 ).join('')}</div></div>`;
  $('#bk').onclick = () => go(back);
  $('#mix').onclick = () =>
    go(() => play(shuf(PECB_Q.flatMap(s => s.items)).slice(0, 20), opt('pecb:mix', 'Quiz de la formation')));
  $$('[data-q]').forEach(b => {
    const s = PECB_Q.find(x => x.n === +b.dataset.q);
    b.onclick = () => go(() => play(s.items.slice(), opt('pecb:' + s.n, `${s.n}. ${s.t}`)));
  });
  $$('[data-c]').forEach(b => {
    const i = +b.dataset.c;
    b.onclick = () => go(() => play(PECB_SC_ITEMS[i].slice(), opt('pecbsc:' + i, EXSC_PECB[i].n)));
  });
}
atelReg('pecbq', {
  n: 'Quiz par section de la formation',
  s: `${PECB_Q.length} sections et ${EXSC_PECB.length} études de cas`,
  ic: 'qcm',
  mods: [],
  go: pqHome
});
