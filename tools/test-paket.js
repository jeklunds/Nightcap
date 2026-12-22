// Kvalitetstest för alla frågepaket. Kör: node tools/test-paket.js   (från repots rot)
// Kontrollerar: giltiga frågor, tvåspråkiga texter, ämnestaggar, fun facts, dubbletter,
// svårighetsmix (mål 35/40/25 procent) och liknande frågor mellan olika paket (t.ex. samma fråga om olika länder).
// STRICT-paketen (nyare länder) måste klara allt. Äldre paket får varningar i stället för fel, tills de granskats.
const path = require('path'), fs = require('fs');
const { root, loadPacks } = require('./lib-packs');
const packs = loadPacks();
require(path.join(root, 'engine.js'));
const E = window.Engine;

const STRICT = new Set(['culture-de', 'culture-us', 'culture-it', 'culture-nz', 'culture-uk', 'culture-jp']);
const MIX = { 1: 35, 2: 40, 3: 25 }, MIX_TOL = 9; // procentenheter, per land med minst 50 frågor
let fail = 0, warn = 0;
const bad = (strict, msg) => { if (strict) { fail++; console.log('FEL    ' + msg); } else { warn++; if (process.env.VERBOSE) console.log('varning ' + msg); } };
const ok = (msg) => console.log('OK     ' + msg);

const sv = t => Array.isArray(t) ? t[0] : t, en = t => Array.isArray(t) ? (t[1] || t[0]) : t;
const str = t => t == null ? '' : String(t);
const both = t => Array.isArray(t) ? t.length === 2 && str(t[0]).trim() && str(t[1]).trim() : !!str(t).trim();
const all = [];
for (const p of packs) for (const q of p.questions) all.push({ p, q, id: E.qid(p.id, q), strict: STRICT.has(p.id) });

// ---------- 1. Varje fråga för sig ----------
let n1 = 0;
for (const { p, q, strict } of all) {
  const where = `${p.id}: "${sv(q.q)}"`;
  const f = m => { n1++; bad(strict, where + ' – ' + m); };
  if (!E.valid(q)) { f('ogiltig fråga'); continue; }
  if (!both(q.q)) f('frågetext saknar svenska eller engelska');
  if (![1, 2, 3].includes(q.d)) f('svårighet måste vara 1, 2 eller 3');
  if (!q.tag) f('ämnestagg saknas');
  if (!q.c) { if (p.kind !== 'extra') f('kategori (c) saknas'); }
  if (q.type === 'classic') {
    const w = q.w || [], ans = en(q.a);
    if (w.length < 3) f('färre än 3 felsvar');
    if (!both(q.a)) f('rätt svar saknar språk');
    const key = x => str(sv(x)).trim().toLowerCase();
    const set = new Set([key(q.a), ...w.map(key)]);
    if (set.size !== w.length + 1) f('två svarsalternativ är lika');
    if (w.some(x => !both(x))) f('felsvar saknar språk');
  }
  if (q.type === 'order') {
    if (q.items.length < 4 && p.kind !== 'base') f('ordna-fråga bör ha minst 4 poster');
    if (new Set(q.items.map(i => str(sv(i.x)))).size !== q.items.length) f('lika poster i ordna-fråga');
  }
  if (q.type === 'number' && !(q.tol >= 0)) f('gissa-siffran saknar tol');
  if (q.type === 'compare') {
    if (str(sv(q.a)) === str(sv(q.b))) f('compare: båda alternativen lika');
    if (!q.va || !q.vb) f('compare: visningsvärden va/vb saknas');
  }
}
if (!n1 || !fail) ok('alla frågor har rätt form, två språk, svårighet, kategori och ämnestagg (' + all.length + ' frågor, ' + warn + ' varningar i äldre paket)');

// ---------- 2. Fun facts ----------
for (const p of packs) {
  const miss = p.questions.filter(q => !q.fun || !both(q.fun));
  if (STRICT.has(p.id)) { if (miss.length) { fail++; console.log(`FEL    ${p.id}: ${miss.length} frågor saknar fun fact, t.ex. "${sv(miss[0].q)}"`); } }
  else if (miss.length) { warn++; if (process.env.VERBOSE) console.log(`varning ${p.id}: ${miss.length} utan fun fact`); }
}
const noFun = all.filter(x => !x.q.fun).length;
ok(`fun facts: ${all.length - noFun} av ${all.length} frågor har en (nya länder måste ha på alla)`);

