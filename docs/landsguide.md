# Landsguide: så gör vi ett lands plakett

Varje land i Culture Clash får en egen plakett som frågan står i. Alla ritas med samma verktyg (`tools/landstema/`) så att de hör ihop. Den här guiden är praxis för varje land. **Sista steget är alltid att skriva in vad landet lärde oss**, så att nästa går lättare.

## Bestämt

- **Rektangel för alla länder**, med lätt rundade hörn. Frågan står inuti. Inga runda underlägg. (Joel, 22 december 2026)
- **Ritat, inte fotorealistiskt.** Det ska vara en snygg teckning som inte försöker se ut som ett riktigt djur eller föremål, men med textur och liv. Aldrig platta helfärgade former. (Joel, 22 december 2026)
- **En och samma ritstil för alla länder.** Länderna skiljer sig i motiv, färger och kantmönster, inte i teknik.

**Väntar på Joel: vilken av de två stilarna.** Båda finns ritade för Nya Zeeland.

| | A: Handmålad emalj | B: Tryck på papp |
|---|---|---|
| Material | emaljfärg med penselstråk inom en tråd av mässing | svart bläck, papper och en färg till, med ojämnt tryck |
| Färger | fria, dämpade | tre: svart, papper och landets färg |
| Rörelse | mjuk, plus en glans som drar förbi | i steg, som tecknad film |
| Storlek, Nya Zeeland | 109 kB | 146 kB |
| Risk | kan likna en souvenirpin | länderna kan bli lika varandra, så landets färg måste väljas väl |

När stilen är vald: ta bort den andra ur tabellen, `verkstad.js`, `press.py` och landsfilerna.

## Stegen

| Steg | Vad | Vem |
|---|---|---|
| 1. Motivkort | Fyll i kortet nedan. Fem rader. | Claude |
| 2. Ja till kortet | Ett kort meddelande till Joel, innan något ritas | Joel |
| 3. Foton | Titta på 3–5 riktiga foton av symbolen för att få hållning och proportioner rätt. Inget kopieras. | Claude |
| 4. Landsfil | Kopiera `lander/nz.js` till `lander/<kod>.js` och rita om | Claude |
| 5. Rita och tryck | `node rita.js <kod>` och `python3 press.py <kod>`, titta, rätta, igen. Några sekunder respektive en kvart minut. | Claude |
| 6. Kontrollista | Gå igenom den nedan i `visa.html` | Claude |
| 7. Förhandsvisning | Egen sida med hela frågeskärmen, bredvid ett tidigare land | Joel säger ja eller nej |
| 8. Lärdomar | Uppdatera loggen och tabellen "Det här har gått snett" | Claude |

Inget läggs in i appen före steg 7.

### Motivkort

```
Land:            Nya Zeeland
Känns igen på:   kiwi, vit ormbunke på svart
Färger:          svart, papper, rost
Kantmönster:     ormbunksblad, vartannat vitt och vartannat mörkt
Hörn:            pohutukawa, det röda julträdets blomma
Rör sig vid rätt svar: kiwin pickar
Undvik:          maoriska mönster, idrottslagens märken
```

## Motivregler

- **Välj det folk känner igen direkt.** En smart omväg som måste förklaras är fel val. En kea byttes mot en kiwi av just det skälet.
- **Inga heliga eller ärvda mönster som dekor**: maoriska kōwhaiwhai och koru, samiska kolt- och trummönster, aboriginsk prickmålning, religiösa symboler.
- **Inga skyddade märken**: lagloggor, företag, figurer. Man får låna en färgkänsla, som svart och vitt, men motivet ska vara egenritat. Ett ensamt vitt ormbunksblad på svart ligger för nära rugbylandslagets märke, därför är bladen en krans.
- **Se upp med röda stjärnor.** De läses som sovjetiska. Nya Zeelands flaggstjärnor byttes mot blommor i hörnen.
- Skämta gärna med land, mat och djur, aldrig med folk.
- Två länder får inte ha samma kombination av färg och kantmönster. Se loggen längst ned.

## Verktyget

```
tools/landstema/
  verkstad.js      penseldrag, linjer med varierande tjocklek, fjädrar. Lika för alla länder.
  lander/<kod>.js  landets teckning
  rita.js          ritar teckningen till arbete/<kod>/*.png
  press.py         ger teckningen material: emalj och mässing (A) eller bläck och papper (B)
  visa.html        visar plaketten med kort, vanlig och lång fråga
```

Kräver Node med Playwright, och Python med `numpy scipy pillow`. Inget grafikkort behövs.

