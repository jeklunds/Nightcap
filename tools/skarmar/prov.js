// Spelar appen som en människa och provar det som brukar gå sönder. Kör före varje ny version, det tar drygt en minut.
//   export NODE_PATH=$(npm root -g)
//   node tools/skarmar/prov.js [mapp] [filter]       filter: spel, bakåt, dubbeltryck, utan nät, ny version, stilla, krita, ljud eller en del av ett namn
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), serve = require('./server');
const root = path.resolve(process.argv[2] || '.'), filter = new RegExp(process.argv[3] || '.', 'i');
const DAG = 864e5, NU = Date.now(), prov = [];
const paus = ms => new Promise(ok => setTimeout(ok, ms)), dor = r => { r.destroy(); return true; };
// Ritas sidan om just när vi mäter en knapp finns det inget mått. Då mäter vi igen, men syns den inte på en sekund är det ett fel.
const matt = async (l, namn) => { for (let i = 0; i < 40; i++) { const b = await l.boundingBox({ timeout: 5000 }); if (b) return b; await paus(25); } throw Error('knappen syns inte: ' + namn); };

// ---- Sparad statistik, så att alla sidor har något att visa ----
const H = Array.from({ length: 6 }, (_, i) => ({ t: NU - (6 - i) * DAG, d: new Date(NU - (6 - i) * DAG).toISOString().slice(0, 10), mode: 'evening', team: 0, p: [{ n: 'Astrid', s: 20 + i, r: 9, w: 5, b: 4 }, { n: 'Bo', s: 18 + (i % 3) * 3, r: 8, w: 6, b: 3 }, { n: 'Cilla', s: 12, r: 7, w: 7, b: 2 }] }));
const STAT = { history: H, players: ['Astrid', 'Bo', 'Cilla'].map(n => ({ n, t: NU })) };
const TVA = { mode: 'evening', names: ['Astrid', 'Bo'] }, CC = { mode: 'clash', names: ['Astrid', 'Bo'], cults: ['se', 'fi'] };

// ---- En telefon med appen öppen ----
let br;
async function telefon(url, { setup = TVA, store = {}, lang = 'sv', sw = 'block' } = {}) {
  const cx = await br.newContext({ viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true, serviceWorkers: sw, locale: 'sv-SE' });
  await cx.addInitScript(({ setup, store, lang }) => {
    if (localStorage.getItem('qor.settings')) return;
    localStorage.setItem('qor.settings', JSON.stringify({ lang, sound: false }));
    localStorage.setItem('qor.setup', JSON.stringify(Object.assign({ teams: ['', ''] }, setup)));
    for (const k in store) localStorage.setItem('qor.' + k, JSON.stringify(store[k]));
  }, { setup, store, lang });
  const fel = [];
  const sida = async () => {
    const p = await cx.newPage();
    p.on('pageerror', e => fel.push(String(e))); p.on('console', m => { if (m.type() === 'error') fel.push('konsolen: ' + m.text()); });
    // Tryck på en knapp. Två tryck på samma ställe inom en halv sekund räknas som dubbeltryck, så varannan gång trycker vi en bit åt sidan.
    p.knapp = (act, arg) => p.locator(`[data-act="${act}"]${arg === undefined ? '' : `[data-arg="${arg}"]`}`).first();
    p.tryck = async (act, arg) => {
      const l = p.knapp(act, arg), b = await matt(l, act), x = b.width * (b.width < 80 ? .5 : (p.sida = !p.sida) ? .25 : .75), y = b.height / 2, f = p.forra;
      if (f && Math.hypot(b.x + x - f.x, b.y + y - f.y) < 60) await paus(Math.max(0, f.t + 600 - Date.now()));   // annan knapp på samma ställe: vänta ut dubbeltrycket
      await l.click({ timeout: 5000, position: { x, y } }); p.forra = { x: b.x + x, y: b.y + y, t: Date.now() }; await p.waitForTimeout(50);
    };
    p.starta = async mode => { await p.tryck('setup', mode); await p.tryck('start'); await p.waitForSelector('.hud', { timeout: 8000 }); };
    p.spel = () => p.evaluate(() => JSON.parse(localStorage.getItem('qor.game') || 'null'));
    p.skarm = () => p.evaluate(() => {
      const v = s => document.querySelector(s), h = e => e ? e.textContent : '?';
      return v('.modal') ? 'ruta: ' + h(v('.modal h2')) : v('.final-head') ? 'slut' : v('.hud') || v('.board') ? 'spel: ' + (JSON.parse(localStorage.getItem('qor.game') || 'null') || {}).phase : v('.logo') ? 'start' : h(v('h2'));
    });
    return p;
  };
  const p = await sida(); await p.goto(url); await p.waitForSelector('.menu');
  return { cx, p, fel, sida };
}

