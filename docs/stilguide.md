# Stilguide: Klubbrummet

Nightcap ska se ut som ett spel som står på ett bord i ett gammalt klubbrum: valnötsbord, en skiffertavla, mässing som är nött där man tar i den. Allt utgår från logotypen (`img/logo-nightcap.webp`): mässingsbokstäver med snidad mahognykant. Färgerna är samplade ur den.

Läs den här sidan innan du ändrar `style.css` eller markup i `app.js`.

## Material, ett per roll

| Material | Roll | Var |
|---|---|---|
| Valnöt (`#bg`, `--night`) | Bordet. Allt ligger på det. | Bakgrund |
| Skiffer i träram (`.slate`) | Frågan. Bara frågan står på tavlan. | Frågeskärmen |
| Mässing (`.btn`, `.k`, medaljonger) | Det man trycker på eller det som betyder något: huvudknappen, mynt med bokstav, medaljonger för kategori, runda och utmärkelse, pall-topp | Överallt, sparsamt |
| Mahogny (`--mah`, `--mah-dk`) | Kanter och ramar: kanten runt mässingsplattan, ramen runt tavlan och dialoger, pallens block | Ramar |

I Culture Clash får frågan stå på landets plakett i **handmålad emalj** (`.plak`) i stället för på skiffer. Reglerna finns i `docs/landsguide.md`. Länder utan plakett har kvar skiffertavlan (`.slate.land`) med samma komposition: namnskylten sitter i ramen och flaggan står där figuren annars står.

Krita (`.krita`) är inget eget material på bordet utan en anteckning direkt på träet: en symbol i hörnet, se nedan.

Inget annat material. Inga glaspaneler, inga gradientkort, inga skuggor bara för att.

## Palett

| Token | Hex | Används till |
|---|---|---|
| `--night` | `#130a05` | Bakgrund, theme-color |
| `--mah` / `--mah-dk` | `#613d29` / `#381e10` | Ramar, kanter |
| `--brass` / `--brass-hi` / `--brass-lo` | `#b8955f` / `#dabf92` / `#7b5b3c` | Mässing, rubriker som ska lysa, aktiva val |
| `--ink` | `#efe4d0` | Brödtext |
| `--dim` / `--faint` | `#b09a80` / `#937a62` | Andra rangens text, bortvalda svar. Bägge klarar kontrastkravet 4,5:1 mot valnöten |
| `--chalk` | `#f0ebe0` | Text på tavlan |
| `--verd` | `#7fae96` | Rätt (ärg) |
| `--oxb` | `#c96b58` | Fel (oxblod) |
| `--hair` | `rgba(184,149,95,.30)` | Hårlinjer mellan rader |

Rätt är alltid ärg och fel alltid oxblod. Ärg används inte till något annat. Spelarfärgerna (`SPK` i `app.js`) är dova och ligger i samma värld. Paketfärger tonar bara bakgrunden lite (`body.tinted`).

## Typsnitt

Två familjer, båda i `fonts/` så att spelet fungerar utan nät.

- **Young Serif** (400): skärmrubriker, frågan, namn, siffror, knapptext på mässing. Den liknar logons bokstäver.
- **Alegreya Sans** (400, 400 kursiv, 500, 700): allt annat. Kursiv för kommentarer (quips), undertitlar och kategori.

Skala: frågan 20–40 px (se Tavlan nedan), skärmrubrik 30 px, radtitel 22 px, brödtext 17–19 px, liten text 15 px. Siffror är alltid versalsiffror, överallt. Regeln ligger på `*` i `style.css`, eftersom varje `font:` annars slår av den och 1803 ser ut som gammal text.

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
- Varje fråga och varje svar ska synas utan att skrolla på 360 × 740, på svenska och engelska. Inget ord får delas mitt i. `node tools/skarmar/mat.js` lägger upp alla frågor och mäter. Kör den efter varje påfyllning.
- Är en sida ändå längre än skärmen (inställningar, länder, egna frågor) ligger huvudknappen kvar i underkant medan man skrollar: lägg den i `dock()`.
- Ny skärm eller ändrad stil: ta bilder av alla skärmar med `tools/skarmar/bilder.js` och titta på dem bredvid de gamla.
- Svarsskärmen visar alltid frågan överst (`.qmini`) så att man ser vad man svarade på.
- Språk och ljud ligger i menyn (⋮) under spelet, inte i HUD:en.
- Kategorier visas som ett rutnät av medaljonger, länder som två spalter med flaggor. Inga långa listor av små brickor.

## Raden längst ned på startsidan

Där står versionen och antalet frågor. Medan en ny version hämtas står det i stället hur långt den har kommit, och hårlinjen under raden (`.hamt`) fylls med mässing. Väntar den på nät blir mässingen mörkare.

- Texten får bara vara en rad på 360 px, på svenska och engelska. Startsidan är förankrad i underkanten, så en rad till skulle flytta alla knappar medan någon är på väg att trycka.
- Inget av det här syns i ett spel.

