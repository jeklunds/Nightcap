# Granskning steg 1: befintliga frågor

Alla frågor i spelet är genomlästa: basspelet, Oceanic, de fyra pilotkulturerna (Sverige, Australien, Finland, Israel) och översiktligt de dolda (Tyskland, USA, Italien).

## Sammanfattning

- **Fel svar:** 1 (Pluto har större yta än Ryssland, svaret var omvänt). Dessutom 15 mindre faktafel eller inaktuella uppgifter rättade (t.ex. myggor på Island sedan 2025, Pepper X starkaste chili sedan 2023, Eurovision 2026, folkmängder, Kristina var fem år, Stockholm hade OS-ridningen 1956).
- **Dubbletter och för lika frågor:** 58 frågor bytta mot nya. Bland annat fanns "11 Oscar"-rekordet fyra gånger, Björn Borg tre gånger, chili-ordningen tre gånger, geparden fyra gånger, och i Israel-paketet handlade 18 av 54 frågor om högtider (sex om chanukka). Nu är det 9 högtidsfrågor i Israel-paketet, resten är mat, språk, natur, platser, musik och vardag.
- **Politik:** 6 frågor bytta (statsministrar och premiärministrar, Palme-mordet, Israels grundande).
- **Svårighet:** 25 frågor fick ny nivå, mest nedåt där svaret gick att lista ut eller var allmänt känt.
- **Fun facts:** nu har alla 505 basfrågor och alla frågor i Sverige, Australien, Finland, Israel och Oceanic en fun fact. Basspelets fun facts kom till stor del från ett tidigare påbörjat arbete och är granskade här; 30 rättades eller byttes för att de upprepade svaret, avslöjade en annan fråga eller var fel. De dolda paketen (DE, US, IT) har inte fått nya fun facts.
- **Borttagna:** 4 frågor (2 dubbletter i dolda paket, 1 dubblett i basspelet, Palme-mordet).

## Hur det kontrollerades

Varje svar är kontrollerat mot min egen kunskap, och allt som kunde ha ändrats eller som jag var osäker på är kollat mot webbkällor, till exempel: NASA:s Pluto-data (radie 1 188 km), NPR om myggor på Island (okt 2025), Eurovision 2026 (Bulgarien vann), Naturvårdsverket om björnstammen (ca 2 450 hösten 2023) och MLA om Australiens fårstam (ca 79 miljoner 2024). Frågor där källorna inte är överens har skrivits om så att svaret är säkert (t.ex. "Sydney eller Melbourne störst?" blev "vilka två städer tävlar om att vara störst?").

**Kvarstående osäkerhet:** några siffror är uppskattningar som varierar mellan källor (antal kängurur, öar i Stockholms skärgård, sjöar i Sverige och Finland). Där är marginalen i gissa-siffran-frågan bred nog att täcka källornas spann.

## Alla ändringar

Formatet: `[nr] typ/kategori/svårighet Fråga | svar` och sist fun fact (F:). Typ: c = vanlig eller jämför, o = ordna, n = gissa siffran. Numret är frågans plats i filen före ändringen.

### base.js

- Svårighet: Lajka är välkänd, 3 -> 2.
  - Före: [23] c/hist/d3 Vad hette det första djuret i omloppsbana runt jorden? | A: Lajka | W: Belka; Ham; Félicette || F: Lajka sköts upp med Sputnik 2 i november 1957, bara en månad efter Sputnik 1.
  - Efter: [23] c/hist/d2 Vad hette det första djuret i omloppsbana runt jorden? | A: Lajka | W: Belka; Ham; Félicette || F: Lajka sköts upp med Sputnik 2 i november 1957, bara en månad efter Sputnik 1.
- Fun fact: hela huden förnyas inte, bara det yttersta lagret.
  - Före: [26] c/sci/d2 Vilket är kroppens största organ? | A: Huden | W: Levern; Lungorna; Hjärnan || F: Huden förnyas helt ungefär var månad.
  - Efter: [26] c/sci/d2 Vilket är kroppens största organ? | A: Huden | W: Levern; Lungorna; Hjärnan || F: Det yttersta hudlagret byts ut ungefär en gång i månaden. Mycket av dammet hemma är gammal hud.
- Svårighet: Lego/Danmark kan de flesta, 2 -> 1.
  - Före: [41] c/tech/d2 Vilket land kommer Lego från? | A: Danmark | W: Sverige; Tyskland; Nederländerna || F: Lego kommer från danskans ”leg godt”, alltså ”lek bra”.
  - Efter: [41] c/tech/d1 Vilket land kommer Lego från? | A: Danmark | W: Sverige; Tyskland; Nederländerna || F: Lego kommer från danskans ”leg godt”, alltså ”lek bra”.
- Fun fact upprepade bara svaret, bytt till en riktig kuriosa.
  - Före: [59] o/nat/d2 Ordna efter hur länge de brukar leva, kortast först | Dagslända (vuxen) (ca 1 dag) < Hamster (2–3 år) < Hund (10–13 år) < Grönlandsval (200+ år) || F: En grönlandsval kan bli över 200 år gammal.
  - Efter: [59] o/nat/d2 Ordna efter hur länge de brukar leva, kortast först | Dagslända (vuxen) (ca 1 dag) < Hamster (2–3 år) < Hund (10–13 år) < Grönlandsval (200+ år) || F: En grönlandsval som fångades 2007 hade en harpunspets från 1880-talet kvar i späcket.
- Fakta: Stockholm var värd för ridsporten även 1956, så "senast" var fel. Ordningen är densamma.
  - Före: [61] o/sport/d2 Ordna städerna efter när de senast var värd för sommar-OS, tidigast först | Stockholm (1912) < Moskva (1980) < Sydney (2000) < Paris (2024) || F: Många länder bojkottade OS i Moskva 1980.
  - Efter: [61] o/sport/d2 Ordna städerna efter när de senast var värd för sommar-OS, tidigast först | Stockholm (1912 (och ridsporten 1956)) < Moskva (1980) < Sydney (2000) < Paris (2024) || F: Många länder bojkottade OS i Moskva 1980.
- Fakta: myggor hittades på Island i oktober 2025 (NPR).
  - Före: [62] o/geo/d1 Ordna länderna, minst invånare först | Island (0,4 miljoner) < Norge (5,6 miljoner) < Sverige (10,6 miljoner) < Tyskland (84 miljoner) || F: Island har inga myggor.
  - Efter: [62] o/geo/d1 Ordna länderna, minst invånare först | Island (0,4 miljoner) < Norge (5,6 miljoner) < Sverige (10,6 miljoner) < Tyskland (84 miljoner) || F: Island var länge ett av få myggfria länder, men hösten 2025 hittades de första myggorna där.
- Dubblett: frågan om pianots 88 tangenter fanns redan som vanlig fråga. Bytt till antal strängar.
  - Före: [68] n/music/d2 Hur många tangenter har ett vanligt piano? | A: 88 ±6 tangenter || F: Pianots tangenter går från lägsta A till högsta C.
  - Efter: [68] n/music/d3 Ungefär hur många strängar har en flygel? | A: 230 ±30 strängar || F: De flesta tangenter slår an två eller tre strängar samtidigt, därför är strängarna så många fler än tangenterna.
- Svårighet: går att räkna ut (24 x 3 600), 3 -> 2.
  - Före: [89] n/sci/d3 Hur många sekunder är ett dygn? | A: 86400 ±5000 sekunder || F: Ibland läggs en skottsekund till för att klockorna ska hänga med jordens rotation.
  - Efter: [89] n/sci/d2 Hur många sekunder är ett dygn? | A: 86400 ±5000 sekunder || F: Ibland läggs en skottsekund till för att klockorna ska hänga med jordens rotation.

### base-compare.js

- Dubblett av "Europas längsta flod: Volga" i base-world.js. Bytt till Mekong mot Ganges.
  - Före: [1] c/geo/d3 Vilken flod är längst? | A: Volga (ca 3 530 km) vs Donau (ca 2 850 km) || F: Volga är Europas längsta flod.
  - Efter: [1] c/geo/d2 Vilken flod är längst? | A: Mekong (ca 4 900 km) vs Ganges (ca 2 500 km) || F: Mekong rinner genom sex länder, från Tibet till Vietnam.
- Fakta: Nigerias folkmängd uppdaterad (ca 230 miljoner). Fun fact upprepade en annan fråga.
  - Före: [3] c/geo/d3 Vilket land har flest invånare? | A: Nigeria (ca 220 miljoner) vs Ryssland (ca 144 miljoner) || F: Nigeria är Afrikas folkrikaste land.
  - Efter: [3] c/geo/d3 Vilket land har flest invånare? | A: Nigeria (ca 230 miljoner) vs Ryssland (ca 144 miljoner) || F: Nigerias filmindustri, Nollywood, gör fler filmer per år än Hollywood.
- Fun fact precisering: en femtedel av det flytande ytsötvattnet.
  - Före: [5] c/geo/d3 Vilken sjö är djupast? | A: Bajkalsjön (1 642 m) vs Tanganyikasjön (1 470 m) || F: Bajkal rymmer ungefär en femtedel av jordens sötvatten.
  - Efter: [5] c/geo/d3 Vilken sjö är djupast? | A: Bajkalsjön (1 642 m) vs Tanganyikasjön (1 470 m) || F: Bajkal rymmer ungefär en femtedel av allt flytande sötvatten på jordens yta.