// ---- Ett tryck framåt i spelet. Tar reda på vad som går att trycka på, att knappen syns och att inget ligger över den ----
let fro = 7; const slump = n => (fro = fro * 16807 % 2147483647) % n;
async function steg(p) {
  const s = await p.evaluate(([a, b, ledtrad, vanster]) => {
    const alla = s => [...document.querySelectorAll('#app ' + s)].filter(e => !e.disabled), ta = (s, n = 0) => { const l = alla(s); return l[n % l.length]; };
    if (document.querySelector('.final-head')) return { slut: true };
    if (document.querySelector('.opt.chosen')) return { vanta: true };
    const k = (ledtrad && ta('[data-act=clue]')) || ta('[data-act=pick]', a) || ta('[data-act=ordCheck]') || ta('[data-act=ord]:not(.picked)', b) || ta('[data-act=numReveal]') || ta('[data-act=judge]', a) || ta('[data-act=adv]');
    const fas = JSON.parse(localStorage.getItem('qor.game')).phase, de = document.documentElement; if (!k) return { fel: 'inget att trycka på: ' + fas };
    const r = k.getBoundingClientRect(), x = r.left + r.width * (vanster ? .25 : .75), y = r.top + r.height / 2, t = document.elementFromPoint(x, y);
    const fel = r.bottom > innerHeight + 1 ? 'knappen syns inte' : !t || !k.contains(t) ? 'något ligger över knappen' : de.scrollWidth > innerWidth ? 'bredare än skärmen' : de.scrollHeight > innerHeight + 1 ? 'måste skrollas' : '';
    return { x, y, fel: fel && `${fel}: ${fas}, ${k.dataset.act}, ${(document.querySelector('.q') || {}).textContent || ''}` };
  }, [slump(1000), slump(1000), slump(3) > 0, p.sida = !p.sida]);
  if (s.x) await p.touchscreen.tap(s.x, s.y);
  await p.waitForTimeout(s.vanta ? 60 : 30);
  return s;
}

// ---- Hela spel ----
const SEX = ['Astrid', 'Bo', 'Cilla', 'David', 'Eva', 'Fredrik'], LAG = { team: true, names: ['', ''] };
for (const [namn, setup, lang] of [
  ['kvällsomgång, sex spelare, engelska', { mode: 'evening', names: SEX }, 'en'], ['Culture Clash, fyra spelare, engelska', { mode: 'clash', names: SEX.slice(0, 4), cults: ['jp', 'nz', 'gb', 'us'] }, 'en'],
  ['kvällsomgång, två spelare', TVA], ['Culture Clash, två spelare', CC], ['Culture Clash, lag', Object.assign({ mode: 'clash', tcults: ['il', 'au'] }, LAG)],
  ['Culture Clash, blockerat land och extra länder', { mode: 'clash', names: SEX.slice(0, 3), cults: ['fi', 'se', 'au'], blocks: [['se'], [], ['us']], extra: ['us', 'gb', 'nz'] }],
  ['Culture Clash, en spelare utan land', { mode: 'clash', names: SEX.slice(0, 3), cults: ['se', '', 'it'] }], ['snabbspel, ensam', { mode: 'quick', names: ['Astrid'] }], ['snabbspel, lag, engelska', Object.assign({ mode: 'quick' }, LAG), 'en']
]) prov.push(['spel: ' + namn, async ({ url }) => {
  const { p, fel, cx } = await telefon(url, { setup, lang }), obs = new Set(); let k = 0, s = {};
  await p.starta(setup.mode);
  const delat = await p.spel(), vem = (r, i) => (i + r) % delat.players.length;
  delat.rounds.forEach((r, ri) => r.qs.forEach((id, i) => { const n = vem(ri, i), c = delat.bank[id].cult; if (c && [(setup.cults || setup.tcults || [])[n], ...((setup.blocks || [])[n] || [])].includes(c)) obs.add(`${delat.players[n].name} fick en fråga om ${c}`); }));
  for (const c of setup.extra || []) if (!Object.values(delat.bank).some(q => q.cult === c)) obs.add('inga frågor om det extra landet ' + c);
  while (!s.slut && k++ < 1500) { s = await steg(p); if (s.fel) obs.add(s.fel); }
  const h = await p.evaluate(() => JSON.parse(localStorage.getItem('qor.history') || '[]')), antal = ((h[0] || {}).p || []).map(x => x.r + x.w);
  if (!s.slut) obs.add('kom aldrig till slutet'); if (h.length !== 1) obs.add(`${h.length} spel sparade i statistiken`); if (new Set(antal).size > 1) obs.add('olika många frågor var: ' + antal);
  await cx.close(); return [[...fel, ...obs], `${antal.reduce((a, b) => a + b, 0)} frågor`];
}]);