## Kritsymbolen i hörnet

Varje del av appen har en egen symbol i krita, uppe till höger i toppraden: måne (Kvällsomgång), klocka (Snabbspel), glob (Culture Clash), staplar (Statistik), bok (Katalog), penna (Egna frågor) och kugge (Inställningar). Joel valde krita för att det redan finns många mässingsmedaljonger.

- Startsidan har ingen symbol, där räcker logon. I spelet finns ingen heller, där är frågan ensam.
- 46 px, aldrig större: då skulle toppraden växa och allt under flytta sig. Rita med få streck, för små detaljer blir kladd.
- Rubriken bredvid ska rymmas på en rad på 360 px, på svenska och engelska. Det är ungefär 210 px.
- Symbolerna ritas med `python3 tools/krita/rita.py`, som gör både bilderna och banorna i `krita.js`.

## Tavlan

Frågan är skärmens största text och tavlan fyller all plats som blir över.

- `fitBoard` i `app.js` börjar med den största texten och går ned ett steg i taget (`stor`, `mellan`, vanlig, `lagom`, `liten`, `trang`, `minst`) tills allt syns och inget ord klipps. Plaketterna har samma steg, men figuren krymper och försvinner på vägen.
- Den stora texten får bli högst tre rader (`stor`) eller fyra (`mellan`). Längre frågor läses lättare i mindre stil.
- Korta ord med bindestreck (Wi-Fi) bryts aldrig på mitten.
- Kategorin står på tavlan med sin medaljong. Resepaket visar paketets medaljong i stället.
- I "Gissa siffran" står ett frågetecken där svaret sedan dyker upp, så att inget hoppar. Efteråt visas vilka svar som räknas ("Rätt om du sa mellan 200 och 400").

## Culture Clash

- **Plattan överst (`.cband`) handlar om den som svarar**: flagga, namn och hemland. Den ser likadan ut hela spelet.
- **Tavlan handlar om landet i frågan.** Blanda aldrig ihop dem.
- Figuren på plaketten rör sig bara som svar på ett svar: på svarsskärmen, en gång. Vid fel stannar den i den ledsna posen.

- **Raden under namnet (`.noq`)** säger vilka länder personen inte får, och öppnar arket där man blockerar fler. Ett blockerat land är grått med ordet "blockerat" i oxblod, ett valt extra land har mässingskant.
- Under listan i arket står i klartext vilka länder personen får frågor om. Texten räknas ut av samma regel som spelet använder.

## Frågekatalogen

- En lista att läsa: hårlinjer mellan frågorna, inga kort. Frågan i Young Serif, rätt svar i ärg, fel svar och marginal i andra rangens text.
- Filtren är vanliga rader överst och öppnar ark med antal vid varje val. Ett val med noll frågor är nedtonat men går att välja.
- 40 frågor visas åt gången. Har man skrollat en bit ligger "Till filtren" längst ned.

## Ledtrådar

- Alla tre raderna finns på tavlan från början. Väntande ledtrådar är streckade linjer, så att man ser att det finns fler.
- Poängen står till vänster i mässing (3, 2, 1). Den ledtråd som gäller lyser, de äldre bleknar men går att läsa.
- Nästa ledtråd är en knapp på sin egen rad på tavlan ("En ledtråd till"). Raden är lika hög före och efter, så att inget flyttar på sig när ledtråden kommer fram.
- Svaren syns hela tiden, två och två, så att tavlan får plats. Håll dem korta: helst under 20 tecken. De två längsta orden i svaren får ha högst 33 bokstäver tillsammans, annars får de inte plats bredvid varandra (testet säger till). Håll ledtrådarna under 100 tecken.

## Från lätt till svårt

Varje runda går från lätta till svåra frågor, och spelet säger till när det trappas upp. Rundans första rad står på rundans första sida. Byts svårigheten mitt i rundan står det på sidan före frågan:

- Flera spelare: ett mynt med poängen på, en rubrik och en rad om vad frågorna är värda, ovanför namnet på den som ska ha telefonen.
- Ensam spelare: samma sak i stort, som en egen paus. Den finns bara där svårigheten byts.
- Culture Clash: hela rundan är lika svår, så det står på rundans första sida. När ledtrådarna kommer sist i rundan står det som en rad under landet.

Regler: aldrig på själva frågan. Poängen sägs alltid med samma ord (`worth` i `i18n.js`) och i ljus text. Rubriken får variera från runda till runda och får gärna vara lite skojig. Raden visas bara när den stämmer för alla spelare.

Namnet på den som är på tur blir så stort det ryms, men ett ord delas aldrig mitt itu (`fitName` i `app.js`).

## Bakåt

Telefonens Back-knapp gör samma sak som ringen uppe till vänster: en skärm eller en ruta i taget. Nya skärmar och rutor ska alltid gå att backa ur.