- Svårighet: Kebnekaise kan de flesta svenskar, 3 -> 1. Fun fact om smältande is upprepade en annan frågas.
  - Före: [12] c/geo/d3 Vilket är Sveriges högsta berg? | A: Kebnekaise (ca 2 096 m) vs Sarektjåkko (2 089 m) || F: Kebnekaises topp av is smälter, så höjden skiftar från år till år.
  - Efter: [12] c/geo/d1 Vilket är Sveriges högsta berg? | A: Kebnekaise (ca 2 096 m) vs Sarektjåkko (2 089 m) || F: Namnet kommer från samiskans Giebnegáisi, ungefär ”kittelkrönet”.
- FEL SVAR: Pluto (radie 1 188 km enligt NASA/New Horizons 2015) har ca 17,7 miljoner km² yta, alltså mer än Ryssland. Svaret vänt.
  - Före: [17] c/geo/d3 Vilket har störst yta? | A: Ryssland (17,1 miljoner km²) vs Dvärgplaneten Pluto (16,7 miljoner km²) || F: Pluto är dessutom mindre än jordens måne.
  - Efter: [17] c/geo/d3 Vilket har störst yta? | A: Dvärgplaneten Pluto (ca 17,7 miljoner km²) vs Ryssland (17,1 miljoner km²) || F: Länge hette det att Ryssland var störst, men när rymdsonden New Horizons mätte Pluto 2015 visade den sig vara lite större än man trott.
- Fun fact var bara en ordförklaring, bytt.
  - Före: [26] c/nat/d2 Vilket djur är tyngst? | A: Vit noshörning (ca 2 300 kg) vs Flodhäst (ca 1 500 kg) || F: Flodhäst kommer från grekiskans ”flodhäst”. Hippopotamus betyder just det.
  - Efter: [26] c/nat/d2 Vilket djur är tyngst? | A: Vit noshörning (ca 2 300 kg) vs Flodhäst (ca 1 500 kg) || F: Flodhästen kan inte simma. Den går eller studsar fram längs botten.
- Svårighet 1 -> 2 (många tror bly är tyngst).
  - Före: [36] c/sci/d1 Vilket är tyngst per kubikcentimeter? | A: Guld (19,3 g/cm³) vs Bly (11,3 g/cm³) || F: Volfram är nästan lika tungt som guld, så det har använts för att förfalska guldtackor.
  - Efter: [36] c/sci/d2 Vilket är tyngst per kubikcentimeter? | A: Guld (19,3 g/cm³) vs Bly (11,3 g/cm³) || F: Volfram är nästan lika tungt som guld, så det har använts för att förfalska guldtackor.
- Fun fact skärpt till något som går att belägga.
  - Före: [44] c/hist/d3 Vem föddes först? | A: Isaac Newton (1643) vs Johann Sebastian Bach (1685) || F: Newton la minst lika mycket tid på alkemi som på fysik.
  - Efter: [44] c/hist/d3 Vem föddes först? | A: Isaac Newton (1643) vs Johann Sebastian Bach (1685) || F: Newton skrev över en miljon ord om alkemi, mer än om fysik.
- Dubblett av "flest fotbolls-VM: Brasilien" i base.js. Bytt till Tyskland mot Argentina.
  - Före: [49] c/sport/d1 Vilket landslag har flest VM-guld i fotboll? | A: Brasilien (5) vs Tyskland (4) || F: Tyskland slog Brasilien med 7–1 i VM-semifinalen 2014.
  - Efter: [49] c/sport/d2 Vilket landslag har flest VM-guld i fotboll? | A: Tyskland (4) vs Argentina (3) || F: Argentina tog sitt tredje guld 2022 efter straffar mot Frankrike i finalen.
- Fun fact: I Wanna Be Your Man var en tidig hit men inte deras "första stora".
  - Före: [54] c/music/d2 Vilket band bildades först? | A: The Beatles (1960) vs The Rolling Stones (1962) || F: Rolling Stones första stora hit var en låt som Lennon och McCartney skrev åt dem.
  - Efter: [54] c/music/d2 Vilket band bildades först? | A: The Beatles (1960) vs The Rolling Stones (1962) || F: Rolling Stones fick en tidig hit med I Wanna Be Your Man, skriven av Lennon och McCartney.
- Fakta: Pepper X tog rekordet 2023.
  - Före: [57] c/food/d2 Vilket är starkast? | A: Carolina Reaper (ca 2 200 000 SHU) vs Habanero (ca 350 000 SHU) || F: Carolina Reaper fick världsrekord som världens starkaste chili 2013.
  - Efter: [57] c/food/d2 Vilket är starkast? | A: Carolina Reaper (ca 2 200 000 SHU) vs Habanero (ca 350 000 SHU) || F: Carolina Reaper var världens starkaste chili från 2013, tills Pepper X tog över rekordet 2023.
- Värden saknades. Fun fact upprepade en annan frågas.
  - Före: [59] c/food/d2 Vilken krydda är dyrast per kilo? | A: Saffran () vs Vanilj () || F: Saffran plockas för hand, och varje krokus ger bara tre trådar.
  - Efter: [59] c/food/d2 Vilken krydda är dyrast per kilo? | A: Saffran (flera tusen dollar per kilo) vs Vanilj (några hundra dollar per kilo) || F: Vanilj är tvåa på listan, eftersom varje vaniljblomma oftast måste pollineras för hand.
- **Borttagen** Dubblett av "svenska alfabetet har 29 bokstäver" i base-world.js.
  - Före: [64] c/lang/d1 Vilket alfabet har flest bokstäver? | A: Svenska (29) vs Engelska (26) || F: Svenskan har tre extra bokstäver: å, ä och ö.

### base-culture.js

- Svårighet 3 -> 2.
  - Före: [9] c/food/d3 Vilket ämne gör chili stark? | A: Capsaicin | W: Koffein; Gluten; Kinin || F: Mjölk hjälper bättre än vatten mot chilihettan.
  - Efter: [9] c/food/d2 Vilket ämne gör chili stark? | A: Capsaicin | W: Koffein; Gluten; Kinin || F: Mjölk hjälper bättre än vatten mot chilihettan.
- Fun fact: semlor säljs ofta redan från jul, inte först i januari.
  - Före: [10] o/food/d1 Ordna efter när man äter det under året i Sverige | Semla (februari) < Påskägg (påsk) < Kräftor (augusti) < Lussekatt (december) || F: Semlan hör ihop med fettisdagen, men säljs numera redan från januari.
  - Efter: [10] o/food/d1 Ordna efter när man äter det under året i Sverige | Semla (februari) < Påskägg (påsk) < Kräftor (augusti) < Lussekatt (december) || F: Semlan hör ihop med fettisdagen, men i dag säljs den ofta redan direkt efter jul.
- Fun fact upprepade en annan frågas (Toy Story först).
  - Före: [28] o/film/d2 Ordna Pixarfilmerna, äldst först | Toy Story (1995) < Hitta Nemo (2003) < Upp (2009) < Insidan ut (2015) || F: Toy Story var den första långfilmen som var helt datoranimerad.
  - Efter: [28] o/film/d2 Ordna Pixarfilmerna, äldst först | Toy Story (1995) < Hitta Nemo (2003) < Upp (2009) < Insidan ut (2015) || F: Upp börjar med en nästan tyst sekvens som visar ett helt liv tillsammans på fyra minuter.
- Fun fact upprepade bara svaret.
  - Före: [75] o/misc/d2 Ordna bröllopsdagarna, tidigast först | Pappersbröllop (1 år) < Silverbröllop (25 år) < Guldbröllop (50 år) < Diamantbröllop (60 år) || F: Pappersbröllop är redan efter ett år.
  - Efter: [75] o/misc/d2 Ordna bröllopsdagarna, tidigast först | Pappersbröllop (1 år) < Silverbröllop (25 år) < Guldbröllop (50 år) < Diamantbröllop (60 år) || F: Tanken är att äktenskapet blir starkare och mer värdefullt med åren, från skört papper till hårda diamanter.
- Svårighet: går att räkna ut (365 x 24), 3 -> 2.
  - Före: [77] n/misc/d3 Hur många timmar har ett vanligt år? | A: 8760 ±300 timmar || F: Ett skottår har 8 784 timmar.
  - Efter: [77] n/misc/d2 Hur många timmar har ett vanligt år? | A: 8760 ±300 timmar || F: Ett skottår har 8 784 timmar.

### base-extra.js

- Fun fact upprepade en annan frågas (hangul).
  - Före: [8] o/lang/d3 Ordna skriftsystemen efter ålder, äldst först | Kilskrift (ca 3400 f.Kr.) < Grekiska alfabetet (ca 800 f.Kr.) < Runor (ca 150 e.Kr.) < Hangul (1443) || F: Hangul skapades 1443 på kung Sejongs order.
  - Efter: [8] o/lang/d3 Ordna skriftsystemen efter ålder, äldst först | Kilskrift (ca 3400 f.Kr.) < Grekiska alfabetet (ca 800 f.Kr.) < Runor (ca 150 e.Kr.) < Hangul (1443) || F: Kilskrift skrevs genom att trycka ett vasst vassrör i mjuk lera.
- Dubblett av araknofobi-frågan i base.js. Bytt till akrofobi.
  - Före: [9] c/misc/d1 Vad kallas rädslan för spindlar? | A: Arachnofobi | W: Klaustrofobi; Agorafobi; Akrofobi || F: Ordet kommer från grekiskans arachne, som betyder spindel.
  - Efter: [9] c/misc/d2 Vad är man rädd för om man har akrofobi? | A: Höjder | W: Vatten; Små utrymmen; Folkmassor || F: Akro kommer från grekiskans ord för topp, samma som i akrobat.
