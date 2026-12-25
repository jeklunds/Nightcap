# Nightcap: bildstil (handgjord relief)

Gäller alla bilder: ikoner, medaljonger, bakgrunder, vinnare, framtida paket. Mål: allt ska se ut som föremål gjorda för hand på en bar, inte som genererade illustrationer eller foton.

## Material
Mörkt oljat valnötsträ, gammal mässing, mörkt skinn, skiffer. Bilden är alltid ett föremål i ett av dessa material, aldrig en målad bild.

## Teknik
Relief, gravyr, prägling, snidning, intarsia (mässing inlagd i trä), guldfolie nedtryckt i skinn. Förenklade, tydliga former med få huggna linjer. Inget foto, ingen 3D-rendering, inga fina fotodetaljer.

## Ljus
Ett ljus, nertill och lite framifrån. Varma högdagrar på kanter som vetter nedåt, mjuka djupa skuggor uppåt. Samma ljus i alla bilder, så att de hör ihop.

## Färger
Djupbrunt (#1b110a till #3b2515), mässingsguld (#c9993f), nästan svart (#0b0705), en gnutta bärnsten (#e08a2a) bara i ljus. Landsbrickorna får en mjuk ton i koden, inte i bilden.

## Kanter och format
Frilagda föremål ligger på ren svart (#000000), fyller 85 procent av bredden och har mjuk skugga. Appikoner fyller hela rutan ända ut i kanterna, motivet i mitten (högst 60 procent av bredden). Bakgrunder har tom mitt.

## Olika föremål för olika jobb
Landsbrickor (Culture Clash) är alltid runda mässingsmedaljonger med ett motiv. Appikon och startsida får inte vara runda mässingsmedaljonger. De använder snidat trä med mässingsinlägg eller skinn med guldprägling, så att man ser skillnaden.

## Medaljonger i kod

De tolv första kategorimedaljongerna kommer från Gemini. Alla nya ritas med `tools/medaljonger`, som pressar en enkel svartvit teckning till mässing med samma ljus, färger och kontrast som de tolv:

1. Lägg till motivet i `tools/medaljonger/motiv.js`: SVG på 100 × 100, där vitt är högst och svart är botten. Tjocka former, få linjer. Det ska gå att se vad det är i 28 px.
2. `node tools/medaljonger/rita.js <namn> && python3 tools/medaljonger/pressa.py <namn>` skriver `img/<namn>.webp`.
3. Lägg till raden `["img/<namn>.webp"],` i `FILES` i `sw.js` och kör `node tools/register.js`, som fyller i resten. Annars saknas bilden utan nät.

Namnen: `cat-` är kategorier och paket, `typ-` rundor och poäng, `tit-` utmärkelser och titlar. Ett motiv per sak: samma bild får inte betyda två saker.

## Förbjudet (AI-look)
Foto eller fotorealism, släta kort, gradientsvep, neon och glöd, kräm och terrakotta, glansig plast, perfekt symmetriska vektorformer, text i bilden (namnet sätter jag i kod), människor, händer, rök, is.

## Prompt-prefix
Varje Gemini-prompt börjar med exakt denna text, sedan kommer motivet:

> Handmade bas-relief craft object, seen straight on from the front, made of real materials (oiled dark walnut, aged brass, dark leather) with visible hand tooling, tool marks, small imperfections and patina. Simplified bold shapes with a few carved, chased or stamped lines, not photographic and not a 3D render. One single warm candle light from below and slightly in front, warm highlights on the lower facing edges, soft deep shadows above. Palette only deep brown, warm brass gold, near black and a touch of amber. Matte or satin surfaces, nothing glossy or plastic, no neon, no glow effects, no gradient washes, no cream, no terracotta, no people, no hands, no text.
