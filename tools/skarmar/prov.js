// Spelar appen som en människa och provar det som brukar gå sönder. Kör före varje ny version, det tar ungefär tre minuter.
//   export NODE_PATH=$(npm root -g)
//   node tools/skarmar/prov.js [mapp] [filter]       SEG=6 före raden: som på en långsam telefon. MOTOR=webkit: i Safaris motor, se webkit.js
//   filter: spel, lätt till svårt, bakåt, länder, katalogen, egna frågor, rapporter, texter, tangentbordet, dubbeltryck, utan nät, ny version, uppdatering, full telefon, stilla, krita, ljud eller en del av ett namn
const WEBKIT = process.env.MOTOR === 'webkit', { chromium } = require(WEBKIT ? './webkit' : 'playwright'), fs = require('fs'), path = require('path'), crypto = require('crypto'), serve = require('./server'), { sw: skrivSw } = require('../register');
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
async function telefon(url, { setup = TVA, store = {}, lang = 'sv', sw = 'block', hojd = 740 } = {}) {
  const cx = await br.newContext({ viewport: { width: 360, height: hojd }, isMobile: true, hasTouch: true, serviceWorkers: sw, locale: 'sv-SE' });
  await cx.addInitScript(({ setup, store, lang }) => {
    if (localStorage.getItem('qor.settings')) return;
    localStorage.setItem('qor.settings', JSON.stringify({ lang, sound: false }));
    localStorage.setItem('qor.setup', JSON.stringify(Object.assign({ teams: ['', ''] }, setup)));
    for (const k in store) localStorage.setItem('qor.' + k, JSON.stringify(store[k]));
  }, { setup, store, lang });
  const fel = [];
  const sida = async () => {
    const p = await cx.newPage(); if (process.env.SEG) await (await cx.newCDPSession(p)).send('Emulation.setCPUThrottlingRate', { rate: +process.env.SEG });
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
async function steg(p, stanna) {
  const s = await p.evaluate(([a, b, ledtrad, vanster, stanna]) => {
    const alla = s => [...document.querySelectorAll('#app ' + s)].filter(e => !e.disabled), ta = (s, n = 0) => { const l = alla(s); return l[n % l.length]; };
    if (document.querySelector('.final-head')) return { slut: true };
    if (stanna && JSON.parse(localStorage.getItem('qor.game')).phase === stanna) return { framme: true };
    if (document.querySelector('.opt.chosen')) return { vanta: true };
    const k = (ledtrad && ta('[data-act=clue]')) || ta('[data-act=pick]', a) || ta('[data-act=ordCheck]') || ta('[data-act=ord]:not(.picked)', b) || ta('[data-act=numReveal]') || ta('[data-act=judge]', a) || ta('[data-act=adv]');
    const g = JSON.parse(localStorage.getItem('qor.game')), fas = g.phase, de = document.documentElement; if (!k) return { fel: 'inget att trycka på: ' + fas };
    // Raden om svårigheten: på rundans första sida och där svårigheten byts, med rätt poäng, och aldrig någon annanstans
    const rd = g.rounds[g.r], niva = (rd.steps || {})[g.i], ska = niva && rd.type !== 'clues' && (fas === 'roundIntro' || (fas === 'pass' && g.i > 0)), rad = [...document.querySelectorAll('.lvl')].map(e => e.textContent).join(' ');
    const ratt = niva === 'clues' ? /3 (poäng|points).*2.*1/ : RegExp(`(^|\\D)${niva} (poäng|points?)( |\\.|$)`);
    const lvl = ska && !rad ? `säger inget om nivå ${niva}: ${fas}` : !ska && rad ? `säger "${rad}" när inget byts: ${fas}` : ska && !ratt.test(rad) ? `nivå ${niva}, men säger "${rad}"` : '';
    const r = k.getBoundingClientRect(), x = r.left + r.width * (vanster ? .25 : .75), y = r.top + r.height / 2, t = document.elementFromPoint(x, y);
    const fel = r.bottom > innerHeight + 1 ? 'knappen syns inte' : !t || !k.contains(t) ? 'något ligger över knappen' : de.scrollWidth > innerWidth ? 'bredare än skärmen' : de.scrollHeight > innerHeight + 1 ? 'måste skrollas' : /"/.test(document.getElementById('app').innerText) ? 'raka citattecken' : '';
    return { x, y, rad: ska && rad, fel: lvl || (fel && `${fel}: ${fas}, ${k.dataset.act}, ${(document.querySelector('.q') || {}).textContent || ''}`) };
  }, [slump(1000), slump(1000), slump(3) > 0, p.sida = !p.sida, stanna]);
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
  let sagt = 0; while (!s.slut && k++ < 1500) { s = await steg(p); if (s.fel) obs.add(s.fel); if (s.rad) sagt++; }
  if (!sagt) obs.add('sa aldrig vad frågorna är värda');
  const h = await p.evaluate(() => JSON.parse(localStorage.getItem('qor.history') || '[]')), antal = ((h[0] || {}).p || []).map(x => x.r + x.w);
  if (!s.slut) obs.add('kom aldrig till slutet'); if (h.length !== 1) obs.add(`${h.length} spel sparade i statistiken`); if (new Set(antal).size > 1) obs.add('olika många frågor var: ' + antal);
  await cx.close(); return [[...fel, ...obs], `${antal.reduce((a, b) => a + b, 0)} frågor, sa till ${sagt} gånger`];
}]);

