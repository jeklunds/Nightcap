// Testar att frågorna fördelas rättvist: alla spelare får lika många 1-, 2- och 3-poängsfrågor och lika många av varje frågetyp,
// osedda frågor kommer först, och kategorierna sprids ut. Även med små pooler.
// Kör: node tools/test-rattvisa.js
const { Engine: E, merged } = require('./paket');
const packs = merged();
let fail = 0;
const check = (name, ok, info) => { if (!ok) fail++; console.log((ok ? 'OK   ' : 'FEL  ') + name + (info ? '  ' + info : '')); };
const types = { classic: true, order: true, number: true, clues: true };
const on = Object.fromEntries(packs.map(p => [p.id, true]));
const FULL = E.pool(packs, on);
const lands = [...new Set(Object.values(FULL).map(q => q.cult).filter(Boolean))];
const table = (n, cults) => Array.from({ length: n }, (_, i) => ({ name: 'S' + i, culture: cults ? cults[i % cults.length] : null }));

// Vad varje spelare fick, uträknat via samma turordning som spelet använder
function dealt(g, map) {
  const out = g.players.map(() => ({ d: [0, 0, 0], t: { classic: 0, order: 0, number: 0, clues: 0 }, c: {}, qs: [] }));
  const x = { players: g.players, r: 0, i: 0 };
  g.rounds.forEach((r, ri) => r.qs.forEach((id, i) => { x.r = ri; x.i = i; const o = out[E.turn(x)], q = map[id]; o.t[q.type]++; if (q.type !== 'clues') o.d[q.d - 1]++; const k = q.c || q.pack; o.c[k] = (o.c[k] || 0) + 1; o.qs.push(q); }));
  return out;
}
const same = (l, f) => l.every(x => JSON.stringify(f(x)) === JSON.stringify(f(l[0])));

for (const mode of ['evening', 'quick', 'clash']) {
  let bad = 0, badT = 0, own = 0, short = 0, games = 0, dup = 0; let steps = 0; const mix = [0, 0, 0];
  for (let n = 1; n <= 6; n++) for (let k = 0; k < 25; k++) {
    const cu = mode === 'clash' ? E.shuffle(lands).slice(0, 1 + k % 4) : null;
    let seen = [];
    for (let e = 0; e < 3; e++) {
      const g = E.newGame({ mode, players: table(n, cu), types, map: FULL, seen }), D = dealt(g, FULL); seen = seen.concat(g.used); games++;
      if (!same(D, x => x.d)) bad++;
      if (!same(D, x => x.t)) badT++;
      if (new Set(g.used).size !== g.used.length) dup++;
      D.forEach((x, i) => { x.d.forEach((v, j) => { mix[j] += v; }); if (mode === 'clash' && x.qs.some(q => !q.cult || q.cult === g.players[i].culture)) own++; });
      const want = mode === 'evening' ? 4 * Math.max(2, Math.round(8 / n)) : mode === 'quick' ? Math.max(3, Math.round(12 / n)) : 3 * Math.max(2, Math.round(9 / n));
      if (D[0].qs.length !== want) short++;
      // Culture Clash: lika många 1:or som 2:or, och lika många 3:or om ledtrådarna i sista rundan räknas dit när rundorna är korta
      if (mode === 'clash') { const [a, b, c] = D[0].d; if (a !== b || (c !== a && c + D[0].t.clues !== a)) steps++; }
    }
  }
  const s = mix.reduce((a, b) => a + b), pc = mix.map(v => Math.round(100 * v / s));
  check(`${mode}: alla får lika många 1p, 2p och 3p, och lika många med ledtrådar (1–6 spelare, ${games} spel)`, bad === 0, `(${bad} orättvisa)`);
  check(`${mode}: alla får lika många av varje frågetyp`, badT === 0, `(${badT} ojämna)`);
  check(`${mode}: fulla rundor utan upprepning`, short === 0 && dup === 0, `(${short} korta, ${dup} upprepade)`);
  if (mode === 'clash') { check('clash: aldrig frågor om det egna landet', own === 0); check('clash: lika mycket av varje svårighet', steps === 0, `(${steps} sneda)`); }
  else check(`${mode}: svårighetsmixen nära 35/40/25`, [35, 40, 25].every((m, i) => Math.abs(m - pc[i]) <= 7), pc.join('/'));
}

