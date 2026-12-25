// Rummens lampor, lister och småsaker. Kör: node tools/rum/rita.js  ->  tools/rum/arbete/*.png (rena teckningar). Kör sedan: python3 tools/rum/pressa.py
const { chromium } = require('playwright'), fs = require('fs'), ut = `${__dirname}/arbete`;
(async () => {
  fs.mkdirSync(ut, { recursive: true });
  const b = await chromium.launch(), p = await b.newPage(); let fel = 0; p.on('pageerror', e => { fel = 1; console.error(e.message); });
  for (const f of ['../landstema/verkstad.js', 'teckningar.js']) await p.addScriptTag({ path: `${__dirname}/${f}` });
  const r = await p.evaluate(() => Object.fromEntries(Object.entries(SAKER).map(([n, f]) => [n, f().canvas.toDataURL()])));
  for (const [n, d] of Object.entries(r)) fs.writeFileSync(`${ut}/${n}.png`, Buffer.from(d.split(',')[1], 'base64'));
  await b.close(); process.exit(fel);
})();