// ---- Från lätt till svårt: sidan som säger vad frågorna är värda ----
// Spelet hoppar till varje sida där svårigheten byts. Långa namn, minsta skärmen, båda språken: allt ska synas utan att skrolla.
const LANGA = ['Wilhelmina Mossgren', 'Maximilian Åkerlund', 'Annemarie-Kristina', 'Bartholomeus W', 'Gottfrid-Emanuel Ö', 'Ida'].map(n => n.slice(0, 18));
const hoppa = (p, r, i, fas, andra = '') => p.evaluate(([r, i, fas, andra]) => { const g = JSON.parse(localStorage.getItem('qor.game')); g.r = r; g.i = i; g.phase = fas; g.view = null; if (andra === 'gammalt') g.rounds.forEach(x => { delete x.steps; }); localStorage.setItem('qor.game', JSON.stringify(g)); }, [r, i, fas, andra])
  .then(() => p.reload()).then(() => p.waitForSelector('[data-act=resume]')).then(() => p.tryck('resume')).then(() => p.waitForSelector('.hud')).then(() => p.waitForTimeout(120));
for (const [namn, setup, lang] of [['kvällsomgång, sex långa namn', { mode: 'evening', names: LANGA }, 'sv'], ['kvällsomgång, sex långa namn, engelska', { mode: 'evening', names: LANGA }, 'en'], ['Culture Clash, sex långa namn', { mode: 'clash', names: LANGA, cults: ['jp', 'nz', 'gb', 'us', 'il', 'au'] }, 'sv'], ['Culture Clash, sex långa namn, engelska', { mode: 'clash', names: LANGA, cults: ['jp', 'nz', 'gb', 'us', 'il', 'au'], extra: ['de', 'fr', 'it', 'se', 'fi'] }, 'en'], ['snabbspel, ensam', { mode: 'quick', names: LANGA.slice(0, 1) }, 'sv'], ['snabbspel, ensam, engelska', { mode: 'quick', names: LANGA.slice(0, 1) }, 'en']])
  prov.push(['lätt till svårt: minsta skärmen, ' + namn, async ({ url }) => {
    const { p, fel, cx } = await telefon(url, { setup, lang, hojd: 640 }); await p.starta(setup.mode); const g = await p.spel(); let n = 0;
    for (const [r, rd] of g.rounds.entries()) for (const i of Object.keys(rd.steps || {}).map(Number)) {
      await hoppa(p, r, i, i ? 'pass' : 'roundIntro'); n++;
      const f = await p.evaluate(ska => {
        if (ska !== !!document.querySelector('.lvl')) return ska ? 'raden saknas' : 'raden finns fast rundan redan förklarar poängen';
        const ut = [...document.querySelectorAll('.lvl,.intro>*,.pass>*,.btn')].filter(e => e.offsetParent), l = ut.map(e => [e, e.getBoundingClientRect()]).filter(([, b]) => b.height), t = e => (e.textContent || e.className).trim().slice(0, 30);
        for (const [e, b] of l) if (b.top < 60 || b.bottom > innerHeight + 1 || b.left < 0 || b.right > innerWidth + 1) return 'utanför skärmen: ' + t(e);
        for (const [e, b] of l) for (const [f, c] of l) if (e !== f && !e.contains(f) && !f.contains(e) && b.top < c.top && b.bottom > c.top + 1 && b.left < c.right && c.left < b.right) return `${t(e)} ligger på ${t(f)}`;
        const vem = document.querySelector('.who'), txt = vem && vem.firstChild;   // namnet delas aldrig mitt i ett ord
        for (const m of vem ? txt.data.matchAll(/[^\s-]+/g) : []) { const o = document.createRange(); o.setStart(txt, m.index); o.setEnd(txt, m.index + m[0].length); if (new Set([...o.getClientRects()].filter(b => b.width > 1).map(b => Math.round(b.top))).size > 1) return `${m[0]} delas på två rader`; }   // Safari räknar med en tom ruta där raden bröts
        return document.documentElement.scrollHeight > innerHeight + 1 ? 'måste skrollas' : '';
      }, rd.type !== 'clues');
      if (f) fel.push(`runda ${r + 1}, fråga ${i + 1}: ${f}`);
    }
    if (!n) fel.push('hittade inga byten'); await cx.close(); return [fel, n + ' sidor'];
  }]);
