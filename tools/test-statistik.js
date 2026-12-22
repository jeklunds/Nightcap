// Testar statistiken: topplista, dueller, rekord, sparade namn och gammal historik.
// Kör: node tools/test-statistik.js   (från repots rot)
const path = require('path');
global.window = {};
require(path.join(__dirname, '..', 'stats.js'));
require(path.join(__dirname, '..', 'engine.js'));
const S = window.Stats, E = window.Engine;
let fail = 0;
const eq = (name, got, want) => { const ok = JSON.stringify(got) === JSON.stringify(want); if (!ok) fail++; console.log((ok ? 'OK   ' : 'FEL  ') + name + (ok ? '' : `  fick ${JSON.stringify(got)}, väntade ${JSON.stringify(want)}`)); };

const D = (d, h = 20) => new Date(2026, 11, d, h).getTime();
const p = (n, s, b = 1, c, r = 5, w = 5) => Object.assign({ n, s, r, w, b }, c ? { c } : {});
const ev = (t, ps, mode = 'evening', team = 0) => ({ t, mode, team, p: ps });

// --- Gammal historik (version 17 och tidigare: varken lag, datum eller kategorier) ---
const old = [
  { t: D(1), mode: 'evening', p: [p('Joel', 20, 4), p('Daniella', 25, 6)] },
  { t: D(2), mode: 'evening', p: [p('Lag Blixt', 40, 9), p('Lag Kaos', 30)] },
  { t: D(3), mode: 'quick', p: [p('joel ', 50, 3), p('Daniella', 10)] },
  { t: D(4), mode: 'evening', p: [p('Joel', 60, 8)] },
  { t: D(5), mode: 'evening', p: [p('Räven', 10), p('Uven', 12)] }
];
const nz = S.normalize(old, ['Räven', 'Uven']);
eq('gamla lagspel känns igen', nz.h.map(e => e.team), [0, 1, 0, 0, 1]);
eq('normalisering behövs bara en gång', S.normalize(nz.h, []).changed, false);
eq('inga spel försvinner', nz.h.length, old.length);
eq('trasig historik kraschar inte', S.normalize([null, {}, { p: [] }], []).h, []);
let b = S.build(nz.h);
eq('lag hamnar inte bland spelarna', [b.players.map(a => a.name).sort(), b.teams.length], [['Daniella', 'Joel'], 4]);
const J = b.by.joel, Da = b.by.daniella;
eq('vinster räknar snabbspel men inte solo', [J.wins, Da.wins, J.games, J.solo], [1, 1, 2, 1]);
eq('poäng per fråga: snabbspel men inte solo. Bästa kväll: inget av dem', [J.ppq, J.bestNight.s], [3.5, 20]);
eq('kvällsrekord: inte solo eller lag', [b.rec.night.n, b.rec.night.v], ['Daniella', 25]);
eq('svit får komma från solo', [b.rec.streak.n, b.rec.streak.v], ['Joel', 8]);
eq('gammal historik har ingen bästa kategori', J.bestCat, null);

// --- Kvällar ---
b = S.build([ev(D(1, 21), [p('A', 1), p('B', 2)]), ev(D(2, 1), [p('A', 1), p('B', 2)], 'quick'), ev(D(2, 20), [p('A', 3), p('B', 3)])]);
eq('efter midnatt är samma kväll', b.by.a.nights, 2);
eq('delad seger är vinst för båda', [b.by.a.wins, b.by.b.wins], [1, 3]);
eq('delad seger har ingen segermarginal', b.by.a.margin, 0);

