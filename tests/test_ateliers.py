import sys
from playwright.sync_api import sync_playwright
ROOT = sys.argv[1]
JS = r"""async () => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const click = sel => { const e = document.querySelector(sel); if (!e) throw new Error('absent ' + sel); e.click ? e.click() : e.dispatchEvent(new MouseEvent('click', { bubbles: true })); };
  const score = () => (document.querySelector('#res .fb b') || {}).textContent;
  const out = {};
  // risques
  for (const n of [0, 12, 29]) {
    const sc = RK_SC[n], sol = rkSolve(sc); rkPlay(sc, home);
    for (const id of sol.sel) { const c = document.querySelector(`[data-m="${id}"]`); c.checked = true; c.onchange(); }
    sol.decs.forEach((d, i) => click(`[data-r="${i}"][data-d="${d}"]`));
    click('#val'); out['risk' + n] = score();
  }
  // DdA
  for (const n of [0, 20]) {
    const sc = DA_SC[n]; daPlay(sc, home);
    for (const [id] of sc.ctl) { const t = daTruth(sc, id); click(`[data-c="${id}"][data-a="${t.app ? 'app' : 'exc'}"]`); const s = document.querySelector(`[data-j="${id}"]`); s.value = t.app ? t.inc[0] : t.exc; s.onchange(); }
    click('#val'); out['dda' + n] = score();
  }
  // crise
  for (const n of [0, 5, 27]) { const sc = CR_SC[n]; crPlay(sc, home); for (const a of crRef(sc)) click(`[data-a="${a}"]`); click('#fin'); out['crise' + n] = score(); }
  // sauvegardes
  for (const n of [0, 15, 29]) {
    const sc = PC_SC[n], c = pcSolve(sc).c; pcPlay(sc, home);
    click(`[data-k="freq"][data-v="${c.freq}"]`); click(`[data-k="ret"][data-v="${c.ret}"]`);
    for (const k of ['nas', 'cloud', 'off']) if (c[k]) click(`[data-k="${k}"]`);
    if (c.cloud) click(`[data-k="immu"][data-v="${c.immu}"]`);
    if (c.off) click(`[data-k="offLoc"][data-v="${c.offLoc}"]`);
    click(`[data-k="site"][data-v="${c.site}"]`);
    click('#sim'); out['pca' + n] = score();
  }
  // accès
  for (const n of [0, 28]) {
    const sc = AC_SC[n], tgt = acSolution(sc); acPlay(sc, home);
    tgt.forEach((u, i) => {
      for (const r of sc.cols) { const cur = document.querySelector(`[data-u="${i}"][data-r="${r}"]`); if (cur.classList.contains('on') !== u.r.includes(r)) cur.click(); }
      for (const x of ['mfa', 'on']) { const b = document.querySelector(`[data-u="${i}"][data-x="${x}"]`); if (b.classList.contains('on') !== !!u[x]) b.click(); }
    });
    out['acces' + n] = (document.querySelector('.anom') || {}).textContent; click('#val'); out['accesS' + n] = score();
  }
  // audit
  { const sc = AU_SC[3]; auPlay(sc, home); sc.cs.forEach((ci, k) => { click(`[data-k="${k}"][data-c="${AU_RULE[AU_C[ci][2]]}"]`); click(`[data-k="${k}"][data-r="${AU_C[ci][1]}"]`); }); click('#val'); out.audit = score(); }
  // 3D
  { const sc = B3_LIST[1]; b3Play(sc, home); sc.r.o.forEach((o, i) => o[7] && click(`.chip[data-o="${i}"]`)); click('[data-o="0"]'); click('#rl'); click('#fin'); out.b3 = score(); }
  // diagnostic : bon diagnostic
  { diagCall(null, home, 0, DSC[0]); click('[data-q="perim"]'); const c = DCASES[DSC[0].ci]; const n0 = document.querySelectorAll('.call .msg').length; [...document.querySelectorAll('[data-o]')].find(b => b.textContent === c.diag).click(); out.diag = document.querySelector('#fb .fb').className + ' msgs:' + n0 + ' stars:' + document.querySelectorAll('#fb .fb .st, #fb .fb svg').length; }
  // bulles : un niveau se lance
  { bulPlayLevel(0, 1, home); out.bul = document.querySelectorAll('.bbl').length; }
  // procédures
  { procHome(home); click('[data-p="0"]'); out.proc = document.querySelector('.kind').textContent; }
  // sauvegarde/restauration du code
  { const code = backupCode(); const xp = S.xp; S.xp = 0; restoreCode(code); out.backup = S.xp === xp && xp > 0; }
  return out;
}"""
with sync_playwright() as p:
    b = p.chromium.launch(args=['--no-sandbox'])
    pg = b.new_page(viewport={'width': 375, 'height': 812}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.route('**/fonts.g*/**', lambda r: r.abort())
    pg.goto('file://' + ROOT + '/index.html'); pg.wait_for_timeout(300)
    for k, v in pg.evaluate(JS).items(): print(k, '→', v)
    print('ERRORS', errs); b.close()