// ---- Telefonens Back-knapp: en skärm eller ruta i taget, och en fråga innan spelet avslutas ----
const VS = 'Vilka spelar?', IN = 'Inställningar', ST = 'Statistik', AV = 'ruta: Avsluta spelet?', T = (...a) => a;
const svara = async p => { for (let k = 0; k < 40 && (await p.spel()).phase !== 'result'; k++) await steg(p); };
for (const [namn, setup, tryck, vill] of [
  ['Vilka spelar', TVA, [T('setup', 'evening')], ['start']], ['kategorier', TVA, [T('setup', 'evening'), T('catsOpen')], [VS, 'start']],
  ['länder', CC, [T('setup', 'clash'), T('lands')], [VS, 'start']], ['hemland', CC, [T('setup', 'clash'), T('cultOpen', 'p0')], [VS, 'start']],
  ['blockera land', CC, [T('setup', 'clash'), T('blockOpen', 'p0'), T('block', 'au')], [VS, 'start']], ['extra länder', CC, [T('setup', 'clash'), T('extraOpen'), T('extra', 'us')], [VS, 'start']],
  ['katalogen', TVA, [T('katalog'), T('katOpen', 'src')], ['Frågekatalog', 'start']],
  ['inställningar', TVA, [T('go', 'settings'), T('catsOpen', 'clash')], [IN, 'start']], ['rapporter', TVA, [T('go', 'settings'), T('reportsOpen')], [IN, 'start']],
  ['egen fråga', TVA, [T('go', 'custom'), T('editNew')], ['Egna frågor', 'start']], ['statistik', TVA, [T('stats'), T('player', 'astrid'), T('duel')], ['Astrid', ST, 'start']],
  ['nollställ', TVA, [T('stats'), T('tab', 'records'), T('statsReset')], [ST, 'start']], ['byt namn', TVA, [T('stats'), T('player', 'bo'), T('rename')], ['Bo', ST, 'start']],
  ['i spelet', TVA, [p => p.starta('evening')], [AV, 'spel: roundIntro', AV]], ['menyn i spelet', TVA, [p => p.starta('evening'), T('menu')], ['spel: roundIntro', AV]],
  ['svaret och rapporten', TVA, [p => p.starta('evening'), svara, T('repOpen')], ['spel: result', AV, 'spel: result']]
]) prov.push(['bakåt: ' + namn, async ({ url }) => {
  const { p, fel, cx } = await telefon(url, { setup, store: STAT }), fick = [];
  for (const t of tryck) typeof t === 'function' ? await t(p) : await p.tryck(...t);
  for (const _ of vill) { await p.evaluate(() => history.back()); await p.waitForTimeout(300); fick.push(await p.skarm()); }
  if (String(fick) !== String(vill)) fel.push(`${fick.join(' > ')}, skulle vara ${vill.join(' > ')}`);
  await cx.close(); return [fel, vill.length + ' steg'];
}]);

