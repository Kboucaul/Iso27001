import sys, json, asyncio
from playwright.sync_api import sync_playwright
ROOT = sys.argv[1]
SHOTS = sys.argv[2] if len(sys.argv) > 2 else None
errs = []
with sync_playwright() as p:
    b = p.chromium.launch(args=['--no-sandbox'])
    ctx = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
    pg = ctx.new_page()
    pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
    pg.on('console', lambda m: m.type == 'error' and errs.append('CONSOLE ' + m.text))
    pg.route('**/fonts.googleapis.com/**', lambda r: r.abort())
    pg.route('**/fonts.gstatic.com/**', lambda r: r.abort())
    pg.goto('file://' + ROOT + '/index.html')
    pg.wait_for_timeout(500)
    res = pg.evaluate(r"""() => {
      const out = { mods: [], bad: [], gens: [], atel: {} };
      for (const m of MODS) {
        out.mods.push([m.id, m.ex.length, (m.gloss||[]).length]);
        const seen = new Set();
        m.ex.forEach((e, i) => {
          const where = m.id + '#' + i + ' ' + e.k + ' ' + String(e.t).slice(0, 50);
          if (!e.t) out.bad.push(where + ' : sans énoncé');
          if (seen.has(e.k + e.t)) out.bad.push(where + ' : doublon'); seen.add(e.k + e.t);
          if (!['rel','cw','tri','ord'].includes(e.k) && !(e.x && String(e.x).trim().length > 3)) out.bad.push(where + ' : pas d’explication');
          if (e.k === 'qcm') { if (!(e.a && e.a.length >= 2) || new Set(e.a).size !== e.a.length || e.a.some(x => !x)) out.bad.push(where + ' : options'); }
          if (e.k === 'vf' && typeof e.v !== 'boolean') out.bad.push(where + ' : vf');
          if (e.k === 'trou' && !/\[.+?\]/.test(e.t)) out.bad.push(where + ' : trou');
          if (e.k === 'err' && !/\{.+?\|.+?\}/.test(e.t)) out.bad.push(where + ' : err');
          if (e.k === 'num' && !isFinite(e.r)) out.bad.push(where + ' : num');
          if (e.k === 'rel' && !(e.p && e.p.length >= 3)) out.bad.push(where + ' : rel');
          if (e.k === 'rel' && new Set(e.p.map(x => x[1])).size !== e.p.length) out.bad.push(where + ' : rel doublon');
          if (e.k === 'ord' && !(e.s && e.s.length >= 3)) out.bad.push(where + ' : ord');
          if (e.k === 'cw' && !(e.w && e.w.length >= 4)) out.bad.push(where + ' : cw');
        });
      }
      // générateurs
      for (const g of Object.keys(GENS)) {
        let ko = 0;
        for (let i = 0; i < 200; i++) { try { const it = GENS[g](); if (it.k === 'num' ? !isFinite(it.r) : !(it.a && it.a.length >= 2 && new Set(it.a).size === it.a.length)) ko++; if (!it.x) ko++; } catch (e) { ko += 1000; out.bad.push('GEN ' + g + ' ' + e.message); break; } }
        out.gens.push([g, ko]);
      }
      // rendu de chaque exercice
      const h = document.createElement('div'); document.body.append(h);
      let rendered = 0;
      for (const e of ALL) { try { R[e.k](e, h, () => {}); explainHTML(e, true, ''); rendered++; } catch (er) { out.bad.push('RENDU ' + e.id + ' ' + er.message); } }
      for (const s of SYM.slice(0, 20)) { R.symq({ k: 'symq', s }, h, () => {}); R.symf({ k: 'symf', s }, h, () => {}); }
      out.rendered = rendered; h.remove();
      // ateliers
      const A = out.atel;
      A.risk = RK_SC.map(sc => { const s = rkSolve(sc), e = rkEval(sc, s.sel, s.decs), bad = rkEval(sc, new Set(), sc.risks.map(() => 'acc')); return e.okAll && e.inBudget && !(bad.okAll && bad.inBudget); });
      A.dda = DA_SC.map(sc => sc.ctl.every(([id]) => { const t = daTruth(sc, id), opts = daOptions(sc, t.app).map(o => o[0]); return t.app ? t.inc.some(j => opts.includes(j)) : opts.includes(t.exc); }) && sc.ctl.some(([id]) => !daTruth(sc, id).app || true));
      A.ddaExcl = DA_SC.map(sc => sc.ctl.filter(([id]) => !daTruth(sc, id).app).length);
      A.crise = CR_SC.map(sc => { const mk = () => ({ t: 0, mach: sc.m0, exfil: 0, contained: false, ev: false, evLost: false, erad: false, restored: false, reinf: false, done: [], notif: {} });
        const s = mk(); crRef(sc).forEach(a => crStep(sc, s, a)); const good = crScore(sc, s).score;
        const w = mk(); ['attendre', 'payer', 'attendre'].filter(a => CR_ACT.find(x => x[0] === a)[3] == null || CR_ACT.find(x => x[0] === a)[3].includes(sc.ty)).forEach(a => crStep(sc, w, a)); const bad = crScore(sc, w).score;
        return [Math.round(good), Math.round(bad)]; });
      A.pca = PC_SC.map(sc => { const s = pcSolve(sc); const naive = { freq: 24, ret: 7, nas: true, cloud: false, off: false, immu: false, offLoc: 'site', site: false }; return [s && s.cost <= sc.budget && pcSim(sc, s.c).ok, !(pcSim(sc, naive).ok && pcCost(sc, naive) <= sc.budget)]; });
      A.acces = AC_SC.map(sc => [acCheck(sc.users).length, acCheck(acSolution(sc)).length]);
      A.audit = [AU_SC.length, AU_C.length, AU_C.every(c => AU_RULE[c[2]] && (CLAUSES.some(x => x[0] === c[1]) || CTRL.some(x => 'A.' + x.id === c[1])))];
      A.b3 = B3_SC.map(r => r.o.filter(o => o[7]).length);
      A.b3ctl = B3_SC.every(r => r.o.every(o => !o[7] || CTRL.some(c => c.id === o[7][0])));
      A.diag = [DCASES.length, DSC.length, DCASES.every(c => Object.keys(c.a).every(k => DQ.some(q => q[0] === k)))];
      A.proc = PROC_ITEMS.length;
      A.counts = Object.fromEntries(Object.entries({ risk: RK_SC, dda: DA_SC, crise: CR_SC, pca: PC_SC, acces: AC_SC }).map(([k, v]) => [k, v.length]));
      // Ascension
      const L = ascData(); out.ascN = L.length; let run = 1, maxRun = 1;
      for (let i = 1; i < L.length; i++) { run = L[i].m.id === L[i - 1].m.id ? run + 1 : 1; maxRun = Math.max(maxRun, run); }
      out.ascMaxRun = maxRun; out.ascKinds = L.reduce((a, x) => ((a[x.k] = (a[x.k] || 0) + 1), a), {});
      const keys = L.map(x => x.k + x.t); out.ascDup = keys.length - new Set(keys).size;
      out.anec = ANEC.length; out.ctrl = CTRL.length; out.dayPlan = [dayPlan('2026-12-12').join(','), dayPlan('2026-12-12').join(',')];
      return out;
    }""")
    print(json.dumps({k: v for k, v in res.items() if k != 'atel'}, ensure_ascii=False)[:3000])
    A = res['atel']
    print('risk ok', sum(A['risk']), '/', len(A['risk']))
    print('dda ok', sum(A['dda']), '/', len(A['dda']), 'exclusions', A['ddaExcl'])
    print('crise ref/bad', A['crise'])
    print('pca solve/naive-fails', sum(1 for a in A['pca'] if a[0]), sum(1 for a in A['pca'] if a[1]), '/', len(A['pca']))
    print('acces before/after', A['acces'])
    print('audit', A['audit'], 'b3', A['b3'], A['b3ctl'], 'diag', A['diag'], 'proc', A['proc'], A['counts'])
    print('ERRORS', errs[:20])
    b.close()
