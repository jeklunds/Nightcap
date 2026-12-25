// Testar frågekatalogen: att alla frågor finns med och att filter, antal och sökning stämmer.
// Kör: node tools/test-katalog.js
const path = require('path'), { root, Engine: E, load, merged } = require('./paket');
require(path.join(root, 'katalog.js'));
const K = window.Katalog, files = load(), all = K.build(merged());
let fail = 0;
const check = (name, ok, info) => { if (!ok) fail++; console.log((ok ? 'OK   ' : 'FEL  ') + name + (info ? '  ' + info : '')); };
const find = (f, lang = 'sv') => K.filter(all, f, lang), n = files.reduce((a, p) => a + p.questions.length, 0);

check('alla frågor finns i katalogen', all.length === n && find({}).length === n, `(${all.length} av ${n})`);

// Joels exempel: Nya Zeeland, 2 poäng, mat och dryck. Räknat direkt ur paketfilen.
{
  const want = files.find(p => p.culture === 'nz').questions.filter(q => q.c === 'food' && q.d === 2).map(q => E.text(q.q, 'sv')).sort();
  const got = find({ src: 'culture-nz', cat: 'food', d: 2 }).map(x => E.text(x.q.q, 'sv')).sort();
  check('Nya Zeeland, 2 poäng, mat och dryck ger rätt frågor', want.length > 0 && String(got) === String(want), `(${got.length} frågor)`);
}
{
  const bas = files.filter(p => p.kind === 'bas').reduce((a, p) => a + p.questions.length, 0), land = files.filter(p => p.kind === 'land').reduce((a, p) => a + p.questions.length, 0);
  check('Grundspelet och Alla länder är var för sig', find({ src: 'base' }).length === bas && find({ src: 'lands' }).length === land);
  check('frågetyp', find({ type: 'clues' }).every(x => x.q.type === 'clues') && find({ type: 'clues' }).length === files.flatMap(p => p.questions).filter(q => q.type === 'clues').length);
}
// Antalen som står vid varje val ska vara det man får om man väljer det
{
  const bad = [];
  for (const f of [{}, { src: 'culture-se' }, { cat: 'food', d: 1 }, { src: 'lands', type: 'order' }, { find: 'öl', d: 2 }]) for (const key of ['src', 'cat', 'type', 'd']) {
    const c = K.counts(all, f, key, 'sv');
    for (const v in c) { const got = find(Object.assign({}, f, { [key]: key === 'd' ? +v : v })).length; if (got !== c[v]) bad.push(`${JSON.stringify(f)} ${key}=${v}: ${c[v]} men ${got}`); }
    if (c[''] !== find(Object.assign({}, f, { [key]: '' })).length) bad.push('Alla: ' + key);
  }
  check('antalet vid varje val stämmer med listan', !bad.length, bad.slice(0, 3).join(' | '));
}
// Sökning: i frågan, svaren, ledtrådarna och fun facten, på det språk man läser
{
  const mk = o => Object.assign({ type: 'classic', d: 1, c: 'food', q: ['Vad är glögg?', 'What is mulled wine?'], a: ['Varmt vin', 'Hot wine'], w: ['Kaffe', 'Te', 'Saft'], fun: ['Dricks i Malmö', 'Drunk in Malmö'] }, o);
  const l = K.build([{ id: 'custom', questions: [mk({}), mk({ type: 'order', q: 'Ordna', a: undefined, w: undefined, items: [{ x: 'Ett' }, { x: 'Två', v: '1999' }, { x: 'Tre' }], fun: undefined }), mk({ type: 'clues', d: 3, q: 'Vem?', clues: ['Har hatt', 'Är grön', 'Bor i Mumindalen'], a: 'Snusmumriken', fun: undefined })] }]);
  const s = (t, lang = 'sv') => K.filter(l, { find: t }, lang).length;
  check('sökning träffar fråga, svar, felsvar och fun fact', s('glögg') === 1 && s('varmt') === 1 && s('saft') === 2 && s('malmö') === 1);
  check('sökning träffar ledtrådar och saker att ordna', s('mumindalen') === 1 && s('1999') === 1);
  check('stora bokstäver, prickar och ordning spelar ingen roll', s('  MALMO  vin ') === 1 && s('vin malmö') === 1 && s('vin mumindalen') === 0);
  check('skriver man prickarna gäller de', s('drïcks') === 0 && s('mälmö') === 0);
  check('sökningen gäller språket man läser', s('mulled') === 0 && s('mulled', 'en') === 1);
  check('tom sökning visar allt', s('   ') === 3);
}
// Ordningen: källa, kategori, poäng
{
  const key = x => x.q.pack + (x.q.c || ''), runs = all.filter((x, i) => !i || key(x) !== key(all[i - 1])).map(key);
  check('listan är sorterad på land, kategori och poäng', new Set(runs).size === runs.length && all.every((x, i) => !i || key(x) !== key(all[i - 1]) || x.q.d >= all[i - 1].q.d));
}
process.exit(fail ? 1 : 0);
