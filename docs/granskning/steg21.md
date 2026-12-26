# Steg 21: Säkrare uppdatering och teknikkoll

## Problemet

En ny version hämtades i ett svep, drygt 4 MB. Stängdes appen innan allt var klart började den om från noll, och inget på skärmen berättade det. På Joels telefon låg version 26 kvar när version 29 var ute.

## Så fungerar det nu

- `sw.js` har en lista över alla filer med ett fingeravtryck var. Bara filer som har ändrats hämtas. Resten kopieras från den version som redan ligger på telefonen.
- Varje fil sparas så fort den har kommit fram. Avbryts hämtningen fortsätter den där den var.
- En fil med fel innehåll sparas aldrig. Strax efter ett släpp kan servern nämligen lämna ut en gammal fil, och då hade gammalt och nytt blandats.
- Startsidan visar hur långt hämtningen har kommit, och säger till när den väntar på nät.
- Appen provar igen av sig själv: direkt när nätet är tillbaka, annars efter 10 sekunder, sedan lite mer sällan.
- Appen startar direkt från telefonen. Förut väntade den upp till 1,5 sekunder på nätet varje gång.

## Uppmätt

Bytet från den riktiga version 37 till den nya, med 264 nya frågor i elva länder, på ett nät som ger 1 Mbit/s:

| | Gammalt sätt | Nytt sätt |
|---|---|---|
| Tid | 29 sekunder | 5,5 sekunder |
| Hämtat | 2,2 MB | 0,4 MB |
| Appen dödas var fjärde sekund | inte klar efter tolv starter | klar vid andra starten |
| Filer som hämtas mer än en gång | 255 | 0 |

Starten, på en processor som är sex gånger långsammare än datorns:

| | Version 37 | Version 38 | Tre gånger så många frågor |
|---|---|---|---|
| Startsidan, bra nät | 0,5 s | 0,5 s | 0,5 s |
| Startsidan, segt nät | 1,7 s | 0,4 s | 0,4 s |
| Alla grundfrågor inlästa | 0,9 s | 0,8 s | 0,9 s |
| Från Starta till första sidan | 0,3 s | 0,3 s | 0,6 s |
| Minne | 6 MB | 7 MB | 15 MB |

Slutsats: frågefilerna behöver inte delas upp. Även med drygt 10 000 frågor startar appen lika fort.

## Provat

- Tio nya prov i `tools/skarmar/prov.js`. De släpper en ny version och låter nätet försvinna, hänga sig, komma tillbaka eller lämna ut fel fil.
- Alla prov är körda i Chrome, och uppdateringsproven också i WebKit, som är Safaris motor. Där hittades ett fel som inte syntes i Chrome: en sorts minnesblock (Blob) går inte att läsa i `sw.js` i Safari, och då hade iPhones aldrig fått uppdateringen. Det är rättat. Proven går nu att köra i WebKit direkt från repot: `MOTOR=webkit node tools/skarmar/prov.js . uppdatering`.

## Det här är osäkert

- Inte provat på en riktig telefon. WebKit på dator är samma motor som i Safari, men inte samma app.
- Bytet till version 38 sker med version 37 på skärmen, så just den här gången syns inte hur långt hämtningen har kommit. Från och med nästa version syns det.