// ---------- 3. Dubbletter ----------
const norm = s => str(s).toLowerCase().replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim();
const seenId = {}, seenText = {};
let dup = 0;
for (const x of all) {
  const k1 = x.id; if (seenId[k1]) { dup++; bad(true, `samma frågeid i ${x.p.id} och ${seenId[k1].p.id}: "${sv(x.q.q)}"`); } else seenId[k1] = x;
  const k2 = x.q.type + '|' + norm(sv(x.q.q)) + '|' + norm(sv(x.q.a)) + '|' + (x.q.items ? x.q.items.map(i => norm(sv(i.x))).sort().join(',') : '');
  if (seenText[k2]) { dup++; bad(x.strict || seenText[k2].strict, `dublett: ${x.p.id} och ${seenText[k2].p.id}: "${sv(x.q.q)}"`); } else seenText[k2] = x;
}
// samma frågetext med olika svar är ok (t.ex. "Vem är äldst?"), men identisk text + typ + kategori i samma paket är oftast en miss
if (!dup) ok('inga dubbletter (varken id eller text+svar)'); else console.log(`       (${dup} dubbletter, de i äldre paket visas som varningar med VERBOSE=1)`);

// ---------- 4. Svårighetsmix ----------
console.log('\nSvårighetsmix (1p / 2p / 3p), mål 35 / 40 / 25:');
for (const p of packs) {
  const n = p.questions.length, c = { 1: 0, 2: 0, 3: 0 };
  p.questions.forEach(q => c[q.d]++);
  const pct = d => Math.round(100 * c[d] / n);
  const off = [1, 2, 3].some(d => Math.abs(pct(d) - MIX[d]) > MIX_TOL);
  const line = `  ${p.id.padEnd(12)} ${String(n).padStart(5)} frågor   ${pct(1)} / ${pct(2)} / ${pct(3)}`;
  if (n >= 50 && off) { console.log(line + (STRICT.has(p.id) ? '   FEL: utanför ±' + MIX_TOL + ' enheter' : '   (varning, äldre paket)')); if (STRICT.has(p.id)) fail++; else warn++; }
  else console.log(line);
}

