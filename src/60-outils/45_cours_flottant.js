/**
 * Cours flottant pendant les exercices
 *
 * Le livre de la barre du haut (à la place de la calculatrice) ouvre le cours dans une fenêtre flottante.
 * Pendant un exercice, le bouton « Aller au cours correspondant » place le cours au début du chapitre le plus proche
 * de l'énoncé. La recherche n'utilise que l'énoncé (jamais la réponse ni l'explication) : on montre « par là », pas
 * la ligne qui donne la réponse. Toucher en dehors réduit la fenêtre en pastille ; la calculatrice reste accessible
 * depuis l'en-tête de la fenêtre.
 */

// Chapitre (titre « # » du cours) le plus proche de l'énoncé, sans regarder la réponse
function coursNear(it) {
  const { L, idf } = cIdx(),
    mid = it._m || (it.m && it.m.id);
  const stem = String(it.t || '')
    .replace(/\[[^\]]*\]/g, ' ') // trous : on retire les mots à trouver
    .replace(/\{[^}]*\}/g, ' ') // trouve l'erreur : on retire la paire faux|correct
    .replace(/^Étude de cas « [^»]+ » : /, '');
  const q = new Set(tokz(stem));
  const mods = mid && MODS.some(m => m.id === mid) ? [mid] : null;
  // score par chapitre : somme des meilleures lignes du chapitre
  const byH = new Map();
  for (const l of L) {
    if (mods && !mods.includes(l.m)) continue;
    let s = 0;
    q.forEach(w => l.tk.has(w) && (s += idf(w)));
    const key = l.m + '|' + chap(l.m, l.h),
      v = byH.get(key) || { max: 0, sum: 0 };
    v.max = Math.max(v.max, s);
    v.sum += s;
    byH.set(key, v);
  }
  let best = null,
    bs = 0;
  byH.forEach((v, k) => {
    const s = v.max + v.sum * 0.15;
    if (s > bs) ((bs = s), (best = k));
  });
  if (best && bs >= 3) {
    const [m, h] = best.split('|');
    return { m, h };
  }
  return mid && MODS.some(m => m.id === mid) ? { m: mid, h: '' } : null;
}
// titre du chapitre (niveau « # ») qui contient une sous-section
const CHAPS = {};
function chap(mid, h) {
  if (!CHAPS[mid]) {
    const map = {};
    let cur = '';
    for (const ln of MODS.find(m => m.id === mid).cours.split('\n')) {
      const t = ln.trim();
      if (!t.startsWith('#')) continue;
      const name = t
        .replace(/^#+\s*/, '')
        .replace(/^\d+\.\s*/, '')
        .replace(/\*/g, '');
      if (/^#\s/.test(t)) cur = name;
      map[name] = cur || name;
    }
    CHAPS[mid] = map;
  }
  return CHAPS[mid][h] || h;
}
const normH = s =>
  String(s)
    .replace(/^\d+\.\s*/, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

// Contexte : module affiché et exercice à l'écran (pour « Aller au cours correspondant »)
let CRS_MOD = null,
  CRS_CUR = null;
const crsInEx = () => !!(CRS_CUR && CRS_CUR.h && CRS_CUR.h.isConnected);
{
  const mv = modView;
  modView = (id, ...r) => {
    CRS_MOD = id;
    return mv(id, ...r);
  };
}

// Fenêtre flottante du cours (même forme que la calculatrice), ouverte par le livre de la barre du haut.
// target = { m, h } pour aller à un chapitre ; sans target : module en cours, ou le dernier lu.
function coursOpen(target) {
  let el = document.getElementById('crsw');
  const wasOpen = !!el && !el.hidden && !el.classList.contains('mini');
  if (!el) {
    el = document.createElement('div');
    el.id = 'crsw';
    el.className = 'crsw';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', 'Cours');
    el.innerHTML = `<button class="crs-pill" id="crspill" aria-label="Rouvrir le cours">${ic('book')}<span>Cours</span></button>
<div class="crs-body"><div class="crs-h"><b>${ic('book')} Cours</b><span><button id="crscalc" aria-label="Calculatrice" title="Calculatrice">${ic('calc')}</button><button id="crsm" aria-label="Réduire" title="Réduire"><i class="calc-min"></i></button><button id="crsx" aria-label="Fermer" title="Fermer">${ic('x')}</button></span></div>
<div class="crs-tools"><select id="crssel" aria-label="Choisir le module">${MODS.map(m => `<option value="${m.id}">${esc(m.t)}</option>`).join('')}</select>
<button class="btn y crs-go" id="crsgo">${ic('bolt')} Aller au cours correspondant</button></div>
<div class="crs-sc" id="crssc"></div></div>`;
    document.body.append(el);
    el.crsMini = on => {
      el.classList.toggle('mini', on);
      if (!on) crsSync();
    };
    el.querySelector('#crsx').onclick = () => (el.hidden = true);
    el.querySelector('#crsm').onclick = () => el.crsMini(true);
    el.querySelector('#crspill').onclick = () => el.crsMini(false);
    el.querySelector('#crscalc').onclick = () => {
      el.crsMini(true);
      calcOpen();
    };
    el.querySelector('#crssel').onchange = e => crsShow({ m: e.target.value, h: '' });
    el.querySelector('#crsgo').onclick = () => crsInEx() && crsShow(coursNear(CRS_CUR.it));
    // pavé tactile et molette : le défilement va toujours au cours, où que soit le pointeur dans la fenêtre
    // (évite que la page « verrouille » le geste et défile derrière)
    const scr = el.querySelector('#crssc');
    el.addEventListener(
      'wheel',
      e => {
        if (e.ctrlKey || el.classList.contains('mini')) return;
        e.preventDefault();
        const k = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? scr.clientHeight : 1;
        scr.scrollTop += e.deltaY * k;
      },
      { passive: false }
    );
    scr.tabIndex = 0; // flèches et page suivante au clavier
    // déplacer la fenêtre par son en-tête
    const head = el.querySelector('.crs-h');
    head.onpointerdown = e => {
      if (e.target.closest('button')) return;
      const r = el.getBoundingClientRect(),
        dx = e.clientX - r.left,
        dy = e.clientY - r.top;
      head.setPointerCapture(e.pointerId);
      head.onpointermove = mv => {
        el.style.left = Math.max(4, Math.min(innerWidth - r.width - 4, mv.clientX - dx)) + 'px';
        el.style.top = Math.max(4, Math.min(innerHeight - 60, mv.clientY - dy)) + 'px';
        el.style.right = el.style.bottom = 'auto';
      };
      head.onpointerup = () => (head.onpointermove = null);
    };
    // toucher en dehors : la fenêtre se réduit en pastille, la page reste utilisable
    document.addEventListener(
      'pointerdown',
      e => {
        if (el.hidden || el.classList.contains('mini') || el.contains(e.target)) return;
        if (e.target.closest && e.target.closest('#calcb')) return;
        el.crsMini(true);
      },
      true
    );
  }
  // le livre de la barre ouvre ou réduit la fenêtre
  if (!target && wasOpen) return el.crsMini(true);
  el.hidden = false;
  el.crsMini(false);
  if (target) return crsShow(target);
  const mid = (crsInEx() && coursNear(CRS_CUR.it)?.m) || CRS_MOD || el.dataset.m || MODS[0].id;
  if (el.dataset.m !== mid) crsShow({ m: mid, h: '' });
}
// Affiche le cours d'un module, placé au début du chapitre demandé (titre surligné)
function crsShow(target) {
  const el = document.getElementById('crsw');
  if (!el || !target) return;
  const m = MODS.find(x => x.id === target.m);
  if (!m) return;
  const sc = el.querySelector('#crssc');
  if (el.dataset.m !== m.id) {
    sc.innerHTML = `<article class="cours">${md(m.cours)}</article>`;
    el.dataset.m = m.id;
  }
  el.querySelector('#crssel').value = m.id;
  sc.querySelectorAll('.crs-here').forEach(x => x.classList.remove('crs-here'));
  const hit =
    target.h && [...sc.querySelectorAll('h3,h4')].find(x => normH(x.textContent) === normH(target.h));
  if (hit) {
    hit.classList.add('crs-here');
    sc.scrollTop += hit.getBoundingClientRect().top - sc.getBoundingClientRect().top - 6;
  } else sc.scrollTop = 0;
}
// Le bouton « Aller au cours correspondant » n'apparaît que pendant un exercice
function crsSync() {
  const el = document.getElementById('crsw');
  if (el) el.querySelector('#crsgo').hidden = !crsInEx();
}

// Chaque rendu d'exercice mémorise l'exercice affiché
const CRS_SKIP = ['ws', 'hang', 'mem', 'symf'];
for (const k of Object.keys(R)) {
  const f = R[k];
  R[k] = (it, h, done) => {
    const r = f(it, h, done);
    CRS_CUR = it && !CRS_SKIP.includes(it.k) ? { it, h } : null;
    crsSync();
    return r;
  };
}