prov.push(['lätt till svårt: frågan står på samma ställe med och utan rad', async ({ url }) => {
  let n = 0; const alla = [];
  for (const setup of [{ mode: 'quick', names: ['Astrid'] }, { mode: 'evening', names: ['Astrid', 'Bo'] }]) {
    const { p, fel, cx } = await telefon(url, { setup }); await p.starta(setup.mode); const g = await p.spel(), lage = () => p.evaluate(() => [...document.querySelectorAll('.q,.fr,.opt,.btn,.hud,.ticks')].map(e => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.width, b.height].map(Math.round).join(); }).join(' '));
    for (const [r, rd] of g.rounds.entries()) for (const i of Object.keys(rd.steps || {}).map(Number).filter(i => i && rd.type !== 'order').slice(0, 2)) {
      await hoppa(p, r, i, 'question'); const med = await lage(); await hoppa(p, r, i, 'question', 'gammalt'); if (await lage() !== med) fel.push(`runda ${r + 1}, fråga ${i + 1} flyttar sig`); n++;
      await p.evaluate(g => localStorage.setItem('qor.game', JSON.stringify(g)), g);
    }
    alla.push(...fel); await cx.close();
  }
  if (!n) alla.push('hittade inga byten'); return [alla, n + ' frågor'];
}]);
prov.push(['lätt till svårt: pausen för den som spelar ensam', async ({ url }) => {
  const { p, fel, cx } = await telefon(url, { setup: { mode: 'quick', names: ['Astrid'] } }); await p.starta('quick'); const g = await p.spel(), byten = Object.keys(g.rounds[0].steps || {}).map(Number).filter(Boolean);
  if (byten.length < 2) fel.push('för få byten: ' + byten); else {
    // Från svaret före bytet: nästa tryck ger pausen, sedan kommer frågan
    await hoppa(p, 0, byten[0] - 1, 'question'); await svara(p); await p.tryck('adv'); if (await p.skarm() !== 'spel: pass') fel.push('ingen paus, utan ' + await p.skarm());
    if (/Skicka telefonen/.test(await p.locator('#app').textContent())) fel.push('ber en ensam spelare att skicka telefonen');
    for (const vill of [AV, 'spel: pass', AV]) { await p.evaluate(() => history.back()); await p.waitForTimeout(300); if (await p.skarm() !== vill) fel.push(`bakåt gav ${await p.skarm()}, skulle vara ${vill}`); }
    await p.evaluate(() => history.back()); await p.waitForTimeout(700); await p.tryck('adv'); if (await p.skarm() !== 'spel: question') fel.push('efter pausen kom ' + await p.skarm());
    // Med avstängd rörelse står sidan still från början
    await p.emulateMedia({ reducedMotion: 'reduce' }); await hoppa(p, 0, byten[1], 'pass'); if (!await p.locator('.lvl').count()) fel.push('raden saknas'); const ror = await p.evaluate(() => document.getAnimations().filter(a => a.playState === 'running').length); if (ror) fel.push('rör sig trots avstängd rörelse');
  }
  // Ett spel som sparades i en äldre version säger inget, men går att spela klart
  await hoppa(p, 0, 0, 'roundIntro', 'gammalt'); if (await p.locator('.lvl').count()) fel.push('säger något i ett gammalt spel'); let s = {}; for (let k = 0; k < 400 && !s.slut; k++) { s = await steg(p); if (s.fel) fel.push(s.fel); } if (!s.slut) fel.push('det gamla spelet kom aldrig till slutet');
  await cx.close(); return [fel, byten.length + ' pauser'];
}]);

// ---- Telefonens Back-knapp: en skärm eller ruta i taget, och en fråga innan spelet avslutas ----
const VS = 'Vilka spelar?', IN = 'Inställningar', ST = 'Statistik', AV = 'ruta: Avsluta spelet?', T = (...a) => a;
// Svara på frågan och stanna på svaret. Skärmen kan bytas när som helst, så steg får själv se efter om vi är framme.
const svara = async p => { for (let k = 0; k < 80 && !(await steg(p, 'result')).framme; k++); };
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

// Stänger man menyn två gånger med en och en halv sekund emellan ska "Avsluta spelet?" inte dyka upp av sig själv.
// Webbläsaren svarar här lite långsamt på hoppet i historiken, som på en trött telefon.
prov.push(['bakåt: menyn stängd två gånger i rad', async ({ url }) => {
  const { p, fel, cx } = await telefon(url, { setup: TVA }); await p.starta('evening'); await p.waitForTimeout(1700);
  const fick = await p.evaluate(async () => {
    const G = history.go.bind(history), vanta = ms => new Promise(ok => setTimeout(ok, ms)), t = (a, y) => document.querySelector(`#app [data-act=${a}]`).dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, clientX: 50, clientY: y }));
    history.go = k => setTimeout(() => G(k), 120); t('menu', 10); await vanta(100); t('modalClose', 200); await vanta(1330); t('menu', 400); await vanta(100); t('modalClose', 600); await vanta(700);
    const m = document.querySelector('.modal h2'); return m ? m.textContent : 'inget';
  });
  if (fick !== 'inget') fel.push('rutan "' + fick + '" kom upp av sig själv'); await cx.close(); return [fel, ''];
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
  const rakt = t => t.replace(/[“”]/g, '"'), fick = (await p.locator('.kq h3').allTextContents()).map(rakt).sort(), vill = nz.map(q => rakt(q.q[lang === 'sv' ? 0 : 1])).sort(); if (String(fick) !== String(vill)) fel.push('Nya Zeeland, 2 p, mat: ' + fick.join(' / '));
  if (await p.locator('.kq .ka').count() !== nz.length || await p.locator('.kq .kf').count() !== nz.filter(q => q.fun).length) fel.push('svar eller fun fact saknas');
  await p.fill('#katFind', 'pavlova'); if (await antal() !== nz.filter(q => /pavlova/i.test(JSON.stringify([q.q, q.a, q.w, q.fun]))).length) fel.push('sökningen gav ' + await antal());
  // Citattecken ska vara riktiga på skärmen, och procent skrivas som man gör på språket
  await p.tryck('katClear'); const visa = async (q, sel) => { await p.fill('#katFind', q); return p.locator('.kq').first().locator(sel).textContent(); };
  const cit = await visa('Sin City', 'h3'); if (!cit.includes(lang === 'sv' ? '”Sin City”' : '“Sin City”')) fel.push('citattecken: ' + cit);
  const pr = fs.readdirSync(path.join(root, 'packs/bas')).flatMap(f => las('packs/bas/' + f)).find(q => q.unit === '%'), svar = await visa(pr.q[lang === 'sv' ? 0 : 1], '.ka'); if (!RegExp(lang === 'sv' ? '^\\d[\\d,]*\\s%$' : '^\\d[\\d.]*%$').test(svar)) fel.push('procent: ' + svar);
  await p.fill('#katFind', 'xyzzy'); if (await p.locator('.kq').count()) fel.push('nonsens gav träffar'); await p.tryck('katClear'); if (await antal() !== totalt) fel.push('rensa filter gav ' + await antal());
  if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)) fel.push('bredare än skärmen');
  await cx.close(); return [fel, `${totalt} frågor`];
}]);

