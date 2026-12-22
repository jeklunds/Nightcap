// SPELMOTOR – bara regler och data, inget utseende.
// Kan återanvändas senare (t.ex. för en version med flera telefoner).
window.Engine = (() => {
  const TYPES = ['classic', 'order', 'number', 'compare'];
  const COLORS = ['#d3a24d', '#7fb394', '#7f9bd0', '#cf8a86', '#aa9ad8', '#6fb3a8'];

  const text = (t, lang) => t == null ? '' : Array.isArray(t) ? (lang === 'en' ? (t[1] || t[0]) : t[0]) : String(t);

  const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
// Frågans id: ett fast id (q.id) om det finns, annars en hash av text och svar.
  // Rättad fråga: ge den id = den gamla hashen och höj v (v: 2, 3 ...). Då räknas den som ny (osedd, inte flaggad),
  // men den gamla versionen försvinner. Mindre stavfel: sätt bara id, utan att höja v. Statistiken bygger inte på fråge-id.
  const qhash = q => hash(JSON.stringify(q.b === undefined ? [q.q, q.a, q.t, q.f, q.items] : [q.q, q.a, q.t, q.f, q.items, q.b]));
  const qid = (packId, q) => packId + ':' + q.type + ':' + (q.id || qhash(q)) + (q.v > 1 ? '@' + q.v : '');

  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // Plocka ihop alla frågor från påslagna paket. skip(q, id) = true hoppar över frågan (avstängd kategori, flaggad fråga).
  function pool(packs, enabled, skip) {
    const map = {};
    for (const p of packs) {
      if (!enabled[p.id]) continue;
      for (const q of p.questions) {
        if (!valid(q)) continue;
        const id = qid(p.id, q);
        if (skip && skip(q, id)) continue;
        map[id] = Object.assign({}, q, { id, pack: p.id, cult: p.culture || null });
      }
    }
    return map;
  }

  function valid(q) {
    if (!q || !TYPES.includes(q.type) || !q.d) return false;
    if (q.type === 'classic') return q.q && q.a != null && Array.isArray(q.w) && q.w.length >= 1;
    if (q.type === 'order') return q.q && Array.isArray(q.items) && q.items.length >= 3;
    if (q.type === 'number') return q.q && typeof q.a === 'number';
    if (q.type === 'compare') return q.q && q.a != null && q.b != null;
    return false;
  }

  function countByType(map) {
    const c = { classic: 0, order: 0, number: 0, compare: 0 };
    for (const id in map) if (!map[id].cult) c[map[id].type]++;
    return c;
  }

  // Ämnestaggar: varje fråga kan ha tag (sträng eller lista), t.ex. 'judisk-hogtid' eller 'chili'.
  // Mjuk regel: aldrig samma tagg två gånger i samma runda, och högst två gånger per spel.
  // Regeln släpper bara om det inte finns något annat att välja. Taggen påverkar inte frågans id.
  const tagsOf = q => q.tag == null ? [] : Array.isArray(q.tag) ? q.tag : [q.tag];
  const GAME_MAX = 2;
  const newTags = () => ({ round: {}, game: {} });
  // Lägre är bättre: först osedd utan krock, sedan sedd utan krock, sedan krock med kvällens tak, sist krock i rundan
  function cost(q, seen, tc) {
    let c = seen.get(q.id) || 0;
    if (tc) for (const t of tagsOf(q)) {
      if (tc.round[t]) c += 1000 * tc.round[t];
      if ((tc.game[t] || 0) >= GAME_MAX) c += 10 * (tc.game[t] - GAME_MAX + 1);
    }
    return c;
  }

  // ---------- Urval ----------
  // Ett spel byggs av BLOCK: ett block = en fråga till varje spelare, alla lika svåra och av samma typ.
  // Därför får alla spelare exakt lika många 1-, 2- och 3-poängsfrågor och lika många av varje frågetyp.
  // Räcker frågorna inte till byts hela blocket mot en annan svårighet eller typ, så att det alltid är rättvist.
  const MIX = { 1: .35, 2: .4, 3: .25 };
  // Svårighet för B block, så nära målmixen som möjligt
  function plan(B) {
    const c1 = Math.round(B * MIX[1]), c3 = Math.min(B - c1, Math.round(B * MIX[3]));
    return [].concat(Array(c1).fill(1), Array(B - c1 - c3).fill(2), Array(c3).fill(3));
  }
  // Sedda frågor kostar mer ju nyligare de setts (1–3), så osedda kommer först och de äldsta återkommer före de färska
  const seenAges = seen => new Map((seen || []).map((id, i, a) => [id, 1 + Math.floor(3 * i / a.length)]));
  const catOf = q => q.c || q.pack;
  function newCtx(qs, seen) {
    const idx = {};
    for (const q of shuffle(qs)) (idx[q.type + q.d] = idx[q.type + q.d] || []).push(q);
    return { idx, seen: seenAges(seen), taken: new Set(), tc: newTags(), cats: {} };
  }
  function use(ctx, seat, q, k) {
    if (k > 0) ctx.taken.add(q.id); else ctx.taken.delete(q.id);
    for (const t of tagsOf(q)) { ctx.tc.round[t] = (ctx.tc.round[t] || 0) + k; ctx.tc.game[t] = (ctx.tc.game[t] || 0) + k; }
    ctx.cats[catOf(q)] = (ctx.cats[catOf(q)] || 0) + k;
    if (seat.given) seat.given[q.cult] = (seat.given[q.cult] || 0) + k;
  }
  // Lägst kostnad vinner (osedd, inget upprepat ämne), sedan den kultur och kategori som hittills kommit med minst
  function bestOf(ctx, cands, seat, limit) {
    let best = null, bc = limit, be = Infinity;
    for (const q of cands) {
      if (ctx.taken.has(q.id) || (seat.ok && !seat.ok(q))) continue;
      const c = cost(q, ctx.seen, ctx.tc);
      if (c > bc || c >= limit) continue;
      const e = (seat.given ? 100 * (seat.given[q.cult] || 0) : 0) + (ctx.cats[catOf(q)] || 0);
      if (c < bc || e < be) { best = q; bc = c; be = e; }
    }
    return best;
  }
  function block(ctx, seats, types, d) {
    const ds = [d, ...[1, 2, 3].filter(x => x !== d).sort((a, b) => Math.abs(a - d) - Math.abs(b - d))];
    // Först utan ämneskrock, sedan får kvällens tak släppa, sist även rundans
    for (const limit of [10, 1000, Infinity]) for (const dd of ds) for (const t of types) {
      const cands = ctx.idx[t + dd] || [], got = [];
      for (const s of seats) {
        const q = bestOf(ctx, cands, s, limit);
        if (!q) break;
        use(ctx, s, q, 1); got.push(q);
      }
      if (got.length === seats.length) return got.map(q => q.id);
      got.forEach((q, i) => use(ctx, seats[i], q, -1));
    }
    return null;
  }
  const rotate = (a, k) => a.map((_, i) => a[(i + k) % a.length]);

  // Skapa ett nytt spel. seen = lista med fråge-id, äldst först.
  function newGame({ mode, players, types, map, seen }) {
    const n = players.length;
    const avail = countByType(map);
    let on = TYPES.filter(t => types[t] && avail[t] > 0);
    if (!on.length) on = TYPES.filter(t => avail[t] > 0);
    const rounds = [];
    let ctx = newCtx(Object.values(map).filter(q => mode === 'clash' ? q.cult : !q.cult), seen);
    if (mode === 'clash') {
      // Culture Clash: 3 blandade rundor med stigande svårighet (1 p, 2 p, 3 p). Varje fråga handlar om en annan
      // spelares hemkultur, aldrig om den egna. Saknas andra kulturer vid bordet tas frågor från alla andra kulturer.
      const has = t => [1, 2, 3].some(d => (ctx.idx[t + d] || []).length);
      let ts = TYPES.filter(t => types[t] !== false && has(t));
      if (!ts.length) ts = TYPES.filter(has);
      ts = shuffle(ts);
      const per = Math.max(2, Math.round(9 / n));
      const given = players.map(() => ({}));
      const me = i => players[i].culture || null;
      const targets = players.map((_, i) => new Set(players.filter((o, k) => k !== i && o.culture && o.culture !== me(i)).map(o => o.culture)));
      for (let r = 0; r < 3; r++) {
        const qs = [];
        ctx.tc.round = {};
        for (let b = 0; b < per; b++) {
          const seat = strict => players.map((_, k) => { const i = (k + r) % n, T = targets[i]; return { given: given[i], ok: q => q.cult !== me(i) && (!strict || !T.size || T.has(q.cult)) }; });
          const order = rotate(ts, r * per + b);
          const ids = block(ctx, seat(true), order, r + 1) || block(ctx, seat(false), order, r + 1);
          if (!ids) break;
          qs.push(...ids);
        }
        rounds.push({ type: 'mixed', qs });
      }
    } else if (mode === 'quick') {
      const per = Math.max(3, Math.round(12 / n)), ts = shuffle(on), qs = [];
      shuffle(plan(per)).forEach((d, b) => { const ids = block(ctx, players.map(() => ({})), rotate(ts, b), d); if (ids) qs.push(...ids); });
      rounds.push({ type: 'mixed', qs });
    } else {
      let order = shuffle(on);
      while (order.length && order.length < 4) order.push(on[Math.floor(Math.random() * on.length)]);
      order = order.slice(0, 4);
      const per = Math.max(2, Math.round(8 / n));
      // Dela ut kvällens svårigheter jämnt över rundorna
      const ds = plan(per * 4);
      order.forEach((t, r) => {
        const qs = [];
        ctx.tc.round = {};
        for (const d of shuffle(ds.filter((_, i) => i % 4 === r))) {
          const ids = block(ctx, players.map(() => ({})), [t], d);
          if (!ids) break;
          qs.push(...ids);
        }
        rounds.push({ type: t, qs });
      });
    }
    // Om ett paket har för få frågor: korta rundan till jämnt antal per spelare
    rounds.forEach(r => { r.qs = r.qs.slice(0, Math.floor(r.qs.length / n) * n); });
    // För få frågor för vanliga rundor (t.ex. bara några egna frågor): gör en blandad runda av allt som finns
    if (!rounds.some(r => r.qs.length)) {
      const all = Object.values(map).filter(q => (mode === 'clash' ? q.cult : !q.cult) && (mode === 'clash' || on.includes(q.type)));
      const qs = shuffle(all).slice(0, 12 * n).map(q => q.id);
      ctx = { taken: new Set(qs) };
      rounds.length = 0;
      rounds.push({ type: 'mixed', qs: qs.slice(0, Math.floor(qs.length / n) * n) });
    }
    return {
      mode,
      players: players.map((p, i) => ({ name: p.name, culture: p.culture || null, color: p.color || COLORS[i % COLORS.length], score: 0, roundScores: [], st: { right: 0, wrong: 0, streak: 0, best: 0, hard: 0, byType: { classic: 0, order: 0, number: 0, compare: 0 }, byCult: {} } })),
      rounds: rounds.filter(r => r.qs.length),
      r: 0, i: 0,
      phase: 'roundIntro',
      view: null,
      last: null,
      used: [...ctx.taken]
    };
  }

  const round = g => g.rounds[g.r];
  // Vems tur? Startspelaren roterar varje runda så att alla får börja.
  const turn = g => (g.i + g.r) % g.players.length;
  const currentQ = (g, map) => map[round(g).qs[g.i]];

  // Sparat spel efter en uppdatering: frågor som rättats, tagits bort eller flaggats byts mot en likvärdig (samma typ och poäng).
  // Bara frågor som inte spelats än berörs. Finns ingen ersättare tas hela blocket bort så att alla får lika många.
  function repair(g, map) {
    const n = g.players.length, used = new Set(g.rounds.flatMap(r => r.qs)), all = shuffle(Object.values(map));
    g.rounds.forEach((r, ri) => {
      if (ri < g.r) return;
      const from = ri === g.r ? g.i + (g.phase === 'result' || g.phase === 'roundEnd' ? 1 : 0) : 0;
      for (let i = from; i < r.qs.length; i++) {
        if (map[r.qs[i]]) continue;
        const b = Math.floor(i / n) * n, mate = r.qs.slice(b, b + n).map(id => map[id]).find(Boolean);
        const type = String(r.qs[i]).split(':')[1], me = g.players[(i + ri) % n].culture;
        const fits = q => !used.has(q.id) && (g.mode === 'clash' ? q.cult && q.cult !== me : !q.cult) && q.type === type;
        const x = all.find(q => fits(q) && (!mate || q.d === mate.d)) || (n === 1 ? all.find(fits) : null);
        if (x) { used.add(x.id); r.qs[i] = x.id; } else if (b >= from) { r.qs.splice(b, n); i = b - 1; }
      }
    });
    return g;
  }

  // Förbered visningen (blandade svarsalternativ) – sparas i spelet så att det överlever omladdning
  function prepare(g, map) {
    const q = currentQ(g, map);
    if (!q) return null;
    let v = { id: q.id };
    if (q.type === 'classic') v.opts = shuffle([{ x: q.a, ok: true }].concat(q.w.slice(0, 3).map(x => ({ x, ok: false }))));
    if (q.type === 'compare') v.opts = shuffle([{ x: q.a, v: q.va, ok: true }, { x: q.b, v: q.vb, ok: false }]);
    if (q.type === 'order') {
      const idx = q.items.map((_, k) => k);
      let s = shuffle(idx), tries = 0;
      while (s.every((x, k) => x === k) && tries++ < 10) s = shuffle(idx);
      v.order = s; v.picked = [];
    }
    if (q.type === 'number') v.revealed = false;
    g.view = v;
    return v;
  }

  // Registrera svar. correct = true/false
  function answer(g, map, correct) {
    const q = currentQ(g, map);
    const p = g.players[turn(g)];
    const pts = correct ? q.d : 0;
    p.score += pts;
    const rs = p.roundScores; while (rs.length <= g.r) rs.push(0); rs[g.r] += pts;
    if (correct) { p.st.right++; p.st.streak++; p.st.best = Math.max(p.st.best, p.st.streak); p.st.byType[q.type] = (p.st.byType[q.type] || 0) + 1; if (q.d === 3) p.st.hard++; if (q.cult) { p.st.byCult = p.st.byCult || {}; p.st.byCult[q.cult] = (p.st.byCult[q.cult] || 0) + 1; } }
    else { p.st.wrong++; p.st.streak = 0; }
    // Till statistiken: rätt och antal per kategori (eller paket, om frågan saknar kategori) och på 3-poängsfrågor
    const cat = q.c || (q.pack !== 'custom' && q.pack);
    if (cat) { const m = p.st.cat = p.st.cat || {}, x = m[cat] = m[cat] || [0, 0]; x[0] += correct ? 1 : 0; x[1]++; }
    if (q.d === 3) { const x = p.st.d3 = p.st.d3 || [0, 0]; x[0] += correct ? 1 : 0; x[1]++; }
    g.last = { correct, pts, player: turn(g) };
    g.phase = 'result';
    return g.last;
  }

  // Gå vidare efter ett resultat
  function advance(g) {
    if (g.phase === 'roundIntro') { g.phase = g.players.length > 1 ? 'pass' : 'question'; return g.phase; }
    if (g.phase === 'pass') { g.phase = 'question'; return g.phase; }
    if (g.phase === 'result') {
      g.i++;
      g.view = null;
      g.phase = g.i >= round(g).qs.length ? 'roundEnd' : g.players.length > 1 ? 'pass' : 'question';
      return g.phase;
    }
    if (g.phase === 'roundEnd') {
      g.r++; g.i = 0;
      g.phase = g.r >= g.rounds.length ? 'final' : 'roundIntro';
      return g.phase;
    }
    return g.phase;
  }

  const standings = g => g.players.map((p, i) => Object.assign({ idx: i }, p)).sort((a, b) => b.score - a.score);

  // Titlar och utmärkelser till slutskärmen
  function awards(g, titles) {
    const st = standings(g);
    const pickOne = a => a[Math.floor(Math.random() * a.length)];
    const top = st[0].score;
    const res = { titles: {}, list: [] };
    st.forEach((p, k) => {
      let t;
      if (p.score === top) t = pickOne(titles.winner);
      else if (k === st.length - 1) t = pickOne(titles.last);
      else t = pickOne(titles.middle);
      res.titles[p.idx] = t;
    });
    const best = (fn, min) => {
      let m = -1, who = [];
      g.players.forEach((p, i) => { const v = fn(p); if (v > m) { m = v; who = [i]; } else if (v === m) who.push(i); });
      return m >= min && who.length === 1 ? who[0] : null;
    };
    if (g.mode === 'clash') {
      // Culture Clash: expert-pris per kultur istället för frågetyper
      for (const c of Object.keys(titles.cult || {})) {
        const w = best(p => (p.st.byCult && p.st.byCult[c]) || 0, 2);
        if (w != null) res.list.push({ title: titles.cult[c], who: w, key: 'cult:' + c });
      }
    }
    for (const t of g.mode === 'clash' ? [] : TYPES) {
      if (!g.rounds.some(r => r.type === t || r.type === 'mixed')) continue;
      const w = best(p => p.st.byType[t] || 0, 1);
      if (w != null) res.list.push({ title: titles[t], who: w, key: t });
    }
    const s = best(p => p.st.best, 3); if (s != null) res.list.push({ title: titles.streak, who: s, key: 'streak' });
    const h = best(p => p.st.hard, 2); if (h != null) res.list.push({ title: titles.hard, who: h, key: 'hard' });
    const o = best(p => p.st.wrong, 3); if (o != null) res.list.push({ title: titles.oops, who: o, key: 'oops' });
    return res;
  }

  return { TYPES, COLORS, text, qid, qhash, repair, shuffle, pool, valid, countByType, newGame, round, turn, currentQ, prepare, answer, advance, standings, awards };
})();
