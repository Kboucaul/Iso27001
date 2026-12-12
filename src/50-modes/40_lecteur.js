/**
 * Espace lecteur YouTube
 *
 * Sélection de webinaires sur l'ISO 27001, chaînes ajoutées par l'élève ; ouverture dans l'appli YouTube.
 */

IC.play = '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z"/>';
const YT_DEF = [];
// Webinaires PECB enregistrés (en anglais). Ajoute tes propres chaînes françaises depuis l'espace lecteur.
const YT_PICKS = [
  ['NX5RMGOcyBM', 'PECB : les étapes pour mettre en œuvre l’ISO 27001'],
  ['fQUSQEoLsYc', 'PECB : ISO 27001 et ISO 22301 face aux cyberattaques'],
  ['P80So3ryvJ8', 'PECB : ISO 27701, ISO 27001 et NIST'],
  ['bi3tvvhGV1s', 'PECB : CMMC, ISO 27001, ISO 27032 et NIST']
];
const YT_LISTS = [];
function ytParse(s) {
  s = (s || '').trim();
  let m;
  if ((m = s.match(/(UC[\w-]{22})/))) return { type: 'chan', id: m[1] };
  if ((m = s.match(/[?&]list=([\w-]{10,})/))) return { type: 'list', id: m[1] };
  if ((m = s.match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/)))
    return { type: 'vid', id: m[1] };
  if ((m = s.match(/^([\w-]{11})$/))) return { type: 'vid', id: m[1] };
  if ((m = s.match(/@([\w.\-]{3,})/))) return { type: 'handle', id: '@' + m[1] };
  return null;
}
const ytHost = () => 'https://www.youtube.com';
const isIOS = () =>
  /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const ytApp = it =>
  isIOS() && it.type !== 'handle' ? ytUrl(it).replace('https://', 'youtube://') : ytUrl(it);
const ytOpen = it => {
  const u = ytApp(it);
  if (u.startsWith('youtube://')) {
    location.href = u;
    setTimeout(() => {
      if (document.visibilityState === 'visible') window.open(ytUrl(it), '_blank', 'noopener');
    }, 1500);
  } else window.open(u, '_blank', 'noopener');
};
const ytSrc = it =>
  it.type === 'chan'
    ? `${ytHost()}/embed/videoseries?list=UU${it.id.slice(2)}`
    : it.type === 'list'
      ? `${ytHost()}/embed/videoseries?list=${it.id}`
      : `${ytHost()}/embed/${it.id}?rel=0`;
const ytUrl = it =>
  it.type === 'chan'
    ? `https://www.youtube.com/channel/${it.id}`
    : it.type === 'list'
      ? `https://www.youtube.com/playlist?list=${it.id}`
      : it.type === 'handle'
        ? `https://www.youtube.com/${it.id}`
        : `https://www.youtube.com/watch?v=${it.id}`;
