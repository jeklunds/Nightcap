// BIBLIOTEKET – hämtar frågepaket vid behov och sparar dem på telefonen. Inga regler och inget utseende.
//
// packs/register.js (NC_REGISTER) listar alla paket: fil, namn, språk, antal frågor och fingeravtryck (h).
// Själva frågorna hämtas först när de behövs och läggs i webbläsarens cache, som överlever nya versioner av appen.
// Ändras en fil ändras h, och då hämtas bara den filen på nytt. Går det inte (inget nät) används den gamla.
// I enfilsbygget (tools/build-single.py) och i en framtida butiksapp följer filerna med, och då behövs inget nät alls.
window.Lib = (() => {
  const CACHE = 'nightcap-paket';                       // samma namn i sw.js
  const reg = (self.NC_REGISTER || { packs: [] }).packs;
  const files = window.NC_FILES || null;                // enfilsbygget: { 'packs/bas/geo.json': {...} }
  const mem = {};                                       // fil -> inlästa frågor
  const wait = {};                                      // fil -> pågående hämtning
  let local = new Set(files ? reg.map(p => p.file) : []); // filer som finns på telefonen
  const url = p => p.file + '?h=' + p.h;
  const plain = u => new URL(u, location.href).pathname;
  const open = () => window.caches ? caches.open(CACHE).catch(() => null) : Promise.resolve(null);

  // Vilka filer finns sparade? Rätt version eller en äldre går lika bra att spela med.
  async function scan() {
    if (files) return local;
    const c = await open(); if (!c) return local;
    const have = new Set((await c.keys()).map(r => plain(r.url)));
    return local = new Set(reg.filter(p => have.has(plain(p.file))).map(p => p.file));
  }

  // keep = false: läs bara, spara inget på telefonen
  async function get(p, keep = true) {
    if (files) return files[p.file].questions;
    const c = await open();
    const hit = c && await c.match(url(p));
    if (hit) return (await hit.json()).questions;
    try {
      const r = await fetch(url(p));
      if (!r.ok) throw new Error(r.status);
      const copy = r.clone(), qs = (await r.json()).questions;
      if (c && keep) try {
        // Den nya versionen sparas innan den gamla tas bort
        await c.put(url(p), copy);
        for (const k of await c.keys()) if (plain(k.url) === plain(p.file) && k.url !== new URL(url(p), location.href).href) await c.delete(k);
        local.add(p.file);
      } catch (e) {}                                    // telefonen är full: frågorna går att spela med nu, men inte utan nät
      return qs;
    } catch (e) {
      const old = c && await c.match(p.file, { ignoreSearch: true });
      if (old) return (await old.json()).questions;
      throw e;
    }
  }
  // Plakettens bilder sparas bredvid landets frågor. Saknas de spelar man ändå, då med skiffertavlan.
  async function art(p) {
    if (files || !p.plak) return;
    const c = await open(); if (!c) return;
    const want = self.NC_PLAK(p), abs = new Set(want.map(u => new URL(u, location.href).href));
    await Promise.all(want.map(async u => {
      if (await c.match(u)) return;
      const r = await fetch(u); if (!r.ok) throw new Error(u);
      await c.put(u, r);
    }));
    // Alla är på plats, så de gamla kan bort
    for (const k of await c.keys()) if (inArt(p, k.url) && !abs.has(k.url)) await c.delete(k);
  }
  const inArt = (p, u) => plain(u).startsWith(plain('img/land/' + p.culture + '/'));

  // Gör plaketten klar att visa: bilderna läses in och ligger kvar i minnet, så att inget blinkar när frågan ritas
  const shown = {};                                     // land -> { ram: adress, ... } när alla bilder är inlästa
  async function show(p) {
    if (!p.plak || shown[p.culture]) return;
    await art(p).catch(() => {});
    const urls = self.NC_PLAK(p).map(u => files ? window.NC_PICS[u.split('?')[0]] : u);
    const imgs = await Promise.all(urls.map(u => { const i = new Image(); i.src = u; return i.decode().then(() => i); }));
    shown[p.culture] = { imgs, urls };
  }
  const load = p => mem[p.file] ? Promise.resolve(mem[p.file])
    : wait[p.file] || (wait[p.file] = get(p).then(q => mem[p.file] = q).finally(() => { delete wait[p.file]; }));

  // Läser in flera paket. Svarar med de paket som inte gick att hämta.
  async function need(list) {
    const bad = [];
    await Promise.all(list.map(p => load(p).catch(() => bad.push(p))));
    list.forEach(p => { if (!bad.includes(p)) art(p).catch(() => {}); });   // spelet väntar inte på bilderna
    return bad;
  }
  async function drop(p) {
    delete mem[p.file]; local.delete(p.file);
    const c = await open(); if (c) for (const k of await c.keys()) if (plain(k.url) === plain(p.file) || p.plak && inArt(p, k.url)) await c.delete(k);
  }

  // Paketen som spelet ser dem: filer med samma id slås ihop (grundspelet är en fil per kategori)
  function packs(from = mem) {
    const m = new Map();
    for (const p of reg) if (from[p.file]) { const x = m.get(p.id); if (x) x.questions = x.questions.concat(from[p.file]); else m.set(p.id, Object.assign({}, p, { questions: from[p.file] })); }
    return [...m.values()];
  }
  // Alla paket till katalogen, även de som är avstängda. Det som inte redan är inläst läses utan att sparas på telefonen
  // och utan att räknas som inläst, så att det inte påverkar vilka länder som är på.
  const peeked = {};
  async function all() {
    const bad = [];
    await Promise.all(reg.map(async p => { if (!mem[p.file] && !peeked[p.file]) try { peeked[p.file] = await get(p, false); } catch (e) { bad.push(p); } }));
    return { packs: packs(Object.assign({}, peeked, mem)), bad };
  }
  const by = kind => reg.filter(p => p.kind === kind);
  return { reg, by, scan, need, drop, packs, all, show, art: p => p.plak && shown[p.culture] ? shown[p.culture].urls : null, has: p => local.has(p.file), ready: p => !!mem[p.file], bundled: !!files };
})();