// Culture Clash med tre kulturer: spelaren får lika mycket om var och en av de andra
{
  let worst = 0;
  for (let k = 0; k < 60; k++) for (const x of dealt(E.newGame({ mode: 'clash', players: table(3, ['se', 'au', 'fi']), types, map: FULL, seen: [] }), FULL)) {
    const c = {}; x.qs.forEach(q => { c[q.cult] = (c[q.cult] || 0) + 1; }); const v = Object.values(c); worst = Math.max(worst, Math.max(...v) - Math.min(...v));
  }
  check('clash: jämnt mellan de andras länder', worst <= 1, `(som mest ${worst} i skillnad)`);
}

// Blockerade och extra länder i Culture Clash
{
  const clash = (players, extra, seen = []) => dealt(E.newGame({ mode: 'clash', players: players.map(([culture, block], i) => ({ name: 'S' + i, culture, block })), extra, types, map: FULL, seen }), FULL);
  const cults = x => [...new Set(x.qs.map(q => q.cult))].sort().join();
  // Spela många gånger och samla vad som inte stämmer. want = länderna varje spelare ska få, "" = vad som helst utom förbjudna
  const run = (name, players, extra, want, no = []) => {
    const bad = new Set();
    for (let k = 0; k < 40; k++) {
      const D = clash(players, extra);
      if (!same(D, x => x.d) || !same(D, x => x.t)) bad.add('olika svårt');
      if (D[0].qs.length !== 3 * Math.max(2, Math.round(9 / players.length))) bad.add('korta rundor');
      D.forEach((x, i) => { if (want[i] && cults(x) !== want[i]) bad.add(`spelare ${i} fick ${cults(x)}`); if (x.qs.some(q => (no[i] || []).includes(q.cult))) bad.add(`spelare ${i} fick ett blockerat land`); });
    }
    check('clash: ' + name, !bad.size, [...bad].slice(0, 3).join(', '));
  };
  run('blockerat land hoppar över den personen, de andra får det', [['fi', ['se']], ['se'], ['au']], [], ['au', 'au,fi', 'fi,se']);
  run('två kan blockera samma land', [['fi', ['se']], ['au', ['se']], ['se']], [], ['au', 'fi', 'au,fi']);
  run('extra land: alla får frågor om det fast ingen bor där', [['fi'], ['se']], ['us'], ['se,us', 'fi,us']);
  run('extra land som en har blockerat går bara till de andra', [['fi', ['us']], ['se']], ['us'], ['se', 'fi,us']);
  run('extra land som är någons hemland ger inte den personen frågor om det', [['fi'], ['se']], ['fi'], ['se', 'fi']);
  run('ensam spelare med extra länder får bara dem', [['fi']], ['us', 'jp'], ['jp,us']);
  run('utan hemland får man de extra länderna', [[null], [null]], ['nz'], ['nz', 'nz']);
  run('har man blockerat allt de andra har får man andra länder, aldrig de blockerade', [['fi', ['se']], ['se']], [], ['', 'fi'], [['fi', 'se'], ['se']]);
  // Jämnt mellan hemland och extra länder
  let worst = 0;
  for (let k = 0; k < 40; k++) for (const x of clash([['fi'], ['se']], ['us', 'it'])) { const c = {}; x.qs.forEach(q => { c[q.cult] = (c[q.cult] || 0) + 1; }); const v = Object.values(c); worst = Math.max(worst, v.length < 3 ? 99 : Math.max(...v) - Math.min(...v)); }
  check('clash: jämnt mellan de andras länder och de extra', worst <= 1, `(som mest ${worst} i skillnad)`);
  // Tar frågorna i landet slut fylls det på med andra länder, men aldrig med blockerade
  const few = Object.fromEntries(Object.values(FULL).filter(q => q.cult && (q.cult !== 'fi' || Math.random() < .05)).map(q => [q.id, q])); let own = 0;
  for (let k = 0; k < 40; k++) { const g = E.newGame({ mode: 'clash', players: [{ name: 'A', culture: 'se', block: ['de', 'gb'] }, { name: 'B', culture: 'fi' }], types, map: few, seen: [] }); if (dealt(g, few)[0].qs.some(q => ['se', 'de', 'gb'].includes(q.cult))) own++; }
  check('clash: när ett land tar slut kommer ändå aldrig blockerade länder', own === 0);
  // Samma uträkning visas på skärmen
  const f = E.landsFor([{ culture: 'fi', block: ['se'] }, { culture: 'se' }], ['us', 'se'], ['fi', 'se', 'us', 'jp']), o = E.landsFor([{ culture: 'fi', block: ['se'] }, { culture: 'se' }], [], ['fi', 'se', 'us', 'jp']);
  check('landsFor säger vilka länder var och en får', f[0].lands.join() === 'us' && f[1].lands.join() === 'fi,us' && !f[0].open && o[0].open && o[0].lands.join() === 'us,jp');
  check('landsFor: allt blockerat ger inga länder', E.landsFor([{ culture: 'fi', block: ['se'] }], [], ['fi', 'se'])[0].lands.length === 0);
  const g = E.newGame({ mode: 'clash', players: [{ name: 'A', culture: 'fi', block: ['se'] }, { name: 'B' }], extra: ['us'], types, map: FULL, seen: [] });
  check('spelet minns blockerade och extra länder', g.players[0].block.join() === 'se' && g.players[1].block.length === 0 && g.extra.join() === 'us');
}

