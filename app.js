// GRÄNSSNITT – skärmar, knappar och animationer. Reglerna finns i engine.js.
{
  const app = document.getElementById('app');
  // Filer med addTo lägger sina frågor i ett befintligt paket (t.ex. grundspelet)
  {
    const P = window.QUIZ_PACKS || [];
    for (const x of P.filter(p => p.addTo)) { const t = P.find(p => p.id === x.addTo && !p.addTo); if (t) t.questions = t.questions.concat(x.questions); }
    window.QUIZ_PACKS = P.filter(p => !p.addTo);
  }
  const store = {
    get(k, d) { try { const v = localStorage.getItem('qor.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('qor.' + k, JSON.stringify(v)); } catch (e) {} }
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rnd = a => a[Math.floor(Math.random() * a.length)];

  const DEF = { sound: true, lang: 'sv', types: { classic: true, order: true, number: true, compare: true }, packs: { base: true, oceanic: true, custom: true }, theme: 'oceanic' };
  const saved = store.get('settings', {});
  const settings = Object.assign({}, DEF, saved, { types: Object.assign({}, DEF.types, saved.types), packs: Object.assign({}, DEF.packs, saved.packs) });
  const saveSettings = () => store.set('settings', settings);

  let S = {
    screen: 'home', game: null, modal: null, edit: null, importOpen: false, err: '',
    setup: store.get('setup', { mode: 'evening', team: false, names: ['', ''], teams: ['', ''] })
  };

  const L = () => I18N[settings.lang];
  const tx = t => esc(Engine.text(t, settings.lang));
  const fmt = (n, yr) => new Intl.NumberFormat(settings.lang === 'sv' ? 'sv-SE' : 'en-GB', { maximumFractionDigits: 2, useGrouping: !yr }).format(n);
  // Årtal ska skrivas utan tusentalsavgränsare (1997, inte 1 997)
  const isYear = q => !tx(q.unit) && Number.isInteger(q.a) && q.a >= 1000 && q.a <= 2100;

  // ---------- Paket och frågor ----------
  const customPack = () => ({ id: 'custom', name: [I18N.sv.myPack, I18N.en.myPack], desc: [I18N.sv.myPackDesc, I18N.en.myPackDesc], questions: store.get('custom', []) });
  const allPacks = () => (window.QUIZ_PACKS || []).filter(p => !p.culture).concat([customPack()]);
  // Pilot: bara dessa länder kan väljas. Övriga landspaket (de, us, it) ligger kvar i repot men är dolda tills de behövs.
  const PILOT = ['se', 'au', 'fi', 'il'];
  const cultures = () => (window.QUIZ_PACKS || []).filter(p => p.culture && PILOT.includes(p.culture));
  let MAP = {};
  const rebuild = () => { MAP = Engine.pool(allPacks().concat(cultures()), Object.assign({}, settings.packs, ...cultures().map(p => ({ [p.id]: true })))); };
  const packById = id => allPacks().concat(cultures()).find(p => p.id === id);

  // Culture Clash har eget, neutralt utseende: paketteman (t.ex. Oceanic) hör bara hemma i de vanliga lägena
  const neutral = () => (S.game && S.game.mode === 'clash' && S.screen === 'game') || (S.screen === 'setup' && S.setup.mode === 'clash');
  // Lugn stil: alla spel delar samma utseende. Land och paket ger bara en mjuk ton (--tone) i en gradient överst.
  const TONE = { se: '#e0c36a', au: '#6fb3a8', fi: '#8db3dc', il: '#aab9e8', de: '#cf8a86', us: '#7f96d6', it: '#7fb394', oceanic: '#6fb3b0' };
  function applyTheme() {
    const p = neutral() ? (clashPack() || null) : (window.QUIZ_PACKS || []).find(p => p.id === settings.theme && p.theme && settings.packs[p.id]);
    const r = document.documentElement.style;
    const t = p && (TONE[p.culture] || TONE[p.id]);
    if (t) r.setProperty('--tone', t); else r.removeProperty('--tone');
    document.body.className = p && p.culture ? 'cc' : p ? 'tinted' : '';
    document.documentElement.lang = settings.lang;
  }
  // Culture Clash: varje fråga får sin kulturs färger (flaggan som tema)
  const clashPack = () => { const g = S.game; if (!g || g.mode !== 'clash' || S.screen !== 'game' || !g.rounds[g.r]) return null; const q = Engine.currentQ(g, MAP); const pk = q && packById(q.pack); return pk && pk.culture ? pk : null; };
  const themePack = () => neutral() ? null : (window.QUIZ_PACKS || []).find(p => p.id === settings.theme && p.theme && settings.packs[p.id]);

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

  // Pixelikoner (kategori) och flaggor (kultur), ritade som små SVG:er så att de funkar överallt
  const PIX = {
    geo: ['....####....', '..##.##.##..', '.#..#..#..#.', '.#..#..#..#.', '############', '.#..#..#..#.', '.#..#..#..#.', '..##.##.##..', '....####....'],
    hist: ['############', '.##########.', '..#.#..#.#..', '..#.#..#.#..', '..#.#..#.#..', '..#.#..#.#..', '..#.#..#.#..', '.##########.', '############'],
    sci: ['....####....', '....#..#....', '....#..#....', '...#....#...', '..#......#..', '.#..####..#.', '.#.######.#.', '.#.######.#.', '..########..'],
    nat: ['.....##.....', '...######...', '..########..', '.##########.', '..########..', '.##########.', '############', '.....##.....', '.....##.....'],
    food: ['..########..', '.##########.', '############', '............', '############', '############', '............', '############', '.##########.'],
    film: ['############', '#.##.##.##.#', '############', '#..........#', '#..........#', '#..........#', '############', '#.##.##.##.#', '############'],
    music: ['....######..', '....######..', '....#....#..', '....#....#..', '....#....#..', '..###..###..', '.####.####..', '..##...##...'],
    sport: ['.##########.', '.#.######.#.', '###.####.###', '###.####.###', '.#..####..#.', '..#.####.#..', '....####....', '.....##.....', '...######...'],
    tech: ['...######...', '..#......#..', '.#........#.', '.#........#.', '.#........#.', '..#......#..', '...#....#...', '...######...', '...######...', '....####....'],
    lang: ['############', '#..........#', '#..........#', '#..........#', '############', '...##.......', '..##........', '.##.........'],
    misc: ['.....##.....', '.....##.....', '....####....', '############', '.##########.', '..########..', '..########..', '.####..####.', '.##......##.']
  };
  const catIcon = c => PIX[c] ? `<img class="ic" src="img/cat-${c}.webp" alt="" width="30" height="30" onerror="this.remove()">` : '';
  const star = (cx, cy, r, f) => { const pts = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .42 : r; pts.push((cx + rr * Math.cos(a)).toFixed(2) + ',' + (cy + rr * Math.sin(a)).toFixed(2)); } return `<polygon points="${pts.join(' ')}" fill="${f}"/>`; };
  const FLAGS = {
    se: '<rect width="24" height="16" fill="#006AA7"/><rect x="7" width="3.5" height="16" fill="#FECC00"/><rect y="6.25" width="24" height="3.5" fill="#FECC00"/>',
    fi: '<rect width="24" height="16" fill="#fff"/><rect x="6.5" width="4" height="16" fill="#003580"/><rect y="6" width="24" height="4" fill="#003580"/>',
    il: '<rect width="24" height="16" fill="#fff"/><rect y="1.5" width="24" height="2.4" fill="#0038B8"/><rect y="12.1" width="24" height="2.4" fill="#0038B8"/><g fill="none" stroke="#0038B8" stroke-width=".9"><polygon points="12,4.6 15.2,10.2 8.8,10.2"/><polygon points="12,11.4 8.8,5.8 15.2,5.8"/></g>',
    de: '<rect width="24" height="5.34" fill="#000"/><rect y="5.33" width="24" height="5.34" fill="#DD0000"/><rect y="10.66" width="24" height="5.34" fill="#FFCE00"/>',
    it: '<rect width="8" height="16" fill="#009246"/><rect x="8" width="8" height="16" fill="#fff"/><rect x="16" width="8" height="16" fill="#CE2B37"/>',
    us: '<rect width="24" height="16" fill="#fff"/>' + [0, 2, 4, 6, 8, 10, 12].map(k => `<rect y="${(k * 16 / 13).toFixed(2)}" width="24" height="${(16 / 13).toFixed(2)}" fill="#B22234"/>`).join('') + '<rect width="10.5" height="8.6" fill="#3C3B6E"/>' + [1, 2, 3, 4].map(r => [1, 2, 3, 4, 5].map(c => `<circle cx="${(c * 1.75).toFixed(2)}" cy="${(r * 1.7).toFixed(2)}" r=".45" fill="#fff"/>`).join('')).join(''),
    au: '<rect width="24" height="16" fill="#00247D"/><g stroke="#fff" stroke-width="1.8"><path d="M0 0L12 8M12 0L0 8"/></g><g stroke="#CF142B" stroke-width=".8"><path d="M0 0L12 8M12 0L0 8"/></g><path d="M6 0v8M0 4h12" stroke="#fff" stroke-width="3"/><path d="M6 0v8M0 4h12" stroke="#CF142B" stroke-width="1.6"/>' + star(6, 12.2, 2.6, '#fff') + star(18, 3.2, 1.2, '#fff') + star(14.6, 7, 1.2, '#fff') + star(21.2, 7, 1.2, '#fff') + star(18, 13, 1.2, '#fff') + star(19.4, 8.4, .7, '#fff')
  };
  const flag = c => FLAGS[c] ? `<svg class="flag" viewBox="0 0 24 16" width="26" height="17" aria-hidden="true"><g>${FLAGS[c]}</g><rect width="24" height="16" fill="none" stroke="#000" stroke-opacity=".5"/></svg>` : '';
  const modeName = m => m === 'quick' ? L().quick : m === 'clash' ? L().clash : L().evening;
  // ---------- Små byggbitar ----------
  const langSw = (sm) => `<div class="lang${sm ? ' sm' : ''}" role="group" aria-label="${L().lang}">${['sv', 'en'].map(l => `<button data-act="lang" data-arg="${l}" class="${settings.lang === l ? 'on' : ''}">${l.toUpperCase()}</button>`).join('')}</div>`;
  const SPK = on => `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/>${on ? '<path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' : '<path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'}</svg>`;
  const muteBtn = () => `<button class="btn ghost icon mute" data-act="sound" aria-label="${settings.sound ? L().soundOff : L().soundOn}" aria-pressed="${!settings.sound}">${SPK(settings.sound)}</button>`;
  const backBtn = (to = 'home') => `<button class="btn ghost icon" data-act="go" data-arg="${to}" aria-label="${L().back}">&#8592;</button>`;
  const diff = d => `<span class="diff" aria-label="${d} ${L().points}">${[1, 2, 3].map(k => `<b class="${k <= d ? 'on' : ''}"></b>`).join('')}<span>&nbsp;${d} ${d === 1 ? L().pt : L().pts}</span></span>`;
  const GLYPH = { classic: '?', order: '1 2 3', number: '#', compare: 'vs', mixed: '%' };
  // Rundans symbol: tunn ring med tecken.
  const typeIcon = t => `<div class="glyph" data-t="${t}"><span>${GLYPH[t]}</span></div>`;
  // Märke vid titlar och utmärkelser: tunn ring med fyrspetsig stjärna
  const badge = () => `<span class="badge"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 2c.9 5.800 4.200 9.100 10 10-5.800.9-9.100 4.200-10 10-.9-5.800-4.200-9.100-10-10 5.800-.9 9.100-4.200 10-10Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg></span>`;
  // Landsikon: egen bild img/land-<kod>.webp om den finns, annars flaggan
  const cultIcon = (c, cls) => { const fb = `<span class="${cls} fb">${flag(c)}</span>`; return `<img class="${cls}" src="img/med-${c}.webp" alt="" onerror="if(!this.dataset.l){this.dataset.l=1;this.classList.add('line');this.src='img/land-${c}.webp'}else{this.outerHTML=this.dataset.fb}" data-fb="${esc(fb)}">`; };
  const crown = `<svg class="crown" viewBox="0 0 64 44" aria-hidden="true"><path d="M4 40 L2 10 L18 22 L32 2 L46 22 L62 10 L60 40 Z" fill="var(--c)" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><circle cx="32" cy="28" r="4" fill="var(--a)"/></svg>`;

  // Namn ovanför pallsteg: stora, men krymper lite om ett enda långt ord inte får plats
  function fitPlates() {
    const run = () => document.querySelectorAll('.pnm').forEach(el => {
      let fs = 22; el.style.fontSize = fs + 'px';
      while (el.scrollWidth > el.clientWidth + 1 && fs > 14) { fs -= .5; el.style.fontSize = fs + 'px'; }
      if (el.scrollWidth > el.clientWidth + 1) el.style.overflowWrap = 'anywhere';
    });
    run(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(run);
  }

  // ---------- Skärmar ----------
  const screens = {};

  screens.home = () => {
    const tp = themePack();
    return `<div class="top"><span class="sp"></span>${muteBtn()}${langSw()}</div>
    <div class="logo"><h1><img src="img/logo-nightcap.webp" alt="Nightcap" width="1000" height="387"></h1><p>${L().tagline}</p>${tp ? `<span class="packtag">${tx(tp.name)}</span>` : ''}</div>
    <div class="menu">
      ${S.newVer ? `<button class="btn okb" data-act="reload"><span class="stack">${L().updateAvail}<small>${L().updateTap}</small></span><span aria-hidden="true">&#8635;</span></button>` : ''}
      ${store.get('game', null) ? `<button class="btn okb" data-act="resume"><span class="stack">${L().resume}<small>${esc(store.get('game').players.map(p => p.name + ' ' + p.score).join(', '))}</small></span><span aria-hidden="true">&#8635;</span></button>` : ''}
      <button class="btn" data-act="setup" data-arg="evening"><span class="stack">${L().evening}<small>${L().eveningSub}</small></span></button>
      <button class="btn b" data-act="setup" data-arg="quick"><span class="stack">${L().quick}<small>${L().quickSub}</small></span></button>
      ${cultures().length ? `<button class="btn t" data-act="setup" data-arg="clash"><span class="stack">${L().clash}<small>${L().clashSub}</small></span></button>` : ''}
      <div class="row"><button class="btn ghost" data-act="go" data-arg="stats">${L().stats}</button><button class="btn ghost" data-act="go" data-arg="custom">${L().custom}</button><button class="btn ghost" data-act="go" data-arg="settings">${L().settings}</button></div>
      <p class="ver">${L().version} ${window.NC_VERSION || '?'}</p>
    </div>`;
  };

  screens.setup = () => {
    const s = S.setup;
    const clash = s.mode === 'clash';
    if (!s.cults) s.cults = []; if (!s.tcults) s.tcults = [];
    s.cults = s.cults.map(c => PILOT.includes(c) ? c : ''); s.tcults = s.tcults.map(c => PILOT.includes(c) ? c : '');
    const cultSel = (i, team) => {
      if (!clash) return '';
      const c = (team ? s.tcults : s.cults)[i] || '';
      const pk = c && cultures().find(p => p.culture === c);
      return `<button type="button" class="cultbtn${c ? ' set' : ''}" data-act="cultOpen" data-arg="${team ? 't' : 'p'}${i}" aria-haspopup="listbox" aria-label="${L().homeCult}"><span class="flagbox">${c ? flag(c) : '<i class="noflag"></i>'}</span><span class="cn">${pk ? tx(pk.name) : L().noCult}</span><svg class="chev" viewBox="0 0 12 8" width="12" height="8" aria-hidden="true"><path d="M1 1.500 6 6.500 11 1.500" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
    };
    const list = s.team
      ? s.teams.map((n, i) => `<div class="prow${clash ? ' cl' : ''}"><span class="dot" style="color:${Engine.COLORS[i]}"></span><input type="text" id="team${i}" data-inp="team" data-i="${i}" value="${esc(n)}" placeholder="${i ? L().teamB : L().teamA}" maxlength="18" autocomplete="off">${cultSel(i, 1)}</div>`).join('')
      : s.names.map((n, i) => `<div class="prow${clash ? ' cl' : ''}"><span class="dot" style="color:${Engine.COLORS[i]}"></span><input type="text" id="pl${i}" data-inp="name" data-i="${i}" value="${esc(n)}" placeholder="${L().namePh} ${i + 1}" maxlength="18" autocomplete="off">${cultSel(i)}${s.names.length > 1 ? `<button class="btn ghost icon" data-act="rmPlayer" data-arg="${i}" aria-label="${L().del}">&times;</button>` : ''}</div>`).join('');
    return `<div class="top">${backBtn()}<h2 class="sp" style="font-size:24px">${L().who}</h2>${muteBtn()}</div>
    <div class="pill" style="align-self:flex-start">${modeName(s.mode)}</div>
    <div class="seg"><button data-act="team" data-arg="0" class="${s.team ? '' : 'on'}">${L().players}</button><button data-act="team" data-arg="1" class="${s.team ? 'on' : ''}">${L().teams}</button></div>
    <div class="card plist">${list}
      ${!s.team && s.names.length < 6 ? `<button class="btn ghost" data-act="addPlayer">+ ${L().addPlayer}</button>` : ''}
      <p class="hint">${clash ? L().clashHint : s.team ? '' : L().soloHint}</p>
    </div>
    <p class="err" role="alert">${esc(S.err)}</p>
    <button class="btn" data-act="start" style="margin-top:auto">${L().start}</button>`;
  };

  screens.settings = () => {
    const counts = {};
    allPacks().forEach(p => { counts[p.id] = p.questions.filter(Engine.valid).length; });
    rebuild();
    const byType = Engine.countByType(MAP);
    const themed = (window.QUIZ_PACKS || []).filter(p => p.theme && settings.packs[p.id]);
    return `<div class="top">${backBtn()}<h2 class="sp" style="font-size:24px">${L().settings}</h2></div>
    <div class="card"><p class="lbl">${L().lang}</p>${langSw()}</div>
    <div class="card"><p class="lbl">${L().packs}</p>
      ${allPacks().map(p => `<label class="toggle"><span class="txt">${tx(p.name)}${p.theme ? `<span class="sw">${['a', 'b', 'c'].map(k => `<i style="background:${p.theme[k]}"></i>`).join('')}</span>` : ''}<small>${tx(p.desc)} · ${counts[p.id]} ${L().qcount}</small></span><input type="checkbox" data-act="pack" data-arg="${p.id}" ${settings.packs[p.id] ? 'checked' : ''}></label>`).join('')}
    </div>
    ${themed.length ? `<div class="card"><p class="lbl">${L().themeFrom}</p><div class="seg"><button data-act="theme" data-arg="base" class="${themePack() ? '' : 'on'}">Nightcap</button>${themed.map(p => `<button data-act="theme" data-arg="${p.id}" class="${settings.theme === p.id ? 'on' : ''}">${tx(p.name)}</button>`).join('')}</div></div>` : ''}
    <div class="card"><p class="lbl">${L().qtypes}</p>
      ${Engine.TYPES.map(t => `<label class="toggle"><span class="txt">${L().types[t]}<small>${byType[t]} ${L().qcount}</small></span><input type="checkbox" data-act="qtype" data-arg="${t}" ${settings.types[t] ? 'checked' : ''}></label>`).join('')}
    </div>
    <p class="err" role="alert">${esc(S.err)}</p>
    <button class="btn ghost" data-act="resetSeen">${L().resetSeen}</button>`;
  };

  // ----- Spelet -----
  function hud(g) {
    const rd = Engine.round(g);
    const total = rd.qs.length;
    const done = g.i + (g.phase === 'result' ? 1 : 0);
    return `<div class="hud"><button class="btn ghost icon" data-act="quit" aria-label="${L().quit}">&times;</button>
      <span class="pill">${L().round} ${g.r + 1}/${g.rounds.length}</span><span class="sp"></span>
      ${muteBtn()}${langSw(1)}</div>
      <div class="pips" role="img" aria-label="${L().question} ${Math.min(g.i + 1, total)}/${total}">${rd.qs.map((_, k) => `<i class="${k < done ? 'done' : k === g.i && g.phase !== 'roundIntro' ? 'now' : ''}" style="${k < done || k === g.i ? `--pc:${g.players[(k + g.r) % g.players.length].color}` : ''}"></i>`).join('')}</div>`;
  }

  screens.game = () => {
    const g = S.game;
    if (!g) return screens.home();
    const f = phases[g.phase];
    return f(g);
  };

  const phases = {};

  phases.roundIntro = g => {
    const t = Engine.round(g).type;
    return `${hud(g)}<div class="intro"><div class="rn">${L().round} ${g.r + 1} ${L().of} ${g.rounds.length}</div>${g.mode === 'clash' ? `<div class="glyph" data-t="mixed"><span>${Math.min(g.r, 2) + 1}p</span></div>` : typeIcon(t)}<h2>${g.mode === 'clash' ? L().clashRounds[Math.min(g.r, 2)] : L().types[t]}</h2><p>${g.mode === 'clash' ? L().clashRoundHelp[Math.min(g.r, 2)] + (g.r === 0 ? ' ' + L().clashHelp : '') : L().typeHelp[t]}</p></div>
    <button class="btn" data-act="adv">${L().letsGo}</button>`;
  };

  phases.pass = g => {
    const p = g.players[Engine.turn(g)];
    const cq = g.mode === 'clash' ? Engine.currentQ(g, MAP) : null;
    return `${hud(g)}<div class="pass" style="color:${p.color}">${cq && cq.cult ? `<div class="pass-flag">${flag(cq.cult)}</div><p class="pass-about">${L().passAbout(tx(cultures().find(c => c.culture === cq.cult).adj))}</p>` : '<div class="phone"></div>'}<p style="color:var(--ink);margin:0;font-size:20px">${L().passTo}</p><div class="who">${esc(p.name)}</div></div>
    <button class="btn" data-act="adv">${L().ready}</button>`;
  };

  function qHead(g, q) {
    const p = g.players[Engine.turn(g)];
    const pk = packById(q.pack);
    const qtext = tx(q.q);
    const band = pk && pk.culture ? `<div class="cband">${flag(pk.culture)}<span>${L().passAbout(tx(pk.adj))}</span></div>` : '';
    return `${band}<div class="qcard${g.mode === 'clash' ? ' cc' : ''}"><div class="meta"><span class="player" style="--pc:${p.color}">${esc(p.name)}</span>${diff(q.d)}</div>
      <p class="q">${qtext}</p><span class="serial" aria-hidden="true">No ${String(g.r + 1)}-${String(g.i + 1).padStart(2, '0')}</span>${(pk && pk.id !== 'base') || q.c ? `<div class="tags">${q.c && L().cats[q.c] ? `<span class="cattag">${catIcon(q.c)}${L().cats[q.c]}</span>` : ''}${pk && pk.id !== 'base' && !pk.culture ? `<span class="packtag">${pk.culture ? flag(pk.culture) : ''}${tx(pk.name)}</span>` : ''}</div>` : ''}</div>`;
  }

  phases.question = g => {
    const q = Engine.currentQ(g, MAP);
    if (!q) { Engine.answer(g, MAP, false); return phases.result(g); }
    if (!g.view || g.view.id !== q.id) Engine.prepare(g, MAP);
    const v = g.view;
    let body = '';
    if (q.type === 'compare') {
      body = `<div class="opts duel">${v.opts.map((o, k) => `<button class="opt" data-act="pick" data-arg="${k}"><span class="k">${'AB'[k]}</span><span>${tx(o.x)}</span></button>`).join('<div class="vs" aria-hidden="true"><span>' + L().compareVs + '</span></div>')}</div>`;
    } else if (q.type === 'classic') {
      body = `<div class="opts">${v.opts.map((o, k) => `<button class="opt" data-act="pick" data-arg="${k}"><span class="k">${'ABCD'[k]}</span><span>${tx(o.x)}</span></button>`).join('')}</div>`;
    } else if (q.type === 'order') {
      const all = v.picked.length === v.order.length;
      body = `<p class="lbl center" style="margin:0">${L().tapOrder}</p><div class="opts">${v.order.map(ix => {
        const pos = v.picked.indexOf(ix);
        return `<button class="opt ${pos >= 0 ? 'picked' : ''}" data-act="ord" data-arg="${ix}"><span class="k">${pos >= 0 ? pos + 1 : ''}</span><span>${tx(q.items[ix].x)}</span></button>`;
      }).join('')}</div>
      <div class="row"><button class="btn ghost" data-act="ordUndo" ${v.picked.length ? '' : 'disabled'}>${L().undo}</button><button class="btn" data-act="ordCheck" ${all ? '' : 'disabled'}>${L().check}</button></div>`;
    } else if (q.type === 'number') {
      const unit = tx(q.unit);
      if (!v.revealed) {
        body = `<div class="card center"><div class="mouth" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><p style="font-size:22px;margin:6px 0 0">${L().sayAloud}</p>${unit ? `<p class="unit" style="margin:6px 0 0">(${unit})</p>` : ''}</div>
        <button class="btn b" data-act="numReveal" style="margin-top:auto">${L().reveal}</button>`;
      } else {
        body = `<div class="card"><p class="lbl center">${L().answerIs}</p><div class="big" data-count="${q.a}" ${isYear(q) ? 'data-yr="1"' : ''}>${fmt(q.a, isYear(q))}</div>${unit ? `<div class="unit">${unit}</div>` : ''}</div>
        <div class="tol">${q.tol ? `${L().within} <b>±${fmt(q.tol)}${unit ? ' ' + unit : ''}</b> (${fmt(q.a - q.tol, isYear(q))}–${fmt(q.a + q.tol, isYear(q))})` : L().exact}</div>
        <div class="row" style="margin-top:auto"><button class="btn badb" data-act="judge" data-arg="0">${L().judgeWrong}</button><button class="btn okb" data-act="judge" data-arg="1">${L().judgeRight}</button></div>`;
      }
    }
    return `${hud(g)}${qHead(g, q)}${body}`;
  };

  phases.result = g => {
    const q = Engine.currentQ(g, MAP) || {};
    const v = g.view || {};
    const last = g.last;
    const p = g.players[last.player];
    const qp = (window.QUIZ_PACKS || []).find(x => x.id === q.pack);
    const extra = qp && qp.quips && qp.quips[last.correct ? 'right' : 'wrong'];
    const lines = (last.correct ? RIGHT_LINES[settings.lang] : WRONG_LINES[settings.lang]).concat(extra ? extra[settings.lang] || [] : []);
    const quip = lines[last.quip % lines.length];
    let review = '';
    if ((q.type === 'classic' || q.type === 'compare') && v.opts) {
      review = `<div class="opts locked${q.type === 'compare' ? ' duel' : ''}">${v.opts.map((o, k) => `<div class="opt ${o.ok ? 'ok' : k === v.chosen ? 'no' : 'dim'}"><span class="k">${'ABCD'[k]}</span><span>${tx(o.x)}</span>${o.v ? `<span class="v">${tx(o.v)}</span>` : ''}</div>`).join('')}</div>`;
    } else if (q.type === 'order' && v.picked) {
      review = `<div class="opts locked">${q.items.map((it, k) => `<div class="opt ${v.picked[k] === k ? 'ok' : 'no'}" style="animation:none"><span class="k">${k + 1}</span><span>${tx(it.x)}</span>${it.v ? `<span class="v">${tx(it.v)}</span>` : ''}</div>`).join('')}</div>`;
    } else if (q.type === 'number') {
      review = `<div class="card center"><p class="lbl">${L().answerIs}</p><div class="big" style="font-size:48px">${fmt(q.a, isYear(q))}</div>${q.unit ? `<div class="unit">${tx(q.unit)}</div>` : ''}</div>`;
    }
    const lastInRound = g.i + 1 >= Engine.round(g).qs.length;
    const lastRound = g.r + 1 >= g.rounds.length;
    return `${hud(g)}
      <div class="stamp ${last.correct ? 'ok' : 'no'}">${last.correct ? L().correct : L().wrong}${last.correct ? `<small>+${last.pts} ${last.pts === 1 ? L().pt : L().pts} ${esc(p.name)}</small>` : ''}</div>
      <p class="quip">${esc(quip)}</p>
      ${review}
      ${q.fun ? `<div class="fun"><b>&#9733;</b> ${tx(q.fun)}</div>` : ''}
      <button class="btn" data-act="adv" style="margin-top:auto">${lastInRound ? (lastRound ? L().results : L().standings) : L().next}</button>`;
  };

  function board(g, showPlus) {
    const st = Engine.standings(g);
    const max = Math.max(1, st[0].score);
    return `<div class="board">${st.map((p, k) => `<div class="bar" style="color:${p.color}"><span class="fill" data-w="${p.score / max * 100}"></span><span class="rk">${k + 1}</span><span class="nm">${esc(p.name)}</span>${showPlus ? `<span class="plus">+${p.roundScores[g.r] || 0}</span>` : ''}<span class="sc">${p.score}</span></div>`).join('')}</div>`;
  }

  phases.roundEnd = g => {
    const st = Engine.standings(g);
    const tie = st.length > 1 && st[0].score === st[1].score;
    return `<div class="top"><span class="sp"></span>${muteBtn()}${langSw(1)}</div><div class="intro" style="flex:none;margin-top:1vh"><div class="rn">${L().standings} ${L().afterRound} ${g.r + 1}</div>
      <h2 style="font-size:clamp(30px,9vw,44px)">${st.length === 1 ? `${st[0].score} ${st[0].score === 1 ? L().pt : L().pts}` : tie ? L().tie : `${esc(st[0].name)} ${L().leader}!`}</h2></div>
      ${board(g, true)}
      <button class="btn" data-act="adv" style="margin-top:auto">${L().nextRound}</button>`;
  };

  const awardN = (p, k) => k.startsWith('cult:') ? ((p.st.byCult || {})[k.slice(5)] || 0) : k === 'streak' ? p.st.best : k === 'hard' ? p.st.hard : k === 'oops' ? p.st.wrong : p.st.byType[k];
  phases.final = g => {
    const st = Engine.standings(g);
    if (!g.awards) g.awards = Engine.awards(g, titles());
    const aw = g.awards;
    const tie = st.length > 1 && st[0].score === st[1].score;
    // Pall: delad placering vid lika poäng (1, 1, 3 ...). Steg 2 till vänster, 1 i mitten, 3 till höger.
    const rank = p => 1 + st.filter(o => o.score > p.score).length;
    const on = r => st.filter(p => Math.min(rank(p), 3) === r && rank(p) <= 3);
    const pods = [...on(2), ...on(1), ...on(3)];
    const pall = `<div class="pall" style="--n:${Math.max(3, pods.length)}">${pods.map((p, k) => { const r = rank(p); return `<div class="pod r${r}" style="--d:${(r === 1 ? .5 : r === 2 ? .25 : 0) + k * .04}s"><div class="plab"><span class="pnm">${esc(p.name)}</span><span class="psc">${p.score} ${p.score === 1 ? L().pt : L().pts}</span></div><div class="blk"><i class="cap"></i><b class="num">${r}</b></div></div>`; }).join('')}</div>`;
    return `<div class="top"><span class="sp"></span>${muteBtn()}${langSw(1)}</div><div class="intro" style="flex:none"><div class="rn">${st.length === 1 ? L().yourScore : tie ? L().tie : L().winner}</div>
      <h2>${esc(st[0].name)}</h2><p style="color:var(--b);font-family:var(--title);font-size:20px">${esc(aw.titles[st[0].idx])}</p></div>
      ${pall}
      <div class="plist">${st.map((p, k) => `<div class="pr" style="animation-delay:${.9 + k * .1}s;--pc:${p.color}"><b class="rk">${rank(p)}</b><span class="who"><span class="n">${esc(p.name)}</span><small>${esc(aw.titles[p.idx])}</small></span><span class="pp">${p.score} ${p.score === 1 ? L().pt : L().pts}</span></div>`).join('')}</div>
      ${aw.list.length ? `<p class="lbl" style="margin:6px 0 -6px">${L().awards}</p><div class="titlelist">${aw.list.map((a, k) => { const p = g.players[a.who]; return `<div class="tl" style="animation-delay:${1.3 + k * .12}s;--pc:${p.color}">${a.key.startsWith('cult:') && cultIcon(a.key.slice(5), 'badge cult') || badge([3, 4, 5, 1][k % 4])}<span class="t">${esc(a.title)}<small>${esc(p.name)}</small>${a.key.startsWith('cult:') ? `<em class="why">${L().awardWhyCult(awardN(p, a.key), tx(cultures().find(c => c.culture === a.key.slice(5)).name))}</em>` : L().awardWhy[a.key] ? `<em class="why">${L().awardWhy[a.key](awardN(p, a.key))}</em>` : ''}</span></div>`; }).join('')}</div>` : ''}
      <div class="row" style="margin-top:8px"><button class="btn ghost" data-act="go" data-arg="home">${L().home}</button><button class="btn" data-act="again">${L().playAgain}</button></div>`;
  };

  // ----- Egna frågor -----
  const blankEdit = () => ({ idx: -1, type: 'classic', d: 1, q: '', qen: '', a: '', w0: '', w1: '', w2: '', i0: '', i1: '', i2: '', i3: '', v0: '', v1: '', v2: '', v3: '', num: '', tol: '', unit: '', b: '', va: '', vb: '', fun: '' });
  const sv = t => Array.isArray(t) ? t[0] : (t == null ? '' : String(t));
  const en = t => Array.isArray(t) ? (t[1] || '') : '';
  function toEdit(q, idx) {
    const e = blankEdit(); e.idx = idx; e.type = q.type; e.d = q.d; e.q = sv(q.q); e.qen = en(q.q); e.fun = sv(q.fun);
    if (q.type === 'classic') { e.a = sv(q.a); (q.w || []).forEach((w, k) => { e['w' + k] = sv(w); }); }
    if (q.type === 'order') (q.items || []).forEach((it, k) => { e['i' + k] = sv(it.x); e['v' + k] = sv(it.v); });
    if (q.type === 'number') { e.num = String(q.a); e.tol = String(q.tol || 0); e.unit = sv(q.unit); }
    if (q.type === 'compare') { e.a = sv(q.a); e.b = sv(q.b); e.va = sv(q.va); e.vb = sv(q.vb); }
    return e;
  }
  function fromEdit(e) {
    const T = s => s.trim();
    const q = { type: e.type, d: +e.d };
    if (T(e.q)) q.q = T(e.qen) ? [T(e.q), T(e.qen)] : T(e.q);
    if (T(e.fun)) q.fun = T(e.fun);
    if (e.type === 'classic') { q.a = T(e.a); q.w = [e.w0, e.w1, e.w2].map(T).filter(Boolean); if (!q.q || !q.a || q.w.length < 3) return null; }
    if (e.type === 'order') { q.items = [0, 1, 2, 3].map(k => ({ x: T(e['i' + k]), v: T(e['v' + k]) })).filter(it => it.x).map(it => it.v ? it : { x: it.x }); if (!q.q || q.items.length < 3) return null; }
    if (e.type === 'number') { q.a = parseFloat(String(e.num).replace(',', '.')); q.tol = Math.abs(parseFloat(String(e.tol).replace(',', '.')) || 0); if (T(e.unit)) q.unit = T(e.unit); if (!q.q || isNaN(q.a)) return null; }
    if (e.type === 'compare') { q.a = T(e.a); q.b = T(e.b); if (T(e.va)) q.va = T(e.va); if (T(e.vb)) q.vb = T(e.vb); if (!q.q || !q.a || !q.b) return null; }
    return q;
  }
  const fld = (k, label, opt = {}) => `<div class="field"><label for="ed_${k}">${label}</label>${opt.area ? `<textarea id="ed_${k}" data-inp="edit" data-k="${k}" rows="2">${esc(S.edit[k])}</textarea>` : `<input type="${opt.num ? 'text' : 'text'}" ${opt.num ? 'inputmode="decimal"' : ''} id="ed_${k}" data-inp="edit" data-k="${k}" value="${esc(S.edit[k])}" autocomplete="off">`}</div>`;

  screens.custom = () => {
    const list = store.get('custom', []);
    if (S.edit) {
      const e = S.edit;
      let extra = '';
      if (e.type === 'classic') extra = fld('a', L().rightAns) + [0, 1, 2].map(k => fld('w' + k, `${L().wrongN} ${k + 1}`)).join('');
      if (e.type === 'order') extra = `<p class="lbl" style="margin:0">${L().itemsInOrder}</p>` + [0, 1, 2, 3].map(k => `<div class="row">${fld('i' + k, `${k + 1}. ${L().item}`)}${fld('v' + k, L().itemVal)}</div>`).join('');
      if (e.type === 'number') extra = `<div class="row">${fld('num', L().number, { num: 1 })}${fld('tol', L().tolerance, { num: 1 })}</div>` + fld('unit', L().unit);
      if (e.type === 'compare') extra = fld('a', L().cmpRight) + fld('va', L().cmpRightVal) + fld('b', L().cmpOther) + fld('vb', L().cmpOtherVal);
      return `<div class="top"><button class="btn ghost icon" data-act="editCancel" aria-label="${L().cancel}">&#8592;</button><h2 class="sp" style="font-size:24px">${e.idx >= 0 ? L().edit : L().newQ}</h2></div>
      <div class="card form">
        <div class="field"><label>${L().type}</label><div class="seg" style="flex-wrap:wrap">${Engine.TYPES.map(t => `<button data-act="editType" data-arg="${t}" class="${e.type === t ? 'on' : ''}" style="flex:1 1 45%">${L().types[t]}</button>`).join('')}</div></div>
        <div class="field"><label>${L().difficulty}</label><div class="seg">${[1, 2, 3].map(d => `<button data-act="editD" data-arg="${d}" class="${+e.d === d ? 'on' : ''}">${d}</button>`).join('')}</div></div>
        ${fld('q', L().qText, { area: 1 })}
        ${fld('qen', L().qTextEn, { area: 1 })}
        ${extra}
        ${fld('fun', L().funFact, { area: 1 })}
      </div>
      <p class="err" role="alert">${esc(S.err)}</p>
      <div class="row"><button class="btn ghost" data-act="editCancel">${L().cancel}</button><button class="btn" data-act="editSave">${L().save}</button></div>`;
    }
    return `<div class="top">${backBtn()}<h2 class="sp" style="font-size:24px">${L().custom}</h2></div>
    <p style="margin:0;opacity:.85">${L().customIntro}</p>
    <button class="btn" data-act="editNew">+ ${L().newQ}</button>
    <div class="clist">${list.length ? list.map((q, i) => `<div class="citem"><span class="tx">${esc(sv(q.q))}<small>${L().types[q.type] || q.type}, ${q.d} ${q.d === 1 ? L().pt : L().pts}</small></span><button class="btn ghost" style="width:auto" data-act="editOpen" data-arg="${i}">${L().edit}</button><button class="btn ghost icon" data-act="editDel" data-arg="${i}" aria-label="${L().del}">&times;</button></div>`).join('') : `<p class="center" style="opacity:.7">${L().noCustom}</p>`}</div>
    <div class="row"><button class="btn ghost" data-act="exportQ" ${list.length ? '' : 'disabled'}>${L().exportBtn}</button><button class="btn ghost" data-act="importToggle">${L().importBtn}</button></div>
    ${S.exportText ? `<textarea id="exportBox" readonly>${esc(S.exportText)}</textarea>` : ''}
    ${S.importOpen ? `<div class="card form"><textarea id="importBox" placeholder="${L().importPh}"></textarea><button class="btn b" data-act="importDo">${L().importDo}</button></div>` : ''}
    <p class="err" role="alert">${esc(S.err)}</p>`;
  };

  // ----- Topplista och statistik (sparas i den här webbläsaren) -----
  function recordGame(g) {
    if (g.saved) return;
    g.saved = 1;
    const h = store.get('history', []);
    h.push({ t: Date.now(), mode: g.mode, p: g.players.map(p => ({ n: p.name, s: p.score, r: p.st.right, w: p.st.wrong, b: p.st.best })) });
    store.set('history', h.slice(-300));
  }
  const nameColor = n => Engine.COLORS[[...n.toLowerCase()].reduce((a, c) => a + c.charCodeAt(0), 0) % Engine.COLORS.length];
  function aggregate(h) {
    const m = {};
    let topGame = null, topStreak = null;
    for (const e of h) {
      const max = Math.max(...e.p.map(p => p.s));
      for (const p of e.p) {
        const k = p.n.trim().toLowerCase();
        const a = m[k] || (m[k] = { name: p.n, games: 0, wins: 0, pts: 0, r: 0, w: 0, best: 0 });
        a.name = p.n; a.games++; a.pts += p.s; a.r += p.r; a.w += p.w; a.best = Math.max(a.best, p.b);
        if (p.s === max && e.p.length > 1) a.wins++;
        if (e.mode === 'evening' && e.p.length > 1 && (!topGame || p.s > topGame.s)) topGame = { s: p.s, n: p.n, t: e.t };
        if (!topStreak || p.b > topStreak.b) topStreak = { b: p.b, n: p.n };
      }
    }
    const list = Object.values(m).sort((a, b) => b.wins - a.wins || b.pts / b.games - a.pts / a.games);
    return { list, topGame, topStreak };
  }
  const fdate = t => new Date(t).toLocaleDateString(settings.lang === 'sv' ? 'sv-SE' : 'en-GB', { day: 'numeric', month: 'short' });

  screens.stats = () => {
    const h = store.get('history', []);
    const head = `<div class="top">${backBtn()}<h2 class="sp" style="font-size:24px">${L().stats}</h2>${muteBtn()}</div>`;
    if (!h.length) return head + `<div class="intro"><div class="hs-empty">${crown}</div><p>${L().statsEmpty}</p></div><button class="btn" data-act="setup" data-arg="evening">${L().evening}</button>`;
    const { list, topGame, topStreak } = aggregate(h);
    const pct = a => a.r + a.w ? Math.round(a.r / (a.r + a.w) * 100) : 0;
    const rows = list.slice(0, 10).map((a, k) => `<li class="hs-row" style="--pc:${nameColor(a.name)};animation-delay:${k * .07}s">
        <span class="hs-rk">${k + 1}</span>
        <span class="hs-nm">${esc(a.name)}<small>${L().statLine(a.games, pct(a), a.best)}</small></span>
        <span class="hs-w">${a.wins}<small>${a.wins === 1 ? L().win1 : L().wins}</small></span></li>`).join('');
    const recent = h.slice(-8).reverse().map(e => {
      const max = Math.max(...e.p.map(p => p.s));
      return `<li class="hs-game"><span class="hs-d">${fdate(e.t)}<small>${modeName(e.mode)}${e.p.length === 1 ? ', ' + L().solo : ''}</small></span><span class="hs-ps">${e.p.slice().sort((a, b) => b.s - a.s).map(p => `<span class="${p.s === max ? 'top' : ''}">${esc(p.n)} ${p.s}</span>`).join('')}</span></li>`;
    }).join('');
    return head + `<ol class="hs">${rows}</ol>
      <div class="row">
        ${topGame ? `<div class="card rec"><p class="lbl">${L().recGame}</p><b>${topGame.s}</b><span>${esc(topGame.n)}, ${fdate(topGame.t)}</span></div>` : ''}
        ${topStreak && topStreak.b > 0 ? `<div class="card rec"><p class="lbl">${L().recStreak}</p><b>${topStreak.b}</b><span>${esc(topStreak.n)}</span></div>` : ''}
      </div>
      <div class="card"><p class="lbl">${L().recent}</p><ul class="hs-games">${recent}</ul></div>
      <button class="btn ghost" data-act="statsReset">${L().statsReset}</button>`;
  };

  const cultSheet = () => {
    const s = S.setup, [k, i] = [S.modal[5], +S.modal.slice(6)], cur = ((k === 't' ? s.tcults : s.cults) || [])[i] || '';
    const opt = (c, name) => `<button type="button" role="option" aria-selected="${cur === c}" class="opt${cur === c ? ' on' : ''}" data-act="cultPick" data-arg="${c}"><span class="flagbox">${c ? flag(c) : '<i class="noflag"></i>'}</span><span class="cn">${name}</span>${cur === c ? '<span class="tick" aria-hidden="true">&#10003;</span>' : ''}</button>`;
    return `<div class="modal sheet" data-act="modalClose" role="dialog" aria-modal="true" aria-label="${L().homeCult}"><div class="card" role="listbox" data-stop="1"><h2 style="font-size:22px">${L().homeCult}</h2>${cultures().map(p => opt(p.culture, tx(p.name))).join('')}${opt('', L().noCult)}</div></div>`;
  };
  const modalHtml = () => S.modal && S.modal.startsWith('cult:') ? cultSheet() : S.modal === 'reset' ? `<div class="modal" role="dialog" aria-modal="true"><div class="card"><h2 style="font-size:24px">${L().statsResetQ}</h2><button class="btn badb" data-act="statsResetYes">${L().statsResetYes}</button><button class="btn ghost" data-act="modalClose">${L().cancel}</button></div></div>` : S.modal === 'quit' ? `<div class="modal" role="dialog" aria-modal="true"><div class="card"><h2 style="font-size:26px">${L().quit}</h2><button class="btn badb" data-act="quitYes">${L().quitYes}</button><button class="btn ghost" data-act="modalClose">${L().quitNo}</button></div></div>` : '';

  // ---------- Rita ----------
  let lastKey = '';
  function render() {
    applyTheme();
    if (S.screen === 'game' && S.game) {
      if (S.game.phase === 'final') store.set('game', null); else store.set('game', S.game);
      if (location.hash !== '#game') location.hash = 'game';
    }
    const key = S.screen + (S.game ? S.game.phase + S.game.r + '.' + S.game.i : '');
    app.innerHTML = (screens[S.screen] || screens.home)() + modalHtml();
    fitPlates();
    if (key !== lastKey) window.scrollTo(0, 0);
    lastKey = key;
    // Stapelanimationer
    requestAnimationFrame(() => document.querySelectorAll('.fill[data-w]').forEach(el => { el.style.width = el.dataset.w + '%'; }));
    // Räkna upp siffran
    const c = document.querySelector('[data-count]');
    if (c && !c.dataset.done) countUp(c, +c.dataset.count, !!c.dataset.yr);
    // Konfetti
    const g = S.game;
    if (S.screen === 'game' && g) {
      if (g.phase === 'result' && g.last && g.last.correct && !g.last.fx) { g.last.fx = 1; confetti(12); }
      if (g.phase === 'result' && g.last && !g.last.correct && !g.last.fx) { g.last.fx = 1; try { navigator.vibrate && navigator.vibrate(120); } catch (e) {} }
      if (g.phase === 'final') recordGame(g);
      if (g.phase === 'final' && !g.fx) { g.fx = 1; confetti(40); }
    }
  }

  function countUp(el, to, yr) {
    el.dataset.done = 1;
    const t0 = performance.now(), dur = 900;
    const dec = String(to).includes('.') ? String(to).split('.')[1].length : 0;
    const step = now => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - (1 - k) ** 3;
      el.textContent = fmt(+(to * e).toFixed(dec), yr);
      if (k < 1) requestAnimationFrame(step);
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    requestAnimationFrame(step);
  }

  // ---------- Konfetti ----------
  const cv = document.getElementById('confetti');
  const cx = cv.getContext('2d');
  let parts = [], running = false;
  function confetti(n) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cs = getComputedStyle(document.documentElement);
    const cols = ['#d3a24d', '#e8c27a', '#f1dfb8', '#b98a3a'];
    for (let i = 0; i < n; i++) {
      const side = i % 2;
      parts.push({ x: side ? innerWidth + 10 : -10, y: innerHeight * (.55 + Math.random() * .3), vx: (side ? -1 : 1) * (4 + Math.random() * 9), vy: -(9 + Math.random() * 11), r: Math.random() * 6.28, vr: (Math.random() - .5) * .4, w: 4, h: 2 + Math.random() * 3, c: rnd(cols), life: 0 });
    }
    if (!running) { running = true; requestAnimationFrame(tick); }
  }
  function tick() {
    cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height);
    const dpr = cv.width / innerWidth; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    parts = parts.filter(p => p.y < innerHeight + 40 && p.life < 260);
    for (const p of parts) {
      p.life++; p.vy += .32; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c; cx.globalAlpha = Math.max(0, 1 - p.life / 260); cx.beginPath(); cx.arc(0, 0, 1.5 + p.h / 3, 0, 6.3); cx.fill(); cx.restore();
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
    const roster = s.team ? s.teams.map((n, i) => ({ name: n.trim() || (i ? L().teamB : L().teamA), culture: clash ? (s.tcults || [])[i] || null : null }))
      : s.names.map((n, i) => ({ name: n.trim(), culture: clash ? (s.cults || [])[i] || null : null })).filter(p => p.name);
    const names = roster.map(p => p.name);
    if (names.length < 1) { S.err = L().needPlayers; return render(); }
    if (new Set(names.map(n => n.toLowerCase())).size < names.length) { S.err = L().dupNames; return render(); }
    store.set('setup', s);
    rebuild();
    const seen = store.get('seen', []).filter(id => MAP[id]);
    const g = Engine.newGame({ mode: s.mode, players: roster, types: settings.types, map: MAP, seen });
    if (!g.rounds.length) { S.err = L().tooFew; return render(); }
    store.set('seen', [...new Set(seen.concat(g.used))]);
    S.err = ''; S.game = g; S.screen = 'game'; Sfx.round();
    render();
  }

  function doAnswer(correct) {
    const g = S.game;
    Engine.answer(g, MAP, correct);
    correct ? Sfx.right() : Sfx.wrong();
    g.last.quip = Math.floor(Math.random() * 1000);
    render();
  }

  const acts = {
    go(to) { parts = []; if (S.screen === 'game') leaveHash(); S.screen = to; S.err = ''; S.edit = null; S.exportText = ''; S.importOpen = false; render(); },
    lang(l) { settings.lang = l; saveSettings(); if (S.game && S.game.awards) S.game.awards = null; render(); },
    setup(mode) { S.setup.mode = mode; S.screen = 'setup'; S.err = ''; render(); },
    team(v) { S.setup.team = v === '1'; S.err = ''; render(); },
    addPlayer() { if (S.setup.names.length < 6) S.setup.names.push(''); render(); const i = document.getElementById('pl' + (S.setup.names.length - 1)); if (i) i.focus(); },
    rmPlayer(i) { S.setup.names.splice(+i, 1); if (S.setup.cults) S.setup.cults.splice(+i, 1); render(); },
    start: startGame,
    adv() {
      const g = S.game;
      if (g.phase === 'result' && g.i + 1 >= Engine.round(g).qs.length && g.r + 1 >= g.rounds.length) { Engine.advance(g); Engine.advance(g); }
      else Engine.advance(g);
      ({ roundIntro: Sfx.round, pass: Sfx.pass, roundEnd: Sfx.board, final: Sfx.win })[g.phase]?.();
      render();
    },
    pick(k) { const g = S.game; if (g.phase !== 'question') return; g.view.chosen = +k; doAnswer(!!g.view.opts[+k].ok); },
    ord(ix) {
      const v = S.game.view; ix = +ix;
      const pos = v.picked.indexOf(ix);
      if (pos >= 0) v.picked.splice(pos); else v.picked.push(ix);
      Sfx.tap();
      render();
    },
    ordUndo() { S.game.view.picked.pop(); Sfx.tap(); render(); },
    sound() { settings.sound = !settings.sound; Sfx.set(settings.sound); saveSettings(); if (settings.sound) Sfx.tap(); render(); },
    ordCheck() { const v = S.game.view; if (v.picked.length !== v.order.length) return; doAnswer(v.picked.every((x, k) => x === k)); },
    numReveal() { S.game.view.revealed = true; Sfx.reveal(); render(); },
    judge(v) { if (S.game.phase !== 'question') return; doAnswer(v === '1'); },
    quit() { S.modal = 'quit'; render(); },
    cultOpen(arg) { S.modal = 'cult:' + arg; render(); },
    cultPick(c) { const k = S.modal[5], i = +S.modal.slice(6); (k === 't' ? (S.setup.tcults = S.setup.tcults || []) : (S.setup.cults = S.setup.cults || []))[i] = c; S.modal = null; render(); },
    modalClose(_, b, e) { if (e && e.target.closest('[data-stop]')) return; S.modal = null; render(); },
    quitYes() { S.modal = null; S.game = null; store.set('game', null); S.screen = 'home'; leaveHash(); render(); },
    reload() { location.reload(); },
    resume() { const g = store.get('game', null); if (!g) return render(); rebuild(); S.game = g; S.screen = 'game'; S.modal = null; render(); },
    again() { S.game = null; startGame(); },
    pack(id, el) {
      const next = Object.assign({}, settings.packs, { [id]: el.checked });
      rebuild();
      const ok = Object.keys(next).some(k => next[k] && allPacks().find(p => p.id === k && p.questions.some(Engine.valid)));
      if (!ok) { S.err = L().needPack; return render(); }
      settings.packs = next; S.err = ''; saveSettings(); render();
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
      if (S.edit.idx >= 0) list[S.edit.idx] = q; else list.push(q);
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
        const good = arr.filter(Engine.valid);
        if (!good.length) throw 0;
        store.set('custom', store.get('custom', []).concat(good));
        settings.packs.custom = true; saveSettings();
        S.importOpen = false; S.err = ''; render(); toast(good.length + ' ' + L().imported);
      } catch (e) { S.err = L().badImport; render(); }
    }
  };

  // Bakåtknappen: under spelet visas en fråga i stället för att spelet avbryts
  let leaving = false;
  function leaveHash() { if (location.hash === '#game') { leaving = true; history.back(); } }
  addEventListener('hashchange', () => {
    if (leaving) { leaving = false; return; }
    if (S.screen === 'game' && S.game && location.hash !== '#game') {
      if (S.game.phase === 'final') { parts = []; S.game = null; S.screen = 'home'; S.modal = null; render(); }
      else { S.modal = 'quit'; render(); }
    }
  });

  // Ingen långtrycksmeny utom i inmatningsfält
  document.addEventListener('contextmenu', e => { if (!e.target.closest('input,textarea,select')) e.preventDefault(); });
  app.addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (!b || b.tagName === 'INPUT') return;
    const f = acts[b.dataset.act];
    if (f) f(b.dataset.arg, b, e);
  });
  app.addEventListener('change', e => {
    const b = e.target.closest('input[type=checkbox][data-act]');
    if (b && acts[b.dataset.act]) acts[b.dataset.act](b.dataset.arg, b, e);
  });
  app.addEventListener('input', e => {
    const el = e.target, k = el.dataset.inp;
    if (k === 'name') S.setup.names[+el.dataset.i] = el.value;
    if (k === 'team') S.setup.teams[+el.dataset.i] = el.value;
    if (k === 'cult') { (S.setup.cults = S.setup.cults || [])[+el.dataset.i] = el.value; render(); }
    if (k === 'tcult') { (S.setup.tcults = S.setup.tcults || [])[+el.dataset.i] = el.value; render(); }
    if (k === 'edit') S.edit[el.dataset.k] = el.value;
  });
  app.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.dataset.inp === 'name') { e.preventDefault(); const i = +e.target.dataset.i; const nx = document.getElementById('pl' + (i + 1)); if (nx) nx.focus(); else startGame(); }
  });

  // ---------- Start (överlever omladdning vid ny version) ----------
  const hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot) hot.snapshot(() => JSON.parse(JSON.stringify({ S: Object.assign({}, S, { modal: null, exportText: '' }) })));
  Sfx.set(settings.sound);
  function boot(d) {
    if (d && d.S && d.S.screen) S = Object.assign(S, d.S);
    rebuild();
    render();
  }
  if (hot && hot.ready) hot.ready(boot); else boot(hot && hot.data || {});

  // ---------- Uppdatering: kolla efter ny version, ladda om själv på startsidan ----------
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    const had = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
      const check = () => reg.update().catch(() => {});
      document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
      setInterval(check, 30 * 60 * 1000);
    }).catch(() => {});
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!had) return;
      if (S.screen === 'home' && !S.modal) location.reload(); else { S.newVer = true; if (S.screen === 'home') render(); }
    });
  }
}