## Dubbeltryck

Ett andra tryck på samma ställe inom en halv sekund räknas inte. Annars hamnar det på nästa skärm, där samma ställe kan vara ett svar. Det gäller alla knappar utom "Ångra", som ska gå att trycka på flera gånger i snabb följd. En ny knapp som är tänkt för snabba tryck får läggas till i `twice` i `app.js`.

## Statistik

- Listor med hårlinjer, som resten av spelet. Inga kort, inga diagramrutor.
- Duellbrädet (`.pegs`) är sidans enda stora ornament: ett cribbagebräde i valnöt, en kolumn per möte, pinnen sitter på vinnarens rad. Övre raden har mässingspinnar och undre tennpinnar (samma silver som pallens andraplats). Det är duellens två färger överallt, och namn och siffra står alltid bredvid.
- Andelar visas som tunna mässingslinjer (4 px) med siffran utskriven.
- Små val och namnförslag är `.chip`: hårlinjekant, mässingskant när de är valda.
- På resultatskärmen knackas kvällens pinne ned i brädet, en gång.

## Rörelse

Rörelse svarar på något spelaren gör. Inget studsar eller pulserar av sig självt.

**Frågan och svarsknapparna står alltid helt stilla.** De tonas in på sin plats och flyttar sig aldrig. `prov.js stilla` mäter det bild för bild. Allt annat följer tre regler:

- Det händer runt om frågan, i samband med ett svar, ett byte eller en poäng, och tar ungefär en sekund. Bara startsidans ljus och kvällens slut får ta drygt två.
- Det ligger bakom text, aldrig framför. Flagorna faller bakom hela sidan.
- Det spelas en gång per skärm (`.enter` i `style.css`), inte igen när en ruta stängs. `prefers-reduced-motion` stänger av allt och visar slutläget direkt.

| Ögonblick | Vad som händer |
|---|---|
| Startsidan öppnas | Ett varmt lampsken glider över logons bokstäver från vänster till höger och slocknar. |
| En sida öppnas | Kritsymbolen i hörnet ritas upp streck för streck. |
| Knapptryck | Plattan trycks ned 2 px och fjädrar tillbaka (`--spring`) |
| Val av svar | Raden lyser upp kort (340 ms) innan svaret visas |
| Rätt | Medaljongen vänder sig in och ringas in med ett drag, strecken slår ut, tre stjärnor tänds. Penselstrecket under domen går uppåt och ett mynt landar per poäng, medan siffran tickar. |
| Fel | Domen skakar till en gång. Medaljongen lossnar och blir hängande snett på sin spik. Penselstrecket sjunker ihop. |
| Rätt och fel i Culture Clash | Samma sak med landets plakett: den tar ett skutt eller blir hängande, och figuren gör sin rörelse. Vid fel stannar figuren i sin ledsna pose. |
| Svårigheten byts | Myntet med poängen vänder sig in, som medaljongen när en runda börjar. Spelar man ensam hörs rundans klocka. |
| Lämna över | Telefonen med nattmössan går från den som svarade till den som är på tur. Mössan släpar efter och sätter sig på sned. |
| Ställningen | Raderna ligger som före rundan. Mynten staplas, ett per poäng, siffrorna tickar, och sedan byter raderna plats. Rubriken med ledaren kommer sist. |
| Kvällens slut | Pallens block växer upp, sejdeln ställs på översta steget, skummet stiger och det blir skål. Vid delad seger klirrar sejdlarna mot varandra. |

Sakerna (stjärnor, ring, streck, mynt, spik, telefon, mössa, sejdel, skum) ritas med `tools/tecken`, med samma penseldrag som ländernas figurer. Titta på rörelserna bild för bild med `node tools/skarmar/bilder.js . /tmp/film '^(23b|50|51|63|70)' --film=100,300,500,700,900,1200`.

## Ljud och vibration

`sfx.js` bygger ljuden i kod (Web Audio), inga filer. Fysiska ljud, ingen musik:

- Tryck: kort träknack (huvudknapp lite djupare). Hörs när trycket är gjort (`click`), aldrig när fingret bara landar, annars knackar det när man scrollar.
- Rätt: två mässingsklockor. Fel: dovt knack och en sjunkande ton.
- Ny runda: klocka. Lämna över: två knack. Poäng: en myntklang per mynt på svaret, klick per steg och myntklang i ställningen. Vinst: sejdeln ställs ned, klockarpeggio och myntregn.
- Vibration (Android) följer samma ljudknapp.

## Bilder

Bilderna ska höra till samma värld som logon: mässingsrelief på trä. Se `docs/bildstil.md`. Kategorier, rundtyper och utmärkelser visas som runda mässingsmedaljonger. Nya ritas i kod med `tools/medaljonger` så att de liknar de gamla. Länderna visas med sin flagga i tunn mässingsram (sedan version 19), ritad som SVG i landets paketfil.