// --- Rättvis ranking ---
const veteran = Array.from({ length: 10 }, (_, i) => ev(D(i + 1), [p('Gammal', i < 6 ? 9 : 3), p('Kompis', 5)]));
const newbie = [11, 12, 13].map(i => ev(D(i), [p('Ny', 9), p('Kompis', 5)]));
b = S.build(veteran.concat(newbie.slice(0, 2)));
eq('under tre kvällar: visas men rankas inte', [b.by.ny.ranked, b.by.ny.rank, b.players[2].name], [false, null, 'Ny']);
b = S.build(veteran.concat(newbie));
eq('ny spelare med högre vinstprocent går förbi den med fler vinster', b.players.map(a => [a.name, a.rank, a.wins]), [['Ny', 1, 3], ['Gammal', 2, 6], ['Kompis', 3, 4]]);
const same = [1, 2, 3, 4].map(i => ev(D(i), [p('A', i % 2 ? 9 : 5), p('B', i % 2 ? 8 : 10)]));
eq('lika vinstprocent avgörs av poäng per fråga', S.build(same).players.map(a => [a.name, a.rank]), [['B', 1], ['A', 2]]);
eq('helt lika ger delad plats', S.build([1, 2, 3].map(i => ev(D(i), [p('A', 5), p('B', 5)]))).players.map(a => a.rank), [1, 1]);
eq('tre spel samma kväll är en kväll', S.build([19, 20, 21].map(x => ev(D(1, x), [p('A', 5), p('B', 4)]))).by.a.ranked, false);
const mix = veteran.concat(newbie, [ev(D(14), [p('Gammal', 5), p('Ny', 4), p('Kompis', 9)])]);
eq('spelat ihop: bara gemensamma spel, bara gruppen jämförs', S.build(S.together(mix, ['gammal', 'ny'])).players.map(a => [a.name, a.games, a.wins]), [['Gammal', 1, 1], ['Ny', 1, 0]]);
eq('spelat ihop: ingen grupp ger tom lista', S.together(mix, ['gammal']), []);

// --- Kategorier och dueller ---
const hist = [
  ev(D(1), [p('A', 10, 2, { geo: [3, 3], hist: [1, 1] }), p('B', 5, 2, { geo: [1, 3], hist: [2, 3] }), p('C', 7)]),
  ev(D(2), [p('A', 4, 2, { geo: [2, 3], hist: [0, 3] }), p('B', 5, 2, { geo: [2, 3], hist: [3, 3] })]),
  ev(D(3), [p('A', 4), p('B', 4)]),
  ev(D(4), [p('A', 9), p('B', 4)]),
  ev(D(5), [p('A', 9), p('B', 4)]),
  ev(D(5), [p('A', 9), p('B', 4)], 'evening', 1),
  ev(D(6), [p('A', 9, 5, { geo: [9, 9] })])
];
let d = S.duel(hist, 'a', 'B');
eq('duell: vinster och oavgjort', [d.a.w, d.b.w, d.dr, d.games.length], [3, 1, 1, 5]);
eq('duell: svit', d.run, { w: 0, n: 2 });
eq('duell: bara gemensamma spel ger kategorier', d.cats.map(c => [c.c, c.a, c.b, c.best]), [['geo', [5, 6], [3, 6], 0], ['hist', [1, 4], [5, 6], 1]]);
eq('duell: A mot C räknar inbördes poäng', [S.duel(hist, 'A', 'C').a.w, S.duel(hist, 'B', 'C').b.w], [1, 1]);
eq('duell: ingen duell utan möte', S.duel(hist, 'A', 'X'), null);
eq('alla par, mest spelade först, ledaren först', S.duels(hist).map(x => x.a.n + x.b.n), ['AB', 'AC', 'CB']);
eq('bästa kategori', S.build(hist).by.b.bestCat.c, 'hist');
eq('en kategori med få frågor räknas inte', S.build([ev(D(1), [p('A', 1, 1, { geo: [2, 2] }), p('B', 1)])]).by.a.bestCat, null);

// --- Titlar ---
const tt = S.titles(S.build(hist).players);
eq('en titel har högst en innehavare', Object.values(tt).flat().map(x => x.id).length, new Set(Object.values(tt).flat().map(x => x.id)).size);
eq('mästartiteln går till ettan i topplistan', S.titles(S.build(veteran.concat(newbie)).players).ny[0].id, 'champ');
eq('ensam spelare får inga titlar', S.titles(S.build([ev(D(1), [p('A', 5)])]).players), { a: [] });