- Fun fact: månaden döptes om efter Caesars död (44 f.Kr.), inte av honom själv.
  - Före: [13] c/misc/d1 Vilken månad är uppkallad efter Julius Caesar? | A: Juli | W: Juni; Augusti; Maj || F: Juli hette först Quintilis, den femte månaden i den gamla romerska kalendern. Caesar fick den döpt om.
  - Efter: [13] c/misc/d1 Vilken månad är uppkallad efter Julius Caesar? | A: Juli | W: Juni; Augusti; Maj || F: Juli hette först Quintilis, ”den femte”, och döptes om efter Caesar året då han mördades.
- Dubblett av "52 kort" i base-culture.js. Bytt till tarotlek.
  - Före: [16] n/misc/d1 Hur många kort finns i en vanlig kortlek, utan jokrar? | A: 52 ±0 kort || F: Våra spelkort med hjärter, ruter, klöver och spader kommer från Frankrike på 1400-talet.
  - Efter: [16] n/misc/d3 Hur många kort finns i en tarotlek? | A: 78 ±6 kort || F: Tarotkort användes först till ett vanligt kortspel i Italien på 1400-talet, inte till spådomar.
- Dubblett: ABBA/Waterloo fanns redan två gånger. Bytt till Roxette.
  - Före: [21] c/music/d1 Vilken svensk grupp vann Eurovision Song Contest 1974 med „Waterloo”? | A: ABBA | W: Roxette; Europe; Secret Service || F: ABBA är en förkortning av förnamnen: Agnetha, Björn, Benny och Anni-Frid.
  - Efter: [21] c/music/d1 Vilken svensk duo hade hits med ”The Look” och ”It Must Have Been Love”? | A: Roxette | W: Ace of Base; The Cardigans; Alcazar || F: It Must Have Been Love skrevs först som en jullåt 1987 och blev världshit tre år senare tack vare filmen Pretty Woman.
- För lik frågan om Bob Marley/Jamaica. Bytt till tango.
  - Före: [27] c/music/d1 Vilket land är reggaens hemland? | A: Jamaica | W: Kuba; Brasilien; Trinidad || F: Unesco satte upp reggaen på kulturarvslistan 2018.
  - Efter: [27] c/music/d1 Vilket land räknas som tangons hemland? | A: Argentina | W: Spanien; Brasilien; Kuba || F: Tangon växte fram i hamnkvarteren i Buenos Aires och Montevideo i slutet av 1800-talet.
- Uppdaterad till 2026 (Bulgarien vann 2026, Sverige har fortfarande 7).
  - Före: [28] n/music/d3 Hur många gånger har Sverige vunnit Eurovision Song Contest (till och med 2025)? | A: 7 ±1 gånger || F: Första vinsten var ABBA 1974, den senaste Loreen 2023.
  - Efter: [28] n/music/d3 Hur många gånger har Sverige vunnit Eurovision Song Contest (till och med 2026)? | A: 7 ±1 gånger || F: Första vinsten var ABBA 1974, den senaste Loreen 2023.
- Dubblett av Björn Borg-frågan i base-culture.js. Bytt till OS-bassäng.
  - Före: [39] n/sport/d3 Hur många Wimbledon-titlar i rad vann Björn Borg 1976–1980? | A: 5 ±0 titlar || F: Borg slutade som 26-åring.
  - Efter: [39] n/sport/d1 Hur lång är en simbassäng i OS? | A: 50 ±0 meter || F: En OS-bassäng rymmer minst 2,5 miljoner liter vatten.
- Fyra frågor handlade om samma "11 Oscar"-rekord. Bytt till Parasit.
  - Före: [53] c/film/d3 Vilken film vann hela 11 Oscars år 2004, ett rekord den delar med två andra? | A: Sagan om konungens återkomst | W: Sagan om de två tornen; Harry Potter och De Vises Sten; Pirates of the Caribbean || F: Den vann alla elva Oscars den var nominerad för. Titanic och Ben-Hur har också 11.
  - Efter: [53] c/film/d2 Vilken film blev 2020 den första på ett annat språk än engelska att vinna Oscar för bästa film? | A: Parasit | W: Roma; Amelie från Montmartre; Tiger och drake || F: Den sydkoreanska filmen vann fyra Oscar samma kväll, bland annat bästa regi.
- För lik Simba-frågan. Bytt till Frost.
  - Före: [55] c/film/d1 Vad heter Simbas pappa i „Lejonkungen”? | A: Mufasa | W: Scar; Rafiki; Timon || F: Lejonkungen är lätt inspirerad av Shakespeares Hamlet.
  - Efter: [55] c/film/d1 Vad heter snögubben i Frost? | A: Olaf | W: Sven; Kristoff; Hans || F: Olaf älskar sommar, trots att han är gjord av snö.
- Fun fact: svenska namnet på Dopey är Toker.
  - Före: [58] n/film/d1 Hur många dvärgar bor med Snövit? | A: 7 ±0 dvärgar || F: Dopey är den enda dvärgen som aldrig talar.
  - Efter: [58] n/film/d1 Hur många dvärgar bor med Snövit? | A: 7 ±0 dvärgar || F: Toker är den enda av dvärgarna som aldrig säger något.
- Dubblett av "Titanic vann 11 Oscar". Bytt till Meryl Streep.
  - Före: [60] n/film/d3 Hur många Oscars vann „Titanic”? | A: 11 ±1 Oscars || F: Titanic delar rekordet 11 Oscars med Ben-Hur och Sagan om konungens återkomst.
  - Efter: [60] n/film/d3 Hur många gånger har Meryl Streep nominerats till Oscar? | A: 21 ±4 gånger || F: Hon har vunnit tre: för Kramer mot Kramer, Sophies val och Järnladyn.
- Svårighet 3 -> 2.
  - Före: [62] c/hist/d3 Vilken ö skickades Napoleon i exil till efter Waterloo 1815? | A: Sankt Helena | W: Elba; Korsika; Malta || F: Sankt Helena ligger mitt i Atlanten, så han kunde inte fly som han gjorde från Elba.
  - Efter: [62] c/hist/d2 Vilken ö skickades Napoleon i exil till efter Waterloo 1815? | A: Sankt Helena | W: Elba; Korsika; Malta || F: Sankt Helena ligger mitt i Atlanten, så han kunde inte fly som han gjorde från Elba.
- Dubblett av kustlinje-frågan i base-compare.js. Bytt till sjöar.
  - Före: [67] c/geo/d3 Vilket land har världens längsta kustlinje? | A: Kanada | W: Ryssland; Australien; Indonesien || F: Kustlinjen är över 200 000 kilometer, mer än fem varv runt jorden.
  - Efter: [67] c/geo/d2 Vilket land har flest sjöar? | A: Kanada | W: Finland; Sverige; Ryssland || F: Kanada har fler sjöar än resten av världen tillsammans.
- Dubblett av "Au = guld" i base.js. Bytt till Fe.
  - Före: [73] c/sci/d2 Vilken är guldets kemiska beteckning? | A: Au | W: Ag; Gd; Go || F: Au kommer från latinets aurum.
  - Efter: [73] c/sci/d2 Vilket grundämne har den kemiska beteckningen Fe? | A: Järn | W: Fluor; Fosfor; Bly || F: Fe kommer från latinets ferrum. Blod smakar järn för att det röda blodfärgämnet innehåller järn.
- Fun fact upprepade bara svaret.
  - Före: [83] o/nat/d2 Ordna djuren efter hur fort de kan röra sig, långsammast först | Snigel (0,05 km/h) < Människa som går (5 km/h) < Hare (ca 70 km/h) < Gepard (ca 100 km/h) || F: Haren kan springa över 60 km/h.
  - Efter: [83] o/nat/d2 Ordna djuren efter hur fort de kan röra sig, långsammast först | Snigel (0,05 km/h) < Människa som går (5 km/h) < Hare (ca 70 km/h) < Gepard (ca 100 km/h) || F: Harungar föds med päls och öppna ögon, till skillnad från kaninungar.
- Dubblett av saffransfrågan i base-compare.js. Bytt till kanel.
  - Före: [85] c/food/d2 Vilken krydda är världens dyraste? | A: Saffran | W: Vanilj; Kanel; Kardemumma || F: Saffran plockas för hand ur krokusblommor.
  - Efter: [85] c/food/d2 Vilken krydda kommer från barken på ett träd? | A: Kanel | W: Muskot; Kryddnejlika; Kardemumma || F: Kanelstänger är tunna bitar av innerbark som rullar ihop sig när de torkar.
- Fun fact upprepade bara svaret.
  - Före: [88] o/food/d1 Ordna måtten efter volym, minst först | Kryddmått (1 ml) < Tesked (5 ml) < Matsked (15 ml) < Deciliter (100 ml) || F: Ett kryddmått är bara 1 milliliter.
  - Efter: [88] o/food/d1 Ordna måtten efter volym, minst först | Kryddmått (1 ml) < Tesked (5 ml) < Matsked (15 ml) < Deciliter (100 ml) || F: Kryddmåttet finns nästan bara i svenska recept. Engelska kokböcker skriver hellre ”a pinch”, en nypa.
- Exakt dubblett av chili-ordningen i base-culture.js. Bytt till mjölkens fetthalt.
  - Före: [89] o/food/d3 Ordna chilisorterna efter hetta, mildast först | Paprika (0 Scoville) < Jalapeño (ca 5 000) < Habanero (ca 200 000) < Carolina Reaper (ca 1,6 miljoner) || F: Fåglar känner inte av capsaicin, så de sprider chilifrön utan att bry sig.
  - Efter: [89] o/food/d1 Ordna efter fetthalt, minst först | Lättmjölk (0,5 %) < Mellanmjölk (1,5 %) < Standardmjölk (3 %) < Vispgrädde (40 %) || F: Mjölk direkt från kon har ungefär fyra procent fett.
