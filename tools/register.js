// Bygger packs/register.js, listan över alla frågepaket som appen läser vid start.
// Kör: node tools/register.js          efter varje ändring i packs/
//      node tools/register.js --kolla  testar bara att registret stämmer med filerna
// Nytt land: lägg en fil i packs/land/ och kör det här. Ingen annan fil behöver ändras.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const { root, load, LAND_CATS } = require('./paket');
const sum = s => crypto.createHash('sha1').update(s).digest('hex').slice(0, 8);
const count = (l, f) => l.reduce((a, q) => { const k = f(q); a[k] = (a[k] || 0) + 1; return a; }, {});

// Landets plakett: värdena står i paketfilen ("plak") och bilderna i img/land/<kod>/. Fingeravtrycket gäller alla fem bilderna.
const PLAK = ['ram', 'kant', 'falt', 'ben', 'kropp'], MAX_KB = 150;
function plak(p) {
  const bufs = PLAK.map(n => {
    const f = path.join(root, 'img/land', p.culture, n + '.webp');
    if (!fs.existsSync(f)) throw new Error(`${p.file} har en plakett men bilden ${path.relative(root, f)} saknas`);
    return fs.readFileSync(f);
  }), kb = Math.round(bufs.reduce((a, b) => a + b.length, 0) / 1024);
  if (kb > MAX_KB) throw new Error(`Plaketten för ${p.culture} är ${kb} kB, taket är ${MAX_KB}`);
  for (const k of ['led', 'skylt', 'luft', 'text', 'figur', 'ratt', 'fel']) if (!p.plak[k]) throw new Error(`${p.file}: plak saknar ${k}`);
  return Object.assign({}, p.plak, { kb, h: sum(Buffer.concat(bufs)) });
}

const packs = load().map(p => {
  const { raw, questions, file, kind, ...head } = p, d = count(questions, q => q.d);
  // h = filens fingeravtryck. Ändras en fråga ändras h, och telefonerna hämtar just den filen på nytt.
  return Object.assign({ file, kind }, head, { langs: ['sv', 'en'], n: questions.length, d: [d[1] || 0, d[2] || 0, d[3] || 0], types: count(questions, q => q.type), kb: Math.round(Buffer.byteLength(raw) / 1024), h: sum(raw) }, p.plak ? { plak: plak(p) } : {});
});
const body = '[\n' + packs.map(p => JSON.stringify(p)).join(',\n') + '\n]';
const out = `// Skapas av tools/register.js. Ändra inte för hand.\nself.NC_REGISTER={h:'${sum(body)}',landCats:${JSON.stringify(LAND_CATS)},packs:${body}};
// Adresserna till ett lands plakettbilder, samma för appen och sw.js
self.NC_PLAK=p=>p.plak?${JSON.stringify(PLAK)}.map(n=>'img/land/'+p.culture+'/'+n+'.webp?h='+p.plak.h):[];
`;
const dst = path.join(root, 'packs', 'register.js');
if (process.argv.includes('--kolla')) {
  const ok = fs.existsSync(dst) && fs.readFileSync(dst, 'utf8') === out;
  console.log(ok ? 'OK   registret stämmer med paketfilerna' : 'FEL  registret är gammalt, kör node tools/register.js');
  process.exit(ok ? 0 : 1);
}
fs.writeFileSync(dst, out);
console.log(`${packs.length} paket, ${packs.reduce((a, p) => a + p.n, 0)} frågor, register ${Math.round(out.length / 1024)} kB`);
