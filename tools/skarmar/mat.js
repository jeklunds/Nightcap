// Lägger upp alla frågor i appen, en i taget, och mäter: vilket textsteg som väljs, om frågan eller svaret behöver skrollas
// och om någon text klipps. Kör efter varje påfyllning av frågor. Hela spelet i fem storlekar tar ungefär tio sekunder.
//   export NODE_PATH=$(npm root -g)
//   node tools/skarmar/mat.js [mapp] [--w=360 --h=740 --lang=sv]       DELAT=fil före raden: skriver alla delade ord dit
// Slutar med fel om en fråga måste skrollas, om text sticker ut eller om ett ord delas mitt i.
const { chromium } = require(process.env.MOTOR === 'webkit' ? './webkit' : 'playwright'), path = require('path'), serve = require('./server');
const root = path.resolve(process.argv.slice(2).find(a => !a.startsWith('--')) || '.');
const opt = Object.fromEntries(process.argv.slice(2).filter(a => a.startsWith('--')).map(a => a.slice(2).split('=')));
const confs = opt.w ? [[+opt.w, +opt.h, opt.lang || 'sv']] : [[360, 740, 'sv'], [360, 740, 'en'], [360, 640, 'sv'], [412, 915, 'sv'], [390, 844, 'en']];
(async () => {
  const srv = await serve(root), br = await chromium.launch(); let fel = 0;
  await Promise.all(confs.map(async ([W, H, LANG]) => {
    const cx = await br.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block', reducedMotion: 'reduce' });
    await cx.addInitScript(L => localStorage.setItem('qor.settings', JSON.stringify({ lang: L, sound: false })), LANG);
    const p = await cx.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(String(e)));
    await p.route('**/app.js*', async r => { const x = await r.fetch(); let b = await x.text(); const i = b.lastIndexOf('}'); b = b.slice(0, i) + '\n;window.__T={S,render};\n' + b.slice(i); await r.fulfill({ response: x, body: b }); });
    await p.goto(srv.url); await p.waitForSelector('#app .btn');
    await p.evaluate(() => document.fonts.ready);
    const res = await p.evaluate(async LANG => {
      const T = window.__T, { S, render } = T, pensel = document.createElement('canvas').getContext('2d'); pensel.font = '18px ' + getComputedStyle(document.body).fontFamily;
      await Lib.need(Lib.reg); for (const l of Lib.by('land')) if (l.plak) await Lib.show(l);
      const map = Engine.pool(Lib.packs(), Object.fromEntries(Lib.reg.map(x => [x.id, true]).concat([['base', true]])), { cats: {}, landCats: {}, block: [] });
      const ids = Object.keys(map), out = { n: ids.length, steps: {}, bad: [], rbad: [], wide: [], split: [], types: {} };
      const over = () => document.documentElement.scrollHeight - innerHeight;
      const wideEl = () => [...document.querySelectorAll('#app .q,#app .opt .t,#app .opt .v,#app .fun,#app .led,#app .namn,#app .cat,#app .big,#app .unit,#app .tx b')].filter(e => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline').map(e => e.className + ':' + e.textContent.slice(0, 40));
      // Ord som delas mitt i, utan bindestreck, för att de inte får plats på raden
      const delat = () => { const l = [], r = document.createRange(); for (const e of document.querySelectorAll('#app .q,#app .led,#app .opt .t,#app .opt .v,#app .fun')) { if (e.offsetHeight < 30) continue; const w = document.createTreeWalker(e, 4); for (let n; (n = w.nextNode());) for (const m of n.data.matchAll(/[\p{L}\p{N}]{5,}/gu)) { r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); const b = [...r.getClientRects()].filter(x => x.width > 1); if (b.length > 1 && b[b.length - 1].top > b[0].top + 4 && m[0].length < 40) l.push(m[0]); } } return l; };
      for (const id of ids) {
        const q = map[id], cl = !!q.cult;
        const mk = (n, c, col) => ({ name: n, idx: 0, culture: c, color: col, score: 5, roundScores: [0], st: { right: 0, wrong: 0, best: 0, cur: 0, hard: 0, byType: {}, cat: {} } });
        const g = { mode: cl ? 'clash' : 'evening', players: [mk('Astrid', cl ? (q.cult === 'fi' ? 'se' : 'fi') : null, '#e2a84a'), mk('Bo', cl ? 'se' : null, '#7fae96')], rounds: [{ type: q.type, qs: [id, id] }], r: 0, i: 0, phase: 'question', used: [id], bank: { [id]: q }, turn: 0, order: [0, 1] };
        S.game = g; S.screen = 'game';
        // Svaren två och två: värsta blandningen, med de två längsta orden bredvid varandra
        const langst = o => Math.max(...(Array.isArray(o.x) ? o.x[LANG === 'sv' ? 0 : 1] : o.x).split(/[\s-]+/).map(t => pensel.measureText(t).width));
        try { render(); if (q.type === 'clues') { g.view.opts.sort((a, b) => langst(b) - langst(a)); render(); } } catch (e) { out.err = String(e) + ' ' + id; break; }
        const el = document.querySelector('.fr'), st = el.className.match(/stor|mellan|lagom|liten|utan|trang|minst/), key = (cl ? (el.classList.contains('plak') ? 'plak' : 'land') : 'slate') + '/' + q.type;
        const s = st ? st[0] : 'normal';
        (out.steps[key] = out.steps[key] || {})[s] = (out.steps[key][s] || 0) + 1;
        const o = over(); if (o > 1) out.bad.push([o, key, s, id]);
        const w = wideEl(); if (w.length) out.wide.push([id, ...w]);
        const d = delat(); if (d.length) out.split.push(['frågan', id, ...d]);
        if (q.type === 'number') { g.view.revealed = true; render(); const o2 = over(); if (o2 > 1) out.bad.push([o2, key + '+facit', s, id]); }
        // svaret
        g.view.chosen = 0; if (q.type === 'order') g.view.picked = q.items.map((_, k) => q.items.length - 1 - k);
        g.phase = 'result'; g.last = { player: 0, correct: false, pts: 0, quip: 1, fx: 1 };
        render(); const o3 = over(); if (o3 > 1) out.rbad.push([o3, key, id]);
        g.last = { player: 0, correct: true, pts: 3, quip: 1, fx: 1 }; render(); const o4 = over(); if (o4 > 1 && o3 <= 1) out.rbad.push([o4, key + '+rätt', id]);
        const w2 = wideEl(); if (w2.length) out.wide.push(['svar', id, ...w2]);
        const d2 = delat(); if (d2.length) out.split.push(['svaret', id, ...d2]);
      }
      return out;
    }, LANG);
    console.log(`\n== ${W}x${H} ${LANG}: ${res.n} frågor ${res.err || ''} ${errs.slice(0, 3).join(' | ')}`);
    for (const k in res.steps) console.log('  ', k.padEnd(16), JSON.stringify(res.steps[k]));
    const top = (a, n = 8) => a.sort((x, y) => y[0] - x[0]).slice(0, n).map(x => '     ' + x.join('  ')).join('\n');
    const per = a => JSON.stringify(a.reduce((m, x) => (m[x[1]] = (m[x[1]] || 0) + 1, m), {}));
    console.log(`   frågan skrollar: ${res.bad.length} ${per(res.bad)}\n${top(res.bad)}`);
    console.log(`   svaret skrollar: ${res.rbad.length} ${per(res.rbad)}\n${top(res.rbad)}`);
    console.log(`   text sticker ut: ${res.wide.length}\n${res.wide.slice(0, 6).map(x => '     ' + x.join('  ')).join('\n')}`);
    fel += res.bad.length + res.wide.length + res.split.length;
    console.log(`   ord delas mitt i: ${res.split.length}\n${res.split.slice(0, 6).map(x => '     ' + x.join('  ')).join('\n')}`);
    if (process.env.DELAT) require('fs').appendFileSync(process.env.DELAT, res.split.map(x => [`${W}x${H}`, LANG, ...x].join(' ')).join('\n') + '\n');
  }));
  await br.close(); srv.close(); process.exit(fel ? 1 : 0);
})();
