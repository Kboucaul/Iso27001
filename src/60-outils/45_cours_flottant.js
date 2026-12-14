/**
 * Cours flottant pendant les exercices
 *
 * Chaque exercice (modules, examen blanc, Ascension, Audit éclair…) reçoit un bouton « Cours » dans sa barre de titre.
 * Il ouvre une fenêtre flottante, comme la calculatrice, avec le cours du module placé au début du chapitre
 * le plus proche de la question. La recherche n'utilise que l'énoncé (jamais la réponse ni l'explication) :
 * on montre « par là », pas la ligne qui donne la réponse. Toucher en dehors réduit la fenêtre en pastille.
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

function coursOpen(target) {
  if (!target) return;
  const m = MODS.find(x => x.id === target.m);
  if (!m) return;
  let el = document.getElementById('crsw');
  if (!el) {
    el = document.createElement('div');
    el.id = 'crsw';
    el.className = 'crsw';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', 'Cours');
    el.innerHTML = `<button class="crs-pill" id="crspill" aria-label="Rouvrir le cours">${ic('book')}<span>Cours</span></button>
<div class="crs-body"><div class="crs-h"><b>${ic('book')} <span id="crst"></span></b><span><button id="crsm" aria-label="Réduire" title="Réduire"><i class="calc-min"></i></button><button id="crsx" aria-label="Fermer" title="Fermer">${ic('x')}</button></span></div>
<div class="crs-sc" id="crssc"></div></div>`;
    document.body.append(el);
    el.crsMini = on => el.classList.toggle('mini', on);
    el.querySelector('#crsx').onclick = () => (el.hidden = true);
    el.querySelector('#crsm').onclick = () => el.crsMini(true);
    el.querySelector('#crspill').onclick = () => el.crsMini(false);
    // toucher en dehors : la fenêtre se réduit, la réponse reste cliquable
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
        el.style.bottom = 'auto';
      };
      head.onpointerup = () => (head.onpointermove = null);
    };
    document.addEventListener(
      'pointerdown',
      e => {
        if (el.hidden || el.classList.contains('mini') || el.contains(e.target)) return;
        if (e.target.closest && e.target.closest('.crsb')) return;
        el.crsMini(true);
      },
      true
    );
  }
  el.hidden = false;
  el.crsMini(false);
  const sc = el.querySelector('#crssc');
  if (el.dataset.m !== m.id) {
    sc.innerHTML = `<article class="cours">${md(m.cours)}</article>`;
    el.dataset.m = m.id;
  }
  el.querySelector('#crst').textContent = m.t;
  sc.querySelectorAll('.crs-here').forEach(x => x.classList.remove('crs-here'));
  const hs = [...sc.querySelectorAll('h1,h2,h3,h4')],
    hit = target.h && hs.find(x => normH(x.textContent) === normH(target.h));
  if (hit) {
    hit.classList.add('crs-here');
    sc.scrollTop += hit.getBoundingClientRect().top - sc.getBoundingClientRect().top - 6;
  } else sc.scrollTop = 0;
}

// Bouton « Cours » ajouté à la barre de titre de chaque exercice
const CRS_SKIP = ['ws', 'hang', 'mem', 'symf'];
function crsAttach(it, h) {
  if (!it || CRS_SKIP.includes(it.k) || !h || !h.closest) return;
  const card = h.closest('.card') || h.parentElement,
    kind = card && card.querySelector('.kind');
  if (!kind || kind.querySelector('.crsb')) return;
  const b = document.createElement('button');
  b.className = 'crsb';
  b.type = 'button';
  b.innerHTML = `${ic('book')} Cours`;
  b.setAttribute('aria-label', 'Ouvrir le cours à peu près au bon endroit');
  b.onclick = () => coursOpen(coursNear(it));
  kind.append(b);
}
for (const k of Object.keys(R)) {
  const f = R[k];
  R[k] = (it, h, done) => {
    const r = f(it, h, done);
    try {
      crsAttach(it, h);
    } catch (e) {
      /* le bouton est un bonus : jamais bloquant */
    }
    return r;
  };
}