// ---- Egna frågor och rapporter ----
for (const [lang, skrivet, rad] of [['sv', '1 000,5', 'Gissa siffran, 1 p'], ['en', '1,000.5', 'Guess the number, 1 pt']]) prov.push(['egna frågor: skriva, spara och ändra, ' + lang, async ({ url }) => {
  const { p, fel, cx } = await telefon(url, { lang }), egna = () => p.evaluate(() => JSON.parse(localStorage.getItem('qor.custom') || '[]'));
  await p.tryck('go', 'custom'); await p.tryck('editNew'); await p.tryck('editType', 'number'); await p.fill('#ed_q', 'Hur många "steg" är det till sjön?'); await p.fill('#ed_num', skrivet); await p.fill('#ed_tol', '900'); await p.tryck('editSave');
  const q = (await egna())[0] || {}; if (q.a !== 1000.5 || q.tol !== 900) fel.push(`skrev ${skrivet}, sparades som ${q.a}, marginal ${q.tol}`);
  const sub = await p.locator('.citem small').first().textContent(); if (sub !== rad) fel.push(`listan säger "${sub}"`);
  await p.tryck('editOpen', '0'); await p.tryck('editSave'); if (JSON.stringify((await egna())[0]) !== JSON.stringify(q)) fel.push('ändrades fast inget ändrades: ' + JSON.stringify(await egna()));
  await cx.close(); return [fel, ''];
}]);
prov.push(['rapporter: en rapporterad fråga vilar tills man ångrar sig', async ({ url }) => {
  const las = c => JSON.parse(fs.readFileSync(path.join(root, `packs/bas/${c}.json`), 'utf8')), cats = Object.fromEntries(fs.readdirSync(path.join(root, 'packs/bas')).map(f => [f.slice(0, -5), f === 'faith.json']));
  const { p, fel, cx } = await telefon(url, { setup: { mode: 'quick', names: ['Astrid'] }, store: { settings: { lang: 'sv', sound: false, cats, packs: { base: true, oceanic: false, custom: false }, types: { classic: true, order: false, number: false, clues: false } } } });
  const { Engine } = require(path.join(root, 'tools/paket')), alla = Object.keys(Engine.pool([{ id: 'base', questions: las('faith').questions }], { base: true }));
  await p.starta('quick'); let k = 0; while (await fas(p) !== 'result' && k++ < 50) await steg(p, 'result');
  const g = await p.spel(), id = g.rounds[0].qs[g.i]; await p.tryck('repOpen'); await p.tryck('repWhy', 'wrong'); await p.fill('#repBox', 'Prov'); await p.tryck('repSave');
  // Alla andra frågor räknas nu som sedda. Den rapporterade skulle alltså komma först av alla, om den inte vilade.
  const spela = async () => { await p.evaluate(s => { localStorage.setItem('qor.seen', JSON.stringify(s)); localStorage.setItem('qor.game', 'null'); }, alla.filter(x => x !== id)); await p.reload(); await p.waitForSelector('.menu'); await p.starta('quick'); return !!(await p.spel()).bank[id]; };
  if (!alla.includes(id)) fel.push('hittar inte frågan: ' + id); for (let n = 0; n < 3; n++) if (await spela()) fel.push('den rapporterade frågan kom tillbaka');
  await p.tryck('quit'); await p.tryck('quitYes'); await p.tryck('go', 'settings'); await p.tryck('reportsOpen'); if (await p.locator('.citem').count() !== 1) fel.push('rapporten syns inte i listan');
  await p.tryck('repDel', '0'); if (!await spela()) fel.push('frågan kom inte tillbaka fast rapporten togs bort');
  await cx.close(); return [fel, ''];
}]);