// --- Kvällens nyheter ---
const kinds = h => S.night(h).items.map(i => i.k + ':' + (i.who || ''));
eq('första kvällen', kinds(hist.slice(0, 1)), ['first:']);
eq('nytt klubbrekord och med i topplistan', kinds([ev(D(1), [p('A', 10), p('B', 5)]), ev(D(2), [p('A', 6), p('B', 9)]), ev(D(3), [p('A', 6), p('B', 20)])]), ['night:B', 'margin:B', 'ranked:A']);
eq('ny etta i topplistan', kinds(veteran.concat(newbie)), ['lead:Ny', 'ownRun:Ny']);
eq('eget rekord', kinds([ev(D(1), [p('A', 30), p('B', 5)]), ev(D(2), [p('A', 31), p('B', 9)])]).includes('ownNight:B'), true);
eq('femte vinsten', kinds([1, 2, 3, 4, 5].map(i => ev(D(i), [p('A', 9), p('B', 5)]))).includes('wins:A'), true);
eq('ett lika resultat är inget rekord', kinds([ev(D(1), [p('A', 9), p('B', 5)]), ev(D(2), [p('A', 9), p('B', 5)])]), []);
eq('solo ger inga vinster eller dueller', S.night([ev(D(1), [p('A', 9), p('B', 5)]), ev(D(2), [p('A', 99, 1)])]), { items: [], duels: [] });
eq('lag ger inga nyheter', S.night([ev(D(1), [p('A', 9), p('B', 5)]), ev(D(2), [p('A', 99), p('B', 1)], 'evening', 1)]), { items: [], duels: [] });
eq('nykomling kraschar inte', S.night([ev(D(1), [p('A', 9), p('B', 5)]), ev(D(2), [p('C', 99), p('B', 1)])]).duels, [['c', 'b']]);
eq('sex spelare ger 15 dueller', S.night([ev(D(1), [1, 2, 3, 4, 5, 6].map(i => p('S' + i, i)))]).duels.length, 15);

// --- Namn ---
eq('nästan rätt namn', [S.near('Daniela', ['Joel', 'Daniella']), S.near('Jole', ['Joel']), S.near('Danielal', ['Daniella'])], ['Daniella', 'Joel', 'Daniella']);
eq('andra namn lämnas ifred', [S.near('Joel', ['Joel']), S.near('Eva', ['Ewa']), S.near('Maria', ['Daniella']), S.near('Anders', ['Andrea'])], [null, null, null, null]);
const two = [ev(D(1), [p('Daniela', 9), p('Joel', 5)]), ev(D(2), [p('Daniella', 9), p('Joel', 5)])];
eq('stavningar kan slås ihop', [S.canMerge(two, 'Daniela', 'Daniella'), S.build(S.rename(two, 'Daniela', 'Daniella')).by.daniella.wins], [true, 2]);
eq('två som mötts kan inte slås ihop', S.canMerge(two, 'Joel', 'Daniella'), false);

// --- Ta bort spelare ---
const three = [ev(D(1), [p('Joel', 9), p('Daniella', 5)]), ev(D(2), [p('Daniella', 9)]), ev(D(3), [p('Joel', 4), p('Daniella', 7)])];
const fg = S.forget(three, ' daniella');
eq('borttagen spelare finns inte kvar', [S.build(fg).by.daniella, S.gamesOf(three, 'Daniella')], [undefined, 3]);
eq('spel utan någon kvar försvinner, andra blir ensamspel', [fg.length, fg.map(e => e.p.length)], [2, [1, 1]]);
eq('originalet ändras inte', three[0].p.length, 2);

// --- Motorn sparar det statistiken behöver ---
const map = { x: { id: 'x', pack: 'base', type: 'number', d: 3, c: 'geo', q: 'q', a: 1 }, y: { id: 'y', pack: 'oceanic', type: 'number', d: 1, q: 'q', a: 1 }, z: { id: 'z', pack: 'custom', type: 'number', d: 1, q: 'q', a: 1 } };
const g = { players: [{ score: 0, roundScores: [], st: { right: 0, wrong: 0, streak: 0, best: 0, hard: 0, byType: {} } }], rounds: [{ qs: ['x', 'y', 'z'] }], r: 0, i: 0 };
E.answer(g, map, true); g.i = 1; E.answer(g, map, false); g.i = 2; E.answer(g, map, true);
eq('motorn räknar kategorier, även i ett spel som startades i en äldre version', [g.players[0].st.cat, g.players[0].st.d3], [{ geo: [1, 1], oceanic: [0, 1] }, [1, 1]]);

console.log(fail ? `\n${fail} fel` : '\nAllt stämmer');
process.exit(fail ? 1 : 0);
