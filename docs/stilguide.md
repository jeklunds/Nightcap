# Stilguide: Klubbrummet

Nightcap ska se ut som ett spel som står på ett bord i ett gammalt klubbrum: valnötsbord, en skiffertavla, mässing som är nött där man tar i den. Allt utgår från logotypen (`img/logo-nightcap.webp`): mässingsbokstäver med snidad mahognykant. Färgerna är samplade ur den.

Läs den här sidan innan du ändrar `style.css` eller markup i `app.js`.

## Material, ett per roll

| Material | Roll | Var |
|---|---|---|
| Valnöt (`#bg`, `--night`) | Bordet. Allt ligger på det. | Bakgrund |
| Skiffer i träram (`.slate`) | Frågan. Bara frågan står på tavlan. | Frågeskärmen |
| Mässing (`.btn`, `.coin`, `.k`) | Det man trycker på eller det som betyder något: huvudknappen, mynt med bokstav, rundmynt, pall-topp | Överallt, sparsamt |
| Mahogny (`--mah`, `--mah-dk`) | Kanter och ramar: kanten runt mässingsplattan, ramen runt tavlan och dialoger, pallens block | Ramar |

I Culture Clash får frågan stå på landets plakett i **handmålad emalj** (`.plak`) i stället för på skiffer. Reglerna finns i `docs/landsguide.md`. Länder utan plakett har kvar skiffertavlan, med flagga och namn överst (`.om`).

Inget annat material. Inga glaspaneler, inga gradientkort, inga skuggor bara för att.

## Palett

| Token | Hex | Används till |
|---|---|---|
| `--night` | `#130a05` | Bakgrund, theme-color |
| `--mah` / `--mah-dk` | `#613d29` / `#381e10` | Ramar, kanter |
| `--brass` / `--brass-hi` / `--brass-lo` | `#b8955f` / `#dabf92` / `#7b5b3c` | Mässing, rubriker som ska lysa, aktiva val |
| `--ink` | `#efe4d0` | Brödtext |
| `--dim` / `--faint` | `#b09a80` / `#6e5947` | Andra rangens text, avstängt |
| `--chalk` | `#f0ebe0` | Text på tavlan |
| `--verd` | `#7fae96` | Rätt (ärg) |
| `--oxb` | `#c96b58` | Fel (oxblod) |
| `--hair` | `rgba(184,149,95,.30)` | Hårlinjer mellan rader |

Rätt är alltid ärg och fel alltid oxblod. Ärg används inte till något annat. Spelarfärgerna (`SPK` i `app.js`) är dova och ligger i samma värld. Paketfärger tonar bara bakgrunden lite (`body.tinted`).

## Typsnitt

Två familjer, båda i `fonts/` så att spelet fungerar utan nät.

- **Young Serif** (400): skärmrubriker, frågan, namn, siffror, knapptext på mässing. Den liknar logons bokstäver.
- **Alegreya Sans** (400, 400 kursiv, 500, 700): allt annat. Kursiv för kommentarer (quips), undertitlar och kategori.

Skala: frågan `clamp(24px,7vw,29px)`, skärmrubrik 30 px, radtitel 22 px, brödtext 17–19 px, liten text 15 px. Siffror är alltid versalsiffror (`font-feature-settings:"lnum"` på body).

Inga versaletiketter, inga ögonbrynsrubriker ovanför innehåll, inga pilar i knapptext.

## Knappar, en stil per roll

| Roll | Klass | Utseende |
|---|---|---|
| Huvudhandling (en per skärm) | `.btn` | Mässingsplatta med mahognykant, Young Serif |
| Andrahandling | `.btn.ghost` | Hårlinjekant, mässingstext |
| Rätt / fel-bedömning | `.btn.ghost.good` / `.bad` | Ärg- resp. oxblodstext |
| Ikon (stäng, tillbaka, meny) | `.ring` | Rund hårlinjering |
| Svarsalternativ | `.opt` | Rad med hårlinje under och mässingsmynt med bokstav |
| Länkar på start | `.links button` | Bara text |

