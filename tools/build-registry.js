// Bygger packs/registry.js: paketlistan som appen och service workern läser.
// Lägg en ny fil i packs/base/ (kategori) eller packs/countries/ (land) och kör:  node tools/build-registry.js
// Inget annat behöver ändras: landets namn, flagga, färger och antal frågor läses ur paketfilen.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const dir = path.join(root, 'packs');
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const files = walk(dir).filter(f => f.endsWith('.js') && path.basename(f) !== 'registry.js').sort();
const packs = [];
for (const f of files) {
  global.window = {};
  delete require.cache[f];
  require(f);
  const list = window.QUIZ_PACKS || [];
  if (list.length !== 1) throw new Error(f + ': en fil ska innehålla exakt ett paket');
  const p = list[0];
  const e = { file: path.relative(root, f).split(path.sep).join('/'), id: p.addTo || p.id };
  if (p.addTo) e.addTo = p.addTo;
  e.kind = p.kind || (p.culture ? 'country' : 'extra');
  if (p.cat) e.cat = p.cat;
  if (p.culture) e.culture = p.culture;
  e.core = !!p.core;
  e.n = (p.questions || []).length;
  e.bytes = fs.statSync(f).size;
  e.langs = ['sv', 'en'];
  for (const k of ['name', 'adj', 'desc', 'expert', 'theme', 'flag', 'tone', 'quips', 'titles']) if (p[k] !== undefined && !p.addTo) e[k] = p[k];
  packs.push(e);
}
const out = '// Genererad av tools/build-registry.js. Ändra inte för hand.\n(window.NC_REGISTRY = {\n  packs: [\n' + packs.map(p => '    ' + JSON.stringify(p)).join(',\n') + '\n  ]\n});\n';
fs.writeFileSync(path.join(dir, 'registry.js'), out.replace('(window.NC_REGISTRY', '(globalThis.NC_REGISTRY'));
const c = packs.filter(p => p.kind === 'country');
console.log('registry: ' + packs.length + ' filer, ' + packs.reduce((s, p) => s + p.n, 0) + ' frågor, ' + c.length + ' länder (' + c.map(p => p.culture).join(', ') + ')');
