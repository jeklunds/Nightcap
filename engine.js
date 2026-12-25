// SPELMOTOR – bara regler och data, inget utseende.
// Kan återanvändas senare (t.ex. för en version med flera telefoner).
window.Engine = (() => {
  const TYPES = ['classic', 'order', 'number', 'clues'];
  const CLUES = 3;                                     // antal ledtrådar, och poängen efter den första
  const COLORS = ['#d3a24d', '#7fb394', '#7f9bd0', '#cf8a86', '#aa9ad8', '#6fb3a8'];

  const text = (t, lang) => t == null ? '' : Array.isArray(t) ? (lang === 'en' ? (t[1] || t[0]) : t[0]) : String(t);

  const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  const qid = (packId, q) => packId + ':' + q.type + ':' + hash(JSON.stringify(q.clues ? [q.q, q.a, q.clues] : [q.q, q.a, q.t, q.f, q.items]));

  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // Poäng efter gissningschans: ingen fråga får ge mer än vad en ren chansning förtjänar.
  // Två alternativ (bara i egna frågor): högst 2. Ordna: en mindre än antalet saker (3 saker 2 p, 4 saker 3 p).
  // Ledtrådar har fyra alternativ och ger 3, 2 eller 1 efter hur många ledtrådar man tagit (se worth).
  // Gissa siffran: ju bredare marginal, desto lägre tak. Vanliga frågor med fyra alternativ får ge 3.
  // guess = hur stor del av de rimliga gissningarna som godkänns. Rimligt är 0–100 för procent,
  // ett spann på 200 år för årtal och annars allt från noll till dubbla svaret.
  function guess(q) {
    if (q.type === 'order') return 1 / q.items.reduce((a, _, i) => a * (i + 1), 1);
    if (q.type !== 'number') return 1 / (q.w.length + 1);
    const unit = text(q.unit, 'sv'), whole = Number.isInteger(q.a) ? 1 : 0, hit = 2 * (q.tol || 0) + whole;
    if (!unit && whole && q.a >= 1000 && q.a <= 2100) return Math.min(1, hit / 200);
    return Math.min(1, hit / (/%|procent/.test(unit) ? 100 : 2 * Math.abs(q.a) + whole || 1));
  }
  function maxPts(q) {
    if (q.type === 'classic' && q.w.length < 2) return 2;
    if (q.type === 'order') return Math.max(1, Math.min(3, q.items.length - 1));
    if (q.type === 'number') return guess(q) >= .4 ? 1 : guess(q) >= .2 ? 2 : 3;
    return 3;
  }

  // Inklistrade egna frågor kan ha vilken svårighet som helst, men bara 1, 2 och 3 finns
  const level = q => Math.max(1, Math.min(maxPts(q), Math.round(q.d) || 1));

  // Vad frågan ger just nu. Ledtrådar: 3 poäng efter den första, sedan ett mindre för varje ny ledtråd.
  const worth = (q, view) => q.type === 'clues' ? CLUES + 1 - ((view && view.shown) || 1) : q.d;

  // "Vem eller vad är störst?" fanns till och med version 20. Egna frågor av den typen och spel som var igång
  // blir vanliga frågor med två alternativ, så att inget går förlorat.
  function modern(q) {
    if (!q || q.type !== 'compare') return q;
    const { b, va, vb, ...rest } = q, both = l => [q.a, va, b, vb].map(t => text(t, l));
    const line = l => { const [x, vx, y, vy] = both(l); return vx && vy ? `${x}: ${vx}. ${y}: ${vy}.` : ''; };
    const fun = l => [line(l), text(q.fun, l)].filter(Boolean).join(' ');
    return Object.assign(rest, { type: 'classic', w: [b], d: Math.min(q.d, 2) }, fun('sv') ? { fun: [fun('sv'), fun('en')] } : {});
  }
  function modernGame(g) {
    for (const id in g.bank || {}) g.bank[id] = modern(g.bank[id]);
    for (const r of g.rounds) if (r.type === 'compare') r.type = 'classic';
    for (const p of g.players) { const t = p.st.byType; if (t.compare) t.classic = (t.classic || 0) + t.compare; delete t.compare; }
    return g;
  }

  // Plocka ihop alla frågor från påslagna paket.
  // cats: { sport: false } stänger av en kategori i de vanliga lägena, landCats gör samma sak i Culture Clash.
  // block: fråge-id som inte ska komma upp (rapporterade).
  function pool(packs, enabled, { cats = {}, landCats = {}, block } = {}) {
    const map = {}, no = new Set(block || []);
    for (const p of packs) {
      if (!enabled[p.id]) continue;
      for (const q of p.questions) {
        if (!valid(q)) continue;
        const id = qid(p.id, q);
        if (no.has(id) || (q.c && (p.culture ? landCats : cats)[q.c] === false)) continue;
        map[id] = Object.assign({}, q, { id, d: level(q), pack: p.id, cult: p.culture || null });
      }
    }
    return map;
  }

  // Frågeversioner: en rättad fråga får ett nytt id (texten ändras) men bär sina gamla id i "was".
  // Så vet appen att det är samma fråga: den räknas som sedd om den gamla var sedd, och en rapport på den gamla är åtgärdad.
  function aliases(packs) {
    const m = {};
    for (const p of packs) for (const q of p.questions) if (q.was) { const id = qid(p.id, q); for (const o of q.was) m[o] = id; }
    return m;
  }
  const migrateIds = (ids, al) => [...new Set(ids.map(id => al[id] || id))];

  function valid(q) {
    if (!q || !TYPES.includes(q.type) || !q.d) return false;
    if (q.type === 'classic') return q.q && q.a != null && Array.isArray(q.w) && q.w.length >= 1;
    if (q.type === 'order') return q.q && Array.isArray(q.items) && q.items.length >= 3;
    if (q.type === 'number') return q.q && typeof q.a === 'number';
    if (q.type === 'clues') return q.q && q.a != null && Array.isArray(q.w) && q.w.length >= 1 && Array.isArray(q.clues) && q.clues.length === CLUES;
    return false;
  }

  const blank = () => Object.fromEntries(TYPES.map(t => [t, 0]));
  function countByType(map) {
    const c = blank();
    for (const id in map) if (!map[id].cult) c[map[id].type]++;
    return c;
  }

  // ---------- URVAL ----------
  // Rättvisan bygger på VARV: ett varv = en fråga till varje spelare, alla lika mycket värda och av samma frågetyp.
  // Därför får alla lika många 1-, 2- och 3-poängsfrågor och lika många av varje typ, hur frågorna än räcker till.
  // Finns det inte nog med frågor för ett helt varv byts svårighet eller typ för hela varvet, och i sista hand blir rundan kortare.
  //
  // Inom varvet väljs den fråga som har lägst kostnad. I tur och ordning, viktigast först:
  // - inte samma ämnestagg två gånger i en runda, och högst två gånger per spel (tag: 'chili' eller en lista)
  // - Culture Clash: den kultur som spelaren fått minst av
  // - osedda frågor först, därefter de som sågs för längst sedan
  // - ett ämne som inte har varit uppe tidigare i samma spel (kostar mindre än att byta svårighet, så mixen påverkas inte)
  // - den kategori som spelaren, och sedan hela bordet, har fått minst av
  // Reglerna är mjuka: de släpper när det inte finns något annat att välja.
  const tagsOf = q => q.tag == null ? [] : Array.isArray(q.tag) ? q.tag : [q.tag];
  const GAME_MAX = 2;
  const COST = { roundTag: 1e5, gameTag: 5e3, cult: 300, seen: 10, again: 2 };
  const MIX = { 1: .35, 2: .4, 3: .25 };
  const catOf = q => q.c || q.pack;

  function context(cands, seen, n) {
    const by = {};                                   // [typ][svårighet] -> frågor i slumpad ordning
    for (const t of TYPES) by[t] = { 1: [], 2: [], 3: [] };
    for (const q of shuffle(cands)) by[q.type][q.d].push(q);
    const list = seen || [];
    return {
      by, n, seen: new Map(list.map((id, i) => [id, i / list.length])), taken: new Set(),
      tags: { round: {}, game: {} }, cats: {}, per: Array.from({ length: n }, () => ({ cats: {}, cult: {} })), types: {}
    };
  }

  function cost(q, cx, pi) {
    let c = 0, again = 0;
    for (const t of tagsOf(q)) {
      const k = cx.tags.game[t] || 0;
      if (cx.tags.round[t]) c += COST.roundTag * cx.tags.round[t];
      if (k >= GAME_MAX) c += COST.gameTag * (k - GAME_MAX + 1);
      if (k) again = COST.again;
    }
    c += again;
    const me = cx.per[pi];
    if (q.cult) c += COST.cult * (me.cult[q.cult] || 0);
    if (cx.seen.has(q.id)) c += COST.seen * (1 + cx.seen.get(q.id));
    const k = catOf(q);
    return c + 1 - 1 / (1 + (me.cats[k] || 0) + (cx.cats[k] || 0) / (cx.n * 2));
  }

  function use(q, cx, pi, k) {
    const add = (o, key) => { o[key] = (o[key] || 0) + k; };
    if (k > 0) cx.taken.add(q.id); else cx.taken.delete(q.id);
    for (const t of tagsOf(q)) { add(cx.tags.round, t); add(cx.tags.game, t); }
    add(cx.cats, catOf(q)); add(cx.per[pi].cats, catOf(q)); add(cx.types, q.type);
    if (q.cult) add(cx.per[pi].cult, q.cult);
  }

  function bestOf(lists, cx, pi, ok) {
    let best = null, bc = Infinity;
    for (const l of lists) for (const q of l) {
      if (cx.taken.has(q.id) || (ok && !ok(q, pi))) continue;
      const c = cost(q, cx, pi);
      if (c < bc) { bc = c; best = q; if (c === 0) return { q, c }; }
    }
    return best && { q: best, c: bc };
  }

  // Försök ge alla spelare en fråga ur listorna. Den som har minst att välja på får välja först. Allt ångras om det inte går.
  function tryLap(lists, cx, ok) {
    const room = Array.from({ length: cx.n }, (_, i) => ({ i, k: ok ? lists.reduce((a, l) => a + l.reduce((s, q) => s + (!cx.taken.has(q.id) && ok(q, i) ? 1 : 0), 0), 0) : 0 }));
    room.sort((a, b) => a.k - b.k);
    const got = []; let sum = 0;
    for (const { i } of room) {
      const b = bestOf(lists, cx, i, ok);
      if (!b) break;
      use(b.q, cx, i, 1); got[i] = b.q; sum += b.c;
    }
    const full = got.filter(Boolean).length === cx.n;
    got.forEach((q, i) => q && use(q, cx, i, -1));
    return full ? { got, sum } : null;
  }

  // Ett varv med önskad svårighet. types = tillåtna frågetyper.
  // oks = regler för vilka frågor en spelare får, från strängast till mildast. step = vad det kostar att byta svårighet.
  function lap(cx, { types, d, oks = [null], step, last, any }) {
    const total = types.reduce((a, t) => a + Math.sqrt(cx.by[t][1].length + cx.by[t][2].length + cx.by[t][3].length), 0) || 1;
    const laps = Object.values(cx.types).reduce((a, x) => a + x, 0) / cx.n;
    for (const ok of oks) {
      let best = null;
      // Varje sedd fråga i varvet kostar extra här, så att omväxlingen mellan typerna aldrig är värd en upprepning
      const consider = (lists, extra) => {
        const r = tryLap(lists, cx, ok); if (!r) return;
        const k = r.sum / cx.n + extra + COST.seen * r.got.filter(q => cx.seen.has(q.id)).length;
        if (!best || k < best.k) best = { got: r.got, k };
      };
      for (const t of types) {
        // Fler frågor av en typ ger fler varv av den typen, men små typer kommer också med
        const share = Math.sqrt(cx.by[t][1].length + cx.by[t][2].length + cx.by[t][3].length) / total;
        const lean = types.length > 1 ? 2 * ((cx.types[t] || 0) / cx.n - share * laps) + Math.random() + (t === last ? 1.5 : 0) : 0;
        for (const dd of [1, 2, 3]) consider([cx.by[t][dd]], step * Math.abs(dd - d) + Math.max(-4, Math.min(4, lean)));
      }
      // Går inte samma typ för alla: samma svårighet men olika typer. Ledtrådar räknas inte dit, för de är ingen fast svårighet.
      const alike = types.filter(t => t !== 'clues');
      if (!best && alike.length > 1) for (const dd of [1, 2, 3]) consider(alike.map(t => cx.by[t][dd]), step * Math.abs(dd - d));
      if (best) { best.got.forEach((q, i) => use(q, cx, i, 1)); return best.got; }
    }
    if (!any) return null;
    const r = tryLap(types.flatMap(t => [1, 2, 3].map(dd => cx.by[t][dd])), cx, oks[oks.length - 1]);
    if (r) r.got.forEach((q, i) => use(q, cx, i, 1));
    return r && r.got;
  }

  // Lägg varvet i rundans turordning (startspelaren roterar varje runda, se turn)
  const seat = (got, r) => got.map((_, i) => got[(i + r) % got.length].id);

  // Lägg rundans varv från lätt till svårt, med ledtrådarna sist. Ett varv kan ha fått en annan svårighet än den planerade.
  // steps = vid vilken fråga svårigheten byts, och till vad: { 0: 1, 4: 2, 8: 3, 10: 'clues' }. Där säger spelet vad frågorna är värda.
  // Fick spelarna olika svåra frågor i samma varv (bara när frågorna nästan är slut) säger spelet inget, för det skulle bli fel för någon.
  function climb(laps, r) {
    const level = l => l.every(q => q.type === 'clues') ? 'clues' : l.every(q => q.type !== 'clues' && q.d === l[0].d) ? l[0].d : 0;
    const rank = l => level(l) === 'clues' ? 4 : l.reduce((a, q) => a + q.d, 0) / l.length;
    const up = laps.slice().sort((a, b) => rank(a) - rank(b)), steps = {};
    if (up.every(level)) up.forEach((l, i) => { if (!i || level(l) !== level(up[i - 1])) steps[i * l.length] = level(l); });
    return { qs: up.flatMap(l => seat(l, r)), steps };
  }

  // Svårigheter för varven i varje runda, från lätt till svårt, så att hela spelet landar nära målmixen.
  // Har rundan tre varv eller fler finns alla tre svårigheterna med, och har den två är de olika.
  // can = vilka svårigheter varje runda har frågor för. Saknas en svårighet i en runda väger de andra upp.
  // Ledtrådar står utanför mixen: där bestämmer spelaren själv om det blir 3, 2 eller 1 poäng.
  function mixPlan(can, per) {
    const R = can.length, N = R * per, out = can.map(() => []);
    const put = (d, k) => {
      while (k-- > 0) {
        const free = shuffle(can.map((_, i) => i)).filter(i => out[i].length < per && can[i].includes(d));
        if (!free.length) return;
        const has = i => out[i].filter(x => x === d).length;
        out[free.sort((a, b) => has(a) - has(b) || out[a].length - out[b].length || can[a].length - can[b].length)[0]].push(d);
      }
    };
    // Korta spel har bara ett par varv. Då avgör slumpen vilken svårighet resten blir, så att mixen stämmer i längden.
    const dice = Math.random(), upTo = x => Math.ceil(N * x - dice), least = per > 2 ? R : 0;
    const hard = Math.max(least, N - upTo(MIX[1] + MIX[2])), easy = Math.min(Math.max(least, upTo(MIX[1])), N - hard - least);
    put(3, hard); put(1, easy);
    return out.map(ds => ds.concat(Array(per - ds.length).fill(2)).sort());
  }

  // Culture Clash: vilka länder får var och en frågor om? De andras hemländer och de extra länderna (extra),
  // men aldrig det egna hemlandet eller länder man själv har blockerat (player.block).
  // Blir inget kvar gäller alla andra länder (open), fortfarande utan det egna och de blockerade.
  function landsFor(players, extra, lands) {
    return players.map((me, i) => {
      const free = lands.filter(c => c !== me.culture && !(me.block || []).includes(c));
      const want = free.filter(c => (extra || []).includes(c) || players.some((p, k) => k !== i && p.culture === c));
      return { lands: want.length ? want : free, free, open: !want.length };
    });
  }

  // Skapa ett nytt spel. seen = lista med sedda frågor, den som sågs för längst sedan först.
  function newGame({ mode, players, extra = [], types, map, seen }) {
    const n = players.length, all = Object.values(map);
    const clash = mode === 'clash';
    const mine = all.filter(q => clash ? q.cult : !q.cult);
    const has = t => mine.some(q => q.type === t);
    let on = TYPES.filter(t => types[t] !== false && has(t));
    if (!on.length) on = TYPES.filter(has);
    let cx = context(mine, seen, n);
    const rounds = [];
    // Blandade rundor: ledtrådarna kommer sist i rundan (CLUE), så att den som ligger efter kan ta igen det
    const CLUE = 'ledtråd', plain = on.filter(t => t !== 'clues'), mixed = plain.length ? plain : on;
    const both = plain.length && on.includes('clues'), tail = k => Array(k).fill(CLUE);
    const levels = ts => [1, 2, 3].filter(d => ts.some(t => cx.by[t][d].length >= n));

    // Culture Clash: tar frågorna om de valda länderna slut fylls det på från andra, men aldrig från det egna eller ett blockerat
    const gets = clash ? landsFor(players, extra, [...new Set(mine.map(q => q.cult))]) : [];
    const oks = clash ? [(q, i) => gets[i].lands.includes(q.cult), (q, i) => gets[i].free.includes(q.cult)] : [null];

    const fill = (r, ds, opt) => {
      cx.tags.round = {};
      const laps = []; let last = null;
      for (const d of ds) {
        // Räcker inte ledtrådarna till alla blir det en vanlig fråga i stället
        const got = (d === CLUE && lap(cx, { d: 3, last, oks, types: ['clues'], step: 0 }))
          || lap(cx, Object.assign({ d: d === CLUE ? opt.spare : d, last, oks }, opt, { any: opt.any && laps.length < 3 }));
        if (!got) continue;                            // slut på vanliga frågor: ledtrådarna sist i rundan kan finnas kvar
        last = got[0].type;
        laps.push(got);
      }
      return climb(laps, r);
    };

    if (clash) {
      // 3 blandade rundor med stigande svårighet: 1, 2 och 3 poäng, och ledtrådar sist i varje.
      // Med många spelare är rundorna korta. Då kommer ledtrådarna bara i den sista, som avslutning på kvällen.
      const per = Math.max(2, Math.round(9 / n));
      for (let r = 0; r < 3; r++) {
        const k = !both ? 0 : per > 2 ? Math.round(per / 4.5) : r === 2 ? 1 : 0;
        rounds.push({ type: 'mixed', ...fill(r, [...Array(per - k).fill(r + 1), ...tail(k)], { types: mixed, step: 1e6, spare: r + 1 }) });
      }
    } else if (mode === 'quick') {
      const per = Math.max(3, Math.round(12 / n));
      const k = both ? Math.round(per / 5) || 1 : 0;
      rounds.push({ type: 'mixed', ...fill(0, [...mixPlan([levels(mixed)], per - k)[0], ...tail(k)], { types: mixed, step: 5, spare: 2 }) });
    } else if (on.length) {
      let order = shuffle(on);
      while (order.length < 4) order.push(on[Math.floor(Math.random() * on.length)]);
      order = order.slice(0, 4);
      const per = Math.max(2, Math.round(8 / n)), rest = order.filter(t => t !== 'clues'), plan = mixPlan(rest.map(t => levels([t])), per);
      order.forEach((t, r) => rounds.push({ type: t, ...fill(r, t === 'clues' ? Array(per).fill(3) : plan.shift(), { types: [t], step: 5 }) }));
    }
    // För få frågor för vanliga rundor (t.ex. bara några egna frågor): gör en blandad runda av det som finns.
    // Bara här, och bara för de tre första varven, får spelarna olika svåra frågor om det inte går på annat sätt.
    if (rounds.reduce((a, r) => a + r.qs.length, 0) < 3 * n) {
      cx = context(mine, seen, n);
      rounds.length = 0;
      rounds.push({ type: 'mixed', ...fill(0, mixPlan([[1, 2, 3]], Math.min(16, Math.floor(mine.length / n)))[0], { types: on, step: 5, any: true }) });
    }
    const left = rounds.filter(r => r.qs.length);
    return {
      mode,
      players: players.map((p, i) => ({ name: p.name, culture: p.culture || null, block: p.block || [], color: p.color || COLORS[i % COLORS.length], score: 0, roundScores: [], st: { right: 0, wrong: 0, streak: 0, best: 0, hard: 0, byType: blank(), byCult: {} } })),
      extra,
      rounds: left,
      r: 0, i: 0,
      phase: 'roundIntro',
      view: null,
      last: null,
      used: left.flatMap(r => r.qs)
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
    if (q.type === 'clues') v.shown = 1;
    if (q.type === 'classic' || q.type === 'clues') v.opts = shuffle([{ x: q.a, ok: true }].concat(q.w.slice(0, 3).map(x => ({ x, ok: false }))));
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

  // Nästa ledtråd: mer att gå på, ett poäng mindre
  function clue(g) { if (g.view.shown < CLUES) g.view.shown++; return g.view.shown; }

  // Registrera svar. correct = true/false
  function answer(g, map, correct) {
    const q = currentQ(g, map) || {};                  // saknas frågan i ett gammalt sparat spel blir det inga poäng
    const p = g.players[turn(g)];
    const pts = correct ? worth(q, g.view) : 0;
    const hard = q.d === 3 && q.type !== 'clues';
    p.score += pts;
    const rs = p.roundScores; while (rs.length <= g.r) rs.push(0); rs[g.r] += pts;
    if (correct) { p.st.right++; p.st.streak++; p.st.best = Math.max(p.st.best, p.st.streak); p.st.byType[q.type] = (p.st.byType[q.type] || 0) + 1; if (hard) p.st.hard++; if (q.cult) { p.st.byCult = p.st.byCult || {}; p.st.byCult[q.cult] = (p.st.byCult[q.cult] || 0) + 1; } }
    else { p.st.wrong++; p.st.streak = 0; }
    // Till statistiken: rätt och antal per kategori (eller paket, om frågan saknar kategori) och på 3-poängsfrågor
    const cat = q.c || (q.pack !== 'custom' && q.pack);
    if (cat) { const m = p.st.cat = p.st.cat || {}, x = m[cat] = m[cat] || [0, 0]; x[0] += correct ? 1 : 0; x[1]++; }
    if (hard) { const x = p.st.d3 = p.st.d3 || [0, 0]; x[0] += correct ? 1 : 0; x[1]++; }
    g.last = { correct, pts, player: turn(g) };
    g.phase = 'result';
    return g.last;
  }

  // Byts svårigheten till just den här frågan? 1, 2, 3 eller 'clues', annars inget. Rundans första fråga räknas också.
  const step = g => (round(g).steps || {})[g.i];
  // Telefonen lämnas över före varje fråga. Den som spelar ensam får bara en paus när svårigheten byts.
  const before = g => g.players.length > 1 || (g.i > 0 && step(g)) ? 'pass' : 'question';

  // Gå vidare efter ett resultat
  function advance(g) {
    if (g.phase === 'roundIntro') { g.phase = before(g); return g.phase; }
    if (g.phase === 'pass') { g.phase = 'question'; return g.phase; }
    if (g.phase === 'result') {
      g.i++;
      g.view = null;
      g.phase = g.i >= round(g).qs.length ? 'roundEnd' : before(g);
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
    // Samma titel delas inte ut två gånger så länge det finns fler att ta av.
    // Slumpen sparas i spelet, så att var och en behåller sin titel när man byter språk (listorna står i samma ordning).
    const dice = g.dice = g.dice || g.players.map(() => Math.random());
    const used = new Set(), pickOne = a => { const free = a.filter(x => !used.has(x)), l = free.length ? free : a, t = l[Math.floor(dice[used.size % dice.length] * l.length)]; used.add(t); return t; };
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

  return { TYPES, CLUES, COLORS, MIX, guess, maxPts, worth, modern, modernGame, clue, tagsOf, text, qid, aliases, migrateIds, shuffle, pool, valid, countByType, landsFor, newGame, round, turn, step, currentQ, prepare, answer, advance, standings, awards };
})();
