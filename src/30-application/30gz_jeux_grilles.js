/**
 * Mini-jeux (suite)
 */

function buildCW(list) {
  const words = list.map(([w, q]) => ({ w: norm(w), q })).filter(x => x.w.length >= 3);
  let best = null;
  for (let att = 0; att < 40; att++) {
    const order = [words[0], ...shuf(words.slice(1))].sort((a, b) => (att % 2 ? 0 : b.w.length - a.w.length));
    const G = new Map(),
      D = new Map(),
      placed = [];
    const key = (r, c) => r + ',' + c;
    const can = (w, r, c, dr, dc, first) => {
      if (G.has(key(r - dr, c - dc)) || G.has(key(r + dr * w.length, c + dc * w.length))) return -1;
      let x = 0;
      for (let i = 0; i < w.length; i++) {
        const rr = r + dr * i,
          cc = c + dc * i,
          k = key(rr, cc);
        if (G.has(k)) {
          if (G.get(k) !== w[i] || D.get(k) === (dr ? 'v' : 'h') || D.get(k) === 'x') return -1;
          x++;
        } else {
          if (G.has(key(rr + dc, cc + dr)) || G.has(key(rr - dc, cc - dr))) return -1;
        }
      }
      return first || x ? x : -1;
    };
    const put = (o, r, c, dr, dc) => {
      for (let i = 0; i < o.w.length; i++) {
        const k = key(r + dr * i, c + dc * i);
        D.set(k, G.has(k) ? 'x' : dr ? 'v' : 'h');
        G.set(k, o.w[i]);
      }
      placed.push({ ...o, r, c, dir: dr ? 'v' : 'h' });
    };
    put(order[0], 0, 0, 0, 1);
    for (const o of order.slice(1)) {
      const opts = [];
      for (const [k, ch] of G) {
        const [r0, c0] = k.split(',').map(Number);
        for (let i = 0; i < o.w.length; i++)
          if (o.w[i] === ch)
            for (const [dr, dc] of [
              [0, 1],
              [1, 0]
            ]) {
              const r = r0 - dr * i,
                c = c0 - dc * i,
                s = can(o.w, r, c, dr, dc);
              if (s > 0) opts.push([s + Math.random(), r, c, dr, dc]);
            }
      }
      if (opts.length) {
        opts.sort((a, b) => b[0] - a[0]);
        const [, r, c, dr, dc] = opts[0];
        put(o, r, c, dr, dc);
      }
    }
    let r0 = 1e9,
      c0 = 1e9,
      r1 = -1e9,
      c1 = -1e9;
    for (const k of G.keys()) {
      const [r, c] = k.split(',').map(Number);
      r0 = Math.min(r0, r);
      c0 = Math.min(c0, c);
      r1 = Math.max(r1, r);
      c1 = Math.max(c1, c);
    }
    const sc = placed.length * 100 - (r1 - r0 + 1) * (c1 - c0 + 1) * 0.5 - Math.abs(r1 - r0 - (c1 - c0)) * 3;
    if (!best || sc > best.sc)
      best = {
        sc,
        placed: placed.map(p => ({ ...p, r: p.r - r0, c: p.c - c0 })),
        R: r1 - r0 + 1,
        C: c1 - c0 + 1
      };
  }
  const st = new Map();
  let n = 0;
  best.placed
    .sort((a, b) => a.r - b.r || a.c - b.c)
    .forEach(p => {
      const k = p.r + ',' + p.c;
      if (!st.has(k)) st.set(k, ++n);
      p.n = st.get(k);
    });
  return best;
}
R.cw = (it, h, done) => {
  const B = it.B || buildCW(it.w),
    cells = {};
  B.placed.forEach((p, wi) => {
    for (let i = 0; i < p.w.length; i++) {
      const r = p.r + (p.dir === 'v' ? i : 0),
        c = p.c + (p.dir === 'h' ? i : 0),
        k = r + ',' + c;
      (cells[k] || (cells[k] = { ch: p.w[i], ws: [] })).ws.push(wi);
    }
  });
  const avail = Math.min(h.clientWidth || 320, 640);
  const cs = Math.max(20, Math.min(38, Math.floor((avail - (B.C - 1) * 2) / B.C)));
  let cur = 0;
  const clue = d =>
    B.placed
      .map((p, k) => [p, k])
      .filter(([p]) => p.dir === d)
      .map(([p, k]) => `<li data-w="${k}"><b>${p.n}.</b> ${esc(p.q)} (${p.w.length})</li>`)
      .join('');
  h.innerHTML = `<div class="qt">${esc(it.t)}</div><div class="scroll"><div class="cwgrid" style="--cs:${cs}px;grid-template-columns:repeat(${B.C},var(--cs))">${Array.from(
    { length: B.R * B.C },
    (_, i) => {
      const r = Math.floor(i / B.C),
        c = i % B.C,
        k = r + ',' + c,
        x = cells[k];
      if (!x) return '<div class="cwc b"></div>';
      const nb = B.placed.find(p => p.r === r && p.c === c);
      return `<div class="cwc" data-k="${k}">${nb ? `<span class="nb">${nb.n}</span>` : ''}<input autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="case"></div>`;
    }
  ).join('')}</div></div>
 <div class="clues"><div><h4>Horizontalement →</h4><ol>${clue('h')}</ol></div><div><h4>Verticalement ↓</h4><ol>${clue('v')}</ol></div></div>
 <div class="acts"><button class="btn ghost" id="hint">Une lettre</button><button class="btn ghost" id="sol">Solution</button><button class="btn y" id="ok">Vérifier</button></div>`;
  const inp = k => $(`.cwc[data-k="${k}"] input`, h);
  const wcells = wi => {
    const p = B.placed[wi];
    return Array.from(
      { length: p.w.length },
      (_, i) => p.r + (p.dir === 'v' ? i : 0) + ',' + (p.c + (p.dir === 'h' ? i : 0))
    );
  };
  const hl = () => {
    $$('.cwc', h).forEach(c => c.classList.remove('hl'));
    wcells(cur).forEach(k => $(`.cwc[data-k="${k}"]`, h).classList.add('hl'));
    $$('.clues li', h).forEach(l => l.classList.toggle('cur', +l.dataset.w === cur));
  };
  let hints = 0,
    finished = false;
  $$('.cwc input', h).forEach(i => {
    const k = i.parentNode.dataset.k;
    // La case garde toujours UNE lettre : taper dans une case pleine remplace la lettre.
    let prev = '';
    const advance = () => {
      const cs2 = wcells(cur),
        p = cs2.indexOf(k);
      if (p >= 0 && p < cs2.length - 1) inp(cs2[p + 1]).focus();
    };
    const put = ch => {
      i.value = prev = ch;
      i.parentNode.classList.remove('ko', 'ok');
      if (ch) advance();
    };
    i.onfocus = () => {
      prev = i.value;
      if (!cells[k].ws.includes(cur)) cur = cells[k].ws[0];
      hl();
    };
    i.onclick = () => {
      const ws = cells[k].ws;
      if (ws.length > 1 && ws.includes(cur) && document.activeElement === i) {
        cur = ws[(ws.indexOf(cur) + 1) % ws.length];
        hl();
      }
    };
    // cas général (Safari, Chrome) : on intercepte la lettre avant qu'elle s'ajoute
    i.addEventListener('beforeinput', e => {
      if (e.inputType !== 'insertText' || !e.data) return;
      e.preventDefault();
      const ch = norm(e.data).slice(-1);
      if (ch) put(ch);
    });
    // secours (saisie prédictive, autres claviers) : on garde la lettre nouvellement tapée
    i.oninput = () => {
      const v = norm(i.value);
      let ch = v;
      if (v.length > 1)
        ch =
          (prev && v.startsWith(prev)
            ? v.slice(prev.length)
            : prev && v.endsWith(prev)
              ? v.slice(0, -prev.length)
              : v
          ).slice(-1) || v.slice(-1);
      if (ch) put(ch);
      else i.value = prev = '';
    };
    i.onkeydown = e => {
      if (e.key === 'Backspace' && !i.value) {
        const cs2 = wcells(cur),
          p = cs2.indexOf(k);
        if (p > 0) {
          e.preventDefault();
          const pr = inp(cs2[p - 1]);
          pr.value = '';
          pr.focus();
        }
      }
    };
  });
  $$('.clues li', h).forEach(
    l =>
      (l.onclick = () => {
        cur = +l.dataset.w;
        const f = wcells(cur).find(k => !inp(k).value) || wcells(cur)[0];
        inp(f).focus();
      })
  );
  const check = () => {
    let all = true;
    for (const k in cells) {
      const i = inp(k),
        g = i.value === cells[k].ch;
      i.parentNode.classList.toggle('ok', g && !!i.value);
      i.parentNode.classList.toggle('ko', !g && !!i.value);
      if (!g) all = false;
    }
    B.placed.forEach((p, wi) =>
      $(`.clues li[data-w="${wi}"]`, h).classList.toggle(
        'done',
        wcells(wi).every(k => inp(k).value === cells[k].ch)
      )
    );
    return all;
  };
  $('#ok', h).onclick = () => {
    if (finished) return;
    if (check()) {
      finished = true;
      $$('.cwc input', h).forEach(i => (i.disabled = true));
      done(
        hints <= (it.maxH != null ? it.maxH : 2),
        hints ? `Avec ${hints} lettre${hints > 1 ? 's' : ''} d'aide.` : 'Grille complète sans aide !'
      );
    } else toast('Il reste des cases vides ou fausses (en rouge).');
  };
  $('#hint', h).onclick = () => {
    const k = wcells(cur).find(k => inp(k).value !== cells[k].ch);
    if (!k) return;
    inp(k).value = cells[k].ch;
    hints++;
    check();
  };
  $('#sol', h).onclick = () => {
    if (finished) return;
    finished = true;
    for (const k in cells) {
      inp(k).value = cells[k].ch;
      inp(k).disabled = true;
    }
    check();
    done(false, 'Grille révélée : rejoue-la plus tard pour la réussir seul.');
  };
  if (it.give)
    B.placed.forEach((p, wi) => {
      const k = wcells(wi)[0],
        i = inp(k);
      i.value = cells[k].ch;
      i.disabled = true;
      i.parentNode.classList.add('given');
    });
  hl();
};
// --- mots mêlés ---
R.ws = (it, h, done) => {
  const words = it.w.map(([w]) => norm(w)).filter(w => w.length <= 11);
  const n = Math.min(12, Math.max(9, ...words.map(w => w.length)));
  let G, placed;
  for (let a = 0; a < 60; a++) {
    G = Array.from({ length: n }, () => Array(n).fill(''));
    placed = [];
    for (const w of shuf(words)) {
      let ok = false;
      for (let t = 0; t < 120 && !ok; t++) {
        const [dr, dc] = pick([
          [0, 1],
          [1, 0],
          [1, 1],
          [0, 1],
          [1, 0]
        ]);
        const r = ri(0, n - 1 - dr * (w.length - 1)),
          c = ri(0, n - 1 - dc * (w.length - 1));
        if (r < 0 || c < 0) continue;
        if ([...w].every((ch, i) => !G[r + dr * i][c + dc * i] || G[r + dr * i][c + dc * i] === ch)) {
          [...w].forEach((ch, i) => (G[r + dr * i][c + dc * i] = ch));
          placed.push({ w, r, c, dr, dc });
          ok = true;
        }
      }
    }
    if (placed.length >= Math.min(words.length, 6)) break;
  }
  const AB = 'AEIOURSTLNCMDP';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (!G[r][c]) G[r][c] = pick(AB.split(''));
  const avail = Math.min(h.clientWidth || 320, 560),
    cs = Math.max(22, Math.min(40, Math.floor((avail - (n - 1) * 3) / n)));
  const found = new Set();
  let a = null;
  h.innerHTML = `<div class="qt">Retrouve les ${placed.length} mots cachés (→, ↓ ou en diagonale ↘). Touche la 1re lettre puis la dernière.</div><div class="ws" style="--cs:${cs}px;grid-template-columns:repeat(${n},var(--cs))">${G.flatMap((row, r) => row.map((ch, c) => `<button data-r="${r}" data-c="${c}">${ch}</button>`)).join('')}</div><div class="wlist">${placed.map(p => `<span data-w="${p.w}">${p.w}</span>`).join('')}</div><div class="acts"><button class="btn ghost" id="give">J'abandonne</button></div>`;
  const cell = (r, c) => $(`.ws button[data-r="${r}"][data-c="${c}"]`, h);
  const mark = p => {
    for (let i = 0; i < p.w.length; i++) cell(p.r + p.dr * i, p.c + p.dc * i).classList.add('f');
    $(`.wlist span[data-w="${p.w}"]`, h).classList.add('f');
  };
  $$('.ws button', h).forEach(
    b =>
      (b.onclick = () => {
        const r = +b.dataset.r,
          c = +b.dataset.c;
        if (!a) {
          a = [r, c];
          b.classList.add('a');
          return;
        }
        cell(a[0], a[1]).classList.remove('a');
        const p = placed.find(
          p =>
            !found.has(p.w) &&
            ((p.r === a[0] &&
              p.c === a[1] &&
              p.r + p.dr * (p.w.length - 1) === r &&
              p.c + p.dc * (p.w.length - 1) === c) ||
              (p.r === r &&
                p.c === c &&
                p.r + p.dr * (p.w.length - 1) === a[0] &&
                p.c + p.dc * (p.w.length - 1) === a[1]))
        );
        a = null;
        if (p) {
          found.add(p.w);
          mark(p);
          if (found.size === placed.length) {
            $('#give', h).remove();
            done(true, 'Tous les mots sont trouvés !');
          }
        } else {
          b.classList.add('shake');
          setTimeout(() => b.classList.remove('shake'), 350);
        }
      })
  );
  $('#give', h).onclick = () => {
    placed.forEach(mark);
    $('#give', h).remove();
    done(found.size === placed.length, `${found.size} mot(s) trouvé(s) sur ${placed.length}.`);
  };
};
// --- mot mystère ---
R.hang = (it, h, done) => {
  const w = norm(it.w[0]),
    clue = it.w[1],
    got = new Set();
  let lives = 7,
    over = false;
  const fuse = on =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="${on ? 'var(--ink)' : 'var(--ko)'}" stroke-width="2" style="opacity:${on ? 1 : 0.4}">${on ? IC.fuse : IC.fuse + '<path d="M10 9l4 6"/>'}</svg>`;
  const draw = () => {
    const win = [...w].every(ch => got.has(ch));
    h.innerHTML = `<div class="qt">Indice : ${esc(clue)}</div><div class="fuses" aria-label="${lives} essais restants">${Array.from({ length: 7 }, (_, i) => fuse(i < lives)).join('')}</div><div class="mystery">${[...w].map(ch => `<span>${got.has(ch) || over ? ch : ''}</span>`).join('')}</div><div class="kbd">${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
      .split('')
      .map(
        ch =>
          `<button data-l="${ch}" ${got.has(ch) || over || win ? 'disabled' : ''} class="${got.has(ch) && w.includes(ch) ? 'ok' : ''}">${ch}</button>`
      )
      .join('')}</div>`;
    $$('.kbd button', h).forEach(
      b =>
        (b.onclick = () => {
          const l = b.dataset.l;
          got.add(l);
          if (!w.includes(l)) lives--;
          if (lives <= 0) over = true;
          draw();
          const win2 = [...w].every(ch => got.has(ch));
          if (win2) done(true, `Le mot était ${w}.`);
          else if (over) done(false, `Le mot était ${w}.`);
        })
    );
  };
  draw();
};
// --- memory ---
R.mem = (it, h, done) => {
  const cards = shuf(
    it.p.flatMap((p, k) => [
      { t: p[0], k, s: p.s0, side: 0 },
      { t: p[1], k, s: p.s1, side: 1 }
    ])
  );
  const pairOK = (x, y) =>
    x.k === y.k || (x.side !== y.side && (x.side ? it.p[y.k][1] === x.t : it.p[x.k][1] === y.t));
  let up = [],
    got = 0,
    moves = 0,
    lock = false;
  h.innerHTML = `<div class="qt">Retourne deux cartes qui vont ensemble.</div><div class="mem">${cards.map((c, i) => `<button class="mc" data-i="${i}"><span class="back">?</span></button>`).join('')}</div><p id="mv" style="font-weight:800;color:var(--ink2)">0 coup</p>`;
  const face = c => (c.s ? symSvg(c.s) : esc(c.t));
  $$('.mc', h).forEach(
    b =>
      (b.onclick = () => {
        const i = +b.dataset.i;
        if (lock || up.includes(i) || b.classList.contains('done')) return;
        b.classList.add('up');
        b.innerHTML = face(cards[i]);
        up.push(i);
        if (up.length === 2) {
          moves++;
          $('#mv', h).textContent = moves + ' coups';
          const [a, c] = up;
          if (pairOK(cards[a], cards[c])) {
            [a, c].forEach(j => $(`.mc[data-i="${j}"]`, h).classList.add('done'));
            up = [];
            if (++got === it.p.length) {
              // Le Memory fait aussi appel à la chance : on ne perd jamais, on note le nombre de coups.
              const n = it.p.length,
                st = moves <= 2 * n ? 3 : moves <= 3 * n ? 2 : 1,
                key = 'memcoups:' + n,
                prev = S.best[key];
              if (!prev || moves < prev) S.best[key] = moves;
              save();
              done(
                true,
                `Terminé en ${moves} coups (minimum possible : ${n}) ${'★'.repeat(st)}${'☆'.repeat(3 - st)}. ${
                  !prev
                    ? ''
                    : moves < prev
                      ? `Nouveau record, l'ancien était ${prev} coups.`
                      : `Ton record : ${prev} coups.`
                }`
              );
            }
          } else {
            lock = true;
            setTimeout(() => {
              [a, c].forEach(j => {
                const e = $(`.mc[data-i="${j}"]`, h);
                e.classList.remove('up');
                e.innerHTML = '<span class="back">?</span>';
              });
              up = [];
              lock = false;
            }, 900);
          }
        }
      })
  );
};
