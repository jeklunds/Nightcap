// SPELMOTOR – bara regler och data, inget utseende.
// Kan återanvändas senare (t.ex. för en version med flera telefoner).
window.Engine = (() => {
  const TYPES = ['classic', 'order', 'number', 'compare'];
  const COLORS = ['#d3a24d', '#7fb394', '#7f9bd0', '#cf8a86', '#aa9ad8', '#6fb3a8'];

  const text = (t, lang) => t == null ? '' : Array.isArray(t) ? (lang === 'en' ? (t[1] || t[0]) : t[0]) : String(t);

  const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  const qid = (packId, q) => packId + ':' + q.type + ':' + hash(JSON.stringify(q.b === undefined ? [q.q, q.a, q.t, q.f, q.items] : [q.q, q.a, q.t, q.f, q.items, q.b]));

  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // Plocka ihop alla frågor från påslagna paket
  function pool(packs, enabled) {
    const map = {};
    for (const p of packs) {
      if (!enabled[p.id]) continue;
      for (const q of p.questions) {
        if (!valid(q)) continue;
        const id = qid(p.id, q);
        map[id] = Object.assign({ id, pack: p.id, cult: p.culture || null }, q);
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
    let c = seen.has(q.id) ? 1 : 0;
    if (tc) for (const t of tagsOf(q)) {
      if (tc.round[t]) c += 1000 * tc.round[t];
      if ((tc.game[t] || 0) >= GAME_MAX) c += 10 * (tc.game[t] - GAME_MAX + 1);
    }
    return c;
  }
  function useTags(q, tc) {
    if (!tc) return;
    for (const t of tagsOf(q)) { tc.round[t] = (tc.round[t] || 0) + 1; tc.game[t] = (tc.game[t] || 0) + 1; }
  }

  // Bästa kandidaten i en lista (lägst kostnad), eller null
  function bestOf(cands, seen, taken, tc) {
    let best = null, bc = Infinity;
    for (const q of cands) {
      if (taken.has(q.id)) continue;
      const c = cost(q, seen, tc);
      if (c < bc) { bc = c; best = q; if (c === 0) break; }
    }
    return best;
  }
  function take(q, taken, tc) { taken.add(q.id); useTags(q, tc); return q.id; }

  // Välj n frågor: osedda först, och helst inga med samma ämne som redan valts (se ovan)
  function pick(cands, n, seen, taken, tc) {
    const pool = shuffle(cands.filter(q => !taken.has(q.id)));
    const out = [];
    while (out.length < n) {
      const q = bestOf(pool, seen, taken, tc);
      if (!q) break;
      out.push(take(q, taken, tc));
    }
    return out;
  }

  // Skapa ett nytt spel
  function newGame({ mode, players, types, map, seen }) {
    const n = players.length;
    const avail = countByType(map);
    let on = TYPES.filter(t => types[t] && avail[t] > 0);
    if (!on.length) on = TYPES.filter(t => avail[t] > 0);
    const seenSet = new Set(seen || []);
    const taken = new Set();
    const rounds = [];
    if (mode === 'clash') {
      // Culture Clash: 3 blandade rundor. Varje fråga handlar om en annan spelares hemkultur,
      // aldrig om den egna. Saknas andra kulturer vid bordet tas frågor från alla andra kulturer.
      const all = Object.values(map).filter(q => q.cult && types[q.type] !== false);
      const cults = [...new Set(all.map(q => q.cult))];
      const per = Math.max(2, Math.round(9 / n));
      const given = players.map(() => ({}));
      const tc = newTags();
      for (let r = 0; r < 3; r++) {
        const qs = [];
        tc.round = {};
        for (let i = 0; i < per * n; i++) {
          const pi = (i + r) % n, me = players[pi].culture || null;
          let targets = [...new Set(players.filter((o, k) => k !== pi && o.culture && o.culture !== me).map(o => o.culture))];
          if (!targets.length) targets = cults.filter(c => c !== me);
          // Jämna ut mellan kulturerna: välj den kultur spelaren fått minst av hittills
          const order = shuffle(targets).sort((a, b) => (given[pi][a] || 0) - (given[pi][b] || 0));
          let id = null;
          // Stigande svårighet: runda 1 = lätta (1 p), runda 2 = medel (2 p), runda 3 = svåra (3 p). Tar det slut tas närmaste svårighet.
          const want = r + 1, near = list => { for (const d of [want, ...[1, 2, 3].filter(x => x !== want).sort((a, b) => Math.abs(a - want) - Math.abs(b - want))]) { const l = list.filter(q => q.d === d); if (l.some(q => !taken.has(q.id))) return l; } return list; };
          // Ta helst en kultur där det finns en fråga utan ämneskrock, annars den första som har frågor kvar
          let fallback = null;
          for (const c of order) {
            const q = bestOf(shuffle(near(all.filter(x => x.cult === c))), seenSet, taken, tc);
            if (!q) continue;
            if (cost(q, seenSet, tc) < 10) { id = take(q, taken, tc); given[pi][c] = (given[pi][c] || 0) + 1; break; }
            if (!fallback) fallback = { q, c };
          }
          if (!id && fallback) { id = take(fallback.q, taken, tc); given[pi][fallback.c] = (given[pi][fallback.c] || 0) + 1; }
          if (!id) [id] = pick(near(all.filter(q => q.cult !== me)), 1, seenSet, taken, tc);
          if (!id) break;
          qs.push(id);
        }
        rounds.push({ type: 'mixed', qs });
      }
    } else if (mode === 'quick') {
      const per = Math.max(3, Math.round(12 / n));
      const cands = Object.values(map).filter(q => !q.cult && on.includes(q.type));
      rounds.push({ type: 'mixed', qs: pick(cands, per * n, seenSet, taken, newTags()) });
    } else {
      let order = shuffle(on);
      while (order.length < 4) order.push(on[Math.floor(Math.random() * on.length)]);
      order = order.slice(0, 4);
      const per = Math.max(2, Math.round(8 / n));
      const tc = newTags();
      for (const t of order) {
        const cands = Object.values(map).filter(q => !q.cult && q.type === t);
        tc.round = {};
        rounds.push({ type: t, qs: pick(cands, per * n, seenSet, taken, tc) });
      }
    }
    // Om ett paket har för få frågor: korta rundan till jämnt antal per spelare
    rounds.forEach(r => { r.qs = r.qs.slice(0, Math.floor(r.qs.length / n) * n); });
    // För få frågor för vanliga rundor (t.ex. bara några egna frågor): gör en blandad runda av allt som finns
    if (!rounds.some(r => r.qs.length)) {
      const all = Object.values(map).filter(q => !q.cult && on.includes(q.type));
      taken.clear();
      const qs = pick(all, all.length, seenSet, taken, null);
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
      used: [...taken]
    };
  }

  const round = g => g.rounds[g.r];
  // Vems tur? Startspelaren roterar varje runda så att alla får börja.
  const turn = g => (g.i + g.r) % g.players.length;
  const currentQ = (g, map) => map[round(g).qs[g.i]];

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

  return { TYPES, COLORS, text, qid, shuffle, pool, valid, countByType, newGame, round, turn, currentQ, prepare, answer, advance, standings, awards };
})();
