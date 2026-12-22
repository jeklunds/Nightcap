// PAKETLADDARE: läser paketlistan (packs/registry.js) och hämtar paketfiler vid behov.
// Grundspelet och de inbyggda länderna följer med appen. Andra länder laddas ner på begäran,
// sparas i en egen cache som överlever uppdateringar (se sw.js) och funkar sedan utan nät.
// Ny kategori eller nytt land = en ny fil i packs/ och  node tools/build-registry.js. Ingen kod behöver ändras.
(() => {
  const REG = (window.NC_REGISTRY && window.NC_REGISTRY.packs) || [];
  const PACK_CACHE = 'nightcap-packs';
  const loaded = {};   // fil -> true
  const loading = {};  // fil -> Promise
  const inline = !!window.NC_INLINE; // enfilsbygget har allt inbakat

  // window.QUIZ_PACKS är en vanlig lista, men paket med addTo slås ihop med sitt målpaket direkt när de läggs till.
  const list = [], waiting = [];
  list.push = function (...ps) {
    for (const p of ps) {
      if (p.addTo) {
        const t = list.find(x => x.id === p.addTo);
        if (t) t.questions = t.questions.concat(p.questions); else waiting.push(p);
      } else {
        if (!list.some(x => x.id === p.id)) Array.prototype.push.call(list, p);
        for (let i = waiting.length - 1; i >= 0; i--) if (waiting[i].addTo === p.id) { p.questions = p.questions.concat(waiting[i].questions); waiting.splice(i, 1); }
      }
    }
    return list.length;
  };
  window.QUIZ_PACKS = list;

  const byFile = f => REG.find(e => e.file === f);
  const countries = () => REG.filter(e => e.kind === 'country');
  const country = c => REG.find(e => e.kind === 'country' && e.culture === c);
  const entryOf = id => REG.find(e => e.kind === 'country' && (e.culture === id || e.id === id));

  function inject(file) {
    if (loaded[file] || inline) return Promise.resolve();
    if (loading[file]) return loading[file];
    return loading[file] = new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = file;
      s.onload = () => { loaded[file] = true; delete loading[file]; res(); };
      s.onerror = () => { s.remove(); delete loading[file]; rej(new Error(file)); };
      document.head.appendChild(s);
    });
  }
  // Ladda angivna filer. Ett fel i en fil stoppar inte de andra; de som misslyckades returneras.
  async function loadFiles(files) {
    const failed = [];
    // paketdefinitionen (utan addTo) först så att frågefilerna hittar sitt mål
    const order = files.slice().sort((a, b) => (byFile(a).addTo ? 1 : 0) - (byFile(b).addTo ? 1 : 0));
    const heads = order.filter(f => !byFile(f).addTo), tails = order.filter(f => byFile(f).addTo);
    for (const grp of [heads, tails]) await Promise.all(grp.map(f => inject(f).catch(() => failed.push(f))));
    return failed;
  }

  // Starta: allt som hör till grundspelet och de inbyggda länderna, plus de länder man laddat ner.
  async function boot(wanted) {
    const want = new Set(wanted || []);
    const files = REG.filter(e => e.core || (e.kind === 'country' && want.has(e.culture))).map(e => e.file);
    const failed = await loadFiles(files);
    return { failed: failed.map(f => byFile(f)).filter(e => e.kind === 'country').map(e => e.culture) };
  }

  const cacheOK = () => !inline && typeof caches !== 'undefined' && location.protocol.startsWith('http');
  async function cached(c) {
    const e = country(c); if (!e) return false;
    if (e.core || inline) return true;
    if (!cacheOK()) return false;
    try { return !!(await (await caches.open(PACK_CACHE)).match(e.file)); } catch (_) { return false; }
  }
  // Ladda ner ett land till offline-cachen och gör det spelbart. Kastar vid fel (t.ex. inget nät).
  async function download(c) {
    const e = country(c); if (!e) throw new Error('okänt land');
    if (cacheOK() && !e.core) {
      const cache = await caches.open(PACK_CACHE);
      await cache.add(new Request(e.file, { cache: 'reload' }));
    }
    await inject(e.file);
  }
  async function remove(c) {
    const e = country(c); if (!e || e.core) return;
    if (cacheOK()) { try { await (await caches.open(PACK_CACHE)).delete(e.file); } catch (_) {} }
    delete loaded[e.file];
    const i = list.findIndex(p => p.id === e.id); if (i >= 0) list.splice(i, 1);
  }
  const isLoaded = c => { const e = country(c); return !!e && (inline || !!loaded[e.file]); };

  window.Loader = { registry: REG, countries, country, entryOf, boot, download, remove, cached, isLoaded, loadFiles };
})();