// ---- Blockerade länder följer med rätt person, och frågekatalogen ----
prov.push(['länder: blockeringen följer personen', async ({ url }) => {
  const { p, fel, cx } = await telefon(url, { setup: { mode: 'clash', names: ['Astrid', 'Bo', 'Cilla'], cults: ['de', 'fi', 'se'] }, store: STAT }), rader = () => p.locator('.noq').allTextContents();
  const vill = async (vad, x) => { const r = (await rader()).join(' | '); if (r !== x) fel.push(`${vad}: ${r}`); };
  await p.tryck('setup', 'clash'); await p.tryck('blockOpen', 'p1'); await p.tryck('block', 'se');
  await p.locator('.modal .btn').click();
  await vill('valt', 'Inga frågor om Tyskland. Blockera fler | Inga frågor om Finland och Sverige. Blockera fler | Inga frågor om Sverige. Blockera fler');
  await p.tryck('rmPlayer', '0'); await vill('första borttagen', 'Inga frågor om Finland och Sverige. Blockera fler | Inga frågor om Sverige. Blockera fler');
  // Efter ett spelat spel minns appen blockeringen när man väljer samma person igen
  await p.tryck('start'); await p.waitForSelector('.hud'); for (let k = 0, s = {}; k < 1500 && !s.slut; k++) s = await steg(p);
  await p.tryck('go', 'home'); await p.tryck('setup', 'clash'); await p.tryck('rmPlayer', '0'); await p.tryck('addPlayer'); await p.tryck('usePlayer', 'Bo');
  await vill('vald igen', 'Inga frågor om Sverige. Blockera fler | Inga frågor om Finland och Sverige. Blockera fler');
  await cx.close(); return [fel, ''];
}]);
prov.push(['länder: allt blockerat stoppar starten', async ({ url }) => {
  const alla = fs.readdirSync(path.join(root, 'packs/land')).map(f => f.slice(0, 2)), { p, fel, cx } = await telefon(url, { setup: { mode: 'clash', names: ['Astrid', 'Bo'], cults: ['se', 'fi'], blocks: [alla, []] } });
  await p.tryck('setup', 'clash'); await p.tryck('start'); await p.waitForTimeout(300);
  const e = await p.locator('.err').textContent(); if (!/^Astrid har inget land kvar/.test(e)) fel.push('fick: ' + e);
  await cx.close(); return [fel, ''];
}]);
for (const lang of ['sv', 'en']) prov.push(['katalogen: filter och sökning, ' + lang, async ({ url }) => {
  const { p, fel, cx } = await telefon(url, { lang }), antal = async () => parseInt((await p.locator('#katList [role=status]').textContent()).replace(/[^0-9]/g, ''), 10);
  const las = f => JSON.parse(fs.readFileSync(path.join(root, f), 'utf8')).questions, nz = las('packs/land/nz.json').filter(q => q.c === 'food' && q.d === 2);
  const totalt = ['bas', 'land', 'resa'].flatMap(d => fs.readdirSync(path.join(root, 'packs', d)).flatMap(f => las(`packs/${d}/${f}`))).length;
  // Stäng av ett land först: katalogen visar det ändå, men sparar det inte på telefonen
  await p.tryck('go', 'settings'); await p.tryck('lands'); await p.locator('input[data-act=land][data-arg=jp]').click(); await p.waitForTimeout(400); await p.tryck('pop'); await p.evaluate(() => scrollTo(0, 0)); await p.tryck('go', 'home');
  await p.tryck('katalog'); await p.waitForSelector('#katList');
  if (await antal() !== totalt) fel.push(`${await antal()} frågor, skulle vara ${totalt}`);
  if (await p.evaluate(async () => (await (await caches.open('nightcap-paket')).keys()).some(r => /jp/.test(r.url)))) fel.push('det avstängda landet sparades på telefonen');
  await p.tryck('katMore'); if (await p.locator('.kq').count() !== 80) fel.push('Visa fler gav ' + await p.locator('.kq').count());
  await p.evaluate(() => scrollTo(0, 0)); await p.tryck('katOpen', 'cat'); await p.tryck('katSet', 'cat:geo'); await p.tryck('katOpen', 'src'); await p.tryck('katSet', 'src:culture-nz');   // geografi finns inte där: alla kategorier visas
  await p.tryck('katOpen', 'cat'); await p.tryck('katSet', 'cat:food'); await p.tryck('katSet', 'd:2');
  const fick = (await p.locator('.kq h3').allTextContents()).sort(), vill = nz.map(q => q.q[lang === 'sv' ? 0 : 1]).sort(); if (String(fick) !== String(vill)) fel.push('Nya Zeeland, 2 p, mat: ' + fick.join(' / '));
  if (await p.locator('.kq .ka').count() !== nz.length || await p.locator('.kq .kf').count() !== nz.filter(q => q.fun).length) fel.push('svar eller fun fact saknas');
  await p.fill('#katFind', 'pavlova'); if (await antal() !== nz.filter(q => /pavlova/i.test(JSON.stringify([q.q, q.a, q.w, q.fun]))).length) fel.push('sökningen gav ' + await antal());
  await p.fill('#katFind', 'xyzzy'); if (await p.locator('.kq').count()) fel.push('nonsens gav träffar'); await p.tryck('katClear'); if (await antal() !== totalt) fel.push('rensa filter gav ' + await antal());
  if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)) fel.push('bredare än skärmen');
  await cx.close(); return [fel, `${totalt} frågor`];
}]);

