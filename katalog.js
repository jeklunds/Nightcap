// KATALOGEN – alla frågor i en lista som går att filtrera och söka i. Inga skärmar, de finns i app.js.
//
// Ett filter: { src, cat, d, type, find }. Tomt värde betyder alla.
//   src   paketets id ('base', 'oceanic', 'custom', 'culture-nz') eller 'lands' för alla länder i Culture Clash
//   cat   kategori, d = poäng (1–3), type = frågetyp, find = sökord
window.Katalog = (() => {
  const { Engine } = window;
  // Utan prickar och accenter, så att "malmo" hittar Malmö. Skriver man själv prickarna gäller de: "öl" hittar inte skola.
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const words = q => [q.q, q.a, q.unit, q.fun, ...(q.w || []), ...(q.clues || []), ...(q.items || []).flatMap(i => [i.x, i.v])];

  // Listan byggs en gång per öppning: paket för paket, inom paketet efter kategori och sedan poäng
  function build(packs) {
    const on = Object.fromEntries(packs.map(p => [p.id, true])), l = Object.values(Engine.pool(packs, on));
    const rank = (vals, m = new Map()) => { for (const v of vals) if (!m.has(v)) m.set(v, m.size); return m; };
    const pk = rank(packs.map(p => p.id)), ck = rank(l.map(q => q.c));
    l.sort((a, b) => pk.get(a.pack) - pk.get(b.pack) || ck.get(a.c) - ck.get(b.c) || a.d - b.d);
    return l.map(q => ({ q, hay: {} }));
  }
  const hay = (x, lang) => x.hay[lang] || (x.hay[lang] = (s => [s, plain(s)])(words(x.q).map(t => Engine.text(t, lang)).join(' ').toLowerCase()));

  const TEST = {
    src: (q, v) => v === 'lands' ? !!q.cult : q.pack === v,
    cat: (q, v) => q.c === v,
    d: (q, v) => q.d === +v,
    type: (q, v) => q.type === v
  };
  function filter(items, f, lang) {
    const keys = Object.keys(TEST).filter(k => f[k]), find = (f.find || '').toLowerCase().split(/\s+/).filter(Boolean).map(w => [w, +(plain(w) === w)]);
    return items.filter(x => keys.every(k => TEST[k](x.q, f[k])) && find.every(([w, k]) => hay(x, lang)[k].includes(w)));
  }
  // Hur många frågor varje val av key skulle ge, med resten av filtret som det är. '' = alla.
  function counts(items, f, key, lang) {
    const c = { '': 0 }, add = v => { if (v) c[v] = (c[v] || 0) + 1; };
    for (const { q } of filter(items, Object.assign({}, f, { [key]: '' }), lang)) {
      c['']++;
      add(key === 'src' ? q.pack : key === 'cat' ? q.c : q[key]);
      if (key === 'src' && q.cult) add('lands');
    }
    return c;
  }
  return { build, filter, counts };
})();
