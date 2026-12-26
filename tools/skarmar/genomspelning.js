// Spelar hela spel i alla lägen och med alla länder och håller egen räkning. Rätt svar läses direkt ur paketfilerna, så allt på
// skärmen jämförs med något som inte kommer från appen: frågan, vem som svarar, svaret, fun fact, poängen, ställningen, vinnaren
// och statistiken. prov.js provar att det går att trycka sig fram, det här provar att det som står stämmer.
// Då och då händer något på vägen: sidan laddas om, språket byts eller någon trycker på Back. Då ska allt stå kvar som det var.
//   export NODE_PATH=$(npm root -g)
//   node tools/skarmar/genomspelning.js [mapp] [varv] [filter]
//   varv: hur många gånger varje spel ska spelas (1), eller "alla" för att spela tills varenda fråga har kommit upp (några minuter)
const STOR = process.env.STOR === undefined ? 8 : +process.env.STOR;   // så många gånger av hundra händer något på vägen
const { chromium } = require(process.env.MOTOR === 'webkit' ? './webkit' : 'playwright'), path = require('path'), fs = require('fs'), serve = require('./server');
const { Engine, merged } = require('../paket');
require('../../i18n.js'); const { I18N } = window;
const root = path.resolve(process.argv[2] || '.'), ALLA = process.argv[3] === 'alla', varv = ALLA ? 12 : +process.argv[3] || 1, filter = new RegExp(process.argv[4] || '.', 'i');
const paket = merged(), P = Object.fromEntries(paket.map(p => [p.id, p])), FRAGA = Engine.pool(paket, Object.fromEntries(paket.map(p => [p.id, true])));
const LAND = paket.filter(p => p.culture).map(p => p.culture), namn = (c, lang) => Engine.text(paket.find(p => p.culture === c).name, lang);
const slump = n => Math.floor(Math.random() * n), rak = s => String(s == null ? '' : s).replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();
const NAMN = ['Astrid', 'Bo', 'Cilla', 'David', 'Eva', 'Fredrik'], SKARM = [[360, 640], [360, 740], [360, 800], [384, 832], [390, 844], [412, 915], [430, 932], [768, 1024]];

// Alla texter i gränssnittet på det andra språket. Ingen av dem får synas.
const alla = o => typeof o === 'string' ? [o] : Array.isArray(o) ? o.flatMap(alla) : o && typeof o === 'object' ? Object.values(o).flatMap(alla) : [];
const FEL_SPRAK = Object.fromEntries(['sv', 'en'].map(l => { const har = alla(I18N[l]).join('\n'); return [l, alla(I18N[l === 'sv' ? 'en' : 'sv']).filter(s => s.length > 5 && !har.includes(s))]; }));

// ---- Spelen: varje läge med 1 till 6 spelare och lag, och varje land både som hemland och som fråga ----
const spel = [];
for (let k = 0; k < varv; k++) {
  for (const mode of ['evening', 'quick']) for (let n = 1; n <= 7; n++) spel.push(n < 7 ? { mode, names: NAMN.slice(0, n) } : { mode, team: true, names: ['', ''] });
  LAND.forEach((c, i) => spel.push({ mode: 'clash', names: NAMN.slice(0, 2 + i % 3), cults: [0, 1, 2, 3].map(j => LAND[(i + j * (k + 1)) % LAND.length]) }));
  spel.push({ mode: 'clash', names: NAMN, cults: LAND.slice(5).concat(LAND).slice(0, 6) }, { mode: 'clash', team: true, names: ['', ''], tcults: [LAND[k % 11], LAND[(k + 4) % 11]] });
  spel.push({ mode: 'clash', names: ['Astrid'], cults: ['fr'] }, { mode: 'clash', names: NAMN.slice(0, 2), cults: ['de', 'de'] }, { mode: 'clash', names: ['Astrid'], cults: ['se'], extra: LAND.filter(c => c !== 'se') }, { mode: 'clash', names: NAMN.slice(0, 4), cults: ['se', 'it', 'us', 'il'], extra: LAND }, { mode: 'clash', names: NAMN.slice(0, 3), cults: ['fi', 'se', 'au'], blocks: [['se', 'jp'], [], ['us']], extra: ['us', 'gb', 'nz', 'jp'] });
}
spel.forEach((s, i) => { s.lang = i % 2 ? 'en' : 'sv'; s.skarm = SKARM[i % SKARM.length]; s.titel = `${{ evening: 'kväll', quick: 'snabb', clash: 'clash' }[s.mode]}, ${s.team ? 'lag' : s.names.length + ' spelare'}, ${(s.cults || s.tcults || []).slice(0, s.team ? 2 : s.names.length).join(' ')} ${s.lang} ${s.skarm.join('x')}`.replace(' ,', ',').replace(/ +/g, ' '); });

