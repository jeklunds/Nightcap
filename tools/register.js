// Bygger packs/register.js, listan över alla frågepaket som appen läser vid start, och skriver versionen och alla fingeravtryck i sw.js.
// Kör: node tools/register.js          efter varje ändring i packs/ eller i någon av appens filer
//      node tools/register.js --kolla  testar bara att allt stämmer
// Nytt land: lägg en fil i packs/land/ och kör det här. Ingen annan fil behöver ändras.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const { root, load, LAND_CATS } = require('./paket');
const sum = s => crypto.createHash('sha1').update(s).digest('hex').slice(0, 8);
const count = (l, f) => l.reduce((a, q) => { const k = f(q); a[k] = (a[k] || 0) + 1; return a; }, {});

// Landets plakett: värdena står i paketfilen ("plak") och bilderna i img/land/<kod>/. Fingeravtrycket gäller alla fyra bilderna.
const PLAK = ['ram', 'falt', 'ben', 'kropp'], MAX_KB = 150;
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

function register() {
  const packs = load().map(p => {
    const { raw, questions, file, kind, ...head } = p, d = count(questions, q => q.d);
    // h = filens fingeravtryck. Ändras en fråga ändras h, och telefonerna hämtar just den filen på nytt.
    return Object.assign({ file, kind }, head, { langs: ['sv', 'en'], n: questions.length, d: [d[1] || 0, d[2] || 0, d[3] || 0], types: count(questions, q => q.type), kb: Math.round(Buffer.byteLength(raw) / 1024), h: sum(raw) }, p.plak ? { plak: plak(p) } : {});
  });
  const body = '[\n' + packs.map(p => JSON.stringify(p)).join(',\n') + '\n]';
  return { packs, out: `// Skapas av tools/register.js. Ändra inte för hand.\nself.NC_REGISTER={h:'${sum(body)}',landCats:${JSON.stringify(LAND_CATS)},packs:${body}};
// Adressen till ett lands plakettbilder
self.NC_PLAK=p=>p.plak?${JSON.stringify(PLAK)}.map(n=>'img/land/'+p.culture+'/'+n+'.webp?h='+p.plak.h):[];
` };
}

// sw.js med rätt versionsnummer och rätt listor. text = sw.js som den är, las = läser en av appens filer.
// Ändras en enda fil ändras sw.js, och det märker alla telefoner. Äldre iPhones märker inget om bara en fil som sw.js läser in har ändrats.
function sw(text, las) {
  const ver = (/NC_VERSION='(\d+)'/.exec(las('version.js')) || [])[1], self = {}, byt = (t, re, ny) => { if (!re.test(t)) throw new Error('hittar inte ' + re + ' i sw.js'); return t.replace(re, () => ny); };
  if (!ver) throw new Error("version.js ska ha ett heltal: self.NC_VERSION='26';");
  new Function('self', String(las('packs/register.js')))(self);
  const namn = /\nconst FILES=\[\n([^]*?)\n\];/.exec(text)[1].split('\n').map(r => /"([^"]+)"/.exec(r)[1]);
  const files = namn.map(f => { const b = Buffer.from(las(f === './' ? 'index.html' : f)); return JSON.stringify([f, sum(b), b.length]); });
  const paket = self.NC_REGISTER.packs.map(p => JSON.stringify([p.file, p.h, p.kb, +(p.kind === 'bas'), +!!p.std].concat(p.plak ? [self.NC_PLAK(p), p.plak.kb] : [])));
  text = byt(text, /^\/\/ Nightcap version \d+/, '// Nightcap version ' + ver);
  text = byt(text, /\nconst VERSION='[^']*';\nconst APP='[^']*';/, `\nconst VERSION='${ver}';\nconst APP='nightcap-v${ver}-${sum(files.join() + paket.join())}';`);
  text = byt(text, /\nconst FILES=\[\n[^]*?\n\];/, `\nconst FILES=[\n${files.join(',\n')}\n];`);
  return byt(text, /\nconst PAKET=\[\n[^]*?\n\];/, `\nconst PAKET=[\n${paket.join(',\n')}\n];`);
}
module.exports = { sw };

if (require.main === module) {
  const { packs, out } = register(), dst = path.join(root, 'packs', 'register.js'), swFil = path.join(root, 'sw.js'), las = f => f === 'packs/register.js' ? out : fs.readFileSync(path.join(root, f));
  const swText = fs.readFileSync(swFil, 'utf8'), swOut = sw(swText, las);
  if (process.argv.includes('--kolla')) {
    const ok = fs.existsSync(dst) && fs.readFileSync(dst, 'utf8') === out, okSw = swOut === swText;
    console.log(ok ? 'OK   registret stämmer med paketfilerna' : 'FEL  registret är gammalt, kör node tools/register.js');
    console.log(okSw ? 'OK   sw.js stämmer med appens filer' : 'FEL  sw.js är gammal, kör node tools/register.js. Annars får telefonerna aldrig den nya versionen');
    process.exit(ok && okSw ? 0 : 1);
  }
  fs.writeFileSync(dst, out); if (swOut !== swText) fs.writeFileSync(swFil, swOut);
  console.log(`${packs.length} paket, ${packs.reduce((a, p) => a + p.n, 0)} frågor, register ${Math.round(out.length / 1024)} kB, ${swOut === swText ? 'sw.js oförändrad' : 'sw.js uppdaterad'}`);
}
