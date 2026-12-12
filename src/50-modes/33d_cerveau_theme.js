/**
 * Cerveau : mini-jeu « Le bon thème » (ranger une mesure dans son thème de l'Annexe A)
 */

// ---------- Le bon thème ----------
function actTheme(ctx, end) {
  const N = 12,
    L = shuf(CTRL).slice(0, N);
  let i = 0,
    ok = 0,
    tt = 0,
    t0 = Date.now();
  const h = actFrame(ctx, 'Le bon thème');
  const draw = () => {
    const c = L[i];
    h.innerHTML = `<div class="kind">${ic('org')} Le bon thème · ${i + 1} / ${N}</div><div class="flashq">${esc(c.n)}</div><div class="opts">${Object.entries(
      THEMES
    )
      .map(([k, v]) => `<button class="opt" data-t="${k}">${esc(v[0])}</button>`)
      .join('')}</div>`;
    let busy = false;
    $$('[data-t]', h).forEach(
      b =>
        (b.onclick = () => {
          if (busy || ctx.stop) return;
          busy = true;
          $$('[data-t]', h).forEach(x => (x.disabled = true));
          const good = b.dataset.t === c.th;
          if (good) ok++;
          tt += (Date.now() - t0) / 1000;
          flash(h, good, `A.${c.id} : ${THEMES[c.th][0].toLowerCase()}`);
          i++;
          if (i >= N)
            return setTimeout(
              () =>
                end(
                  Math.round((ok / N) * 70 + (spd(tt / N, 2, 7) * 30 * ok) / N),
                  `${ok} / ${N} justes · ${fr(tt / N, 1)} s par mesure`
                ),
              400
            );
          setTimeout(
            () => {
              t0 = Date.now();
              draw();
            },
            good ? 150 : 900
          );
        })
    );
  };
  draw();
}
