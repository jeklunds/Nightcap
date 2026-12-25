# Steg 18: full genomspelning och buggjakt

Version 36 är spelad från början till slut i alla lägen, med 1 till 6 spelare och lag, i alla elva länder, på båda språken och på åtta skärmstorlekar.

## Så gick det till

- **205 hela spel, 6 196 svar.** Spelandet fortsatte tills alla 3 279 frågor hade varit uppe på skärmen. Ett nytt verktyg, `tools/skarmar/genomspelning.js`, räknade poängen vid sidan av och jämförde med det som stod i appen: fråga, rätt svar, poäng, fun fact, ställning, vinnare och statistik. Allt stämde.
- **Störningar på vägen.** Ibland laddades sidan om, språket byttes eller någon tryckte på Back. Spelet fortsatte där det var.
- **Uppdateringen från version 33.** Ett halvt spel, statistik, egna frågor och rapporter fanns kvar efteråt. Alla 2 496 gamla frågor finns kvar eller har en rättad efterträdare som räknas som sedd.
- **15 000 slumpade tryck** på allt som går att trycka på. Inga krascher.
- **Udda fall:** bara en frågetyp på, bara egna frågor, en enda kategori med sex spelare, emoji och konstiga tecken i namnen, telefonen på tvären.

## Fel som hittades och är rättade

| Fel | Hur det märktes |
| --- | --- |
| Rutan ”Avsluta spelet?” kunde dyka upp av sig själv | När man stängde menyn strax efter ett annat steg bakåt eller framåt. Felet är äldre än den här natten. |
| Svaren bytte plats om appen laddades om mitt i en fråga | A kunde bli C. Nu står de kvar. |
| En rättad fråga stod som ”Vilar tills den är rättad” i rapportlistan | Listan visste inte bättre förrän man hade startat ett nytt spel. |
| 1 000 blev 1 i egna frågor | När man skrev ett tal med mellanrum, eller 1,000 på engelska. |
| Med få egna frågor kom ledtrådsfrågan aldrig med | Rundan tog slut när de vanliga frågorna var slut. |
| ”Wrong!” gick in över landets plakett | På engelska, på en del telefoner. |
| Culture Clash förklarade fel vilka länder det blir frågor om | När man spelar ensam eller när alla har samma hemland. |
| En lång uppräkning av länder i introduktionen | Är de fler än fyra står det nu hur många de är. |
| Enter på tangentbordet gjorde ingenting i lagens namn | Nu hoppar den till nästa lag eller startar spelet, som för spelare. |
| Små skrivfel i gränssnittet | ”1 pts” på engelska, raka citattecken på fyra ställen och ett rakt apostroftecken. |

Felen vaktas nu av prov, i `prov.js`, `test-rattvisa.js` eller `genomspelning.js`. Undantagen är den långa uppräkningen av länder och apostrofen, som bara är lästa.

## Det som inte är provat

- Riktig telefon. Allt är kört i Chrome i telefonstorlek.
- iPhone och Safari.
- På tvären går det att spela, men då får man skrolla. Den installerade appen är låst till stående på Android.