- Exakt dubblett av "största ö: Grönland" i base.js. Bytt till Europas största ö.
  - Före: [96] c/geo/d2 Vilken är världens största ö, om man inte räknar kontinenter? | A: Grönland | W: Nya Guinea; Borneo; Madagaskar || F: Grönland ligger i Nordamerika men tillhör Danmark.
  - Efter: [96] c/geo/d2 Vilken är Europas största ö? | A: Storbritannien | W: Island; Irland; Sicilien || F: Island är Europas näst största ö.

### base-more.js

- Fun fact upprepade bara ett av värdena.
  - Före: [7] o/lang/d3 Ordna språken efter antal modersmålstalare, flest först | Mandarin (ca 940 miljoner) < Spanska (ca 485 miljoner) < Engelska (ca 380 miljoner) < Hindi (ca 345 miljoner) || F: Hindi har ungefär 350 miljoner modersmålstalare.
  - Efter: [7] o/lang/d3 Ordna språken efter antal modersmålstalare, flest först | Mandarin (ca 940 miljoner) < Spanska (ca 485 miljoner) < Engelska (ca 380 miljoner) < Hindi (ca 345 miljoner) || F: Mexiko har fler spansktalande än Spanien.
- För lik Loreen-frågan i base-culture.js. Bytt till Europe.
  - Före: [9] c/music/d2 Vem vann Eurovision för Sverige 2012 med "Euphoria"? | A: Loreen | W: Zara Larsson; Robyn; Måns Zelmerlöw || F: Euphoria vann i Baku i Azerbajdzjan.
  - Efter: [9] c/music/d1 Vilket svenskt band slog igenom 1986 med ”The Final Countdown”? | A: Europe | W: Roxette; Ace of Base; Alcazar || F: Låten gick upp på förstaplatsen i 25 länder.
- Dubblett av nätfiske-frågan i base-extra.js. Bytt till ransomware.
  - Före: [22] c/tech/d1 Vad kallas det när man luras att lämna ut lösenord via falska mejl? | A: Nätfiske (phishing) | W: Spamning; Brandvägg; Kryptering || F: Banker brukar aldrig be om ditt lösenord via mejl.
  - Efter: [22] c/tech/d2 Vad kallas skadeprogram som låser dina filer och kräver lösensumma? | A: Ransomware (utpressningsprogram) | W: Brandvägg; Cookie; Webbläsare || F: Ett av de första kända utpressningsprogrammen spreds 1989 på disketter som skickades med vanlig post.
- Dubblett av iPhone-året i base-extra.js. Bytt till första webbsidan.
  - Före: [28] n/tech/d2 Vilket år lanserades den första iPhonen? | A: 2007 ±1  || F: Steve Jobs sa att den var tre produkter: en iPod, en telefon och en internetenhet.
  - Efter: [28] n/tech/d2 Vilket år publicerades den första webbsidan? | A: 1991 ±2  || F: Den skapades av Tim Berners-Lee på CERN och går fortfarande att besöka.
- Dubblett av YouTube-året i base-extra.js. Bytt till Wikipedia.
  - Före: [29] n/tech/d2 Vilket år lanserades YouTube? | A: 2005 ±1  || F: Grundarna hade tidigare jobbat på PayPal.
  - Efter: [29] n/tech/d2 Vilket år startade Wikipedia? | A: 2001 ±2  || F: Wikipedia finns i dag på över 300 språk, även på svenska sedan samma år.
- Fun fact var en hel annan fråga (Kleopatra/månlandningen) i base-compare.js.
  - Före: [32] c/hist/d1 Vilken egyptisk drottning är känd för sin relation med Julius Caesar och Marcus Antonius? | A: Kleopatra | W: Nefertiti; Hatshepsut; Isis || F: Kleopatra levde närmare månlandningen i tid än bygget av Cheopspyramiden.
  - Efter: [32] c/hist/d1 Vilken egyptisk drottning är känd för sin relation med Julius Caesar och Marcus Antonius? | A: Kleopatra | W: Nefertiti; Hatshepsut; Isis || F: Kleopatra sägs ha varit den första i sin grekiska kungasläkt som lärde sig egyptiska.
- Mot regeln "inga politiska frågor" (statsminister). Bytt till Selma Lagerlöf.
  - Före: [33] c/hist/d1 Vem blev Sveriges första kvinnliga statsminister? | A: Magdalena Andersson | W: Mona Sahlin; Anna Lindh; Maud Olofsson || F: Hon blev statsminister i november 2021, och avgick samma dag första gången efter att budgeten fallit.
  - Efter: [33] c/hist/d1 Vilken svensk blev 1909 den första kvinnan att få Nobelpriset i litteratur? | A: Selma Lagerlöf | W: Astrid Lindgren; Karin Boye; Edith Södergran || F: Hon blev också 1914 den första kvinnan i Svenska Akademien.
- Tredje frågan om samma "11 Oscar"-rekord. Bytt till Gandalf.
  - Före: [40] c/film/d3 Vilken fantasyfilm vann 11 Oscars år 2004, lika många som Titanic och Ben-Hur? | A: Sagan om konungens återkomst | W: Harry Potter och De Vises Sten; Narnia; Hobbit || F: Filmerna spelades in i Nya Zeeland, som blev Midgård.
  - Efter: [40] c/film/d2 Vem spelade trollkarlen Gandalf i Sagan om ringen-filmerna? | A: Ian McKellen | W: Christopher Lee; Patrick Stewart; Anthony Hopkins || F: Ian McKellen spelade också Magneto i X-Men-filmerna.
- Språkfel i fun fact.
  - Före: [41] c/film/d1 Vad heter trollkarlsskolan i Harry Potter? | A: Hogwarts | W: Beauxbatons; Durmstrang; Ilvermorny || F: Rowling har sagt att Hogwarts namn hon fick från en växt, hogwort, som hon sett på Kew Gardens.
  - Efter: [41] c/film/d1 Vad heter trollkarlsskolan i Harry Potter? | A: Hogwarts | W: Beauxbatons; Durmstrang; Ilvermorny || F: Rowling har berättat att namnet kommer från en växt, hogwort, som hon sett i Kew Gardens.
- Exakt dubblett av "8 Harry Potter-filmer" i base-extra.js. Bytt till Star Wars.
  - Före: [47] n/film/d1 Hur många Harry Potter-filmer finns det? | A: 8 ±0 filmer || F: Sista boken delades upp i två filmer.
  - Efter: [47] n/film/d2 Hur många filmer finns i Skywalker-sagan i Star Wars? | A: 9 ±1 filmer || F: Den sista, Skywalkers uppgång, kom 2019, 42 år efter den första.
- Ännu en "Titanic 11 Oscar". Bytt till Boyhood.
  - Före: [48] n/film/d3 Hur många Oscars vann Titanic? | A: 11 ±1 Oscars || F: Cameron ropade ”I’m the king of the world!” när han tog emot Oscar för regi.
  - Efter: [48] n/film/d3 Hur många år tog det att spela in filmen Boyhood, där skådespelarna åldras på riktigt? | A: 12 ±2 år || F: Regissören Richard Linklater samlade skådespelarna några dagar om året under tolv år.
- Tredje chili-ordningen. Bytt till vikt på frukt och ägg.
  - Före: [55] o/food/d2 Ordna efter hur starka de är, svagast först | Paprika (0 SHU) < Jalapeño (ca 5 000 SHU) < Cayenne (ca 40 000 SHU) < Habanero (ca 200 000 SHU) || F: Rökt och torkad jalapeño kallas chipotle.
  - Efter: [55] o/food/d1 Ordna efter vikt, lättast först | Hönsägg (ca 60 g) < Apelsin (ca 150 g) < Ananas (ca 1 kg) < Vattenmelon (ca 5 kg) || F: Den tyngsta vattenmelon som vägts vägde över 150 kilo.
- Tredje Björn Borg-frågan. Bytt till Stefan Edberg.
  - Före: [57] c/sport/d2 Vilken svensk tennisspelare vann elva Grand Slam-titlar på 1970- och 80-talen? | A: Björn Borg | W: Stefan Edberg; Mats Wilander; Thomas Enqvist || F: Borg vann sex Roland Garros och fem Wimbledon.
  - Efter: [57] c/sport/d2 Vilken svensk tennisspelare var världsetta 1990 och vann sex Grand Slam-titlar? | A: Stefan Edberg | W: Mats Wilander; Björn Borg; Robin Söderling || F: Som junior vann Edberg alla fyra Grand Slam-turneringarna samma år, 1983.
- Dubblett av Phelps-frågan i base-compare.js. Bytt till Sarah Sjöström.
  - Före: [58] c/sport/d2 Vem har vunnit flest OS-guld genom tiderna? | A: Michael Phelps | W: Usain Bolt; Carl Lewis; Mark Spitz || F: Phelps tog åtta guld vid OS i Peking 2008, rekord för ett enda OS.
  - Efter: [58] c/sport/d1 I vilken sport tävlar Sarah Sjöström? | A: Simning | W: Friidrott; Skidskytte; Golf || F: Hon tog sitt första OS-guld i Rio 2016, på 100 meter fjärilsim.
