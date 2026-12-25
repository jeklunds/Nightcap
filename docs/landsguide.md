# Landsguide: så gör vi ett lands plakett

Varje land i Culture Clash får en egen plakett som frågan står i. Alla ritas med samma verktyg (`tools/landstema/`) så att de hör ihop. Den här guiden är praxis för varje land. **Sista steget är alltid att skriva in vad landet lärde oss**, så att nästa går lättare.

## Bestämt

- **Rektangel för alla länder**, med lätt rundade hörn. Frågan står inuti. Inga runda underlägg. (Joel, 22 december 2026)
- **Ritat, inte fotorealistiskt.** Det ska vara en snygg teckning som inte försöker se ut som ett riktigt djur eller föremål, men med textur och liv. Aldrig platta helfärgade former. (Joel, 22 december 2026)
- **Handmålad emalj är stilen för alla länder.** Målade penseldrag i dämpade färger, inom en tråd av mässing. Rörelsen är mjuk och en glans drar förbi. (Joel valde den framför ett tryck med bläck på papp, 22 december 2026. Trycket finns kvar i commit `d8ba524`.)
- **Kanten är en banderoll som slingrar sig runt hela plaketten, likadan för alla länder**, och ingenting annat. Inga blommor, stjärnor eller andra symboler där. Kanten är 30 pixlar bred på telefonen, så ingen ser vad de ska betyda, och det blir bara stökigt. Symboler hör hemma i figuren och i hörnen. (Joel, 24 december 2026) Nya Zeeland hade ett undantag med ormbunkar på bandet, men sedan 25 december är bandet rent svart och vitt, och ormbunken står bakom kiwin.
- **Kanten får aldrig klippas av**, varken i hörnen, vid namnskylten eller där den upprepas. Bandet löper vidare bakom hörnets motiv och bakom skylten. Hörnen har samma botten som kanten, utan rutor eller stag, och ett eget litet motiv. (Joel, 23 december 2026)
- **Färgerna är de som landet mest förknippas med och som gör sig bäst som banderoll.** Det behöver inte vara flaggans, för då blir nästan alla länder rött, blått och vitt. Australien är guldgult och grönt, Nya Zeeland svart och vitt. Symbolen får behålla sin egen färg. (Joel, 24 december 2026)
- **Det självklara motivet går först**, även om det ger en ledtråd till någon enstaka fråga. Byt varken motiv eller frågor för den sakens skull. (Joel, 24 december 2026)
- Länderna skiljer sig i motiv, färger och hörn, inte i teknik.

## Stegen

| Steg | Vad | Vem |
|---|---|---|
| 1. Motivkort | Fyll i kortet nedan. Åtta rader. | Claude |
| 2. Ja till kortet | Ett kort meddelande till Joel, innan något ritas | Joel |
| 3. Foton | Titta på 3–5 riktiga foton av symbolen för att få hållning och proportioner rätt. Inget kopieras. | Claude |
| 4. Landsfil | Kopiera den som liknar mest till `lander/<kod>.js` och rita om: `nz.js` för ett djur med päls, `gb.js` för en figur, `de.js` för ett föremål, `it.js` för en byggnad. Kanten är en rad med banderollens färger. | Claude |
| 5. Rita och tryck | `node rita.js <kod>` och `python3 titta.py <kod>`, titta, rätta, igen. Sedan `python3 press.py <kod>`. Några sekunder respektive en kvart minut. | Claude |
| 6. Granska | `python3 granska.py <kod>` ska ge "Inga fel". Titta sedan i `ut/granskning.png`, där alla länder ligger bredvid varandra i telefonens storlek, och gå igenom kontrollistan. Är landet svagare än de andra ritas det om nu, inte efteråt. | Claude |
| 7. Prova i en kopia | Skriv landets värden i `vantar.json`. `node film.js <kod>` visar rörelsen som en filmremsa, och `node prova.js /tmp/prov` gör en kopia av appen med landet i. Mät alla frågor där med `mat.js` och titta på skärmarna. | Claude |
| 8. Förhandsvisning | Egen sida med före och efter i telefonens storlek, knappar för rätt och fel svar, och alla länder tillsammans sist | Joel säger ja eller nej |
| 9. In i spelet | Se "Så läggs landet in i spelet" nedan. Ingen kod ändras. | Claude, efter ja |
| 10. Lärdomar | Uppdatera loggen och tabellen "Det här har gått snett" | Claude |

Inget läggs in i appen före Joels ja i steg 8.

