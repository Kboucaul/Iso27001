"""Vérifie la banque « Quiz par section », les études de cas façon examen et les cas pratiques.

Usage : python3 tests/test_formation.py /chemin/vers/le/depot
"""
import json, sys
from playwright.sync_api import sync_playwright

ROOT = sys.argv[1]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    pg = b.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.route('**/fonts.g*/**', lambda r: r.abort())
    pg.goto(f'file://{ROOT}/index.html'); pg.wait_for_timeout(400)
    r = pg.evaluate("""() => {
      const all = PECB_Q.flatMap(s => s.items);
      return {
        sections: PECB_Q.length, questions: all.length,
        qcmPas3: all.filter(e => e.k === 'qcm' && e.a.length !== 3).length,
        sansExplication: all.filter(e => !e.x).length,
        scenarios: EXSC_PECB.length,
        scenariosKo: EXSC_PECB.flatMap(s => s.qs).filter(q => q[2].length !== 3 || q[0] < 1 || q[0] > 7).length,
        cas: CP.length, casSansPoints: CP.filter(c => c.pts.length < 4 || !c.r).length
      };
    }""")
    for js in ["pqHome(home)", "cpHome(home)", "cpOpen(CP[0], home)", "document.querySelector('#see').click()"]:
        pg.evaluate(js); pg.wait_for_timeout(100)
    print(json.dumps(r, ensure_ascii=False))
    ok = r['sections'] >= 28 and r['qcmPas3'] == 0 and r['sansExplication'] == 0 and r['scenariosKo'] == 0 and r['casSansPoints'] == 0 and not errs
    print('OK' if ok else 'ÉCHEC', errs)
    b.close()
