/**
 * Les mesures de l'Annexe A
 *
 * Tableau des 93 mesures (filtrable par thème) et jeux de reconnaissance numéro ↔ titre, memory.
 */

function symView(back = home, themes) {
  let th = themes && themes.length === 1 ? themes[0] : 'all';
  const L = () => CTRL.filter(c => (th === 'all' ? !themes || themes.includes(c.th) : c.th === th));
  const draw = () => {
    app.innerHTML = `<div class="wrap" style="--c:#1d2b4f;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button><header class="mhead"><h2>Les mesures de l'Annexe A</h2><p style="margin:6px 0 0;font-weight:700">ISO/IEC 27001:2022 : 93 mesures en 4 thèmes. Retrouve le numéro à partir du titre, et l'inverse.</p></header>
 <div class="chips" style="margin:12px 0">${[
   ['all', 'Tout'],
   ...Object.entries(THEMES).map(([k, v]) => [k, `${v[0]} (${v[2]})`])
 ]
   .filter(([k]) => k === 'all' || !themes || themes.includes(k))
   .map(([k, n]) => `<button class="chip${th === k ? ' on' : ''}" data-th="${k}">${esc(n)}</button>`)
   .join('')}</div>
 <div class="games">
  <button class="game big" data-g="mix"><span class="gi">${ic('shield')}</span><span><b>Mélange</b><small>10 questions : numéro → titre et titre → numéro</small></span></button>
  <button class="game" data-g="symq"><span class="gi">${ic('qcm')}</span><span><b>Quelle est cette mesure ?</b><small>je vois le numéro, je trouve le titre</small></span></button>
  <button class="game" data-g="symf"><span class="gi">${ic('search')}</span><span><b>Trouve le bon numéro</b><small>je lis le titre, je touche le badge</small></span></button>
  <button class="game" data-g="mem"><span class="gi">${ic('mem')}</span><span><b>Memory des mesures</b><small>6 paires numéro ↔ titre</small></span></button>
 </div>
 <h2 class="sec">Le tableau <small>${L().length} mesures${th === 'all' ? '' : ' · ' + esc(THEMES[th][0].toLowerCase())}</small></h2>
 <div class="note"><div class="scroll"><table><thead><tr><th>N°</th><th>Mesure</th><th>À quoi elle sert</th></tr></thead><tbody>${L()
   .map(
     c =>
       `<tr><td><b style="color:${THEMES[c.th][1]}">${c.id}</b></td><td>${esc(c.n)}${c.nw ? ' <span class="tag">2022</span>' : ''}</td><td>${esc(c.but)}</td></tr>`
   )
   .join('')}</tbody></table></div></div></div>`;
    $('#bk').onclick = () => go(back);
    $$('[data-th]').forEach(b => (b.onclick = () => ((th = b.dataset.th), draw())));
    const o = { title: 'Annexe A', c: '#1d2b4f', back: () => symView(back, themes) };
    $$('[data-g]').forEach(
      b =>
        (b.onclick = () =>
          go(() => {
            const g = b.dataset.g,
              S2 = shuf(L());
            if (g === 'mix')
              play(
                S2.slice(0, 10).map((s, k) => ({
                  k: k % 2 ? 'symf' : 'symq',
                  s,
                  id: 'sym:' + s.id + (k % 2 ? 'f' : 'q')
                })),
                o
              );
            if (g === 'symq' || g === 'symf')
              play(
                S2.slice(0, 10).map(s => ({ k: g, s, id: 'sym:' + s.id + g.slice(-1) })),
                o
              );
            if (g === 'mem') play([{ k: 'mem', p: S2.slice(0, 6).map(s => ['A.' + s.id, s.n]) }], o);
          }))
    );
  };
  draw();
}
