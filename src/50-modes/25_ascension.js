/**
 * Mode Ascension
 *
 * 10 000 questions toujours dans le même ordre, de la plus simple à la plus difficile.
 */

function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function withSeed(seed, fn) {
  const o = Math.random;
  Math.random = mulberry32(seed);
  try {
    return fn();
  } finally {
    Math.random = o;
  }
}
const ASC_TARGET = 10000;
let ASC_N = ASC_TARGET;
let ASC = null;
const strip = s => s.replace(/\*\*/g, '').replace(/\*/g, '').trim();
const ASC_V = 2,
  ASC_GCAP = 600;
const GCAP = { cycle: 40, matrice: 120, delai72: 150, amende: 150 };
const MT = {
  fond: 1,
  normes: 1.3,
  smsi: 1.8,
  contexte: 1.8,
  leader: 1.8,
  support: 1.8,
  projet: 2,
  objdoc: 2.2,
  aorg: 2.4,
  app: 2.2,
  atech: 2.6,
  fonction: 2.4,
  incidents: 2.6,
  mesure: 2.6,
  risques: 3,
  traitement: 3.2,
  audit: 3,
  amelio: 2.8,
  certif: 3
};
const GT = {
  risque: 1.3,
  matrice: 1.5,
  cycle: 1.6,
  ecart: 1.8,
  kpi: 1.8,
  echant: 2,
  residuel: 2,
  aro: 2,
  jours: 2.2,
  patch: 2.2,
  delai72: 2.4,
  ale: 2.6,
  dispo: 2.8,
  tendance: 2.8,
  rpo: 2.8,
  restau: 3,
  entropie: 3.2,
  amende: 3.2,
  rosi: 3.6
};
const LEVELS = [
  'Échauffement',
  'Les bases',
  'Apprenti SMSI',
  'Référent sécurité',
  'Compagnon SMSI',
  'Analyste de risques',
  'Chef de projet SMSI',
  'Auditeur interne',
  'Implementer',
  'Lead Implementer'
];
const lvl = i => LEVELS[Math.min(9, Math.floor(i / (ASC_N / 10)))];
function coursQs(m) {
  const out = [],
    lines = m.cours.split('\n').map(l => l.trim());
  const pool = [
    ...new Set((m.cours.match(/\*\*(.+?)\*\*/g) || []).map(x => x.slice(2, -2)).filter(x => x.length <= 45))
  ];
  const dig = s => /\d/.test(s),
    N = lines.length,
    seenT = new Set();
  let h = '',
    tb = null,
    tbH = '',
    tbPos = 0;
  const tag = (it, src, pos, extra = 0) => {
    it.src = src;
    it.pos = pos;
    it.dx = extra;
    return it;
  };
  const flushT = () => {
    if (!tb || tb.length < 3) {
      tb = null;
      return;
    }
    const head = tb[0].map(strip),
      rows = tb.slice(1).map(r => r.map(strip)),
      firsts = rows.map(r => r[0]);
    for (const r of rows)
      for (let c = 1; c < head.length; c++) {
        if (firsts.filter(x => x === r[0]).length > 1) continue;
        const a = r[c];
        if (!a || a.length > 90) continue;
        const ds = [...new Set(rows.map(x => x[c]).filter(x => x && x !== a))];
        if (ds.length < 2) continue;
        const dd = shuf(ds).slice(0, 3);
        out.push(
          tag(
            q(
              `Dans le tableau « ${tbH} » du cours, pour la ligne « ${r[0]} », que trouve-t-on dans la colonne « ${head[c]} » ?`,
              [a, ...dd],
              `Tableau du cours : ${m.t}`
            ),
            'table',
            tbPos,
            dig(a) ? 0.3 : 0
          )
        );
        const col = rows.map(x => x[c]);
        if (col.filter(x => x === a).length === 1) {
          const rs = shuf([...new Set(firsts)].filter(x => x !== r[0])).slice(0, 3);
          if (rs.length >= 2)
            out.push(
              tag(
                q(
                  `Dans le tableau « ${tbH} » du cours, quelle ligne a « ${a} » dans la colonne « ${head[c]} » ?`,
                  [r[0], ...rs],
                  `Tableau du cours : ${m.t}`
                ),
                'tableR',
                tbPos,
                0.2
              )
            );
        }
        out.push(
          tag(
            vf(
              `Dans le tableau « ${tbH} », pour « ${r[0]} », la colonne « ${head[c]} » indique : ${a}.`,
              true,
              `Tableau du cours : ${m.t}`
            ),
            'vfTab',
            tbPos,
            0
          )
        );
        out.push(
          tag(
            vf(
              `Dans le tableau « ${tbH} », pour « ${r[0]} », la colonne « ${head[c]} » indique : ${dd[0]}.`,
              false,
              `Faux : c'est ${a}. Tableau du cours : ${m.t}`
            ),
            'vfTabF',
            tbPos,
            dig(a) ? 0.3 : 0
          )
        );
      }
    tb = null;
  };
  lines.forEach((ln, li) => {
    const pos = li / N;
    if (ln.startsWith('|')) {
      if (!tb) {
        tb = [];
        tbH = h;
        tbPos = pos;
      }
      tb.push(
        ln
          .replace(/^\||\|$/g, '')
          .split('|')
          .map(x => x.trim())
      );
      return;
    }
    flushT();
    if (ln.startsWith('# ')) {
      h = strip(ln.slice(2)).replace(/^\d+\.\s*/, '');
      return;
    }
    if (ln.startsWith('## ')) {
      h = strip(ln.slice(3));
      return;
    }
    const body = ln.replace(/^(- |> |! |= )/, '');
    const bs = (body.match(/\*\*(.+?)\*\*/g) || []).map(x => x.slice(2, -2));
    for (const b of bs) {
      if (b.length > 45 || b.length < 2) continue;
      const cand = pool.filter(x => x !== b && dig(x) === dig(b) && !body.includes('**' + x + '**'));
      if (cand.length < 3) continue;
      const txt = body
        .replace('**' + b + '**', '_____')
        .replace(/\*\*/g, '')
        .replace(/\*/g, '');
      if (txt.length < 30 || /:\s*_____\s*$/.test(txt)) continue;
      const near = shuf(cand)
        .sort((x, y) => Math.abs(x.length - b.length) - Math.abs(y.length - b.length))
        .slice(0, 6);
      const ds = shuf(near).slice(0, 3),
        src = `Cours : ${m.t} › ${h}`,
        d = dig(b) ? 0.3 : 0;
      out.push(
        tag(q(`Complète la phrase du cours (${h || m.t}) : ${txt}`, [b, ...ds], src), 'cloze', pos, d)
      );
      const full = strip(body);
      if (full.length <= 220 && !seenT.has(full)) {
        seenT.add(full);
        out.push(tag(vf(`${h || m.t} : ${full}`, true, src), 'vfT', pos, 0));
      }
      if (txt.length <= 220)
        ds.slice(0, 2).forEach(w =>
          out.push(
            tag(
              vf(
                `${h || m.t} : ${txt.replace('_____', w)}`,
                false,
                `Faux : il ne fallait pas « ${w} » mais « ${b} ». La phrase juste : ${full}`
              ),
              'vfF',
              pos,
              d
            )
          )
        );
    }
  });
  flushT();
  return out;
}
const KB = {
  ordS: 2.6,
  triS: 2.3,
  tableR: 1.8,
  vfTab: 0.3,
  vfTabF: 1.2,
  glossVT: 0.4,
  glossVF: 0.8,
  qvf: 1,
  vfT: 0,
  glossTD: 0.6,
  vfS: 0.6,
  symq: 0.8,
  symf: 1,
  vfF: 1,
  cloze: 1,
  qcmS: 1.1,
  glossDT: 1.2,
  table: 1.6,
  multi: 1.6,
  trouS: 1.4,
  errS: 2,
  numS: 2.2
};
function ascScore(it, m) {
  let s = 0.6 * (MT[m.id] || 2.5) + 0.5 * (it.pos || 0) + (it.dx || 0) + Math.random() * 0.4;
  if (it.src === 'gen') s += (GT[it.g] || 2.5) + Math.random() * 0.5;
  else s += KB[it.src] || 1;
  if (it.k === 'trou') s += 0.15 * ((it.t.match(/\[/g) || []).length - 1);
  if (it.k === 'err') s += 0.2 * ((it.t.match(/\{/g) || []).length - 1);
  const L = (it.t || '').length;
  if (L > 150) s += 0.3;
  if (L > 250) s += 0.3;
  return s;
}
function buildAsc() {
  return withSeed(20261212, () => {
    const P = [],
      keys = new Set();
    const key = it => it.k + '|' + it.t + '|' + JSON.stringify(it.a ? it.a[0] : it.r != null ? it.r : it.v);
    const add = (it, m, src) => {
      const k = key(it);
      if (keys.has(k)) return false;
      keys.add(k);
      const o = { ...it, m: it.m || m };
      if (src) o.src = src;
      o.sc = ascScore(o, m);
      P.push(o);
      return true;
    };
    const G0 = m => (m.gloss || []).slice(0, m._g0 != null ? m._g0 : (m.gloss || []).length),
      E0 = m => m.ex.filter(e => !e._new);
    const allDefs = MODS.flatMap(m => G0(m).map(g => g[1])),
      allTerms = MODS.flatMap(m => G0(m).map(g => g[0]));
    for (const m of MODS) {
      coursQs(m).forEach(x => add(x, m));
      const mg = G0(m),
        mx = E0(m);
      mg.forEach(([t, d], gi) => {
        const pos = (gi / mg.length) * 0.5;
        const ds = (mg.length >= 4 ? mg.map(g => g[1]) : allDefs).filter(x => x !== d);
        add(
          { ...q(`Que signifie « ${t} » ?`, [d, ...shuf(ds).slice(0, 3)], `Vocabulaire : ${m.t}`), pos },
          m,
          'glossTD'
        );
        const ts = (mg.length >= 4 ? mg.map(g => g[0]) : allTerms).filter(x => x !== t);
        add(
          {
            ...q(`Quel mot correspond à : « ${d} » ?`, [t, ...shuf(ts).slice(0, 3)], `Vocabulaire : ${m.t}`),
            pos
          },
          m,
          'glossDT'
        );
        add({ ...vf(`${t} : ${d}`, true, `Vocabulaire : ${m.t}`), pos }, m, 'glossVT');
        const od = pick(ds);
        add({ ...vf(`${t} : ${od}`, false, `Faux. ${t} : ${d}`), pos }, m, 'glossVF');
      });
      mx.forEach((e, ei) => {
        const src = {
          qcm: 'qcmS',
          vf: 'vfS',
          trou: 'trouS',
          err: 'errS',
          num: 'numS',
          ord: 'ordS',
          tri: 'triS'
        }[e.k];
        if (src) add({ ...e, pos: ei / mx.length }, m, src);
      });
      mx.filter(e => e.k === 'qcm' && e.t.length < 200).forEach((e, ei) => {
        const pos = ei / mx.length,
          ok = Math.random() < 0.5,
          w = ok ? e.a[0] : pick(e.a.slice(1));
        add(
          {
            ...vf(
              `Question : « ${e.t.replace(/\s*[?:]\s*$/, '')} ? » Réponse proposée : « ${w} ». Est-ce la bonne réponse ?`,
              ok,
              ok
                ? e.x || `Oui, la bonne réponse est « ${e.a[0]} ».`
                : `Non : la bonne réponse est « ${e.a[0]} ». ${e.x || ''}`
            ),
            _m: m.id,
            pos
          },
          m,
          'qvf'
        );
      });
    }
    const modOfTh = { O: 'aorg', P: 'app', Ph: 'app', T: 'atech' };
    SYM.forEach(sy => {
      const sch = MODS.find(m => m.id === modOfTh[sy.th]) || MODS[0];
      add({ k: 'symq', s: sy, t: 'Mesure A.' + sy.id, x: `Annexe A ${sy.id} : ${sy.n}` }, sch, 'symq');
      add({ k: 'symf', s: sy, t: 'Trouve : ' + sy.n, x: `Annexe A ${sy.id} : ${sy.n}` }, sch, 'symf');
    });
    ascReferentiel(add);
    // complète avec des calculs générés (toujours les mêmes grâce à la graine)
    const gm = MODS.flatMap(m => (m.gens || []).filter(g => GENS[g]).map(g => [g, m])).filter(
      (x, i, a) => a.findIndex(y => y[0] === x[0]) === i
    );
    let live = gm.slice(),
      round = 0;
    while (P.length < ASC_TARGET && live.length && round < ASC_GCAP) {
      const next = [];
      for (const [g, m] of live) {
        if (P.length >= ASC_TARGET) break;
        if (round >= (GCAP[g] || 480)) continue;
        let got = false;
        for (let t = 0; t < 40 && !got; t++) {
          const it = GENS[g]();
          it.g = g;
          got = add(it, m, 'gen');
        }
        if (got) next.push([g, m]);
      }
      live = next;
      round++;
    }
    // difficulté globale + rang dans son thème : chaque niveau garde des thèmes variés
    P.sort((a, b) => a.sc - b.sc);
    P.forEach((x, i) => (x.gr = i / P.length));
    const byM = {};
    P.forEach(x => (byM[x.m.id] = byM[x.m.id] || []).push(x));
    Object.values(byM).forEach(a => a.forEach((x, i) => (x.lr = i / a.length)));
    P.forEach(x => (x.key = 0.6 * x.gr + 0.4 * x.lr));
    P.sort((a, b) => a.key - b.key);
    // dans chaque tranche de 40 étages, on alterne les thèmes
    const L = [];
    for (let i = 0; i < P.length; i += 100) {
      const blk = P.slice(i, i + 100),
        by = new Map();
      blk.forEach(x => {
        const k = x.g || x.m.id;
        if (!by.has(k)) by.set(k, []);
        by.get(k).push(x);
      });
      const gs = [...by.values()];
      while (gs.some(g => g.length)) for (const g of gs) if (g.length) L.push(g.shift());
    }
    // jamais plus de 2 questions du même module à la suite
    for (let i = 2; i < L.length; i++) {
      if (L[i].m.id === L[i - 1].m.id && L[i].m.id === L[i - 2].m.id) {
        let j = i + 1;
        while (j < L.length && L[j].m.id === L[i].m.id) j++;
        if (j < L.length) L.splice(i, 0, L.splice(j, 1)[0]);
        else {
          // plus rien de différent après : on remonte cette question plus tôt, entre deux autres modules
          const x = L.splice(i, 1)[0];
          let k = i - 1;
          while (
            k > 1 &&
            (L[k - 1].m.id === x.m.id ||
              L[k].m.id === x.m.id ||
              (k > 1 && L[k - 2].m.id === x.m.id && L[k - 1].m.id === x.m.id))
          )
            k--;
          L.splice(k, 0, x);
          i--;
        }
      }
    }
    ASC_N = Math.min(ASC_TARGET, L.length);
    return L.slice(0, ASC_N);
  });
}