// ---------- 5. Liknande frågor mellan olika paket ----------
// Landsnamn och nationaliteter byts mot _ så att "Vilken är Italiens största ö?" och "Vilken är Japans största ö?" ser likadana ut.
const names = [];
for (const e of window.NC_NAMES || []) names.push(e);
const reg = require(path.join(root, 'packs', 'registry.js'));
void reg;
const regPacks = (globalThis.NC_REGISTRY && globalThis.NC_REGISTRY.packs) || [];
for (const e of regPacks.filter(e => e.kind === 'country')) for (const k of ['name', 'adj']) if (e[k]) for (const l of e[k]) names.push(norm(l));
const extra = ['sverige', 'svensk', 'svenska', 'svenskar', 'svenskt', 'australien', 'australiensisk', 'australiska', 'australier', 'finland', 'finsk', 'finska', 'finländsk', 'finländare', 'finnar', 'israel', 'israelisk', 'israeliska', 'israeler', 'tyskland', 'tysk', 'tyska', 'tyskar', 'usa', 'amerikansk', 'amerikanska', 'amerikaner', 'italien', 'italiensk', 'italienska', 'italienare', 'nya zeeland', 'nyzeeländsk', 'nyzeeländare', 'storbritannien', 'brittisk', 'brittiska', 'britter', 'england', 'engelsk', 'engelska', 'japan', 'japansk', 'japanska', 'japaner', 'sweden', 'swedish', 'swedes', 'australia', 'australian', 'australians', 'finland', 'finnish', 'finns', 'israel', 'israeli', 'israelis', 'germany', 'german', 'germans', 'america', 'american', 'americans', 'italy', 'italian', 'italians', 'new zealand', 'new zealander', 'kiwi', 'kiwis', 'britain', 'british', 'uk', 'england', 'english', 'japan', 'japanese'];
const nameRe = new RegExp('(?<![\\p{L}\\p{N}])(' + [...new Set(names.concat(extra))].filter(Boolean).sort((a, b) => b.length - a.length).map(s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')\\p{L}{0,3}(?![\\p{L}\\p{N}])', 'gu');
const STOP = new Set('vad vilken vilket vilka som är var en ett och i på av för med till att det den de man hur många när inte om från har kallas heter kallad kallat vem de där sin sitt sina eller the of is a an and in to for what which who how many does do was are on at by with from has called named that this it its as'.split(' '));
const stem = w => w.length > 5 ? w.slice(0, 5) : w;
const tok = s => new Set(norm(str(s)).replace(nameRe, ' _ ').split(' ').filter(w => w && w !== '_' && !/^\d+$/.test(w) && !STOP.has(w)).map(stem));
const ansText = q => [q.a, q.b, q.items && q.items.map(i => sv(i.x)).join(' ')].map(v => v == null ? '' : sv(v)).join(' ');
const items = all.map(x => ({ x, t: tok(sv(x.q.q)), te: tok(en(x.q.q)), ta: tok(ansText(x.q)), skel: norm(sv(x.q.q)).replace(nameRe, ' _ ').replace(/\s+/g, ' ').trim(), masked: false }));
const index = new Map();
items.forEach((it, i) => { for (const w of it.t) { if (!index.has(w)) index.set(w, []); index.get(w).push(i); } });
const jac = (a, b) => { let c = 0; for (const w of a) if (b.has(w)) c++; return c / (a.size + b.size - c || 1); };
const flagged = [];
const consider = (i, j) => {
  const a = items[i], b = items[j];
  if (!(a.x.strict || b.x.strict)) return;            // minst ena sidan ska vara ett STRICT-paket
  if (a.x.p.id === b.x.p.id && !a.x.strict) return;
  if (a.x.q.type !== b.x.q.type) return;              // olika frågetyper om samma sak räknas som olika frågor
  const s = jac(a.t, b.t), se = jac(a.te, b.te), sa = jac(a.ta, b.ta);
  // 1. Samma mall med olika land i ("Hur många invånare har _?") eller exakt samma text
  const template = a.skel === b.skel && a.skel.includes('_') && a.x.p.id !== b.x.p.id;
  // 2. Nästan samma fråga och nästan samma svar/poster
  const near = Math.min(a.t.size, b.t.size) >= 3 && Math.max(s, se) >= 0.66 && (sa >= 0.5 || (a.t.size >= 5 && Math.max(s, se) >= 0.85));
  if (template || near) flagged.push([a.x, b.x, template ? 1 : Math.max(s, se)]);
};
for (let i = 0; i < items.length; i++) {
  const hits = new Map();
  for (const w of items[i].t) { const l = index.get(w); if (l.length > 800) continue; for (const j of l) if (j > i) hits.set(j, (hits.get(j) || 0) + 1); }
  const seen = new Set();
  for (const [j, h] of hits) if (h >= 2) { seen.add(j); consider(i, j); }
  // mallar med få innehållsord (t.ex. "Hur många invånare har _?") hittas via skeleton
  if (items[i].skel.includes('_')) for (let j = i + 1; j < items.length; j++) if (!seen.has(j) && items[j].skel === items[i].skel) consider(i, j);
}
console.log('\nLiknande frågor mellan paket (minst ena parten är ett STRICT-land):');
if (!flagged.length) ok('inga flaggade par');
else {
  fail += flagged.length;
  for (const [a, b, s] of flagged.slice(0, 80)) console.log(`FEL    ${(s * 100) | 0}%  [${a.p.id}] ${sv(a.q.q)}\n               [${b.p.id}] ${sv(b.q.q)}`);
  if (flagged.length > 80) console.log('   … och ' + (flagged.length - 80) + ' till');
}

if (process.env.DEBUG_SIM) for (const [a, b, s] of flagged.slice(0, 40)) { const A = items.find(i => i.x === a), B = items.find(i => i.x === b); console.log(s, [...A.t], [...B.t], A.skel, '|', B.skel, [...A.ta].join(','), '||', [...B.ta].join(',')); }

// ---------- 6. Registret stämmer med filerna ----------
const regFiles = regPacks.map(e => e.file + ':' + e.n).sort().join('|');
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
let regOK = true;
for (const f of walk(path.join(root, 'packs')).filter(f => f.endsWith('.js') && path.basename(f) !== 'registry.js')) {
  const rel = path.relative(root, f).split(path.sep).join('/');
  if (!regPacks.some(e => e.file === rel)) { regOK = false; console.log('FEL    packs/registry.js saknar ' + rel + ' (kör node tools/build-registry.js)'); fail++; }
}
void regFiles;
if (regOK) ok('registret innehåller alla paketfiler');

console.log(`\n${fail ? 'FEL: ' + fail : 'Allt klart'}${warn ? ', ' + warn + ' varningar i äldre paket (kör med VERBOSE=1 för listan)' : ''}`);
process.exit(fail ? 1 : 0);
