// Granskar alla frågor automatiskt: form, språk, dubbletter, fun facts, svårighetsmix och liknande frågor mellan länder.
// Kör: node tools/test-innehall.js           fel stoppar, varningar visas som antal
//      node tools/test-innehall.js --allt    visar också alla varningar
//      node tools/test-innehall.js jp        visar allt om ett paket (land eller kategori)
const fs = require('fs'), path = require('path');
const { root, Engine: E, CATS, LAND_CATS, KINDS, load, merged } = require('./paket');
const arg = process.argv[2] || '', all = arg === '--allt', only = arg && !arg.startsWith('--') ? arg : '';
const files = load(), lands = files.filter(p => p.kind === 'land');
const nm = p => p.cat || p.culture || p.id;
let fail = 0, warn = 0;
const bad = (p, m) => { fail++; if (!only || nm(p) === only) console.log(`FEL  ${nm(p)}: ${m}`); };
const hint = (p, m) => { warn++; if (all || nm(p) === only) console.log(`varning  ${nm(p)}: ${m}`); };
const sv = t => t == null ? '' : String(Array.isArray(t) ? t[0] : t), en = t => t == null ? '' : String(Array.isArray(t) ? t[1] : t);
const low = s => s.toLowerCase().trim();

// ---------- 1. Paketet och varje fråga för sig ----------
const TEXTS = ['q', 'a', 'unit', 'fun'];
const hel = s => ` ${s.replace(/[^\p{L}\p{N}]+/gu, ' ').trim()} `;
// Siffror och stavning skiljer sig mellan språken: 1 538 och 2,5 på svenska, 1,538 och 2.5 på engelska. Engelskan är brittisk.
// Klockslag (20.15), maratonsträckan (42,195 km) och artikelnummer (199 398 500 A) är undantag. Bara små bokstäver räknas som amerikanska, för Pearl Harbor heter så.
const SV_TAL = /\d[ \u00a0]\d{3}(?!\d| \d| [A-Z]\b)|\d,\d{1,2}(?!\d)/, EN_TAL = /\d(?<!42),\d{3}(?!\d)|(?<![\d.])\d+\.\d(?!\d)/;
const USA = /\b(percent|colou?r(?<!our)(s|ed|ful)?|favorites?|center(s|ed)?|gray|(kilo|centi|milli)meters?|meters|liters?|travel(er|ers|ed|ing)|airplanes?|theaters?|flavors?|honors?|neighbor(s|hood|hoods)?|humor|labor|harbors?|rumors?|behavior|armor|jewelry|plow(s|ed)?|aluminum|pajamas|mustaches?|roosters?|cell phones?|cozy|molds?|skeptical|defense|offense|canceled|labeled|modeled|(organ|real|recogn|fertil|apolog|memor|special|civil|colon|popular)iz(e|es|ed|ing))\b/;
// Svenska småord i den engelska texten betyder att något inte är översatt. Sångtitlar och uttryck som ska stå på svenska är undantag.
const SV_ORD = /(?<!\p{L})(en|ett|och|på|av|inte|är|för|som|det|att|från|eller)(?!\p{L})/iu, PA_SVENSKA = /Fångad av en stormvind|tack för senast/g;
// Citat står inom “dubbla” citattecken på engelska, som ”så här” på svenska. Enkla blandas ihop med apostrofer.
const ENKLA = /(?<![\p{L}\p{N}’'])[‘'](?=[\p{L}\p{N}])[^‘’']*(?:(?<=\p{L})[’'](?=\p{L})[^‘’']*)*[’'](?!\p{L})|‘/u;
for (const p of files) {
  if (!p.id || !KINDS.includes(p.kind)) bad(p, 'paketet saknar id eller har okänd kind');
  if (p.kind === 'land') {
    for (const k of ['culture', 'name', 'adj', 'desc', 'expert', 'tone', 'flag']) if (!p[k]) bad(p, `paketet saknar "${k}"`);
    if (p.id !== 'culture-' + p.culture || path.basename(p.file, '.json') !== p.culture) bad(p, 'id, culture och filnamn hör inte ihop');
  }
  for (const q of p.questions) {
    const t = `"${sv(q.q)}"`, f = m => bad(p, `${m}: ${t}`);
    if (!E.valid(q)) { f('ogiltig fråga'); continue; }
    if (![1, 2, 3].includes(q.d)) f('svårigheten ska vara 1, 2 eller 3');
    // Poäng efter gissningschans, se maxPts i engine.js
    if (q.d > E.maxPts(q)) f(`ger ${q.d} poäng men får högst ge ${E.maxPts(q)} (${Math.round(100 * E.guess(q))} % chans på ren gissning)`);
    if (q.type === 'order' && q.items.length >= 4 && q.d < 2) f('fyra saker att ordna ska ge minst 2 poäng');
    if (!q.tag) f('saknar ämnestagg');
    if (p.kind === 'bas' && !CATS.includes(q.c)) f('saknar känd kategori');
    // Culture Clash har egna kategorier, utan geografi och vetenskap
    if (p.kind === 'land' && !LAND_CATS.includes(q.c)) f(`kategorin "${q.c}" finns inte i Culture Clash`);
    if (p.kind === 'bas' && q.c !== p.cat) f(`ligger i fel fil (${q.c})`);
    if (!q.fun) f('saknar fun fact');
    if (!Array.isArray(q.q)) f('frågan finns bara på ett språk');
    const texts = TEXTS.map(k => q[k]).concat(q.w || [], (q.items || []).flatMap(i => [i.x, i.v]), q.clues || []);
    for (const x of texts) if (Array.isArray(x) && (x.length !== 2 || x.some(s => !String(s).trim()))) f('en text saknar svenska eller engelska');
    if (texts.some(x => Array.isArray(x) && x.join().length > 5 && /\p{L}/u.test(x[0]) !== /\p{L}/u.test(x[1] || ''))) f('en text har bokstäver på ena språket men inte på andra');
    if (texts.some(x => /  |\s[,.?!]|(?<!\.)\.\.(?!\.)|undefined/.test(sv(x) + '|' + en(x)))) f('slarvig text (dubbla mellanslag eller punkter)');
    for (const x of texts.filter(x => typeof x !== 'number')) {
      if (USA.test(en(x))) f(`amerikansk engelska ("${USA.exec(en(x))[0]}")`);
      if (SV_TAL.test(en(x))) f(`svenska siffror i den engelska texten ("${en(x)}")`);
      if (EN_TAL.test(sv(x))) f(`engelska siffror i den svenska texten ("${sv(x)}")`);
      if (SV_ORD.test(en(x).replace(PA_SVENSKA, ''))) f(`svenska ord i den engelska texten ("${en(x)}")`);
      for (const t of [sv(x), en(x)]) if (ENKLA.test(t)) f(`enkla citattecken, ska vara dubbla ("${t}")`);
    }
    if (q.type !== 'order' && !/\?["”)]?$|\)$|:$/.test(sv(q.q))) hint(p, `slutar inte med frågetecken: ${t}`);
    if (q.type === 'order' && [sv, en].some(L => /\.$/.test(L(q.q)))) f('ordna-frågan ska inte sluta med punkt');
    if ((q.clues || []).some(c => [sv, en].some(L => !/[.!?…”"]$/.test(L(c))))) f('en ledtråd saknar punkt på slutet');
    if (q.type === 'classic' || q.type === 'clues') {
      if (q.w.length !== 3) f('ska ha tre felsvar');
      for (const L of [sv, en]) if (new Set([q.a, ...q.w].map(x => low(L(x)))).size !== q.w.length + 1) f('två alternativ är lika');
      const a = low(sv(q.a)); if (a.length > 3 && hel(low(sv(q.q))).includes(hel(a))) f('svaret står i frågan');
      for (const L of [sv, en]) for (const c of q.clues || []) if (low(L(q.a)).length > 2 && hel(low(L(c))).includes(hel(low(L(q.a))))) f('svaret står i en ledtråd');
      const len = q.w.map(x => sv(x).length); if (a.length > 24 && a.length > 1.8 * Math.max(...len)) hint(p, `rätt svar är mycket längre än de andra: ${t}`);
    }
    if (q.type === 'order' && new Set(q.items.map(i => low(sv(i.x)))).size !== q.items.length) f('samma sak två gånger');
    if (q.type === 'order' && p.kind === 'land' && q.items.some(i => !i.v)) f('ordna-frågan saknar värden');
    if (q.type === 'number' && !(q.tol >= 0)) f('saknar marginal (tol)');
    if (q.type === 'number' && q.a > 3 && q.tol >= q.a * .75 && q.a < 1000) hint(p, `mycket bred marginal: ${t}`);
    if (q.type === 'clues') {
      if (q.d !== 3) f('ledtrådar börjar alltid på 3 poäng (d: 3)');
      if (q.clues.some(c => !Array.isArray(c))) f('en ledtråd finns bara på ett språk');
      // Svaren står två och två: de två längsta orden måste få plats bredvid varandra på en telefon som är 360 punkter bred (mat.js mäter exakt)
      for (const L of [sv, en]) { const [a, b] = [q.a, ...q.w].map(v => L(v).split(/[\s-]+/).reduce((m, o) => o.length > m.length ? o : m, '')).sort((x, y) => y.length - x.length); if (a.length + b.length > 33) f(`för långa ord bredvid varandra i svaren: ${a} och ${b}`); }
      if (q.clues.some(c => sv(c).length > 100)) hint(p, `lång ledtråd: ${t} ${sv(q.a)}`);
    }
    // Varje fråga har en källa, så att den går att kontrollera igen
    if (!/^https?:\/\//.test(q.src || '')) f('saknar källa (src)');
  }
}

// ---------- 2. Dubbletter ----------
const packs = merged(files), qs = packs.flatMap(p => p.questions.map(q => ({ p: p.kind === 'bas' ? { id: 'base', kind: 'bas', cat: q.c } : p, q, id: E.qid(p.id, q) })));
const ids = new Map();
for (const x of qs) { if (ids.has(x.id)) bad(x.p, `samma fråga två gånger: "${sv(x.q.q)}"`); ids.set(x.id, x); }
for (const x of qs) for (const o of x.q.was || []) if (ids.has(o)) bad(x.p, `den gamla versionen finns kvar: "${sv(x.q.q)}"`);

// ---------- 3. Liknande frågor ----------
// Landsnamn, siffror och småord tas bort, och orden kortas till sina stammar. Då blir
// "Vilket är Japans högsta berg?" och "Vilket är Italiens högsta berg?" samma sak: hög + berg.
const NAT = 'svensk finsk finländ finnar austral aussie israel judisk judar tysk amerik usa italien nyzeel kiwi brittisk britt engelsk skotsk walesisk japan sverige finland tyskland england skottland wales storbritan zeeland'.split(' ');
for (const p of lands) for (const t of [p.name, p.adj]) NAT.push(...low(sv(t)).split(/\s+/).filter(w => w.length > 2).map(w => w.slice(0, 6)));
const STOP = new Set('vad vilken vilket vilka vem är var en ett och i på av för med till att det den de man hur många när inte om från har kallas heter hette kallade vems där sin sitt sina som eller här dessa detta denna finns bli blev ungefär ca efter först dess deras ofta många mest också så nya land landet landets år året'.split(' '));
const words = s => low(s).replace(/[^\p{L}\p{N} ]/gu, ' ').split(/\s+/).filter(w => w && !STOP.has(w) && !/^\d+$/.test(w) && !NAT.some(n => w.startsWith(n)));
const stems = s => new Set(words(s).map(w => w.length > 5 ? w.slice(0, 5) : w));
const jac = (a, b) => { if (!a.size || !b.size) return 0; let c = 0; for (const w of a) if (b.has(w)) c++; return c / (a.size + b.size - c); };
// Samma sak fast med landsnamn och årtal kvar, så att två frågor inom grundspelet kan jämföras ord för ord
const tal = s => low(s).replace(/(\d)[ \u00a0](?=\d{3}(?!\d))/g, '$1').replace(/(\d),(\d)/g, '$1.$2');
const ord = s => new Set(tal(s).replace(/[^\p{L}\p{N}. ]/gu, ' ').split(/\s+/).map(w => w.replace(/^\.+|\.+$/g, '')).filter(w => w && !STOP.has(w)).map(w => w.length > 5 ? w.slice(0, 5) : w));
const fraga = q => [q.q, ...(q.clues || [])].map(sv).join(' ');
const FORMEL = new Set(['betyd', 'ordet', 'namne', 'heter']);   // "Vad betyder det finska ordet …?" får finnas i varje land
const ansOf = q => q.type === 'order' ? q.items.map(i => sv(i.x)).join(' ') : q.type === 'number' ? '' : sv(q.a);
const rows = qs.map(x => ({ x, t: stems(fraga(x.q)), a: stems(ansOf(x.q)), hela: ord(fraga(x.q)) }));
const index = new Map();
rows.forEach((r, i) => { for (const w of new Set([...r.t, ...r.a])) { const l = index.get(w); if (l) l.push(i); else index.set(w, [i]); } });
// Två frågor som ordnar saker i tiden får inte ha två av sina saker gemensamt. Då är det samma fråga i ny förpackning.
const tid = q => q.type === 'order' && q.items.every(i => /\d{3,4}|Kr\.|talet/.test(sv(i.v)));
const sakord = x => new Set(sv(x).toLowerCase().replace(/\(.*?\)/g, ' ').split(/[^\p{L}\p{N}]+/u).filter(w => w.length > 2 && !/^(den|det|och|vid|som|när|blir|första|börjar|tar|slut)$/.test(w)).map(w => w.slice(0, 6)));
const sammaSaker = (a, b) => { const B = b.items.map(i => sakord(i.x)); return a.items.filter(i => { const x = sakord(i.x); return B.some(y => { const n = [...x].filter(w => y.has(w)).length; return n && n >= Math.min(x.size, y.size) * .6; }); }).length; };
// Par som är granskade och får vara lika. En rad per par: id | id | varför
const okFile = path.join(__dirname, 'godkanda-par.txt');
const okPairs = new Set((fs.existsSync(okFile) ? fs.readFileSync(okFile, 'utf8') : '').split('\n').filter(l => l.includes('|') && !l.startsWith('#')).map(l => l.split('|').slice(0, 2).map(s => s.trim()).sort().join('|')));
const used = new Set(); let pairs = 0;
rows.forEach((r, i) => {
  const near = new Set();
  for (const w of new Set([...r.t, ...r.a])) { const l = index.get(w); if (l.length < 400) for (const j of l) if (j > i) near.add(j); }
  for (const j of near) {
    const o = rows[j], A = r.x, B = o.x, twoLands = A.p.kind === 'land' && B.p.kind === 'land' && A.p.id !== B.p.id;
    const t = jac(r.t, o.t), a = jac(r.a, o.a);
    // Mellan länder räcker det att frågan är ställd på samma sätt. Annars ska även svaret stämma.
    const form = twoLands && (t >= .6 || t >= .5 && A.q.type !== 'order' && B.q.type !== 'order' && [...r.t].filter(w => o.t.has(w) && !FORMEL.has(w)).length > 1);
    const why = form ? 'samma frågeform' : t >= .5 && a >= .5 ? 'samma fråga och svar' : t >= .85 && A.q.type === B.q.type && A.q.type !== 'order' && r.t.size > 2 ? 'nästan samma fråga'
      : A.q.type !== 'order' && B.q.type !== 'order' && r.hela.size > 2 && jac(r.hela, o.hela) >= .7 ? 'samma fråga med andra ord'
      : tid(A.q) && tid(B.q) && sammaSaker(A.q, B.q) > 1 ? 'samma saker att ordna' : '';
    if (!why) continue;
    const key = [A.id, B.id].sort().join('|');
    if (okPairs.has(key)) { used.add(key); continue; }
    pairs++;
    const m = `${why} som i ${nm(B.p)}\n       ${A.id}  "${sv(A.q.q)}" (${ansOf(A.q) || A.q.a})\n       ${B.id}  "${sv(B.q.q)}" (${ansOf(B.q) || B.q.a})`;
    if (only && nm(B.p) === only) bad(B.p, m); else bad(A.p, m);
  }
});
// ---------- 4. Frågor som avslöjar svaret på en annan ----------
// Allt som syns av fråga A (texten, svaret, sakerna i ordning och fun facten) innehåller hela svaret på fråga B, och de delar
// ovanliga ord ur B:s fråga. Då ska de ha en gemensam ämnestagg: motorn lägger aldrig samma tagg två gånger i en runda.
// Poängen är hur ovanliga de gemensamma orden är. Under GRANS är det nästan alltid en slump.
const GRANS = 9, tags = q => [].concat(q.tag || []);
const syns = rows.map(r => ord([fraga(r.x.q), ...(r.x.q.items || []).flatMap(i => [sv(i.x), sv(i.v)]), r.x.q.type === 'order' ? '' : sv(r.x.q.a), sv(r.x.q.unit), sv(r.x.q.fun)].join(' . ')));
const antal = new Map(); for (const s of syns) for (const w of s) antal.set(w, (antal.get(w) || 0) + 1);
const varIord = new Map(); syns.forEach((s, i) => { for (const w of s) { const l = varIord.get(w); if (l) l.push(i); else varIord.set(w, [i]); } });
const ovanligt = w => Math.log(syns.length / antal.get(w));
let avslojar = 0;
rows.forEach((r, j) => {
  const B = r.x, svar = B.q.type === 'order' ? [] : [...ord(B.q.type === 'number' ? String(B.q.a) : sv(B.q.a))];
  if (!svar.length) return;
  for (const i of varIord.get(svar.slice().sort((a, b) => antal.get(a) - antal.get(b))[0]) || []) {
    const A = rows[i].x;
    if (i === j || (A.p.kind === 'land') !== (B.p.kind === 'land') || !svar.every(w => syns[i].has(w))) continue;   // land och grundspel möts aldrig
    const poang = [...r.hela].filter(w => syns[i].has(w) && !svar.includes(w)).reduce((x, w) => x + ovanligt(w), 0);
    if (poang < GRANS || tags(A.q).some(t => tags(B.q).includes(t))) continue;
    const key = [A.id, B.id].sort().join('|');
    if (okPairs.has(key)) { used.add(key); continue; }
    avslojar++;
    bad(A.p, `avslöjar en annan fråga, ge dem en gemensam ämnestagg (${poang.toFixed(0)})\n       ${A.id}  "${sv(A.q.q)}"\n       ${B.id}  "${fraga(B.q)}" (${sv(B.q.a)})`);
  }
});
for (const k of okPairs) if (!used.has(k)) hint({ id: 'godkanda-par.txt' }, 'paret behövs inte längre: ' + k);

// ---------- 5. Svårighetsmix ----------
// I Culture Clash får var och en lika många lätta, medel och svåra. Därför ska länderna ha lika många av varje, annars tar de svåra slut först.
console.log('\nSvårighet 1p / 2p / 3p, mål 35 / 40 / 25 i grundspelet och lika många av varje i länderna (utan ledtrådar)');
for (const p of packs) {
  const mal = p.kind === 'land' ? [33, 34, 33] : [35, 40, 25];
  // Ledtrådarna ger 3, 2 eller 1 efter hur spelaren gör, så mixen mäts på resten
  const n = p.questions.length, rest = p.questions.filter(q => q.type !== 'clues');
  const pc = [1, 2, 3].map(d => Math.round(100 * rest.filter(q => q.d === d).length / rest.length)), off = pc.map((v, i) => Math.abs(v - mal[i]));
  const T = E.TYPES.map(t => p.questions.filter(q => q.type === t).length);
  if (!only || nm(p) === only) console.log(`  ${(p.name ? sv(p.name) : 'Grundspelet').padEnd(15)}${String(n).padStart(5)} frågor   ${pc.join(' / ')}   ${T.join('+')} (vanliga, ordna, siffran, ledtrådar)`);
  if (n >= 40 && Math.max(...off) > 10) bad(p, `svårighetsmixen är sned (${pc.join('/')})`); else if (Math.max(...off) > 6) hint(p, `svårighetsmixen drar iväg (${pc.join('/')})`);
  // Culture Clash ska räcka till en hel kväll per land
  if (p.kind !== 'land') continue;
  for (const d of [1, 2, 3]) {
    const antal = rest.filter(q => q.d === d).length;
    if (antal < 10) bad(p, `för få ${d}-poängsfrågor`); else if (antal < 30) hint(p, `bara ${antal} ${d}-poängsfrågor, de tar slut före de andra (mål: minst 30)`);
  }
  if (n - rest.length < 6) bad(p, 'för få frågor med ledtrådar');
  for (const c of LAND_CATS) if (p.questions.filter(q => q.c === c).length < 5) bad(p, `för få frågor i kategorin "${c}"`);
}
console.log(`\n${qs.length} frågor i ${files.length} filer. ${fail ? fail + ' fel' : 'Inga fel'}, ${warn} varningar, ${pairs} liknande par, ${avslojar} som avslöjar varandra.`);
process.exit(fail ? 1 : 0);
