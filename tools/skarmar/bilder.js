// Tar en bild av varje skärm i telefonstorlek, så att en ändring kan granskas överallt på en gång. Skriver ut hur hög
// varje sida är och om den skrollar.
//   export NODE_PATH=$(npm root -g)
//   node tools/skarmar/bilder.js . /tmp/bilder [filter] [--w=360 --h=740 --lang=sv --dpr=2 --nofull]
// Med --film=0,200,400 blir det en bild per tidpunkt (ms) av rörelserna på spelets skärmar, till exempel:
//   node tools/skarmar/bilder.js . /tmp/film '^(23b|50|51|60|70)' --film=100,300,500,700,900,1200
const { chromium } = require(process.env.MOTOR === 'webkit' ? './webkit' : 'playwright'), fs = require('fs'), path = require('path'), serve = require('./server');
const [root, out, ...rest] = process.argv.slice(2);
const opt = Object.fromEntries(rest.filter(a => a.startsWith('--')).map(a => a.slice(2).split('=')));
const filter = rest.find(a => !a.startsWith('--')) || '';
const W = +(opt.w || 360), H = +(opt.h || 740), LANG = opt.lang || 'sv', DPR = +(opt.dpr || 2);
fs.mkdirSync(out, { recursive: true });

// ---- Data för statistik: 14 spel mellan fyra personer ----
function hist() {
  const day = 864e5, t0 = Date.UTC(2026, 11, 22, 19), h = [];
  const cats = ['geo', 'hist', 'sci', 'nat', 'food', 'film', 'music', 'sport', 'tech', 'lang', 'art', 'body', 'faith', 'misc'];
  let s = 7; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const mk = (k, mode, ps) => {
    const t = t0 - k * day, p = ps.map(([n, sc, r, w, b]) => {
      const c = {}; let left = r, lw = w;
      for (let i = 0; i < r + w; i++) { const cc = cats[Math.floor(R() * cats.length)]; c[cc] = c[cc] || [0, 0]; c[cc][1]++; if (left && (R() < r / (r + w) || !lw)) { c[cc][0]++; left--; } else lw--; }
      return { n, s: sc, r, w, b, c, h: [Math.floor(r / 5), Math.floor((r + w) / 4)] };
    });
    h.push({ t, d: new Date(t - 5 * 36e5).toISOString().slice(0, 10), mode, team: 0, p });
  };
  mk(20, 'evening', [['Bo', 17, 9, 7, 3], ['Astrid', 21, 11, 5, 5]]);
  mk(18, 'quick', [['Bo', 9, 5, 1, 4], ['Astrid', 6, 4, 2, 2]]);
  mk(16, 'evening', [['Bo', 22, 11, 5, 4], ['Astrid', 19, 10, 6, 3]]);
  mk(14, 'clash', [['Bo', 18, 10, 5, 4], ['Astrid', 20, 11, 4, 6], ['Mikko', 12, 7, 8, 2]]);
  mk(12, 'evening', [['Bo', 15, 8, 8, 2], ['Astrid', 24, 12, 4, 7]]);
  mk(11, 'evening', [['Bo', 23, 12, 4, 5], ['Astrid', 18, 9, 7, 3]]);
  mk(9, 'evening', [['Bo', 16, 8, 8, 3], ['Astrid', 16, 9, 7, 3], ['Mikko', 11, 6, 10, 2], ['Lea', 14, 8, 8, 3]]);
  mk(8, 'quick', [['Astrid', 10, 6, 0, 6]]);
  mk(7, 'evening', [['Bo', 19, 10, 6, 4], ['Astrid', 22, 11, 5, 4]]);
  mk(5, 'evening', [['Bo', 26, 13, 3, 8], ['Astrid', 20, 10, 6, 4]]);
  mk(4, 'clash', [['Bo', 14, 8, 7, 3], ['Astrid', 19, 11, 4, 5], ['Lea', 16, 9, 6, 4]]);
  mk(2, 'evening', [['Bo', 20, 10, 6, 4], ['Astrid', 21, 11, 5, 5]]);
  mk(1, 'evening', [['Bo', 18, 9, 7, 3], ['Astrid', 23, 12, 4, 6]]);
  return h;
}
const PL = [{ n: 'Astrid', t: 5, cu: 'fi' }, { n: 'Bo', t: 4, cu: 'se' }, { n: 'Lea', t: 3, cu: 'il' }, { n: 'Mikko', t: 2, cu: 'fi' }];

