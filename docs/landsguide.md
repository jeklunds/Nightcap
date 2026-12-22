# Landsguide: så gör vi ett lands underlägg

Varje land i Culture Clash får ett eget underlägg. Alla byggs i samma verkstad (`tools/landstema/`) så att de får samma trä, mässing och ljus. Den här guiden är praxis för varje land. **Sista steget är alltid att skriva in vad landet lärde oss**, så att nästa går lättare.

## Stegen

| Steg | Vad | Vem |
|---|---|---|
| 1. Motivkort | Fyll i kortet nedan. Fem rader. | Claude |
| 2. Ja till kortet | Ett kort meddelande till Joel, innan något byggs | Joel |
| 3. Foton | Titta på 3–5 riktiga foton av symbolen. De är bara till för att se efter hur den ser ut, inget kopieras. | Claude |
| 4. Landsfil | Kopiera `lander/nz.py` (rund, djur) eller `lander/jp.py` (fyrkant, föremål) | Claude |
| 5. Provbild | `python rendera.py <kod> prov` tills det ser rätt ut, plus en närbild på det svåraste | Claude |
| 6. Kontrollista | Gå igenom den nedan mot provbilden | Claude |
| 7. Full storlek | `python rendera.py <kod>` | Datorn |
| 8. Förhandsvisning | Egen sida med landet bredvid ett tidigare land | Joel säger ja eller nej |
| 9. Lärdomar | Uppdatera loggen och tabellen "Det här har gått snett" | Claude |

Inget läggs in i appen före steg 8.

### Motivkort

```
Land:            Nya Zeeland
Känns igen på:   kiwi, vit ormbunke på svart
Form och botten: rund, svart läder med vit söm
Kantmönster:     ormbunksblad, vartannat vitt och vartannat svart
Rör sig vid rätt svar: kiwin pickar
Undvik:          maoriska mönster, idrottslagens märken
```

## Motivregler

- **Välj det folk känner igen direkt.** En smart omväg som måste förklaras är fel val. Kean byttes mot en kiwi av just det skälet.
- **Inga heliga eller ärvda mönster som dekor**: maoriska kōwhaiwhai och koru, samiska kolt- och trummönster, aboriginsk prickmålning, religiösa symboler.
- **Inga skyddade märken**: lagloggor, företag, figurer. Man får låna en färgkänsla, som svart och vitt, men motivet ska vara egenritat. Ett ensamt vitt ormbunksblad på svart ligger för nära rugbylandslagets märke, därför är bladen en krans.
- Skämta gärna med land, mat och djur, aldrig med folk.
- Två länder får inte ha samma kombination av form, botten och kantmönster. Se loggen längst ned.

## Verkstaden

```
tools/landstema/
  underlagg.py     form, material, ram, bokstäver, flaggram, ljus. Lika för alla länder.
  djur.py          kropp av en silhuett, päls och fjädrar
  scen.py          en bild (provbild, närbild, ett lager)
  rendera.py       alla lager för ett land, packade till webp
  lander/<kod>.py  det som är eget för landet
```

Installera en gång: `pip install bpy scipy numpy pillow` (Python 3.13). `bpy` är 3D-programmet Blender som Python-paket. Inget grafikkort behövs.

En landsfil innehåller:

| Namn | Vad |
|---|---|
| `NAMN` | svenskt och engelskt namn |
| `FORM` | `fyrkant` eller `rund` |
| `MATERIAL` | landets egna material |
| `kant()` | mönstret mellan mässingsringarna |
| `symbol()` | botten och symbolen, utom det som ska röra sig |
| `rorlig()` | valfri: det som ska röra sig, blir en egen bild med egen skugga |
| `skylt(i)` | namnet på språk i |
| `flagga()` | flaggan i emalj |
| `ljus(sida)` | valfri: extra ljus, som lampan i Japans lykta |

Alla mått är ritmått: underlägget är 400 × 400, y pekar nedåt.

### Delar som redan finns

- **Bottnar:** svart lack med guldstänk (jp), läder med söm (nz).
- **Kanter:** glasbitar mellan mässingstråd längs ett rutmönster (jp), blad i relief längs en krans (nz).
- **Material:** mässing, emalj i valfri färg, pärlemor, trä, papper som lyser, läder, sten, horn, silver, mossa.
- **Djur med päls:** rita silhuetten som 15–25 punkter och en tabell med riktning, längd, bredd och färg på håret. `Yta.puff` blåser upp kroppen, `Pals.tack` lägger på hårtofsarna.
- **Fåglar med vanliga fjädrar:** samma sak med `Fjadrar.tack`. Provbygget `lander/_kea.py` visar hur. Det är ett prov, fjädrarna där behöver bli tätare innan de används på riktigt.
- **Smala delar** (näbb, ben, klor, svans): `rorda` med tjocklek per punkt.