// ---- Ett dubbeltryck är ett tryck ----
async function flera(p, l, antal = 2) {
  await p.waitForTimeout(600); const b = await l.boundingBox();
  await p.evaluate(() => { window.__t = []; addEventListener('click', e => window.__t.push(e.timeStamp), true); });
  for (let k = 0; k < antal; k++) { await p.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); await p.waitForTimeout(90); }
  await p.waitForTimeout(600); return p.evaluate(() => Math.max(...window.__t.slice(1).map((t, i) => t - window.__t[i])));
}
const till = async (p, fas, typ) => { // hoppa till en viss sorts fråga
  await p.starta('evening');
  await p.evaluate(([fas, typ]) => { const g = JSON.parse(localStorage.getItem('qor.game')); g.r = g.rounds.findIndex(r => r.type === typ); g.i = 0; g.phase = fas; g.view = null; localStorage.setItem('qor.game', JSON.stringify(g)); }, [fas, typ]);
  await p.reload(); await p.waitForSelector('[data-act=resume]'); await p.tryck('resume'); await p.waitForSelector('.hud'); await p.waitForTimeout(400);
};
const fas = async p => (await p.spel()).phase;
for (const [namn, gor, knapp, las, vill, antal] of [
  ['Visa frågan', p => till(p, 'pass', 'classic'), ['adv'], fas, 'question'], ['Visa svaret', p => till(p, 'question', 'number'), ['numReveal'], fas, 'question'],
  ['Nästa fråga', async p => { await till(p, 'question', 'classic'); await svara(p); }, ['adv'], fas, 'pass'], ['Kvällsomgång', () => {}, ['setup', 'evening'], p => p.skarm(), VS],
  ['ta bort en spelare', p => p.tryck('setup', 'evening'), ['rmPlayer', '0'], p => p.evaluate(() => [...document.querySelectorAll('.prow input')].map(x => x.value).join()), 'Bo,Cilla'],
  ['Ångra går att trycka snabbt', async p => { await till(p, 'question', 'order'); for (let k = 0; k < 3; k++) await p.locator('[data-act=ord]:not(.picked)').first().click(); }, ['ordUndo'], p => p.locator('.opt.picked').count(), 0, 3]
]) prov.push(['dubbeltryck: ' + namn, async ({ url }) => {
  for (let forsok = 0; ; forsok++) {
    const { p, fel, cx } = await telefon(url, { setup: { mode: 'evening', names: SEX.slice(0, 3) } }); await gor(p);
    const glapp = await flera(p, p.knapp(...knapp), antal), fick = await las(p); await cx.close();
    if (glapp > 450 && forsok < 4) continue;                      // datorn hann inte trycka tillräckligt tätt, prova igen
    if (String(fick) !== String(vill)) fel.push(`blev ${fick}, skulle vara ${vill}`);
    return [fel, Math.round(glapp) + ' ms emellan'];
  }
}]);

