// Kör skärmproven i WebKit, samma motor som Safari på iPhone:  MOTOR=webkit node tools/skarmar/prov.js . uppdatering
// Behöver:  apt-get install -y webkit2gtk-driver xvfb
// Låtsas vara playwright men styr WebKit genom WebKitWebDriver. Bara det som Nightcaps egna verktyg använder finns med.
// Kör alltid uppdateringsproven så här efter en ändring i sw.js. Safari klarar inte allt som Chrome klarar där.
// Sidan ligger i en ram i rätt telefonstorlek, för fönstret själv kan inte bli smalare än 447 punkter.
const { spawn } = require('child_process'), http = require('http'), fs = require('fs'), os = require('os'), path = require('path');
const vanta = ms => new Promise(r => setTimeout(r, ms)), EL = 'element-6066-11e4-a52e-4f735466cecf';
let nasta = 4600 + (process.pid % 300) * 4;
const DISP = process.env.WK_DISP || String(100 + process.pid % 400);
const ren = () => { const e = { ...process.env, DISPLAY: ':' + DISP, LIBGL_ALWAYS_SOFTWARE: '1' }; for (const k of Object.keys(e)) if (/^(https?|all)_proxy$/i.test(k)) delete e[k]; e.NO_PROXY = e.no_proxy = '*'; return e; };
// GTK-inställningar: med eller utan rörelser, så att prefers-reduced-motion blir rätt
const conf = still => { const d = path.join(os.tmpdir(), 'wk-conf-' + (still ? 'still' : 'ror')); for (const v of ['gtk-3.0', 'gtk-4.0']) { fs.mkdirSync(path.join(d, v), { recursive: true }); fs.writeFileSync(path.join(d, v, 'settings.ini'), `[Settings]\ngtk-enable-animations=${still ? 0 : 1}\n`); } return d; };
class Locator {
  constructor(p, steg, n) { this.p = p; this.steg = steg; this.n = n; }
  first() { return new Locator(this.p, this.steg, 0); } nth(n) { return new Locator(this.p, this.steg, n); }
  locator(s) { return new Locator(this.p, [...this.steg, [this.n, s]]); }
  _js(f, arg) { return this.p.evaluate(({ steg, n, f, arg }) => { let l = [document]; for (const [k, s] of steg) { if (k !== undefined && k !== null && l[0] !== document) l = l[k] ? [l[k]] : []; l = l.flatMap(e => [...e.querySelectorAll(s)]); } const e = n === undefined || n === null ? l[0] : l[n]; return (0, eval)('(' + f + ')')(e, l, arg); }, { steg: this.steg, n: this.n, f: String(f), arg }); }
  count() { return this._js((e, l) => l.length); } async textContent() { await this._finns(); return this._js(e => e.textContent); } async innerText() { await this._finns(); return this._js(e => e.innerText); } allTextContents() { return this._js((e, l) => l.map(x => x.textContent)); }
  isVisible() { return this._js(e => !!e && e.getClientRects().length > 0); }
  async _finns(t = 5000) { const slut = Date.now() + t; for (;;) { if (await this._js(e => !!e && e.getClientRects().length > 0)) return; if (Date.now() > slut) throw Error('syns inte: ' + JSON.stringify(this.steg)); await vanta(30); } }
  async boundingBox() { await this._finns(); return this._js(e => { if (!e) return null; const r = e.getBoundingClientRect(); return r.width ? { x: r.left, y: r.top, width: r.width, height: r.height } : null; }); }
  async click({ position, timeout = 5000 } = {}) {
    const slut = Date.now() + timeout; let f = null;
    for (;;) {   // vänta tills den syns, står still och ligger överst
      const b = await this._js((e, l, [pos, mitt]) => { if (!e) return { nej: 'finns inte' }; if (mitt) e.scrollIntoView({ block: 'center' }); else e.scrollIntoViewIfNeeded ? e.scrollIntoViewIfNeeded() : e.scrollIntoView({ block: 'nearest' }); for (let x = e; x; x = x.parentElement) if (x.getAnimations && x.getAnimations().some(a => a.playState === 'running' && a.effect.getComputedTiming().iterations < 99)) return { nej: 'rör sig' }; const r = e.getBoundingClientRect(); if (!r.width) return { nej: 'syns inte' }; if (e.disabled) return { nej: 'avstängd' }; const x = r.left + (pos ? pos.x : r.width / 2), y = r.top + (pos ? pos.y : r.height / 2), t = document.elementFromPoint(x, y); return { x, y, nej: t && (e.contains(t) || t.contains(e)) ? '' : 'något ligger över: ' + (t && (t.className || t.tagName)) }; }, [position, !!(f && /ligger över/.test(f.nej || ''))]);
      if (!b.nej && f && Math.hypot(b.x - f.x, b.y - f.y) < .5) return this.p.touchscreen.tap(b.x, b.y);
      if (Date.now() > slut) throw Error(`klick: ${JSON.stringify(this.steg)} ${b.nej || 'rör sig'}`);
      f = b; await vanta(16);
    }
  }
  async fill(v) { await this._finns(); return this._js((e, l, v) => { e.focus(); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }, v); }
}
class Page {
  constructor(cx) { this.cx = cx; this.lyss = {}; this.rutter = []; const p = this;
    this.touchscreen = { tap: (x, y) => p.cx.S('POST', '/actions', { actions: [{ type: 'pointer', id: 'finger', parameters: { pointerType: 'mouse' }, actions: [{ type: 'pointerMove', duration: 0, origin: 'viewport', x: Math.round(x), y: Math.round(y) }, { type: 'pointerDown', button: 0 }, { type: 'pointerUp', button: 0 }] }] }) };
    this.mouse = { click: (x, y) => p.touchscreen.tap(x, y) };
    this.keyboard = { press: k => { const c = { Enter: '\uE007', Tab: '\uE004', Escape: '\uE00C', Backspace: '\uE003' }[k] || k; return p.cx.S('POST', '/actions', { actions: [{ type: 'key', id: 'tangent', actions: [{ type: 'keyDown', value: c }, { type: 'keyUp', value: c }] }] }); } }; }
  on(n, f) { (this.lyss[n] = this.lyss[n] || []).push(f); return this; } once(n, f) { return this.on(n, f); } context() { return this.cx; }
  _sag(fel) { for (const [typ, text] of fel || []) { const ut = { pageerror: text, console: { type: () => 'error', text: () => text }, requestfailed: { url: () => text } }[typ]; for (const f of this.lyss[typ] || []) f(ut); } }
  async route(m, f) { const re = m instanceof RegExp ? m : new RegExp('^' + m.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*\*/g, '§').replace(/\*/g, '[^/]*').replace(/§/g, '.*').replace(/\?/g, '.') + '$'); this.cx.rutter.push([re, f]); }
  goto(url) { const u = new URL(url); this.cx.mal = u.origin; const k = (async () => { await this.cx.S('POST', '/url', { url: this.cx.ram + '?u=' + encodeURIComponent(this.cx.fore + u.pathname + u.search) }); await this._ram(); })(); this.cx.pagar = k.catch(() => {}); return k; }
  async _ram() { await this.cx.S('POST', '/frame', { id: null }); await this.cx.S('POST', '/frame', { id: 0 }); }
  async evaluate(f, arg) {
    await this.cx.pagar;
    const kod = typeof f === 'function' ? String(f) : `() => (${f})`, script = `const cb = arguments[arguments.length - 1], arg = arguments[0]; const ta = () => { try { return (window.__fel || []).splice(0); } catch (e) { return []; } }; const plan = v => { try { return v === undefined ? null : JSON.parse(JSON.stringify(v)); } catch (e) { return null; } }; try { Promise.resolve((${kod})(arg)).then(v => cb({ v: plan(v), fel: ta() }), e => cb({ e: String(e && e.message || e), fel: ta() })); } catch (e) { cb({ e: String(e && e.message || e), fel: ta() }); }`;
    for (let i = 0; ; i++) {
      let r; try { r = await this.cx.S('POST', '/execute/async', { script, args: arg === undefined ? [null] : [arg] }); }
      catch (e) { if (i < 25 && /no such (window|frame)|stale|unload|javascript error: *$|detached/i.test(e.message)) { await vanta(60); try { await this._ram(); } catch {} continue; } throw e; }
      this._sag(r.fel); if (r.e !== undefined && r.e !== null) throw Error('page.evaluate: ' + r.e); return r.v === null ? undefined : r.v;
    }
  }
  locator(s) { return new Locator(this, [[null, s]]); }
  async waitForSelector(s, { timeout = 30000, state = 'visible' } = {}) { const slut = Date.now() + timeout; for (;;) { const ja = await this.evaluate(s => { const e = [...document.querySelectorAll(s)]; return [e.length > 0, e.some(x => x.getClientRects().length > 0 && getComputedStyle(x).visibility !== 'hidden')]; }, s); if (state === 'attached' ? ja[0] : state === 'detached' ? !ja[0] : state === 'hidden' ? !ja[1] : ja[1]) return this.locator(s); if (Date.now() > slut) throw Error(`waitForSelector ${s}: tog för lång tid`); await vanta(40); } }
  async waitForFunction(f, arg, { timeout = 30000 } = {}) { const slut = Date.now() + timeout; for (;;) { const v = await this.evaluate(f, arg); if (v) return v; if (Date.now() > slut) throw Error('waitForFunction: tog för lång tid'); await vanta(40); } }
  waitForTimeout(ms) { return vanta(ms); }
  click(s, o) { return this.locator(s).first().click(o); } fill(s, v) { return this.locator(s).first().fill(v); } async focus(s) { await this.locator(s).first()._finns(); await this.locator(s).first()._js(e => e.focus()); } textContent(s) { return this.locator(s).first().textContent(); }
  async reload() { await this.evaluate(() => { window.__gammal = 1; setTimeout(() => location.reload(), 0); }); const slut = Date.now() + 20000; for (;;) { await vanta(40); let ok = false; try { ok = await this.evaluate(() => !window.__gammal && document.readyState === 'complete'); } catch {} if (ok) return; if (Date.now() > slut) throw Error('reload: tog för lång tid'); } }
  async emulateMedia() { throw Error('emulateMedia går inte i WebKitGTK'); }
  async screenshot({ path: f } = {}) { await this.cx.S('POST', '/frame', { id: null }); let b; try { const e = await this.cx.S('POST', '/element', { using: 'css selector', value: 'iframe' }); b = Buffer.from(await this.cx.S('GET', `/element/${e[EL]}/screenshot`), 'base64'); } finally { await this.cx.S('POST', '/frame', { id: 0 }); } if (f) fs.writeFileSync(f, b); return b; }
  async close() { await this.cx.S('POST', '/frame', { id: null }); await this.cx.S('POST', '/url', { url: 'about:blank' }); }
}
class Context {
  constructor(o) { this.o = o; this.init = []; this.rutter = []; }
  async _start() {
    const o = this.o, W = o.viewport ? o.viewport.width : 390, H = o.viewport ? o.viewport.height : 844, dpr = o.deviceScaleFactor >= 2 ? 2 : 1, cx = this;
    // Mellanhand: skickar allt vidare till verktygets egen server, men lägger in felsamlaren och startskripten i sidan
    this.s1 = http.createServer(async (q, r) => {
      const dor = () => { r.destroy(); };
      const hamta = () => new Promise((ok, no) => { const u = new URL(cx.mal + q.url), h = { ...q.headers, host: u.host }; delete h['accept-encoding']; const k = http.request(u, { method: q.method, headers: h }, s => { const d = []; s.on('data', c => d.push(c)); s.on('end', () => ok({ status: s.statusCode, headers: s.headers, body: Buffer.concat(d) })); s.on('error', no); s.on('aborted', () => no(Error('avbrutet'))); }); k.on('error', no); q.pipe(k); });
      try {
        const rut = cx.rutter.find(([re]) => re.test(cx.mal + q.url)); let s;
        if (rut) { await rut[1]({ request: () => ({ url: () => cx.mal + q.url }), fetch: async () => { const x = await hamta(); s = x; return { text: async () => x.body.toString(), body: async () => x.body, status: () => x.status, headers: () => x.headers }; }, fulfill: async ({ body, status, contentType }) => { s = { status: status || (s && s.status) || 200, headers: { ...(s ? s.headers : {}), ...(contentType ? { 'content-type': contentType } : {}) }, body: Buffer.from(body || '') }; }, abort: async () => { s = null; }, continue: async () => { s = await hamta(); } }); if (!s) return dor(); }
        else s = await hamta();
        const h = { ...s.headers }; delete h['content-length']; delete h['transfer-encoding']; delete h.connection; let b = s.body;
        const inlagd = x => Buffer.from(x.toString().replace(/<head>/i, m => m + '<script>' + cx._inlagg() + '</script>'));
        if (/text\/html/.test(h['content-type'] || '')) b = inlagd(b);
        // sw.js har fingeravtryck på alla filer. Startsidan är ändrad här, så dess avtryck räknas om.
        if (/\/sw\.js$/.test(q.url)) { const start = await new Promise((ok, no) => http.get(cx.mal + '/', { headers: { 'x-bro': '1' } }, r2 => { const d = []; r2.on('data', c => d.push(c)); r2.on('end', () => ok(Buffer.concat(d))); r2.on('error', no); }).on('error', no)), ny = inlagd(start), av = require('crypto').createHash('sha1').update(ny).digest('hex').slice(0, 8); b = Buffer.from(b.toString().replace(/\["(\.\/|index\.html)","\w+",\d+\]/g, (m, f) => `["${f}","${av}",${ny.length}]`)); }
        r.writeHead(s.status, h); r.end(b);
      } catch { dor(); }
    });
    await new Promise(ok => this.s1.listen(0, '127.0.0.1', ok)); this.fore = `http://127.0.0.1:${this.s1.address().port}`;
    this.s2 = http.createServer((q, r) => { const u = new URL(q.url, 'http://x').searchParams.get('u') || 'about:blank'; r.writeHead(200, { 'content-type': 'text/html' }); r.end(`<!doctype html><style>html,body{margin:0;background:#000;overflow:hidden}iframe{border:0;display:block;width:${W}px;height:${H}px}</style><iframe allow="autoplay" src="${u.replace(/"/g, '&quot;')}"></iframe>`); });
    await new Promise(ok => this.s2.listen(0, '127.0.0.1', ok)); this.ram = `http://127.0.0.1:${this.s2.address().port}/`;
    const port = nasta++, env = { ...ren(), XDG_CONFIG_HOME: conf(o.reducedMotion === 'reduce'), GDK_SCALE: String(dpr) };
    this.d = spawn('WebKitWebDriver', ['--port=' + port, '--host=127.0.0.1'], { env, stdio: 'ignore' });
    this.rop = (m, p, b) => new Promise((ok, no) => { const k = m === 'POST' ? JSON.stringify(b || {}) : ''; const q = http.request({ host: '127.0.0.1', port, method: m, path: p, headers: { 'content-type': 'application/json', 'content-length': Buffer.byteLength(k) } }, r => { const d = []; r.on('data', c => d.push(c)); r.on('end', () => { let j; try { j = JSON.parse(Buffer.concat(d).toString()); } catch (e) { return no(Error('oläsligt svar')); } j.value && j.value.error ? no(Error(j.value.error + ': ' + j.value.message)) : ok(j.value); }); }); q.on('error', no); q.end(k); });
    let ses; for (let i = 0; ; i++) { try { await vanta(120); ses = await this.rop('POST', '/session', { capabilities: { alwaysMatch: { 'webkitgtk:browserOptions': { binary: '/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser', args: ['--automation'] } } } }); break; } catch (e) { if (i > 30) throw e; } }
    this.S = (m, p, b) => this.rop(m, `/session/${ses.sessionId}${p}`, b);
    await this.S('POST', '/timeouts', { script: 900000, pageLoad: 60000 }); // fönstret måste vara exakt lika högt som ramen, annars hamnar bilderna snett (svart överst)
    const inre = () => this.S('POST', '/execute/sync', { script: 'return [innerWidth, innerHeight]', args: [] }); let w = Math.max(W + 10, 500), h = H + 40;
    for (let i = 0; i < 12; i++) { await this.S('POST', '/window/rect', { x: 0, y: 0, width: w, height: h }); await vanta(120); const [iw, ih] = await inre(); this.fonster = [iw, ih]; if (iw >= W && ih === H) break; if (iw < W) w += W - iw; h += H - ih; }
  }
  _inlagg() { return `(() => { window.__fel = window.__fel || []; const f = (t, x) => window.__fel.push([t, String(x)]); addEventListener('error', e => { if (e.target && e.target !== window && (e.target.src || e.target.href)) f('requestfailed', e.target.src || e.target.href); else f('pageerror', (e.error && e.error.stack ? e.message + ' ' + e.error.stack.split('\\n')[0] : e.message)); }, true); addEventListener('unhandledrejection', e => f('pageerror', 'avvisat löfte: ' + (e.reason && e.reason.message || e.reason))); const ce = console.error; console.error = (...a) => { f('console', a.join(' ')); ce.apply(console, a); }; ${this.o.serviceWorkers === 'block' ? `if (navigator.serviceWorker) navigator.serviceWorker.register = async () => { console.warn('stoppad'); };` : ''} })(); ` + this.init.map(([f, a]) => `(${f})(${a === undefined ? '' : JSON.stringify(a).replace(/</g, '\\u003c')});`).join('\n').replace(/<\/script/gi, '<\\/script'); }
  async addInitScript(f, a) { this.init.push([typeof f === 'function' ? String(f) : `() => {${f}}`, a]); }
  async newPage() { if (!this.d) await this._start(); return new Page(this); }
  async newCDPSession() { throw Error('CDP finns inte i WebKit'); }
  async close() { try { await this.S('DELETE', ''); } catch {} if (this.d) this.d.kill(); for (const s of [this.s1, this.s2]) if (s) { s.closeAllConnections(); s.close(); } }
}
let skarm = null;
const launch = async () => {
  if (!skarm) { skarm = spawn('Xvfb', [':' + DISP, '-screen', '0', '2200x2400x24', '-nolisten', 'tcp'], { stdio: 'ignore' }); await vanta(700); }
  const alla = new Set(); return { newContext: async o => { const c = new Context(o || {}); await c._start(); alla.add(c); return c; }, close: async () => { for (const c of alla) await c.close().catch(() => {}); if (skarm) { skarm.kill(); skarm = null; } } };
};
process.on('exit', () => { if (skarm) skarm.kill(); });
module.exports = { chromium: { launch }, webkit: { launch } };
