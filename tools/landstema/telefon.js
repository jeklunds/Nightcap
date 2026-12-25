// Fotar plaketten i den riktiga appen, i telefonens storlek: frågan, rätt svar och fel svar.
// Kör efter press.py. Spelets egna bilder rörs inte, de byts bara ut på vägen till webbläsaren.
//   node tools/landstema/telefon.js nz,se            ->  ut/telefon/<kod>-fraga.png, -ratt.png, -fel.png
//   node tools/landstema/telefon.js nz --spelet      ->  samma sak med bilderna som ligger i spelet nu, att jämföra med
//   --w=360 --h=740 --dpr=2 --lang=sv --ut=/annan/mapp
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), serve = require('../skarmar/server');
const root = path.join(__dirname, '../..'), arg = process.argv.slice(2), opt = Object.fromEntries(arg.filter(a => a.startsWith('--')).map(a => a.slice(2).split('=')));
const lander = (arg.find(a => !a.startsWith('--')) || fs.readdirSync(__dirname + '/lander').map(f => f.slice(0, -3)).join()).split(',');
const ut = opt.ut || path.join(__dirname, 'ut/telefon'), W = +(opt.w || 360), H = +(opt.h || 740); fs.mkdirSync(ut, { recursive: true });
(async () => {
  const s = await serve(root), b = await chromium.launch(), fel = [], ko = [...lander];
  const foto = async land => {
    const c = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: +(opt.dpr || 2), isMobile: true, hasTouch: true, serviceWorkers: 'block', reducedMotion: 'reduce' }), p = await c.newPage();
    p.on('pageerror', e => fel.push(`${land}: ${e.message}`));
    if (!('spelet' in opt)) await p.route('**/img/land/**', r => { const f = path.join(__dirname, 'ut', new URL(r.request().url()).pathname.split('/img/land/')[1]); return fs.existsSync(f) ? r.fulfill({ path: f }) : r.continue(); });
    await p.addInitScript(l => localStorage.setItem('qor.settings', JSON.stringify({ lang: l, sound: false })), opt.lang || 'sv');
    await p.goto(s.url); await p.waitForSelector('[data-act=setup]');
    // En vanlig fråga av medellängd, så att länderna går att jämföra
    await p.evaluate(async land => {
      const paket = Lib.by('land').find(x => x.culture === land); await Lib.need([paket]); await Lib.show(paket);
      const pid = 'culture-' + land, m = Engine.pool([Lib.packs().find(x => x.id === pid)], { [pid]: true }), langd = q => Math.abs(q.q[0].length - 52);
      const q = Object.values(m).filter(q => q.type === 'classic').sort((a, b) => langd(a) - langd(b))[0], hem = land === 'fi' ? 'se' : 'fi';
      const g = Engine.newGame({ mode: 'clash', players: [{ name: 'Daniella', culture: hem }, { name: 'Joel', culture: land }], types: { classic: true }, map: {}, seen: [] });
      g.bank = { [q.id]: q }; g.rounds = [0, 1, 2].map(() => ({ type: 'mixed', qs: [q.id, q.id] })); g.r = 0; g.i = 0; g.phase = 'question'; Engine.prepare(g, g.bank);
      for (const ok of [true, false]) { const k = structuredClone(g); k.phase = 'result'; k.view.chosen = k.view.opts.findIndex(o => o.ok === ok); k.last = { correct: ok, pts: ok ? Engine.worth(q, k.view) : 0, player: 0, quip: 3 }; sessionStorage.setItem(ok ? 'ratt' : 'fel', JSON.stringify(k)); }
      sessionStorage.setItem('fraga', JSON.stringify(g));
    }, land);
    for (const vy of ['fraga', 'ratt', 'fel']) {
      await p.evaluate(v => localStorage.setItem('qor.game', sessionStorage.getItem(v)), vy); await p.reload(); await p.waitForSelector('[data-act=resume]'); await p.evaluate(() => document.fonts.ready);
      await p.locator('[data-act=resume]').click(); await p.waitForSelector('.plak'); await p.waitForTimeout(350); await p.screenshot({ path: `${ut}/${land}-${vy}.png` });
    }
    await c.close();
  };
  await Promise.all([1, 2, 3].map(async () => { while (ko.length) await foto(ko.shift()); }));
  if (fel.length) console.log('FEL', fel); await b.close(); s.close(); console.log(`Titta själv: ${ut}`); process.exit(fel.length ? 1 : 0);
})();