// ---- Utan nät och med dåligt nät. Servern kan dö, svara fel, svara långsamt och släppa en ny version ----
async function installerad(ctx) {
  const nat = ctx.nat, V = Number((/NC_VERSION='(\d+)'/.exec(fs.readFileSync(path.join(root, 'version.js'), 'utf8')) || [])[1]);
  // app.js får veta vilken version den hör till, så att det syns om gamla och nya filer blandas
  nat.byt = (p, t) => {
    const nr = V + !!nat.ny;
    return p === '/version.js' ? t.replace(/NC_VERSION='\d+'/, `NC_VERSION='${nr}'`) : p === '/sw.js' ? t.replace(/^\/\/ Nightcap version \d+/, '// Nightcap version ' + nr) : p === '/app.js' ? t + `\n;window.__app=${nr};` : t;
  };
  const t = await telefon(ctx.url, { sw: 'allow' });
  await t.p.evaluate(() => navigator.serviceWorker.ready);
  for (let n = 0, m = -1; n !== m;) { m = n; await paus(700); n = await t.p.evaluate(async () => (await (await caches.open('nightcap-paket')).keys()).length); }
  t.version = p => p.evaluate(() => [Number(window.NC_VERSION), window.__app, !!document.querySelector('.menu,.hud')]).catch(() => []);
  return Object.assign(t, { V });
}
prov.push(['utan nät', async ctx => {
  const { p, fel, cx } = await installerad(ctx); ctx.nat.fore = (_, r) => dor(r);
  const t0 = Date.now(); await p.reload(); await p.waitForSelector('.menu'); const start = Date.now() - t0; fel.length = 0;
  if (start > 3000) fel.push(`startade efter ${start} ms`);
  const trasiga = new Set(), kolla = async () => { for (const x of await p.evaluate(() => [...document.images].filter(i => i.complete && !i.naturalWidth).map(i => i.getAttribute('src')))) trasiga.add(x); };
  for (const mode of ['quick', 'clash']) { await p.starta(mode); for (let k = 0, s = {}; k < 60 && !s.slut; k++) { s = await steg(p); await kolla(); } if (await p.skarm() !== 'slut') { await p.tryck('quit'); await p.tryck('quitYes'); } else await p.tryck('go', 'home'); }
  await p.tryck('katalog'); await p.waitForSelector('#katList'); if (await p.locator('.err').count()) fel.push('katalogen: ' + await p.locator('.err').textContent());
  for (const x of trasiga) fel.push('saknar ' + x);
  await cx.close(); return [fel, `startade på ${start} ms`];
}]);
for (const [namn, fore, vill] of [
  ['bra nät, startsidan byter själv', null, 'ny'], ['servern svarar 503', (_, r) => { r.writeHead(503); r.end(); return true; }, 'gammal'], ['versionen och texterna kommer inte fram', (f, r) => /version|i18n/.test(f) ? dor(r) : false, 'gammal'], ['appens kod kommer inte fram', (f, r) => /app\.js|engine/.test(f) ? dor(r) : false, 'gammal'],
  ['nätet svarar aldrig', () => true, 'gammal'], ['en sekund per svar', async () => { await paus(1000); return false; }, 'hel']
]) prov.push(['ny version: ' + namn, async ctx => {
  const t = await installerad(ctx), { V } = t; await t.p.close(); ctx.nat.ny = true; ctx.nat.fore = fore; t.fel.length = 0;
  const p = await t.sida(), t0 = Date.now(); p.goto(ctx.url).catch(() => {}); let start = 0, v = [];
  while (Date.now() - t0 < 9000) { v = await t.version(p); if (v[2] && !start) start = Date.now() - t0; if (v[2] && v[0] !== v[1]) break; if (vill === 'ny' && v[2] && v[1] > V) break; await paus(100); }
  const fel = t.fel.filter(x => !/^konsolen/.test(x));              // en fil som inte kommer fram syns i konsolen, men får inte märkas i appen
  if (!v[2]) fel.push('appen startade inte'); else if (v[0] !== v[1]) fel.push(`blandade versioner: ${v[0]} och ${v[1]}`); else if (vill !== 'hel' && v[1] !== V + (vill === 'ny')) fel.push(`kör version ${v[1]}`);
  if (start > 3000) fel.push(`startade efter ${start} ms`);
  await t.cx.close(); return [fel, `startade på ${start} ms`];
}]);
prov.push(['ny version: mitt i ett spel', async ctx => {
  const { p, fel, cx, version, V } = await installerad(ctx); await p.reload(); await p.waitForSelector('.menu'); await p.starta('quick'); await steg(p); ctx.nat.ny = true;
  await p.evaluate(async () => { const byte = new Promise(ok => navigator.serviceWorker.addEventListener('controllerchange', ok)); await (await navigator.serviceWorker.getRegistration()).update(); await byte; });
  await p.waitForTimeout(400); if (String(await version(p)) !== `${V},${V},true`) fel.push('sidan laddades om mitt i spelet');
  await svara(p); await p.tryck('quit'); await p.tryck('quitYes'); await p.tryck('reload'); await p.waitForFunction(v => window.__app === v, V + 1, { timeout: 8000 }).catch(() => fel.push('fick inte den nya versionen'));
  await cx.close(); return [fel, 'spelet fortsatte, sedan ny version'];
}]);

