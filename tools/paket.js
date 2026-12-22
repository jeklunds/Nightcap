// Läser frågepaketen från disk åt verktygen och testerna. Ingen del av själva appen.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
global.window = global.window || {};
require(path.join(root, 'engine.js'));
const Engine = window.Engine;

// Ordningen i registret: grundspelets kategorier som i spelet, sedan resepaket, sedan länder i bokstavsordning
const CATS = ['geo', 'hist', 'sci', 'nat', 'body', 'food', 'film', 'music', 'art', 'sport', 'tech', 'lang', 'faith', 'misc'];
// Culture Clash har egna kategorier. Några delar namn och medaljong med grundspelet, och räknas ihop i statistiken.
const LAND_CATS = ['food', 'hist', 'lang', 'sport', 'trad', 'people', 'life', 'faith'];
const KINDS = ['bas', 'resa', 'land'];

function files(dir = path.join(root, 'packs')) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? files(path.join(dir, e.name)) : e.name.endsWith('.json') ? [path.join(dir, e.name)] : []);
}
// Alla paketfiler: { file, raw, id, kind, culture, cat, questions ... }
function load() {
  const l = files().map(f => {
    const raw = fs.readFileSync(f, 'utf8');
    let p; try { p = JSON.parse(raw); } catch (e) { throw new Error(path.relative(root, f) + ': ' + e.message); }
    return Object.assign(p, { file: path.relative(root, f).split(path.sep).join('/'), raw });
  });
  const pos = p => p.kind === 'bas' ? CATS.indexOf(p.cat) : 0;
  return l.sort((a, b) => KINDS.indexOf(a.kind) - KINDS.indexOf(b.kind) || pos(a) - pos(b) || (a.name ? Engine.text(a.name, 'sv').localeCompare(Engine.text(b.name, 'sv'), 'sv') : 0) || a.file.localeCompare(b.file));
}
// Samma sammanslagning som appen gör: filer med samma id blir ett paket
function merged(l = load()) {
  const m = new Map();
  for (const p of l) { const x = m.get(p.id); if (x) x.questions.push(...p.questions); else m.set(p.id, Object.assign({}, p, { questions: p.questions.slice() })); }
  return [...m.values()];
}
// En fråga per rad, så att ändringar går att läsa i git
function save(p) {
  const { file, raw, questions, ...head } = p;
  const H = JSON.stringify(head, null, 1).replace(/\n\}$/, '').replace(/\[\n\s+("(?:[^"\\]|\\.)*"),\n\s+("(?:[^"\\]|\\.)*")\n\s+\]/g, '[$1, $2]');
  fs.writeFileSync(path.join(root, file), H + ',\n "questions": [\n' + questions.map(q => '  ' + JSON.stringify(q)).join(',\n') + '\n ]\n}\n');
}
module.exports = { root, Engine, CATS, LAND_CATS, KINDS, load, merged, save };