### Motivkort

```
Land:            Italien
Känns igen på:   lutande tornet i Pisa
Färger:          mörkgrönt fält, vit botten i kanten
Band:            grönt, vitt, rött, räknat utifrån
Hörn:            pizzabit
Syns mot botten: vitt torn på mörkgrönt, pizza med mörkbrun kontur på vitt
Rör sig vid rätt svar: tornet rätar upp sig
Undvik:          Vespa, Ferrari, landslagets blå
```

## Motivregler

- **Välj det folk känner igen direkt.** En smart omväg som måste förklaras är fel val. En kea byttes mot en kiwi, och en luftballong vid Eiffeltornet ströks, av just det skälet.
- **Inga heliga eller ärvda mönster som dekor**: maoriska kōwhaiwhai och koru, samiska kolt- och trummönster, aboriginsk prickmålning, religiösa symboler.
  - **Undantag: Israel.** Davidsstjärnan och menoran är Joels val (december 2026), för judiska symboler är det folk känner igen. Granatäpplet som huvudmotiv var förvirrande och sitter nu i hörnen. Undvik statens vapen (menoran från Titusbågen mellan två olivkvistar), Jerusalems silhuett och hebreiska bokstäver. Ett annat land får bara religiösa symboler om Joel väljer det för just det landet.
