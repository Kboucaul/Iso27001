/**
 * Espace détente
 *
 * Anecdotes vraies et sourcées sur la sécurité de l'information (ANEC), lecture une par une.
 */

// [catégorie, titre, texte, source] — complétées par 33b_anec2.js
const ANEC = [];
function zen(back = home) {
  const st =
    S.zen || (S.zen = { i: withSeed(+today().replace(/-/g, ''), () => ri(0, ANEC.length - 1)), read: [] });
  if (st.i >= ANEC.length) st.i = 0;
  const draw = () => {
    const [cat, t, txt, src] = ANEC[st.i];
    if (!st.read.includes(st.i)) {
      st.read.push(st.i);
      save();
    }
    app.innerHTML = `<div class="wrap" style="--c:#8d6e63;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
  <header class="mhead"><h2>Espace détente</h2><p style="margin:6px 0 0;font-weight:700">Pas de note, pas de chrono. Juste des histoires vraies de sécurité de l'information. ${st.read.length} / ${ANEC.length} lues.</p></header>
  <article class="anec"><span class="tag">${esc(cat)}</span><h3>${esc(t)}</h3><p>${esc(txt)}</p><p class="src"><small>Source : ${esc(src || '')}</small></p><small>${st.i + 1} / ${ANEC.length}</small></article>
  <div class="acts" style="justify-content:center"><button class="btn" id="pv">◀ Précédente</button><button class="btn" id="rd">Au hasard</button><button class="btn y" id="nx">Suivante ▶</button></div>
  <div class="games" style="margin-top:14px"><button class="game" id="yt"><span class="gi">${ic('play')}</span><span><b>Envie de vidéos ?</b><small>l'espace lecteur : webinaires et tes chaînes</small></span></button></div></div>`;
    $('#bk').onclick = () => go(back);
    $('#yt').onclick = () => go(() => lecteur(() => zen(back)));
    $('#pv').onclick = () => {
      st.i = (st.i + ANEC.length - 1) % ANEC.length;
      draw();
    };
    $('#nx').onclick = () => {
      st.i = (st.i + 1) % ANEC.length;
      draw();
    };
    $('#rd').onclick = () => {
      const unread = ANEC.map((_, k) => k).filter(k => !st.read.includes(k) && k !== st.i);
      st.i = unread.length ? pick(unread) : ri(0, ANEC.length - 1);
      draw();
    };
  };
  draw();
}
