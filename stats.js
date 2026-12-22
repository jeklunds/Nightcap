// STATISTIK – räknar fram topplista, dueller och rekord ur sparade spel. Inget utseende och ingen lagring här.
// Ett sparat spel: { t: tid, d: 'ÅÅÅÅ-MM-DD', mode, team: 0/1, p: [{ n: namn, s: poäng, r: rätt, w: fel, b: längsta svit,
//   c: { geo: [rätt, antal] }, h: [rätt, antal] på 3-poängsfrågor }] }
// Spel från före version 18 saknar d, team, c och h. De räknas ändå i allt som går att räkna.
//
// Regler
// - Topplistan ska vara rättvis för nya spelare: den går efter vinstprocent, sedan poäng per fråga, aldrig efter antal.
//   Man rankas först efter tre spelade kvällar. Totaler visas bara som upplysning.
// - Dueller och filtret "spelat ihop" räknar bara spel där alla de valda var med, och jämför bara dem med varandra.
// - Ensamspel räknas i träffsäkerhet, sviter och kategorier, aldrig som vinst, kväll eller poängrekord.
// - Delad förstaplats är en vinst för alla på förstaplatsen.
// - Poäng per fråga går att jämföra mellan alla lägen och bordsstorlekar. Bästa kväll gäller Kvällsomgång och Culture Clash,
//   eftersom ett snabbspel har för få frågor.
// - Lag har en egen lista, så att "Lag Blixt" inte hamnar bland spelarna.
window.Stats = (() => {
  const clean = n => String(n == null ? '' : n).trim().replace(/\s+/g, ' ');
  const key = n => clean(n).toLowerCase();
  const isNight = e => e.mode !== 'quick';
  const multi = e => e.p.length > 1;
  const rate = ([r, n]) => (r + 1) / (n + 2);   // jämnar ut små antal, så att 1 av 1 inte slår 9 av 10
  const CAT_MIN = 3;                             // minst så många frågor innan en kategori får räknas

  const RANK_NIGHTS = 3;                         // så många kvällar innan man rankas

  // En kväll tar slut klockan fem på morgonen, inte vid midnatt
  const dayOf = t => { const x = new Date(t - 5 * 36e5), z = v => String(v).padStart(2, '0'); return `${x.getFullYear()}-${z(x.getMonth() + 1)}-${z(x.getDate())}`; };

  // Gamla spel sparade inte om det var lag. Då avgör namnen.
  const guessTeam = (names, teamNames) => names.length === 2 && names.every(n => teamNames.has(key(n)) || /^(lag|team) /.test(key(n)));
  function normalize(h, teamNames) {
    const set = new Set((teamNames || []).map(key).filter(Boolean));
    let changed = false;
    const out = (Array.isArray(h) ? h : []).filter(e => e && Array.isArray(e.p) && e.p.length).map(e => {
      if (e.team === 0 || e.team === 1) return e;
      changed = true;
      return Object.assign({}, e, { team: guessTeam(e.p.map(p => p.n), set) ? 1 : 0 });
    });
    return { h: out, changed };
  }

  const blank = (k, n) => ({ key: k, name: n, games: 0, solo: 0, wins: 0, second: 0, nights: 0, pts: 0, qs: 0, ppq: null, winPct: null, ranked: false, rank: null, bestNight: null, r: 0, w: 0, acc: null, streak: 0, run: 0, bestRun: 0, margin: 0, d3: [0, 0], cats: {}, last: 0, _d: new Set() });

  function build(h) {
    const P = {}, T = {};
    const rec = { night: null, streak: null, margin: null, run: null };
    for (const e of h) {
      const max = Math.max(...e.p.map(p => p.s)), many = multi(e), m = e.team ? T : P;
      const below = e.p.filter(p => p.s < max).map(p => p.s), next = below.length ? Math.max(...below) : null;
      const soleWin = e.p.length - below.length === 1;
      for (const p of e.p) {
        const k = key(p.n), a = m[k] || (m[k] = blank(k, clean(p.n)));
        a.name = clean(p.n); a.last = e.t;
        a.r += p.r || 0; a.w += p.w || 0; a.streak = Math.max(a.streak, p.b || 0);
        if (p.h) { a.d3[0] += p.h[0]; a.d3[1] += p.h[1]; }
        for (const c in p.c || {}) { const x = a.cats[c] || (a.cats[c] = [0, 0]); x[0] += p.c[c][0]; x[1] += p.c[c][1]; }
        if (!e.team && (p.b || 0) > (rec.streak ? rec.streak.v : 0)) rec.streak = { v: p.b, n: a.name, k, t: e.t };
        if (!many) { a.solo++; continue; }
        a.games++; a.pts += p.s; a.qs += (p.r || 0) + (p.w || 0); a._d.add(e.d || dayOf(e.t));
        if (p.s === max) { a.wins++; a.run++; a.bestRun = Math.max(a.bestRun, a.run); } else { a.run = 0; if (p.s === next) a.second++; }
        if (!e.team && a.run > (rec.run ? rec.run.v : 1)) rec.run = { v: a.run, n: a.name, k, t: e.t };
        if (!isNight(e)) continue;
        if (!a.bestNight || p.s > a.bestNight.s) a.bestNight = { s: p.s, t: e.t };
        if (!e.team && p.s > (rec.night ? rec.night.v : 0)) rec.night = { v: p.s, n: a.name, k, t: e.t };
        if (p.s === max && soleWin) {
          const mg = max - next; a.margin = Math.max(a.margin, mg);
          if (!e.team && mg > (rec.margin ? rec.margin.v : 0)) rec.margin = { v: mg, n: a.name, k, t: e.t };
        }
      }
    }
    const done = m => Object.values(m).map(a => {
      a.nights = a._d.size; delete a._d;
      a.ppq = a.qs ? a.pts / a.qs : null;
      a.winPct = a.games ? a.wins / a.games : null;
      a.ranked = a.nights >= RANK_NIGHTS;
      a.acc = a.r + a.w ? a.r / (a.r + a.w) : null;
      a.catList = Object.keys(a.cats).map(c => ({ c, r: a.cats[c][0], n: a.cats[c][1] })).sort((x, y) => rate([y.r, y.n]) - rate([x.r, x.n]) || y.n - x.n);
      a.bestCat = a.catList.find(x => x.n >= CAT_MIN && x.r > 0) || null;
      return a;
    }).sort((a, b) => b.ranked - a.ranked || better(a, b) || b.nights - a.nights || b.last - a.last);
    const better = (a, b) => (b.winPct || 0) - (a.winPct || 0) || (b.ppq || 0) - (a.ppq || 0);
    const players = done(P), teams = done(T);
    // Delad plats när både vinstprocent och poäng per fråga är lika
    for (const l of [players, teams]) l.forEach(a => { if (a.ranked) a.rank = 1 + l.filter(o => o.ranked && better(a, o) > 0).length; });
    return { players, by: P, teams, rec };
  }

  // Bara spel där alla i gruppen var med, och bara de räknas. Så blir jämförelsen rättvis även om någon har spelat mer på annat håll.
  const together = (h, keys) => h.filter(e => !e.team && keys.length > 1 && keys.every(k => e.p.some(p => key(p.n) === k)))
    .map(e => Object.assign({}, e, { p: e.p.filter(p => keys.includes(key(p.n))) }));

  // Alla möten mellan två spelare. Bara deras egna poäng jämförs, oavsett vem som vann kvällen.
  function duel(h, a, b) {
    const ka = key(a), kb = key(b), games = [], cats = {};
    let na = clean(a), nb = clean(b), aw = 0, bw = 0, dr = 0;
    for (const e of h) {
      if (e.team || !multi(e)) continue;
      const x = e.p.find(p => key(p.n) === ka), y = e.p.find(p => key(p.n) === kb);
      if (!x || !y) continue;
      na = clean(x.n); nb = clean(y.n);
      const w = x.s > y.s ? 0 : y.s > x.s ? 1 : -1;
      w === 0 ? aw++ : w === 1 ? bw++ : dr++;
      games.push({ t: e.t, mode: e.mode, w, a: x.s, b: y.s });
      [x, y].forEach((p, i) => { for (const c in p.c || {}) { const z = cats[c] || (cats[c] = [[0, 0], [0, 0]]); z[i][0] += p.c[c][0]; z[i][1] += p.c[c][1]; } });
    }
    if (!games.length) return null;
    let run = null;
    for (let i = games.length - 1; i >= 0; i--) { const w = games[i].w; if (w < 0 || (run && run.w !== w)) break; run = { w, n: (run ? run.n : 0) + 1 }; }
    const list = Object.keys(cats).map(c => {
      const [x, y] = cats[c], px = x[1] ? x[0] / x[1] : 0, py = y[1] ? y[0] / y[1] : 0;
      return { c, a: x, b: y, pa: px, pb: py, best: px > py ? 0 : py > px ? 1 : -1 };
    }).filter(z => z.a[1] >= CAT_MIN && z.b[1] >= CAT_MIN).sort((x, y) => (y.a[1] + y.b[1]) - (x.a[1] + x.b[1]));
    return { a: { k: ka, n: na, w: aw }, b: { k: kb, n: nb, w: bw }, dr, games, run, lead: aw > bw ? 0 : bw > aw ? 1 : -1, cats: list };
  }

  // Alla par som har mötts, mest spelade först
  function duels(h) {
    const seen = {};
    for (const e of h) {
      if (e.team || !multi(e)) continue;
      const ks = e.p.map(p => key(p.n));
      for (let i = 0; i < ks.length; i++) for (let j = i + 1; j < ks.length; j++) seen[[ks[i], ks[j]].sort().join('\n')] = 1;
    }
    return Object.keys(seen).map(s => { const [a, b] = s.split('\n'); const d = duel(h, a, b); return d.lead === 1 ? duel(h, b, a) : d; })
      .sort((x, y) => y.games.length - x.games.length || y.games[y.games.length - 1].t - x.games[x.games.length - 1].t);
  }

  // Titlar över tid. Varje titel har högst en innehavare: den som ensam är bäst.
  function titles(players) {
    const held = {}; players.forEach(a => { held[a.key] = []; });
    if (players.length < 2) return held;
    const give = (id, fn, min) => {
      let top = -Infinity, who = [];
      for (const a of players) { const v = fn(a); if (v == null) continue; if (v > top) { top = v; who = [a]; } else if (v === top) who.push(a); }
      if (who.length === 1 && top >= min) held[who[0].key].push({ id, v: top });
    };
    give('champ', a => a.rank === 1 ? a.winPct : null, .01);
    give('streak', a => a.streak, 5);
    give('sharp', a => a.r + a.w >= 20 ? a.acc : null, .5);
    give('run', a => a.bestRun, 3);
    give('hard', a => a.d3[1] >= 8 ? a.d3[0] / a.d3[1] : null, .3);
    const cats = [...new Set(players.flatMap(a => Object.keys(a.cats)))];
    for (const c of cats) {
      const l = players.filter(a => a.cats[c] && a.cats[c][1] >= 5).map(a => ({ a, v: rate(a.cats[c]) })).sort((x, y) => y.v - x.v);
      if (l.length > 1 && l[0].v > l[1].v && l[0].v >= .5) held[l[0].a.key].push({ id: 'cat:' + c, v: l[0].a.cats[c][0], n: l[0].a.cats[c][1] });
    }
    give('margin', a => a.margin, 8);
    give('regular', a => a.nights, 3);
    give('second', a => a.games >= 3 ? a.second / a.games : null, .4);
    give('oops', a => a.r + a.w >= 20 ? a.w / (a.r + a.w) : null, .3);
    return held;
  }

  // Vad hände i kväll? Jämför läget före och efter det senaste spelet.
  const MILE = [1, 5, 10, 25, 50, 75, 100, 150, 200], NIGHTS = [10, 25, 50, 75, 100, 150, 200];
  function night(h) {
    const e = h[h.length - 1];
    if (!e || e.team) return { items: [], duels: [] };
    const old = h.slice(0, -1), A = build(old), B = build(h), items = [];
    const add = (k, who, v, prev) => items.push({ k, who, v, prev });
    const has = k => items.some(i => i.k === k);
    const played = old.some(x => !x.team && multi(x));
    const names = e.p.map(p => key(p.n));
    if (multi(e) && !played) add('first');
    const record = k => { const a = A.rec[k], b = B.rec[k]; if (a && b && b.v > a.v && (k !== 'run' || b.v >= 3)) add(k, b.n, b.v, { n: a.n, v: a.v }); };
    record('night');
    if (played && multi(e)) {
      // Ny ensam etta i topplistan
      const one = x => { const l = x.players.filter(a => a.rank === 1); return l.length === 1 ? l[0] : null; };
      const a = one(A), b = one(B);
      if (A.players.some(x => x.ranked) && b && (!a || a.key !== b.key)) add('lead', b.name, b.winPct);
    }
    ['streak', 'margin', 'run'].forEach(record);
    for (const k of names) {
      const a = A.by[k], b = B.by[k];
      if (!a) continue;
      if (b.wins > a.wins && MILE.includes(b.wins)) add('wins', b.name, b.wins);
      if (b.ranked && !a.ranked && !items.some(i => i.k === 'lead' && key(i.who) === k)) add('ranked', b.name, b.rank);
      if (b.nights > a.nights && NIGHTS.includes(b.nights)) add('nights', b.name, b.nights);
      if (a.bestNight && b.bestNight.s > a.bestNight.s && !items.some(i => i.k === 'night' && key(i.who) === k)) add('ownNight', b.name, b.bestNight.s, { v: a.bestNight.s });
      if (a.streak && b.streak > a.streak && b.streak >= 4 && !items.some(i => i.k === 'streak' && key(i.who) === k)) add('ownStreak', b.name, b.streak, { v: a.streak });
      if (b.run >= 3 && b.run > a.run && !has('run')) add('ownRun', b.name, b.run);
    }
    const ds = [];
    if (multi(e)) for (let i = 0; i < names.length; i++) for (let j = i + 1; j < names.length; j++) { const d = duel(h, names[i], names[j]); ds.push(d.lead === 1 ? [names[j], names[i], d.games.length] : [names[i], names[j], d.games.length]); }
    // Högst tre nyheter, det viktigaste först. Gäller alla samma person får någon annan tredje platsen, om det finns något att säga.
    const top = items.slice(0, 3), other = items.find(i => i.who !== (top[0] || {}).who);
    if (top.length === 3 && other && !top.includes(other)) top[2] = other;
    return { items: top, duels: ds.sort((a, b) => b[2] - a[2]).map(d => d.slice(0, 2)) };
  }

  // Byt namn, eller slå ihop två stavningar av samma person. Två som har spelat mot varandra är inte samma person.
  const canMerge = (h, from, to) => key(from) === key(to) || !h.some(e => !e.team && e.p.some(p => key(p.n) === key(from)) && e.p.some(p => key(p.n) === key(to)));
  const rename = (h, from, to) => h.map(e => e.team || !e.p.some(p => key(p.n) === key(from) || key(p.n) === key(to)) ? e
    : Object.assign({}, e, { p: e.p.map(p => key(p.n) === key(from) || key(p.n) === key(to) ? Object.assign({}, p, { n: clean(to) }) : p) }));

  // Ta bort en spelare ur alla sparade spel. Spel utan någon kvar försvinner; spel med fler kvar blir kvar för de andra.
  const forget = (h, name) => h.map(e => e.p.some(p => key(p.n) === key(name)) ? Object.assign({}, e, { p: e.p.filter(p => key(p.n) !== key(name)) }) : e).filter(e => e.p.length);
  const gamesOf = (h, name) => h.filter(e => e.p.some(p => key(p.n) === key(name))).length;

  // Liknar namnet någon som redan är sparad? (en bokstav fel, eller två i långa namn)
  function dist(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  }
  function near(name, saved) {
    const k = key(name);
    if (k.length < 4 || saved.some(s => key(s) === k)) return null;
    const max = k.length >= 7 ? 2 : 1;
    return saved.map(s => ({ s, d: key(s).length < 4 ? 9 : dist(k, key(s)) })).filter(x => x.d <= max).sort((x, y) => x.d - y.d).map(x => x.s)[0] || null;
  }

  return { clean, key, dayOf, guessTeam, normalize, build, together, duel, duels, titles, night, canMerge, rename, forget, gamesOf, near, isNight, CAT_MIN, RANK_NIGHTS };
})();