// Osedda först: spela tills frågorna tar slut. En fråga får inte komma igen förrän nästan alla av samma typ är sedda
// (de allra sista kan krocka med ämnesreglerna, som går före).
{
  const map = E.pool(packs, { base: true }), total = Object.values(map).reduce((a, q) => { a[q.type] = (a[q.type] || 0) + 1; return a; }, {});
  let seen = [], early = 0, games = 0; const used = {};
  for (; games < 22; games++) {
    const g = E.newGame({ mode: 'evening', players: table(2), types, map, seen });
    for (const id of g.used) { const t = map[id].type; if (seen.includes(id) && used[t] < total[t] * .9) early++; else used[t] = (used[t] || 0) + 1; }
    seen = seen.filter(id => !g.used.includes(id)).concat(g.used);
  }
  check('osedda frågor kommer före sedda', early <= 3, `(${games} kvällar i rad, ${early} för tidiga upprepningar)`);
  // När allt är sett kommer de äldsta först
  const all = Object.keys(map), g = E.newGame({ mode: 'evening', players: table(2), types, map, seen: all }), pos = g.used.map(id => all.indexOf(id) / all.length);
  check('när allt är sett kommer de äldsta tillbaka först', pos.reduce((a, b) => a + b) / pos.length < .35);
}