// ---- Det som syns på skärmen just nu ----
const las = () => {
  const v = s => document.querySelector(s), t = s => { const e = v(s); return e ? e.textContent : null; }, l = s => [...document.querySelectorAll(s)].map(e => e.textContent), g = JSON.parse(localStorage.getItem('qor.game') || 'null');
  const knappar = [...document.querySelectorAll('#app button')].filter(b => !b.disabled && b.offsetParent && !b.closest('.modal')), de = document.documentElement, fel = [];
  if (de.scrollWidth > innerWidth) fel.push('bredare än skärmen');
  for (const b of knappar) { const r = b.getBoundingClientRect(); if (r.width < 40 || r.height < (b.matches('.lnk') ? 28 : 34)) fel.push(`liten knapp ${b.dataset.act} ${Math.round(r.width)}x${Math.round(r.height)}`); if (r.top >= 0 && r.bottom <= innerHeight) { const e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); if (e && !b.contains(e)) fel.push(`något ligger över ${b.dataset.act}: ${e.tagName.toLowerCase()}.${e.className}`); } }
  for (const i of document.images) if (i.complete && !i.naturalWidth) fel.push('trasig bild ' + i.getAttribute('src'));
  for (const e of document.querySelectorAll('.q,.opt .t,.led,.fun,.quip,.who,.brow .nm,.pnm,h2')) if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline') fel.push(`klippt text: ${e.className || e.tagName} "${e.textContent.slice(0, 40)}"`);
  const dom = v('.verdict h2'), bild = v('.verdict .sign'); if (dom && bild) { const o = document.createRange(); o.selectNodeContents(dom); if (o.getBoundingClientRect().right > bild.getBoundingClientRect().left - 4) fel.push('domen når fram till bilden'); }
  return { fas: v('.final-head') ? 'final' : g && g.phase, r: g && g.r, i: g && g.i, visa: g && g.view, text: document.getElementById('app').innerText, fel, skrolla: de.scrollHeight - innerHeight,
    h2: t('h2'), q: t('.q'), vem: t('.qwho .n') || t('.cband b'), hem: t('.cband small'), diff: t('.diff'), land: t('.plak .namn') || t('.slate.land .namn'), kat: t('.cat'), val: l('.opts .opt .t'), who: t('.who'), about: t('.about'), lvl: l('.lvl').join(' '),
    dom: v('.verdict') ? v('.verdict').classList.contains('ok') : null, pts: t('.verdict .pts'), ratt: l('.reveal .opt.ok .t'), ledtr: l('.led'), lista: l('.reveal .opt').length, stor: t('.reveal .big'), fun: t('.fun'), mini: t('.qmini'),
    rader: [...document.querySelectorAll('.brow')].map(e => [e.querySelector('.nm').textContent, +e.querySelector('.sc').dataset.count, +e.querySelector('.rk').textContent, e.querySelector('.plus').textContent]), pall: l('.pod .pnm'), knappar: knappar.map(b => b.dataset.act) };
};
// Ett tryck. Slumpad punkt på knappen, så att det inte räknas som ett dubbeltryck.
const tryck = ([act, k, arg]) => {
  const b = [...document.querySelectorAll(`#app [data-act="${act}"]${arg ? `[data-arg="${arg}"]` : ''}`)].filter(b => !b.disabled)[k || 0]; if (!b) return false;
  const r = b.getBoundingClientRect(); window.__n = (window.__n || 0) + 1; b.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, clientX: r.left + (window.__n * 97) % 300, clientY: r.top + (window.__n * 61) % 200 })); return true;
};

