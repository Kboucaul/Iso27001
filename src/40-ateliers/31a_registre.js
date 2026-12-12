/**
 * Registre des ateliers
 *
 * ATEL : liste des ateliers (nom, sous-titre, icône, lancement) ; ATEL_BY_MOD : ateliers proposés dans chaque
 * module. atelHome() affiche la liste des scénarios d'un atelier par niveau avec le meilleur score.
 */

const ATEL = {},
  ATEL_BY_MOD = {};
function atelReg(key, def) {
  ATEL[key] = def;
  (def.mods || []).forEach(m => (ATEL_BY_MOD[m] = ATEL_BY_MOD[m] || []).push(key));
}
const LVL = ['Facile', 'Moyen', 'Difficile', 'Expert'];
function atelSt(key) {
  const A = S.atel || (S.atel = {});
  return A[key] || (A[key] = {});
}
function atelSave(key, id, score) {
  const st = atelSt(key);
  st[id] = Math.max(st[id] || 0, Math.round(score));
  bump(score >= 60, score >= 60 ? 15 + Math.round(score / 10) : 3);
  save();
}
const scoreStars = sc => (sc >= 90 ? 3 : sc >= 75 ? 2 : sc >= 60 ? 1 : 0);
// Liste des scénarios : list = [{ id, t, lvl (0-3), d }], open(sc) lance un scénario
function atelHome(key, back, o) {
  const st = atelSt(key),
    list = o.list,
    done = list.filter(s => st[s.id] >= 60).length;
  app.innerHTML = `<div class="wrap" style="--c:${o.c};--on:${onC(o.c)}"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="mhead"><h2>${esc(o.title)}</h2><p style="margin:6px 0 0;font-weight:700">${o.intro}</p>
 <div class="ascstats"><div><b>${done}/${list.length}</b><small>scénarios réussis</small></div><div><b>${list.filter(s => st[s.id] >= 90).length}</b><small>à 3 étoiles</small></div></div></header>
 ${o.extra || ''}
 <div class="games" style="margin-top:14px"><button class="game big" id="next"><span class="gi">${ic(o.ic)}</span><span><b>Scénario suivant</b><small>le premier pas encore réussi</small></span></button></div>
 ${LVL.map(
   (n, l) =>
     `<h3 class="sec" style="font-size:24px">${n}</h3><div class="games">${list
       .filter(s => s.lvl === l)
       .map(
         s =>
           `<button class="game" data-s="${esc(s.id)}"><span class="gi">${st[s.id] >= 60 ? ic('check') : ic(o.ic)}</span><span><b>${esc(s.t)}</b><small>${st[s.id] != null ? starsH(scoreStars(st[s.id])) + ' ' + st[s.id] + ' / 100' : esc(s.d || '')}</small></span></button>`
       )
       .join('')}</div>`
 ).join('')}</div>`;
  $('#bk').onclick = () => go(back);
  const me = () => atelHome(key, back, o);
  $('#next').onclick = () => go(() => o.open(list.find(s => !(st[s.id] >= 60)) || pick(list), me));
  $$('[data-s]').forEach(
    b =>
      (b.onclick = () =>
        go(() =>
          o.open(
            list.find(s => s.id === b.dataset.s),
            me
          )
        ))
  );
}
// Bloc résultat commun : score, étoiles, lignes de correction, boutons
function atelResult(h, sc, lines, ref, again, back) {
  h.innerHTML = `<div class="fb ${sc >= 60 ? 'ok' : 'ko'}"><b style="font-size:22px">${sc >= 60 ? 'Scénario réussi' : 'Pas encore'} · ${Math.round(sc)} / 100</b> ${starsH(scoreStars(sc))}
  <ul class="corrl">${lines.map(l => `<li>${l}</li>`).join('')}</ul>${ref ? `<span class="ex"><b>Correction :</b> ${ref}</span>` : ''}</div>
  <div class="acts"><button class="btn" id="ag">Recommencer</button><button class="btn y" id="fin">Autre scénario</button></div>`;
  $('#ag', h).onclick = () => go(again);
  $('#fin', h).onclick = () => go(back);
  h.scrollIntoView({ block: 'start', behavior: 'smooth' });
}
// Journal d'actions
const logH = L =>
  `<div class="note jrn"><b>Journal</b>${L.length ? `<ol>${L.map(x => `<li>${x}</li>`).join('')}</ol>` : '<p style="margin:4px 0;color:var(--ink2)">Aucune action pour l’instant.</p>'}</div>`;
