// Lägger ritade länder som väntar på ja i en kopia av appen, så att frågorna kan mätas och skärmarna ses innan något ändras i spelet.
// Kör efter press.py: node tools/landstema/prova.js /tmp/prov     (mappen ska vara ny eller tom)
// Värdena som annars står som "plak" i paketfilen läses ur vantar.json. Länder utan paket hoppas över.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const root = path.join(__dirname, '../..'), mapp = process.argv[2] && path.resolve(process.argv[2]);
if (!mapp) { console.error('Ange en ny mapp: node tools/landstema/prova.js /tmp/prov'); process.exit(1); }
if (fs.existsSync(mapp) && fs.readdirSync(mapp).length) { console.error(`${mapp} är inte tom. Välj en ny mapp.`); process.exit(1); }
const utom = ['.git', 'docs', 'tools/landstema/arbete', 'tools/landstema/ut'].map(d => path.join(root, d));
for (const f of fs.readdirSync(root)) fs.cpSync(path.join(root, f), path.join(mapp, f), { recursive: true, filter: s => !utom.includes(s) });
const med = [];
for (const [kod, plak] of Object.entries(JSON.parse(fs.readFileSync(path.join(__dirname, 'vantar.json'), 'utf8')))) {
  const fil = path.join(mapp, 'packs/land', kod + '.json'), bilder = path.join(__dirname, 'ut', kod);
  if (!fs.existsSync(fil)) { console.log(`${kod}: inget paket i packs/land, hoppas över`); continue; }
  if (!fs.existsSync(bilder)) { console.log(`${kod}: inte ritat här, kör rita.js och press.py först`); continue; }
  fs.cpSync(bilder, path.join(mapp, 'img/land', kod), { recursive: true });
  const { questions, ...p } = JSON.parse(fs.readFileSync(fil, 'utf8')); fs.writeFileSync(fil, JSON.stringify({ ...p, plak, questions })); med.push(kod);
}
process.stdout.write(execFileSync('node', ['tools/register.js'], { cwd: mapp }));
console.log(`Med plakett i kopian: ${med.join(', ') || 'inga nya'}\nStarta: cd ${mapp} && python3 -m http.server 8000\nMät:    node tools/landstema/mat.js 360 740 sv ${med.join()}   och samma med en`);
