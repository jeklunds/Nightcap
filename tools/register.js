// Bygger packs/register.js, listan över alla frågepaket som appen läser vid start.
// Kör: node tools/register.js          efter varje ändring i packs/
//      node tools/register.js --kolla  testar bara att registret stämmer med filerna
// Nytt land: lägg en fil i packs/land/ och kör det här. Ingen annan fil behöver ändras.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const { root, load, LAND_CATS } = require('./paket');
const sum = s => crypto.createHash('sha1').update(s).digest('hex').slice(0, 8);
const count = (l, f) => l.reduce((a, q) => { const k = f(q); a[k] = (a[k] || 0) + 1; return a; }, {});

const packs = load().map(p => {
  const { raw, questions, file, kind, ...head } = p, d = count(questions, q => q.d);
  // h = filens fingeravtryck. Ändras en fråga ändras h, och telefonerna hämtar just den filen på nytt.
  return Object.assign({ file, kind }, head, { langs: ['sv', 'en'], n: questions.length, d: [d[1] || 0, d[2] || 0, d[3] || 0], types: count(questions, q => q.type), kb: Math.round(Buffer.byteLength(raw) / 1024), h: sum(raw) });
});
const body = '[\n' + packs.map(p => JSON.stringify(p)).join(',\n') + '\n]';
const out = `// Skapas av tools/register.js. Ändra inte för hand.\nself.NC_REGISTER={h:'${sum(body)}',landCats:${JSON.stringify(LAND_CATS)},packs:${body}};\n`;
const dst = path.join(root, 'packs', 'register.js');
if (process.argv.includes('--kolla')) {
  const ok = fs.existsSync(dst) && fs.readFileSync(dst, 'utf8') === out;
  console.log(ok ? 'OK   registret stämmer med paketfilerna' : 'FEL  registret är gammalt, kör node tools/register.js');
  process.exit(ok ? 0 : 1);
}
fs.writeFileSync(dst, out);
console.log(`${packs.length} paket, ${packs.reduce((a, p) => a + p.n, 0)} frågor, register ${Math.round(out.length / 1024)} kB`);
