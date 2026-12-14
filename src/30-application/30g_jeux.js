/**
 * Moteurs de jeux
 *
 * Rendu interactif de chaque type d'exercice (R[kind]) : QCM, vrai/faux, trous, relier, mots croisés, ordre, tri…
 */

const R = {};
R.qcm = (it, h, done) => {
  const op = it.fixed
    ? it.fixed.map(t => ({ t, ok: t === it.a[0] }))
    : shuf(it.a.map((t, k) => ({ t, ok: k === 0 })));
  h.innerHTML = `<div class="qt">${esc(it.t)}</div><div class="opts">${op.map((o, k) => `<button class="opt" data-k="${k}"><span class="l">${'ABCD'[k]}</span>${esc(o.t)}</button>`).join('')}</div>`;
  $$('.opt', h).forEach(
    b =>
      (b.onclick = () => {
        const o = op[+b.dataset.k];
        $$('.opt', h).forEach((x, k) => {
          x.disabled = true;
          if (op[k].ok) x.classList.add('ok');
        });
        if (!o.ok) b.classList.add('ko');
        done(o.ok, o.ok ? '' : 'Bonne réponse : ' + it.a[0]);
      })
  );
};
R.symq = (it, h, done) => {
  const pool = SYM.filter(s => s.id !== it.s.id && s.c === it.s.c);
  const op = shuf([it.s, ...shuf(pool).slice(0, 3)]);
  h.innerHTML = `<div class="symbig">${symSvg(it.s)}</div><div class="opts">${op.map((s, k) => `<button class="opt" data-k="${k}"><span class="l">${'ABCD'[k]}</span>${esc(s.n)}</button>`).join('')}</div>`;
  $$('.opt', h).forEach(
    b =>
      (b.onclick = () => {
        const s = op[+b.dataset.k];
        $$('.opt', h).forEach((x, k) => {
          x.disabled = true;
          if (op[k] === it.s) x.classList.add('ok');
        });
        if (s !== it.s) b.classList.add('ko');
        done(s === it.s, s === it.s ? '' : "C'était : " + it.s.n);
      })
  );
};
R.symf = (it, h, done) => {
  const pool = SYM.filter(s => s.id !== it.s.id);
  const op = shuf([it.s, ...shuf(pool).slice(0, 3)]);
  h.innerHTML = `<div class="qt">Touche le numéro de la mesure : « ${esc(it.s.n)} »</div><div class="symopts">${op.map((s, k) => `<button class="opt" data-k="${k}" aria-label="choix ${k + 1}">${symSvg(s)}</button>`).join('')}</div>`;
  $$('.opt', h).forEach(
    b =>
      (b.onclick = () => {
        const s = op[+b.dataset.k];
        $$('.opt', h).forEach((x, k) => {
          x.disabled = true;
          if (op[k] === it.s) x.classList.add('ok');
        });
        if (s !== it.s) b.classList.add('ko');
        done(s === it.s, s === it.s ? '' : 'Tu as touché : ' + s.n);
      })
  );
};
R.symd = (it, h, done) => {
  h.innerHTML = `<div class="qt">Dessine : « ${esc(it.s.n)} »</div><div class="draw"><canvas width="600" height="400"></canvas><div class="ghost" hidden>${symSvg(it.s)}</div></div><div class="acts"><button class="btn ghost" id="clr">Effacer</button><button class="btn y" id="cmp">Comparer avec le modèle</button></div><div id="self"></div>`;
  const cv = $('canvas', h),
    cx = cv.getContext('2d');
  let dn = false;
  const ink = getComputedStyle(document.body).color;
  cx.strokeStyle = ink;
  cx.lineWidth = 9;
  cx.lineCap = 'round';
  cx.lineJoin = 'round';
  const pt = e => {
    const r = cv.getBoundingClientRect();
    return [((e.clientX - r.left) * cv.width) / r.width, ((e.clientY - r.top) * cv.height) / r.height];
  };
  cv.onpointerdown = e => {
    dn = true;
    cv.setPointerCapture(e.pointerId);
    const [x, y] = pt(e);
    cx.beginPath();
    cx.moveTo(x, y);
    cx.lineTo(x + 0.1, y);
    cx.stroke();
  };
  cv.onpointermove = e => {
    if (!dn) return;
    const [x, y] = pt(e);
    cx.lineTo(x, y);
    cx.stroke();
  };
  cv.onpointerup = cv.onpointercancel = () => (dn = false);
  $('#clr', h).onclick = () => cx.clearRect(0, 0, cv.width, cv.height);
  $('#cmp', h).onclick = () => {
    $('.ghost', h).hidden = false;
    $('#self', h).innerHTML =
      `<p style="font-weight:800;margin:12px 0 6px">Le modèle est en vert. Ton dessin est-il juste ?</p><div class="vfrow"><button class="opt" id="sok">Oui, réussi</button><button class="opt" id="sko">Non, à revoir</button></div>`;
    $('#sok', h).onclick = () => {
      $$('#self button', h).forEach(b => (b.disabled = true));
      done(true);
    };
    $('#sko', h).onclick = () => {
      $$('#self button', h).forEach(b => (b.disabled = true));
      done(false);
    };
  };
};
R.vf = (it, h, done) => {
  h.innerHTML = `<div class="qt">${esc(it.t)}</div><div class="vfrow"><button class="opt" data-v="1">Vrai</button><button class="opt" data-v="0">Faux</button></div>`;
  $$('.opt', h).forEach(
    b =>
      (b.onclick = () => {
        const v = b.dataset.v === '1',
          ok = v === it.v;
        $$('.opt', h).forEach(x => {
          x.disabled = true;
          if ((x.dataset.v === '1') === it.v) x.classList.add('ok');
        });
        if (!ok) b.classList.add('ko');
        done(ok, ok ? '' : `C'était ${it.v ? 'VRAI' : 'FAUX'}.`);
      })
  );
};
R.trou = (it, h, done) => {
  const parts = it.t.split(/\[(.+?)\]/),
    ans = parts.filter((_, k) => k % 2);
  const bank = shuf([...ans, ...it.d].map((w, k) => ({ w, k })));
  const fill = ans.map(() => null);
  let cur = 0;
  const draw = () => {
    h.innerHTML = `<div class="qt" style="margin-bottom:6px">Complète avec les étiquettes.</div><div class="holes">${parts.map((p, k) => (k % 2 ? `<button class="slot${(k - 1) / 2 === cur ? ' cur' : ''}" data-s="${(k - 1) / 2}">${fill[(k - 1) / 2] != null ? esc(bank[fill[(k - 1) / 2]].w) : '&nbsp;'}</button>` : esc(p))).join('')}</div>
  <div class="bank">${bank.map((b, k) => `<button class="chip${fill.includes(k) ? ' used' : ''}" data-b="${k}">${esc(b.w)}</button>`).join('')}</div>
  <div class="acts"><button class="btn y" id="ok" ${fill.includes(null) ? 'disabled' : ''}>Valider</button></div>`;
    $$('.slot', h).forEach(
      s =>
        (s.onclick = () => {
          const k = +s.dataset.s;
          if (fill[k] != null) fill[k] = null;
          cur = k;
          draw();
        })
    );
    $$('.chip', h).forEach(
      c =>
        (c.onclick = () => {
          let k = fill[cur] == null ? cur : fill.indexOf(null);
          if (k < 0) return;
          fill[k] = +c.dataset.b;
          const nx = fill.indexOf(null);
          cur = nx < 0 ? k : nx;
          draw();
        })
    );
    $('#ok', h).onclick = check;
  };
  const check = () => {
    let all = true;
    $$('.slot', h).forEach((s, k) => {
      const good = bank[fill[k]].w.trim().toLowerCase() === ans[k].trim().toLowerCase();
      s.classList.add(good ? 'ok' : 'ko');
      s.disabled = true;
      if (!good) {
        all = false;
        s.innerHTML = `<s>${esc(bank[fill[k]].w)}</s>&nbsp;→ ${esc(ans[k])}`;
      }
      s.classList.remove('cur');
    });
    $$('.chip', h).forEach(c => (c.disabled = true));
    $('#ok', h).remove();
    done(all);
  };
  draw();
};
R.rel = (it, h, done) => {
  const L = shuf(it.p.map((p, k) => ({ t: p[0], k }))),
    Rr = shuf(it.p.map((p, k) => ({ t: p[1], k })));
  let sel = null,
    err = 0,
    n = 0;
  h.innerHTML = `<div class="qt">${esc(it.t)}</div><div class="cols"><div class="opts">${L.map(x => `<button class="opt" data-l="${x.k}">${esc(x.t)}</button>`).join('')}</div><div class="opts">${Rr.map(x => `<button class="opt" data-r="${x.k}">${esc(x.t)}</button>`).join('')}</div></div>`;
  $$('[data-l]', h).forEach(
    b =>
      (b.onclick = () => {
        $$('[data-l]', h).forEach(x => x.classList.remove('sel'));
        b.classList.add('sel');
        sel = +b.dataset.l;
      })
  );
  $$('[data-r]', h).forEach(
    b =>
      (b.onclick = () => {
        if (sel == null) {
          b.classList.add('shake');
          setTimeout(() => b.classList.remove('shake'), 400);
          return toast("Touche d'abord un élément à gauche");
        }
        const lb = $(`[data-l="${sel}"]`, h);
        if (it.p[+b.dataset.r][1] === it.p[sel][1]) {
          lb.classList.remove('sel');
          lb.classList.add('done');
          b.classList.add('done');
          sel = null;
          if (++n === it.p.length) done(err === 0, err ? `${err} erreur${err > 1 ? 's' : ''} en route.` : '');
        } else {
          err++;
          b.classList.add('shake');
          lb.classList.add('shake');
          setTimeout(() => {
            b.classList.remove('shake');
            lb.classList.remove('shake');
          }, 400);
        }
      })
  );
};
R.err = (it, h, done) => {
  const m = it.t.match(/^(.*?)\{(.+?)\|(.+?)\}(.*)$/),
    toks = [];
  const add = (s, g) =>
    s
      .split(/\s+/)
      .filter(Boolean)
      .forEach(w => toks.push({ w, g }));
  add(m[1], 0);
  add(m[2], 1);
  add(m[4], 0);
  h.innerHTML = `<div class="qt" style="margin-bottom:6px">Une erreur s'est glissée dans la phrase : touche-la.</div><div class="words">${toks.map((t, k) => `<button class="w" data-k="${k}">${esc(t.w)}</button>`).join(' ')}</div><div id="fx"></div>`;
  $$('.w', h).forEach(
    b =>
      (b.onclick = () => {
        const t = toks[+b.dataset.k];
        $$('.w', h).forEach(x => (x.disabled = true));
        $$('.w', h).forEach((x, k) => {
          if (toks[k].g) x.classList.add('ok');
        });
        if (!t.g) b.classList.add('ko');

        done(!!t.g);
      })
  );
};
R.ord = (it, h, done) => {
  let pool = shuf(it.s.map((s, k) => ({ s, k })));
  if (pool.every((p, k) => p.k === k)) pool.reverse();
  const ans = [];
  const draw = () => {
    h.innerHTML = `<div class="qt">${esc(it.t)}</div><div class="lbl">Ton ordre (touche pour retirer)</div><div class="olist">${ans.map((a, k) => `<button class="oitem" data-a="${k}"><span class="n">${k + 1}</span>${esc(a.s)}</button>`).join('') || '<p style="color:var(--ink2);margin:4px 0">Touche les étapes ci-dessous dans le bon ordre.</p>'}</div>
  <div class="lbl">Étapes à placer</div><div class="olist">${pool.map((p, k) => `<button class="oitem" data-p="${k}"><span class="n" style="background:var(--line2);color:var(--ink)">?</span>${esc(p.s)}</button>`).join('')}</div>
  <div class="acts"><button class="btn y" id="ok" ${pool.length ? 'disabled' : ''}>Valider</button></div>`;
    $$('[data-p]', h).forEach(
      b =>
        (b.onclick = () => {
          ans.push(pool.splice(+b.dataset.p, 1)[0]);
          draw();
        })
    );
    $$('[data-a]', h).forEach(
      b =>
        (b.onclick = () => {
          pool.push(ans.splice(+b.dataset.a, 1)[0]);
          draw();
        })
    );
    $('#ok', h).onclick = () => {
      let all = true;
      $$('[data-a]', h).forEach((b, k) => {
        const g = ans[k].k === k;
        if (!g) all = false;
        b.classList.add(g ? 'ok' : 'ko');
        b.disabled = true;
      });
      $('#ok', h).remove();
      done(all, all ? '' : 'Bon ordre : ' + it.s.map((s, k) => `${k + 1}) ${s}`).join(' · '));
    };
  };
  draw();
};
// Matrice des risques : choisir la menace, la vulnérabilité et les critères touchés
R.mat = (it, h, done) => {
  const mn = shuf(it.mn.map((t, k) => ({ t, ok: !k }))),
    vu = shuf(it.vu.map((t, k) => ({ t, ok: !k }))),
    sel = { mn: -1, vu: -1, cid: new Set() };
  const grp = (key, lab, arr) =>
    `<p class="mlab">${lab}</p><div class="opts matg" data-g="${key}">${arr.map((o, k) => `<button class="opt" data-k="${k}"><span class="l">${'ABC'[k]}</span>${esc(o.t)}</button>`).join('')}</div>`;
  h.innerHTML = `<div class="qt">${esc(it.t)}</div>${grp('mn', 'La menace', mn)}${grp('vu', 'La vulnérabilité exploitée', vu)}
  <p class="mlab">Les critères touchés</p><div class="cidb">${['C', 'I', 'D'].map(c => `<button class="opt" data-c="${c}"><b>${c}</b> ${{ C: 'Confidentialité', I: 'Intégrité', D: 'Disponibilité' }[c]}</button>`).join('')}</div>
  <div class="acts"><button class="btn y" id="mok" disabled>Valider</button></div>`;
  const ready = () => ($('#mok', h).disabled = sel.mn < 0 || sel.vu < 0 || !sel.cid.size);
  $$('.matg', h).forEach(g =>
    $$('.opt', g).forEach(
      b =>
        (b.onclick = () => {
          sel[g.dataset.g] = +b.dataset.k;
          $$('.opt', g).forEach(x => x.classList.toggle('sel', x === b));
          ready();
        })
    )
  );
  $$('[data-c]', h).forEach(
    b =>
      (b.onclick = () => {
        const c = b.dataset.c;
        sel.cid.has(c) ? sel.cid.delete(c) : sel.cid.add(c);
        b.classList.toggle('sel', sel.cid.has(c));
        ready();
      })
  );
  $('#mok', h).onclick = () => {
    const okM = mn[sel.mn].ok,
      okV = vu[sel.vu].ok,
      okC = [...sel.cid].sort().join('') === it.cid.split('').sort().join('');
    $$('.opt', h).forEach(x => (x.disabled = true));
    $$('.matg', h).forEach(g => {
      const arr = g.dataset.g === 'mn' ? mn : vu;
      $$('.opt', g).forEach((x, k) => {
        if (arr[k].ok) x.classList.add('ok');
        else if (x.classList.contains('sel')) x.classList.add('ko');
      });
    });
    $$('[data-c]', h).forEach(x => {
      const want = it.cid.includes(x.dataset.c);
      if (want) x.classList.add('ok');
      else if (sel.cid.has(x.dataset.c)) x.classList.add('ko');
    });
    $('#mok', h).remove();
    const ok = okM && okV && okC;
    done(
      ok,
      ok
        ? ''
        : `Bonne réponse : menace « ${it.mn[0]} », vulnérabilité « ${it.vu[0]} », critères ${it.cid.split('').join(', ')}`
    );
  };
};
R.tri = (it, h, done) => {
  const cats = Object.keys(it.g),
    chips = shuf(cats.flatMap(c => it.g[c].map(w => ({ w, c }))));
  const where = chips.map(() => null);
  let sel = null;
  const draw = () => {
    const chipH = k =>
      `<button class="chip${sel === k ? ' sel' : ''}" data-c="${k}">${esc(chips[k].w)}</button>`;
    h.innerHTML = `<div class="qt">${esc(it.t)}</div><p style="margin:-6px 0 8px;color:var(--ink2);font-weight:700;font-size:14px">Touche une étiquette, puis la case où la ranger.</p><div class="bank">${chips.map((c, k) => (where[k] == null ? chipH(k) : '')).join('') || '<span style="color:var(--ink2)">Tout est rangé !</span>'}</div>
  <div class="buckets">${cats.map((c, ci) => `<div class="bucket${sel != null ? ' hot' : ''}" data-k="${ci}" role="button" tabindex="0"><h4>${esc(c)}</h4>${chips.map((x, k) => (where[k] === ci ? chipH(k) : '')).join('')}</div>`).join('')}</div>
  <div class="acts"><button class="btn y" id="ok" ${where.includes(null) ? 'disabled' : ''}>Valider</button></div>`;
    $$('.chip', h).forEach(
      b =>
        (b.onclick = e => {
          e.stopPropagation();
          const k = +b.dataset.c;
          sel = sel === k ? null : k;
          draw();
        })
    );
    $$('.bucket', h).forEach(
      b =>
        (b.onclick = () => {
          if (sel == null) return;
          where[sel] = +b.dataset.k;
          sel = null;
          draw();
        })
    );
    $('#ok', h).onclick = () => {
      let all = true;
      $$('.bucket .chip', h).forEach(b => {
        const k = +b.dataset.c,
          g = cats[where[k]] === chips[k].c;
        if (!g) all = false;
        b.classList.add(g ? 'ok' : 'ko');
        b.disabled = true;
      });
      $$('.bucket', h).forEach(b => (b.onclick = null));
      $('#ok', h).remove();
      done(all, all ? '' : 'Les étiquettes en rouge sont mal rangées.');
    };
  };
  draw();
};
R.num = (it, h, done) => {
  h.innerHTML = `<div class="qt">${esc(it.t)}</div><form class="numrow" id="f"><input id="v" inputmode="decimal" autocomplete="off" placeholder="Ta réponse" aria-label="Ta réponse"><span class="u">${esc(it.u || '')}</span></form><p style="color:var(--ink2);font-size:14px;font-weight:700;margin:6px 0 0">Virgule ou point acceptés. Arrondis raisonnablement.</p><div class="acts"><button class="btn y" id="ok">Valider</button></div>`;
  const go2 = e => {
    if (e) e.preventDefault();
    const raw = $('#v', h).value.replace(/\s/g, '').replace(',', '.');
    if (raw === '' || isNaN(+raw)) return toast('Entre un nombre');
    const v = +raw,
      r = it.r;
    const ok =
      it.tol === 0 ? Math.abs(v - r) < 1e-6 : Math.abs(v - r) <= Math.max(Math.abs(r) * it.tol, 0.005);
    $('#v', h).disabled = true;
    $('#ok', h).remove();
    $('#v', h).style.borderColor = ok ? 'var(--ok)' : 'var(--ko)';
    done(ok, `Réponse attendue : ${String(Math.round(r * 1000) / 1000).replace('.', ',')} ${it.u || ''}`);
  };
  $('#f', h).onsubmit = go2;
  $('#ok', h).onclick = go2;
  setTimeout(() => {
    const i = $('#v', h);
    if (i && matchMedia('(pointer:fine)').matches) i.focus();
  }, 50);
};
// --- mots croisés ---
/**
 * Moteurs de jeux (2/2) : mots croisés, mots mêlés, mot mystère, memory
 */