En landsfil lämnar ifrån sig `LAND` med fyra delar:

| Del | Vad |
|---|---|
| `kropp(stil)` | det som rör sig |
| `ben(stil)` | det som står still. Ritas i samma ruta som kroppen, så att de passar ihop. |
| `kant(stil)` | **ett varv** av kantmönstret, 84 × 30, och en mask för var mässingstråden går. Höger och vänster kant måste gå ihop. |
| `horn(stil)` | hörnrutan, 30 × 30 |

Så blir det en plakett:

- **Ramen är en enda liten bild** med fyra hörn och ett varv av mönstret på varje sida. Appen upprepar den med `border-image`, så plaketten blir så hög som frågan behöver.
- **Namnet är vanlig text**, inte en bild. Svenska och engelska fungerar utan extra filer.
- **Rörelsen är två bilder**: kroppen vrids kring en led ovanpå benen. Leden anges i procent av bilden. Ingen rörelse om telefonen är inställd på minskad rörelse.
- **Långa frågor** (över 85 tecken, ungefär 20 av 702) får textstorlek 22 i stället för 25 och en mindre figur. Då ryms alla fyra svaren på 360 × 740.

### Fjädrar och päls

Rita silhuetten som 15–25 punkter och en tabell med riktning, längd och bredd på ett tjugotal ställen (`RIKT` i `nz.js`). `fro` sprider ut stråna jämnt och `riktare` väger ihop riktningen däremellan.

## Kontrollista

Motiv
- [ ] Går det att se vilket land det är utan att läsa namnet?
- [ ] Liknar det inget märke, ingen flagga från ett annat land och inget heligt mönster?

Teckning
- [ ] Ser det ut som något någon har ritat, och inte som ett foto eller en 3D-modell?
- [ ] Har linjerna olika tjocklek, och har varje yta variation?
- [ ] Syns figuren tydligt mot det svarta fältet?

Plakett
- [ ] Inga skarvar eller hack där mönstret upprepas. Titta på den inre linjen också.
- [ ] Figuren rör varken frågan, namnet eller kategorin.
- [ ] Kort, vanlig och lång fråga ser bra ut, och svaren ryms på 360 × 740.
- [ ] Storleken per land är högst ungefär 150 kB.

## Det här har gått snett

| Vad | Varför | Gör så här |
|---|---|---|
| Första testet såg platt ut | Helfärgade former med färdig relief ovanpå | Rita stråna och linjerna, och låt `press.py` lägga på materialet |
| 3D-försöket såg ut som ett foto | Jag byggde riktiga 3D-djur med riktigt ljus | Passar inte ett frågespel. Rita. |
| Japan blev fyrkantigt och Nya Zeeland runt | Guiden lät varje land välja form | Alltid rektangel |
| Ett motiv fick göras om | Kean valdes utan att fråga | Motivkort och ja från Joel först |
| Fjädrarna liknade kottefjäll | Korta, breda penseldrag med hård kontur | Långa och smala drag, svag kontur |
| Bläcket såg darrigt ut | För stor förskjutning i trycket | Håll den låg, teckningen ska styra |
| Vita prickar samlades på kiwin | För många hål i trycket | Bara enstaka hål |
| Tvärstagen i ramen upprepades | De låg i den del som upprepas | Allt som bara ska synas i hörnen måste ligga i hörnrutan, 30 px |
| Små hack i den inre linjen | Linjens rundade hörn nådde in i den del som upprepas | Hörnradien måste rymmas i hörnrutan |
| Lång fråga gjorde skärmen för hög | Samma textstorlek för alla | Klassen för långa frågor, se ovan |

## Logg

| Land | Färger | Kant | Hörn | Symbol | Rör sig | Storlek | Läget |
|---|---|---|---|---|---|---|---|
| Nya Zeeland | svart, papper, rost | vit och mörk ormbunke | pohutukawa | kiwi | kiwin pickar | A 109 kB, B 146 kB | Joel väljer stil |
| Japan | svart, rött, guld | asanoha | inte bestämt | papperslykta | ljuset i lyktan | | ska ritas om i vald stil |

**Vad Japan lärde oss:** motivet fungerar, men 3D var fel väg. Hopsatta delar från en bildgenerator passar inte ihop i ljus och skala.

**Vad Nya Zeeland lärde oss:** fråga om motivet först. Stil och form måste vara bestämda för alla länder innan nästa land börjar. En ritad plakett väger ungefär en sjättedel av 3D-versionen (694 kB) och går att rita om på en halv minut i stället för elva.

3D-verkstaden finns kvar i historiken, commit `c738045`.