- Tredje "ordna efter antal spelare". Bytt till matchlängd.
  - Före: [60] o/sport/d2 Ordna sporterna efter antal spelare per lag på plan, flest först | Fotboll (11) < Handboll (7) < Volleyboll (6) < Basket (5) || F: Volleyboll uppfanns 1895 som ett lugnare alternativ till basket.
  - Efter: [60] o/sport/d2 Ordna efter hur lång en match är (ren speltid), kortast först | Basket (FIBA) (40 min) < Ishockey (60 min) < Rugby (80 min) < Fotboll (90 min) || F: En basketmatch i NBA är 48 minuter, åtta minuter längre än i Europa.
- Fjärde gepard-frågan. Bytt till tigern.
  - Före: [64] c/nat/d1 Vilket är det snabbaste landdjuret? | A: Geparden | W: Lejonet; Antilopen; Hästen || F: Geparden kan inte ryta, den spinner.
  - Efter: [64] c/nat/d1 Vilket är världens största kattdjur? | A: Tigern | W: Lejonet; Jaguaren; Leoparden || F: Inga två tigrar har likadana ränder, och även huden under pälsen är randig.
- Fun fact var en hel annan fråga (blåvalens tunga) i base.js.
  - Före: [65] c/nat/d1 Vilket är världens största däggdjur? | A: Blåvalen | W: Elefanten; Kaskeloten; Noshörningen || F: Blåvalens tunga kan väga lika mycket som en elefant.
  - Efter: [65] c/nat/d1 Vilket är världens största däggdjur? | A: Blåvalen | W: Elefanten; Kaskeloten; Noshörningen || F: En blåvals hjärta väger omkring 180 kilo.

### base-science.js

- Svårighet 3 -> 2.
  - Före: [8] c/sci/d3 Vilken av dessa färger har kortast våglängd? | A: Violett | W: Röd; Grön; Gul || F: Bortom violett finns ultraviolett, som vi inte ser men som ger solbränna.
  - Efter: [8] c/sci/d2 Vilken av dessa färger har kortast våglängd? | A: Violett | W: Röd; Grön; Gul || F: Bortom violett finns ultraviolett, som vi inte ser men som ger solbränna.
- Fun fact: en vanlig elspis når inte säkert 327 grader.
  - Före: [11] o/sci/d3 Ordna efter smältpunkt, lägst först | Kvicksilver (−39 °C) < Is (0 °C) < Bly (327 °C) < Järn (1 538 °C) || F: Bly smälter vid bara 327 grader, så man kan smälta det på en vanlig spis.
  - Efter: [11] o/sci/d3 Ordna efter smältpunkt, lägst först | Kvicksilver (−39 °C) < Is (0 °C) < Bly (327 °C) < Järn (1 538 °C) || F: Bly smälter vid bara 327 grader, så det går att smälta över en vanlig lägereld.
- Dubblett av ljusets hastighet i base-extra.js. Bytt till ljudets.
  - Före: [13] n/sci/d2 Hur fort färdas ljuset? | A: 300000 ±20000 km/s || F: Ingenting kan färdas snabbare än ljuset i vakuum.
  - Efter: [13] n/sci/d2 Hur fort färdas ljudet i luft? | A: 343 ±40 m/s || F: Därför kan man räkna sekunderna mellan blixt och knall: tre sekunder är ungefär en kilometer.
- Fakta: björnstammen är nu omkring 2 500 (Naturvårdsverket), inte 2 500–3 000.
  - Före: [20] c/nat/d1 Vilket är Sveriges största rovdjur? | A: Brunbjörnen | W: Vargen; Lodjuret; Järven || F: Det finns ungefär 2 500–3 000 björnar i Sverige.
  - Efter: [20] c/nat/d1 Vilket är Sveriges största rovdjur? | A: Brunbjörnen | W: Vargen; Lodjuret; Järven || F: Det finns omkring 2 500 björnar i Sverige, de flesta i norra halvan av landet.
- Fun fact upprepade bara svaret.
  - Före: [27] o/nat/d2 Ordna efter dräktighetstid, kortast först | Hamster (ca 16 dagar) < Katt (ca 9 veckor) < Människa (ca 9 månader) < Elefant (ca 22 månader) || F: Hamsterhonan är dräktig bara omkring 16 dagar.
  - Efter: [27] o/nat/d2 Ordna efter dräktighetstid, kortast först | Hamster (ca 16 dagar) < Katt (ca 9 veckor) < Människa (ca 9 månader) < Elefant (ca 22 månader) || F: En elefantunge kan stå upp inom en timme efter födseln.
- Fakta: Galápagospingvinen lever delvis norr om ekvatorn, så "alla på södra halvklotet" stämde inte.
  - Före: [29] n/nat/d3 Hur många arter av pingviner finns det? | A: 18 ±3 arter || F: Alla pingviner bor på södra halvklotet, och Galápagospingvinen till och med vid ekvatorn.
  - Efter: [29] n/nat/d3 Hur många arter av pingviner finns det? | A: 18 ±3 arter || F: Nästan alla pingviner bor på södra halvklotet. Galápagospingvinen lever vid ekvatorn och tar sig ibland norr om den.

### base-world.js

- Fun fact upprepade bara svaret.
  - Före: [8] c/geo/d3 Vilket land har flest pyramider? | A: Sudan | W: Egypten; Mexiko; Peru || F: Sudan har över 200 pyramider, fler än Egypten.
  - Efter: [8] c/geo/d3 Vilket land har flest pyramider? | A: Sudan | W: Egypten; Mexiko; Peru || F: De sudanesiska pyramiderna byggdes av kungarna i Kush och är mindre och brantare än de egyptiska.
- Fakta: Kristina var fem år (inte sex) när hon blev drottning 1632.
  - Före: [27] o/hist/d2 Ordna de svenska regenterna, tidigast först | Gustav Vasa (1523) < Drottning Kristina (1632) < Karl XII (1697) < Carl XVI Gustaf (1973) || F: Kristina blev drottning redan som sexåring.
  - Efter: [27] o/hist/d2 Ordna de svenska regenterna, tidigast först | Gustav Vasa (1523) < Drottning Kristina (1632) < Karl XII (1697) < Carl XVI Gustaf (1973) || F: Kristina blev drottning redan som femåring.
- Nästan dubblett av alfabets-ordningen i base-extra.js. Bytt till huvudstäder väst-öst.
  - Före: [44] o/lang/d3 Ordna efter antal bokstäver i alfabetet, minst först | Hawaiiska (13) < Engelska (26) < Svenska (29) < Ryska (33) || F: Hawaiiska har bara 13 bokstäver.
  - Efter: [44] o/geo/d2 Ordna de nordiska huvudstäderna från väst till öst | Reykjavik < Oslo < Köpenhamn < Helsingfors || F: Köpenhamn ligger längre österut än Oslo, men bara knappt två längdgrader.
- **Borttagen** Borttagen: mordet på Olof Palme är både politiskt och tungt, och passar inte tonen (hade heller ingen fun fact).
  - Före: [22] c/hist/d2 Vilket år mördades Olof Palme? | A: 1986 | W: 1982; 1989; 1976

### compare-more.js

- Fun fact upprepade bara svaret.
  - Före: [4] c/geo/d3 Vilket berg är högst? | A: Mount Kosciuszko (2 228 m) vs Kebnekaise (ca 2 096 m) || F: Australiens högsta berg är lägre än Sveriges.
  - Efter: [4] c/geo/d3 Vilket berg är högst? | A: Mount Kosciuszko (2 228 m) vs Kebnekaise (ca 2 096 m) || F: Berget är uppkallat efter den polske frihetshjälten Tadeusz Kościuszko.
- Fun fact: "Galgen" är inget svenskt namn på bron.
  - Före: [5] c/misc/d2 Vilket är äldst? | A: Sydney Harbour Bridge (invigdes 1932) vs Operahuset i Sydney (invigdes 1973) || F: Harbour Bridge kallas Galgen, eller på engelska The Coathanger.
  - Efter: [5] c/misc/d2 Vilket är äldst? | A: Sydney Harbour Bridge (invigdes 1932) vs Operahuset i Sydney (invigdes 1973) || F: Sydneyborna kallar bron The Coathanger, klädgalgen.
- Fakta: fårantalen uppdaterade (Australien ca 75 milj., Nya Zeeland ca 23 milj.).
  - Före: [7] c/nat/d2 Vilket land har flest får? | A: Australien (ca 70 miljoner) vs Nya Zeeland (ca 25 miljoner) || F: Nya Zeeland har fler får per person, men Australien har fler totalt.
  - Efter: [7] c/nat/d2 Vilket land har flest får? | A: Australien (ca 75 miljoner) vs Nya Zeeland (ca 23 miljoner) || F: Nya Zeeland har fler får per person, men Australien har fler totalt.
- Judisk högtid igen, och fun fact var samma som en egen Israel-fråga (äpplen i honung). Bytt till Jaffa mot Tel Aviv.
  - Före: [13] c/misc/d2 Vilken högtid kommer först i den judiska kalendern? | A: Rosh Hashana (judiskt nyår) vs Hanukka (på vintern) || F: På Rosh Hashana äter man äpplen doppade i honung för ett sött nytt år.
  - Efter: [13] c/misc/d2 Vilket är äldst? | A: Jaffa (över 3 000 år) vs Tel Aviv (grundat 1909) || F: Tel Aviv betyder ”vårens kulle”.
