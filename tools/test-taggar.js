// Testar att spelmotorn sprider ut frågor med samma ämnestagg.
// Kör: node tools/test-taggar.js   (från repots rot)
const { Engine: E, merged } = require('./paket');
const packs = merged(), P = packs;

let fail = 0;
const check = (name, ok, info) => { if (!ok) fail++; console.log((ok ? 'OK   ' : 'FEL  ') + name + (info ? '  ' + info : '')); };
const tags = q => q.tag == null ? [] : [].concat(q.tag);
const types = { classic: true, order: true, number: true, clues: true };

check('alla frågor har en ämnestagg', P.every(p => p.questions.every(q => q.tag)));

function run(mode, players, enabled, games) {
  const map = E.pool(packs, enabled);
  let roundDup = 0, gameOver = 0, again = 0, qs = 0, seen = [];
  for (let g = 0; g < games; g++) {
    const game = E.newGame({ mode, players, types, map, seen });
    const gameCount = {};
    for (const r of game.rounds) {
      const rc = {};
      for (const id of r.qs) { qs++; for (const t of tags(map[id])) { rc[t] = (rc[t] || 0) + 1; gameCount[t] = (gameCount[t] || 0) + 1; } }
      for (const t in rc) if (rc[t] > 1) roundDup += rc[t] - 1;
    }
    for (const t in gameCount) { if (gameCount[t] > 2) gameOver += gameCount[t] - 2; if (gameCount[t] > 1) again++; }
    seen = seen.concat(game.used);
  }
  return { roundDup, gameOver, qs, again: again / games };
}
const two = [{ name: 'A' }, { name: 'B' }];
const base = { base: true, oceanic: true };
// Sista siffran: hur många ämnen som i snitt får komma tillbaka senare i samma spel. I grundspelet finns det nästan alltid
// något annat att fråga om, men ett land har bara omkring 90 frågor. Utan regeln blir det ungefär 0,5 och 2,5.
for (const [name, mode, players, enabled, back] of [
  ['kvällsspel, 2 spelare', 'normal', two, base, .2],
  ['kvällsspel, 4 spelare', 'normal', [1, 2, 3, 4].map(i => ({ name: 'S' + i })), base, .2],
  ['snabbspel, 2 spelare', 'quick', two, base, .2],
  ['Culture Clash, Sverige mot Israel', 'clash', [{ name: 'A', culture: 'se' }, { name: 'B', culture: 'il' }], { 'culture-se': true, 'culture-au': true, 'culture-fi': true, 'culture-il': true }, 1.5],
  ['Culture Clash, Australien mot Finland', 'clash', [{ name: 'A', culture: 'au' }, { name: 'B', culture: 'fi' }], { 'culture-se': true, 'culture-au': true, 'culture-fi': true, 'culture-il': true }, 1.5],
]) {
  const r = run(mode, players, enabled, 30);
  check(name + ': aldrig samma ämne två gånger i en runda', r.roundDup === 0, `(${r.qs} frågor i 30 spel, ${r.roundDup} krockar)`);
  check(name + ': högst två av samma ämne per spel', r.gameOver === 0, `(${r.gameOver} över taket)`);
  check(name + ': ämnet kommer sällan tillbaka i samma spel', r.again <= back, `(${r.again.toFixed(2)} ämnen per spel, högst ${back})`);
}
// Liten pool: regeln ska släppa i stället för att spelet får för få frågor
const tiny = { id: 'tiny', questions: Array.from({ length: 8 }, (_, i) => ({ type: 'classic', d: 1, q: ['F' + i, 'Q' + i], a: 'a', w: ['b', 'c', 'd'], tag: 'samma' })) };
const tmap = E.pool([tiny], { tiny: true });
const tg = E.newGame({ mode: 'quick', players: two, types, map: tmap, seen: [] });
check('liten pool med samma tagg: regeln släpper', tg.rounds[0].qs.length >= 6, `(${tg.rounds[0].qs.length} frågor)`);
// Men en fråga som ni redan har sett är värre än ett ämne som kommer tillbaka.
// Tolv ämnen med två osedda frågor var, och 48 sedda frågor om annat: då ska alla 24 osedda komma med.
const make = (n, name, tag) => Array.from({ length: n }, (_, i) => ({ type: 'classic', d: 1 + i % 3, q: [name + i, name + i], a: 'a', w: ['b', 'c', 'd'], tag: tag + i }));
const omap = E.pool([{ id: 'p', questions: [...make(12, 'A', 'ämne'), ...make(12, 'B', 'ämne'), ...make(48, 'C', 'annat')] }], { p: true });
const oseen = Object.keys(omap).filter(id => omap[id].tag.startsWith('annat'));
const unseen = E.newGame({ mode: 'normal', players: two, types, map: omap, seen: oseen }).used.filter(id => !oseen.includes(id)).length;
check('osedda frågor går före ett nytt ämne', unseen === 24, `(${unseen} av 24 osedda kom med)`);
// Taggen får inte ändra frågans id (sedda frågor och statistik ska gälla som förut)
const q = { type: 'classic', q: ['a', 'b'], a: 'x', w: ['y'], d: 1 };
check('taggen ändrar inte frågans id', E.qid('p', q) === E.qid('p', Object.assign({ tag: 'z' }, q)));
process.exit(fail ? 1 : 0);
