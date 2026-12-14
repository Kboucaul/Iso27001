/**
 * Fonctions de contenu
 *
 * M() enregistre un module ; q, vf, tr, rel, cw, er, ord, tri, num fabriquent les exercices.
 */

const MODS = [];
function M(def) {
  MODS.push(def);
}
const q = (t, a, x) => ({ k: 'qcm', t, a, x }); // a[0] = bonne réponse
const vf = (t, v, x) => ({ k: 'vf', t, v, x });
const tr = (t, d, x) => ({ k: 'trou', t, d: d || [], x }); // [mot] = trou
const rel = (t, p, x) => ({ k: 'rel', t, p, x });
const cw = (t, w, x) => ({ k: 'cw', t, w, x }); // mots croisés
const er = (t, x) => ({ k: 'err', t, x }); // {faux|correct}
const ord = (t, s, x) => ({ k: 'ord', t, s, x });
const tri = (t, g, x) => ({ k: 'tri', t, g, x });
// QCM à options dans un ordre fixe (comme à l'examen : « À la fois A et B ») ; ci = index de la bonne option
const qf = (t, o, ci, x) => ({ k: 'qcm', t, a: [o[ci], ...o.filter((_, i) => i !== ci)], fixed: o, x });
// Matrice des risques : scénario, menace [bonne, leurres…], vulnérabilité [bonne, leurres…], critères touchés ('CID')
const mat = (t, m, v, cid, x) => ({ k: 'mat', t, mn: m, vu: v, cid, x });
// Outils de tirage et de format (utilisés par les générateurs et les ateliers)
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const rd = (x, d = 2) => Math.round(x * 10 ** d) / 10 ** d;
const fr = (x, d = 2) => String(rd(x, d)).replace('.', ',');
const frN = x => Math.round(x).toLocaleString('fr-FR');
const num = (t, r, u, tol, x) => ({ k: 'num', t, r, u, tol: tol == null ? 0.02 : tol, x }); // calcul fixe
