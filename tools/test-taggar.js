// Testar att spelmotorn sprider ut frågor med samma ämnestagg.
// Kör: node tools/test-taggar.js   (från repots rot)
const fs = require('fs'), path = require('path');
global.window = {};
const root = path.join(__dirname, '..');
for (const f of fs.readdirSync(path.join(root, 'packs'))) require(path.join(root, 'packs', f));
require(path.join(root, 'engine.js'));
const E = window.Engine, P = window.QUIZ_PACKS;
// Samma sammanslagning som app.js gör: paket med addTo läggs in i sitt målpaket
const packs = P.filter(p => !p.addTo).map(p => Object.assign({}, p, { questions: p.questions.slice() }));
for (const x of P.filter(p => p.addTo)) { const t = packs.find(p => p.id === x.addTo); if (t) t.questions.push(...x.questions); }

let fail = 0;
const check = (name, ok, info) => { if (!ok) fail++; console.log((ok ? 'OK   ' : 'FEL  ') + name + (info ? '  ' + info : '')); };
const tags = q => q.tag == null ? [] : [].concat(q.tag);
const types = { classic: true, order: true, number: true, compare: true };

check('alla frågor har en ämnestagg', P.every(p => p.questions.every(q => q.tag)));

function run(mode, players, enabled, games) {
  const map = E.pool(packs, enabled);
  let roundDup = 0, gameOver = 0, qs = 0, seen = [];
  for (let g = 0; g < games; g++) {
    const game = E.newGame({ mode, players, types, map, seen });
    const gameCount = {};
    for (const r of game.rounds) {
      const rc = {};
      for (const id of r.qs) { qs++; for (const t of tags(map[id])) { rc[t] = (rc[t] || 0) + 1; gameCount[t] = (gameCount[t] || 0) + 1; } }
      for (const t in rc) if (rc[t] > 1) roundDup += rc[t] - 1;
    }
    for (const t in gameCount) if (gameCount[t] > 2) gameOver += gameCount[t] - 2;
    seen = seen.concat(game.used);
  }
  return { roundDup, gameOver, qs };
}
const two = [{ name: 'A' }, { name: 'B' }];
const base = { base: true, oceanic: true };
for (const [name, mode, players, enabled] of [
  ['kvällsspel, 2 spelare', 'normal', two, base],
  ['kvällsspel, 4 spelare', 'normal', [1, 2, 3, 4].map(i => ({ name: 'S' + i })), base],
  ['snabbspel, 2 spelare', 'quick', two, base],
  ['Culture Clash, Sverige mot Israel', 'clash', [{ name: 'A', culture: 'se' }, { name: 'B', culture: 'il' }], { 'culture-se': true, 'culture-au': true, 'culture-fi': true, 'culture-il': true }],
  ['Culture Clash, Australien mot Finland', 'clash', [{ name: 'A', culture: 'au' }, { name: 'B', culture: 'fi' }], { 'culture-se': true, 'culture-au': true, 'culture-fi': true, 'culture-il': true }],
]) {
  const r = run(mode, players, enabled, 30);
  check(name + ': aldrig samma ämne två gånger i en runda', r.roundDup === 0, `(${r.qs} frågor i 30 spel, ${r.roundDup} krockar)`);
  check(name + ': högst två av samma ämne per spel', r.gameOver === 0, `(${r.gameOver} över taket)`);
}
// Liten pool: regeln ska släppa i stället för att spelet får för få frågor
const tiny = { id: 'tiny', questions: Array.from({ length: 8 }, (_, i) => ({ type: 'classic', d: 1, q: ['F' + i, 'Q' + i], a: 'a', w: ['b', 'c', 'd'], tag: 'samma' })) };
const tmap = E.pool([tiny], { tiny: true });
const tg = E.newGame({ mode: 'quick', players: two, types, map: tmap, seen: [] });
check('liten pool med samma tagg: regeln släpper', tg.rounds[0].qs.length >= 6, `(${tg.rounds[0].qs.length} frågor)`);
// Taggen får inte ändra frågans id (sedda frågor och statistik ska gälla som förut)
const q = { type: 'classic', q: ['a', 'b'], a: 'x', w: ['y'], d: 1 };
check('taggen ändrar inte frågans id', E.qid('p', q) === E.qid('p', Object.assign({ tag: 'z' }, q)));
process.exit(fail ? 1 : 0);