// ---- Regeln som aldrig får brytas: frågan och svaren står stilla, från första bilden ----
for (const [namn, setup] of [['kvällsomgång', TVA], ['Culture Clash', CC]]) prov.push(['stilla: frågan och svaren, ' + namn, async ({ url }) => {
  const { p, fel, cx } = await telefon(url, { setup }); let n = 0;
  await p.evaluate(() => {
    window.__ror = []; const lage = () => [...document.querySelectorAll('.q,.opt,.opt .t')].map(e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.width].map(v => Math.round(v * 2) / 2).join(); }).join(' ');
    let fas = '', forst = ''; const kolla = () => {
      const g = JSON.parse(localStorage.getItem('qor.game') || 'null'), nu = g && g.phase === 'question' ? [g.r, g.i, (g.view || {}).revealed, (g.view || {}).shown].join() : '', l = nu && !document.querySelector('.modal') ? lage() : '';
      if (nu && l) { if (nu !== fas) { fas = nu; forst = l; } else if (l !== forst) window.__ror.push(nu); }
      requestAnimationFrame(kolla);
    }; requestAnimationFrame(kolla);
  });
  await p.starta(setup.mode);
  while (n < 12) { const s = await steg(p); if (s.slut) break; if (await p.locator('.fr').count()) { await p.waitForTimeout(350); n++; } }
  const ror = await p.evaluate(() => [...new Set(window.__ror)]); if (ror.length) fel.push('rörde sig i fråga ' + ror.join(' | '));
  await cx.close(); return [fel, `${n} frågeskärmar`];
}]);

// ---- Kritsymbolen i hörnet och ljuset över logon: rätt symbol, i vägen för inget, en gång och sedan stilla ----
const HORN = [['klocka', ['setup', 'quick']], ['mane', ['setup', 'evening']], ['glob', ['setup', 'clash']], ['stapel', ['stats']], ['bok', ['katalog']], ['penna', ['go', 'custom']], ['kugge', ['go', 'settings']]];
for (const lang of ['sv', 'en']) prov.push(['krita: symbolerna och logon, ' + lang, async ({ url }) => {
  const { p, fel, cx } = await telefon(url, { store: STAT, lang });
  const ror = () => p.evaluate(() => document.getAnimations().filter(a => a.playState === 'running').map(a => a.animationName || a.transitionProperty).join());
  if (await p.locator('.krita').count()) fel.push('symbol på startsidan'); if (!/ljus/.test(await ror())) fel.push('inget ljus över logon');
  await p.waitForTimeout(2500); if (await ror()) fel.push('startsidan rör sig fortfarande: ' + await ror());
  for (const [namn, tryck] of HORN) {
    await p.tryck(...tryck); if (!/krita/.test(await ror())) fel.push(namn + ' ritas inte upp'); await p.waitForTimeout(1700);
    const f = await p.evaluate(async namn => {
      const s = document.querySelectorAll('.top .krita'), b = s.length && s[0].querySelector('image').getAttribute('href'); if (s.length !== 1 || !b.includes('krita-' + namn + '.webp')) return 'fel symbol: ' + b;
      const i = new Image(); i.src = b; await i.decode().catch(() => 0); if (!i.naturalWidth) return 'bilden saknas';
      const h = document.querySelector('.ttl h2'), t = document.createRange(), k = s[0].getBoundingClientRect(); t.selectNodeContents(document.querySelector('.ttl'));
      return h.clientHeight > 40 ? 'rubriken bryts' : [...t.getClientRects()].some(r => r.right > k.left) ? 'ligger över text' : k.right > innerWidth - 10 || k.width < 45 ? 'får inte plats' : '';
    }, namn); if (f) fel.push(`${namn}: ${f}`); if (await ror()) fel.push(`${namn} rör sig fortfarande: ${await ror()}`);
    if (namn === 'stapel') { await p.tryck('tab', 'duels'); if (/krita/.test(await ror())) fel.push('symbolen ritas om när man byter flik'); }
    await p.evaluate(() => history.back()); await p.waitForSelector('.logo');
  }
  await p.starta('quick'); if (await p.locator('.krita').count()) fel.push('symbol i spelet');
  await p.emulateMedia({ reducedMotion: 'reduce' }); await p.goto(url); await p.waitForSelector('.ljus'); if (/ljus/.test(await ror())) fel.push('ljuset går trots avstängd rörelse');
  await p.tryck('stats'); if (/krita/.test(await ror())) fel.push('kritan ritas trots avstängd rörelse');
  await cx.close(); return [fel, HORN.length + ' symboler'];
}]);

