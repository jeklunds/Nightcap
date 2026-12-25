// GRÄNSSNITT – skärmar, knappar och animationer. Reglerna finns i engine.js.
{
  const app = document.getElementById('app');
  const store = {
    get(k, d) { try { const v = localStorage.getItem('qor.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('qor.' + k, JSON.stringify(v)); } catch (e) {} }
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rnd = a => a[Math.floor(Math.random() * a.length)];

  const DEF = { sound: true, lang: 'sv', types: { classic: true, order: true, number: true, clues: true }, packs: { base: true, oceanic: true, custom: true }, cats: {}, landCats: {}, lands: {}, theme: 'oceanic' };
  const saved = store.get('settings', {});
  const settings = Object.assign({}, DEF, saved, { types: Object.assign({}, DEF.types, saved.types), packs: Object.assign({}, DEF.packs, saved.packs), cats: Object.assign({}, saved.cats), landCats: Object.assign({}, saved.landCats), lands: Object.assign({}, saved.lands) });
  // "Vem eller vad är störst?" togs bort i version 21. Hade man bara den på slås alla frågetyper på.
  if (settings.types.compare && !['classic', 'order', 'number'].some(t => settings.types[t])) settings.types = Object.assign({}, DEF.types);
  delete settings.types.compare;
  if (store.get('custom', []).some(q => q && q.type === 'compare')) store.set('custom', store.get('custom', []).map(Engine.modern));
  const saveSettings = () => store.set('settings', settings);

  let S = {
    screen: 'home', game: null, modal: null, edit: null, importOpen: false, err: '',
    setup: store.get('setup', { mode: 'evening', team: false, names: ['', ''], teams: ['', ''] }),
    near: null, nearOk: [], ren: null, row: -1, tab: 'list', only: false, grp: null, who: null, duel: null, trail: [], busy: false, rep: null, find: ''
  };

  const L = () => I18N[settings.lang];
  // Raka citattecken blir riktiga på skärmen: ”så här” på svenska och “like this” på engelska. Det görs här och inte i paketen,
  // för en fråga som ändras i paketet får ett nytt id.
  const say = t => { const s = Engine.text(t, settings.lang); return (settings.lang === 'en' ? s.replace(/(^|[\s(\[–—‘])"/g, '$1“') : s).replace(/"/g, '”'); };
  const tx = t => esc(say(t));
  // Samma, men korta ord med bindestreck (Wi-Fi, 1-2) delas inte på två rader
  const txq = t => say(t).split(/(\s+)/).map(w => /^[^-]{1,9}-[^-]{1,9}$/.test(w) ? `<span class="nb">${esc(w)}</span>` : esc(w)).join('');
  const fmt = (n, yr) => new Intl.NumberFormat(settings.lang === 'sv' ? 'sv-SE' : 'en-GB', { maximumFractionDigits: 2, useGrouping: !yr }).format(n);
  // Årtal ska skrivas utan tusentalsavgränsare (1997, inte 1 997)
  const isYear = q => !tx(q.unit) && Number.isInteger(q.a) && q.a >= 1000 && q.a <= 2100;

  // ---------- Paket och frågor ----------
  // Allt om paketen (namn, antal, flagga, ton) kommer ur registret. Själva frågorna hämtas av Lib när de behövs.
  const customPack = () => ({ id: 'custom', name: [I18N.sv.myPack, I18N.en.myPack], desc: [I18N.sv.myPackDesc, I18N.en.myPackDesc], questions: store.get('custom', []) });
  const basePack = { id: 'base', name: [I18N.sv.basePack, I18N.en.basePack], desc: [I18N.sv.basePackDesc, I18N.en.basePackDesc] };
  const extras = Lib.by('resa');
  const cultures = () => Lib.by('land');
  const META = Object.fromEntries([basePack, ...extras, ...Lib.by('land')].map(p => [p.id, p]));
  const packById = id => META[id] || (id === 'custom' ? customPack() : null);
  const landOf = c => c ? META['culture-' + c] || null : null;
  // Ett land som är på ligger på telefonen och är med i spelet. Nya länder som följer med från början är på tills man stänger av dem.
  const landOn = p => settings.lands[p.culture] !== undefined ? settings.lands[p.culture] : !!p.std;
  // Kategorierna väljs för sig i de vanliga lägena och i Culture Clash (clash = true)
  const LAND_CATS = self.NC_REGISTER.landCats;
  const catsIn = clash => clash ? LAND_CATS : Lib.by('bas').map(p => p.cat);
  const catOn = (c, clash) => settings[clash ? 'landCats' : 'cats'][c] !== false;
  const enabled = () => Object.assign({}, settings.packs, Object.fromEntries(cultures().map(p => [p.id, landOn(p)])));

  // Rapporterade frågor: { id, r: skäl, c: kommentar, t: tid, q: fråga, a: svar, p: paket }. De vilar tills de är rättade.
  const reports = () => store.get('reports', []);
  let MAP = {}, ALIAS = {};
  function rebuild() {
    const packs = Lib.packs();
    ALIAS = Engine.aliases(packs);
    MAP = Engine.pool(packs.concat([customPack()]), enabled(), { cats: settings.cats, landCats: settings.landCats, block: reports().map(r => r.id) });
  }
  // Ett pågående spel bär med sig sina egna frågor, så att det går att fortsätta vad som än ändras under tiden
  const bank = g => g.bank || MAP;

  // Vilka paketfiler behövs för ett läge?
  const filesFor = (mode, homes = []) => mode === 'clash' ? cultures().filter(p => landOn(p) || homes.includes(p.culture))
    : Lib.by('bas').filter(p => settings.packs.base && catOn(p.cat)).concat(extras.filter(p => settings.packs[p.id]));
  // Hämta i bakgrunden det som är påslaget, så att spelet startar direkt och fungerar utan nät
  function warm() {
    Lib.need(filesFor('evening')).then(() => Lib.need(cultures().filter(landOn))).then(Lib.scan).then(() => { if (S.screen === 'lands' && !S.modal) render(); });
  }

  // Sedda frågor, den som sågs för längst sedan först. En fråga räknas som sedd först när den har visats.
  const seenIds = () => Engine.migrateIds(store.get('seen', []), ALIAS);
  const markSeen = id => store.set('seen', store.get('seen', []).filter(x => x !== id).concat(id).slice(-40000));

  // Culture Clash har eget, neutralt utseende: paketteman (t.ex. Oceanic) hör bara hemma i de vanliga lägena
  const neutral = () => (S.game && S.game.mode === 'clash' && S.screen === 'game') || (S.screen === 'setup' && S.setup.mode === 'clash');
  // Lugn stil: alla spel delar samma utseende. Land och paket ger bara en mjuk ton (--tone) i en gradient överst.
  function applyTheme() {
    const p = neutral() ? (clashPack() || null) : themePack();
    const r = document.documentElement.style;
    const t = p && p.tone;
    if (t) r.setProperty('--tone', t); else r.removeProperty('--tone');
    document.body.className = p && p.culture ? 'cc' : p ? 'tinted' : '';
    document.documentElement.lang = settings.lang;
  }
  // Culture Clash: varje fråga får sin kulturs färger (flaggan som tema)
  const clashPack = () => { const g = S.game; if (!g || g.mode !== 'clash' || S.screen !== 'game' || !g.rounds[g.r]) return null; const q = Engine.currentQ(g, bank(g)); const pk = q && packById(q.pack); return pk && pk.culture ? pk : null; };
  const themePack = () => neutral() ? null : extras.find(p => p.id === settings.theme && p.tone && settings.packs[p.id]);

  function titles() {
    const base = Object.assign({}, TITLES[settings.lang]);
    if (S.game && S.game.mode === 'clash') {
      const cl = CLASH_TITLES[settings.lang];
      base.winner = cl.winner; base.last = cl.last; base.middle = cl.middle;
      base.cult = {};
      for (const pk of cultures()) if (pk.expert) base.cult[pk.culture] = Engine.text(pk.expert, settings.lang);
      return base;
    }
    const p = themePack();
    const extra = p && p.titles && p.titles[settings.lang];
    return Object.assign({}, base, extra ? { winner: extra.winner || base.winner, last: extra.last || base.last } : {});
  }

  // Medaljonger i img/: cat-<kategori eller paket>, typ-<rundtyp> och tit-<utmärkelse>. Nya ritas med tools/medaljonger.
  const medal = (n, cls = 'ic') => `<img class="${cls}" src="img/${n}.webp" alt="" onerror="this.remove()">`;
  const MEDALS = new Set(['geo', 'hist', 'sci', 'nat', 'food', 'film', 'music', 'sport', 'tech', 'lang', 'misc', 'art', 'body', 'faith', 'trad', 'people', 'life', 'oceanic']);
  const catIcon = (c, cls) => MEDALS.has(c) ? medal('cat-' + c, cls) : '';
  // Flaggan ligger i landets paketfil och följer med i registret, så att nya länder inte kräver någon ändring här
  const flag = c => { const p = landOf(c); return p && p.flag ? `<svg class="flag" viewBox="0 0 24 16" aria-hidden="true"><g>${p.flag}</g></svg>` : ''; };
  const modeName = m => m === 'quick' ? L().quick : m === 'clash' ? L().clash : L().evening;
  // ---------- Små byggbitar ----------
  const langSw = () => `<div class="lang" role="group" aria-label="${L().lang}">${['sv', 'en'].map(l => `<button data-act="lang" data-arg="${l}" class="${settings.lang === l ? 'on' : ''}" aria-pressed="${settings.lang === l}">${l === 'sv' ? 'Svenska' : 'English'}</button>`).join('')}</div>`;
  const SPK = on => `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/>${on ? '<path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>' : '<path d="M16 9.5l5 5M21 9.5l-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'}</svg>`;
  const ICO = {
    x: '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    back: '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M12.5 4 6.5 10l6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    more: '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="10" cy="4.5" r="1.6" fill="currentColor"/><circle cx="10" cy="10" r="1.6" fill="currentColor"/><circle cx="10" cy="15.5" r="1.6" fill="currentColor"/></svg>',
    chev: '<svg class="chev" viewBox="0 0 12 20" width="10" height="16" aria-hidden="true"><path d="M2 2l8 8-8 8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    play: '<svg class="chev" viewBox="0 0 20 20" width="19" height="19" aria-hidden="true"><path d="M5 3.500v13a.8.8 0 0 0 1.200.7l10.500-6.500a.8.8 0 0 0 0-1.400L6.200 2.800A.8.8 0 0 0 5 3.500Z" fill="currentColor"/></svg>',
    redo: '<svg class="chev" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M15.5 6.5A7 7 0 1 0 17 11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M16 2.5v4.5h-4.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  const muteBtn = () => `<button class="ring mute" data-act="sound" aria-label="${settings.sound ? L().soundOff : L().soundOn}" aria-pressed="${!settings.sound}">${SPK(settings.sound)}</button>`;
  const backBtn = (to = 'home') => `<button class="ring" data-act="go" data-arg="${to}" aria-label="${L().back}">${ICO.back}</button>`;
  const popBtn = () => `<button class="ring" data-act="pop" aria-label="${L().back}">${ICO.back}</button>`;
  const menuBtn = () => `<button class="ring" data-act="menu" aria-label="${L().menu}">${ICO.more}</button>`;
  const diff = d => `<span class="diff" aria-label="${d} ${L().points}">${[1, 2, 3].map(k => `<b class="${k <= d ? 'on' : ''}"></b>`).join('')}<span>${d} ${d === 1 ? L().pt : L().pts}</span></span>`;
  // Utmärkelser på resultatskärmen, titlar i statistiken och det som hände i kväll har var sin medaljong
  const AWARD = { classic: 'typ-classic', order: 'typ-order', number: 'typ-number', clues: 'typ-clues', streak: 'tit-svit', hard: 'tit-svar', oops: 'tit-hala' };
  const TITLE = { champ: 'cat-trophy', streak: 'tit-svit', sharp: 'tit-traff', run: 'tit-tag', hard: 'tit-svar', margin: 'tit-valt', regular: 'tit-stam', second: 'tit-tvaa', oops: 'tit-hala' };
  const NEWS = { first: 'tit-kvall', nights: 'tit-kvall', night: 'cat-trophy', lead: 'cat-trophy', streak: 'tit-svit', ownStreak: 'tit-svit', margin: 'tit-valt', run: 'tit-tag', ownRun: 'tit-tag', ranked: 'tit-lager', wins: 'tit-lager', ownNight: 'tit-lager' };
  // Landets flagga (inbyggd SVG, lika på alla telefoner och fungerar offline). cls styr storleken: med, medal, badge.
  const cultIcon = (c, cls) => `<span class="cf ${cls}">${flag(c)}</span>`;
  // ---------- Landets plakett (docs/landsguide.md) ----------
  // Allt som skiljer länderna åt står i landets paketfil under "plak". Bilderna blir CSS-variabler i en enda stilmall,
  // så att de ligger kvar i minnet medan skärmarna ritas om.
  const artCss = document.head.appendChild(document.createElement('style')), artOn = new Set();
  function artReady(p) {
    const u = Lib.art(p); if (!u) return false;
    if (!artOn.has(p.culture)) {
      artOn.add(p.culture);
      const k = p.plak, [ram, falt, ben, kropp] = u.map(x => `url("${x}")`);
      artCss.append(`.pl-${p.culture}{--ram:${ram};--falt:${falt};--ben:${ben};--kropp:${kropp};--led:${k.led};--skylt:${k.skylt};--luft:${k.luft}px;--ptext:${k.text};--vila:${k.vila ?? 1}}\n`);
    }
    return true;
  }
  // Läs in plaketterna för länderna som spelet frågar om. Spelet väntar högst en kort stund, sedan får resten komma när de kommer.
  const showArt = g => g.mode !== 'clash' ? null : Promise.race([new Promise(ok => setTimeout(ok, 1500)),
    Promise.all([...new Set(Object.values(bank(g)).map(q => q.cult))].map(landOf).filter(Boolean).map(p => Lib.show(p).catch(() => {})))]);
  // Utseendet bestäms när frågan kommer fram och byts inte mitt i, även om bilderna hinner bli klara under tiden
  let look = { id: '', on: false };
  const plaque = (g, q) => {
    const p = q && g.mode === 'clash' && landOf(q.cult), id = q ? [q.id, g.r, g.i].join() : '';
    if (look.id !== id) look = { id, on: !!p && artReady(p) };
    return look.on ? p : null;
  };
  const figure = p => `<div class="figur" role="img" aria-label="${tx(p.plak.figur)}"><i></i><i class="kropp"></i></div>`;
  const plak = (p, cls, body = '') => `<div class="plak pl-${p.culture} ${cls}"><div class="rad"><b class="namn">${tx(p.name)}</b></div>${body}${figure(p)}<i class="glans"></i></div>`;
  // Ett steg i rörelsen: tidpunkt, vinkel, sidled %, höjdled %, storlek, synlighet. Bara de två första måste anges.
  const step = ([offset, deg, x = 0, y = 0, size = 1, seen]) => Object.assign(
    { offset, transform: `translate(${x}%,${y}%) rotate(${deg}deg) scale(${size})`, easing: 'ease-in-out' }, seen == null ? {} : { opacity: seen });
  // Vid fel stannar figuren i sin ledsna pose (nu: hoppa direkt dit, när skärmen bara ritas om)
  function moveFigure(right, nu) {
    const el = document.querySelector('.plak'), g = S.game, p = el && landOf(Engine.currentQ(g, bank(g)).cult);
    if (!p || still() || !el.animate) return;
    const [ms, ...steps] = p.plak[right ? 'ratt' : 'fel'];
    if (!right) { steps.pop(); steps.push([1, ...steps[steps.length - 1].slice(1)]); }
    const a = el.querySelector('.kropp').animate(steps.map(step), { duration: ms, delay: 250, fill: right ? 'none' : 'forwards' });
    if (nu) return a.finish();
    if (right) el.querySelector('.glans').animate([{ backgroundPosition: '160% 0' }, { backgroundPosition: '-60% 0' }], { duration: 1100, delay: 350, easing: 'ease-in-out' });
  }
  // Tavlan fyller skärmen: så stor text som ryms utan att skrolla, utan att ett enda ord klipps. Blir det trångt
  // krymper den ett steg i taget (stilarna finns i style.css). Plaketterna har ett steg till: figuren försvinner före de två sista.
  const FIT = { slate: ['stor', 'mellan', '', 'lagom', 'liten', 'trang', 'minst'], plak: ['stor', '', 'lagom', 'liten', 'utan', 'trang', 'minst'] };
  const TIGHT = ['tat', 'tatare'];   // svarssidan drar ihop sig på små skärmar
  const LINES = { stor: 3, mellan: 4 };   // så många rader får den stora texten bli på tavlan, sedan läser man lättare i mindre stil
  let fit = { id: '', k: 0 };
  const tall = () => document.documentElement.scrollHeight > innerHeight + 1;
  const spill = el => { const t = el.querySelector('.txt') || el.lastElementChild; return t.getBoundingClientRect().bottom > el.getBoundingClientRect().bottom - parseFloat(getComputedStyle(el).borderBottomWidth) + 1; };
  const lines = q => { const c = getComputedStyle(q); return Math.round((q.clientHeight - 2 * parseFloat(c.paddingTop)) / parseFloat(c.lineHeight)); };
  // Stor text som är för bred eller gör sidan för hög krymper två pixlar i taget tills den får plats
  const wide = el => el.scrollWidth > el.clientWidth;
  const shrink = (el, big, min) => { for (let px = parseFloat(getComputedStyle(el).fontSize); px > min && big(el);) el.style.fontSize = (px -= 2) + 'px'; };
  // Namnet på den som är på tur: så stort som det ryms utan att ett ord delas mitt itu. På små skärmar går texten före figuren,
  // och först när det inte räcker blir namnet ännu mindre.
  function fitName() {
    const el = document.querySelector('.pass .who'); if (!el) return;
    el.style.cssText = '';
    shrink(el, wide, 28); if (wide(el)) el.style.overflowWrap = 'anywhere';
    app.classList.toggle('trangt', tall()); shrink(el, tall, 28);
  }
  // Svaren: hela ord. När ett långt ord inte får plats blir alla svaren lite mindre, och allra sist avstavas det.
  function fitWords() {
    const el = document.querySelector('.opts'); if (!el) return;
    el.classList.remove('smal', 'delas');
    for (const c of ['smal', 'delas']) if ([el, ...el.children].some(wide)) el.classList.add(c);
  }
  function fitBoard() {
    app.classList.remove('long', 'trangt', ...TIGHT);
    fitName(); fitWords();
    if (document.querySelector('.brow')) app.classList.toggle('trangt', tall());   // ställningen på små skärmar: texten går före mynten
    const dom = document.querySelector('.verdict h2');
    if (dom) { dom.style.fontSize = ''; TIGHT.some(c => { if (tall()) app.classList.add(c); else return true; }); shrink(dom, wide, 30); }   // "Wrong!" får inte gå in över landets plakett
    const el = document.querySelector('.fr');
    if (el) {
      const g = S.game, slate = el.classList.contains('slate'), steps = FIT[slate ? 'slate' : 'plak'], q = el.querySelector('.q');
      const id = [g.view && g.view.id, innerWidth, innerHeight, settings.lang].join();
      if (fit.id !== id) fit = { id, k: 0 };
      const set = () => { el.classList.remove(...steps.filter(Boolean)); if (steps[fit.k]) el.classList.add(steps[fit.k]); };
      const big = () => tall() || spill(el) || q.scrollWidth > q.clientWidth + 1 || (slate && lines(q) > (LINES[steps[fit.k]] || 99));
      set(); while (fit.k < steps.length - 1 && big()) { fit.k++; set(); }
    }
    // Är sidan längre än skärmen följer huvudknappen med längst ned
    app.classList.toggle('long', tall());
  }
  addEventListener('resize', fitBoard);
  // I katalogen finns en knapp upp till filtren när man har skrollat en bit
  addEventListener('scroll', () => app.classList.toggle('down', S.screen === 'katalog' && scrollY > 500), { passive: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { fit.id = ''; fitBoard(); });

  const cultName = c => { const p = landOf(c); return p ? tx(p.name) : ''; };

  // Namn och titlar ovanför pallsteg, och vinnarens namn: stora, men krymper om ett enda långt ord inte får plats
  function fitPlates() {
    const run = () => [['.pnm', 21, 14], ['.ptt', 15, 12], ['.final-head h2', Math.min(60, Math.max(46, innerWidth * .15)), 26]].forEach(([sel, max, min]) => document.querySelectorAll(sel).forEach(el => {
      let fs = max * (el.textContent.length > 34 ? .56 : el.textContent.length > 14 && sel.endsWith('h2') ? .78 : 1); el.style.fontSize = fs + 'px';
      while (el.scrollWidth > el.clientWidth + 1 && fs > min) { fs -= .5; el.style.fontSize = fs + 'px'; }
      if (el.scrollWidth > el.clientWidth + 1) el.style.overflowWrap = 'anywhere';
    }));
    run(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(run);
  }

  // Rad som öppnar något: namnet till vänster, läget just nu till höger
  const lineRow = (act, arg, name, val, off) => `<button type="button" class="mrow" data-act="${act}" data-arg="${arg}" ${off ? 'disabled' : ''}><span class="tx"><b>${name}</b></span><span class="val">${val}</span>${ICO.chev}</button>`;
  const catCount = clash => L().nOf(catsIn(clash).filter(c => catOn(c, clash)).length, catsIn(clash).length);
  // Huvudknappen längst ned. På sidor som är längre än skärmen ligger den kvar i underkant medan man skrollar.
  const dock = html => `<div class="dock">${html}</div>`;

  // Kritsymbolen i hörnet. Bilden ligger bakom en mask som följer strecken, så att den ritas upp när sidan öppnas (se draw).
  const KRITA_MS = 900;
  function krita(n) {
    const l = window.NC_KRITA[n], sum = l.reduce((a, s) => a + s[1], 0); let at = 220;
    const paths = l.map(([d, len, w]) => { const ms = Math.max(70, Math.round(len / sum * KRITA_MS)), p = `<path d="${d}" pathLength="1" stroke-width="${w}" style="--ms:${ms}ms;--at:${at}ms"/>`; at += ms + 40; return p; }).join('');
    return `<svg class="krita" viewBox="0 0 100 100" aria-hidden="true"><mask id="kritmask" maskUnits="userSpaceOnUse" x="-5" y="-5" width="110" height="110">${paths}</mask><image href="img/krita-${n}.webp" width="100" height="100" mask="url(#kritmask)"/></svg>`;
  }

  // ---------- Skärmar ----------
  const screens = {};

  screens.home = () => {
    const saved = store.get('game', null);
    return `<div class="top"><span class="sp"></span>${muteBtn()}${langSw()}</div>
    <div class="logo"><h1><img src="img/logo-nightcap.webp" alt="Nightcap" width="1000" height="387"></h1><i class="ljus" aria-hidden="true"><i></i></i><p class="tag">${L().tagline}</p></div>
    <nav class="menu">
      <button class="btn" data-act="setup" data-arg="evening"><span class="stack">${L().evening}<small>${L().eveningSub}</small></span></button>
      <div class="rows">
        ${S.newVer ? `<button class="mrow go" data-act="reload"><span class="tx"><b>${L().updateAvail}</b><small>${L().updateTap}</small></span>${ICO.redo}</button>` : ''}
        ${saved ? `<button class="mrow go" data-act="resume"><span class="tx"><b>${L().resume}</b><small>${esc(saved.players.map(p => p.name + ' ' + p.score).join(', '))}</small></span>${ICO.play}</button>` : ''}
        <button class="mrow" data-act="setup" data-arg="quick"><span class="tx"><b>${L().quick}</b><small>${L().quickSub}</small></span>${ICO.chev}</button>
        ${cultures().length ? `<button class="mrow" data-act="setup" data-arg="clash"><span class="tx"><b>${L().clash}</b><small>${L().clashSub}</small></span>${ICO.chev}</button>` : ''}
        <button class="mrow" data-act="stats"><span class="tx"><b>${L().stats}</b><small>${esc(statsTeaser())}</small></span>${ICO.chev}</button>
      </div>
      <div class="links"><button data-act="go" data-arg="custom">${L().custom}</button><button data-act="katalog">${L().katalog}</button><button data-act="go" data-arg="settings">${L().settings}</button></div>
      <p class="ver">${verRow()}</p>
    </nav>`;
  };
  // Raden längst ned på startsidan: versionen, eller hur långt hämtningen av en ny har kommit. Alltid en rad, så att knapparna ovanför står still.
  function verRow() {
    const u = S.upd, tp = themePack();
    // Samma nummer betyder att bara frågor är nya
    if (u) return `<span class="hamt${u.wait || u.full ? ' vila' : ''}" style="--p:${u.p / 100}">${L()[u.full ? 'updFull' : u.wait ? 'updWait' : 'updGet'](u.v === window.NC_VERSION ? '' : u.v, pct(u.p / 100))}</span>`;
    return L().verLine(window.NC_VERSION || '?', fmt(Lib.reg.reduce((a, p) => a + p.n, 0))) + (tp ? ` ${L().withPack(tx(tp.name))}` : '');
  }

  screens.setup = () => {
    const s = S.setup;
    const clash = s.mode === 'clash';
    if (!s.cults) s.cults = []; if (!s.tcults) s.tcults = [];
    s.cults = s.cults.map(c => landOf(c) ? c : ''); s.tcults = s.tcults.map(c => landOf(c) ? c : '');
    s.extra = (s.extra || []).filter(landOf);
    const cultSel = (i, team) => {
      if (!clash) return '';
      const c = (team ? s.tcults : s.cults)[i] || '';
      return `<button type="button" class="cultbtn${c ? ' set' : ''}" data-act="cultOpen" data-arg="${team ? 't' : 'p'}${i}" aria-haspopup="listbox" aria-label="${L().homeCult}${c ? ': ' + cultName(c) : ''}">${c ? cultIcon(c, 'med') : L().noCult}</button>`;
    };
    const list = s.team
      ? s.teams.map((n, i) => `<div class="prow"><span class="dot" style="--pc:${Engine.COLORS[i]}"></span><input type="text" id="team${i}" data-inp="team" data-i="${i}" value="${esc(n)}" placeholder="${i ? L().teamB : L().teamA}" maxlength="18" autocomplete="off">${cultSel(i, 1)}</div>${blockLine('t' + i)}`).join('')
      : s.names.map((n, i) => `<div class="prow"><span class="dot" style="--pc:${Engine.COLORS[i]}"></span><input type="text" id="pl${i}" data-inp="name" data-i="${i}" value="${esc(n)}" placeholder="${L().namePh} ${i + 1}" maxlength="18" autocomplete="off">${cultSel(i)}${s.names.length > 1 ? `<button class="ring sm" data-act="rmPlayer" data-arg="${i}" aria-label="${L().del}">${ICO.x}</button>` : ''}</div>${blockLine('p' + i)}`).join('');
    return `<div class="top">${backBtn()}<div class="ttl"><h2>${L().who}</h2><p>${modeName(s.mode)}</p></div>${krita(clash ? 'glob' : s.mode === 'quick' ? 'klocka' : 'mane')}</div>
    <div class="seg" role="group"><button data-act="team" data-arg="0" class="${s.team ? '' : 'on'}" aria-pressed="${!s.team}">${L().players}</button><button data-act="team" data-arg="1" class="${s.team ? 'on' : ''}" aria-pressed="${!!s.team}">${L().teams}</button></div>
    <div class="plist">${list}
      ${!s.team && s.names.length < 6 ? `<button class="addrow" data-act="addPlayer">+ ${L().addPlayer}</button>` : ''}
      ${s.team ? '' : `<div id="saved">${savedChips()}</div>`}
      <p class="hint">${clash ? L().clashHint : s.team || s.names.filter(n => n.trim()).length > 1 ? '' : L().soloHint}</p>
    </div>
    <div class="rows sm">
      ${clash ? lineRow('extraOpen', '', L().extraLands, extraVal()) : ''}
      ${clash ? lineRow('lands', '', L().landsPhone, L().nOf(cultures().filter(landOn).length, cultures().length)) : ''}
      ${clash || settings.packs.base ? lineRow('catsOpen', clash ? 'clash' : 'base', L().catsPick, catCount(clash)) : ''}
    </div>
    <p class="err" role="alert">${esc(S.err)}</p>
    ${dock(`<button class="btn" data-act="start" ${S.busy ? 'disabled' : ''}>${S.busy ? L().fetching : L().start}</button>`)}`;
  };

  // ----- Culture Clash: vem får frågor om vilka länder -----
  // En rad i uppställningen heter p0, p1 ... för spelare och t0, t1 för lag. blocks och tblocks är länder som just den raden inte får.
  const rowOf = key => { const s = S.setup, t = key[0] === 't', i = +key.slice(1); return { key, i, name: (t ? s.teams : s.names)[i].trim() || (t ? (i ? L().teamB : L().teamA) : `${L().namePh} ${i + 1}`), culture: ((t ? s.tcults : s.cults) || [])[i] || null, block: (((t ? s.tblocks : s.blocks) || [])[i] || []).filter(landOf) }; };
  const setupRows = () => S.setup.team ? S.setup.teams.map((_, i) => rowOf('t' + i)) : S.setup.names.map((_, i) => rowOf('p' + i));
  // Samma uträkning som i spelet: länderna som är på, plus hemländer och extra länder, som slås på när spelet startar
  function getsOf(rows) {
    const extra = S.setup.extra || [], inPlay = cultures().map(p => p.culture).filter(c => landOn(landOf(c)) || extra.includes(c) || rows.some(r => r.culture === c));
    return Engine.landsFor(rows, extra, inPlay);
  }
  const names = l => joinNames(l.map(cultName));
  const some = l => l.length > 3 ? `${l.slice(0, 2).map(cultName).join(', ')} ${L().andMore(l.length - 2)}` : names(l);
  // Raden under varje namn: det egna hemlandet och de länder man själv valt bort
  function blockLine(key) {
    if (S.setup.mode !== 'clash') return '';
    const r = rowOf(key), no = [...new Set([r.culture, ...r.block].filter(Boolean))];
    return `<button type="button" class="noq" data-act="blockOpen" data-arg="${key}">${no.length ? `${L().noQ(some(no))} <u>${L().blockMore}</u>` : `<u>${L().blockAny}</u>`}</button>`;
  }
  const extraVal = () => { const l = (S.setup.extra || []).filter(landOf); return !l.length ? L().extraNone : l.length < 3 ? names(l) : L().landsN(l.length); };
  // Ark med länder att slå av och på. Två spalter med flaggor, som när man väljer hemland.
  const landSheet = (title, note, opt, foot) => `<div class="modal sheet" data-act="modalClose" role="dialog" aria-modal="true" aria-label="${title}"><div class="card" data-stop="1"><h2>${title}</h2><p class="note">${note}</p>${findBox()}
    <div id="cultList">${landHits(byName(cultures())).map(opt).join('') || `<p class="note">${L().noLand}</p>`}</div>${foot}<button class="btn" data-act="modalClose">${L().done}</button></div></div>`;
  const landOpt = (p, act, cls, small, home) => `<button type="button" class="opt ${cls}" data-act="${act}" data-arg="${p.culture}" aria-pressed="${!!cls}" ${home ? 'disabled' : ''}><span class="medbox">${cultIcon(p.culture, 'med')}</span><span class="cn">${tx(p.name)}${small ? `<small>${small}</small>` : ''}</span></button>`;
  function blockSheet() {
    const r = rowOf(S.modal.slice(6)), rows = setupRows().filter(x => x.key === r.key || x.culture || x.name), g = getsOf(rows)[rows.findIndex(x => x.key === r.key)], n = esc(r.name);
    return landSheet(L().blockT(n), L().blockNote(n), p => { const home = p.culture === r.culture, no = home || r.block.includes(p.culture); return landOpt(p, 'block', no ? 'no-q' : '', home ? L().isHome : no ? L().blocked : '', home); },
      `<p class="note" id="landSum" role="status">${!g.lands.length ? L().allBlocked(n) : g.open ? L().getsRest(n) : L().gets(n, names(g.lands))}</p>`);
  }
  function extraSheet() {
    const homes = setupRows().map(r => r.culture);
    return landSheet(L().extraLands, L().extraNote, p => { const c = p.culture, home = homes.includes(c), on = !home && S.setup.extra.includes(c); return landOpt(p, 'extra', on ? 'on' : '', home ? L().extraHome : on ? L().extraOn : Lib.has(p) ? '' : L().fetchOnPick, home); }, '');
  }
  // Byt bara listan i arket, så att arket inte glider in igen och tangentbordet stannar kvar
  function resheet() {
    const t = document.createElement('div'); t.innerHTML = modalHtml();
    for (const id of ['cultList', 'landSum']) { const el = document.getElementById(id), nw = t.querySelector('#' + id); if (el && nw) { el.classList.add('calm'); el.innerHTML = nw.innerHTML; } }
  }
  // Ta bort rader utan att länderna hamnar på fel person
  function keepRows(f) {
    const s = S.setup, ok = s.names.map((n, i) => f(n, i));
    for (const k of ['names', 'cults', 'blocks']) if (s[k]) s[k] = s[k].filter((_, i) => ok[i] !== false);
  }

  // ----- Sparade spelare: { n: namn, t: spelade senast, cu: hemland, bl: blockerade länder, off: föreslå inte } -----
  const players = () => store.get('players', []);
  const suggest = () => players().filter(p => !p.off).sort((a, b) => b.t - a.t).map(p => p.n);
  function savePlayer(n, patch) {
    const l = players(), k = Stats.key(n), i = l.findIndex(p => Stats.key(p.n) === k);
    if (i >= 0) l[i] = Object.assign(l[i], { n: Stats.clean(n) }, patch); else l.push(Object.assign({ n: Stats.clean(n), t: 0 }, patch));
    store.set('players', l);
  }
  // Raden man skriver i just nu, om namnet inte är färdigt. Då visas bara namn som börjar likadant.
  const typing = () => { const n = S.setup.names[S.row]; const k = Stats.key(n); return k && !players().some(p => Stats.key(p.n) === k) ? k : ''; };
  function savedChips() {
    const used = S.setup.names.map(Stats.key), t = typing();
    const free = S.setup.names.length < 6 || t || used.some(k => !k);
    let l = free ? suggest().filter(n => !used.includes(Stats.key(n))) : [];
    if (t) { const m = l.filter(n => Stats.key(n).startsWith(t)); if (m.length) l = m; else if (used.every(Boolean) && used.length >= 6) l = []; }
    const ed = S.chipEdit;
    return l.length ? `<p class="chl"><span>${L().savedPl}</span><button type="button" class="lnk" data-act="chipEdit">${ed ? L().done : L().edit}</button></p><div class="chips">${l.slice(0, 12).map(n => ed ? `<button type="button" class="chip del" data-act="forgetAsk" data-arg="${esc(n)}" aria-label="${esc(L().forgetQ(n))}">${esc(n)}<i aria-hidden="true">&times;</i></button>` : `<button type="button" class="chip" data-act="usePlayer" data-arg="${esc(n)}">${esc(n)}</button>`).join('')}</div>` : '';
  }

  screens.settings = () => {
    const own = customPack(), bas = Lib.by('bas'), sum = l => l.reduce((a, p) => a + p.n, 0);
    const list = [Object.assign({ n: sum(bas) }, basePack), ...extras, Object.assign({ n: own.questions.filter(Engine.valid).length }, own)];
    const byType = Object.fromEntries(Engine.TYPES.map(t => [t, filesFor('evening').reduce((a, p) => a + (p.types[t] || 0), settings.packs.custom ? own.questions.filter(q => q.type === t).length : 0)]));
    const themed = extras.filter(p => p.tone && settings.packs[p.id]);
    const on = cultures().filter(landOn), reps = reports();
    return `<div class="top">${backBtn()}<div class="ttl"><h2>${L().settings}</h2></div>${krita('kugge')}</div>
    <div class="card"><p class="lbl">${L().lang}</p>${langSw()}<label class="toggle" style="margin-top:6px"><span class="txt">${L().soundVib}</span><input type="checkbox" data-act="sound" ${settings.sound ? 'checked' : ''}></label></div>
    <div class="card"><p class="lbl">${L().packs}</p>
      ${list.map(p => `<label class="toggle"><span class="txt">${tx(p.name)}${p.tone ? `<i class="tonedot" style="--t:${p.tone}"></i>` : ''}<small>${tx(p.desc)} ${fmt(p.n)} ${L().qcount}.</small></span><input type="checkbox" data-act="pack" data-arg="${p.id}" ${settings.packs[p.id] ? 'checked' : ''}></label>`).join('')}
    </div>
    <div class="card rowsonly">
      <button class="mrow" data-act="catsOpen" data-arg="base" ${settings.packs.base ? '' : 'disabled'}><span class="tx"><b>${L().catsBase}</b><small>${settings.packs.base ? catCount(false) : L().catsNoBase}</small></span>${ICO.chev}</button>
      <button class="mrow" data-act="catsOpen" data-arg="clash"><span class="tx"><b>${L().catsClash}</b><small>${catCount(true)}</small></span>${ICO.chev}</button>
      <button class="mrow" data-act="lands"><span class="tx"><b>${L().lands}</b><small>${L().landsOn(on.length, cultures().length)}</small></span>${ICO.chev}</button>
      <button class="mrow" data-act="reportsOpen"><span class="tx"><b>${L().reports}</b><small>${reps.length ? L().reportsN(reps.length) : L().reportsNone}</small></span>${ICO.chev}</button>
    </div>
    <div class="card"><p class="lbl">${L().qtypes}</p>
      ${Engine.TYPES.map(t => `<label class="toggle"><span class="txt">${L().types[t]}<small>${byType[t]} ${L().qcount}</small></span><input type="checkbox" data-act="qtype" data-arg="${t}" ${settings.types[t] ? 'checked' : ''}></label>`).join('')}
    </div>
    ${themed.length ? `<div class="card"><p class="lbl">${L().themeFrom}</p><div class="seg"><button data-act="theme" data-arg="base" class="${themePack() ? '' : 'on'}">Nightcap</button>${themed.map(p => `<button data-act="theme" data-arg="${p.id}" class="${settings.theme === p.id ? 'on' : ''}">${tx(p.name)}</button>`).join('')}</div></div>` : ''}
    <p class="err" role="alert">${esc(S.err)}</p>
    <button class="btn ghost" data-act="resetSeen">${L().resetSeen}</button>`;
  };

  // Kategorival: medaljongerna är knappar. S.catFor säger om det gäller de vanliga spelen eller Culture Clash.
  const catSheet = () => { const clash = S.catFor === 'clash'; return `<div class="modal sheet" data-act="modalClose" role="dialog" aria-modal="true" aria-label="${L().catsPick}"><div class="card" data-stop="1"><h2>${clash ? L().catsClash : L().catsPick}</h2><p class="note">${clash ? L().catsForClash : L().catsForBase}</p>
    <div class="medals">${catsIn(clash).map(c => `<button class="mdl" data-act="cat" data-arg="${clash ? 'clash' : 'base'}:${c}" aria-pressed="${catOn(c, clash)}">${catIcon(c)}<span>${L().cats[c]}</span></button>`).join('')}</div>
    <button class="btn" data-act="modalClose">${L().done}</button></div></div>`; };

  // ----- Länder: på = sparat på telefonen och med i Culture Clash -----
  const landInfo = p => S.getting && S.getting[p.culture] === 1 ? L().fetching
    : S.getting && S.getting[p.culture] === 2 ? L().fetchFail
    : `${p.n} ${L().qcount}, ${landOn(p) && Lib.has(p) ? L().onPhone : L().toFetch(Math.max(1, p.kb) + (p.plak ? p.plak.kb : 0))}`;
  const landRow = p => `<label class="toggle land"><span class="medbox">${cultIcon(p.culture, 'med')}</span><span class="txt">${tx(p.name)}<small>${landInfo(p)}</small></span><input type="checkbox" data-act="land" data-arg="${p.culture}" ${landOn(p) ? 'checked' : ''}></label>`;
  const MANY = 12;   // så många länder ryms utan sökruta
  const byName = l => l.slice().sort((a, b) => tx(a.name).localeCompare(tx(b.name), settings.lang));
  const landHits = l => { const k = S.find.trim().toLowerCase(); return k ? l.filter(p => [].concat(p.name).some(n => n.toLowerCase().includes(k))) : l; };
  const findBox = () => cultures().length > MANY ? `<input type="text" id="findBox" data-inp="find" value="${esc(S.find)}" placeholder="${L().findLand}" aria-label="${L().findLand}" autocomplete="off">` : '';
  const landList = () => landHits(byName(cultures())).map(landRow).join('') || `<p class="note">${L().noLand}</p>`;
  screens.lands = () => {
    const all = cultures(), on = all.filter(landOn), safe = on.filter(Lib.has);
    return `<div class="top">${popBtn()}<div class="ttl"><h2>${L().lands}</h2></div></div>
    <p class="intro-p">${L().landsIntro}</p>
    ${findBox()}
    <div class="clist" id="landList">${landList()}</div>
    <p class="note" role="status">${on.length && safe.length === on.length ? L().landsReady(on.length) : L().landsLeft(on.length - safe.length)}</p>
    <p class="err" role="alert">${esc(S.err)}</p>
    ${on.length < all.length || safe.length < on.length ? dock(`<button class="btn" data-act="landsAll">${L().landsAll}</button>`) : ''}`;
  };

  // ----- Frågekatalogen: alla frågor med svar. Filter och sökning räknas ut i katalog.js -----
  const KAT_PAGE = 40;                                 // så många frågor visas åt gången
  let KAT = null;                                      // { items, bad } när frågorna är inlästa
  const katHits = () => Katalog.filter(KAT.items, S.kat, settings.lang);
  const katCount = key => Katalog.counts(KAT.items, S.kat, key, settings.lang);
  const katCats = () => Katalog.counts(KAT.items, { src: S.kat.src }, 'cat', settings.lang);   // kategorierna som finns i det man valt
  const srcName = v => v === 'lands' ? L().katLands : tx(packById(v).name);
  const katVal = { src: v => v ? srcName(v) : L().katAll, cat: v => v ? L().cats[v] : L().katAll, type: v => v ? L().types[v] : L().katAll };
  const tolText = q => q.tol ? L().between(fmt(q.a >= 0 ? Math.max(0, q.a - q.tol) : q.a - q.tol, isYear(q)), fmt(q.a + q.tol, isYear(q))) : L().exact;
  function katItem({ q }) {
    const pk = packById(q.pack), from = [q.pack !== 'base' ? tx(pk.name) : '', q.c ? L().cats[q.c] : ''].filter(Boolean).join(', ');
    const pts = q.type === 'clues' ? `<span class="diff"><span>1–${Engine.CLUES} ${L().pts}</span></span>` : diff(q.d);
    const ans = q.type === 'order' ? `<ol class="ko">${q.items.map(i => `<li><span>${tx(i.x)}</span>${i.v ? `<em>${tx(i.v)}</em>` : ''}</li>`).join('')}</ol>`
      : `<p class="ka">${q.type === 'number' ? `${fmt(q.a, isYear(q))}${tx(q.unit) === '%' && settings.lang === 'en' ? '' : ' '}${tx(q.unit)}` : tx(q.a)}</p><p class="kw">${q.type === 'number' ? tolText(q) : L().katWrong(q.w.map(tx).join(', '))}</p>`;
    return `<article class="kq"><p class="kh">${q.cult ? cultIcon(q.cult, 'mini') : catIcon(MEDALS.has(q.pack) ? q.pack : q.c)}<span>${from}</span>${pts}</p><h3>${txq(q.q)}</h3>
      ${q.type === 'clues' ? `<ol class="kc">${q.clues.map((c, k) => `<li><b>${Engine.CLUES - k} ${L().pts}</b><span>${tx(c)}</span></li>`).join('')}</ol>` : ''}${ans}${q.fun ? `<p class="kf">${tx(q.fun)}</p>` : ''}</article>`;
  }
  const katMore = (n, all) => all > n ? `<button class="btn ghost" data-act="katMore">${L().katMore(Math.min(KAT_PAGE, all - n))}</button>` : '';
  function katList() {
    const l = katHits(), k = S.kat, on = k.src || k.cat || k.d || k.type || k.find.trim();
    return `<p class="chl"><span role="status">${l.length === 1 ? L().katOne : L().katN(fmt(l.length))}</span>${on ? `<button type="button" class="lnk" data-act="katClear">${L().katClear}</button>` : ''}</p>
      ${l.length ? `<div class="kqs">${l.slice(0, k.n).map(katItem).join('')}</div>${katMore(k.n, l.length)}` : `<p class="note">${L().katNone}</p>`}`;
  }
  screens.katalog = () => {
    const k = S.kat, head = `<div class="top">${popBtn()}<div class="ttl"><h2>${L().katalogT}</h2><p>${L().katSub}</p></div>${krita('bok')}</div>`;
    if (!KAT) return `${head}<p class="note" role="status">${L().fetching}</p>`;
    return `${head}
    <input type="text" id="katFind" data-inp="kat" value="${esc(k.find)}" placeholder="${L().katFind}" aria-label="${L().katFind}" autocomplete="off" enterkeyhint="search">
    <div class="rows sm kat">${['src', 'cat', 'type'].map(x => lineRow('katOpen', x, L().katRow[x], katVal[x](k[x]), x === 'cat' && Object.keys(katCats()).length < 2)).join('')}</div>
    <div class="seg" role="group" aria-label="${L().points}">${['', 1, 2, 3].map(v => `<button data-act="katSet" data-arg="d:${v}" class="${String(k.d) === String(v) ? 'on' : ''}" aria-pressed="${String(k.d) === String(v)}">${v ? `${v} ${v === 1 ? L().pt : L().pts}` : L().katAll}</button>`).join('')}</div>
    ${KAT.bad.length ? `<p class="err">${L().katBad(KAT.bad.map(p => p.name ? tx(p.name) : L().cats[p.cat]).join(', '))}</p>` : ''}
    <div id="katList">${katList()}</div>
    <div class="dock up"><button class="btn" data-act="katUp">${L().katUp}</button></div>`;
  };
  function katSheet() {
    const key = S.modal.slice(4), n = katCount(key), have = katCats(), cur = S.kat[key] || '', T = L().katRow[key];
    const opt = (v, name, pic) => `<button type="button" class="opt${cur === v ? ' on' : ''}${n[v] ? '' : ' none'}" data-act="katSet" data-arg="${key}:${v}" aria-pressed="${cur === v}"><span class="medbox">${pic}</span><span class="cn">${name}<small>${fmt(n[v] || 0)}</small></span></button>`;
    const body = key === 'src' ? [opt('', L().katAll, '<i class="nomed"></i>'), opt('base', srcName('base'), medal('cat-misc')), ...extras.map(p => opt(p.id, tx(p.name), catIcon(p.id) || '<i class="nomed"></i>')), ...(KAT.items.some(x => x.q.pack === 'custom') ? [opt('custom', srcName('custom'), '<i class="nomed"></i>')] : []), opt('lands', L().katLands, medal('cat-life')), ...byName(cultures()).map(p => opt(p.id, tx(p.name), cultIcon(p.culture, 'med')))]
      : key === 'cat' ? [opt('', L().katAll, '<i class="nomed"></i>'), ...Object.keys(L().cats).filter(c => have[c]).map(c => opt(c, L().cats[c], catIcon(c)))]
      : [opt('', L().katAll, '<i class="nomed"></i>'), ...Engine.TYPES.map(t => opt(t, L().types[t], medal('typ-' + t)))];
    return `<div class="modal sheet" data-act="modalClose" role="dialog" aria-modal="true" aria-label="${T}"><div class="card" data-stop="1"><h2>${T}</h2><div id="cultList" class="kat">${body.join('')}</div><button class="btn ghost" data-act="modalClose">${L().close}</button></div></div>`;
  }

  // ----- Rapporterade frågor -----
  screens.reports = () => {
    const l = reports();
    const row = (r, i) => { const fixed = ALIAS[r.id]; return `<div class="citem"><span class="tx">${esc(r.q)}<small>${L().why[r.r] || ''}${r.c ? `: ${esc(r.c)}` : ''}</small><small class="${fixed ? 'fixed' : ''}">${fixed ? L().repFixed : /:compare:/.test(r.id) ? L().repRemoved : L().repRests}</small></span><button class="ring sm" data-act="repDel" data-arg="${i}" aria-label="${L().repUndo}">${ICO.x}</button></div>`; };
    return `<div class="top">${popBtn()}<div class="ttl"><h2>${L().reports}</h2></div></div>
    <p class="intro-p">${l.length ? L().reportsIntro : L().reportsEmpty}</p>
    ${l.length ? `<div class="clist">${l.map(row).reverse().join('')}</div>
    ${S.exportText ? `<textarea id="exportBox" readonly>${esc(S.exportText)}</textarea>` : ''}
    ${dock(`<button class="btn" data-act="repCopy">${L().repCopy}</button>`)}` : ''}`;
  };
  const isReported = g => { const q = Engine.currentQ(g, bank(g)); return !!q && reports().some(r => r.id === q.id); };
  const repSheet = () => {
    const x = S.rep;
    return `<div class="modal sheet" data-act="modalClose" role="dialog" aria-modal="true" aria-label="${L().repTitle}"><div class="card" data-stop="1"><h2>${L().repTitle}</h2>
      <div class="chips pad" role="group">${Object.keys(L().why).map(k => `<button type="button" class="chip" data-act="repWhy" data-arg="${k}" aria-pressed="${x.r === k}">${L().why[k]}</button>`).join('')}</div>
      <input type="text" id="repBox" data-inp="rep" value="${esc(x.c)}" maxlength="200" placeholder="${L().repPh}" aria-label="${L().repPh}" autocomplete="off">
      <p class="note">${L().repNote}</p>
      <button class="btn" data-act="repSave" ${x.r ? '' : 'disabled'}>${L().repSave}</button>
      <button class="btn ghost" data-act="modalClose">${L().cancel}</button></div></div>`;
  };

  // ----- Spelet -----
  function hud(g) {
    const rd = Engine.round(g);
    const done = g.i + (g.phase === 'result' ? 1 : 0);
    return `<div class="hud"><button class="ring" data-act="quit" aria-label="${L().endGame}">${ICO.x}</button>
      <span class="hud-r">${L().round} ${g.r + 1} ${L().of} ${g.rounds.length}</span>${menuBtn()}</div>
      <div class="ticks" role="img" aria-label="${L().question} ${Math.min(g.i + 1, rd.qs.length)}/${rd.qs.length}">${rd.qs.map((_, k) => `<i class="${k < done ? 'done' : k === g.i && g.phase !== 'roundIntro' ? 'now' : ''}"></i>`).join('')}</div>`;
  }

  screens.game = () => {
    const g = S.game;
    if (!g) return screens.home();
    const f = phases[g.phase];
    return f(g);
  };

  const phases = {};

  const roundName = (g, r) => g.mode === 'clash' ? L().clashRounds[Math.min(r, 2)] : L().types[g.rounds[r].type];
  const roundMedal = (g, r, cls) => medal('typ-' + (g.mode === 'clash' ? 'p' + (Math.min(r, 2) + 1) : g.rounds[r].type), cls);
  // Från lätt till svårt: spelet säger vad frågorna är värda när rundan börjar och varje gång svårigheten byts, aldrig på själva frågan.
  // Varje runda tar en ny variant. I Culture Clash är hela rundan lika svår, så där trappar man upp från runda till runda.
  const vary = (l, g) => l[g.r % l.length];
  const climbStart = g => {
    const v = Engine.step(g), C = L().climb;
    return !v || v === 'clues' ? '' : g.mode === 'clash' && v > 1 ? `${C.up[v][0]}. ${C.worth[v]}` : vary(C.start[v], g);
  };
  const climbUp = g => { const v = g.i && Engine.step(g), C = L().climb; return v ? { v, head: vary(C.up[v], g), worth: C.worth[v] } : null; };
  // Culture Clash: vilka länder blir det frågor om? Spelar man ensam, eller har alla samma hemland, finns inga andra hemländer att fråga om.
  const clashLands = g => {
    const ex = g.extra || [], solo = g.players.length < 2, list = ex.length > 4 ? L().manyLands(ex.length) : names(ex);
    if (!solo && new Set(g.players.map(p => p.culture).filter(Boolean)).size > 1) return L().clashHelp + (ex.length ? ' ' + L().clashExtra(list) : '');
    return ex.length ? L().clashOnly(list, solo) : L().clashOpen(solo);
  };
  phases.roundIntro = g => {
    const cl = g.mode === 'clash', only = Engine.step(g) === 'clues';   // bara ledtrådar: reglerna för dem säger redan poängen
    const help = [cl ? (g.r ? '' : clashLands(g)) : only ? '' : L().typeHelp[Engine.round(g).type], only ? L().typeHelp.clues : ''].filter(Boolean).join(' ');
    const start = climbStart(g);
    return `${hud(g)}<div class="intro">${roundMedal(g, g.r, 'rmed')}<h2>${roundName(g, g.r)}</h2>${help ? `<p>${help}</p>` : ''}${start ? `<p class="lvl">${start}</p>` : ''}</div>
    <button class="btn" data-act="adv">${L().letsGo}</button>`;
  };

  // Telefonen med nattmössan går från den som nyss svarade till den som är på tur. På första frågan kommer den in från sidan.
  const token = (p, cls) => `<span class="token ${cls}" style="--pc:${p.color}">${esc([...p.name][0] || '?').toUpperCase()}</span>`;
  const handover = (g, small) => {
    const n = g.players.length, to = Engine.turn(g), last = g.i ? g.i - 1 + g.r : g.r ? g.rounds[g.r - 1].qs.length - 1 + g.r - 1 : -1;
    const from = last < 0 || last % n === to ? null : g.players[last % n];
    return `<div class="over${small ? ' small' : ''}" aria-hidden="true">${from ? token(from, 'fran') : ''}${token(g.players[to], 'till')}<i class="tel"><i class="fx-telefon"></i><i class="fx-mossa"></i></i></div>`;
  };
  phases.pass = g => {
    const p = g.players[Engine.turn(g)], up = climbUp(g);
    const coin = cls => medal('typ-' + (up.v === 'clues' ? 'clues' : 'p' + up.v), cls);
    // Den som spelar ensam behåller telefonen. Då är sidan bara en paus där svårigheten byts.
    if (g.players.length === 1) return `${hud(g)}<div class="intro lvl">${up ? `${coin('rmed')}<h2>${up.head}</h2><p>${up.worth}</p>` : ''}</div><button class="btn" data-act="adv">${L().ready}</button>`;
    const cq = g.mode === 'clash' ? Engine.currentQ(g, bank(g)) : null;
    const pk = cq && landOf(cq.cult);
    const art = pk && plaque(g, cq);
    const top = pk ? `${art ? plak(art, 'visa') : cultIcon(pk.culture, 'medal')}<p class="about">${L().passAbout(tx(pk.adj))}</p>${up ? `<p class="lvl">${up.head}. ${up.worth}</p>` : ''}`
      : up ? `<div class="lvl">${coin('coin')}<h2>${up.head}</h2><p>${up.worth}</p></div>` : '';
    return `${hud(g)}<div class="pass">${top}${handover(g, !!top)}<p class="to">${L().passTo}</p><div class="who">${esc(p.name)}</div></div>
    <button class="btn" data-act="adv">${L().ready}</button>`;
  };

  // Ledtrådarna skrivs upp på tavlan en i taget. Siffran är vad ett rätt svar ger just där. Nästa ledtråd är en knapp på sin
  // egen rad. Alla texter finns med från början (osynliga), så att inget flyttar på sig när en ny ledtråd kommer fram.
  const clueList = (q, shown) => `<ol class="clues">${q.clues.map((c, k) => {
    const p = Engine.CLUES - k, pts = `<b>${p}<i>${p === 1 ? L().pt : L().pts}</i></b>`, t = `<span class="led">${tx(c)}</span>`;
    return k < shown ? `<li class="${k === shown - 1 ? 'now' : ''}">${pts}${t}</li>`
      : k === shown ? `<li class="next"><button type="button" data-act="clue">${pts}${t}<em>${L().nextClue}</em></button></li>`
      : `<li class="wait" aria-hidden="true">${pts}${t}</li>`;
  }).join('')}</ol>`;

  function qHead(g, q) {
    const p = g.players[Engine.turn(g)];
    const pk = packById(q.pack);
    // Kategorin, eller paketet om frågan hör till ett resepaket
    const own = pk && pk.id !== 'base' && !pk.culture, label = own ? tx(pk.name) : L().cats[q.c];
    const cat = label ? `<p class="cat">${catIcon(own ? pk.id : q.c)}${label}</p>` : '';
    // Culture Clash: plattan överst handlar alltid om den som svarar och ser likadan ut hela spelet. Tavlan handlar om landet i frågan.
    const land = pk && pk.culture ? pk : null, art = land && plaque(g, q);
    const head = land
      ? `<div class="cband">${landOf(p.culture) ? cultIcon(p.culture, 'med') : `<span class="dot" style="--pc:${p.color}"></span>`}<span class="tx"><b>${L().answering(esc(p.name))}</b>${landOf(p.culture) ? `<small>${L().playsFor(cultName(p.culture))}</small>` : ''}</span>${diff(Engine.worth(q, g.view))}</div>`
      : `<div class="qwho"><span class="dot" style="--pc:${p.color}"></span><span class="n">${esc(p.name)}</span><span class="sp"></span>${diff(Engine.worth(q, g.view))}</div>`;
    const clues = q.type === 'clues' ? clueList(q, g.view.shown) : '', cls = 'fr' + (clues ? ' has-clues' : '');
    if (art) return head + plak(art, cls, `<div class="txt"><p class="q">${txq(q.q)}</p>${clues}</div>${cat}`);
    // Land utan plakett: samma komposition på skiffer, med namnskylt i ramen och flaggan där figuren annars står
    if (land) return `${head}<div class="slate land ${cls}"><b class="namn">${tx(land.name)}</b><p class="q">${txq(q.q)}</p>${clues}<div class="foot">${cat}${cultIcon(land.culture, 'med')}</div></div>`;
    return `${head}<div class="slate ${cls}">${cat}<p class="q">${txq(q.q)}</p>${clues}</div>`;
  }

  phases.question = g => {
    const q = Engine.currentQ(g, bank(g));
    if (!q) { Engine.answer(g, bank(g), false); return phases.result(g); }
    if (!g.view || g.view.id !== q.id) { Engine.prepare(g, bank(g)); markSeen(q.id); }
    const v = g.view;
    let body = '';
    if (q.type === 'classic' || q.type === 'clues') {
      body = `<div class="opts${q.type === 'clues' ? ' two' : ''}">${v.opts.map((o, k) => `<button class="opt" data-act="pick" data-arg="${k}"><span class="k">${'ABCD'[k]}</span><span class="t">${tx(o.x)}</span></button>`).join('')}</div>`;
    } else if (q.type === 'order') {
      const all = v.picked.length === v.order.length;
      body = `<p class="hint-o">${L().tapOrder}</p><div class="opts">${v.order.map(ix => {
        const pos = v.picked.indexOf(ix);
        return `<button class="opt ${pos >= 0 ? 'picked' : ''}" data-act="ord" data-arg="${ix}"><span class="k">${pos >= 0 ? pos + 1 : ''}</span><span class="t">${tx(q.items[ix].x)}</span></button>`;
      }).join('')}</div>
      <div class="row"><button class="btn ghost" data-act="ordUndo" ${v.picked.length ? '' : 'disabled'}>${L().undo}</button><button class="btn" data-act="ordCheck" ${all ? '' : 'disabled'}>${L().check}</button></div>`;
    } else if (q.type === 'number') {
      const unit = tx(q.unit);
      if (!v.revealed) {
        body = `<div class="answer"><p class="lab say">${L().sayAloud}</p><div class="big ask" aria-hidden="true">?</div>${unit ? `<div class="unit">${unit}</div>` : ''}</div>
        <button class="btn" data-act="numReveal">${L().reveal}</button>`;
      } else {
        body = `<div class="answer"><p class="lab">${L().answerIs}</p><div class="big" data-count="${q.a}" ${isYear(q) ? 'data-yr="1"' : ''}>${fmt(q.a, isYear(q))}</div>${unit ? `<div class="unit">${unit}</div>` : ''}</div>
        <p class="tol">${tolText(q)}</p>
        <div class="row"><button class="btn ghost bad" data-act="judge" data-arg="0">${L().judgeWrong}</button><button class="btn ghost good" data-act="judge" data-arg="1">${L().judgeRight}</button></div>`;
      }
    }
    return `${hud(g)}${qHead(g, q)}${body}`;
  };

  // Mässingstecknen runt medaljongen eller plaketten. De ligger alltid bakom all text (z-index i style.css).
  const COIN = { at: 420, gap: 150 };
  const RAYS = [-78, -42, -6, 30, 66, 102, 138, 174, 210, 246];
  const ray = (a, k) => `<i class="fx-streck" style="--a:${a}deg;--sx:${Math.sin(a * Math.PI / 180).toFixed(2)};--sy:${(-Math.cos(a * Math.PI / 180)).toFixed(2)};--k:${k % 3}"></i>`;
  const marks = ok => ok ? `<i class="fx-ring"></i>${RAYS.map(ray).join('')}<i class="fx-stjarna s1"></i><i class="fx-glimt s2"></i><i class="fx-stjarna s3"></i>` : '<i class="fx-spik"></i>';
  // En hög med liggande mynt, ett per poäng. d = när det första landar, gap = tiden mellan mynten (ms)
  const coins = (n, d, gap) => `<span class="coins" style="--n:${n}" aria-hidden="true">${Array.from({ length: n }, (_, k) => `<i class="fx-mynt" style="--k:${k};--x:${[0, 1.4, -1, .6, -1.6, 1][k % 6]}px;animation-delay:${Math.round(d + k * gap)}ms"></i>`).join('')}</span>`;
  phases.result = g => {
    const q = Engine.currentQ(g, bank(g)) || {};
    const v = g.view || {};
    const last = g.last;
    const p = g.players[last.player];
    const qp = packById(q.pack);
    const extra = qp && qp.quips && qp.quips[last.correct ? 'right' : 'wrong'];
    const lines = (last.correct ? RIGHT_LINES[settings.lang] : WRONG_LINES[settings.lang]).concat(extra ? extra[settings.lang] || [] : []);
    const quip = lines[last.quip % lines.length];
    const mark = k => k ? '&#10003;' : '&#10005;', two = q.type === 'clues';   // två och två: tecknet står i myntet, så att svaret får hela bredden
    let review = '';
    if ((q.type === 'classic' || q.type === 'clues') && v.opts) {
      review = `<div class="opts locked${two ? ' two' : ''}">${v.opts.map((o, k) => {
        const m = o.ok || k === v.chosen ? mark(o.ok) : '';
        return `<div class="opt ${o.ok ? 'ok' : m ? 'no' : 'dim'}"><span class="k">${two && m || 'ABCD'[k]}</span><span class="t">${tx(o.x)}</span>${o.v ? `<span class="v">${tx(o.v)}</span>` : m && !two ? `<span class="m" aria-hidden="true">${m}</span>` : ''}</div>`;
      }).join('')}</div>`;
    } else if (q.type === 'order' && v.picked) {
      review = `<div class="opts locked">${q.items.map((it, k) => `<div class="opt ${v.picked[k] === k ? 'ok' : 'off'}"><span class="k">${k + 1}</span><span class="t">${tx(it.x)}${v.picked[k] === k ? '' : `<small>${L().youPut(v.picked.indexOf(k) + 1)}</small>`}</span>${it.v ? `<span class="v">${tx(it.v)}</span>` : ''}</div>`).join('')}</div>`;
    } else if (q.type === 'number') {
      review = `<div class="res-num"><div class="big">${fmt(q.a, isYear(q))}</div>${q.unit ? `<div class="unit">${tx(q.unit)}</div>` : ''}</div>`;
    }
    const art = plaque(g, q);
    const lastInRound = g.i + 1 >= Engine.round(g).qs.length;
    const lastRound = g.r + 1 >= g.rounds.length;
    return `${hud(g)}
      <p class="qmini">${tx(q.q)}</p>
      <div class="verdict ${last.correct ? 'ok' : 'no'}"><div><h2>${last.correct ? L().correct : L().wrong}</h2><i class="rule fx-${last.correct ? 'under' : 'underfel'}">${last.correct ? coins(last.pts, COIN.at, COIN.gap) : ''}</i><p class="pts">${last.correct ? L().ptsTo(last.pts, esc(p.name)).replace(/^\+(\d+) (\S+)/, '<b>+<span id="plus">$1</span> $2</b>') : L().noPts(esc(p.name))}</p></div><div class="sign${art ? ' land' : ''}"><div class="marks" aria-hidden="true">${marks(last.correct)}</div>${art ? plak(art, 'mini') : catIcon(MEDALS.has(q.pack) ? q.pack : q.c, 'stamp') || medal('cat-misc', 'stamp')}</div></div>
      <p class="quip">${esc(quip)}</p>
      <div class="reveal">${review}</div>
      ${q.fun ? `<p class="fun">${tx(q.fun)}</p>` : ''}
      ${q.pack && q.pack !== 'custom' ? `<button class="lnk rep" data-act="${isReported(g) ? 'repUndo' : 'repOpen'}">${isReported(g) ? L().repDone : L().repOpen}</button>` : ''}
      ${dock(`<button class="btn" data-act="adv">${lastInRound ? (lastRound ? L().results : L().standings) : L().nextQ}</button>`)}`;
  };

  const BOARD = { at: 350, dur: 700, swap: 1350 };
  // Delad placering vid lika poäng (1, 1, 3 ...)
  const rankIn = st => p => 1 + st.filter(o => o.score > p.score).length;
  const ptsOf = n => `${fmt(n)} ${n === 1 ? L().point : L().points}`;
  const joinNames = l => l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} ${L().and} ${l[l.length - 1]}`;

  phases.roundEnd = g => {
    const st = Engine.standings(g), max = Math.max(1, st[0].score), rank = rankIn(st);
    const tie = st.length > 1 && st[0].score === st[1].score, next = g.r + 1;
    // Raderna börjar i ordningen före rundan. Mynten landar, siffrorna tickar, och sedan byter raderna plats (se shuffleRows).
    const was = p => p.score - (p.roundScores[g.r] || 0), old = [...st].sort((a, b) => was(b) - was(a)), oldRank = p => 1 + st.filter(o => was(o) > was(p)).length;
    const row = p => { const plus = p.roundScores[g.r] || 0; return `<div class="brow" data-from="${old.indexOf(p)}"><i class="fill" data-w="${p.score / max * 100}" style="width:${was(p) / max * 100}%"></i><span class="rk" data-was="${g.r ? oldRank(p) : ''}">${rank(p)}</span><span class="dot" style="--pc:${p.color}"></span><span class="nm">${esc(p.name)}</span><span class="plus">+${plus}</span>${coins(plus, BOARD.at, Math.min(110, BOARD.dur / Math.max(1, plus)))}<span class="sc" data-count="${p.score}" data-from="${Math.max(0, p.score - plus)}">${p.score}</span></div>`; };
    return `<div class="top"><p class="rn">${L().standings} ${L().afterRound} ${g.r + 1}</p>${menuBtn()}</div><div class="intro lead"><h2>${st.length === 1 ? ptsOf(st[0].score) : tie ? L().tie : L().leadBy(esc(st[0].name), st[0].score - st[1].score)}</h2></div>
      <div class="board${st.length < 4 ? ' few' : st.length > 5 ? ' many' : ''}">${st.map(row).join('')}</div>
      ${g.rounds[next] ? `<div class="upnext">${roundMedal(g, next)}<p>${L().upNext}<b>${roundName(g, next)}</b></p></div>` : ''}
      ${dock(`<button class="btn" data-act="adv">${L().nextRound}</button>`)}`;
  };

  const awardN = (p, k) => k.startsWith('cult:') ? ((p.st.byCult || {})[k.slice(5)] || 0) : k === 'streak' ? p.st.best : k === 'hard' ? p.st.hard : k === 'oops' ? p.st.wrong : p.st.byType[k];
  phases.final = g => {
    const st = Engine.standings(g);
    recordGame(g);
    if (!g.awards) g.awards = Engine.awards(g, titles());
    const aw = g.awards;
    const top = st.filter(p => p.score === st[0].score), solo = st.length === 1, me = st[0];
    // Pall: steg 2 till vänster, 1 i mitten, 3 till höger. Trean reser sig först. Vid lika poäng delar man steg.
    const rank = rankIn(st);
    const on = r => st.filter(p => Math.min(rank(p), 3) === r && rank(p) <= 3);
    const pods = [...on(2), ...on(1), ...on(3)], rest = pods.length > 3 ? st : st.filter(p => !pods.includes(p));
    // Vinnarens sejdel på översta steget. Delar man segern skålar man parvis, med handtagen utåt.
    const mug = (k, n) => `<div class="mug${n > 1 ? k % 2 ? ' skal h' : k + 1 < n ? ' skal v' : '' : ''}" aria-hidden="true"><div class="marks">${RAYS.map(ray).join('')}<i class="fx-stjarna s1"></i><i class="fx-glimt s2"></i><i class="fx-stjarna s3"></i></div><div class="lyft"><i class="fx-sejdel"></i><i class="fx-skum"></i>${[0, 1, 2, 3].map(j => `<i class="fx-droppe d${j}"></i>`).join('')}</div></div>`;
    let nr = 0; const ettor = on(1).length;
    const pall = solo ? '' : `<div class="pall">${pods.map((p, k) => { const r = rank(p); return `<div class="pod r${r}" style="--d:${(r === 1 ? .7 : r === 2 ? .38 : .08) + k * .03}s"><div class="plab"><span class="pnm">${esc(p.name)}</span>${pods.length > 3 ? '' : `<span class="ptt">${esc(aw.titles[p.idx])}</span>`}</div>${r === 1 ? mug(nr++, ettor) : ''}<div class="blk"><b class="num">${r}</b><span class="psc">${ptsOf(p.score)}</span></div></div>`; }).join('')}</div>`;
    const cell = (lab, v, sub) => `<div class="rec"><p class="lab">${lab}</p><b>${v}</b><span>${sub}</span></div>`;
    const nq = me.st.right + me.st.wrong || 1, d3 = me.st.d3;
    const facts = solo ? `<div class="recs">${cell(L().st.acc, pct(me.st.right / nq), L().ofN(me.st.right, nq))}${cell(L().st.streak, me.st.best, L().st.streakSub)}${cell(L().st.ppq, dec(me.score / nq), L().st.ppqSub)}${d3 ? cell(L().st.hard, d3[0], L().st.hardSub(d3[1])) : ''}</div>` : '';
    return `<div class="top"><p class="rn">${solo ? L().yourScore : top.length > 1 ? L().sharedWin : L().winner}</p>${menuBtn()}</div>
      <div class="final-head"><h2>${solo ? ptsOf(me.score) : esc(joinNames(top.map(p => p.name)))}</h2>${solo ? `<p class="ttl2">${esc(aw.titles[me.idx])}</p>` : ''}</div>
      ${pall}${facts}${solo ? `<div class="ensam">${mug(0, 1)}</div>` : ''}
      ${rest.length && !solo ? `<div class="plist fin">${rest.map((p, k) => `<div class="pr" style="animation-delay:${1.5 + k * .08}s"><b class="rk">${rank(p)}</b><span class="who"><span class="n">${esc(p.name)}</span><small>${esc(aw.titles[p.idx])}</small></span><span class="pp">${ptsOf(p.score)}</span></div>`).join('')}</div>` : ''}
      ${tonight(g)}
      ${aw.list.length && !solo ? `<p class="sect">${L().awards}</p><div class="titlelist">${aw.list.map((a, k) => { const p = g.players[a.who]; const cult = a.key.startsWith('cult:') ? a.key.slice(5) : null; return `<div class="tl" style="animation-delay:${1.8 + k * .1}s">${cult ? cultIcon(cult, 'badge') : medal(AWARD[a.key], 'badge')}<span class="t">${esc(a.title)}<small>${esc(p.name)}</small>${cult ? `<em class="why">${L().awardWhyCult(awardN(p, a.key), cultName(cult))}</em>` : L().awardWhy[a.key] ? `<em class="why">${L().awardWhy[a.key](awardN(p, a.key))}</em>` : ''}</span></div>`; }).join('')}</div>` : ''}
      <div class="row last"><button class="btn ghost" data-act="go" data-arg="home">${L().home}</button><button class="btn" data-act="again">${L().playAgain}</button></div>`;
  };

  // ----- Egna frågor -----
  const blankEdit = () => ({ idx: -1, type: 'classic', d: 1, q: '', qen: '', a: '', w0: '', w1: '', w2: '', i0: '', i1: '', i2: '', i3: '', v0: '', v1: '', v2: '', v3: '', num: '', tol: '', unit: '', c0: '', c1: '', c2: '', fun: '' });
  const sv = t => Array.isArray(t) ? t[0] : (t == null ? '' : String(t));
  const en = t => Array.isArray(t) ? (t[1] || '') : '';
  function toEdit(q, idx) {
    const e = blankEdit(); e.idx = idx; e.type = q.type; e.d = q.d; e.q = sv(q.q); e.qen = en(q.q); e.fun = sv(q.fun);
    if (q.type === 'classic' || q.type === 'clues') { e.a = sv(q.a); (q.w || []).forEach((w, k) => { e['w' + k] = sv(w); }); }
    if (q.type === 'order') (q.items || []).forEach((it, k) => { e['i' + k] = sv(it.x); e['v' + k] = sv(it.v); });
    if (q.type === 'number') { e.num = String(q.a); e.tol = String(q.tol || 0); e.unit = sv(q.unit); }
    if (q.type === 'clues') q.clues.forEach((c, k) => { e['c' + k] = sv(c); });
    return e;
  }
  // Tal som man skriver dem: 1 000 och 12,5 på svenska, 1,000 och 12.5 på engelska
  const num = t => { t = String(t).replace(/\s/g, ''); return parseFloat((settings.lang === 'en' ? t.replace(/,(?=\d{3}(\D|$))/g, '') : t).replace(',', '.')); };
  function fromEdit(e) {
    const T = s => s.trim();
    const q = { type: e.type, d: +e.d };
    if (T(e.q)) q.q = T(e.qen) ? [T(e.q), T(e.qen)] : T(e.q);
    if (T(e.fun)) q.fun = T(e.fun);
    if (e.type === 'classic') { q.a = T(e.a); q.w = [e.w0, e.w1, e.w2].map(T).filter(Boolean); if (!q.q || !q.a || !q.w.length) return null; }
    if (e.type === 'order') { q.items = [0, 1, 2, 3].map(k => ({ x: T(e['i' + k]), v: T(e['v' + k]) })).filter(it => it.x).map(it => it.v ? it : { x: it.x }); if (!q.q || q.items.length < 3) return null; }
    if (e.type === 'number') { q.a = num(e.num); q.tol = Math.abs(num(e.tol) || 0); if (T(e.unit)) q.unit = T(e.unit); if (!q.q || isNaN(q.a)) return null; }
    if (e.type === 'clues') { q.clues = [e.c0, e.c1, e.c2].map(T); q.a = T(e.a); q.w = [e.w0, e.w1, e.w2].map(T).filter(Boolean); if (!q.q || !q.a || !q.w.length || q.clues.some(c => !c)) return null; q.d = Engine.CLUES; }
    q.d = Math.min(q.d, Engine.maxPts(q));
    return q;
  }
  // Inklistrade frågor kan ha svaren på två språk, men formuläret visar bara svenskan. En text som inte ändrats behåller sin engelska.
  function keepEn(q, old) {
    const pairs = [old.a, old.unit, old.fun, ...(old.w || []), ...(old.clues || []), ...(old.items || []).flatMap(it => [it.x, it.v])].filter(t => Array.isArray(t) && t[1]);
    const back = t => pairs.find(p => p[0].trim() === t) || t;
    for (const k of ['a', 'unit', 'fun']) if (q[k] != null) q[k] = back(q[k]);
    for (const k of ['w', 'clues']) if (q[k]) q[k] = q[k].map(back);
    for (const it of q.items || []) { it.x = back(it.x); if (it.v) it.v = back(it.v); }
    return q;
  }
  const fld = (k, label, opt = {}) => `<div class="field"><label for="ed_${k}">${label}</label>${opt.area ? `<textarea id="ed_${k}" data-inp="edit" data-k="${k}" rows="2">${esc(S.edit[k])}</textarea>` : `<input type="${opt.num ? 'text' : 'text'}" ${opt.num ? 'inputmode="decimal"' : ''} id="ed_${k}" data-inp="edit" data-k="${k}" value="${esc(S.edit[k])}" autocomplete="off">`}</div>`;

  screens.custom = () => {
    const list = store.get('custom', []);
    if (S.edit) {
      const e = S.edit;
      let extra = '';
      if (e.type === 'classic') extra = fld('a', L().rightAns) + [0, 1, 2].map(k => fld('w' + k, `${L().wrongN} ${k + 1}`)).join('');
      if (e.type === 'order') extra = `<p class="field-h">${L().itemsInOrder}</p>` + [0, 1, 2, 3].map(k => `<div class="row">${fld('i' + k, `${k + 1}. ${L().item}`)}${fld('v' + k, L().itemVal)}</div>`).join('');
      if (e.type === 'number') extra = `<div class="row">${fld('num', L().number, { num: 1 })}${fld('tol', L().tolerance, { num: 1 })}</div>` + fld('unit', L().unit);
      if (e.type === 'clues') extra = [0, 1, 2].map(k => fld('c' + k, L().clueN(k + 1, Engine.CLUES - k))).join('') + fld('a', L().rightAns) + [0, 1, 2].map(k => fld('w' + k, `${L().wrongN} ${k + 1}`)).join('');
      return `<div class="top"><button class="ring" data-act="editCancel" aria-label="${L().cancel}">${ICO.back}</button><div class="ttl"><h2>${e.idx >= 0 ? L().edit : L().newQ}</h2></div></div>
      <div class="card form">
        <div class="field"><label>${L().type}</label><div class="chips two">${Engine.TYPES.map(t => `<button class="chip" data-act="editType" data-arg="${t}" aria-pressed="${e.type === t}">${L().types[t]}</button>`).join('')}</div></div>
        ${e.type === 'clues' ? '' : `<div class="field"><label>${L().difficulty}</label><div class="seg">${[1, 2, 3].map(d => `<button data-act="editD" data-arg="${d}" class="${+e.d === d ? 'on' : ''}">${d}</button>`).join('')}</div></div>`}
        ${fld('q', L().qText, { area: 1 })}
        ${fld('qen', L().qTextEn, { area: 1 })}
        ${extra}
        ${fld('fun', L().funFact, { area: 1 })}
      </div>
      <p class="err" role="alert">${esc(S.err)}</p>
      ${dock(`<div class="row"><button class="btn ghost" data-act="editCancel">${L().cancel}</button><button class="btn" data-act="editSave">${L().save}</button></div>`)}`;
    }
    return `<div class="top">${backBtn()}<div class="ttl"><h2>${L().custom}</h2></div>${krita('penna')}</div>
    <p class="intro-p">${L().customIntro}</p>
    <div class="clist">${list.length ? list.map((q, i) => `<div class="citem"><span class="tx">${esc(sv(q.q))}<small>${L().types[q.type] || q.type}, ${q.type === 'clues' ? '1–3' : q.d} ${q.d === 1 ? L().pt : L().pts}</small></span><button class="btn ghost" data-act="editOpen" data-arg="${i}">${L().edit}</button><button class="ring sm" data-act="editDel" data-arg="${i}" aria-label="${L().del}">${ICO.x}</button></div>`).join('') : `<p class="center intro-p" style="padding:18px 0">${L().noCustom}</p>`}</div>
    <div class="stackbtns"><button class="btn ghost" data-act="exportQ" ${list.length ? '' : 'disabled'}>${L().exportBtn}</button><button class="btn ghost" data-act="importToggle">${L().importBtn}</button></div>
    ${S.exportText ? `<textarea id="exportBox" readonly>${esc(S.exportText)}</textarea>` : ''}
    ${S.importOpen ? `<div class="card form"><textarea id="importBox" placeholder="${L().importPh}"></textarea></div>` : ''}
    <p class="err" role="alert">${esc(S.err)}</p>
    ${dock(S.importOpen ? `<button class="btn" data-act="importDo">${L().importDo}</button>` : `<button class="btn" data-act="editNew">${L().newQ}</button>`)}`;
  };

  // ----- Statistik (sparas på den här telefonen, räknas fram i stats.js) -----
  const hist = () => store.get('history', []);
  const teamNames = () => (S.setup.teams || []).concat(...['sv', 'en'].map(l => [I18N[l].teamA, I18N[l].teamB]));
  // Spel från äldre versioner: märk ut lagspel och fyll listan med sparade spelare. Inget tas bort.
  function migrate() {
    const { h, changed } = Stats.normalize(hist(), teamNames());
    if (changed) store.set('history', h);
    if (!store.get('players', null)) { const l = Stats.build(h).players.map(a => ({ n: a.name, t: a.last })); if (l.length) store.set('players', l); }
  }
  function recordGame(g) {
    if (g.saved) return;
    g.saved = 1;
    const t = Date.now(), names = g.players.map(p => p.name), h = hist();
    const team = g.team === undefined ? +Stats.guessTeam(names, new Set(teamNames().map(Stats.key))) : +g.team;
    h.push({ t, d: Stats.dayOf(t), mode: g.mode, team, p: g.players.map(p => Object.assign({ n: p.name, s: p.score, r: p.st.right, w: p.st.wrong, b: p.st.best }, p.st.cat ? { c: p.st.cat } : {}, p.st.d3 ? { h: p.st.d3 } : {})) });
    store.set('history', h.slice(-3000));
    if (!team) g.players.forEach(p => savePlayer(p.name, Object.assign({ t }, p.culture ? { cu: p.culture } : {}, g.mode === 'clash' ? { bl: p.block || [] } : {})));
    g.news = Stats.night(h);
    // Be webbläsaren att inte rensa statistiken när lagringen blir full
    try { navigator.storage && navigator.storage.persist && navigator.storage.persist().catch(() => {}); } catch (e) {}
  }
  const fdate = (t, year) => new Date(t).toLocaleDateString(settings.lang === 'sv' ? 'sv-SE' : 'en-GB', Object.assign({ day: 'numeric', month: 'short' }, year ? { year: 'numeric' } : {}));
  const pct = v => v == null ? '–' : Math.round(v * 100) + (settings.lang === 'sv' ? '\u00a0%' : '%');
  const dec = v => v == null ? '–' : new Intl.NumberFormat(settings.lang === 'sv' ? 'sv-SE' : 'en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v);
  // Kategori, eller paketets namn för frågor utan kategori (t.ex. Oceanic)
  const catLabel = c => L().cats[c] || (packById(c) ? tx(packById(c).name) : esc(c));
  const catMed = (c, cls) => catIcon(MEDALS.has(c) ? c : 'misc', cls);
  function lifeTitle(x) {
    const T = STAT_TITLES[settings.lang], cat = x.id.startsWith('cat:') ? x.id.slice(4) : null;
    const v = ['champ', 'sharp', 'hard', 'second', 'oops'].includes(x.id) ? pct(x.v) : x.v;
    return cat ? { t: T.cats[cat] || T.catOther(catLabel(cat)), why: T.catWhy(catLabel(cat), x.v, x.n) } : { t: T[x.id][0], why: T[x.id][1](v) };
  }
  const statsTeaser = () => { const top = Stats.build(hist()).players.filter(a => a.rank === 1); return top.length === 1 ? L().teaser(top[0].name, pct(top[0].winPct)) : L().statsSub; };

  const statRow = (a, title, act = true) => `<${act ? `button class="hs-row" data-act="player" data-arg="${esc(a.key)}"` : 'div class="hs-row"'}>
      <span class="hs-rk">${a.rank || ''}</span>
      <span class="hs-nm">${esc(a.name)}${title ? `<em>${esc(title)}</em>` : ''}<small>${a.ranked ? L().rowLine(a.wins, a.games, a.nights) : L().nightsOf(a.nights, Stats.RANK_NIGHTS)}</small></span>
      ${a.ranked ? `<span class="hs-w">${pct(a.winPct)}<small>${L().ppq(dec(a.ppq))}</small></span>` : a.games ? `<span class="hs-w sm">${L().winsN(a.wins, a.games)}</span>` : ''}</${act ? 'button' : 'div'}>`;

  function tabList(h) {
    const all = Stats.build(h), ppl = all.players;
    const multi = ppl.filter(a => a.games);
    let list = ppl, filter = '';
    if (multi.length > 2) {
      if (!S.grp || !S.grp.every(k => all.by[k])) { const e = h.slice().reverse().find(e => !e.team && e.p.length > 1); S.grp = e.p.map(p => Stats.key(p.n)); }
      filter = `<div class="chips two" role="group">${[[0, L().fltAll], [1, L().fltOnly]].map(([v, n]) => `<button class="chip" data-act="only" data-arg="${v}" aria-pressed="${!!v === S.only}">${n}</button>`).join('')}</div>`;
      if (S.only) {
        list = Stats.build(Stats.together(h, S.grp)).players;
        filter += `<div class="grp"><p class="chl">${L().fltHint}</p><div class="chips">${multi.map(a => `<button class="chip" data-act="grp" data-arg="${esc(a.key)}" aria-pressed="${S.grp.includes(a.key)}">${esc(a.name)}</button>`).join('')}</div></div>`;
      }
    }
    const tt = Stats.titles(ppl), title = a => { const x = (tt[a.key] || [])[0]; return x ? lifeTitle(x).t : ''; };
    const ranked = list.filter(a => a.ranked), wait = list.filter(a => !a.ranked);
    const empty = S.only && multi.length > 2 && !list.length ? `<p class="note">${S.grp.length < 2 ? L().grpFew : L().grpNone}</p>` : '';
    return `${filter}${empty}
      ${ranked.length ? `<div class="hs">${ranked.map(a => statRow(a, title(a))).join('')}</div><p class="note">${L().rankNote}</p>` : ''}
      ${wait.length ? `<p class="sect">${L().waiting}</p><div class="hs">${wait.map(a => statRow(a)).join('')}</div><p class="note">${L().waitNote(Stats.RANK_NIGHTS)}</p>` : ''}
      ${!S.only && all.teams.length ? `<p class="sect">${L().teamsH}</p><div class="hs">${all.teams.slice(0, 6).map(a => statRow(a, '', false)).join('')}</div>` : ''}`;
  }

  // Duellbräde, som på ett gammalt cribbagebräde: en kolumn per möte, en pinne på vinnarens rad.
  const PEGS = 20;
  function pegs(d, fresh) {
    const gs = d.games.slice(-PEGS);
    const col = k => { const x = gs[k], nw = fresh && k === gs.length - 1 ? ' new' : ''; return `<i class="${x && x.w !== 1 ? 'pa' + nw : ''}"></i><i class="${x && x.w !== 0 ? 'pb' + nw : ''}"></i>`; };
    const side = (p, c) => `<div class="ps ${c}"><span>${esc(p.n)}</span><b>${p.w}</b></div>`;
    return `<div class="pegs" role="img" aria-label="${esc(L().duelAria(d.a.n, d.a.w, d.b.n, d.b.w, d.dr))}">${side(d.a, 'a')}<div class="brd">${Array.from({ length: PEGS }, (_, k) => `<span>${col(k)}</span>`).join('')}</div>${side(d.b, 'b')}</div>`;
  }
  const duelHead = d => d.lead < 0 ? L().duelEven : L().duelLead(esc((d.lead ? d.b : d.a).n), Math.abs(d.a.w - d.b.w));
  const duelSub = d => [L().met(d.games.length), d.dr ? L().draws(d.dr) : '', d.run && d.run.n > 1 ? L().inRow(esc((d.run.w ? d.b : d.a).n), d.run.n) : ''].filter(Boolean).join(', ');
  const duelRow = d => `<button class="dr" data-act="duel" data-arg="${esc(d.a.k + '\n' + d.b.k)}"><span class="n${d.lead === 0 ? ' up' : ''}">${esc(d.a.n)}</span><b>${d.a.w}–${d.b.w}</b><span class="n r${d.lead === 1 ? ' up' : ''}">${esc(d.b.n)}</span></button>`;
  function duelBody(d) {
    const mine = i => d.cats.filter(c => c.best === i).length;
    const cats = d.cats.length ? `<p class="sect">${L().catsH}</p>
      <p class="note">${L().catLead(esc(d.a.n), mine(0), esc(d.b.n), mine(1))}</p>
      <div class="cmp">${d.cats.map(c => `<div class="cm"><span class="v${c.best === 0 ? ' up' : ''}">${pct(c.pa)}</span><span class="c">${catMed(c.c)}${catLabel(c.c)}</span><span class="v r${c.best === 1 ? ' up' : ''}">${pct(c.pb)}</span><i class="l" style="--v:${c.pa}"></i><i class="r" style="--v:${c.pb}"></i></div>`).join('')}</div>
      <p class="note">${L().catsNote}</p>` : `<p class="sect">${L().catsH}</p><p class="note">${L().catsSoon}</p>`;
    return `<div class="duelh"><h3>${duelHead(d)}</h3><p>${duelSub(d)}</p></div>${pegs(d)}
      ${cats}
      <p class="sect">${L().meetings}</p><ul class="hs-games">${d.games.slice(-10).reverse().map(x => `<li class="hs-game"><span class="hs-d">${fdate(x.t)}<small>${modeName(x.mode)}</small></span><span class="hs-ps"><span class="${x.w === 0 ? 'best' : ''}">${esc(d.a.n)} ${x.a}</span><span class="${x.w === 1 ? 'best' : ''}">${esc(d.b.n)} ${x.b}</span></span></li>`).join('')}</ul>`;
  }
  function tabDuels(h) {
    const ds = Stats.duels(h);
    if (!ds.length) return `<p class="note">${L().noDuels}</p>`;
    if (ds.length === 1) return duelBody(ds[0]);
    return `<div class="drs">${ds.map(duelRow).join('')}</div><p class="note">${L().duelNote}</p>`;
  }
  function tabRecords(h) {
    const { rec } = Stats.build(h);
    const cell = (k, x) => x ? `<div class="rec"><p class="lab">${L().rec[k]}</p><b>${x.v}</b><span>${esc(x.n)}, ${fdate(x.t)}</span></div>` : '';
    const cells = ['night', 'streak', 'margin', 'run'].map(k => cell(k, rec[k])).join('');
    const recent = h.slice(-10).reverse().map(e => {
      const max = Math.max(...e.p.map(p => p.s));
      return `<li class="hs-game"><span class="hs-d">${fdate(e.t)}<small>${modeName(e.mode)}${e.p.length === 1 ? ', ' + L().solo : ''}</small></span><span class="hs-ps">${e.p.slice().sort((a, b) => b.s - a.s).map(p => `<span class="${p.s === max && e.p.length > 1 ? 'best' : ''}">${esc(p.n)} ${p.s}</span>`).join('')}</span></li>`;
    }).join('');
    return `${cells ? `<div class="recs">${cells}</div>` : ''}
      <p class="sect">${L().recent}</p><ul class="hs-games">${recent}</ul>
      <button class="btn ghost" data-act="statsReset">${L().statsReset}</button>`;
  }

  screens.stats = () => {
    const h = hist();
    const head = `<div class="top">${popBtn()}<div class="ttl"><h2>${L().stats}</h2></div>${krita('stapel')}</div>`;
    if (!h.length) return head + `<div class="intro">${medal('cat-trophy', 'hs-empty')}<p>${L().statsEmpty}</p></div>${dock(`<button class="btn" data-act="setup" data-arg="evening">${L().evening}</button>`)}`;
    const tabs = { list: tabList, duels: tabDuels, records: tabRecords };
    return head + `<div class="seg" role="group">${Object.keys(tabs).map(t => `<button data-act="tab" data-arg="${t}" class="${S.tab === t ? 'on' : ''}" aria-pressed="${S.tab === t}">${L().tabs[t]}</button>`).join('')}</div>${(tabs[S.tab] || tabList)(h)}`;
  };

  screens.duel = () => {
    const d = Stats.duel(hist(), ...(S.duel || ['', '']));
    if (!d) return screens.stats();
    return `<div class="top">${popBtn()}<div class="ttl"><h2>${L().duelTitle(esc(d.a.n), esc(d.b.n))}</h2></div></div>${duelBody(d)}`;
  };

  screens.player = () => {
    const h = hist(), all = Stats.build(h), a = all.by[S.who];
    if (!a) return screens.stats();
    const held = Stats.titles(all.players)[a.key] || [], main = held[0] && lifeTitle(held[0]);
    const cell = (lab, v, sub) => `<div class="rec"><p class="lab">${lab}</p><b>${v}</b><span>${sub || ''}</span></div>`;
    const cats = a.catList.filter(c => c.n >= Stats.CAT_MIN);
    const ds = Stats.duels(h).filter(d => d.a.k === a.key || d.b.k === a.key).map(d => d.a.k === a.key ? d : Stats.duel(h, a.key, d.a.k));
    const sv = players().find(p => Stats.key(p.n) === a.key);
    return `<div class="top">${popBtn()}<span class="sp"></span></div>
      <div class="phead"><h2>${esc(a.name)}</h2><p>${main ? `<em>${esc(main.t)}</em>` : ''}<span>${a.rank ? L().inList(L().place(a.rank)) : a.games ? L().nightsOf(a.nights, Stats.RANK_NIGHTS) : L().onlySolo}</span></p></div>
      <div class="recs">
        ${cell(L().st.win, pct(a.winPct), a.games ? L().winsN(a.wins, a.games) : '')}
        ${cell(L().st.ppq, dec(a.ppq), L().st.ppqSub)}
        ${cell(L().st.nights, a.nights, a.solo ? L().plusSolo(a.solo) : L().gamesN(a.games))}
        ${cell(L().st.best, a.bestNight ? a.bestNight.s : '–', a.bestNight ? fdate(a.bestNight.t) : '')}
        ${cell(L().st.streak, a.streak, L().st.streakSub)}
        ${cell(L().st.acc, pct(a.acc), L().ofN(a.r, a.r + a.w))}
      </div>
      <p class="sect">${L().catsH}</p>
      ${cats.length ? `<div class="cats">${cats.map((c, i) => `<div class="ct">${catMed(c.c)}<span class="c">${catLabel(c.c)}${i === 0 && a.bestCat && cats.length > 1 ? `<em>${L().st.bestCat}</em>` : ''}</span><span class="v">${L().ofN(c.r, c.n)}</span><i style="--v:${c.r / c.n}"></i></div>`).join('')}</div>` : `<p class="note">${L().catsSoon}</p>`}
      ${ds.length ? `<p class="sect">${L().tabs.duels}</p><div class="drs">${ds.map(duelRow).join('')}</div>` : ''}
      ${held.length ? `<p class="sect">${L().titlesH}</p><div class="titlelist">${held.map(x => { const t = lifeTitle(x); return `<div class="tl">${x.id.startsWith('cat:') ? catMed(x.id.slice(4), 'badge') : medal(TITLE[x.id], 'badge')}<span class="t">${esc(t.t)}<em class="why">${t.why}</em></span></div>`; }).join('')}</div>` : ''}
      <label class="toggle" style="border-top:1px solid var(--hair2)"><span class="txt">${L().suggestOn}<small>${L().suggestSub}</small></span><input type="checkbox" data-act="suggest" ${sv && !sv.off ? 'checked' : ''}></label>
      <button class="btn ghost" data-act="rename">${L().rename}</button>
      <button class="btn ghost bad" data-act="forgetAsk" data-arg="${esc(a.name)}">${L().forget}</button>`;
  };

  // Resultatskärmen: nya rekord och hur duellerna står efter kvällen
  function tonight(g) {
    const n = g.news;
    if (!n || (!n.items.length && !n.duels.length)) return '';
    const items = n.items.map((x, k) => {
      const [t, why] = L().news[x.k](x.k === 'lead' ? pct(x.v) : x.v, x.prev || {});
      return `<div class="tl" style="animation-delay:${1.8 + k * .1}s">${medal(NEWS[x.k], 'badge')}<span class="t">${t}${x.who ? `<small>${esc(x.who)}</small>` : ''}${why ? `<em class="why">${esc(why)}</em>` : ''}</span></div>`;
    }).join('');
    const h = hist(), ds = n.duels.map(([a, b]) => Stats.duel(h, a, b)).filter(Boolean);
    const duels = ds.length === 1 ? `<p class="sect">${L().duelTitle(esc(ds[0].a.n), esc(ds[0].b.n))}</p><div class="duelh sm"><p>${duelHead(ds[0])}. ${duelSub(ds[0])}.</p></div>${pegs(ds[0], true)}`
      : ds.length ? `<p class="sect">${L().duelNow}</p><div class="drs">${ds.slice(0, 3).map(duelRow).join('')}</div>` : '';
    return `${items ? `<p class="sect">${L().newsH}</p><div class="titlelist">${items}</div>` : ''}${duels}
      ${ds.length ? `<button class="more" data-act="stats" data-arg="${ds.length > 3 ? 'duels' : 'list'}">${ds.length > 3 ? L().allDuels : L().toStats}</button>` : ''}`;
  }

  const cultSheet = () => {
    const s = S.setup, [k, i] = [S.modal[5], +S.modal.slice(6)], cur = ((k === 't' ? s.tcults : s.cults) || [])[i] || '';
    const opt = (c, name) => `<button type="button" role="option" aria-selected="${cur === c}" class="opt${cur === c ? ' on' : ''}" data-act="cultPick" data-arg="${c}"><span class="medbox">${c ? cultIcon(c, 'med') : '<i class="nomed"></i>'}</span><span class="cn">${name}${c && !Lib.has(landOf(c)) ? `<small>${L().fetchOnPick}</small>` : ''}</span>${cur === c && !c ? '<span class="tick" aria-hidden="true">&#10003;</span>' : ''}</button>`;
    return `<div class="modal sheet" data-act="modalClose" role="dialog" aria-modal="true" aria-label="${L().homeCult}"><div class="card" role="listbox" data-stop="1"><h2>${L().homeCult}</h2>${findBox()}<div id="cultList">${cultOpts(opt)}</div>${opt('', L().noCultOpt)}</div></div>`;
  };
  // Länderna som är på först, sedan resten i bokstavsordning
  const cultOpts = opt => landHits([...byName(cultures().filter(landOn)), ...byName(cultures().filter(p => !landOn(p)))]).map(p => opt(p.culture, tx(p.name))).join('') || `<p class="note">${L().noLand}</p>`;
  // Meny i spelet: ljud, språk och avsluta, så att de inte tar plats på varje skärm
  const menuSheet = () => {
    const playing = S.screen === 'game' && S.game && S.game.phase !== 'final';
    return `<div class="modal sheet" data-act="modalClose" role="dialog" aria-modal="true" aria-label="${L().menu}"><div class="card" data-stop="1"><h2>${L().menu}</h2>
      <label class="toggle"><span class="txt">${L().soundVib}</span><input type="checkbox" data-act="sound" ${settings.sound ? 'checked' : ''}></label>
      <div class="mrowline"><span>${L().lang}</span>${langSw()}</div>
      ${playing ? `<button class="btn ghost bad" data-act="quit">${L().endGame}</button>` : ''}
      <button class="btn ghost" data-act="modalClose">${L().close}</button></div></div>`;
  };
  const dialog = (title, yesAct, yes, no) => `<div class="modal" role="dialog" aria-modal="true"><div class="card"><h2>${title}</h2><button class="btn ghost bad" data-act="${yesAct}">${yes}</button><button class="btn" data-act="modalClose">${no}</button></div></div>`;
  const nearDialog = () => { const x = S.near; return `<div class="modal" role="dialog" aria-modal="true"><div class="card"><h2>${L().nearQ(esc(x.hit))}</h2><p class="intro-p">${L().nearSub(esc(x.typed))}</p><button class="btn" data-act="nearYes">${L().nearYes(esc(x.hit))}</button><button class="btn ghost" data-act="nearNo">${L().nearNo(esc(x.typed))}</button></div></div>`; };
  const renameDialog = () => `<div class="modal" role="dialog" aria-modal="true"><div class="card"><h2>${L().rename}</h2><input type="text" id="renBox" data-inp="ren" value="${esc(S.ren.v)}" maxlength="18" autocomplete="off" aria-label="${L().namePh}"><p class="err" role="alert">${esc(S.ren.err || '')}</p><button class="btn" data-act="renameDo">${L().saveName}</button><button class="btn ghost" data-act="modalClose">${L().cancel}</button></div></div>`;
  const forgetDialog = () => { const n = S.forget, g = Stats.gamesOf(hist(), n); return `<div class="modal" role="dialog" aria-modal="true"><div class="card"><h2>${L().forgetQ(esc(n))}</h2><p class="intro-p">${g ? L().forgetSub(esc(n), g) : L().forgetNone(esc(n))}</p><button class="btn ghost bad" data-act="forgetYes">${L().forgetYes(esc(n))}</button><button class="btn" data-act="modalClose">${L().cancel}</button></div></div>`; };
  const modalHtml = () => !S.modal ? '' : S.modal === 'near' ? nearDialog() : S.modal === 'rename' ? renameDialog()
    : S.modal === 'merge' ? `<div class="modal" role="dialog" aria-modal="true"><div class="card"><h2>${L().mergeQ(esc(S.ren.from), esc(S.ren.to))}</h2><p class="intro-p">${L().mergeSub}</p><button class="btn" data-act="mergeYes">${L().mergeYes}</button><button class="btn ghost" data-act="modalClose">${L().cancel}</button></div></div>`
    : S.modal.startsWith('cult:') ? cultSheet() : S.modal.startsWith('block:') ? blockSheet() : S.modal === 'extra' ? extraSheet() : S.modal.startsWith('kat:') ? katSheet() : S.modal === 'menu' ? menuSheet()
    : S.modal === 'cats' ? catSheet()
    : S.modal === 'rep' ? repSheet()
    : S.modal === 'forget' ? forgetDialog()
    : S.modal === 'reset' ? dialog(L().statsResetQ, 'statsResetYes', L().statsResetYes, L().cancel)
    : S.modal === 'quit' ? dialog(L().quit, 'quitYes', L().quitYes, L().quitNo) : '';

  // ---------- Rita ----------
  let lastKey = '', opened = 0, drawn = '';
  // Kritan ritas upp och ljuset går över logon en gång när sidan öppnas, inte när man byter flik på den. Ritas sidan om under tiden fortsätter de där de var.
  function draw() {
    if (S.screen !== drawn) { drawn = S.screen; opened = performance.now(); }
    const t = performance.now() - opened;
    if (!still() && t < 2600) document.querySelectorAll('.krita,.ljus').forEach(el => { el.style.setProperty('--t', -Math.round(t) + 'ms'); el.classList.add('rita'); });
  }
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  function render() {
    applyTheme();
    const g = S.game;
    const key = S.screen + (S.screen === 'stats' ? S.tab : S.screen === 'player' ? S.who : S.screen === 'duel' ? S.duel : '') + (S.screen === 'game' && g ? g.phase + g.r + '.' + g.i : '') + (S.edit ? 'e' : '');
    const fresh = key !== lastKey;
    app.innerHTML = (screens[S.screen] || screens.home)() + modalHtml();
    // Spelet sparas när sidan är ritad. Då finns svarens ordning med, så att den är densamma om appen laddas om mitt i en fråga.
    if (S.screen === 'game' && g) store.set('game', g.phase === 'final' ? null : g);
    // En enda inmarsch per ny skärm, inte vid varje liten ändring
    app.classList.remove('enter');
    app.classList.toggle('fraga', S.screen === 'game' && !!g && g.phase === 'question');   // här får inget röra sig, bara tonas in
    if (fresh && !still()) { void app.offsetWidth; app.classList.add('enter'); }
    draw();
    fitPlates(); fitBoard();
    if (fresh) window.scrollTo(0, 0);
    lastKey = key;
    // Stapelanimationer
    const fills = document.querySelectorAll('.fill[data-w]');
    if (fresh) requestAnimationFrame(() => requestAnimationFrame(() => fills.forEach(el => { el.style.width = el.dataset.w + '%'; })));
    else fills.forEach(el => { el.style.transition = 'none'; el.style.width = el.dataset.w + '%'; });
    if (fresh) shuffleRows();
    // Räkna upp siffror
    if (fresh) document.querySelectorAll('[data-count]').forEach((c, i) => countUp(c, +c.dataset.count, !!c.dataset.yr, +(c.dataset.from || 0), i ? 0 : 1));
    // Konfetti och vibration
    if (S.screen === 'game' && g) {
      if (g.phase === 'result' && g.last) {
        if (!g.last.fx) { g.last.fx = 1; moveFigure(g.last.correct); if (g.last.correct) tickPts(g.last.pts); } else if (!g.last.correct) moveFigure(false, true);
      }
      if (g.phase === 'final' && !g.fx) { g.fx = 1; [1250, 1800].forEach(t => setTimeout(() => { if (S.game === g) confetti(34); }, t)); }
      if (g.phase === 'final') dropPeg();
    }
    sync();
  }

  // Kvällens pinne knackas ner i duellbrädet först när brädet syns på skärmen, och bara en gång per spel
  function dropPeg() {
    const el = document.querySelector('.pegs .new'), bd = el && el.closest('.pegs'), g = S.game;
    if (!bd) return;
    if (still() || g.peg || !window.IntersectionObserver) return bd.classList.add('done');
    const io = new IntersectionObserver(es => {
      if (!es.some(e => e.isIntersecting)) return;
      io.disconnect(); if (!bd.isConnected) return;
      g.peg = 1; bd.classList.add('drop'); setTimeout(() => { if (bd.isConnected) Sfx.tap(1); }, 560);
    }, { threshold: .9 });
    io.observe(bd);
  }

  // Poängen på svarssidan: ett steg för varje mynt som landar
  function tickPts(n) {
    const el = document.getElementById('plus'); if (!el || still()) return;
    el.textContent = 0; Sfx.coins(n, COIN.at + 180, COIN.gap);
    for (let k = 1; k <= n; k++) setTimeout(() => { el.textContent = k; }, COIN.at + 180 + (k - 1) * COIN.gap);
  }

  // Ställningen: raderna ligger först som före rundan och glider till sin nya plats när mynten har landat
  function shuffleRows() {
    const rows = [...document.querySelectorAll('.brow')]; if (still() || !rows.length || !rows[0].animate) return;
    const top = rows.map(r => r.offsetTop), dur = 520;
    rows.forEach((r, i) => {
      const rk = r.querySelector('.rk'), now = rk.textContent, d = top[+r.dataset.from] - top[i];
      if (!rk.dataset.was) return;                         // första rundan: alla började på noll, så ingen har bytt plats
      rk.textContent = rk.dataset.was; setTimeout(() => { rk.textContent = now; }, BOARD.swap + dur / 2);
      if (!d) return;
      const upp = d > 0; if (upp) r.classList.add('upp');   // den som går om ligger överst
      r.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: dur, delay: BOARD.swap, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'backwards' }).onfinish = () => r.classList.remove('upp');
    });
  }

  // Siffror räknas upp som ett mekaniskt räkneverk, med små klick
  function countUp(el, to, yr, from, ticks) {
    if (el.dataset.done || still()) return;
    el.dataset.done = 1;
    const t0 = performance.now() + (from ? 350 : 0), dur = from ? 900 : 1000;
    const dec = String(to).includes('.') ? String(to).split('.')[1].length : 0;
    let lastTick = 0;
    el.textContent = fmt(from, yr);
    const step = now => {
      const k = Math.max(0, Math.min(1, (now - t0) / dur)), e = 1 - (1 - k) ** 3;
      el.textContent = fmt(+(from + (to - from) * e).toFixed(dec), yr);
      if (ticks && k > 0 && k < 1 && now - lastTick > 55 + k * 120) { lastTick = now; Sfx.tick(); }
      if (k < 1) requestAnimationFrame(step); else if (ticks && !from) Sfx.settle();
    };
    requestAnimationFrame(step);
  }

  // ---------- Konfetti: små flagor av mässingsfolie som vänder sig i ljuset ----------
  const cv = document.getElementById('confetti');
  const cx = cv.getContext('2d');
  let parts = [], running = false;
  function confetti(n) {
    if (still()) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cols = [[218, 191, 146], [184, 149, 95], [240, 222, 180], [150, 112, 66]];
    for (let i = 0; i < n; i++) {
      const side = i % 2;
      parts.push({ x: side ? innerWidth + 10 : -10, y: innerHeight * (.5 + Math.random() * .3), vx: (side ? -1 : 1) * (3 + Math.random() * 8), vy: -(9 + Math.random() * 10),
        r: Math.random() * 6.28, vr: (Math.random() - .5) * .3, f: Math.random() * 6.28, vf: .12 + Math.random() * .2, w: 5 + Math.random() * 5, h: 3 + Math.random() * 3, c: rnd(cols), life: 0 });
    }
    if (!running) { running = true; requestAnimationFrame(tick); }
  }
  function tick() {
    cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height);
    const dpr = cv.width / innerWidth; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    parts = parts.filter(p => p.y < innerHeight + 40 && p.life < 240);
    for (const p of parts) {
      p.life++; p.vy += .3; p.vx *= .985; p.vy *= .995; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.f += p.vf;
      const flip = Math.cos(p.f), lum = .55 + .45 * Math.abs(flip);
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.scale(1, flip);
      cx.globalAlpha = Math.max(0, 1 - p.life / 240);
      cx.fillStyle = `rgb(${p.c.map(v => Math.round(v * lum)).join(',')})`;
      cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); cx.restore();
    }
    if (parts.length) requestAnimationFrame(tick); else { running = false; cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height); }
  }

  let toastT;
  function toast(msg) {
    document.querySelectorAll('.toast').forEach(t => t.remove());
    const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t);
    clearTimeout(toastT); toastT = setTimeout(() => t.remove(), 2600);
  }

  // ---------- Händelser ----------
  function startGame() {
    const s = S.setup;
    const clash = s.mode === 'clash';
    const roster = setupRows().filter(r => s.team || s.names[r.i].trim()).map(r => ({ name: r.name, culture: clash ? r.culture : null, block: clash ? r.block : [] }));
    // Samma stavning som förra gången, så att statistiken hamnar på rätt person
    if (!s.team) {
      const known = players().map(p => p.n);
      for (const p of roster) { const hit = known.find(n => Stats.key(n) === Stats.key(p.name)); p.name = hit || Stats.clean(p.name); }
      for (const p of roster) {
        const others = roster.filter(o => o !== p).map(o => Stats.key(o.name));
        const hit = !S.nearOk.includes(Stats.key(p.name)) && Stats.near(p.name, known.filter(n => !others.includes(Stats.key(n))));
        if (hit) { S.near = { typed: p.name, hit }; S.modal = 'near'; S.err = ''; return render(); }
      }
    }
    const names = roster.map(p => p.name);
    if (names.length < 1) { S.err = L().needPlayers; return render(); }
    if (new Set(names.map(n => n.toLowerCase())).size < names.length) { S.err = L().dupNames; return render(); }
    const none = clash && roster[getsOf(roster).findIndex(g => !g.lands.length)];
    if (none) { S.err = L().allBlocked(none.name); return render(); }
    store.set('setup', s);
    launch(s, roster);
  }
  // Hämta det spelet behöver (oftast redan inläst) och dela ut frågorna
  async function launch(s, roster) {
    if (S.busy) return;
    const extra = s.mode === 'clash' ? (s.extra || []).filter(landOf) : [];
    const homes = [...new Set(roster.map(p => p.culture).filter(Boolean).concat(extra))], want = filesFor(s.mode, homes);
    const run = S.run = {};                     // går man därifrån avbryts starten (se go och setup)
    S.err = ''; S.from = S.screen;
    if (want.some(p => !Lib.ready(p))) { S.busy = true; render(); }
    const bad = await Lib.need(want);
    if (S.run !== run) return;
    S.busy = false;
    if (S.screen !== S.from) return render();   // man hann gå tillbaka medan frågorna hämtades
    // Ett valt hemland eller extra land som inte gick att hämta stoppar starten. Saknas något annat spelar vi med det som finns.
    const miss = bad.filter(p => homes.includes(p.culture));
    const stop = m => { S.screen = 'setup'; S.game = null; S.err = m; render(); };
    if (miss.length) return stop(L().noNetLand(miss.map(p => tx(p.name)).join(', ')));
    homes.forEach(c => { if (!landOn(landOf(c))) settings.lands[c] = true; });
    rebuild();
    const g = Engine.newGame({ mode: s.mode, players: roster, extra, types: settings.types, map: MAP, seen: seenIds() });
    if (!g.rounds.length) return stop(bad.length ? L().noNet : L().tooFew);
    g.team = !!s.team; g.setup = s;
    g.bank = Object.fromEntries(g.used.map(id => [id, MAP[id]]));
    store.set('seen', seenIds());
    await showArt(g); if (S.run !== run) return; if (S.screen !== S.from) return render();
    S.game = g; S.screen = 'game'; Sfx.round();
    render();
  }

  function doAnswer(correct) {
    const g = S.game;
    Engine.answer(g, bank(g), correct);
    correct ? Sfx.right() : Sfx.wrong();
    Sfx.buzz(correct ? [14, 60, 24] : [45, 35, 60]);
    g.last.quip = Math.floor(Math.random() * 1000);
    render();
  }

  // Hämta ett land och visa hur det går. getting: 1 = pågår, 2 = misslyckades
  function fetchLand(c) {
    const p = landOf(c), G = S.getting = S.getting || {}, show = () => { if (['lands', 'setup'].includes(S.screen)) S.modal ? resheet() : render(); };
    if (Lib.has(p) && Lib.ready(p)) return;
    G[c] = 1; show();
    Lib.need([p]).then(bad => {
      if (bad.length) { G[c] = 2; if (S.screen === 'setup') S.err = L().noNetLand(tx(p.name)); } else delete G[c];
      if (!landOn(p)) Lib.drop(p);
      show();
    });
    try { navigator.storage && navigator.storage.persist && navigator.storage.persist().catch(() => {}); } catch (e) {}
  }

  const acts = {
    go(to) { parts = []; S.trail = []; S.run = null; S.busy = false; if (S.screen === 'game') S.game = null; S.screen = to; S.err = ''; S.edit = null; S.exportText = ''; S.importOpen = false; render(); },
    // Statistikens sidor: varje steg in läggs på spåret, tillbaka går ett steg ut
    push(to, set) { S.trail.push({ screen: S.screen, tab: S.tab, who: S.who, duel: S.duel, y: scrollY }); parts = []; Object.assign(S, set); S.screen = to; render(); },
    lands() { S.find = ''; S.err = ''; acts.push('lands', {}); Lib.scan().then(() => { if (S.screen === 'lands') render(); }); },
    katalog() {
      KAT = null; S.kat = { src: '', cat: '', d: '', type: '', find: '', n: KAT_PAGE }; acts.push('katalog', {});
      Lib.all().then(({ packs, bad }) => { KAT = { items: Katalog.build(packs.concat([customPack()])), bad }; if (S.screen === 'katalog') render(); });
    },
    katOpen(key) { S.modal = 'kat:' + key; render(); },
    katSet(arg) {
      const [key, v] = arg.split(':'), k = S.kat;
      k[key] = v; k.n = KAT_PAGE; S.modal = null;
      if (k.cat && !katCats()[k.cat]) k.cat = '';      // Geografi finns till exempel inte i länderna
      render();
    },
    katClear() { S.kat = { src: '', cat: '', d: '', type: '', find: '', n: KAT_PAGE }; render(); },
    katMore(_, b) {
      const l = katHits(), from = S.kat.n; S.kat.n += KAT_PAGE;
      app.querySelector('.kqs').insertAdjacentHTML('beforeend', l.slice(from, S.kat.n).map(katItem).join('')); b.outerHTML = katMore(S.kat.n, l.length);
    },
    katUp() { scrollTo({ top: 0, behavior: still() ? 'auto' : 'smooth' }); },
    pop() { S.exportText = ''; const x = S.trail.pop(); if (!x) return acts.go('home'); const y = x.y; delete x.y; Object.assign(S, x); render(); scrollTo(0, y); },
    stats(tab) { acts.push('stats', { tab: tab || 'list' }); },
    tab(t) { S.tab = t; render(); },
    player(k) { acts.push('player', { who: k }); },
    duel(k) { acts.push('duel', { duel: k.split('\n') }); },
    only(v) { S.only = v === '1'; render(); },
    grp(k) { S.grp = S.grp.includes(k) ? S.grp.filter(x => x !== k) : S.grp.concat(k); render(); },
    suggest(_, el) { const a = Stats.build(hist()).by[S.who]; if (a) savePlayer(a.name, Object.assign({ off: !el.checked }, players().some(p => Stats.key(p.n) === a.key) ? {} : { t: a.last })); },
    rename() { const a = Stats.build(hist()).by[S.who]; S.ren = { from: a.name, v: a.name }; S.modal = 'rename'; render(); const b = document.getElementById('renBox'); b.focus(); b.select(); },
    renameDo() {
      const r = S.ren, to = Stats.clean(r.v), bad = m => { r.err = m; render(); };
      if (!to) return bad(L().needName);
      const other = Stats.key(to) !== Stats.key(r.from) && Stats.build(hist()).by[Stats.key(to)];
      if (!other) { r.to = to; return acts.mergeYes(); }
      if (!Stats.canMerge(hist(), r.from, to)) return bad(L().mergeNo(r.from, other.name));
      r.to = other.name; S.modal = 'merge'; render();
    },
    mergeYes() {
      const { from, to } = S.ren, kf = Stats.key(from), kt = Stats.key(to);
      const old = players().find(p => Stats.key(p.n) === kf) || {}, dst = players().find(p => Stats.key(p.n) === kt) || {};
      store.set('history', Stats.rename(hist(), from, to));
      store.set('players', players().filter(p => Stats.key(p.n) !== kf && Stats.key(p.n) !== kt).concat([{ n: to, t: Math.max(old.t || 0, dst.t || 0), cu: dst.cu || old.cu, bl: dst.bl || old.bl, off: kf === kt ? old.off : dst.off }]));
      S.setup.names = S.setup.names.map(n => Stats.key(n) === kf ? to : n);
      const all = S.setup.names; keepRows((n, i) => !n || all.findIndex(m => Stats.key(m) === Stats.key(n)) === i);
      store.set('setup', S.setup);
      const sw = k => k === kf ? kt : k;
      S.who = sw(S.who); S.grp = null; S.trail.forEach(x => { x.who = sw(x.who); if (x.duel) x.duel = x.duel.map(sw); });
      S.modal = null; S.ren = null; render(); toast(L().renamed);
    },
    // Sparad spelare: fyll raden man skriver i, annars första tomma, annars en ny rad
    usePlayer(n) {
      const s = S.setup, t = typing();
      let i = t && Stats.key(n).startsWith(t) ? S.row : s.names.findIndex(x => !x.trim());
      if (i < 0) { if (s.names.length >= 6) return; i = s.names.push('') - 1; }
      s.names[i] = n; S.row = -1; S.err = '';
      const p = players().find(p => p.n === n);
      if (p && landOf(p.cu)) (s.cults = s.cults || [])[i] = p.cu;
      (s.blocks = s.blocks || [])[i] = (p && p.bl) || [];
      render();
    },
    nearYes() { const x = S.near; S.setup.names = S.setup.names.map(n => Stats.key(n) === Stats.key(x.typed) ? x.hit : n); S.modal = null; startGame(); },
    nearNo() { S.nearOk.push(Stats.key(S.near.typed)); S.modal = null; startGame(); },
    lang(l) { settings.lang = l; saveSettings(); if (S.game && S.game.awards) S.game.awards = null; render(); },
    setup(mode) { S.trail = []; S.run = null; S.busy = false; S.row = -1; S.setup.mode = mode; S.screen = 'setup'; S.err = ''; render(); },
    team(v) { S.setup.team = v === '1'; S.err = ''; render(); },
    addPlayer() { if (S.setup.names.length < 6) S.setup.names.push(''); render(); const i = document.getElementById('pl' + (S.setup.names.length - 1)); if (i) i.focus(); },
    rmPlayer(i) { S.row = -1; keepRows((_, k) => k !== +i); render(); },
    start: startGame,
    adv() {
      const g = S.game;
      if (g.phase === 'result' && g.i + 1 >= Engine.round(g).qs.length && g.r + 1 >= g.rounds.length) { Engine.advance(g); Engine.advance(g); }
      else Engine.advance(g);
      const alone = g.phase === 'pass' && g.players.length === 1;   // bara en paus, ingen telefon som lämnas över
      ({ roundIntro: Sfx.round, pass: alone ? Sfx.round : Sfx.pass, roundEnd: Sfx.board, final: Sfx.win })[g.phase]?.();
      if (g.phase === 'pass' && !alone) Sfx.buzz([10, 110, 10]);
      if (g.phase === 'final') Sfx.buzz([20, 60, 20, 60, 90]);
      render();
    },
    clue() { const g = S.game; if (g.phase !== 'question' || S.lock) return; Engine.clue(g); Sfx.pass(); render(); },
    // Det valda svaret lyser till ett ögonblick innan facit visas
    pick(k, b) {
      const g = S.game; if (g.phase !== 'question' || S.lock) return;
      g.view.chosen = +k;
      if (still()) return doAnswer(!!g.view.opts[+k].ok);
      S.lock = true; b.classList.add('chosen');
      app.querySelectorAll('.opt').forEach(o => { if (o !== b) o.style.opacity = '.55'; });
      setTimeout(() => { S.lock = false; if (S.game === g && g.phase === 'question') doAnswer(!!g.view.opts[+k].ok); }, 340);
    },
    ord(ix) {
      const v = S.game.view; ix = +ix;
      const pos = v.picked.indexOf(ix);
      if (pos >= 0) v.picked.splice(pos); else v.picked.push(ix);
      render();
    },
    ordUndo() { S.game.view.picked.pop(); render(); },
    sound() { settings.sound = !settings.sound; Sfx.set(settings.sound); saveSettings(); if (settings.sound) { Sfx.tap(); Sfx.buzz(12); } render(); },
    menu() { S.modal = 'menu'; render(); },
    ordCheck() { const v = S.game.view; if (v.picked.length !== v.order.length) return; doAnswer(v.picked.every((x, k) => x === k)); },
    numReveal() { S.game.view.revealed = true; render(); },
    judge(v) { if (S.game.phase !== 'question') return; doAnswer(v === '1'); },
    quit() { S.modal = 'quit'; render(); },
    chipEdit() { S.chipEdit = !S.chipEdit; const c = document.getElementById('saved'); if (c) c.innerHTML = savedChips(); fitBoard(); },
    forgetAsk(n) { S.forget = n; S.modal = 'forget'; render(); },
    forgetYes() {
      const n = S.forget, k = Stats.key(n);
      store.set('history', Stats.forget(hist(), n));
      store.set('players', players().filter(p => Stats.key(p.n) !== k));
      S.setup.names = S.setup.names.map((x, i) => { if (Stats.key(x) !== k) return x; if (S.setup.blocks) S.setup.blocks[i] = []; return ''; }); store.set('setup', S.setup);
      S.forget = null; S.modal = null; S.grp = null; S.chipEdit = false;
      const was = S.screen === 'player'; if (was) { S.who = ''; S.trail = S.trail.filter(x => x.who !== k && !(x.duel && x.duel.includes(k))); }
      if (was || S.screen === 'duel') { const x = S.trail.pop(); if (x) { delete x.y; Object.assign(S, x); } else S.screen = 'home'; }
      render(); toast(L().forgotten);
    },
    cultOpen(arg) { S.find = ''; S.modal = 'cult:' + arg; render(); },
    cultPick(c) { const k = S.modal[5], i = +S.modal.slice(6); (k === 't' ? (S.setup.tcults = S.setup.tcults || []) : (S.setup.cults = S.setup.cults || []))[i] = c; S.modal = null; S.err = ''; if (c && !landOn(landOf(c))) settings.lands[c] = true, saveSettings(); render(); if (c) fetchLand(c); },
    blockOpen(key) { S.find = ''; S.modal = 'block:' + key; render(); },
    block(c) {
      const key = S.modal.slice(6), k = key[0] === 't' ? 'tblocks' : 'blocks', all = S.setup[k] = S.setup[k] || [], l = all[+key.slice(1)] || [];
      all[+key.slice(1)] = l.includes(c) ? l.filter(x => x !== c) : l.concat(c); S.err = ''; resheet();
    },
    extraOpen() { S.find = ''; S.modal = 'extra'; render(); },
    extra(c) {
      const s = S.setup, on = !s.extra.includes(c); s.extra = on ? s.extra.concat(c) : s.extra.filter(x => x !== c); S.err = '';
      if (on && !landOn(landOf(c))) { settings.lands[c] = true; saveSettings(); }
      resheet(); if (on) fetchLand(c);
    },
    modalClose(_, b, e) { if (b.classList.contains('modal') && e.target.closest('[data-stop]')) return; S.modal = null; render(); },
    quitYes() { S.modal = null; S.game = null; store.set('game', null); S.screen = 'home'; render(); },
    reload() { location.reload(); },
    async resume() {
      const g = store.get('game', null); if (!g) return render();
      if (!g.bank) {
        // Spel som startades före version 20 sparade bara frågornas id. Leta upp dem i alla paket.
        await Lib.need(g.mode === 'clash' ? cultures() : Lib.by('bas').concat(extras));
        const packs = Lib.packs().concat([customPack()]), all = Engine.pool(packs, Object.fromEntries(packs.map(p => [p.id, true]))), al = Engine.aliases(packs), n = g.players.length;
        g.rounds.forEach((r, k) => {
          r.qs = r.qs.map(id => al[id] || id);
          // Saknas en fråga tas hela varvet bort, så att alla får lika många. Det som redan är spelat rörs inte.
          const from = k > g.r ? 0 : k < g.r ? r.qs.length : Math.ceil((g.i + 1) / n) * n;
          for (let i = r.qs.length - n; i >= from; i -= n) if (r.qs.slice(i, i + n).some(id => !all[id])) r.qs.splice(i, n);
        });
        g.rounds = g.rounds.filter((r, k) => k <= g.r || r.qs.length);
        g.bank = Object.fromEntries(g.rounds.flatMap(r => r.qs).filter(id => all[id]).map(id => [id, all[id]]));
      }
      const mg = Engine.modernGame(g), was = S.screen;
      await showArt(mg); if (S.screen !== was) return;   // man hann gå någon annanstans
      // "Spela igen" gäller det här spelet, även om man hunnit titta på ett annat läge eller ändra namn innan man fortsatte
      if (mg.setup) S.setup = mg.setup;
      S.game = mg; S.screen = 'game'; S.modal = null; render();
    },
    again() { S.game = null; startGame(); },
    pack(id, el) {
      const next = Object.assign({}, settings.packs, { [id]: el.checked });
      const n = { base: 1, custom: customPack().questions.some(Engine.valid) };
      if (!Object.keys(next).some(k => next[k] && (k in n ? n[k] : META[k]))) { S.err = L().needPack; return render(); }
      settings.packs = next; S.err = ''; saveSettings(); render(); warm();
    },
    cat(arg, b) {
      const [mode, c] = arg.split(':'), clash = mode === 'clash', k = clash ? 'landCats' : 'cats';
      const next = Object.assign({}, settings[k], { [c]: !catOn(c, clash) });
      if (!catsIn(clash).some(x => next[x] !== false)) return toast(L().needCat);
      settings[k] = next; saveSettings();
      // I arket ändras bara knappen, så att det inte glider in igen
      if (S.modal) b.setAttribute('aria-pressed', next[c]); else render();
      if (!clash) warm();
    },
    catsOpen(v) { S.catFor = v; S.modal = 'cats'; render(); },
    land(c, el) { settings.lands[c] = el.checked; saveSettings(); S.err = ''; if (!el.checked) S.setup.extra = (S.setup.extra || []).filter(x => x !== c); if (el.checked) fetchLand(c); else { delete (S.getting || {})[c]; Lib.drop(landOf(c)).then(render); } },
    landsAll() { cultures().forEach(p => { settings.lands[p.culture] = true; }); saveSettings(); cultures().filter(p => !Lib.has(p)).forEach(p => fetchLand(p.culture)); render(); },
    reportsOpen() {
      acts.push('reports', {});
      // Vilka som är rättade står i paketen, och de är inte inlästa förrän ett spel har startat
      if (reports().length) Lib.all().then(({ packs }) => { ALIAS = Engine.aliases(packs); if (S.screen === 'reports') render(); });
    },
    repOpen() { S.rep = { r: '', c: '' }; S.modal = 'rep'; render(); },
    // Ändra bara knapparna, så att arket inte glider in igen
    repWhy(k, b) { S.rep.r = k; b.parentNode.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === b)); app.querySelector('[data-act=repSave]').disabled = false; },
    repSave() {
      const g = S.game, q = Engine.currentQ(g, bank(g)); if (!S.rep.r) return;
      const ans = q.type === 'order' ? q.items.map(i => sv(i.x)).join(' < ') : `${sv(q.a)}${q.unit ? ' ' + sv(q.unit) : ''}`;
      store.set('reports', reports().filter(r => r.id !== q.id).concat({ id: q.id, r: S.rep.r, c: S.rep.c.trim(), t: Date.now(), q: sv(q.q), a: ans }));
      S.modal = null; S.rep = null; render(); toast(L().repSaved);
    },
    repUndo() { const q = Engine.currentQ(S.game, bank(S.game)); store.set('reports', reports().filter(r => r.id !== q.id)); render(); toast(L().repGone); },
    repDel(i) { const l = reports(); l.splice(+i, 1); store.set('reports', l); S.exportText = ''; render(); toast(L().repGone); },
    repCopy() {
      const txt = `Nightcap ${window.NC_VERSION}, ${L().reports}\n\n` + reports().map(r => `${r.id}\n${r.q}\n= ${r.a}\n${I18N.sv.why[r.r]}${r.c ? ': ' + r.c : ''}`).join('\n\n');
      S.exportText = txt; render();
      const box = document.getElementById('exportBox'); if (box) { box.focus(); box.select(); }
      try { navigator.clipboard.writeText(txt).then(() => toast(L().repCopied), () => {}); } catch (e) {}
    },
    theme(id) { settings.theme = id; saveSettings(); render(); },
    qtype(t, el) {
      const next = Object.assign({}, settings.types, { [t]: el.checked });
      if (!Engine.TYPES.some(k => next[k])) { S.err = L().needType; return render(); }
      settings.types = next; S.err = ''; saveSettings(); render();
    },
    statsReset() { S.modal = 'reset'; render(); },
    statsResetYes() { store.set('history', []); S.modal = null; render(); },
    resetSeen() { store.set('seen', []); toast(L().seenReset); },
    editNew() { S.edit = blankEdit(); S.err = ''; render(); },
    editOpen(i) { S.edit = toEdit(store.get('custom', [])[+i], +i); S.err = ''; render(); },
    editCancel() { S.edit = null; S.err = ''; render(); },
    editType(t) { S.edit.type = t; render(); },
    editD(d) { S.edit.d = +d; render(); },
    editSave() {
      const q = fromEdit(S.edit);
      if (!q) { S.err = L().fillAll; return render(); }
      const list = store.get('custom', []);
      if (S.edit.idx >= 0) list[S.edit.idx] = keepEn(q, list[S.edit.idx]); else list.push(q);
      store.set('custom', list);
      settings.packs.custom = true; saveSettings();
      S.edit = null; S.err = ''; render(); toast(L().saved);
    },
    editDel(i) { const list = store.get('custom', []); list.splice(+i, 1); store.set('custom', list); render(); },
    exportQ() {
      const txt = JSON.stringify(store.get('custom', []), null, 1);
      S.exportText = txt; render();
      const box = document.getElementById('exportBox'); if (box) { box.focus(); box.select(); }
      try { navigator.clipboard.writeText(txt).then(() => toast(L().copied), () => {}); } catch (e) {}
    },
    importToggle() { S.importOpen = !S.importOpen; S.err = ''; render(); },
    importDo() {
      const box = document.getElementById('importBox');
      try {
        let arr = JSON.parse(box.value);
        if (!Array.isArray(arr)) arr = arr && Array.isArray(arr.questions) ? arr.questions : [];
        const good = arr.map(Engine.modern).filter(Engine.valid);
        if (!good.length) throw 0;
        store.set('custom', store.get('custom', []).concat(good));
        settings.packs.custom = true; saveSettings();
        S.importOpen = false; S.err = ''; render(); toast(good.length + ' ' + L().imported);
      } catch (e) { S.err = L().badImport; render(); }
    }
  };

  // ---------- Bakåtknappen ----------
  // Varje steg in i appen (sida, statistiksida, dialog, redigering) är ett steg i webbläsarens historik.
  // Då går telefonens bakåtknapp ett steg tillbaka i taget och stänger appen bara från startsidan.
  // sync() körs efter varje ändring på skärmen och ser till att historiken är lika djup som appen.
  const START = { home: 0, game: 6 };      // ett pågående spel har extra steg, så att flera bakåttryck i rad inte råkar stänga appen
  const NAV = { at: 0, moving: false, back: false, timer: 0 };
  function depth() {
    const root = S.trail.length ? S.trail[0].screen : S.screen;
    const base = root === 'game' && !(S.game && S.game.phase !== 'final') ? 1 : root in START ? START[root] : 1;
    return base + S.trail.length + (S.edit ? 1 : 0) + (S.modal ? 1 : 0);
  }
  function sync() {
    if (NAV.moving) return;
    const want = depth();
    try {
      // Nya steg läggs aldrig till av själva bakåttrycket: webbläsaren hoppar över steg som ingen tryckt fram
      while (NAV.at < want && !NAV.back) history.pushState({ nc: ++NAV.at }, '');
      // Klockan är bara en reserv om svaret aldrig kommer. Det får bara finnas en, annars stänger den förra av väntan för tidigt
      // och vårt eget hopp ser ut som ett tryck på Back.
      if (NAV.at > want) { NAV.moving = true; history.go(want - NAV.at); clearTimeout(NAV.timer); NAV.timer = setTimeout(() => { NAV.moving = false; }, 1500); }
    } catch (e) { NAV.moving = false; }
  }
  // Ett steg bakåt, precis som knapparna på skärmen
  function stepBack() {
    if (S.modal) { S.modal = null; return render(); }
    if (S.edit) return acts.editCancel();
    if (S.screen === 'game' && S.game) return S.game.phase === 'final' ? acts.go('home') : acts.quit();
    if (S.trail.length) return acts.pop();
    if (S.screen !== 'home') acts.go('home');
  }
  addEventListener('popstate', e => {
    const to = (e.state && e.state.nc) || 0, steps = NAV.at - to;
    NAV.at = to;
    if (NAV.moving) { NAV.moving = false; return sync(); }
    NAV.back = true;
    for (let k = 0; k < steps; k++) stepBack();
    sync();
    NAV.back = false;
  });

  // Ingen långtrycksmeny utom i inmatningsfält
  document.addEventListener('contextmenu', e => { if (!e.target.closest('input,textarea,select')) e.preventDefault(); });
  // Känsla i varje tryck: ett mjukt träknack och en kort vibration. På click och inte pointerdown, för först då vet
  // man att det blev ett tryck och inte början på en scroll. En strömbrytare ger två click (raden och rutan), rutan räknas.
  // Ligger före lyssnaren som utför trycket, så att knacket kommer först och knappen finns kvar.
  app.addEventListener('click', e => {
    const b = e.target.closest('button,.toggle');
    if (!b || (b.matches('.toggle') && e.target.tagName !== 'INPUT')) return;
    if (b.closest('.opts.locked')) return;
    Sfx.tap(b.classList.contains('btn') && !b.classList.contains('ghost') ? 1 : 0); Sfx.buzz(8);
  });
  // Behåll fokus i namnfältet när man trycker på ett förslag, annars hinner tangentbordet flytta knappen
  app.addEventListener('mousedown', e => { if (e.target.closest('#saved .chip')) e.preventDefault(); });
  // Ett dubbeltryck är ett tryck. Annars landar det andra trycket på nästa skärm, där samma ställe kan vara ett svar.
  // Bara "Ångra" får tryckas flera gånger i snabb följd. Tangentbord och hjälpmedel (detail 0) berörs inte.
  const TWICE = 500, FINGER = 30;
  let tapped = { t: -TWICE, x: 0, y: 0 };
  function twice(e, act) {
    if (!e.detail || act === 'ordUndo') return false;
    if (e.timeStamp - tapped.t < TWICE && Math.hypot(e.clientX - tapped.x, e.clientY - tapped.y) < FINGER) return true;
    tapped = { t: e.timeStamp, x: e.clientX, y: e.clientY };
    return false;
  }
  app.addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (!b || b.tagName === 'INPUT') return;
    const act = b.dataset.act, f = acts[act];
    if (f && !twice(e, act)) f(b.dataset.arg, b, e);
  });
  app.addEventListener('change', e => {
    const b = e.target.closest('input[type=checkbox][data-act]');
    if (b && acts[b.dataset.act]) acts[b.dataset.act](b.dataset.arg, b, e);
  });
  app.addEventListener('input', e => {
    const el = e.target, k = el.dataset.inp;
    if (k === 'name') { S.setup.names[+el.dataset.i] = el.value; S.row = +el.dataset.i; const c = document.getElementById('saved'); if (c) c.innerHTML = savedChips(); fitBoard(); }
    if (k === 'ren') S.ren.v = el.value;
    if (k === 'team') S.setup.teams[+el.dataset.i] = el.value;
    if (k === 'cult') { (S.setup.cults = S.setup.cults || [])[+el.dataset.i] = el.value; render(); }
    if (k === 'tcult') { (S.setup.tcults = S.setup.tcults || [])[+el.dataset.i] = el.value; render(); }
    if (k === 'edit') S.edit[el.dataset.k] = el.value;
    if (k === 'rep') S.rep.c = el.value;
    if (k === 'find') {
      S.find = el.value;
      // Byt bara listan, så att tangentbordet stannar kvar
      const a = document.getElementById('landList'); if (a && !S.modal) a.innerHTML = landList();
      if (S.modal) resheet();
    }
    if (k === 'kat') { S.kat.find = el.value; S.kat.n = KAT_PAGE; document.getElementById('katList').innerHTML = katList(); fitBoard(); }
  });
  app.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.dataset.inp === 'ren') { e.preventDefault(); acts.renameDo(); }
    const rad = { name: 'pl', team: 'team' }[e.target.dataset.inp];
    if (e.key === 'Enter' && rad) { e.preventDefault(); const nx = document.getElementById(rad + (+e.target.dataset.i + 1)); if (nx) nx.focus(); else startGame(); }
  });

  // ---------- Start (överlever omladdning vid ny version) ----------
  const hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot) hot.snapshot(() => JSON.parse(JSON.stringify({ S: Object.assign({}, S, { modal: null, exportText: '' }) })));
  Sfx.set(settings.sound);
  function boot(d) {
    migrate();
    if (d && d.S && d.S.screen) S = Object.assign(S, d.S);
    // Efter en omladdning ligger de gamla stegen kvar i historiken
    try { history.scrollRestoration = 'manual'; NAV.at = (history.state && history.state.nc) || 0; if (location.hash === '#game') history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    S.busy = false; S.getting = null;
    render();
    Lib.scan().then(warm);
  }
  if (hot && hot.ready) hot.ready(boot); else boot(hot && hot.data || {});

  // ---------- Uppdatering: kolla efter ny version, visa hur långt hämtningen har kommit och ladda om själv på startsidan ----------
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    const sw = navigator.serviceWorker, had = !!sw.controller; let vila = 10e3, igen;
    const visa = u => { S.upd = u; const e = document.querySelector('.ver'); if (e) e.innerHTML = verRow(); };
    // register() får vänta tills en pågående hämtning är klar, så den används bara första gången
    const reg = async () => { const r = await sw.getRegistration() || await sw.register('sw.js', { updateViaCache: 'none' }); r.onupdatefound = () => folj(r.installing); folj(r.installing); return r; };
    const check = () => { clearTimeout(igen); reg().then(r => r.update()).catch(() => {}); };
    // Avbryts hämtningen ligger det som har kommit kvar på telefonen. Vi fortsätter när nätet är tillbaka, och provar annars igen, lite mer sällan för varje gång.
    const folj = w => {
      if (!w || w.nc) return; w.nc = true;
      w.addEventListener('statechange', () => {
        if (w.state !== 'redundant' || S.newVer) return;
        if (S.upd && S.upd.full) return;         // telefonen är full: vi provar igen nästa gång appen öppnas
        if (S.upd) visa(Object.assign({}, S.upd, { wait: true }));
        clearTimeout(igen); igen = setTimeout(check, vila); vila = Math.min(vila * 2, 6e5);
      });
    };
    reg().catch(() => {});                       // vid varje start frågar sw.js själv om det finns en ny version
    window.addEventListener('online', check);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
    setInterval(check, 30 * 60 * 1000);
    if (had) sw.addEventListener('message', e => { if (e.data && e.data.nc === 'hamtar') visa({ v: e.data.v, p: e.data.p, full: e.data.full }); });
    sw.addEventListener('controllerchange', () => {
      if (!had) return;
      S.upd = null;
      if (S.screen === 'home' && !S.modal) location.reload(); else { S.newVer = true; if (S.screen === 'home') render(); }
    });
  }
}