(async () => {
  const srv = await serve(path.resolve(root)), br = await chromium.launch();
  const errs = [];
  async function open(ls = {}, o = {}) {
    const cx = await br.newContext({ viewport: { width: o.w || W, height: o.h || H }, deviceScaleFactor: DPR, isMobile: true, hasTouch: true, serviceWorkers: 'block', locale: 'sv-SE', reducedMotion: opt.film ? 'no-preference' : 'reduce' });
    await cx.addInitScript(({ ls, LANG }) => {
      let s = 12345; Math.random = () => (s = (s * 16807) % 2147483647) / 2147483647;
      if (!sessionStorage.getItem('seed')) {
        sessionStorage.setItem('seed', '1');
        localStorage.setItem('qor.settings', JSON.stringify(Object.assign({ lang: LANG, sound: false }, ls.settings || {})));
        for (const k in ls) if (k !== 'settings') localStorage.setItem('qor.' + k, JSON.stringify(ls[k]));
      }
    }, { ls, LANG });
    const p = await cx.newPage();
    p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await p.goto(srv.url); await p.waitForSelector('#app .btn, #app .top');
    await p.evaluate(() => document.fonts.ready);
    p.tapAct = async (act, arg, nth = 0) => { const s = `[data-act="${act}"]` + (arg !== undefined ? `[data-arg="${arg}"]` : ''); await p.locator(s).nth(nth).click(); await p.waitForTimeout(60); };
    return p;
  }
  // Bygg ett sparat spel i valfritt läge och öppna det
  async function game(spec, ls = {}, o = {}) {
    const p = await open(ls, o);
    await p.evaluate(async spec => {
      await Lib.need(Lib.reg);
      const packs = Lib.packs(), all = Engine.pool(packs, Object.fromEntries(packs.map(x => [x.id, true]))), L = Object.values(all);
      const sv = t => Array.isArray(t) ? t[0] : String(t);
      const find = f => { const q = L.find(q => (!f.pack || q.pack === f.pack) && (!f.type || q.type === f.type) && (!f.c || q.c === f.c) && (!f.d || q.d === f.d) && (!f.has || sv(q.q).includes(f.has)) && (!f.a || (q.a != null && sv(q.a).includes(f.a)))); if (!q) throw new Error('hittar inte ' + JSON.stringify(f)); return q; };
      const rounds = spec.rounds.map(r => ({ type: r.type, qs: r.qs.map(f => find(f).id), steps: r.steps || {} }));
      const blank = () => ({ right: 0, wrong: 0, streak: 0, best: 0, hard: 0, byType: { classic: 0, order: 0, number: 0, clues: 0 }, byCult: {} });
      const g = { mode: spec.mode || 'evening', team: !!spec.team, players: spec.players.map((p, i) => Object.assign({ name: p.name, culture: p.culture || null, color: Engine.COLORS[i], score: p.score || 0, roundScores: p.rs || [], st: Object.assign(blank(), p.st || {}) })), rounds, r: spec.r || 0, i: spec.i || 0, phase: spec.phase || 'question', view: null, last: null, used: rounds.flatMap(r => r.qs) };
      g.bank = Object.fromEntries(g.used.map(id => [id, all[id]]));
      const q = g.bank[g.rounds[g.r].qs[g.i]];
      if (['question', 'result'].includes(g.phase)) {
        Engine.prepare(g, g.bank);
        if (spec.shown) g.view.shown = spec.shown;
        if (spec.picked) g.view.picked = spec.picked === 'all' ? q.items.map((_, k) => k) : spec.picked;
        if (spec.revealed) g.view.revealed = true;
      }
      if (g.phase === 'result') {
        const ok = spec.ok !== false;
        if (g.view.opts) g.view.chosen = g.view.opts.findIndex(o => o.ok === ok);
        if (q.type === 'order') g.view.picked = ok ? q.items.map((_, k) => k) : q.items.map((_, k) => k).reverse();
        g.last = { correct: ok, pts: ok ? Engine.worth(q, g.view) : 0, player: Engine.turn(g), quip: spec.quip || 3 };
      }
      localStorage.setItem('qor.game', JSON.stringify(g)); sessionStorage.setItem('film', JSON.stringify(g));
    }, spec);
    await p.reload(); await p.waitForSelector('[data-act=resume]'); await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(300);
    await p.locator('[data-act=resume]').click(); await p.waitForTimeout(500);
    return p;
  }
  const two = (a = {}, b = {}) => [Object.assign({ name: 'Bo' }, a), Object.assign({ name: 'Astrid' }, b)];
  const six = ['Bo', 'Astrid', 'Mikko', 'Lea', 'Farmor Ingrid', 'Christopher'];
  const cl = (a, b) => [{ name: 'Bo', culture: a || 'se', score: 6 }, { name: 'Astrid', culture: b || 'fi', score: 8 }];
  const S = {};
  const h = hist(), LS = { history: h, players: PL };
  // ---- Hem och val ----
  S['01-hem-forsta'] = () => open();
  S['02-hem-sparat'] = async () => { const p = await game({ players: two({ score: 6 }, { score: 4 }), rounds: [{ type: 'classic', qs: [{ type: 'classic' }] }] }, LS); await p.evaluate(() => 0); await p.tapAct('quit'); await p.evaluate(() => {}); const g = await p.evaluate(() => localStorage.getItem('qor.game')); await p.reload(); await p.waitForSelector('[data-act=resume]'); await p.evaluate(() => document.fonts.ready); return p; };
  S['03-val-tomt'] = async () => { const p = await open(); await p.tapAct('setup', 'evening'); return p; };
  S['04-val-kanda'] = async () => { const p = await open(LS); await p.tapAct('setup', 'evening'); return p; };
  S['05-val-sex'] = async () => { const p = await open(Object.assign({ setup: { mode: 'evening', team: false, names: six, teams: ['', ''] } }, LS)); await p.tapAct('setup', 'evening'); return p; };
  S['06-val-lag'] = async () => { const p = await open(LS); await p.tapAct('setup', 'evening'); await p.tapAct('team', '1'); return p; };
  S['07-val-clash'] = async () => { const p = await open(Object.assign({ setup: { mode: 'clash', team: false, names: ['Bo', 'Astrid'], teams: ['', ''], cults: ['se', 'fi'] } }, LS)); await p.tapAct('setup', 'clash'); return p; };
  S['08-val-clash-tomt'] = async () => { const p = await open(); await p.tapAct('setup', 'clash'); return p; };
  S['09-val-land'] = async () => { const p = await S['07-val-clash'](); await p.tapAct('cultOpen', 'p0'); await p.waitForTimeout(200); return p; };
  const CLB = { setup: { mode: 'clash', team: false, names: ['Bo', 'Astrid', 'Lea'], teams: ['', ''], cults: ['se', 'fi', 'il'], blocks: [['fi'], ['se', 'de', 'gb'], []], extra: ['us'] } };
  S['09b-val-blockerat'] = async () => { const p = await open(Object.assign({}, LS, CLB)); await p.tapAct('setup', 'clash'); return p; };
  S['09c-val-blockera'] = async () => { const p = await S['09b-val-blockerat'](); await p.tapAct('blockOpen', 'p1'); await p.waitForTimeout(200); return p; };
  S['09d-val-extra'] = async () => { const p = await S['09b-val-blockerat'](); await p.tapAct('extraOpen'); await p.waitForTimeout(200); return p; };
  S['10-val-kategorier'] = async () => { const p = await S['04-val-kanda'](); await p.tapAct('catsOpen'); return p; };
  S['11-val-fel'] = async () => { const p = await open(); await p.tapAct('setup', 'evening'); await p.tapAct('start'); return p; };
  S['12-val-menar-du'] = async () => { const p = await open(LS); await p.tapAct('setup', 'evening'); await p.fill('#pl0', 'Miko'); await p.fill('#pl1', 'Astrid'); await p.tapAct('start'); return p; };
  // ---- Rundintro och lämna över ----
  for (const t of ['classic', 'order', 'number', 'clues']) S['20-runda-' + t] = () => game({ players: two(), phase: 'roundIntro', rounds: [{ type: t, qs: [{ type: t }], steps: { 0: t === 'clues' ? 'clues' : 1 } }, { type: 'classic', qs: [{ type: 'classic' }] }] });
  S['21-runda-blandat'] = () => game({ mode: 'quick', players: two(), phase: 'roundIntro', rounds: [{ type: 'mixed', qs: [{ type: 'classic' }, { type: 'clues' }], steps: { 0: 1 } }] });
  S['22-runda-clash'] = () => game({ mode: 'clash', players: cl(), phase: 'roundIntro', rounds: [{ type: 'mixed', qs: [{ pack: 'culture-fi', type: 'classic' }, { pack: 'culture-se', type: 'clues' }], steps: { 0: 1 } }] });
  S['23-skicka'] = () => game({ players: two(), phase: 'pass', rounds: [{ type: 'classic', qs: [{ type: 'classic' }, { type: 'classic' }, { type: 'classic' }] }] });
  S['23b-skicka-vidare'] = () => game({ players: two(), phase: 'pass', i: 1, rounds: [{ type: 'classic', qs: [{ type: 'classic' }, { type: 'classic' }, { type: 'classic' }] }] });
  S['24b-skicka-vidare-clash'] = () => game({ mode: 'clash', players: cl('se', 'fi'), phase: 'pass', i: 1, rounds: [{ type: 'mixed', qs: [{ pack: 'culture-fi', type: 'classic' }, { pack: 'culture-se', type: 'clues' }] }] });
  S['24-skicka-clash'] = () => game({ mode: 'clash', players: cl(), phase: 'pass', rounds: [{ type: 'mixed', qs: [{ pack: 'culture-fi', type: 'classic' }, { pack: 'culture-se', type: 'clues' }] }] });
  // Svårigheten byts: spelet säger vad frågorna är värda nu
  const byte = (v, x) => () => game(Object.assign({ players: two(), phase: 'pass', i: 1, rounds: [{ type: 'mixed', qs: [{ type: 'classic' }, { type: v === 'clues' ? v : 'classic' }, { type: 'clues' }], steps: { 0: 1, 1: v } }] }, x));
  S['26-trappar-upp'] = byte(2); S['26b-blir-svart'] = byte(3); S['27-paus-ensam'] = byte(2, { mode: 'quick', players: [{ name: 'Astrid' }] }); S['27b-paus-ledtradar'] = byte('clues', { mode: 'quick', players: [{ name: 'Astrid' }] });
  S['28-ledtradar-clash'] = () => game({ mode: 'clash', players: cl('se', 'fi'), phase: 'pass', i: 1, rounds: [{ type: 'mixed', qs: [{ pack: 'culture-fi', type: 'classic' }, { pack: 'culture-se', type: 'clues' }], steps: { 0: 1, 1: 'clues' } }] });
  S['25-skicka-clash-utan'] = () => game({ mode: 'clash', players: cl('se', 'it'), phase: 'pass', rounds: [{ type: 'mixed', qs: [{ pack: 'culture-it', type: 'classic' }, { pack: 'culture-se', type: 'clues' }] }] });
  // ---- Frågor ----
  const q1 = (f, x = {}, ls) => () => game(Object.assign({ players: two({ score: 6 }, { score: 4 }), rounds: [{ type: f.type, qs: [f, f, f, f, f, f, f, f] }, { type: 'classic', qs: [{ type: 'classic' }] }, { type: 'classic', qs: [{ type: 'classic' }] }, { type: 'classic', qs: [{ type: 'classic' }] }] }, x), ls);
  S['30-fraga-vanlig'] = q1({ type: 'classic', c: 'nat', d: 2 }, { i: 2 });
  S['31-fraga-vanlig-lang'] = q1(global.LONG_CLASSIC || { type: 'classic', c: 'tech', d: 3 }, { i: 2 });
  S['32-fraga-oceanic'] = q1({ type: 'classic', pack: 'oceanic', d: 2 }, { i: 2 });
  S['33-fraga-ordna'] = q1({ type: 'order', c: 'hist' }, { i: 1 });
  S['34-fraga-ordna-tva'] = q1({ type: 'order', c: 'hist' }, { i: 1, picked: [2, 0] });
  S['35-fraga-ordna-alla'] = q1({ type: 'order', c: 'geo' }, { i: 1, picked: 'all' });
  S['36-fraga-siffra'] = q1({ type: 'number', c: 'nat' }, { i: 3 });
  S['37-fraga-siffra-facit'] = q1({ type: 'number', c: 'nat' }, { i: 3, revealed: true });
  S['38-fraga-ledtrad-1'] = q1({ type: 'clues', c: 'hist' }, { i: 4 });
  S['39-fraga-ledtrad-3'] = q1({ type: 'clues', c: 'hist' }, { i: 4, shown: 3 });
  const c1 = (f, x = {}) => () => game(Object.assign({ mode: 'clash', players: cl('fi', f.pack.slice(8) === 'fi' ? 'se' : f.pack.slice(8)), rounds: [{ type: 'mixed', qs: [f, f, f, f, f, f, f, f] }] }, x));
  S['40-clash-se'] = c1({ pack: 'culture-se', type: 'classic', d: 2 });
  S['41-clash-nz'] = c1({ pack: 'culture-nz', type: 'classic', d: 2 });
  S['42-clash-gb-utan'] = c1({ pack: 'culture-gb', type: 'classic', d: 2 });
  S['43-clash-jp-ledtrad'] = c1({ pack: 'culture-jp', type: 'clues' }, { shown: 2 });
  S['44-clash-us-ledtrad'] = c1({ pack: 'culture-us', type: 'clues' }, { shown: 3 });
  S['45-clash-il-siffra'] = c1({ pack: 'culture-il', type: 'number' });
  S['46-clash-au-ordna'] = c1({ pack: 'culture-au', type: 'order' }, { picked: [1] });
  // ---- Svar ----
  S['50-svar-ratt'] = q1({ type: 'classic', c: 'nat', d: 2 }, { i: 2, phase: 'result' });
  S['51-svar-fel'] = q1({ type: 'classic', c: 'film', d: 2 }, { i: 2, phase: 'result', ok: false });
  S['52-svar-ordna-fel'] = q1({ type: 'order', c: 'hist' }, { i: 1, phase: 'result', ok: false });
  S['53-svar-siffra'] = q1({ type: 'number', c: 'nat' }, { i: 3, phase: 'result' });
  S['54-svar-ledtrad'] = q1({ type: 'clues', c: 'hist' }, { i: 4, phase: 'result', shown: 2 });
  S['55-svar-clash'] = c1({ pack: 'culture-se', type: 'classic', d: 2 }, { phase: 'result' });
  S['56-svar-clash-fel'] = c1({ pack: 'culture-jp', type: 'classic', d: 2 }, { phase: 'result', ok: false });
  S['57-svar-clash-utan'] = c1({ pack: 'culture-gb', type: 'classic', d: 2 }, { phase: 'result' });
  // ---- Ställning och slut ----
  const rs = l => l.map((n, i) => ({ name: n, score: [14, 11, 9, 8, 5, 3][i], rs: [[8, 6, 5, 4, 3, 1][i], [6, 5, 4, 4, 2, 2][i]] }));
  const R = n => Array.from({ length: n }, () => ({ type: 'classic', qs: [{ type: 'classic' }, { type: 'classic' }] }));
  S['60-stallning-2'] = () => game({ players: rs(['Astrid', 'Bo']), phase: 'roundEnd', r: 1, i: 2, rounds: R(4) });
  S['61-stallning-6'] = () => game({ players: rs(six), phase: 'roundEnd', r: 1, i: 2, rounds: R(4) });
  S['62-stallning-lika'] = () => game({ players: [{ name: 'Bo', score: 11, rs: [5, 6] }, { name: 'Astrid', score: 11, rs: [4, 7] }], phase: 'roundEnd', r: 1, i: 2, rounds: R(4) });
  S['63-stallning-byte'] = () => game({ players: [['Bo', 13, [8, 5]], ['Astrid', 15, [6, 9]], ['Mikko', 14, [3, 11]], ['Farmor Ingrid', 9, [7, 2]]].map(([name, score, rs]) => ({ name, score, rs })), phase: 'roundEnd', r: 1, i: 2, rounds: R(4) });
  const st = (r, w, b, t) => ({ right: r, wrong: w, best: b, hard: Math.floor(r / 4), byType: { classic: t[0], order: t[1], number: t[2], clues: t[3] } });
  const fin = (players, x = {}, ls = LS) => async () => { const p = await game(Object.assign({ players, phase: 'result', r: 3, i: 1, rounds: R(4) }, x), ls); await p.tapAct('adv'); await p.waitForTimeout(400); return p; };
  S['70-slut-2'] = fin([{ name: 'Bo', score: 18, rs: [5, 4, 6, 3], st: st(9, 7, 4, [4, 2, 1, 2]) }, { name: 'Astrid', score: 23, rs: [6, 6, 5, 6], st: st(12, 4, 6, [5, 1, 3, 3]) }]);
  S['71-slut-6'] = fin(six.map((n, i) => ({ name: n, score: [14, 21, 17, 9, 12, 21][i], rs: [], st: st([7, 10, 8, 5, 6, 10][i], [5, 2, 4, 7, 6, 2][i], [2, 5, 3, 1, 2, 4][i], [2, 3, 2, 1]) })));
  S['72-slut-solo'] = fin([{ name: 'Bo', score: 24, rs: [6, 6, 6, 6], st: st(12, 4, 6, [5, 1, 3, 3]) }]);
  S['73-slut-lag'] = fin([{ name: 'Lag Blixt', score: 19, rs: [], st: st(9, 7, 4, [4, 2, 1, 2]) }, { name: 'Lag Kaos', score: 16, rs: [], st: st(8, 8, 6, [5, 1, 3, 3]) }], { team: true });
  S['74-slut-lika'] = fin([{ name: 'Bo', score: 20, rs: [], st: st(9, 7, 4, [4, 2, 1, 2]) }, { name: 'Astrid', score: 20, rs: [], st: st(12, 4, 6, [5, 1, 3, 3]) }]);
  S['75-slut-clash'] = fin([{ name: 'Bo', culture: 'se', score: 17, rs: [], st: Object.assign(st(9, 7, 4, [4, 2, 1, 2]), { byCult: { fi: 6, il: 3 } }) }, { name: 'Astrid', culture: 'fi', score: 21, rs: [], st: Object.assign(st(12, 4, 6, [5, 1, 3, 3]), { byCult: { se: 7, il: 2 } }) }, { name: 'Lea', culture: 'il', score: 12, rs: [], st: Object.assign(st(7, 8, 2, [5, 1, 3, 3]), { byCult: { se: 2, fi: 3 } }) }], { mode: 'clash', rounds: Array.from({ length: 4 }, () => ({ type: 'mixed', qs: [{ pack: 'culture-se', type: 'classic' }, { pack: 'culture-fi', type: 'classic' }] })) });
  // ---- Statistik ----
  const stats = tab => async () => { const p = await open(LS); await p.tapAct('stats'); if (tab !== 'list') await p.tapAct('tab', tab); return p; };
  S['80-stat-lista'] = stats('list'); S['81-stat-dueller'] = stats('duels'); S['82-stat-rekord'] = stats('records');
  S['83-stat-spelare'] = async () => { const p = await stats('list')(); await p.tapAct('player', 'astrid'); return p; };
  S['84-stat-duell'] = async () => { const p = await stats('duels')(); await p.locator('.dr').first().click(); await p.waitForTimeout(100); return p; };
  S['85-stat-tom'] = async () => { const p = await open(); await p.tapAct('stats'); return p; };
  S['86-stat-spelat-ihop'] = async () => { const p = await stats('list')(); await p.tapAct('only', '1'); return p; };
  // ---- Inställningar m.m. ----
  S['90-installningar'] = async () => { const p = await open(LS); await p.tapAct('go', 'settings'); return p; };
  S['91-lander'] = async () => { const p = await S['90-installningar'](); await p.tapAct('lands'); await p.waitForTimeout(300); return p; };
  const REP = [{ id: 'base:classic:abc', r: 'wrong', c: 'Jag tror att det är Oslo', t: 1, q: 'Vilken huvudstad ligger längst norrut i Norden?', a: 'Reykjavik', p: 'base' }, { id: 'base:number:abd', r: 'dull', c: '', t: 2, q: 'Hur många tangenter har ett vanligt piano?', a: '88', p: 'base' }];
  S['92-rapporter'] = async () => { const p = await open(Object.assign({ reports: REP }, LS)); await p.tapAct('go', 'settings'); await p.tapAct('reportsOpen'); return p; };
  S['93-egna-tomt'] = async () => { const p = await open(); await p.tapAct('go', 'custom'); return p; };
  const CUST = [{ type: 'classic', d: 2, q: 'Vad heter Bos första bil?', a: 'Volvo 240', w: ['Saab 900', 'Golf', 'Ford Escort'] }, { type: 'clues', d: 3, q: 'Vilken släkting är det?', clues: ['Har alltid mössa', 'Bor i Växjö', 'Heter Birgitta'], a: 'Farmor', w: ['Moster', 'Kusin', 'Farbror'] }];
  S['94-egna-lista'] = async () => { const p = await open({ custom: CUST }); await p.tapAct('go', 'custom'); return p; };
  S['95-egna-ny'] = async () => { const p = await open(); await p.tapAct('go', 'custom'); await p.tapAct('editNew'); return p; };
  S['96-meny'] = async () => { const p = await S['30-fraga-vanlig'](); await p.tapAct('menu'); return p; };
  S['97-avsluta'] = async () => { const p = await S['30-fraga-vanlig'](); await p.tapAct('quit'); return p; };
  S['98-rapportera'] = async () => { const p = await S['50-svar-ratt'](); await p.tapAct('repOpen'); return p; };
  S['99-toast'] = async () => { const p = await S['98-rapportera'](); await p.tapAct('repWhy', 'dull'); await p.tapAct('repSave'); return p; };

  // ---- Frågekatalogen ----
  const kat = (...val) => async () => { const p = await open(LS); await p.tapAct('katalog'); await p.waitForSelector('#katList'); for (const v of val) await p.tapAct(...v); await p.waitForTimeout(150); return p; };
  S['a0-katalog'] = kat(); S['a1-katalog-land'] = kat(['katOpen', 'src']); S['a2-katalog-kategori'] = kat(['katOpen', 'cat']); S['a3-katalog-typ'] = kat(['katOpen', 'type']);
  S['a4-katalog-nz-mat-2p'] = kat(['katOpen', 'src'], ['katSet', 'src:culture-nz'], ['katOpen', 'cat'], ['katSet', 'cat:food'], ['katSet', 'd:2']);
  S['a5-katalog-ledtradar'] = kat(['katOpen', 'type'], ['katSet', 'type:clues']); S['a6-katalog-tomt'] = async () => { const p = await kat()(); await p.fill('#katFind', 'xyzzy'); return p; };

  const names = Object.keys(S).filter(n => !filter || new RegExp(filter).test(n)), info = {};
  const jobs = names.slice(); let bad = 0;
  await Promise.all(Array.from({ length: 3 }, async () => {
    while (jobs.length) {
      const n = jobs.shift();
      try {
        const p = await S[n]();
        if (opt.film) {
          // Börja om skärmen från det sparade läget, stanna alla rörelser direkt och ställ dem på varje tidpunkt
          await p.evaluate(() => localStorage.setItem('qor.game', sessionStorage.getItem('film'))); await p.reload(); await p.waitForSelector('[data-act=resume]'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(200);
          await p.evaluate(async slut => {
            const upp = async s => { while (!document.querySelector(s)) await new Promise(requestAnimationFrame); }; document.querySelector('[data-act=resume]').click(); await upp('.hud,.board');
            if (slut) { document.querySelector('[data-act=adv]').click(); await upp('.final-head'); } window.R = document.getAnimations(); R.forEach(a => a.pause());
          }, n.includes('slut'));
          for (const t of opt.film.split(',')) { await p.evaluate(t => R.forEach(a => { a.currentTime = t; }), +t); await p.screenshot({ path: path.join(out, `${n}@${t.padStart(4, '0')}.png`) }); }
          await p.context().close(); continue;
        }
        await p.waitForTimeout(150);
        const m = await p.evaluate(() => ({ sh: document.documentElement.scrollHeight, sw: document.documentElement.scrollWidth, ih: innerHeight, iw: innerWidth }));
        info[n] = m;
        await p.screenshot({ path: path.join(out, n + '.png') });
        if (m.sh > m.ih + 1 && !opt.nofull) await p.screenshot({ path: path.join(out, n + '-hel.png'), fullPage: true });
        await p.context().close();
      } catch (e) { bad++; console.log('MISS', n, String(e).split('\n')[0]); }
    }
  }));
  for (const n of names) if (info[n]) console.log(n.padEnd(26), 'höjd', info[n].sh, info[n].sh > info[n].ih + 1 ? 'SKROLL' : '', info[n].sw > info[n].iw ? 'BREDD ' + info[n].sw : '');
  if (errs.length) console.log('FEL I KONSOLEN', [...new Set(errs)].slice(0, 10));
  await br.close(); srv.close(); process.exit(bad ? 1 : 0);
})();