// Kategorier: ingen spelare ska få en kväll med bara sport
{
  let worst = 0, few = 99;
  for (let k = 0; k < 80; k++) for (const x of dealt(E.newGame({ mode: 'evening', players: table(2), types, map: E.pool(packs, { base: true }), seen: [] }), FULL)) { worst = Math.max(worst, ...Object.values(x.c)); few = Math.min(few, Object.keys(x.c).length); }
  check('kategorierna sprids ut per spelare (16 frågor, 14 kategorier)', worst <= 3 && few >= 9, `(som mest ${worst} ur samma, som minst ${few} olika)`);
}
// Avstängda kategorier och rapporterade frågor
{
  const m = E.pool(packs, on, { cats: { sport: false } }), v = Object.values(m);
  check('en avstängd kategori är borta i vanliga lägen men inte i Culture Clash', !v.some(q => !q.cult && q.c === 'sport') && v.some(q => q.cult && q.c === 'sport'));
  const w = Object.values(E.pool(packs, on, { landCats: { sport: false } }));
  check('en avstängd kategori i Culture Clash är kvar i vanliga lägen', w.some(q => !q.cult && q.c === 'sport') && !w.some(q => q.cult && q.c === 'sport'));
  const id = Object.keys(FULL)[5]; check('en rapporterad fråga kommer inte upp', !E.pool(packs, on, { block: [id] })[id]);
}
// Små pooler: slumpade, sneda och glesa. Alltid lika svårt för alla så länge vanliga rundor går att bygga.
{
  let bad = 0, crash = 0, empty = 0;
  for (let k = 0; k < 600; k++) {
    const n = 1 + k % 6, mode = ['evening', 'quick', 'clash'][k % 3], size = n * 6 + Math.floor(Math.random() * 40);
    const src = Object.values(FULL).filter(q => mode === 'clash' ? ['se', 'fi'].includes(q.cult) : !q.cult), keep = [Math.random(), Math.random(), Math.random()];
    const map = Object.fromEntries(E.shuffle(src).filter(q => Math.random() < keep[q.d - 1]).slice(0, size).map(q => [q.id, q]));
    try {
      const g = E.newGame({ mode, players: table(n, ['se', 'fi']), types, map, seen: Object.keys(map).slice(0, size >> 1) });
      if (!g.rounds.length) { if (Object.keys(map).length >= n * 12) empty++; continue; }
      const D = dealt(g, map);
      if (g.used.length > 3 * n && !same(D, x => x.d)) bad++;
    } catch (e) { crash++; console.log(e); }
  }
  check('små och sneda pooler: fortfarande lika svårt för alla', bad === 0 && crash === 0 && empty === 0, `(600 spel, ${bad} orättvisa, ${empty} tomma, ${crash} krascher)`);
  const tiny = [{ id: 'custom', questions: [1, 2, 3, 1, 2].map((d, i) => ({ type: 'classic', d, q: 'F' + i, a: 'a', w: ['b', 'c', 'd'] })) }];
  const g = E.newGame({ mode: 'evening', players: table(2), types, map: E.pool(tiny, { custom: true }), seen: [] });
  check('bara fem egna frågor: det går ändå att spela', g.rounds.length === 1 && g.rounds[0].qs.length === 4);
}
// Frågeversioner: en rättad fråga är samma fråga
{
  const old = { type: 'classic', q: ['Gammal', 'Old'], a: 'x', w: ['y', 'z', 'å'], d: 1 }, id = E.qid('base', old);
  const fixed = Object.assign({}, old, { a: 'rätt', was: [id] }), p = [{ id: 'base', questions: [fixed] }], al = E.aliases(p), now = E.qid('base', fixed);
  check('en rättad fråga får nytt id men räknas som sedd', now !== id && E.migrateIds([id, 'base:number:zz'], al).join() === now + ',base:number:zz');
}
// Inklistrade egna frågor kan ha vilken svårighet som helst. En enda sådan får inte stoppa alla spel.
{
  const mine = ['3', 2.5, -1, 9, 'svår'].map((d, i) => ({ type: 'classic', d, q: 'E' + i, a: 'a', w: ['b', 'c', 'd'] }));
  let got = 'kraschade';
  try {
    const map = E.pool([{ id: 'custom', questions: mine }], { custom: true });
    E.newGame({ mode: 'quick', players: table(1), types, map, seen: [] }); got = mine.map(q => (map[E.qid('custom', q)] || {}).d).join();
  } catch (e) {}
  check('egna frågor med konstig svårighet får en som finns', got === '3,3,1,3,1', `(${got})`);
}
// Ett sparat spel där frågan inte finns kvar: spelaren får inga poäng, men spelet går vidare
{
  const g = E.newGame({ mode: 'quick', players: table(2), types, map: FULL, seen: [] }); let ok = false;
  try { g.phase = 'question'; E.answer(g, {}, false); E.advance(g); ok = g.i === 1 && g.phase === 'pass' && g.players.every(p => p.score === 0); } catch (e) {}
  check('en försvunnen fråga stoppar inte ett sparat spel', ok);
}
process.exit(fail ? 1 : 0);