prov.push(['rapporter: en rättad fråga står som rättad utan att man startat ett spel', async ({ url }) => {
  const { Engine } = require(path.join(root, 'tools/paket')), nz = JSON.parse(fs.readFileSync(path.join(root, 'packs/land/nz.json'), 'utf8')).questions, r = id => ({ id, r: 'wrong', c: '', t: 1, q: 'Fråga', a: 'Svar' });
  const { p, fel, cx } = await telefon(url, { store: { reports: [r(nz.find(q => q.was).was[0]), r(Engine.qid('culture-nz', nz.find(q => !q.was)))] } });
  await p.tryck('go', 'settings'); await p.tryck('reportsOpen'); await p.waitForTimeout(500);
  const fick = (await p.locator('.citem small:last-child').allTextContents()).join(' | '), vill = 'Vilar tills den är rättad | Rättad och tillbaka i spelet'; if (fick !== vill) fel.push('listan säger: ' + fick);
  await cx.close(); return [fel, ''];
}]);

// Alla sidor utanför spelet, på båda språken: riktiga citattecken, inget halvfärdigt i texten och inget bredare än skärmen
for (const lang of ['sv', 'en']) prov.push(['texter: sidorna utanför spelet, ' + lang, async ({ url }) => {
  const { p, fel, cx } = await telefon(url, { lang, store: STAT }), G = to => ['go', to], hem = async () => { await p.reload(); await p.waitForSelector('.menu'); };
  for (const vag of [[['setup', 'evening']], [['setup', 'quick']], [['setup', 'clash']], [['stats'], ['tab', 'duels'], ['tab', 'records']], [['stats'], ['player', 'astrid']], [['katalog'], ['katOpen', 'type']], [G('custom'), ['editNew']], [G('settings'), ['lands']], [G('settings'), ['reportsOpen']], [G('settings'), ['catsOpen', 'clash']]]) {
    await hem(); for (const t of vag) {
      await p.tryck(...t); await p.waitForTimeout(150);
      const f = await p.evaluate(() => { const t = document.getElementById('app').innerText; return [/.{0,20}"/.exec(t), /.{0,20}(undefined|NaN|\[object|null)/.exec(t), document.documentElement.scrollWidth > innerWidth && ['bredare än skärmen']].filter(Boolean).map(x => x[0]); });
      if (f.length) fel.push(`${t.join(' ')}: ${f.join(', ')}`);
    }
  }
  await cx.close(); return [fel, ''];
}]);
prov.push(['tangentbordet: Enter i sista namnet startar spelet, även för lag', async ({ url }) => {
  for (const setup of [TVA, { mode: 'evening', team: true, names: ['', ''], teams: ['Ettan', 'Tvåan'] }]) {
    const { p, fel, cx } = await telefon(url, { setup }), falt = setup.team ? '#team' : '#pl'; await p.tryck('setup', 'evening'); await p.focus(falt + 0); await p.keyboard.press('Enter');
    if (await p.evaluate(() => document.activeElement.dataset.i) !== '1') fel.push('hoppade inte till nästa namn'); await p.focus(falt + 1); await p.keyboard.press('Enter'); await p.waitForTimeout(1200);
    if (!await p.locator('.hud').count()) fel.push((setup.team ? 'lagen' : 'spelarna') + ' kom aldrig in i spelet'); await cx.close(); if (fel.length) return [fel, ''];
  }
  return [[], ''];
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
  const nat = ctx.nat, las = f => fs.readFileSync(path.join(root, f), 'utf8'), V = Number((/NC_VERSION='(\d+)'/.exec(las('version.js')) || [])[1]);
  // nat.ny släpper en ny version med högre nummer, nat.andrat är de filer som ändras i den och nat.efter de filer där servern fortfarande lämnar ut de gamla.
  // nat.fragor: bara frågor har ändrats, så numret är detsamma.
  // app.js får veta vilken version den hör till, så att det syns om gamla och nya filer blandas.
  const inne = (p, t, ny) => {
    const nr = V + !!(ny && !nat.fragor), bytt = f => ny && nat.andrat && nat.andrat.test(f);
    if (p === '/version.js') return t.replace(/NC_VERSION='\d+'/, `NC_VERSION='${nr}'`);
    if (p === '/app.js') return t + `\n;window.__app=${nr};`;
    if (p === '/packs/register.js') return t.replace(/\{"file":"([^"]+)".*?"h":"(\w+)"/g, (m, f, h) => bytt('/' + f) ? m.replace(h, crypto.createHash('sha1').update(las(f) + '\n').digest('hex').slice(0, 8)) : m);
    return bytt(p) ? t + '\n' : t;
  };
  nat.byt = (p, t) => p === '/sw.js' ? skrivSw(t, f => /\.(js|json|css|html)$/.test(f) ? inne('/' + f, las(f), nat.ny) : fs.readFileSync(path.join(root, f))) : inne(p, t, nat.ny && !(nat.efter && nat.efter.test(p)));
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
  if (start > (process.env.SEG ? 3000 : 1000)) fel.push(`startade efter ${start} ms`);      // starten väntar aldrig på nätet
  await t.cx.close(); return [fel, `startade på ${start} ms`];
}]);
prov.push(['ny version: mitt i ett spel', async ctx => {
  const { p, fel, cx, version, V } = await installerad(ctx); await p.reload(); await p.waitForSelector('.menu'); await p.starta('quick'); await steg(p); ctx.nat.ny = true;
  await p.evaluate(async () => { const byte = new Promise(ok => navigator.serviceWorker.addEventListener('controllerchange', ok)); await (await navigator.serviceWorker.getRegistration()).update(); await byte; });
  await p.waitForTimeout(400); if (String(await version(p)) !== `${V},${V},true`) fel.push('sidan laddades om mitt i spelet');
  await svara(p); await p.tryck('quit'); await p.tryck('quitYes'); await p.tryck('reload'); await p.waitForFunction(v => window.__app === v, V + 1, { timeout: 8000 }).catch(() => fel.push('fick inte den nya versionen'));
  await cx.close(); return [fel, 'spelet fortsatte, sedan ny version'];
}]);

// ---- Uppdateringen: hämtar bara det som har ändrats, tappar inget när den avbryts och visar hur långt den har kommit ----
const STOR = /^\/(i18n|engine|stats|katalog|sfx|krita|bibliotek)\.js$|^\/style\.css$|^\/packs\/bas\//;       // en stor uppdatering: åtta av appens filer och alla frågor i grundspelet
const nyVersion = (p, V, ms = 10000) => p.waitForFunction(v => window.__app === v && window.NC_VERSION === String(v), V + 1, { timeout: ms }).then(() => true, () => false);
// Safaris motor frågar efter startsidan en gång till när den laddas om, men väntar inte på svaret (se omladdningen nedan)
const filer = l => [...new Set(l.map(x => x.p))].filter(f => f !== '/sw.js' && !(WEBKIT && f === '/index.html'));
const online = p => p.evaluate(() => { window.dispatchEvent(new Event('online')); });
// Släpper en ny version och öppnar appen igen. fore = hur nätet beter sig
async function slapp(ctx, { andrat = STOR, fore = null, efter = null, fragor = false } = {}) {
  const t = await installerad(ctx); await t.p.close(); t.fel.length = 0;
  Object.assign(ctx.nat, { andrat, fore, efter, fragor, ny: true, logg: [] });
  t.oppna = async () => { const p = await t.sida(); await p.goto(ctx.url); await p.waitForSelector('.menu'); return p; };
  t.p = await t.oppna(); t.slut = async info => { await t.cx.close(); return [t.fel.filter(x => !/^konsolen/.test(x)), info]; };
  return t;
}
// Nätet försvinner när appen har hämtat n filer
const forsvinner = n => (f, r) => f !== '/sw.js' && n-- <= 0 ? dor(r) : false;

prov.push(['uppdatering: bara det som har ändrats hämtas', async ctx => {
  const t = await slapp(ctx, { andrat: /^\/packs\/bas\/geo\.json$/ });
  if (!await nyVersion(t.p, t.V)) t.fel.push('fick inte den nya versionen');
  const extra = filer(ctx.nat.logg).filter(f => !/^\/(version|app|packs\/register)\.js$|^\/packs\/bas\/geo\.json$/.test(f));
  if (extra.length) t.fel.push(`hämtade ${extra.length} filer som inte har ändrats: ${extra.slice(0, 4).join(', ')} …`);
  return t.slut(`${filer(ctx.nat.logg).length} filer`);
}]);
prov.push(['uppdatering: bara nya frågor, samma nummer', async ctx => {
  const GEO = /^\/packs\/bas\/geo\.json$/, t = await slapp(ctx, { fragor: true, andrat: GEO, fore: async f => { if (GEO.test(f)) await paus(1500); return false; } }), sagt = new Set();
  const h = () => t.p.evaluate(() => [Lib.reg[0].h, document.querySelector('.ver').textContent]).catch(() => []), [gammal] = await h(); let ny;
  for (const t0 = Date.now(); Date.now() - t0 < 10000; await paus(50)) { const [a, text] = await h(); if (a && a !== gammal) { ny = a; break; } if (text) sagt.add(text); }
  if (!ny) t.fel.push('fick inte de nya frågorna'); if (![...sagt].some(x => /nya frågor/.test(x)) || [...sagt].some(x => /Hämtar version/.test(x))) t.fel.push('säger fel: ' + [...sagt].join(' | '));
  const f = filer(ctx.nat.logg); if (f.length > 2) t.fel.push('hämtade ' + f.join(', ')); return t.slut([...sagt].pop());
}]);
// När allt är hämtat laddas startsidan om. Då får den inte fråga nätet, för är det segt blir skärmen svart så länge.
prov.push(['uppdatering: omladdningen väntar inte på nätet', async ctx => {
  const t = await slapp(ctx, { andrat: null, fore: (f, r, q) => f === '/index.html' && !/\/sw\.js$/.test(q.headers.referer || '') });
  if (!await nyVersion(t.p, t.V)) t.fel.push('fick inte den nya versionen: ' + await t.version(t.p)); return t.slut('');
}]);
prov.push(['uppdatering: nätet hänger sig utan att svara', async ctx => {
  let n = 4; const t = await slapp(ctx, { fore: f => f !== '/sw.js' && n-- > 0 }), t0 = Date.now();
  if (!await nyVersion(t.p, t.V, 40000)) t.fel.push('fastnade'); return t.slut(`klar efter ${Math.round((Date.now() - t0) / 1000)} s`);
}]);
prov.push(['uppdatering: avbryts och appen stängs, fortsätter där den var', async ctx => {
  const t = await slapp(ctx, { fore: forsvinner(10) }); await paus(5000); await t.p.close();
  const klara = filer(ctx.nat.logg.filter(x => x.klar)); if (klara.length < 8) t.fel.push(`bara ${klara.length} filer hann komma fram`);
  ctx.nat.fore = null; ctx.nat.logg = []; t.p = await t.oppna(); if (!await nyVersion(t.p, t.V)) t.fel.push('fick inte den nya versionen');
  const om = filer(ctx.nat.logg).filter(f => klara.includes(f)); if (om.length) t.fel.push(`hämtade ${om.length} av ${klara.length} filer en gång till: ${om.slice(0, 4).join(', ')}`);
  return t.slut(`${klara.length} filer före avbrottet, ${filer(ctx.nat.logg).length} efter`);
}]);
prov.push(['uppdatering: första hämtningen avbryts, fortsätter där den var', async ctx => {
  // Appens filer, grundspelet och ett par länder hinner fram. Bara sw.js får hämta länderna, så att det märks om den glömmer dem som inte hann med första gången.
  const sw = q => /\/sw\.js$/.test(q.headers.referer || ''), land = f => /\/packs\/land\//.test(f); let n = 108;
  ctx.nat.logg = []; ctx.nat.fore = (f, r, q) => (sw(q) ? n-- <= 0 : land(f)) ? dor(r) : false;
  const t = await telefon(ctx.url, { sw: 'allow' }); await paus(5000); await t.p.close(); t.fel.length = 0;
  const klara = filer(ctx.nat.logg.filter(x => x.sw && x.klar)); if (klara.length < 90) t.fel.push(`bara ${klara.length} filer hann komma fram`);
  ctx.nat.fore = (f, r, q) => !sw(q) && land(f) ? dor(r) : false; ctx.nat.logg = []; const p = await t.sida(); await p.goto(ctx.url);
  const klart = () => p.evaluate(async () => !!((await navigator.serviceWorker.getRegistration()) || {}).active); let sparad = false;
  for (const t0 = Date.now(); !sparad && Date.now() - t0 < 25000; await paus(200)) sparad = await klart(); if (!sparad) t.fel.push('sparades aldrig');
  const om = filer(ctx.nat.logg.filter(x => x.sw)).filter(f => klara.includes(f)); if (om.length) t.fel.push(`hämtade ${om.length} av ${klara.length} filer en gång till: ${om.slice(0, 4).join(', ')}`);
  const lander = await p.evaluate(async () => { const har = (await (await caches.open('nightcap-paket')).keys()).map(r => r.url); return Lib.by('land').filter(x => x.std && !har.some(u => u.includes(x.file))).map(x => x.culture); });
  if (lander.length) t.fel.push('saknar länder: ' + lander.join(', ')); t.fel = t.fel.filter(x => !/^konsolen/.test(x));
  await t.cx.close(); return [t.fel, `${klara.length} filer före avbrottet`];
}]);
prov.push(['uppdatering: startsidan visar hur långt den har kommit', async ctx => {
  const t = await slapp(ctx, { fore: async f => { if (f !== '/sw.js') await paus(250); return false; } }), sagt = [], lagen = new Set();
  for (const t0 = Date.now(); Date.now() - t0 < 15000; await paus(50)) {
    const [nr, text, lage, ms] = await t.p.evaluate(() => [window.__app, document.querySelector('.ver').textContent, [...document.querySelectorAll('.menu button,.ver')].map(b => { const r = b.getBoundingClientRect(); return [r.top, r.height].map(Math.round); }).join(), performance.now()]).catch(() => []);
    if (nr === t.V + 1) break; if (!text) continue; if (ms > 1500) lagen.add(lage); if (text !== sagt[sagt.length - 1]) sagt.push(text);
  }
  const om = sagt.filter(x => x.includes(t.V + 1)), tal = om.map(x => +(/(\d+)\s*%/.exec(x) || [])[1]);
  if (tal.length < 3 || tal.some(x => !(x >= 0 && x <= 100))) t.fel.push('säger inte hur långt den har kommit: ' + sagt.join(' | ')); if (tal.some((x, i) => i && x < tal[i - 1])) t.fel.push('går bakåt: ' + tal);
  if (lagen.size > 1) t.fel.push('knapparna flyttar sig: ' + [...lagen].join(' | ')); if (!await nyVersion(t.p, t.V)) t.fel.push('fick inte den nya versionen');
  return t.slut(tal.join(', ') + ' %');
}]);
prov.push(['uppdatering: nätet försvinner och kommer tillbaka medan appen är öppen', async ctx => {
  const t = await slapp(ctx, { fore: forsvinner(10) }); let text = '';
  for (const t0 = Date.now(); Date.now() - t0 < 10000 && !/väntar/i.test(text); await paus(100)) text = await t.p.evaluate(() => document.querySelector('.ver').textContent);
  if (!/väntar/i.test(text) || !(+(/(\d+)\s*%/.exec(text) || [])[1] > 0)) t.fel.push('säger inte att den väntar: ' + text);
  ctx.nat.fore = null; await online(t.p); if (!await nyVersion(t.p, t.V)) t.fel.push('fortsatte inte när nätet kom tillbaka');
  return t.slut(text);
}]);
prov.push(['uppdatering: servern lämnar ut en gammal fil, versionerna blandas aldrig', async ctx => {
  const t = await slapp(ctx, { efter: /^\/app\.js$/ }), sedda = new Set();
  for (let i = 0; i < 25; i++) { sedda.add((await t.version(t.p)).join()); await paus(200); }
  const blandat = [...sedda].filter(v => v && v !== `${t.V},${t.V},true`); if (blandat.length) t.fel.push('körde ' + blandat.join(' | '));
  ctx.nat.efter = null; await online(t.p); if (!await nyVersion(t.p, t.V)) t.fel.push('fick inte den nya versionen när servern var klar');
  return t.slut('');
}]);
prov.push(['uppdatering: den gamla versionen har kvar sina frågor tills den nya är klar', async ctx => {
  const t = await slapp(ctx, { fore: (f, r) => f === '/app.js' ? dor(r) : false }); await paus(5000); await t.p.close();
  ctx.nat.logg = []; t.p = await t.oppna(); await t.p.evaluate(async () => { while (!Lib.by('bas').every(Lib.ready)) await new Promise(ok => setTimeout(ok, 20)); });
  const om = filer(ctx.nat.logg.filter(x => /\/packs\/bas\//.test(x.p))); if (om.length) t.fel.push(`hämtade ${om.length} frågefiler igen: ${om.slice(0, 3).join(', ')}`);
  if ((await t.version(t.p)).join() !== `${t.V},${t.V},true`) t.fel.push('fel version'); return t.slut('');
}]);

// ---- Telefonen är full: inget nytt går att spara ----
// Sidan får bara använda n byte till. Utan n gäller telefonens egen gräns igen. Gränsen gäller så länge cdp är öppen.
const plats = async (cdp, url, n) => {
  const origin = new URL(url).origin, x = n === undefined ? {} : { quotaSize: Math.round(n + (await cdp.send('Storage.getUsageAndQuota', { origin })).usage) };
  await cdp.send('Storage.overrideQuotaForOrigin', Object.assign({ origin }, x));
};
prov.push(['full telefon: det går att spela ändå när det finns nät', async ({ url }) => {
  const { p, fel, cx } = await telefon(url, { setup: CC }), cdp = await cx.newCDPSession(p);
  await p.evaluate(async () => { for (const k of await caches.keys()) await caches.delete(k); });
  await cdp.send('Storage.overrideQuotaForOrigin', { origin: new URL(url).origin, quotaSize: 50e3 }); await p.reload(); await p.waitForSelector('.menu');
  for (const mode of ['quick', 'clash']) {
    await p.tryck('setup', mode); await p.tryck('start'); if (!await p.waitForSelector('.hud', { timeout: 6000 }).catch(() => 0)) { fel.push(`${mode}: ${await p.locator('.err').textContent()}`); break; }
    await steg(p); await p.tryck('quit'); await p.tryck('quitYes'); await p.waitForSelector('.menu');
  }
  await cx.close(); return [fel, ''];
}]);
prov.push(['full telefon: uppdateringen säger som det är och hämtar inte i onödan', async ctx => {
  const t = await slapp(ctx, { andrat: null, fore: (_, r) => dor(r) }), cdp = await t.cx.newCDPSession(t.p), text = () => t.p.evaluate(() => document.querySelector('.ver').textContent); let sagt = '';
  for (const lang of ['sv', 'en']) {
    await plats(cdp, ctx.url, 100e3); Object.assign(ctx.nat, { andrat: STOR, fore: null, logg: [] }); await t.p.evaluate(l => { const s = JSON.parse(localStorage.getItem('qor.settings')); s.lang = l; localStorage.setItem('qor.settings', JSON.stringify(s)); }, lang);
    await t.p.reload(); await t.p.waitForSelector('.menu'); const rad = await t.p.locator('.ver').boundingBox();
    for (const t0 = Date.now(); Date.now() - t0 < 8000 && !/får inte plats|no room/i.test(sagt); await paus(100)) sagt = await text();
    if (!/får inte plats|no room/i.test(sagt)) t.fel.push(`${lang}: säger inte att den inte får plats: ${sagt}`); if ((await t.p.locator('.ver').boundingBox()).height > rad.height) t.fel.push(lang + ': raden blev två');
    await paus(12000); const n = {}; for (const x of ctx.nat.logg) if (x.sw && x.p !== '/sw.js') n[x.p] = (n[x.p] || 0) + 1;
    const om = Object.keys(n).filter(f => n[f] > 1); if (om.length) t.fel.push(`${lang}: hämtade samma fil ${Math.max(...om.map(f => n[f]))} gånger: ${om.slice(0, 3).join(', ')}`);
    if ((await t.version(t.p)).join() !== `${t.V},${t.V},true`) t.fel.push(lang + ': den gamla versionen är inte kvar'); if (lang === 'sv') sagt = '';
  }
  await plats(cdp, ctx.url); await online(t.p); if (!await nyVersion(t.p, t.V)) t.fel.push('fortsatte inte när det fanns plats igen');
  return t.slut(sagt);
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
  // Att byta rörelseläge mitt i och att dra med fingret går bara att styra i Chrome
  if (WEBKIT) for (let i = ko.length - 1; i >= 0; i--) if (/newCDPSession|emulateMedia/.test(ko[i][1])) { console.log('HOPPAR', ko.splice(i, 1)[0][0]); n--; }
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
