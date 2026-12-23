// Medaljongernas motiv, ritade som höjdkartor i en ruta på 100 x 100 med medaljens mitt i (50,50).
// Vitt är högst, svart är fältet. Mörkare streck ovanpå en ljus yta blir graverade linjer.
// Håll motivet inom en cirkel med radien 37 och gör inga delar smalare än 2,5: de ska synas i 26 px.
const serif = (t, x, y, s, f = '#fff') => `<text x="${x}" y="${y}" font-family="Young Serif" font-size="${s}" text-anchor="middle" fill="${f}" style="font-variant-numeric:lining-nums">${t}</text>`;
const V = '#fff', M = '#bbb', G = '#777', L = '#444';   // hög, mellan, låg, graverad
const linje = (d, w = 3, f = V) => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const punkt = (x, y, r, f = V) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const vrid = (g, x, y, s) => `<g transform="rotate(${g} ${x} ${y})">${s}</g>`;

module.exports = {
  // ----- Rundor (visas stora) -----
  'typ-classic': [[33, 33, 'A'], [67, 33, 'B'], [33, 67, 'C'], [67, 67, 'D']].map(([x, y, t]) => punkt(x, y, 15) + `<circle cx="${x}" cy="${y}" r="12.4" fill="none" stroke="${G}" stroke-width="1.3"/>` + serif(t, x, y + 6.4, 18, '#111')).join(''),
  'typ-order': `<path d="M17 75V56h21V43h23V28h22v47z" fill="${V}"/>${linje('M38 46v28M61 31v43', 1.7, L)}${linje('M17 59.500h20M39 46.500h21M62 31.500h20', 1.1, G)}${serif(1, 27.5, 74, 17, '#111')}${serif(2, 49.5, 68, 20, '#111')}${serif(3, 72, 60, 23, '#111')}`,
  'typ-number': `<rect x="15" y="31" width="70" height="38" rx="6" fill="${V}"/><rect x="19.5" y="35.5" width="18.5" height="29" rx="2" fill="${L}"/><rect x="40.750" y="35.5" width="18.5" height="29" rx="2" fill="${L}"/><rect x="62" y="35.5" width="18.5" height="29" rx="2" fill="${L}"/>${serif(4, 28.7, 58.5, 24)}${serif(2, 50, 58.5, 24)}${serif(7, 71.2, 58.5, 24)}`,
  'typ-clues': `${linje('M59 59 78 78', 10)}${linje('M59 59 64 64', 6, G)}${punkt(43, 43, 25)}${punkt(43, 43, 19.5, '#222')}${punkt(43, 48.5, 6.6, M)}<ellipse cx="36" cy="49.5" rx="4" ry="4.4" fill="${M}"/><ellipse cx="50" cy="49.5" rx="4" ry="4.4" fill="${M}"/>${punkt(32.5, 40.5, 3.3, M)}${punkt(39, 34.5, 3.6, M)}${punkt(47, 34.5, 3.6, M)}${punkt(53.5, 40.5, 3.3, M)}`,
  'typ-mixed': vrid(-14, 38, 42, `<rect x="21" y="25" width="34" height="34" rx="6" fill="${V}"/>${[[29.5, 33.5], [46.5, 33.5], [38, 42], [29.5, 50.5], [46.5, 50.5]].map(p => punkt(...p, 3.3, '#222')).join('')}`) + vrid(18, 65, 63, `<rect x="49.5" y="47.5" width="31" height="31" rx="5.5" fill="#000"/><rect x="51" y="49" width="28" height="28" rx="5" fill="${V}"/>${[[57.5, 55.5], [65, 63], [72.5, 70.5]].map(p => punkt(...p, 2.9, '#222')).join('')}`),

  // Culture Clash: rundans poäng, med samma prickar som svårigheten har i spelet
  ...Object.fromEntries([1, 2, 3].map(n => ['typ-p' + n, serif(n, 50, 61, 52) + [36, 50, 64].map((x, k) => punkt(x, 75, 5.2) + (k < n ? '' : punkt(x, 75, 3, '#111'))).join('')])),

  // ----- Utmärkelser och titlar -----
  // Svit: tre länkar i en kedja
  'tit-svit': vrid(-38, 50, 50, `<rect x="13" y="38" width="32" height="24" rx="12" fill="none" stroke="${V}" stroke-width="6.5"/><rect x="55" y="38" width="32" height="24" rx="12" fill="none" stroke="${V}" stroke-width="6.5"/>${linje('M36 50h28', 12, '#000')}${linje('M37 50h26', 7.5)}`),
  // En hård nöt att knäcka: hasselnöt med blad
  'tit-svar': `<path d="M27 47c0 18 11 30 23 33 12-3 23-15 23-33z" fill="${V}"/><path d="M22 47c1-15 13-24 28-24s27 9 28 24c-5 5-51 5-56 0z" fill="${M}"/>${linje('M22 47c10 5 46 5 56 0', 3)}${linje('M50 24v-7', 5)}${linje('M33 31c2 6 2 11 1 17M42 27c1 7 1 15 1 22M58 27c-1 7-1 15-1 22M67 31c-2 6-2 11-1 17', 1.7, L)}${linje('M27 38c14-5 32-5 46 0', 1.7, L)}${linje('M42 58c1 7 3 12 6 16', 2, G)}`,
  // Bananskal: för den som halkade mest
  'tit-hala': `<path d="M45 18c3-3 8-3 10 0l2 15c12 2 25 13 28 33 1 5-5 7-8 3-6-9-12-15-19-18 3 8 3 17 1 26-1 5-8 5-9 0-2-10-5-19-9-26-7 4-12 10-16 19-2 5-9 4-9-2 0-18 12-32 28-36z" fill="${V}"/>${linje('M57 34c-2 5-1 11 1 17M44 33c1 6 0 12-3 18', 2, L)}${linje('M62 40c8 5 13 12 16 22M50 44c3 9 5 18 5 28M38 41c-8 5-12 11-14 20', 1.8, G)}${linje('M46 21h8', 3, L)}`,
  // Säker hand: måltavla med pil
  'tit-traff': `${punkt(46, 54, 30)}${punkt(46, 54, 24.5, '#333')}${punkt(46, 54, 18.5)}${punkt(46, 54, 13, '#333')}${punkt(46, 54, 7)}${linje('M46 54 78 22', 8, '#000')}${linje('M46 54 76 24', 4)}${linje('M70 30v-10l8-7v9h9l-7 8z', 2.5, V)}<path d="M70 30v-10l8-7v9h9l-7 8z" fill="${V}"/>`,
  // Segertåget: ånglok
  'tit-tag': `<path d="M22 62V34h22v14h22V38h-4v-6h16v6h-4v10c5 1 8 5 8 10v4z" fill="${V}"/><path d="M19 30h28v5H19z" fill="${M}"/><rect x="27" y="39" width="12" height="11" rx="1.5" fill="#222"/>${linje('M52 48v14M62 48v14', 1.8, L)}<path d="M74 62h8l6 11H72z" fill="${M}"/>${punkt(32, 68, 9.5)}${punkt(32, 68, 5, '#333')}${punkt(53, 70, 7.5)}${punkt(53, 70, 3.6, '#333')}${punkt(68, 70, 7.5)}${punkt(68, 70, 3.6, '#333')}${punkt(66, 25, 4.5, M)}${punkt(58, 19, 5.5, M)}${punkt(48, 18, 4, M)}`,
  // Ångvälten
  'tit-valt': `<path d="M20 58V48h18V32h-6v-6h30v6h-4v14h22v12z" fill="${V}"/><rect x="42" y="34" width="12" height="12" fill="#222"/>${linje('M72 46V31', 5)}${linje('M69 31h6', 3)}${punkt(32, 66, 14)}${punkt(32, 66, 9, '#444')}${punkt(32, 66, 4)}${punkt(72, 66, 14)}${punkt(72, 66, 10.5, G)}${punkt(72, 66, 3)}${linje('M18 81.500h64', 2.6, M)}`,
  // Stammisen: ölsejdel med skum
  'tit-stam': `<path d="M27 40h38v36c0 3-2 5-5 5H32c-3 0-5-2-5-5z" fill="${V}"/>${linje('M66 46h7c5 0 8 3 8 8v8c0 5-3 8-8 8h-7', 5.5)}${linje('M36.5 47v26M46 47v26M55.5 47v26', 2.8, L)}<path d="M23 41c-3-5 0-11 6-11 1-6 8-9 13-6 4-5 13-4 15 2 7-1 13 3 12 9 0 4-3 7-7 7-2 0-4-1-5-2-1 5-7 6-9 1-3 4-9 4-11 0-4 4-11 4-14 0z" fill="${M}"/>`,
  // Evig tvåa: medalj i band
  'tit-tvaa': `<path d="M30 16h13l10 25-11 6zM70 16H57L47 41l11 6z" fill="${M}"/>${linje('M36 17l10 26M64 17 54 43', 1.7, L)}${punkt(50, 61, 22, '#000')}${punkt(50, 61, 20.5)}${punkt(50, 61, 16.5, G)}${serif(2, 50, 70.5, 28)}`,
  // Kväll nummer ...: nattmössan ur logotypen
  'tit-kvall': `<path d="M22 63C24 40 38 22 57 21c14-1 24 9 25 27-6-8-12-11-18-9 6 7 9 15 9 24z" fill="${V}"/>${linje('M33 60c2-14 9-24 20-30M50 60c1-9 4-16 9-21', 2, L)}${punkt(81, 53, 7.5, '#000')}${punkt(81, 53, 6)}<path d="M18 62c17-5 42-5 59 0 3 1 3 13 0 14-17 4-42 4-59 0-3-1-3-13 0-14z" fill="#000"/><path d="M20 64c16-4 40-4 55 0 2 1 2 9 0 10-16 4-39 4-55 0-2-1-2-9 0-10z" fill="${V}"/>`,
  // Lagerkrans: vinster och plats i topplistan
  'tit-lager': (() => {
    const gren = `${linje('M50 80C27 78 17 57 25 33', 2.6, M)}${[[46, 79, 100], [37, 75, 122], [28.5, 66, 145], [23.5, 55, 165], [22.5, 44, 185]].map(([x, y, v]) => [-30, 30].map(u => `<ellipse cx="0" cy="-9" rx="4.3" ry="9.5" fill="${V}" transform="translate(${x} ${y}) rotate(${v + 180 + u})"/>`).join('')).join('')}<ellipse cx="0" cy="-7" rx="3.7" ry="8" fill="${V}" transform="translate(25 35) rotate(12)"/>`;
    return gren + `<g transform="translate(100 0) scale(-1 1)">${gren}</g>`;
  })(),

  // ----- Kategorier -----
  'cat-oceanic': `<path d="M15 66V44c0-4 2-7 6-7h44c5 0 8 2 10 6l5 10c3 1 6 3 6 7v6z" fill="${V}"/><path d="M24 37l5-8h34l3 8z" fill="${M}"/><path d="M59 42h6c2 0 4 1 5 3l4 8H59z" fill="#222"/><rect x="21" y="42" width="14" height="11" rx="1.5" fill="#222"/><rect x="39" y="42" width="14" height="11" rx="1.5" fill="#222"/>${linje('M16 58h69', 2.2, L)}${punkt(31, 67, 10, '#000')}${punkt(70, 67, 10, '#000')}${punkt(31, 67, 8.2)}${punkt(70, 67, 8.2)}${punkt(31, 67, 3.6, '#333')}${punkt(70, 67, 3.6, '#333')}`,
  'cat-art': `<path d="M51 22c-19 0-33 12-33 28 0 15 12 27 27 27 6 0 8-4 6-8-2-5 1-9 7-9h11c8 0 13-5 13-13 0-14-14-25-31-25z" fill="${V}"/>${punkt(35, 38, 5, '#222')}${punkt(50, 32, 5, '#222')}${punkt(66, 38, 5, '#222')}${punkt(30, 53, 5, '#222')}${linje('M80 24 47 63', 9, '#000')}${linje('M80 24 60 48', 4.5)}${linje('M58 50 54 55', 6.5, M)}<path d="M56 51c4 4 1 11-9 15 0-9 4-15 9-15z" fill="${V}"/>`,
  'cat-body': `<path d="M50 80C28 62 17 50 17 37c0-10 8-17 17-17 7 0 13 4 16 10 3-6 9-10 16-10 9 0 17 7 17 17 0 13-11 25-33 43z" fill="${V}"/>${linje('M12 50h25l5-12 8 25 7-17 4 4h27', 7.5, '#111')}${linje('M12 50h25l5-12 8 25 7-17 4 4h27', 3.2)}`,
  'cat-faith': `<path d="M27 21c-9 12-11 26-7 38 4 13 16 22 30 22s26-9 30-22c4-12 2-26-7-38l-13 5c6 10 8 19 6 27-2 9-8 14-16 14s-14-5-16-14c-2-8 0-17 6-27z" fill="${V}"/>${[[29, 34], [26.5, 47], [31, 60], [41, 70], [59, 70], [69, 60], [73.5, 47], [71, 34]].map(p => punkt(...p, 2.6, '#111')).join('')}${linje('M23 22l13 5M77 22l-13 5', 4)}`,
  'cat-trad': `<rect x="41" y="40" width="18" height="30" rx="2" fill="${V}"/><path d="M50 14c7 8 8 12 8 16 0 5-3 8-8 8s-8-3-8-8c0-4 1-8 8-16z" fill="${V}"/><path d="M50 23c3 4 4 6 4 8 0 3-2 4-4 4s-4-1-4-4c0-2 1-4 4-8z" fill="${L}"/>${linje('M47 44v6c0 3-3 3-3 6', 2.2, L)}<ellipse cx="50" cy="73" rx="29" ry="8" fill="${V}"/><ellipse cx="50" cy="71.5" rx="22" ry="4.5" fill="${G}"/><rect x="41" y="56" width="18" height="16" rx="2" fill="${V}"/>${punkt(80, 65, 8)}${punkt(80, 65, 3.8, '#111')}`,
  'cat-people': (() => { const p = (r, v) => [50 + r * Math.sin(v * Math.PI / 180), 52 - r * Math.cos(v * Math.PI / 180)]; let s = ''; for (let k = 0; k < 5; k++) { const a = p(35, k * 72), b = p(14.5, k * 72 + 36), c = p(14.5, k * 72 - 36); s += `<path d="M50 52L${a}L${b}z" fill="#ddd"/><path d="M50 52L${a}L${c}z" fill="${G}"/>`; } return s; })(),
  'cat-life': `<path d="M23 42h44v14c0 13-9 22-22 22S23 69 23 56z" fill="${V}"/><ellipse cx="45" cy="42" rx="22" ry="5.5" fill="${V}"/><ellipse cx="45" cy="42.5" rx="17.5" ry="3.2" fill="#333"/>${linje('M67 47h5c5 0 8 3 8 8s-4 9-10 9h-5', 5)}${linje('M36 32c-4-4 4-7 0-12M46 31c-4-4 4-7 0-12M56 32c-4-4 4-7 0-12', 3)}${linje('M19 82h54', 5, M)}`
};
if (require.main === module) console.log(Object.keys(module.exports).join(' '));