- Fakta: folkmängd uppdaterad. Fun fact bytt från ett politiskt årtal.
  - Före: [14] c/geo/d3 Vilket land har flest invånare? | A: Sverige (ca 10,5 miljoner) vs Israel (ca 9,9 miljoner) || F: Israel grundades 1948.
  - Efter: [14] c/geo/d3 Vilket land har flest invånare? | A: Sverige (ca 10,6 miljoner) vs Israel (ca 10,1 miljoner) || F: Till ytan är Sverige ändå ungefär tjugo gånger större.
- Judisk högtid igen. Bytt till Danmark mot Israel till ytan.
  - Före: [15] c/misc/d3 Vilken högtid varar längst? | A: Hanukka (8 dagar) vs Pesach (i Israel) (7 dagar) || F: Hanukkiahn, ljusstaken, har nio armar: åtta plus en hjälpljus.
  - Efter: [15] c/misc/d2 Vilket land är störst till ytan? | A: Danmark (ca 43 000 km²) vs Israel (ca 22 000 km²) || F: Från norr till söder är Israel ungefär 470 kilometer, ungefär som bilvägen Stockholm–Göteborg.
- Fun fact (188 000 sjöar) blev svaret på en egen Finland-fråga.
  - Före: [8] c/geo/d3 Vilket land har störst yta? | A: Finland (338 000 km²) vs Italien (301 000 km²) || F: Finland har omkring 188 000 sjöar.
  - Efter: [8] c/geo/d3 Vilket land har störst yta? | A: Finland (338 000 km²) vs Italien (301 000 km²) || F: Finland är ändå ett av Europas glesast befolkade länder.

### culture-se.js

- Svårighet 3 -> 2.
  - Före: [1] c/food/d3 Vad firar svenskar den 4 oktober? | A: Kanelbullens dag | W: Semlans dag; Våffeldagen; Lussekattens dag
  - Efter: [1] c/food/d2 Vad firar svenskar den 4 oktober? | A: Kanelbullens dag | W: Semlans dag; Våffeldagen; Lussekattens dag || F: Dagen hittades på 1999 av Hembakningsrådet för att fira rådets 40-årsjubileum.
- Svårighet: svaret står nästan i frågan, 3 -> 1.
  - Före: [3] c/music/d3 Vilken sång hoppar man som grodor till på midsommar? | A: Små grodorna | W: Imse vimse spindel; Bä bä vita lamm; Gubben Noak
  - Efter: [3] c/music/d1 Vilken sång hoppar man som grodor till på midsommar? | A: Små grodorna | W: Imse vimse spindel; Bä bä vita lamm; Gubben Noak || F: Dansen går ut på att hoppa som grodor runt stången, och vuxna gör det lika ivrigt som barnen.
- Svårighet 2 -> 1.
  - Före: [9] c/food/d2 Vad heter den svenska julbuffén? | A: Julbord | W: Kräftskiva; Gåsmiddag; Tårtkalas
  - Efter: [9] c/food/d1 Vad heter den svenska julbuffén? | A: Julbord | W: Kräftskiva; Gåsmiddag; Tårtkalas || F: Julbordet äts gärna i omgångar: sill först, sedan kallskuret och sist varmrätter.
- Svårighet 3 -> 2.
  - Före: [10] c/food/d3 Vilken månad har svenskar traditionellt kräftskiva? | A: Augusti | W: Juni; December; April
  - Efter: [10] c/food/d2 Vilken månad har svenskar traditionellt kräftskiva? | A: Augusti | W: Juni; December; April || F: Förr var det förbjudet att fiska kräftor före augusti, därför blev premiären en fest.
- Fun fact justerad.
  - Före: [25] c/food/d2 Vilken dag äter svenska barn traditionellt godis från lösvikt? | A: Lördag | W: Måndag; Onsdag; Torsdag || F: Det kallas lördagsgodis.
  - Efter: [25] c/food/d2 Vilken dag äter svenska barn traditionellt godis från lösvikt? | A: Lördag | W: Måndag; Onsdag; Torsdag || F: Det kallas lördagsgodis och började som ett råd från tandläkare på 1950-talet.
- Dubblett av allemansrätten (fråga 6). Bytt till semla.
  - Före: [26] c/misc/d2 Vad kallas den svenska rätten att slå upp tält nästan var som helst i naturen? | A: Allemansrätten | W: Tältlagen; Skogsfriden; Campingrätten
  - Efter: [26] c/misc/d1 Vad är en semla? | A: En vetebulle med mandelmassa och vispgrädde | W: En sorts sill; En grillad korv; En julkola || F: Kung Adolf Fredrik sägs ha dött 1771 efter en jättemiddag som avslutades med semlor.
- Svårighet 3 -> 2.
  - Före: [27] c/geo/d3 Vilken är Sveriges tredje största stad? | A: Malmö | W: Uppsala; Västerås; Örebro
  - Efter: [27] c/geo/d2 Vilken är Sveriges tredje största stad? | A: Malmö | W: Uppsala; Västerås; Örebro || F: Malmö är förbundet med Köpenhamn via Öresundsbron.
- Svårighet: H&M är världskänt, 3 -> 2.
  - Före: [28] c/misc/d3 Vilket svenskt klädföretag grundades 1947 i Västerås? | A: H&M | W: Lindex; KappAhl; Gina Tricot
  - Efter: [28] c/misc/d2 Vilket svenskt klädföretag grundades 1947 i Västerås? | A: H&M | W: Lindex; KappAhl; Gina Tricot || F: Butiken hette först Hennes och sålde bara damkläder. Mauritz kom till 1968.
- Dubblett av Minecraft-frågan (23). Bytt till King/Candy Crush.
  - Före: [29] c/tech/d3 Vem skapade spelet Minecraft? | A: Markus "Notch" Persson | W: Daniel Ek; Niklas Zennström; Ingvar Kamprad
  - Efter: [29] c/tech/d3 Vad heter det svenska spelbolaget bakom Candy Crush? | A: King | W: Mojang; DICE; Paradox || F: King köptes 2016 av Activision Blizzard för 5,9 miljarder dollar.
- Dubblett: ABBA 1974 fanns redan två gånger i paketet. Bytt till antal sjöar.
  - Före: [43] n/music/d2 Vilket år vann ABBA Eurovision med Waterloo? | A: 1974 ±2 
  - Efter: [43] n/geo/d3 Ungefär hur många sjöar större än en hektar finns i Sverige? | A: 100000 ±25000 sjöar || F: Den största, Vänern, är så stor att man inte ser andra stranden.
- Fakta: folkmängd 10,6 miljoner.
  - Före: [46] n/geo/d2 Hur många invånare har Sverige? (i miljoner) | A: 10.5 ±1.5 miljoner
  - Efter: [46] n/geo/d2 Hur många invånare har Sverige? (i miljoner) | A: 10.6 ±1.5 miljoner || F: Nästan var fjärde svensk bor i Stockholms län.
- Dubblett: Vasa 1628 fanns redan i ordningsfrågan. Bytt till skärgårdens öar.
  - Före: [48] n/hist/d3 Vilket år sjönk regalskeppet Vasa på sin jungfruresa? | A: 1628 ±20 
  - Efter: [48] n/geo/d3 Ungefär hur många öar finns det i Stockholms skärgård? | A: 30000 ±8000 öar || F: Skärgården sträcker sig omkring 80 kilometer ut från stan.

### culture-au.js

- Svårighet: går att resonera ut från ordet, 3 -> 2.
  - Före: [4] c/food/d3 När får australiensare en "democracy sausage"? | A: När de röstar i ett val | W: När de betalar skatt; När de gifter sig; När de tar körkort
  - Efter: [4] c/food/d2 När får australiensare en "democracy sausage"? | A: När de röstar i ett val | W: När de betalar skatt; När de gifter sig; När de tar körkort || F: Röstning är obligatorisk i Australien, så kön till korvgrillen är lång.
- Tio slangfrågor i paketet. Den enklaste (G’day) bytt till landslagsfärgerna.
  - Före: [27] c/lang/d1 Vad betyder den australiska hälsningen "G’day"? | A: Hej, god dag | W: Tack; Hejdå; Skål
  - Efter: [27] c/lang/d2 Vilka färger tävlar Australiens idrottslandslag i? | A: Grönt och guld | W: Blått och vitt; Rött och vitt; Svart och vitt || F: Färgerna kommer från nationalblomman golden wattle, en akacia med gula blommor och gröna blad.
- Australiens första premiärminister går inte att resonera sig fram till för en utlänning. Bytt till Stora barriärrevet.
  - Före: [32] c/hist/d3 Vem var Australiens första premiärminister? | A: Edmund Barton | W: Robert Menzies; John Howard; Bob Hawke
  - Efter: [32] c/hist/d2 I vilket hav ligger Stora barriärrevet? | A: Korallhavet | W: Tasmanska havet; Indiska oceanen; Timorhavet || F: Revet är världens största struktur byggd av levande varelser.
- Svårighet 3 -> 2.
  - Före: [33] c/hist/d3 Vad kallas de aboriginska berättelserna om världens skapelse? | A: Drömtiden | W: Livets bok; Eldkretsen; Stjärnstigen
  - Efter: [33] c/hist/d2 Vad kallas de aboriginska berättelserna om världens skapelse? | A: Drömtiden | W: Livets bok; Eldkretsen; Stjärnstigen || F: Aboriginernas kultur är en av världens äldsta levande kulturer, tiotusentals år gammal.
- Osäkert svar: Melbourne gick om Sydney 2023 enligt en räkning (ny stadsgräns). Omskriven så att svaret är säkert.
  - Före: [34] c/geo/d3 Vilken är Australiens folkrikaste stad? | A: Sydney | W: Melbourne; Brisbane; Canberra
  - Efter: [34] c/geo/d2 Vilka två städer tävlar om att vara Australiens största? | A: Sydney och Melbourne | W: Sydney och Brisbane; Perth och Adelaide; Melbourne och Canberra || F: Enligt en räkning 2023 gick Melbourne om Sydney, men bara för att stadsgränsen ritades om.
