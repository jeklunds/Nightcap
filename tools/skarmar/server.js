// Enkel statisk server för en mapp, till skärmbilder och prov. Med nat.fore(sökväg, svar, fråga) kan proven göra nätet dåligt:
// ger den true har den tagit hand om svaret själv. Med nat.byt(sökväg, innehåll) kan de släppa en ny version.
// Är nat.logg en lista skrivs allt som hämtas upp där: vad (p), om det är sw.js som frågar (sw) och om allt kom fram (klar).
const http = require('http'), fs = require('fs'), path = require('path');
const T = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', ttf: 'font/ttf', woff2: 'font/woff2', webmanifest: 'application/manifest+json', svg: 'image/svg+xml' };
module.exports = (root, nat = {}) => new Promise(ok => {
  const s = http.createServer(async (q, r) => {
    let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(root, p);
    const bro = q.headers['x-bro'];                      // webkit.js läser startsidan för egen del, det är inte appen som frågar
    if (nat.logg && !bro) { const x = { p, sw: /\/sw\.js$/.test(q.headers.referer || ''), klar: false }; nat.logg.push(x); r.on('finish', () => { x.klar = r.statusCode === 200; }); }
    if (nat.fore && !bro && await nat.fore(p, r, q)) return;
    if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': T[f.split('.').pop()] || 'application/octet-stream', 'cache-control': 'no-store' });
    if (nat.byt && /\.(js|json|css|html)$/.test(f)) return r.end(nat.byt(p, fs.readFileSync(f, 'utf8')));
    fs.createReadStream(f).pipe(r);
  });
  s.listen(0, '127.0.0.1', () => ok({ url: `http://127.0.0.1:${s.address().port}/`, close: () => { s.closeAllConnections(); s.close(); } }));
});
