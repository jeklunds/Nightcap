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

// Från lätt till svårt: i varje runda kommer 1-poängarna först, sedan 2 och sist 3, och ledtrådarna allra sist.
// steps säger vid vilken fråga spelet ska berätta vad frågorna är värda, och det måste alltid stämma med frågorna.
const levelOf = q => q.type === 'clues' ? 'clues' : q.d, rank = l => l === 'clues' ? 4 : l;
function climb(g, map) {
  const n = g.players.length, fel = [];
  for (const r of g.rounds) {
    const l = r.qs.map(id => levelOf(map[id])); let said = null;
    l.forEach((x, i) => {
      if (i && rank(x) < rank(l[i - 1])) fel.push('går nedåt');
      const s = (r.steps || {})[i]; if (s !== undefined) { if (i % n) fel.push('säger till mitt i ett varv'); if (s === said) fel.push('säger samma sak två gånger'); said = s; }
      if (said !== x) fel.push('säger fel poäng');
    });
  }
  return fel;
}
// Börjar spelen med olika frågor? Hur många olika det kan bli beror på hur många som kan börja: Culture Clash har bara ett tiotal var av lätta
// "siffran" och "ordna". Därför jämförs antalet med vad en rättvis slump ger ur samma högar, inte med en fast andel av spelen.
// (Den gamla gränsen, hälften av spelen, föll av sig själv ungefär en gång av tjugo i Culture Clash.)
const kind = q => q.type + q.d;
const byChance = (starts, heap) => Object.keys(starts).reduce((s, k) => s + heap[k] * (1 - (1 - 1 / heap[k]) ** starts[k]), 0);
for (const mode of ['evening', 'quick', 'clash']) {
  const fel = {}, first = new Set(), starts = {}, heap = {}; let games = 0, thin = 0;
  Object.values(FULL).filter(q => !!q.cult === (mode === 'clash')).forEach(q => { heap[kind(q)] = (heap[kind(q)] || 0) + 1; });
  for (let n = 1; n <= 6; n++) for (let k = 0; k < 40; k++) {
    const g = E.newGame({ mode, players: table(n, mode === 'clash' ? E.shuffle(lands).slice(0, 1 + k % 4) : null), types, map: FULL, seen: [] }); games++;
    for (const f of new Set(climb(g, FULL))) fel[f] = (fel[f] || 0) + 1;
    const start = FULL[g.rounds[0].qs[0]]; first.add(start.id); starts[kind(start)] = (starts[kind(start)] || 0) + 1;
    // Har rundan minst tre vanliga varv ska alla tre svårigheterna vara med, och med två varv ska de vara olika
    if (mode !== 'clash') for (const r of g.rounds) { const l = r.qs.map(id => levelOf(FULL[id])).filter((x, i) => x !== 'clues' && i % n === 0); if (l.length && new Set(l).size < Math.min(3, l.length)) thin++; }
  }
  check(`${mode}: från lätt till svårt i varje runda, och det spelet säger stämmer (1–6 spelare, ${games} spel)`, !Object.keys(fel).length, JSON.stringify(fel));
  if (mode !== 'clash') check(`${mode}: varje runda har både lätta, medelsvåra och svåra frågor när den räcker till det`, thin === 0, `(${thin} ensidiga)`);
  const want = byChance(starts, heap);
  check(`${mode}: spelen börjar med olika frågor`, first.size > .8 * want, `(${first.size} olika på ${games} spel, rättvis slump ger ungefär ${Math.round(want)})`);
}
// Pausen där spelet säger till: ensam spelare får en skärm bara när svårigheten byts, flera får den när telefonen ändå lämnas över
{
  const play = g => { const seen = []; while (g.phase !== 'final') { seen.push(`${g.phase}${g.phase === 'roundIntro' || g.phase === 'roundEnd' ? '' : g.i}`); if (g.phase === 'question') { E.prepare(g, FULL); E.answer(g, FULL, true); } else E.advance(g); } return seen; };
  const solo = E.newGame({ mode: 'quick', players: table(1), types, map: FULL, seen: [] }), want = Object.keys(solo.rounds[0].steps || {}).filter(i => +i).map(i => 'pass' + i);
  const got = play(solo).filter(x => x.startsWith('pass'));
  check('ensam spelare: en paus vid varje byte av svårighet och ingen annars', want.length > 1 && got.join() === want.join(), `(${got.join(' ') || 'ingen paus'})`);
  const two = E.newGame({ mode: 'evening', players: table(2), types, map: FULL, seen: [] });
  check('flera spelare: telefonen lämnas över före varje fråga, som förut', play(two).filter(x => x.startsWith('pass')).length === two.used.length);
  // Ett spel som sparades i en äldre version har ingen steps. Då säger spelet inget, men det går att spela klart.
  const old = E.newGame({ mode: 'quick', players: table(1), types, map: FULL, seen: [] }); old.rounds.forEach(r => { delete r.steps; });
  check('ett sparat spel från en äldre version går att spela klart', !play(old).some(x => x.startsWith('pass')));
}
// Bara några få egna frågor: spelarna kan få olika svåra frågor i samma varv. Då säger spelet inget om poängen, för det skulle bli fel för någon.
{
  let fel = 0, tyst = 0;
  for (let k = 0; k < 200; k++) {
    const n = 2 + k % 3, map = Object.fromEntries(E.shuffle(Object.values(FULL).filter(q => q.type === 'classic' && !q.cult)).slice(0, n + k % 5).map(q => [q.id, q]));
    const g = E.newGame({ mode: 'quick', players: table(n), types, map, seen: [] });
    for (const r of g.rounds) { const laps = Array.from({ length: r.qs.length / n }, (_, i) => r.qs.slice(i * n, i * n + n).map(id => levelOf(map[id]))); if (laps.some(l => new Set(l).size > 1)) { tyst++; if (Object.keys(r.steps || {}).length) fel++; } }
  }
  check('blandat varv: spelet lovar inga poäng', fel === 0 && tyst > 20, `(${tyst} rundor, ${fel} fel)`);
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

// Omväxling mellan frågetyperna får inte kosta en upprepning. Här är alla ordna och siffran om Sverige sedda men inte de om Finland:
// då blir det vanliga frågor till båda, i stället för en sedd fråga till den ena.
for (const [n, cu] of [[2, ['se', 'fi']], [4, ['se', 'fi', 'de', 'us']]]) {
  const map = Object.fromEntries(Object.values(FULL).filter(q => cu.includes(q.cult)).map(q => [q.id, q]));
  const seen = Object.values(map).filter(q => q.cult === 'se' && (q.type === 'order' || q.type === 'number')).map(q => q.id); let old = 0;
  for (let k = 0; k < 100; k++) old += E.newGame({ mode: 'clash', players: table(n, cu), types, map, seen }).used.filter(id => seen.includes(id)).length;
  check(`clash, ${n} spelare: en osedd fråga går före omväxling`, old === 0, `(${old} upprepningar på 100 spel)`);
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
// Få egna frågor av olika sort: tar de vanliga slut kommer ledtrådarna ändå med
{
  const mine = [{ type: 'classic', d: 2, q: 'F1', a: 'a', w: ['b', 'c', 'd'] }, { type: 'classic', d: 1, q: 'F2', a: 'a', w: ['b', 'c', 'd'] }, { type: 'classic', d: 3, q: 'F3', a: 'a', w: ['b', 'c', 'd'] }, { type: 'clues', d: 3, q: 'F4', a: 'a', w: ['b', 'c', 'd'], clues: ['x', 'y', 'z'] }];
  const map = E.pool([{ id: 'custom', questions: mine }], { custom: true }), g = E.newGame({ mode: 'quick', players: table(1), types, map, seen: [] });
  check('få egna frågor: även ledtrådarna kommer med', g.used.length === 4, `(${g.used.length} av 4)`);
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