- Fakta: Sydney ca 5,5 miljoner.
  - Före: [41] o/geo/d2 Ordna städerna, flest invånare först | Sydney (ca 5,3 miljoner) < Brisbane (ca 2,7 miljoner) < Adelaide (ca 1,4 miljoner) < Hobart (ca 0,25 miljoner)
  - Efter: [41] o/geo/d2 Ordna städerna, flest invånare först | Sydney (ca 5,5 miljoner) < Brisbane (ca 2,7 miljoner) < Adelaide (ca 1,4 miljoner) < Hobart (ca 0,25 miljoner) || F: Hobart på Tasmanien är Australiens näst äldsta stad, grundad 1804.
- Dubblett: First Fleet 1788 fanns redan i ordningsfrågan. Bytt till antal kängurur.
  - Före: [45] n/hist/d2 Vilket år kom First Fleet till Sydney? | A: 1788 ±10 
  - Efter: [45] n/nat/d3 Ungefär hur många kängurur finns i Australien? (i miljoner) | A: 40 ±15 miljoner || F: Det finns fler kängurur än människor i Australien.
- Dubblett: federationen 1901 fanns redan i ordningsfrågan. Bytt till Australiens yta mot Sveriges.
  - Före: [48] n/hist/d2 Vilket år blev Australien en federation? | A: 1901 ±10 
  - Efter: [48] n/geo/d2 Hur många gånger större än Sverige är Australien till ytan? | A: 17 ±3 gånger || F: Ändå bor det bara ungefär två och en halv gånger så många människor där.
- Fakta: folkmängd ca 27 miljoner.
  - Före: [50] n/geo/d1 Hur många invånare har Australien? (i miljoner) | A: 26 ±4 miljoner
  - Efter: [50] n/geo/d1 Hur många invånare har Australien? (i miljoner) | A: 27 ±4 miljoner || F: De flesta bor nära kusten, långt från den torra inlandet.

### culture-fi.js

- Svårighet 3 -> 2.
  - Före: [10] c/music/d3 Vem komponerade Finlandia? | A: Jean Sibelius | W: Edvard Grieg; Carl Nielsen; Esa-Pekka Salonen
  - Efter: [10] c/music/d2 Vem komponerade Finlandia? | A: Jean Sibelius | W: Edvard Grieg; Carl Nielsen; Esa-Pekka Salonen || F: I Helsingfors finns ett Sibeliusmonument som ser ut som hundratals orgelpipor.
- Exakt dubblett av sisu-frågan (0). Bytt till Marimekko.
  - Före: [20] c/lang/d2 Vad är "sisu", ett av Finlands mest berömda ord? | A: Uthållighet och envis styrka | W: Ett sorts rågbröd; Att bada bastu; En vinterkänga
  - Efter: [20] c/lang/d2 Vilket finskt designföretag är känt för blommönstret Unikko? | A: Marimekko | W: Iittala; Arabia; Fiskars || F: Mönstret skapades 1964, fast grundaren hade sagt att märket aldrig skulle göra blommönster.
- Dubblett av kaffefrågan som redan finns som "jämför" i Finland-paketet. Bytt till luftgitarr-VM.
  - Före: [22] c/misc/d2 Vilket land dricker mest kaffe per person i världen? | A: Finland | W: Italien; Brasilien; USA
  - Efter: [22] c/misc/d2 Vilken ovanlig VM-tävling hålls varje år i Uleåborg (Oulu)? | A: VM i luftgitarr | W: VM i snöbollskrig; VM i baklängeslöpning; VM i isfiske || F: Mottot är att den som spelar luftgitarr inte samtidigt kan hålla i ett vapen.
- Svårighet: går att lösa genom att utesluta de andra eposen, 3 -> 2.
  - Före: [28] c/misc/d3 Vad heter Finlands nationalepos som bygger på gammal folkdikt? | A: Kalevala | W: Edda; Beowulf; Nibelungenlied
  - Efter: [28] c/misc/d2 Vad heter Finlands nationalepos som bygger på gammal folkdikt? | A: Kalevala | W: Edda; Beowulf; Nibelungenlied || F: Kalevalas dag, den 28 februari, är också den finska kulturens dag.
- Fakta: Sverige 10,6 miljoner.
  - Före: [38] o/geo/d1 Ordna länderna efter antal invånare, flest först | Tyskland (ca 84 miljoner) < Sverige (ca 10,5 miljoner) < Finland (ca 5,6 miljoner) < Island (ca 0,4 miljoner)
  - Efter: [38] o/geo/d1 Ordna länderna efter antal invånare, flest först | Tyskland (ca 84 miljoner) < Sverige (ca 10,6 miljoner) < Finland (ca 5,6 miljoner) < Island (ca 0,4 miljoner) || F: Finland har ungefär lika många invånare som Norge.
- Dubblett: självständigheten 1917 fanns redan två gånger. Bytt till antal sjöar.
  - Före: [41] n/hist/d1 Vilket år blev Finland självständigt? | A: 1917 ±3 
  - Efter: [41] n/geo/d3 Ungefär hur många sjöar finns det i Finland? | A: 188000 ±40000 sjöar || F: Därför kallas Finland ”de tusen sjöarnas land”, vilket är en rejäl underdrift.
- Dubblett: OS i Helsingfors 1952 fanns redan i ordningsfrågan. Bytt till skogsandel.
  - Före: [44] n/sport/d2 Vilket år hölls sommar-OS i Helsingfors? | A: 1952 ±4 
  - Efter: [44] n/nat/d2 Hur stor del av Finland är täckt av skog? | A: 75 ±8 % || F: Finland är Europas mest skogbevuxna land.

### culture-il.js

- 18 av 54 frågor handlade om högtider, varav sex om chanukka. Äpplen i honung är nu fun fact på Rosh hashana-frågan. Bytt till tahini.
  - Före: [10] c/food/d1 Vad doppar man äpplen i på nyåret för ett sött nytt år? | A: Honung | W: Salt; Choklad; Olivolja
  - Efter: [10] c/food/d1 Vad är tahini? | A: En kräm av malda sesamfrön | W: En kikärtsgryta; En sorts mynta; En yoghurtdryck || F: Tahini ringlas över nästan allt i Israel, från falafel till glass.
- Högtidskluster (tredje chanukka-maten). Bytt till sabich.
  - Före: [11] c/food/d2 Vilka potatisplättar stekta i olja äts på chanukka? | A: Latkes | W: Gefilte fish; Cholent; Rugelach
  - Efter: [11] c/food/d2 Vad är sabich, en populär israelisk gatumat? | A: Pita med friterad aubergine och hårdkokt ägg | W: Grillad korv i baguette; Fiskbullar i buljong; Friterad ost på pinne || F: Sabich kom till Israel med judar från Irak, där det var en typisk lördagsfrukost.
- Högtidskluster (dreidel, fjärde chanukka-frågan). Bytt till Negevöknen.
  - Före: [13] c/misc/d1 Vad heter snurran man leker med på chanukka? | A: Dreidel (sevivon) | W: Kippa; Mezuza; Tallit
  - Efter: [13] c/geo/d1 Vilken öken täcker mer än halva Israel? | A: Negevöknen | W: Sahara; Gobiöknen; Atacamaöknen || F: I Negev ligger Ramonkratern, en 40 kilometer lång dal som bildats av erosion, inte av en meteorit.
- Svårighet 3 -> 2.
  - Före: [18] c/lang/d3 Vilket språk hjälpte Eliezer Ben-Yehuda att återuppliva som vardagsspråk? | A: Hebreiska | W: Jiddisch; Arameiska; Ladino
  - Efter: [18] c/lang/d2 Vilket språk hjälpte Eliezer Ben-Yehuda att återuppliva som vardagsspråk? | A: Hebreiska | W: Jiddisch; Arameiska; Ladino || F: Hans son sägs ha varit det första barnet på väldigt länge med hebreiska som modersmål.
- Svårighet 3 -> 2.
  - Före: [19] c/lang/d3 Jiddisch bygger mest på vilket språk? | A: Tyska | W: Hebreiska; Polska; Ryska
  - Efter: [19] c/lang/d2 Jiddisch bygger mest på vilket språk? | A: Tyska | W: Hebreiska; Polska; Ryska || F: Många jiddischord har lånats in i engelskan, som glitch och bagel.
- Svårighet 3 -> 2.
  - Före: [20] c/music/d3 Vem vann Eurovision för Israel 2018 med låten "Toy"? | A: Netta | W: Dana International; Noa Kirel; Izhar Cohen
  - Efter: [20] c/music/d2 Vem vann Eurovision för Israel 2018 med låten "Toy"? | A: Netta | W: Dana International; Noa Kirel; Izhar Cohen || F: Netta använde en loopmaskin på scenen och kacklade som en höna.
- Svårighet 3 -> 2.
  - Före: [22] c/misc/d3 Vad är en kibbutz? | A: Ett kollektivt samhälle där man delar arbete och ägodelar | W: En marknad; En synagogkör; En ökenfestival
  - Efter: [22] c/misc/d2 Vad är en kibbutz? | A: Ett kollektivt samhälle där man delar arbete och ägodelar | W: En marknad; En synagogkör; En ökenfestival || F: De första kibbutzerna grundades i början av 1900-talet, och många finns kvar i dag.