- **Inga skyddade märken**: lagloggor, företag, figurer. Man får låna en färgkänsla, som svart och vitt, men motivet ska vara egenritat. Ett ensamt vitt ormbunksblad på svart ligger för nära rugbylandslagets märke, därför böjer det sig i en båge bakom kiwin och är aldrig motivet för sig.
- **Kolla om själva föremålet är skyddat** innan kortet skickas. Londons röda buss [kräver licens](https://content.tfl.gov.uk/tfl-ip-guidance.pdf). Eiffeltornet får avbildas fritt på dagen, men [inte med kvällsbelysningen](https://www.toureiffel.paris/en/business/use-image-of-eiffel-tower).
- **Se upp med röda stjärnor.** De läses som sovjetiska. Nya Zeelands flaggstjärnor byttes mot blommor i hörnen.
- Skämta gärna med land, mat och djur, aldrig med folk.
- Två länder får inte ha samma färg på både fältet och kantens botten. Storbritannien och Frankrike har samma färger i bandet, men helt olika bottnar. Se loggen längst ned.

## Verktyget

```
tools/landstema/
  verkstad.js      penseldrag, linjer med varierande tjocklek, fjädrar, gräs och skum. Lika för alla länder.
  lander/<kod>.js  landets teckning
  vantar.json      värdena för ritade länder som inte är i spelet än
  rita.js          ritar teckningen till arbete/<kod>/*.png
  titta.py         visar teckningen stor och i telefonens storlek, före press.py
  press.py         ger teckningen material, emalj och mässing, och målar banderollen i kanten
  telefon.js       fotar plaketten i den riktiga appen i telefonens storlek: frågan, rätt svar och fel svar
  film.js          visar rörelsen vid rätt och fel svar som en filmremsa
  visa.html        visar plaketten med kort, vanlig och lång fråga
  granska.py       mäter om allt syns i telefonens storlek, och lägger länderna bredvid varandra
  prova.js         gör en kopia av appen med länderna i vantar.json, spelet ändras inte
  mat.js           mäter alla landets frågor, i kopian eller i spelet
```

Kräver Node med Playwright, och Python med `numpy scipy pillow`. Inget grafikkort behövs.

En landsfil lämnar ifrån sig `LAND`:

| Del | Vad |
|---|---|
| `kropp()` | det som rör sig |
| `ben()` | det som står still. Ritas i samma ruta som kroppen, så att de passar ihop. Får vara tomt. |
| `bak()` | får utelämnas. Det som står längst bak och också står still, **utan mässingstråd**: ormbunke, granar, gräs, blommor och lågor. Tunna saker blir guldgula av tråden, och en bakgrund ska inte ha samma tyngd som figuren. Läggs ihop med `ben` till en bild. |
| `band` | bandets färger från ytterkanten och inåt, till exempel `[['#1f8a45',1],['#fffdf4',1],['#cf2b32',1]]`. Talet är randens bredd, bara förhållandet räknas. `BOTTEN` i samma fil är färgen bakom bandet. Den yttersta randen måste synas mot botten. |
| `horn()` | hörnets ornament, 30 × 30, på genomskinlig botten och med minst 3 ritmått luft runt om. Bandet läggs bakom motivet av sig självt. |
| `falt` | fältets färg bakom frågan. Mörk, så att ljus text syns. |
| `val` | får utelämnas. `uppratt`: hörnen vrids inte, för motiv som har ett upp och ett ned. `ljus`: `kropp` är sken och får ingen mässing. |
| `rund` | får utelämnas. Hur välvd figuren ser ut, 0–1. Vanligt är 0,35. Smala byggnader mår bäst av 0,24. |

### Det som ska vara rätt från början

De första sex länderna fick putsas efteråt. Nästan allt berodde på att teckningen bedömdes i stort format. I telefonen är ramen 30 pixlar bred.

1. **Kanten är lugn.** Bara bandet, med tre till fem ränder. Färgerna räknas utifrån och in. Följer de en flagga blir ordningen rätt i överkanten och till vänster.
2. **Konturen ska sticka av mot botten**, inte bara mitten. Gult på gult fungerar med mörkgröna blad bakom, brunt på gult med en nästan svart kant. Mörkgrått på svart syns inte alls, svart med en ljus kontur gör det. Bandet har redan en mörk kontur utanför mässingstråden, men en rand i nästan samma färg som botten behöver ändå en annan ton: Tysklands guldrand är ljusare än guldet bakom.
3. **Silhuetten ska räcka.** Fyll motivet med svart i tanken: är det fortfarande en ormbunke? Mellanrummen mellan flikarna gör den till en ormbunke, utan dem är den en fjäder.
4. **Luddigt ritas luddigt.** En wattleboll av strån med ojämn kant är en blomma, en slät cirkel med kontur är en pärla.
5. **Figuren står på ramen.** Lägsta punkten ligger mellan 232 och 236 av rutans 236 ritmått. Marken räknas.
6. **Två delar i en figur** (stjärna och ljusstake): den minsta ska vara minst en fjärdedel av höjden.
7. **Fältet är dämpat.** Det är bakgrund till frågan, inte landets klaraste färg.
8. **Rita det som syns när figuren rör sig.** Under mössan finns hår, under locket finns skum. Foten på ett torn som vrids göms bakom gräs, annars syns en glipa.
9. **Ansikten granskas i fem gångers förstoring.** Båda ögonen ska synas, och de ska vara små och mörka.

`granska.py` mäter 2, 5 och 7, luften, att kanten hänger ihop i skarvarna, att inget klipps mot rutans kant, textens kontrast och storleken. Gränserna är satta så att de gamla svaga versionerna underkänns. Den kan inte se om något är stökigt: de fem kanter som Joel underkände hade inga fel. Fråga om varje sak i bilden behövs.

Så blir det en plakett:

- **Ramen är en enda liten bild** med fyra hörn och ett varv av mönstret på varje sida. Appen upprepar den med `border-image`, så plaketten blir så hög som frågan behöver.
- **Bandet är en våg per varv.** Där varven möts ligger det ytterst och vågrätt. Därför fortsätter det mjukt i nästa varv, i en båge bakom hörnets motiv och in bakom namnskylten. Penseldragen är desamma i varje varv, annars syns skarven.
- **Bredvid namnskylten** löper samma band vidare. Skylten ligger bara ovanpå.
- **Ett varv är 132 pixlar**, en enda lugn våg. Kortare vågor (66 pixlar) såg oroliga ut. På den lilla plaketten på svarsskärmen dras varvet ut i stället för att upprepas, annars blir bandets kant hackig.
- **Namnet är vanlig text**, inte en bild. Svenska och engelska fungerar utan extra filer.
- **Rörelsen är två bilder**: kroppen vrids kring en led ovanpå benen. Leden anges i procent av bilden. Ingen rörelse om telefonen är inställd på minskad rörelse.
- **Tre sätt att röra sig**, utan kod. Stegen skrivs i `ratt` och `fel`, se tabellen under "Så läggs landet in i spelet".
  - *Vrida*: kiwin, hästen, katten.
  - *Flytta*: kängurun hoppar. Marken är `ben` och ligger kvar, annars syns inte hoppet. Högst 7 % av figurens höjd, annars når öronen frågan.
  - *Tona*: ångan stiger, tonar bort och börjar om litet vid skorstenen. Stjärnans sken är osynligt i vila och tänds bara vid rätt svar.
- **Om det blir trångt** mäter appen skärmen (`fitBoard` i `app.js`) och går ned ett steg i taget tills alla svar syns: stor text och figur (`stor`), vanlig, mindre figur (`lagom`, `liten`), ingen figur (`utan`), smalare ram (`trang`, `minst`). På 360 × 740 ryms alla 438 frågor för de sex länderna, på svenska och engelska. Figuren är alltid med före frågan och på svarsskärmen.

Tre värden hör till landet: **leden** som figuren vrids kring, **skyltens färg** (samma som fältet) och **luften** under frågan, som ska vara figurens höjd plus några pixlar. Alla har 124.

## Så läggs landet in i spelet

1. Kopiera de fyra bilderna: `mkdir -p img/land/<kod> && cp tools/landstema/ut/<kod>/{ram,falt,ben,kropp}.webp img/land/<kod>/`
2. Flytta landets rad från `tools/landstema/vantar.json` till `"plak"` i `packs/land/<kod>.json`, före `"questions"`. Är inget land kvar i `vantar.json` ska det stå `{}` där. Så här läses värdena:

| Fält | Vad |
|---|---|
| `led` | punkten figuren vrids kring, i procent av bilden. Från ritmått: x = (x · 5,2 + 24) / 16,08 och y = (y · 5,2 + 24) / 12,75 |
| `skylt` | namnskyltens färg, samma som fältet |
| `luft` | utrymmet under frågan |
| `text` | textens färg på fältet |
| `figur` | vad figuren är, på svenska och engelska, för skärmläsare |
| `ratt`, `fel` | rörelsen: tid i millisekunder, sedan steg: `[tidpunkt 0–1, vinkel i grader, sidled %, höjdled %, storlek, synlighet 0–1]`. Bara de två första måste anges. Skriv synlighet i alla steg eller inget. Appen hoppar över sista steget i `fel`: figuren stannar i den näst sista posen så länge svaret visas |
| `vila` | får utelämnas. Hur synlig `kropp` är i vila: 0 för sken som bara ska tändas vid rätt svar |

3. Kör `node tools/register.js`. Den stoppar om en bild saknas, om ett fält är tomt eller om bilderna väger över 150 kB.

Bilderna sparas på telefonen tillsammans med landets frågor och tas bort om man stänger av landet. Går de inte att hämta visas skiffertavlan i stället, precis som för länder som inte har någon plakett än. Byts en bild ändras fingeravtrycket i registret, och då hämtas just det landets bilder på nytt.

### Penseldrag som redan finns

- **Fjädrar och päls:** `fro` och `riktare` i `verkstad.js`, används i `nz.js`.
- **Målad yta**, trä eller porslin: `maladyta`, med landets tre toner.
- **Blommor:** `ros`. **Kurbitsblad:** `kblad`. **Prickar:** `prick`. **Mjuka linjer:** `linje` med `kurva`.
- **Föremål, kläder, hud, sten och metall:** `malad` i `verkstad.js`. En form, en riktning och tre toner i ett anrop, med kontur. `over` målar mönster som klipps av formen, till exempel blått på stengods. `rand` drar bara konturen, `fyra` är en rektangel med skarpa hörn. Används i de fem senaste länderna, börja där.
- **Äldre varianter av samma sak:** `yta` i `fi.js`, `guld` i `il.js`, `lem` i `au.js`.
- **Bandet i kanten:** `banderoll` i `press.py`. Vågens höjd och bandets bredd står i `VAG` och `HALV`, lika för alla länder. Ändra dem där, så ändras alla.
- **Gräs:** `gras` i `verkstad.js`. **Skum, moln och ånga:** `puffar` i `verkstad.js`, en klunga bollar i olika storlek. Lika stora bollar ser ut som spets.
- **Sken och blänk:** en mjuk toning i `bak` eller ovanpå ytan, till exempel facklan i `us.js` och tennlocket i `de.js`. Toningen måste vara slut före rutans kant, annars syns en rak linje.
- **Flätade band:** `stjarna` i `il.js`. Korsningen ritas en gång till, men bara i korsningens romb.
- **I landsfilerna:** björkblad (`blad` i `fi.js`), fluffig wattleboll (`boll` i `au.js`), ormbunksblad längs en böjd väg (`ormbunke` i `nz.js`), snöiga granar (`gran` i `fi.js`), kanelbulle (`horn` i `se.js`), snöflinga (`horn` i `fi.js`), rad av runda blommor (`slinga` i `se.js`), kattfläckar (`flack` i `jp.js`), körsbärsblomma (`horn` i `jp.js`), tekopp (`gb.js`), hamburgare (`us.js`), kringla, tennlock och blått mönster på stengods (`de.js`), pelarvåningar, cypresser och pizzabit (`it.js`), fackverk, fyrverkeri, buskar och croissant (`fr.js`). Allt som togs bort ur kanterna finns i historiken: blommorna, hjärtana och tomaterna i commit `a035276`, asanoha, kurbits, eukalyptus, björk- och olivkvist i `3b23b02`.

### Fjädrar och päls

Rita silhuetten som 15–25 punkter och en tabell med riktning, längd och bredd på ett tjugotal ställen (`RIKT` i `nz.js`). `fro` sprider ut stråna jämnt och `riktare` väger ihop riktningen däremellan.

## Kontrollista

Motiv
- [ ] Går det att se vilket land det är utan att läsa namnet?
- [ ] Liknar det inget märke, ingen flagga från ett annat land och inget heligt mönster?

Teckning
- [ ] Ser det ut som något någon har ritat, och inte som ett foto eller en 3D-modell?
- [ ] Har linjerna olika tjocklek, och har varje yta variation?
- [ ] Är ögat enkelt? En målad träfigur har en liten mörk oval, aldrig vitöga och pupill. Riktiga djur, som kiwin, får ett mörkt öga med en ljuspunkt.
- [ ] Syns figuren tydligt mot fältet?
- [ ] Drar det åt souvenirpin? Då är färgerna för klara eller konturen för jämn.

Plakett
- [ ] `granska.py <kod>` säger "Inga fel".
- [ ] I `ut/granskning.png`: går hörnens motiv och bandets färger att känna igen i den lilla bilden till vänster?
- [ ] Är kanten lugn? Bara bandet, inga småsaker.
- [ ] Tittat på bilderna från `telefon.js`: frågan, rätt svar och fel svar, i telefonens storlek.
- [ ] Är landet minst lika starkt som de andra i samma bild?
- [ ] Bandet löper obrutet: bakom alla fyra hörn, på båda sidor om namnskylten och i kort, vanlig och lång fråga. Det tittar inte fram i någon hålighet i hörnets motiv.
- [ ] Hörnen har samma botten som kanten, ingen hård färgväxling.
- [ ] Inga skarvar eller hack där kanten upprepas. Titta på den inre linjen också.
- [ ] I `ut/film_<kod>.png`: ingen glipa mellan delarna och inget som klipps, vid både rätt och fel svar.
- [ ] Figuren rör varken frågan, namnet eller kategorin, inte heller mitt i rörelsen.
- [ ] Kort, vanlig och lång fråga ser bra ut, alla fyra frågetyperna också, och svaren ryms på 360 × 740.
- [ ] `node tools/landstema/mat.js 360 740 sv <kod>` visar 0 för höga och 0 träffar, på svenska och engelska.
- [ ] Storleken per land är högst ungefär 150 kB.

## Det här har gått snett

| Vad | Varför | Gör så här |
|---|---|---|
| Första testet såg platt ut | Helfärgade former med färdig relief ovanpå | Rita stråna och linjerna, och låt `press.py` lägga på materialet |
| 3D-försöket såg ut som ett foto | Jag byggde riktiga 3D-djur med riktigt ljus | Passar inte ett frågespel. Rita. |
| Japan blev fyrkantigt och Nya Zeeland runt | Guiden lät varje land välja form | Alltid rektangel |
| Ett motiv fick göras om | Kean valdes utan att fråga | Motivkort och ja från Joel först |
| Fjädrarna liknade kottefjäll | Korta, breda penseldrag med hård kontur | Långa och smala drag, svag kontur |
| Små hack i den inre linjen | Linjens rundade hörn nådde in i den del som upprepas | Hörnradien måste rymmas i hörnrutan |
| Hörnen såg konstiga ut, och en ormbunke skars av | Hörnen var egna rutor med annan färg, och mönstret löpte ut över varvets kant | Samma botten runt om, hela motiv i varje varv |
| Hästens öga såg obehagligt ut | Vitöga, pupill och ögonlock på en träleksak | En liten mörk oval |
| Hästens målning kändes påhittad | Jag ritade fri kurbits i stället för de delar folk känner igen | Titta efter vilka delar som alltid finns: vita tömmar, randig man, bröstslinga, halv blomma på ryggen |
| Skarvar i den gula kanten | Penselstråken i materialet upprepades inte | `press.py` tonar ut stråken mot varje skarv |
| Kurbitsbladen såg ut som taggar | Penseldrag med spetsen utåt | Rund ände utåt |
| Gräset blev som små korvar i mässing | Varje strå fick en egen tråd | Smala saker ritas ihop till en form, och inget är smalare än 4 ritmått |
| Örat slog i frågan när hästen gungade | Luften under frågan räknades efter kiwin | Luften räknas efter figurens höjd |
| Ögon och mun blev kantiga | `linje` drar raka streck mellan punkterna | Skicka punkterna genom `kurva` först |
| En fråga på 85 tecken blev 5 pixlar för hög | Gränsen för lång fråga låg på 85, och japanska namn är breda | Gränsen är 75 |
| Lång fråga gjorde skärmen för hög | Samma textstorlek för alla | Appen mäter och väljer själv, se "Om det blir trångt" |
| Figuren försvann för alla frågor på en skärm med gott om plats | Storleken från förra frågan låg kvar | Storleken räknas om för varje ny fråga |
| Vihtan såg ut som ett träd, sedan som en gran | Den stod på marken med bladen uppåt, och sedan var den bred nedtill | Visa saken så som den används: den hänger på en pinne med bladen nedåt, fri från marken, med stora hjärtformade björkblad |
| Granatäpplena blev röda klumpar | Hel frukt med ett litet hål, och blå blad som såg ut som vingar | Rita den uppskuren: skal, ljust fruktkött, stora kärnor och tydlig krona. Inga blad. |
| Australien fick fel färger | Jag valde röd jord och blå himmel i stället för färgerna folk förknippar med landet | Fråga: vilka färger har landslagets supportrar? Skriv dem i motivkortet |
| Skorstenen försvann bakom taket | Huset fyllde hela rutan | Lämna en fjärdedel av höjden åt det som ska stiga |
| Strålarna runt stjärnan blev till larver | Mässingstråden lades även runt ljuset | `val: 'ljus'` |
| Granatäpplena låg ned i två av hörnen | Hörnbilden vrids ett kvarts varv för varje hörn | `val: 'uppratt'` |
| Låret och armen såg pålimmade ut | Hel kontur runt varje kroppsdel | Öppen kontur upptill, så att delen växer ur kroppen |
| Ormbunken såg ut som en fjäder, och varannan försvann | Täta strån utan mellanrum, och mörkgrått på svart | Flikar med luft emellan, brett vid foten. Grönt syntes också, men Joel vill ha vitt och svart (23 december 2026). |
| Ormbunkarna konkurrerade med banderollen | I vågens dalar blev de småplock, i hörnen gick de inte att känna igen, vid kiwins fötter drog de blicken från den | Vita blad på själva banderollen, nio flikar per sida och två hela blad per varv. Banderollen är bred och svart med smala vita kanter, så att bladen får plats. |
| Wattlen såg ut som pärlor | Släta bollar med ljuspunkt och mörk kontur | Strån, ojämn kant och mörka blad bakom |
| Björkbladen blev grötiga | Åtta blad på 11 ritmått med sex nerver var | Sex blad på 14 ritmått med fyra nerver |
| Hästen svävade | Gräset slutade på 219 av 236 | Allt flyttat ned 15 ritmått, och `led` lika mycket |
| Hörnen försvann mot botten | Ljusbrun bulle på gult, ljusrosa blomma på vitt | Mörk kant på bullen, mörkrosa kant på kronbladen |
| Stjärnan blev liten bredvid ljusstaken | Ljusstaken fick bestämma storleken | Ljusstaken krymptes 8 % och stjärnan växte 16 % |
| Förbrukade poäng på ledtrådar gick inte att läsa | 45 % synlighet gånger 75 % | 80 % gånger 90 % |
| Ledtrådarna rymdes inte | Tre rader till och en knapp | Steget `trang`: smalare ram och tätare rader |
| Cypresserna såg ut som tegel | Korta penseldrag med tydliga fogar på en smal form | Långa drag och svagare `kont` |
| Spetsarna blev utan mässing | Tråden följer inget som är smalare än 3 ritmått | Runda toppar |
| Vakten fick bara ett öga | Pälsen hängde ned över ansiktet | Stråna slutar ovanför ögonen |
| Skummet såg ut som stearin | Släta vita klumpar | Små ringar som bubblor, och droppar som rinner |
| Ångan över tekoppen såg ut som horn | Två spegelvända linjer | Tre likadana linjer bredvid varandra |
| Kanterna på fem länder blev stökiga | Fyra små motiv per varv, valda för vad de betyder. Ros, tistel, påsklilja och klöver skulle visa Storbritanniens fyra delar, men ingen kunde se det. | Ett enda band. Det som måste förklaras hör inte hemma i en kant på 30 pixlar. |
| Bandet tittade fram under croissanten och bredvid ångan | Fritt utrymme räknades från motivets ytterlinje, och den har håligheter | `press.py` räknar från höljet runt motivet |
| Tysklands guldrand försvann | Guld på guld | Mörk kontur utanför mässingstråden, djupare botten och ljusare rand |
| Den vita ormbunken blev guldgul | Mässingstråden lades runt varje smal flik | Lägg den i `bak()`, som inte får någon tråd |
| Ormbunken trängdes med kiwin | Båda var lika stora | Kiwin krymptes en aning och bladet böjer sig i en båge över ryggen |
| Granarna såg ut som istappar | En smal topp med strån rakt ned | Våningar som kjolar, med snö på varje |
| Granen och gräset fick en rak kant | De nådde utanför rutan | `granska.py` mäter det nu |
| Manen såg ut som chilifrukter | Kurbitsblad på en för liten yta | Sex korta penseldrag i rött och blått. En randig man är dessutom det folk känner igen. |
| Fältet fick ränder som en gammal tv | Penseldragen var långa, smala och för starka | Kortare och svagare drag, och en mjuk ljusning där texten börjar |
| Wattlen syntes knappt på guldet | Gult på gult med en smal brun kontur | Mörkgrön kontur och fler blad bakom bollarna |
| Hårfina streck i hörnen på skärmbilderna | Playwrights `deviceScaleFactor` ritar ramen på halva pixlar när talet är ojämnt | Inget fel i bilderna. Starta webbläsaren med `--force-device-scale-factor=2.625` och `viewport: null` när skarvar granskas |

## Logg

| Land | Färger | Kant | Hörn | Symbol | Rör sig | Storlek | Läget |
|---|---|---|---|---|---|---|---|
| Nya Zeeland | svart, varmbrunt, rött | band i vitt, svart och vitt på svart | pohutukawa | kiwi under en vit ormbunke | kiwin pickar | 141 kB | i spelet från version 22, omritad i 32 |
| Sverige | djupblått, gult, rött | band i blått, gult och blått på gult | kanelbulle | dalahäst på en äng | hästen gungar | 111 kB | i spelet från version 22, omritad i 32 |
| Japan | mörkrött, vitt, guld | band i rött, vitt och rött på vitt | körsbärsblomma | lyckokatt | katten vinkar | 87 kB | i spelet från version 22, omritad i 32 |
| Australien | mörkgrönt, guldgult | band i grönt, guldgult och grönt på guld | tre wattlebollar med blad | känguru med unge | kängurun hoppar | 107 kB | i spelet från version 23, omritad i 32 |
| Finland | nattblått, flaggblått, vitt | band i vitt, blått och vitt på blått | snöflinga | bastu med vihta, stäva och granar | ångan stiger | 96 kB | i spelet från version 23, omritad i 32 |
| Israel | blått, vitt, guld | band i blått, vitt och blått på vitt | uppskuret granatäpple | davidsstjärna och menora | stjärnan glimmar | 135 kB | i spelet från version 23, omritad i 32 |
| Storbritannien | marinblått, rött, vitt | band i blått, vitt och rött på rött | tekopp | vakt i björnskinnsmössa framför en låg häck med rosor | mössan hoppar | 92 kB | i spelet från version 27, omritad i 32 |
| USA | mörkrött, marinblått, vitt | rödvitrandigt band på marinblått | hamburgare | Frihetsgudinnan med hamnens vågor nedanför | hon vinkar med facklan | 93 kB | i spelet från version 27, omritad i 32 |
| Tyskland | svart, guldgult, rött | band i svart, rött och guld på guldgult | kringla | ölsejdel med tennlock | locket slår upp | 96 kB | i spelet från version 27, omritad i 32 |
| Italien | mörkgrönt, vitt, rött | band i grönt, vitt och rött på vitt | pizzabit | lutande tornet i Pisa | tornet rätar upp sig | 95 kB | i spelet från version 27, omritad i 32 |
| Frankrike | blått, ljusblått, vitt, rött | band i blått, vitt och rött på ljusblått | croissant | Eiffeltornet | fyrverkeri tänds | 128 kB | i spelet från version 28, omritad i 32 |

Fälten hittills: fem blå, två svarta, två mörkröda och två mörkgröna. Låt nästa land få en annan färg om landets färger tillåter det.

**Vad omritningen i version 32 lärde oss** (Joel: "granska, förbättra, upprepa 3 gånger"): det som gjorde mest skillnad var inte fler detaljer utan djup. En mjuk rundning av figuren, en skugga mot fältet, ett band med glans och en emalj som är mörkare in mot listerna lyfte alla elva på en gång. Därefter handlade varje varv om att ta bort det som störde: för starka penseldrag, för många vågor, tråd runt gräs. Granska i två storlekar varje varv. I telefonens storlek syns om det är tydligt, i fem gångers förstoring syns varför det inte är det. Och jämför med Joels tidigare ord innan något byts: hästens man skulle vara randig, det stod redan i den här guiden.

**Vad Storbritannien, USA, Tyskland, Italien och Frankrike lärde oss:** ta det mest självklara motivet direkt. Luftballongen, gökuret och citronerna i första kortet byttes alla mot något folk ser på en sekund. Fem länder går att rita i ett svep när `malad` gör grovjobbet. Rita klart alla, lägg dem bredvid de gamla och rita om det svagaste, i stället för att putsa färdigt ett i taget. Prova rörelsen och alla frågor i en kopia av appen innan Joel får se något. Och håll kanten enkel: alla fem ritades först med blommor och småsaker i kanten, och alla fem fick göras om. Tanken bakom var fin, men den syntes inte. Med bandet är kanten dessutom det snabbaste på hela plaketten, en rad med färger. När de sex äldre länderna fick samma band syntes det direkt att alla elva hör ihop.

**Vad Frankrikes frågor lärde oss:** när plaketten redan är godkänd tar frågorna nästan all tid, och det mesta av den går åt till källorna. Leta därför fakta först och skriv sedan, inte tvärtom. Några kända historier om Frankrike föll för att ingen läsbar källa bar dem, bland annat den om den hyrda fjortonde middagsgästen. En fråga har bara en källa, så ledtrådarna i en ledtrådsfråga måste gå att styrka på samma sida. Och skriver man ett helt land på en gång hamnar för mycket under samma ämnestagg: dela upp historia i flera (kungarna, revolutionen, Paris) så att spelet får något att välja på.

**Vad putsningen i version 24 lärde oss:** lägg alla länder bredvid varandra i telefonens storlek innan Joel får se något. Svagheter som inte syns när man tittar på ett land i taget syns direkt då. En ny version ska alltid jämföras med den gamla: Finlands första nya blad såg ut som lönn och var sämre än de som redan satt där.

**Vad Australien, Finland och Israel lärde oss:** tre länder går att rita i samma varv när korten är godkända. Titta på figuren i 150 pixlars bredd tidigt, för det är där en vihta blir ett träd. Är jag själv osäker på en detalj ska den ritas om innan Joel får se den, inte nämnas som en brasklapp. Hörnen är 30 pixlar: välj den vy av saken som går att känna igen på formen och två färger. Ett föremål (hus, ljusstake) går fortare än ett djur, eftersom ingen hållning behöver stämma.

**Vad bygget i spelet lärde oss:** mät på riktiga frågor, inte på teckenantal. Ledtrådar och "ordna" tar mest plats, inte långa frågor. Figuren gör mest nytta på svarsskärmen, där den rör sig utan att någon behöver vänta.

**Vad Japan lärde oss:** ett land som börjar med de självklara färgerna, en leksak eller prydnad som symbol och en självklar rörelse går att rita på två omgångar. Glada slutna ögon är alltid trygga på en prydnad. En stor yta i vitt behöver nästan ingen skugga, annars ser den smutsig ut. Skriv inga tecken på språk vi inte kan läsa. Det första försöket i 3D är borttaget.

**Vad Nya Zeeland lärde oss:** fråga om motivet först. Stil och form måste vara bestämda för alla länder innan nästa land börjar. En ritad plakett väger ungefär en sjättedel av 3D-versionen (694 kB) och går att rita om på en halv minut i stället för elva.

**Vad Sverige lärde oss:** utgå från de färger folk väntar sig, och låt symbolen få bryta av. Fältet och skylten får ha landets färg. Hela landet ritades på två omgångar eftersom motivkortet och verktyget redan fanns.

3D-verkstaden finns kvar i historiken, commit `c738045`.
