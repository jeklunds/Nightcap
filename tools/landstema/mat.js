// Mäter varje fråga i ett land i den riktiga appen: ryms allt, täcks något, vilket steg valde fitBoard?
// Starta "python3 -m http.server 8000" i repots rot och kör: node tools/landstema/mat.js 360 740 sv jp
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const [W, H, lang, lands] = [+process.argv[2], +process.argv[3], process.argv[4], process.argv[5] || 'jp,se,nz'];
(async () => {
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: W, height: H }, isMobile: true, hasTouch: true, serviceWorkers: 'block', reducedMotion: 'reduce' });
  const p = await c.newPage(), fel = []; p.on('pageerror', e => fel.push(e.message));
  await p.addInitScript(l => localStorage.setItem('qor.settings', JSON.stringify({ lang: l, sound: false })), lang);
  await p.addInitScript(() => { history.go = history.pushState = () => {}; }); // testet klickar snabbare än historiken hinner med
  await p.goto('http://localhost:8000/'); await p.waitForSelector('[data-act=setup]');
  for (const land of lands.split(',')) {
    const qs = JSON.parse(fs.readFileSync(path.join(__dirname, '../../packs/land', land + '.json'))).questions;
    const r = await p.evaluate(async ({ land, qs, lang }) => {
      const $ = s => document.querySelector(s), kl = s => { const e = $(s); if (!e) throw new Error('saknas ' + s); e.click(); }, tick = ms => new Promise(r => setTimeout(r, ms));
      const pid = 'culture-' + land, out = { n: 0, steg: {}, over: [], hit: [], sida: 0, svar: 0, ingen: 0, inre: [] };
      await Lib.show(Lib.by('land').find(x => x.culture === land));
      const hit = (e, r) => { const g = document.createRange(); g.selectNodeContents(e); return [...g.getClientRects()].some(x => x.right - 1 > r.left && x.left < r.right && x.bottom - 4 > r.top && x.top < r.bottom); };
      const mat = q => {
        const e = $('.plak.fr'); if (!e) { out.ingen++; return; }
        const s = (e.className.match(/stor|lagom|liten|utan|trang|minst/) || ['full'])[0]; out.steg[s] = (out.steg[s] || 0) + 1;
        const o = document.documentElement.scrollHeight - innerHeight; if (o > 1) out.over.push([o, q.type, JSON.stringify(q.q).slice(0, 60)]);
        out.sida = Math.max(out.sida, document.documentElement.scrollWidth - innerWidth);
        const f = $('.plak.fr .figur').getBoundingClientRect(), t = $('.plak.fr .txt'), cat = $('.plak.fr .cat');
        if (f.width) for (const x of [$('.plak.fr .q'), $('.plak.fr .clues'), cat]) if (x && hit(x, f)) out.hit.push([s, x.className, JSON.stringify(q.q).slice(0, 60)]);
        // texten får inte sticka ut ur plaketten, och kategorin inte ligga på texten
        if (t.scrollWidth > t.clientWidth + 1) out.inre.push(['bred', q.q[0]]);
        if (cat) { const cr = cat.getBoundingClientRect(); for (const x of [$('.plak.fr .q'), $('.plak.fr .clues')]) if (x && hit(x, cr)) out.inre.push(['kategori på text', s, JSON.stringify(q.q).slice(0, 60)]); }
      };
      for (const q of qs) {
        const m = Engine.pool([{ id: pid, culture: land, questions: [q] }], { [pid]: true }), id = Object.keys(m)[0]; if (!id) continue;
        const g = Engine.newGame({ mode: 'clash', players: [{ name: 'Daniella', culture: 'fi' }, { name: 'Joel', culture: land }], types: { classic: true }, map: {}, seen: [] });
        g.bank = m; g.rounds = [0, 1, 2].map(() => ({ type: 'mixed', qs: [id, id] })); g.r = 0; g.i = 0; g.phase = 'pass'; g.view = null;
        localStorage.setItem('qor.game', JSON.stringify(g)); kl(`[data-act=lang][data-arg=${lang}]`); kl('[data-act=resume]'); await tick(4);
        kl('[data-act=adv]'); out.n++; mat(q);
        if (q.type === 'clues') { kl('[data-act=clue]'); kl('[data-act=clue]'); mat(q); }
        if (q.type === 'number') { kl('[data-act=numReveal]'); mat(q); kl('[data-act=judge]'); }
        else if (q.type === 'order') { for (let k = 0; k < q.items.length; k++) document.querySelectorAll('.opt')[k].click(); kl('[data-act=ordCheck]'); }
        else kl('.opt');
        if (!$('.plak.mini')) out.ingen++; out.svar = Math.max(out.svar, document.documentElement.scrollHeight - innerHeight);
        kl('[data-act=quit]'); kl('[data-act=quitYes]');
      }
      return out;
    }, { land, qs, lang });
    r.over.sort((a, b) => b[0] - a[0]);
    console.log(W + 'x' + H, lang, land, r.n, 'frågor', JSON.stringify(r.steg), 'utan plakett', r.ingen, 'för höga', r.over.length, JSON.stringify(r.over.slice(0, 3)), 'träff', r.hit.length, JSON.stringify(r.hit.slice(0, 3)), 'i sidled', r.sida, 'inre', JSON.stringify(r.inre.slice(0, 3)), 'svarsskärm', r.svar);
  }
  if (fel.length) console.log('FEL', fel); await b.close();
})();