## Kontrollista

Motiv
- [ ] Går det att se vilket land det är utan att läsa namnet, även i 84 pixlars bredd?
- [ ] Liknar det inget märke och inget heligt mönster?

Form och yta
- [ ] Mönstret går jämnt upp runt hela kanten. Räkna fram antalet upprepningar ur kantens längd, gissa inte.
- [ ] Ingen yta är helt enfärgad. Allt har slitage, ådring eller variation mellan bitarna.
- [ ] Symbolen syns mot botten i båda ljuslägena. Mörkt djur på mörk botten behöver kantljus.
- [ ] Inga trappiga kanter i närbild.
- [ ] Där två material möts (näbb och päls, ben och kropp) täcker det ena det andra.
- [ ] Symbolen rör inte namnet eller flaggan, varken på svenska eller engelska.

Ljus
- [ ] Huvudljuset kommer nedifrån, från vänster eller höger. Använd `ljus()` i `underlagg.py`, ändra det inte per land.

Bilderna
- [ ] Ingen mörk ruta syns runt underlägget på bordet.
- [ ] Ingen skarv syns runt namnet eller den rörliga delen.
- [ ] Storleken per land är rimlig, se loggen. Med många länder ska appen bara hämta de länder som spelas.

## Det här har gått snett

| Vad | Varför | Gör så här |
|---|---|---|
| Första testet såg platt ut | Tecknade former med färdig relief ovanpå | Bygg riktiga 3D-delar med riktigt ljus |
| Keabygget fick göras om | Motivet valdes utan att fråga | Motivkort och ja från Joel först |
| Gemini-mönster var inte sömlösa | Bildgeneratorer lovar mer än de håller | Rita mönstret i kod |
| Gemini-delar hade ljus från fel håll och olika skala | Varje bild har sitt eget ljus | Använd bara Gemini till en symbol som inte går i kod, och be om ljus nedifrån vänster |
| Mörk ruta runt underlägget | Skuggan klipptes vid bildkanten, och svart i ljuslagret är inte genomskinligt | `rendera.py` tonar ut kanten och gör svart genomskinligt |
| Fjädrarna blev kolsvarta | Ytorna var vända åt fel håll | Rättat i `Fjadrar`. Kolsvart yta betyder nästan alltid vänd yta. |
| Trappiga kanter på näbben | Den gjordes ur ett rutnät | Smala delar görs som rör, `natmesh` får silhuetten som `kant` |
| Näbben såg påklistrad ut | Den slutade ovanpå pälsen | Låt fästet börja inne i kroppen och lägg korta fjädrar över |
| Kiwin blev orange | Stearinljuset är varmt och drar allt åt rött | Välj gråare och mörkare färger än på fotot |
| Bokstäver i båge spretade | Avståndet räknades på fel mått | `namn(..., R=)` mäter nu mot den riktiga texten |
| Svart prick mitt i flaggan | Två ytor låg på exakt samma höjd | Skilj dem åt med 0,0003 i höjd |
| Namnet låg fast i bilden | Appen har två språk | Namnet är en egen liten bild per språk |

## När Gemini är rätt val

Kod är förstahandsvalet, även för djur. Ta en Gemini-bild bara om två provbilder i rad fortfarande ser fel ut, till exempel för ett ansikte. Be då om en enda symbol på jämn grön botten, ljus nedifrån vänster, inga skuggor på botten, minst 1000 pixlar hög.

## Logg

| Land | Form | Botten | Kant | Symbol | Rör sig | Rendering | Storlek | Läget |
|---|---|---|---|---|---|---|---|---|
| Japan | fyrkant | svart lack, guldstänk | asanoha i röd emalj | papperslykta | ljuset i lyktan | knappt 3 min per bild | 419 kB | väntar på plats i appen |
| Nya Zeeland | rund | svart läder, vit söm | vita och svarta ormbunksblad | kiwi | kiwin pickar | 11 min | 694 kB med båda språken | förhandsvisning |

Renderingen är mätt på fyra processorkärnor utan grafikkort. Nya Zeelands bilder går att krympa till ungefär 520 kB med kvalitet 70, eller 370 kB vid 800 pixlar, om appen behöver det (räknat med ett språk).

**Vad Japan lärde oss:** bygg i 3D med riktigt ljus, aldrig tecknade former. Kod ger jämnare resultat än hopsatta Gemini-bitar.

**Vad Nya Zeeland lärde oss:** fråga om motivet först. Djur går att bygga i kod. Det som rör sig och namnet ska vara egna bilder från början.

**Kvar att rätta i Japan:** tre guldflagor uppe till höger ligger på rad och ser ut som tre punkter. I förhandsvisningen är de bortretuscherade för hand, i mallen är de kvar.