// ---- Knackljudet hör till ett riktigt tryck: aldrig när man scrollar, en gång när man trycker ----
prov.push(['ljud: tyst när man scrollar, ett knack per tryck', async ({ url }) => {
  const { p, fel, cx } = await telefon(url, { store: STAT }), cdp = await cx.newCDPSession(p);
  await p.evaluate(() => { window.__ljud = []; for (const k of ['tap', 'buzz']) { const f = Sfx[k]; Sfx[k] = (...a) => { window.__ljud.push(k); return f(...a); }; } });
  const ljud = () => p.evaluate(() => window.__ljud.splice(0).join()), finger = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  // Lägg fingret på en knapp eller rad och dra uppåt, som när man bläddrar
  const dra = async (namn, sel) => {
    await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(100); await ljud();
    const r = await p.evaluate(sel => { const e = [...document.querySelectorAll(sel)].map(e => e.getBoundingClientRect()).find(r => r.top > 250 && r.bottom < innerHeight); return e && [e.left + e.width / 2, e.top + e.height / 2]; }, sel);
    if (!r) return fel.push(namn + ': hittar inget att lägga fingret på');
    await finger('touchStart', ...r); for (let k = 1; k <= 10; k++) { await finger('touchMove', r[0], r[1] - k * 20); await p.waitForTimeout(16); } await finger('touchEnd'); await p.waitForTimeout(300);
    if (await p.evaluate(() => scrollY) < 50) fel.push(namn + ': sidan scrollade inte'); const l = await ljud(); if (l) fel.push(`${namn}: ${l} när man scrollar`);
  };
  const tryck = async (namn, l) => { await p.waitForTimeout(600); await ljud(); const b = await l.boundingBox(); await p.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); await p.waitForTimeout(200); const x = await ljud(); if (x !== 'tap,buzz') fel.push(`${namn}: "${x}" när man trycker`); };
  await tryck('knapp', p.knapp('go', 'settings')); await dra('inställningar', '#app button'); await dra('strömbrytare', '#app .toggle');
  const sw = p.locator('#app .toggle:has([data-act=qtype])').first(); await sw.scrollIntoViewIfNeeded(); await tryck('strömbrytare', sw);
  await p.evaluate(() => { scrollTo(0, 0); history.back(); }); await p.waitForSelector('.logo'); await p.tryck('katalog'); await p.waitForSelector('#katList'); await dra('katalogen', '#app button');
  await cx.close(); return [fel, ''];
}]);

// ---- Kör allt, tre i taget ----
(async () => {
  br = await chromium.launch(); const ko = prov.filter(x => filter.test(x[0])), t0 = Date.now(); let bad = 0, n = ko.length;
  await Promise.all(Array.from({ length: 3 }, async () => {
    while (ko.length) {
      const [namn, f] = ko.shift(), nat = {}, srv = await serve(root, nat); let fel, info = '';
      try { [fel, info] = await f({ url: srv.url, nat }); } catch (e) { fel = [String(e).split('\n')[0]]; }
      srv.close(); if (fel.length) bad++;
      console.log(fel.length ? 'FEL ' : 'OK  ', namn, info ? `(${info})` : '', fel.length ? '\n       ' + [...new Set(fel)].slice(0, 6).join('\n       ') : '');
    }
  }));
  console.log(bad ? `\n${bad} av ${n} prov gick fel` : `\nAlla ${n} prov gick bra`, `(${Math.round((Date.now() - t0) / 1000)} s)`);
  await br.close(); process.exit(bad ? 1 : 0);
})();
