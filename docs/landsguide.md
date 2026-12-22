# Landsguide: så gör vi ett lands plakett

Varje land i Culture Clash får en egen plakett som frågan står i. Alla ritas med samma verktyg (`tools/landstema/`) så att de hör ihop. Den här guiden är praxis för varje land. **Sista steget är alltid att skriva in vad landet lärde oss**, så att nästa går lättare.

## Bestämt

- **Rektangel för alla länder**, med lätt rundade hörn. Frågan står inuti. Inga runda underlägg. (Joel, 22 december 2026)
- **Ritat, inte fotorealistiskt.** Det ska vara en snygg teckning som inte försöker se ut som ett riktigt djur eller föremål, men med textur och liv. Aldrig platta helfärgade former. (Joel, 22 december 2026)
- **Handmålad emalj är stilen för alla länder.** Målade penseldrag i dämpade färger, inom en tråd av mässing. Rörelsen är mjuk och en glans drar förbi. (Joel valde den framför ett tryck med bläck på papp, 22 december 2026. Trycket finns kvar i commit `d8ba524`.)
- Länderna skiljer sig i motiv, färger, kantmönster och hörn, inte i teknik.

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
Färger:          svart, varmbrunt, lite rött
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
  press.py         ger teckningen material: emalj och mässing
  visa.html        visar plaketten med kort, vanlig och lång fråga
```

Kräver Node med Playwright, och Python med `numpy scipy pillow`. Inget grafikkort behövs.

En landsfil lämnar ifrån sig `LAND`:

| Del | Vad |
|---|---|
| `kropp()` | det som rör sig |
| `ben()` | det som står still. Ritas i samma ruta som kroppen, så att de passar ihop. |
| `kant()` | **ett varv** av kantmönstret, 84 × 30, och en mask för var mässingstråden går. Höger och vänster kant måste gå ihop. |
| `horn()` | hörnrutan, 30 × 30 |
| `falt` | fältets färg bakom frågan. Mörk, så att ljus text syns. |

Så blir det en plakett:

- **Ramen är en enda liten bild** med fyra hörn och ett varv av mönstret på varje sida. Appen upprepar den med `border-image`, så plaketten blir så hög som frågan behöver.
- **Namnet är vanlig text**, inte en bild. Svenska och engelska fungerar utan extra filer.
- **Rörelsen är två bilder**: kroppen vrids kring en led ovanpå benen. Leden anges i procent av bilden. Ingen rörelse om telefonen är inställd på minskad rörelse.
- **Långa frågor** (över 85 tecken, ungefär 20 av 702) får textstorlek 22 i stället för 25 och en mindre figur. Då ryms alla fyra svaren på 360 × 740.

Tre värden hör till landet i sidan: **leden** som figuren vrids kring, **skyltens färg** (samma som fältet) och **luften** under frågan, som ska vara figurens höjd plus några pixlar. Nya Zeeland har 112, Sverige 124.

### Penseldrag som redan finns

- **Fjädrar och päls:** `fro` och `riktare` i `verkstad.js`, används i `nz.js`.
- **Målad träyta:** samma sak med långa, breda drag och svag kontur, `maladyta` i `se.js`.
- **Kurbitsblad:** `kblad` i `se.js`, runt i ytteränden och smalt in mot blomman. **Blommor:** `ros` i `se.js`.

### Fjädrar och päls

Rita silhuetten som 15–25 punkter och en tabell med riktning, längd och bredd på ett tjugotal ställen (`RIKT` i `nz.js`). `fro` sprider ut stråna jämnt och `riktare` väger ihop riktningen däremellan.

## Kontrollista

Motiv
- [ ] Går det att se vilket land det är utan att läsa namnet?
- [ ] Liknar det inget märke, ingen flagga från ett annat land och inget heligt mönster?

Teckning
- [ ] Ser det ut som något någon har ritat, och inte som ett foto eller en 3D-modell?
- [ ] Har linjerna olika tjocklek, och har varje yta variation?
- [ ] Syns figuren tydligt mot fältet?
- [ ] Drar det åt souvenirpin? Då är färgerna för klara eller konturen för jämn.

Plakett
- [ ] Inga skarvar eller hack där mönstret upprepas. Titta på den inre linjen också.
- [ ] Figuren rör varken frågan, namnet eller kategorin, inte heller mitt i rörelsen.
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
| Tvärstagen i ramen upprepades | De låg i den del som upprepas | Allt som bara ska synas i hörnen måste ligga i hörnrutan, 30 px |
| Små hack i den inre linjen | Linjens rundade hörn nådde in i den del som upprepas | Hörnradien måste rymmas i hörnrutan |
| Glapp mellan mönstret och tvärstaget | Hörnets färg syntes i springan. Det märktes först när kanten blev ljus. | `press.py` drar mönstret in under staget |
| Skarvar i den gula kanten | Penselstråken i materialet upprepades inte | `press.py` gör stråken lika i varje varv |
| Kurbitsbladen såg ut som taggar | Penseldrag med spetsen utåt | Rund ände utåt |
| Gräset blev som små korvar i mässing | Varje strå fick en egen tråd | Smala saker ritas ihop till en form, och inget är smalare än 4 ritmått |
| Örat slog i frågan när hästen gungade | Luften under frågan räknades efter kiwin | Luften räknas efter figurens höjd |
| Lång fråga gjorde skärmen för hög | Samma textstorlek för alla | Klassen för långa frågor, se ovan |

## Logg

| Land | Färger | Kant | Hörn | Symbol | Rör sig | Storlek | Läget |
|---|---|---|---|---|---|---|---|
| Nya Zeeland | svart, varmbrunt, rött | vit och mörk ormbunke | pohutukawa | kiwi | kiwin pickar | 109 kB | stilen godkänd, inte i appen än |
| Sverige | djupblått, gult, rött | kurbits på gult | kanelbulle | dalahäst | hästen gungar | 93 kB | Joel tittar |
| Japan | svart, rött, guld | asanoha | inte bestämt | papperslykta | ljuset i lyktan | | ska ritas om i emalj |

**Vad Japan lärde oss:** motivet fungerar, men 3D var fel väg. Hopsatta delar från en bildgenerator passar inte ihop i ljus och skala.

**Vad Nya Zeeland lärde oss:** fråga om motivet först. Stil och form måste vara bestämda för alla länder innan nästa land börjar. En ritad plakett väger ungefär en sjättedel av 3D-versionen (694 kB) och går att rita om på en halv minut i stället för elva.

**Vad Sverige lärde oss:** utgå från landets flaggfärger, det är dem folk väntar sig, och låt symbolen få bryta av. Fältet och skylten får ha landets färg. Hela landet ritades på två omgångar eftersom motivkortet och verktyget redan fanns.

3D-verkstaden finns kvar i historiken, commit `c738045`.
