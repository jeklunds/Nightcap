// Delad hjälpkod för testerna: läser alla paketfiler under packs/ och slår ihop dem som loader.js gör i appen.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
function loadPacks() {
  global.window = {};
  const files = walk(path.join(root, 'packs')).filter(f => f.endsWith('.js') && path.basename(f) !== 'registry.js').sort();
  for (const f of files) { delete require.cache[f]; require(f); }
  const P = window.QUIZ_PACKS;
  const packs = P.filter(p => !p.addTo).map(p => Object.assign({}, p, { questions: p.questions.slice() }));
  for (const x of P.filter(p => p.addTo)) {
    const t = packs.find(p => p.id === x.addTo);
    if (!t) throw new Error('paket saknar mål: ' + x.addTo);
    t.questions.push(...x.questions);
  }
  return packs;
}
module.exports = { root, loadPacks };