Två knappar bredvid varandra ligger i `.row` och får aldrig radbrytas. Behöver texten mer plats, stapla dem (`.stackbtns`).

## Layout

- En kolumn, max 520 px, 22 px kant (18 px under 370 px bredd).
- Huvudknappen sitter längst ned, där tummen är.
- Svaren ska synas utan att skrolla på 360 × 740. `@media (max-height:780px)` och `(max-height:700px)` gör tavlan och raderna tätare.
- Svarsskärmen visar alltid frågan överst (`.qmini`) så att man ser vad man svarade på.
- Språk och ljud ligger i menyn (⋮) under spelet, inte i HUD:en.

## Culture Clash

- **Plattan överst (`.cband`) handlar om den som svarar**: flagga, namn och hemland. Den ser likadan ut hela spelet.
- **Tavlan handlar om landet i frågan.** Blanda aldrig ihop dem.
- Figuren på plaketten rör sig bara som svar på ett svar: på svarsskärmen, en gång.

## Ledtrådar

- Alla tre raderna finns på tavlan från början. Väntande ledtrådar är streckade linjer, så att man ser att det finns fler.
- Poängen står till vänster i mässing (3, 2, 1). Den ledtråd som gäller lyser, de äldre bleknar men går att läsa.
- Svaren syns hela tiden. "En ledtråd till" är en skuren knapp mellan tavlan och svaren, aldrig mässing, för huvudvalet är att svara.
- Alla fyra svar ska få plats på 360 × 740 när sista ledtråden är framme. Håll ledtrådarna under 100 tecken.

## Bakåt

Telefonens Back-knapp gör samma sak som ringen uppe till vänster: en skärm eller en ruta i taget. Nya skärmar och rutor ska alltid gå att backa ur.

## Statistik

- Listor med hårlinjer, som resten av spelet. Inga kort, inga diagramrutor.
- Duellbrädet (`.pegs`) är sidans enda stora ornament: ett cribbagebräde i valnöt, en kolumn per möte, pinnen sitter på vinnarens rad. Övre raden har mässingspinnar och undre tennpinnar (samma silver som pallens andraplats). Det är duellens två färger överallt, och namn och siffra står alltid bredvid.
- Andelar visas som tunna mässingslinjer (4 px) med siffran utskriven.
- Små val och namnförslag är `.chip`: hårlinjekant, mässingskant när de är valda.
- På resultatskärmen knackas kvällens pinne ned i brädet, en gång.

## Rörelse

Rörelse svarar på något spelaren gör. Inget studsar eller pulserar av sig självt.

- Knapptryck: plattan trycks ned 2 px, fjädrar tillbaka (`--spring`).
- Val av svar: raden lyser upp kort (340 ms) innan svaret visas.
- Rätt: stämpeln "Rätt!" landar, ärglinjen växer, poängen räknas upp, mässingsflagor faller.
- Fel: stämpeln skakar en gång, rätt svar lyser ärg.
- Rundmyntet vänder sig in, pallens block växer upp ett i taget, vinnaren får flagor efter en kort paus.
- `prefers-reduced-motion` stänger av allt.

## Ljud och vibration

`sfx.js` bygger ljuden i kod (Web Audio), inga filer. Fysiska ljud, ingen musik:

- Tryck: kort träknack (huvudknapp lite djupare).
- Rätt: två mässingsklockor. Fel: dovt knack och en sjunkande ton.
- Ny runda: klocka. Lämna över: två knack. Poäng: klick per steg, myntklang för ställningen, klockarpeggio och myntregn vid vinst.
- Vibration (Android) följer samma ljudknapp.

## Bilder

Bilderna ska höra till samma värld som logon: mässingsrelief på trä. Se `docs/bildstil.md`. Kategorierna visas som runda mässingsmynt. Länderna visas med sin flagga i tunn mässingsram (sedan version 19), ritad som SVG i landets paketfil.