- Israels första premiärminister är politiskt och går inte att resonera sig fram till. Bytt till shuk (marknad).
  - Före: [33] c/hist/d3 Vem var Israels första premiärminister? | A: David Ben-Gurion | W: Golda Meir; Yitzhak Rabin; Shimon Peres
  - Efter: [33] c/misc/d2 Vad är en shuk? | A: En marknad | W: En synagoga; En ökenvind; En ringdans || F: Marknaden Machane Yehuda i Jerusalem förvandlas till barer och musik på kvällarna.
- Kiddush: religiös detalj som inte går att resonera sig fram till. Bytt till droppbevattning.
  - Före: [35] c/misc/d3 Vad kallas välsignelsen över vinet på sabbaten? | A: Kiddush | W: Shofar; Mezuza; Tallit
  - Efter: [35] c/tech/d2 Vilken vattensnål bevattningsteknik utvecklades i Israel? | A: Droppbevattning | W: Sprinklerbevattning; Konstgjort regn; Översvämningsbevattning || F: Företaget Netafim grundades 1965 på en kibbutz i Negevöknen.
- Högtidskluster (en av fyra ordna-högtider-frågor). Bytt till höjd över havet.
  - Före: [37] o/misc/d3 Ordna högtiderna i den judiska kalendern, med start på hösten | Rosh hashana (nyår) < Jom kippur (10 dagar senare) < Sukkot (5 dagar efter det) < Chanukka (vintern)
  - Efter: [37] o/geo/d2 Ordna platserna efter höjd över havet, högst först | Jerusalem (ca 750 m) < Tel Aviv (ca 5 m) < Genesarets sjö (ca −210 m) < Döda havet (ca −430 m) || F: Genesarets sjö är världens lägst belägna sötvattensjö.
- Högtidskluster (ordna högtider efter längd). Bytt till Hava nagila.
  - Före: [40] o/misc/d3 Ordna högtiderna efter hur länge de varar, kortast först | Jom kippur (ca 25 timmar) < Rosh hashana (2 dagar) < Pesach (7 dagar i Israel) < Chanukka (8 dagar)
  - Efter: [40] c/music/d1 Vilken glad folksång dansar man ofta till i ring på judiska bröllop och fester? | A: Hava nagila | W: Kalinka; La Bamba; Halleluja || F: Hava nagila betyder ”låt oss glädjas”.
- Högtidskluster (ordna högtidsmat). Bytt till matkot.
  - Före: [42] o/food/d3 Ordna maten efter högtiden den hör till, med start på hösten | Äpplen och honung (Rosh hashana) < Latkes (Chanukka) < Hamantaschen (Purim) < Matza (Pesach)
  - Efter: [42] c/sport/d2 Vad är matkot, som spelas på nästan varje israelisk strand? | A: Ett spel med två träracketar och en liten boll | W: En sorts beachvolleyboll; Ett kastspel med pinnar; Ett brädspel med sand || F: Det finns ingen vinnare: målet är att hålla bollen i luften så länge som möjligt.
- Högtidskluster (chanukkastakens ljus). Bytt till avstånd Tel Aviv–Jerusalem.
  - Före: [44] n/misc/d1 Hur många ljus har en chanukkastake, inräknat ljuset man tänder med? | A: 9 ±0 ljus
  - Efter: [44] n/geo/d2 Ungefär hur många kilometer är det mellan Tel Aviv och Jerusalem? | A: 60 ±15 km || F: Snabbtåget mellan städerna tar ungefär en halvtimme.
- Exakt dubblett av fråga 0 (chanukka varar åtta kvällar). Bytt till flyttfåglar.
  - Före: [46] n/misc/d1 Hur många kvällar varar chanukka? | A: 8 ±0 kvällar
  - Efter: [46] n/nat/d3 Hur många flyttfåglar passerar över Israel varje vår och höst? (i miljoner) | A: 500 ±150 miljoner || F: Israel ligger på en av världens viktigaste flyttvägar, mellan Europa och Afrika.
- Högtidskluster (sederns fyra frågor). Bytt till värmen i Eilat.
  - Före: [50] n/misc/d3 Hur många frågor ställer det yngsta barnet vid sedermåltiden? | A: 4 ±0 frågor
  - Efter: [50] n/geo/d2 Hur varmt brukar det vara en sommareftermiddag i Eilat? (°C) | A: 40 ±5 °C || F: Eilat har sol nästan varje dag, med bara en handfull regndagar per år.
- Fjärde frågan om Döda havet. Saltfakta flyttad till fun fact. Bytt till Jordanflodens längd.
  - Före: [51] n/geo/d2 Hur många gånger saltare än vanligt havsvatten är Döda havet ungefär? | A: 10 ±3 gånger
  - Efter: [51] n/geo/d3 Ungefär hur lång är Jordanfloden? | A: 250 ±50 km || F: Enligt Bibeln döptes Jesus i Jordanfloden.
- Svårighet: "Moseböckerna" är fem, känt för svenskar, 3 -> 2.
  - Före: [52] n/misc/d3 Hur många böcker ingår i Toran (Moseböckerna)? | A: 5 ±0 böcker
  - Efter: [52] n/misc/d2 Hur många böcker ingår i Toran (Moseböckerna)? | A: 5 ±0 böcker || F: En torarulle skrivs för hand och kan ta över ett år att göra klar.
- Israels grundande är för nära politik. Bytt till sabra.
  - Före: [53] n/hist/d2 Vilket år grundades staten Israel? | A: 1948 ±2 
  - Efter: [53] n/nat/d2 Israelfödda kallas ofta sabra. Vad är en sabra egentligen? | A: En kaktusfikon,A prickly pear ±2  || F: Liknelsen: taggig på utsidan men söt inuti.
- Fun fact justerad.
  - Före: [53] n/nat/d2 Israelfödda kallas ofta sabra. Vad är en sabra egentligen? | A: En kaktusfikon,A prickly pear ±2  || F: Liknelsen: taggig på utsidan men söt inuti.
  - Efter: [53] c/nat/d2 Israelfödda kallas ofta sabra. Vad är en sabra egentligen? | A: En kaktusfikon | W: En ökenräv; En sorts dadel; En olivsort || F: Liknelsen: taggig på utsidan men söt inuti.

### oceanic.js

- Svårighet 3 -> 2.
  - Före: [18] c/d3 Vem ritade Sydney Opera House? | A: Jørn Utzon | W: Frank Gehry; Alvar Aalto; Le Corbusier
  - Efter: [18] c/d2 Vem ritade Sydney Opera House? | A: Jørn Utzon | W: Frank Gehry; Alvar Aalto; Le Corbusier || F: Utzon lämnade bygget i protest 1966 och såg aldrig huset färdigt.
- Politisk fråga (premiärminister). Bytt till Lorde.
  - Före: [28] c/d2 Vilken nyzeeländsk premiärminister fick barn under sin tid på posten 2018? | A: Jacinda Ardern | W: Helen Clark; Julia Gillard; Christopher Luxon
  - Efter: [28] c/d2 Vilken nyzeeländsk sångerska slog igenom som tonåring med ”Royals”? | A: Lorde | W: Kimbra; Sia; Kylie Minogue || F: Lorde heter egentligen Ella Yelich-O’Connor och skrev låten när hon var 15.
- Dubblett: operahusets invigning 1973 fanns redan i ordningsfrågan. Bytt till byggtiden.
  - Före: [46] n/d2 Vilket år invigdes Sydney Opera House? | A: 1973 ±3 
  - Efter: [46] n/d2 Hur många år tog det att bygga Sydney Opera House? | A: 14 ±3 år || F: Det var tänkt att ta fyra år.
- Trippel: Aoraki/Mount Cooks höjd fanns redan som vanlig fråga och ordningsfråga. Bytt till Aucklands vulkaner.
  - Före: [60] n/d2 Hur högt är Aoraki / Mount Cook? | A: 3724 ±150 meter
  - Efter: [60] n/d3 Ungefär hur många vulkaner finns i Aucklands vulkanfält? | A: 53 ±10 vulkaner || F: Fältet räknas som vilande men inte utdött, så ett nytt utbrott kan ske.
- Fun fact: djävlar har återinplanterats på fastlandet (2020), så "bara vilt på Tasmanien" stämmer inte längre.
  - Före: [26] c/d1 Vilken australisk delstat är en ö? | A: Tasmanien | W: Victoria; Queensland; Northern Territory || F: Tasmanska djävulen finns i dag bara vilt på Tasmanien.
  - Efter: [26] c/d1 Vilken australisk delstat är en ö? | A: Tasmanien | W: Victoria; Queensland; Northern Territory || F: Tasmanska djävulen försvann från fastlandet för flera tusen år sedan men överlevde på Tasmanien.

### culture-de.js

- **Borttagen** Dubblett: Tysklands fyra VM-guld fanns redan som ordningsfråga.
  - Före: [35] n/sport/d1 Hur många gånger har Tyskland vunnit herrarnas fotbolls-VM? | A: 4 ±0 gånger

### culture-us.js

- Fakta: USA har omkring 340 miljoner invånare (2025).
  - Före: [31] n/geo/d2 Hur många invånare har USA? (i miljoner) | A: 335 ±12 miljoner
  - Efter: [31] n/geo/d2 Hur många invånare har USA? (i miljoner) | A: 340 ±12 miljoner

### culture-it.js

- **Borttagen** Dubblett: Italiens fyra VM-guld fanns redan som ordningsfråga.
  - Före: [31] n/sport/d1 Hur många gånger har Italien vunnit herrarnas fotbolls-VM? | A: 4 ±0 gånger