function lecteur(back = home, start) {
  const mine = S.yt || (S.yt = []);
  let cur = start || (mine[0] ? mine[0] : { n: YT_PICKS[0][1], type: 'vid', id: YT_PICKS[0][0] });
  const draw = () => {
    const all = [...YT_DEF, ...mine];
    const card = (it, i, own) =>
      `<div class="ytc"><button class="ytb" data-p="${own ? 'm' : 'd'}${i}">${it.type === 'vid' ? `<img src="https://i.ytimg.com/vi/${it.id}/mqdefault.jpg" alt="" loading="lazy" onerror="this.remove()">` : `<span class="ytic">${ic('play')}</span>`}<span><b>${esc(it.n)}</b><small>${{ chan: 'chaîne : toutes ses vidéos', list: 'playlist', vid: 'vidéo', handle: 'chaîne (s’ouvre sur YouTube)' }[it.type]}</small></span></button>${own ? `<button class="ytx" data-del="${i}" aria-label="Retirer">✕</button>` : ''}</div>`;
    app.innerHTML = `<div class="wrap" style="--c:#c62828;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
  <header class="mhead"><h2>Espace lecteur</h2><p style="margin:6px 0 0;font-weight:700">Des webinaires et vidéos pour entendre des praticiens parler de ce que tu révises. Ajoute tes chaînes YouTube préférées (en français, par exemple).</p></header>
  <div class="ytplayer"><div class="ytframe"><iframe src="${ytSrc(cur)}" title="${esc(cur.n)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
   <div class="ytbar"><b>${esc(cur.n)}</b><a class="btn ghost" id="yo" href="${ytUrl(cur)}" target="_blank" rel="noopener">Ouvrir dans l'appli YouTube</a></div></div>
  <label class="note ytacct"><input type="checkbox" id="acct" ${S.ytApp ? 'checked' : ''}><span><b>J'ai YouTube Premium : ouvrir les vidéos dans l'appli YouTube</b><br><small>Le lecteur intégré ne reconnaît ton compte que dans un onglet Safari où tu es connecté à YouTube, avec « Empêcher le suivi sur plusieurs sites » désactivé (Réglages › Apps › Safari). Depuis l'écran d'accueil, ça ne marche jamais. En cochant, chaque vidéo s'ouvre directement dans l'appli YouTube, avec ton compte et sans pub.</small></span></label>
  <p style="font-size:13px;color:var(--ink2);font-weight:700;margin:6px 2px">Pour une chaîne, le lecteur affiche ses vidéos les unes après les autres : utilise la liste en haut à droite de la vidéo pour choisir. Si rien ne s'affiche ici, touche « Ouvrir dans YouTube ».</p>
  <h3 class="sec" style="font-size:24px">Webinaires PECB <small>en anglais</small></h3>
  <div class="ytgrid">${YT_LISTS.map(([id, n], k) => `<div class="ytc"><button class="ytb" data-l="${k}"><span class="ytic">${ic('play')}</span><span><b>${esc(n)}</b><small>playlist</small></span></button></div>`).join('')}${YT_PICKS.map(([id, n], k) => `<div class="ytc"><button class="ytb" data-v="${k}"><img src="https://i.ytimg.com/vi/${id}/mqdefault.jpg" alt="" loading="lazy" onerror="this.remove()"><span><b>${esc(n)}</b><small>vidéo</small></span></button></div>`).join('')}</div>
  <h3 class="sec" style="font-size:24px">Mes chaînes et vidéos</h3>
  ${mine.length ? `<div class="ytgrid">${mine.map((it, i) => card(it, i, true)).join('')}</div>` : '<p style="font-weight:700;color:var(--ink2)">Rien pour l’instant : ajoute une chaîne, une playlist ou une vidéo ci-dessous.</p>'}
  <div class="note ytadd"><b>Ajouter</b>
   <input id="yn" placeholder="Nom (ex. Ma chaîne cyber)" maxlength="40">
   <input id="yu" placeholder="Lien YouTube ou ID de chaîne (UC…)">
   <button class="btn y" id="ya">Ajouter</button>
   <div id="ym"></div>
   <details><summary style="font-weight:800">Comment trouver le lien d'une chaîne ?</summary><ul class="chk">
    <li><b>Une vidéo</b> : bouton Partager → Copier le lien, puis colle-le ici.</li>
    <li><b>Une playlist</b> : ouvre la playlist → Partager → Copier le lien.</li>
    <li><b>Toutes les vidéos d'une chaîne</b> : sur la page de la chaîne, touche la description (« … plus ») → Partager la chaîne → <b>Copier l'ID de la chaîne</b> (il commence par UC).</li>
    <li>Un lien en <b>@nom</b> fonctionne aussi, mais s'ouvrira dans l'appli YouTube.</li></ul></details></div></div>`;
    $('#bk').onclick = () => go(back);
    $('#acct').onchange = e => {
      S.ytApp = e.target.checked;
      save();
      draw();
    };
    $('#yo').onclick = e => {
      e.preventDefault();
      ytOpen(cur);
    };
    const play = it => {
      if (it.type === 'handle' || S.ytApp) {
        ytOpen(it);
        return;
      }
      cur = it;
      draw();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    $$('[data-p]').forEach(
      b =>
        (b.onclick = () => {
          const k = b.dataset.p,
            it = k[0] === 'm' ? mine[+k.slice(1)] : YT_DEF[+k.slice(1)];
          play(it);
        })
    );
    $$('[data-v]').forEach(
      b =>
        (b.onclick = () => {
          const [id, n] = YT_PICKS[+b.dataset.v];
          play({ n, type: 'vid', id });
        })
    );
    $$('[data-l]').forEach(
      b =>
        (b.onclick = () => {
          const [id, n] = YT_LISTS[+b.dataset.l];
          play({ n, type: 'list', id });
        })
    );
    $$('[data-del]').forEach(
      b =>
        (b.onclick = () => {
          mine.splice(+b.dataset.del, 1);
          save();
          draw();
        })
    );
    $('#ya').onclick = () => {
      const r = ytParse($('#yu').value),
        n = $('#yn').value.trim();
      if (!r) {
        $('#ym').innerHTML =
          '<p class="why">Je ne reconnais pas ce lien. Colle un lien de vidéo, de playlist, de chaîne (UC…) ou un @nom.</p>';
        return;
      }
      mine.push({
        ...r,
        n:
          n ||
          (r.type === 'handle'
            ? r.id
            : r.type === 'chan'
              ? 'Ma chaîne'
              : r.type === 'list'
                ? 'Ma playlist'
                : 'Ma vidéo')
      });
      save();
      toast('Ajouté !');
      draw();
    };
  };
  draw();
}