const SETT = new Set();   // alla frågor som har kommit upp hittills, i alla spel
async function spela(br, s, url) {
  const fel = new Set(), T = t => rak(Engine.text(t, lang)); let lang = s.lang, L = I18N[lang]; const cx = await br.newContext({ viewport: { width: s.skarm[0], height: s.skarm[1] }, isMobile: true, hasTouch: true, serviceWorkers: 'block', reducedMotion: 'reduce' });
  await cx.addInitScript(({ s, lang, sedda }) => { if (localStorage.getItem('qor.settings')) return; if (sedda) localStorage.setItem('qor.seen', JSON.stringify(sedda)); localStorage.setItem('qor.settings', JSON.stringify({ lang, sound: false })); localStorage.setItem('qor.setup', JSON.stringify(Object.assign({ teams: ['', ''] }, s))); }, { s, lang, sedda: ALLA && [...SETT] });
  const p = await cx.newPage(); p.on('pageerror', e => fel.add('krasch: ' + e)); p.on('console', m => m.type() === 'error' && fel.add('konsolen: ' + m.text())); p.on('requestfailed', r => fel.add('hämtades inte: ' + r.url()));
  await p.goto(url); await p.waitForSelector('.menu');
  const gor = async (act, k, arg) => { if (!await p.evaluate(tryck, [act, k, arg])) fel.add('hittar inte knappen ' + act); };
  await p.click(`[data-act=setup][data-arg=${s.mode}]`); await p.waitForSelector('[data-act=start]'); await p.click('[data-act=start]'); await p.waitForSelector('.hud', { timeout: 15000 });
  let sett = new Set(), fragor = 0;
  for (let omgang = 0; omgang < (s.mode === 'quick' ? 2 : 1); omgang++) {
    const g = await p.evaluate(() => JSON.parse(localStorage.getItem('qor.game'))), n = g.players.length, ids = g.rounds.map(r => r.qs), vem = (r, i) => (i + r) % n;
    const poang = g.players.map(() => 0), ratt = g.players.map(() => 0), runda = g.players.map(() => 0), hem = g.players.map(x => x.culture), block = i => (s.blocks || [])[i] || [];
    const vill = (vad, fick, ska) => { if (rak(fick) !== rak(ska)) fel.add(`${vad}: "${rak(fick).slice(0, 90)}", skulle vara "${rak(ska).slice(0, 90)}"`); };
    if (new Set(ids.flat()).size !== ids.flat().length) fel.add('samma fråga två gånger');
    if (ids.flat().some(id => sett.has(id))) fel.add('en fråga från förra spelet kom igen'); sett = new Set([...sett, ...ids.flat()]);
    // Från lätt till svårt, och varje spelare lika mycket av allt
    const niva = q => q.type === 'clues' ? 4 : q.d, delat = g.players.map(() => []);
    ids.forEach((l, r) => { l.forEach((id, i) => { const q = FRAGA[id]; if (!q) return fel.add('okänd fråga ' + id); delat[vem(r, i)].push(q.type + niva(q)); if (i && niva(q) < niva(FRAGA[l[i - 1]])) fel.add('går från svårt till lätt i runda ' + (r + 1)); }); });
    if (new Set(delat.map(d => d.sort().join())).size > 1) fel.add('olika svåra frågor till spelarna');
    // En störning mitt i allt: efteråt ska samma sida visa samma sak
    const stor = async x => {
      const slag = ['ladda om', 'språk', 'bakåt'][slump(3)], kvar = y => JSON.stringify([y.fas, y.r, y.i, y.ledtr.length, (y.visa || {}).shown, (y.visa || {}).revealed, (y.visa || {}).picked, y.rader.map(r => r.slice(1, 3)), ...(slag === 'språk' ? [] : [y.val, y.ratt, y.text.replace(/\d+/g, '')])]);
      if (slag === 'ladda om') { await p.reload(); await p.waitForSelector('[data-act=resume]'); await gor('resume'); await p.waitForSelector('.hud,.board'); }
      if (slag === 'språk') { lang = lang === 'sv' ? 'en' : 'sv'; L = I18N[lang]; await gor('menu'); await gor('lang', 0, lang); await gor('modalClose'); }
      if (slag === 'bakåt') for (const vill of [true, false]) { await p.evaluate(() => history.back()); await p.waitForFunction(v => !!document.querySelector('.modal') === v, vill, { timeout: 3000 }).catch(() => fel.add('bakåt ' + (vill ? 'frågade inte' : 'stängde inte rutan') + ' på ' + x.fas)); }
      const y = await p.evaluate(las); if (kvar(y) !== kvar(x)) fel.add(`${slag} ändrade sidan ${x.fas} (${ids[x.r][x.i] || ''}): ${kvar(x).slice(0, 160)} blev ${kvar(y).slice(0, 160)}`);
      return y;
    };
    let vantat = null, tak = 0;
    while (tak++ < 2500) {
      let x = await p.evaluate(las); if (x.fas !== 'final' && slump(100) < STOR) x = await stor(x);
      const q = x.fas && x.fas !== 'final' && ids[x.r] ? FRAGA[ids[x.r][x.i]] : null, du = q ? vem(x.r, x.i) : 0, her = `${x.fas} ${x.r === null ? '' : `${x.r + 1}.${x.i + 1}`} ${ids[x.r] ? ids[x.r][x.i] || '' : ''}`;
      const V = (vad, fick, ska) => vill(`${her} ${vad}`, fick, ska);
      for (const f of x.fel) fel.add(`${her}: ${f}`);
      if (/undefined|NaN|\[object|\$\{|&(amp|quot|lt|gt|#39);|"/.test(x.text)) fel.add(`${her}: konstig text: ${(/.{0,20}(undefined|NaN|\[object|\$\{|&(amp|quot|lt|gt|#39);|").{0,20}/.exec(x.text) || [''])[0]}`);
      const egna = new Set([...g.players.map(y => y.name), ...(q ? alla([q.q, q.a, q.w, q.items, q.clues, q.fun, q.unit]).map(rak) : [])]), text = x.text.split('\n').map(rak).filter(r => r && !egna.has(r));   // frågans egna ord och lagens namn får vara på vilket språk som helst
      for (const f of FEL_SPRAK[lang]) if (f.length > 25 ? text.some(r => r.includes(f)) : text.includes(f)) fel.add(`${her}: fel språk: "${f}"`);
      if (x.fas === 'final') {
        const top = Math.max(...poang), v = g.players.filter((_, i) => poang[i] === top).map(y => y.name), h = await p.evaluate(() => JSON.parse(localStorage.getItem('qor.history')).pop());
        vill('vinnaren', x.h2, n === 1 ? `${top} ${top === 1 ? L.point : L.points}` : v.length < 2 ? v[0] : `${v.slice(0, -1).join(', ')} ${L.and} ${v[v.length - 1]}`);
        vill('statistiken', JSON.stringify(h.p.map(y => [y.n, y.s, y.r, y.w])), JSON.stringify(g.players.map((y, i) => [y.name, poang[i], ratt[i], ids.flat().length / n - ratt[i]])));
        if (n > 1 && x.pall.length < Math.min(n, 3)) fel.add('för få på pallen'); break;
      }
      if (x.fas === 'roundIntro') { V('rubrik', x.h2, s.mode === 'clash' ? L.clashRounds[x.r] : L.types[g.rounds[x.r].type]); if (x.skrolla > 1) fel.add(`${her}: måste skrollas ${x.skrolla} px`); if (new Set(hem.filter(Boolean)).size < 2 && /andra spelarna|other players/.test(x.text)) fel.add(her + ': pratar om andra spelares hemländer fast det inte finns några'); await gor('adv'); }
      else if (x.fas === 'pass') {
        if (n > 1) V('namn', x.who, g.players[du].name); else if (!x.lvl || !(g.rounds[x.r].steps || {})[x.i]) fel.add(her + ': onödig paus');
        if (q.cult && n > 1) V('landet', x.about, L.passAbout(Engine.text(P[q.pack].adj, lang))); if (x.skrolla > 1) fel.add(her + ': måste skrollas'); await gor('adv');
      } else if (x.fas === 'question') {
        V('fråga', x.q, T(q.q)); V('vem', x.vem, q.cult ? L.answering(g.players[du].name) : g.players[du].name); if (x.skrolla > 1) fel.add(`${her}: måste skrollas ${x.skrolla} px`);
        if (q.cult) { V('land', x.land, namn(q.cult, lang)); if (q.cult === hem[du] || block(du).includes(q.cult)) fel.add(`${her}: fel land för ${g.players[du].name}`); }
        const visar = q.type === 'clues' ? 4 - ((x.visa || {}).shown || 1) : q.d; if (parseInt(x.diff, 10) !== visar) fel.add(`${her}: säger ${x.diff}, skulle vara ${visar}`);
        const ska = Math.random() < .62; vantat = { q, du, ska, pts: ska ? visar : 0 };
        if (q.type === 'classic' || q.type === 'clues') {
          if (q.type === 'clues' && (x.visa || {}).shown < 3 && slump(2)) { await gor('clue'); continue; }
          if (q.type === 'clues') V('ledtrådar', x.ledtr.join('|'), q.clues.map(T).join('|'));
          const facit = [q.a, ...q.w.slice(0, 3)].map(T); V('alternativ', x.val.map(rak).sort().join('|'), facit.slice().sort().join('|'));
          const k = x.val.map(rak).findIndex(v => ska ? v === facit[0] : v !== facit[0]); await gor('pick', k);
        } else if (q.type === 'order') {
          V('saker', x.val.map(rak).sort().join('|'), q.items.map(i => T(i.x)).sort().join('|'));
          const ordning = q.items.map(i => T(i.x)); if (!ska) [ordning[0], ordning[1]] = [ordning[1], ordning[0]];
          for (const o of ordning) await gor('ord', x.val.map(rak).indexOf(o)); await gor('ordCheck');
        } else if (!(x.visa || {}).revealed) await gor('numReveal');
        else { V('facit', x.text.replace(/\s/g, '').includes(tal(q, lang).replace(/\s/g, '')) ? 'ja' : x.text, 'ja'); await gor('judge', ska ? 1 : 0); }
      } else if (x.fas === 'result') {
        if (!vantat) { fel.add(her + ': svar utan fråga'); break; }
        fragor++; const { ska, pts } = vantat; poang[du] += pts; runda[du] += pts; if (ska) ratt[du]++;
        if (x.dom !== ska) fel.add(`${her}: domen blev ${x.dom ? 'rätt' : 'fel'}, skulle vara ${ska ? 'rätt' : 'fel'}`);
        V('frågan igen', x.mini, T(q.q)); V('fun fact', x.fun, T(q.fun)); V('poäng', x.pts, ska ? L.ptsTo(pts, g.players[du].name) : L.noPts(g.players[du].name));
        if (q.type === 'classic' || q.type === 'clues') V('rätt svar', x.ratt.join(), T(q.a)); if (q.type === 'number') V('rätt svar', x.stor, tal(q, lang)); if (q.type === 'order' && x.lista !== q.items.length) fel.add(her + ': saker saknas i facit');
        vantat = null; await gor('adv');
      } else if (x.fas === 'roundEnd') {
        const st = g.players.map((y, i) => [y.name, poang[i], 1 + poang.filter(o => o > poang[i]).length, '+' + runda[i]]), sort = l => l.slice().sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)); V('ställning', JSON.stringify(sort(x.rader)), JSON.stringify(sort(st)));
        if (x.rader.some((y, i) => i && y[1] > x.rader[i - 1][1])) fel.add(her + ': fel ordning i ställningen'); runda.fill(0); await gor('adv');
      } else { fel.add('okänd sida: ' + x.fas); break; }
    }
    if (tak > 2500) fel.add('kom aldrig till slutet');
    if (s.mode === 'quick' && !omgang) { await p.waitForTimeout(550); await gor('again'); await p.waitForSelector('.hud', { timeout: 15000 }).catch(() => fel.add('Spela igen startade inget spel')); }
  }
  await cx.close(); return { fel: [...fel], fragor, sett };
}
// Så skrivs svaret på en sifferfråga: årtal utan mellanrum, annars som man gör på språket
const tal = (q, lang) => new Intl.NumberFormat(lang === 'sv' ? 'sv-SE' : 'en-GB', { maximumFractionDigits: 2, useGrouping: !(!Engine.text(q.unit, lang) && Number.isInteger(q.a) && q.a >= 1000 && q.a <= 2100) }).format(q.a);

// Frågor som inte har kommit upp än och som kan komma i det här spelet
const KVAR = s => Object.values(FRAGA).filter(q => !SETT.has(q.id) && (s.mode === 'clash' ? q.cult && [...(s.cults || s.tcults || []), ...(s.extra || [])].includes(q.cult) : !q.cult));
(async () => {
  const br = await chromium.launch(), srv = await serve(root, {}), ko = spel.filter(s => filter.test(s.titel)), t0 = Date.now(), klart = s => ALLA && ![...KVAR(s)].length; let bad = 0, fragor = 0, antal = 0;
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (ko.length) {
      const s = ko.shift(); if (klart(s)) continue; let r; antal++; try { r = await spela(br, s, srv.url); } catch (e) { r = { fel: [String(e).split('\n').slice(0, 2).join(' ')], fragor: 0, sett: [] }; }
      fragor += r.fragor; for (const id of r.sett) SETT.add(id); if (r.fel.length) { bad++; console.log(`FEL  ${s.titel}\n       ${r.fel.slice(0, 12).join('\n       ')}`); } else console.log(`OK   ${s.titel} (${r.fragor} frågor)`);
    }
  }));
  const land = LAND.map(c => `${c} ${[...SETT].filter(id => (FRAGA[id] || {}).cult === c).length}`).join(', ');
  console.log(`\n${bad ? `${bad} av ${antal} spel hade fel` : `Alla ${antal} spel stämde`}. ${fragor} svar, ${SETT.size} olika frågor av ${Object.keys(FRAGA).length}. Per land: ${land} (${Math.round((Date.now() - t0) / 1000)} s)`);
  srv.close(); await br.close(); process.exit(bad ? 1 : 0);
})();
