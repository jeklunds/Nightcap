// node tools/medaljonger/rita.js [namn ...]  ->  tools/medaljonger/arbete/<namn>.png (höjdkartor)
// Kör sedan: python3 tools/medaljonger/pressa.py [namn ...]
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), M = require('./motiv');
const ut = path.join(__dirname, 'arbete'), vill = process.argv.slice(2);
(async () => {
  fs.mkdirSync(ut, { recursive: true });
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1000, height: 1000 } });
  const font = fs.readFileSync(path.join(__dirname, '../../fonts/young-serif.ttf')).toString('base64');
  for (const [n, s] of Object.entries(M)) {
    if (vill.length && !vill.includes(n)) continue;
    await p.setContent(`<style>@font-face{font-family:"Young Serif";src:url(data:font/ttf;base64,${font})}body{margin:0;background:#000}</style><svg width="1000" height="1000" viewBox="0 0 100 100">${s}</svg>`);
    await p.evaluate(() => document.fonts.load('20px "Young Serif"').then(() => document.fonts.ready));
    await p.screenshot({ path: path.join(ut, n + '.png') });
  }
  await b.close();
})();
