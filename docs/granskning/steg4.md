# Steg 4: sex nya länder, rättvisa poäng och paket per land

Före- och efterlista till PR:en. Allt finns på svenska och engelska i spelet, här visas svenskan.

## Sammanfattning

| Paket | Före | Efter | 1p / 2p / 3p i procent |
|---|---|---|---|
| Grundspelet | 758 | 758 | 31 / 50 / 19 |
| Oceanic | 86 | 86 | 33 / 48 / 20 |
| Australien | 83 | 80 | 32 / 41 / 27 |
| Finland | 77 | 77 | 34 / 42 / 24 |
| Israel | 85 | 82 | 29 / 49 / 22 |
| Italien | nytt | 63 | 33 / 45 / 22 |
| Japan | nytt | 61 | 34 / 41 / 25 |
| Nya Zeeland | nytt | 63 | 33 / 42 / 25 |
| Storbritannien | nytt | 63 | 32 / 46 / 23 |
| Sverige | 82 | 84 | 37 / 38 / 24 |
| Tyskland | nytt | 66 | 33 / 43 / 23 |
| USA | nytt | 63 | 34 / 43 / 23 |
| **Totalt** | **1 171** | **1 546** | |

Mixen räknas utan "Vem är störst?", eftersom de frågorna aldrig kan ge 3 poäng. Tyskland, USA och Italien fanns som dolda utkast och är omskrivna från grunden.

- **Källor:** varje fråga i de sex nya länderna har en källa i fältet `src`, och jag har läst den mot frågan. Ersättningsfrågorna i de gamla länderna har också källa.
- **Inga mallfrågor mellan länder:** testet hittade 69 par som liknade varandra. Nu är det noll, förutom fyra par som är granskade och får vara kvar (`tools/godkanda-par.txt`).
- **Poäng:** 177 av de äldre frågorna har fått nya poäng.

## Poängreglerna

| Frågetyp | Poäng |
|---|---|
| Vem/vilken störst? (två val) | 1, eller 2 om paret är svårt. Aldrig 3. |
| Ordna i rätt ordning | 2 saker ger 1, 3 saker ger högst 2, 4 saker ger 2 eller 3 |
| Gissa siffran | Högst 1 om minst 40 % av rimliga gissningar godkänns, högst 2 om minst 20 % gör det, annars upp till 3 |
| Vanliga frågor (fyra val) | 1 till 3 efter hur svår frågan är |

## Utbytta, omskrivna och borttagna frågor

| Paket | Före | Efter | Varför |
|---|---|---|---|
| Australien | Ordna dagarna efter datum, tidigast först *Australia Day, Anzac Day, Melbourne Cup, Boxing Day* | Vad rymmer minst? Ordna de australiska ölglasen, minst först *Pony, Pot, Schooner, Jug* (3p) | samma mall i flera länder |
| Australien | Ordna händelserna, äldst först *First Fleet anländer, Guldrushen börjar, Australien blir en federation, Sydney Harbour Bridge öppnar* | Vilket är längst i Australien? Ordna sträckorna, längst först *Rakaste järnvägen, över Nullarbor, Great Ocean Road, Stranden Ninety Mile Beach i Victoria, Sydney Harbour Bridge* (3p) | samma mall i flera länder |
| Australien | Ordna städerna, flest invånare först *Sydney, Brisbane, Adelaide, Hobart* | Ordna Australiens invånare, både två- och fyrbenta, flest först *Kaniner, Får, Människor, Vilda kameler* (3p) | samma mall i flera länder |
| Australien | Ordna djuren efter vikt, tyngst först *Röd jättekänguru, Emu, Koala, Quokka* | borttagen | samma mall i flera länder |
| Australien | Ordna delstaterna efter yta, störst först *Western Australia, Queensland, Victoria, Tasmania* | borttagen | samma mall i flera länder |
| Australien | Hur många invånare har Australien? (i miljoner) *27 miljoner, ±4* | Hur många stjärnor finns på Australiens flagga? *6 stjärnor, ±1* (2p) | samma mall i flera länder |
| Australien | Vad heter Australiens huvudstad? *Canberra* | Varför blev lilla Canberra Australiens huvudstad? *Sydney och Melbourne kunde inte enas* (1p) | dubblett med Oceanic |
| Australien | Vad heter den stora röda klippan mitt i Australien? *Uluru* | Vad är förbjudet på Uluru sedan 2019? *Att klättra upp på klippan* (2p) | dubblett med Oceanic |
| Australien | På vilken sida av vägen kör man i Australien? *Vänster* | Vad är ett "road train" ute i vildmarken? *En lastbil med flera långa släp* (1p) | dubblett med Oceanic |
| Australien | Vilket är äldst? *Sydney Harbour Bridge (invigdes 1932), inte Operahuset i Sydney (invigdes 1973)* | Vad stod klart först i Sydneys hamn? *Sydney Harbour Bridge (invigdes 1932), inte Operahuset (invigdes 1973)* (1p) | omformulerad, samma mall i flera länder |
| Australien | Vilken stad har flest invånare? *Brisbane (ca 2,7 miljoner), inte Perth (ca 2,3 miljoner)* | Vilken stad ligger närmast Perth? *Jakarta i Indonesien (3 010 km), inte Sydney (3 290 km)* (2p) | samma mall i flera länder |
| Australien | Vilken delstat har flest invånare? *Victoria (ca 7 miljoner), inte Queensland (ca 5,6 miljoner)* | borttagen | samma mall i flera länder |
| Australien | Vilket berg är högst? *Mount Kosciuszko (2 228 m), inte Kebnekaise (ca 2 096 m)* | Vad är störst till ytan? *Boskapsgården Anna Creek (ca 23 900 km²), inte Hela Skåne (ca 11 000 km²)* (1p) | dubblett med Oceanic |
| Finland | Vad heter Finlands huvudstad? *Helsingfors (Helsinki)* | Vid vilken stad ligger sjöfästningen Sveaborg (Suomenlinna)? *Helsingfors* (1p) | samma mall i flera länder |
| Finland | Vilken fågel är Finlands nationalfågel? *Sångsvanen* | Vilka djur flyger fram på det finska en-euromyntet? *Två svanar* (2p) | samma mall i flera länder |
| Finland | Ordna städerna, nordligast först *Rovaniemi, Uleåborg, Tammerfors, Helsingfors* | Hur varmt är det? Ordna från varmast till kallast *Bastun i VM i bastubad, Finlands värmerekord, Vattnet i en isvak, Finlands köldrekord* (2p) | samma mall i flera länder |
| Finland | Ordna händelserna, äldst först *Finland blir ett storfurstendöme under Ryssland, Självständigheten, Sommar-OS i Helsingfors, Finland går med i EU* | Ordna de finska världsmästarna i Formel 1, tidigast titel först *Keke Rosberg, Mika Häkkinen, Kimi Räikkönen* (2p) | samma mall i flera länder |
| Finland | Ordna högtiderna efter datum, tidigast först *Laskiainen (fastlagen), Vappu (valborg/första maj), Juhannus (midsommar), Självständighetsdagen* | borttagen | samma mall i flera länder |
| Finland | Ordna länderna efter antal invånare, flest först *Tyskland, Sverige, Finland, Island* | borttagen | dubblett med grundspelet |
| Finland | Ordna djuren efter vikt, tyngst först *Brunbjörn, Ren, Utter, Ekorre* | borttagen | samma mall i flera länder |
| Finland | Hur många invånare har Finland? (i miljoner) *5,6 miljoner, ±0,4* | Hur många nordiska länder har Finland landgräns mot? *2 länder, ±0* (1p) | samma mall i flera länder |
| Finland | Hur stor del av Finland är täckt av skog? *75 %, ±8* | Ungefär hur lång är gränsen mellan Finland och Ryssland? *1340 km, ±300* (2p) | dubblett med grundspelet |
| Finland | Vilket är äldst? *Nokia (1865), inte Ericsson (1876)* | Vilket telefonföretag startade först? *Nokia (1865), inte Ericsson (1876)* (2p) | omformulerad, samma mall i flera länder |
| Finland | Vilken stad ligger längst norrut? *Luleå (ca 65,6° N), inte Uleåborg (Oulu) (ca 65,0° N)* | Vilket finskt mobilspel kom först? *Angry Birds (2009), inte Clash of Clans (2012)* (2p) | samma mall i flera länder |
| Finland | – | Vilket mobilspel fick hela världen att stirra på sin Nokia på 1990-talet? *Snake* (1p) | ny |
| Finland | – | Vilken färg har omslaget på Fazers klassiska mjölkchoklad? *Blå* (1p) | ny |
| Finland | – | Vad kan man besöka året runt vid polcirkeln utanför Rovaniemi? *Jultomten på hans kontor* (1p) | ny |
| Israel | Ordna högtiderna, tidigast på året först *Tu bishvat, Purim, Pesach, Shavuot* | Ordna Israels vinnare i Eurovision, tidigast först *A-Ba-Ni-Bi, Hallelujah, Diva, Toy* (3p) | för många högtidsfrågor, samma mall i flera länder |
| Israel | Ordna städerna, nordligast först *Haifa, Tel Aviv, Beersheva, Eilat* | Var är vattnet saltast? Saltast först *Döda havet, Medelhavet, Östersjön, Genesarets sjö* (2p) | samma mall i flera länder |
| Israel | Ordna städerna, flest invånare först *Jerusalem, Tel Aviv, Haifa, Eilat* | borttagen | samma mall i flera länder |
| Israel | Hur många invånare har Israel? (i miljoner) *10 miljoner, ±1* | Vilket år grundades Tel Aviv? *1909, ±12* (2p) | samma mall i flera länder |
| Israel | Vilket vatten är saltast? *Döda havet (ca 34 %), inte Medelhavet (ca 3,8 %)* | borttagen | svaret finns i en annan fråga |
| Israel | Vilket är äldst? *Jaffa (över 3 000 år), inte Tel Aviv (grundat 1909)* | Vilket byggverk stod klart först? *Fästningen Masada (ca 31 f.Kr.), inte Colosseum i Rom (80 e.Kr.)* (2p) | samma mall i flera länder |
| Israel | Vilket land har flest invånare? *Sverige (ca 10,6 miljoner), inte Israel (ca 10,1 miljoner)* | Var regnar det mest på ett år? *London (ca 600 mm), inte Jerusalem (ca 540 mm)* (2p) | samma mall i flera länder |
| Israel | Vilket land är störst till ytan? *Danmark (ca 43 000 km²), inte Israel (ca 22 000 km²)* | borttagen | samma mall i flera länder |
| Israel | Vad är äldst? *Staden Tel Aviv (grundad 1909), inte Hebreiska universitetet i Jerusalem (öppnat 1925)* | Var bor det flest människor? *Tel Aviv (ca 480 000), inte Malmö (ca 366 000)* (1p) | samma mall i flera länder |
| Sverige | Vad är surströmming? *Jäst strömming* | När är det surströmmingspremiär? *Tredje torsdagen i augusti* (3p) | dubblett med grundspelet |
| Sverige | Vilket datum är Sveriges nationaldag? *6 juni* | Vad hände den 6 juni 1523, dagen som blev Sveriges nationaldag? *Gustav Vasa valdes till kung* (3p) | dubblett med grundspelet |
| Sverige | Hur många bokstäver har det svenska alfabetet? *29 bokstäver, ±1* | Hur många kronor finns på Sveriges lilla riksvapen? *3 kronor, ±0* (1p) | samma mall i flera länder |
| Sverige | Vilken sjö är störst? *Vänern (5 650 km²), inte Vättern (1 893 km²)* | Vilken svensk bro är längst? *Öresundsbron (7 845 m), inte Ölandsbron (6 072 m)* (2p) | dubblett med grundspelet |
| Sverige | Vilket är äldst? *Nobelpriset (första utdelningen 1901), inte IKEA (grundades 1943)* | Vad säljer Ikea flest av på ett år? *Köttbullar (ca 1 miljard), inte Billy-hyllor (några miljoner)* (1p) | samma mall i flera länder |
| Sverige | Vilken stad har flest invånare? *Uppsala (ca 245 000 (kommunen)), inte Västerås (ca 160 000 (kommunen))* | Vilket svenskt höghus är högst? *Karlatornet i Göteborg (246 m), inte Turning Torso i Malmö (190 m)* (2p) | samma mall i flera länder |
| Sverige | Vem är äldst? *Drottning Silvia (född 1943), inte Kung Carl XVI Gustaf (född 1946)* | Vem i det svenska kungaparet är född först? *Drottning Silvia (1943), inte Kung Carl XVI Gustaf (1946)* (2p) | omformulerad, samma mall i flera länder |
| Sverige | – | Vad är en epa, som svenska tonåringar älskar? *En ombyggd bil som bara får gå i 30 km/h* (3p) | ny |
| Sverige | – | Vilken snapsvisa sjunger svenskar till den första snapsen? *Helan går* (3p) | ny |
| Grundspelet | Ordna länderna, flest invånare först *Indien, USA, Brasilien, Sverige* | Vilket land har flest grannländer? Flest först *Kina, Tyskland, Italien, Portugal* (2p) | dubblett |
| Grundspelet | Vilket land har flest invånare? *Nigeria (ca 230 miljoner), inte Ryssland (ca 144 miljoner)* | Vilket land har flest invånare? *Mexiko (ca 131 miljoner), inte Japan (ca 123 miljoner)* (2p) | dubblett |
| Grundspelet | Vilket land är minst? *Vatikanstaten (0,44 km²), inte Monaco (2,02 km²)* | Vilket land är minst? *San Marino (61 km²), inte Liechtenstein (160 km²)* (2p) | dubblett |
| Grundspelet | Vilket djur är dräktigt längst? *Elefanten (ca 22 månader), inte Blåvalen (ca 11 månader)* | Vilket djur är dräktigt längst? *Giraffen (ca 14 månader), inte Hästen (ca 11 månader)* (1p) | dubblett |
| Grundspelet | Ordna språken, flest modersmålstalare först *Mandarin, Spanska, Engelska, Svenska* | Ordna böckerna efter hur många språk de är översatta till, flest först *Bibeln, Lille prinsen, Alice i Underlandet, Pippi Långstrump* (3p) | dubblett |
| Oceanic | Vilket berg är högst? *Aoraki/Mount Cook (3 724 m), inte Mount Kosciuszko (2 228 m)* | Vilken ö är störst? *Nya Zeelands sydö (ca 150 000 km²), inte Tasmanien (ca 68 000 km²)* (1p) | dubblett |
| Oceanic | Vilket av dessa däggdjur lägger ägg? *Näbbdjuret* | Vad har näbbdjurshanen på bakbenen? *Giftiga sporrar* (1p) | dubblett med grundspelet |
| Grundspelet | I vilken film säger en utomjording "E.T. phone home"? *E.T.* | I vilken film vill en vilsen utomjording ringa hem? *E.T.* (1p) | svaret stod i frågan |

## Frågor som fått nya poäng

| Paket | Typ | Fråga | Svar | Före | Efter |
|---|---|---|---|---|---|
| Geografi | Ordna | Ordna länderna efter yta, störst först | Ryssland, Kanada, Brasilien, Australien | 2 | 3 |
| Geografi | Ordna | Ordna länderna, minst invånare först | Island, Norge, Sverige, Tyskland | 1 | 2 |
| Geografi | Störst | Vilken flod är längst? | Mekong (ca 4 900 km), inte Ganges (ca 2 500 km) | 2 | 1 |
| Geografi | Störst | Vilket land har störst yta? | Kanada (9,98 miljoner km²), inte USA (9,83 miljoner km²) | 3 | 2 |
| Geografi | Störst | Vilket land har flest invånare? | Finland (ca 5,6 miljoner), inte Nya Zeeland (ca 5,3 miljoner) | 3 | 2 |
| Geografi | Störst | Vilken sjö är djupast? | Bajkalsjön (1 642 m), inte Tanganyikasjön (1 470 m) | 3 | 1 |
| Geografi | Störst | Vilken ö är störst? | Grönland (2,17 miljoner km²), inte Nya Guinea (786 000 km²) | 2 | 1 |
| Geografi | Störst | Vilken byggnad är högst? | Empire State Building (443 m), inte Eiffeltornet (330 m) | 2 | 1 |
| Geografi | Störst | Vilket land har längst kuststräcka? | Kanada (ca 202 000 km), inte Australien (ca 36 000 km) | 2 | 1 |
| Geografi | Störst | Vad är störst? | Marianergravens djup (ca 10 935 m), inte Mount Everests höjd (8 849 m) | 2 | 1 |
| Geografi | Störst | Vilken stad ligger längst norrut? | Reykjavik (64° N), inte Helsingfors (60° N) | 2 | 1 |
| Geografi | Störst | Vilket land har flest öar? | Sverige (ca 267 000), inte Norge (ca 239 000) | 3 | 2 |
| Geografi | Störst | Vilket har störst yta? | Dvärgplaneten Pluto (ca 17,7 miljoner km²), inte Ryssland (17,1 miljoner km²) | 3 | 2 |
| Geografi | Störst | Vilket berg är högst mätt från foten till toppen? | Mauna Kea (ca 10 200 m), inte Mount Everest (8 849 m) | 3 | 2 |
| Geografi | Störst | Vilken delstat är störst? | Alaska (1,72 miljoner km²), inte Texas (0,70 miljoner km²) | 2 | 1 |
| Geografi | Störst | Vilket land har störst yta? | Sverige (450 000 km²), inte Japan (378 000 km²) | 3 | 2 |
| Geografi | Ordna | Ordna länderna från väst till öst | Portugal, Polen, Iran, Japan | 1 | 2 |
| Geografi | Störst | Vilken stad ligger längst söderut? | New York (ca 40,7° N), inte Rom (ca 41,9° N) | 3 | 2 |
| Geografi | Störst | Vilket land har störst yta? | Spanien (ca 506 000 km²), inte Sverige (ca 450 000 km²) | 3 | 2 |
| Geografi | Ordna | Ordna de nordiska huvudstäderna från väst till öst | Reykjavik, Oslo, Köpenhamn, Helsingfors | 2 | 3 |
| Historia | Ordna | Ordna från äldst till nyast | Pyramiderna i Giza, Colosseum, Eiffeltornet, Burj Khalifa | 1 | 2 |
| Historia | Ordna | Ordna händelserna, äldst först | Vikingatiden börjar, Columbus når Amerika, Franska revolutionen, Första världskriget börjar | 1 | 2 |
| Historia | Störst | Vilket är äldst? | Stonehenge (ca 3000 f.Kr.), inte Cheopspyramiden (ca 2560 f.Kr.) | 3 | 2 |
| Historia | Störst | Vilket är äldst? | Oxfords universitet (undervisning från 1096), inte Aztekriket (grundades ca 1428) | 3 | 2 |
| Historia | Störst | Vilket är äldst? | Parthenon (byggt 447–432 f.Kr.), inte Colosseum (invigt år 80) | 2 | 1 |
| Historia | Störst | Vilket hände först? | Titanic sjönk (1912), inte Första världskriget bröt ut (1914) | 2 | 1 |
| Historia | Störst | Vem föddes först? | Mozart (1756), inte Beethoven (1770) | 2 | 1 |
| Historia | Störst | Vem föddes först? | Isaac Newton (1643), inte Johann Sebastian Bach (1685) | 3 | 2 |
| Historia | Störst | Vilket hände först? | Månlandningen (20 juli 1969), inte Woodstockfestivalen (15 augusti 1969) | 3 | 2 |
| Historia | Störst | Vilket ligger närmast Kleopatras tid? | Månlandningen (ca 2 000 år bort), inte Bygget av Cheopspyramiden (ca 2 500 år bort) | 3 | 2 |
| Historia | Störst | Vilket hände först? | Vikingarna nådde Nordamerika (ca år 1000), inte Columbus nådde Amerika (1492) | 2 | 1 |
| Historia | Störst | Vilket hände först? | Berlinmuren föll (1989), inte Sovjetunionen upplöstes (1991) | 2 | 1 |
| Historia | Ordna | Ordna de svenska kungarna efter när de blev kung, äldst först | Gustav Vasa, Gustav II Adolf, Karl XII, Karl XIV Johan | 2 | 3 |
| Historia | Ordna | Ordna händelserna, äldst först | Franska revolutionen börjar, Första världskriget börjar, Människan landar på månen, Berlinmuren faller | 1 | 2 |
| Historia | Ordna | Ordna rikena efter när de var som störst, tidigast först | Gamla Egypten, Romarriket, Mongolriket, Brittiska imperiet | 2 | 3 |
| Historia | Ordna | Ordna upptäcktsresorna efter tid, tidigast först | Leif Eriksson når Nordamerika, Marco Polo reser till Kina, Vasco da Gama seglar till Indien, James Cook når Australien | 2 | 3 |
| Historia | Störst | Vad hände först? | Columbus nådde Amerika (1492), inte Luther spikade upp sina teser (1517) | 3 | 2 |
| Historia | Störst | Vad är äldst? | Uppsala universitet (grundat 1477), inte Peterskyrkan i Rom (dagens) (byggd 1506–1626) | 3 | 2 |
| Historia | Störst | Vem föddes först? | Leonardo da Vinci (1452), inte William Shakespeare (1564) | 2 | 1 |
| Historia | Ordna | Ordna händelserna, äldst först | Julius Caesar mördas, Vikingarna plundrar Lindisfarne, Digerdöden når Sverige, Luther spikar upp sina teser | 2 | 3 |
| Vetenskap | Ordna | Ordna efter storlek, minst först | Merkurius, Mars, Jorden, Jupiter | 1 | 2 |
| Vetenskap | Ordna | Ordna planeterna, närmast solen först | Venus, Jorden, Saturnus, Neptunus | 1 | 2 |
| Vetenskap | Ordna | Ordna efter temperatur, kallast först | Vatten fryser, En frisk människa, Vatten kokar, Solens yta | 1 | 2 |
| Vetenskap | Siffran | Hur varmt är det i solens kärna? (i miljoner grader) | 15 miljoner °C, ±3 | 3 | 2 |
| Vetenskap | Siffran | Ungefär hur många gånger blinkar en människa per dygn? | 15000 gånger, ±5000 | 3 | 2 |
| Vetenskap | Störst | Vad är längst på Venus? | Ett dygn (243 jorddygn), inte Ett år (225 jorddygn) | 3 | 2 |
| Vetenskap | Störst | Vilket väger mest? | Jupiter (318 jordmassor), inte Alla andra planeter tillsammans (ca 128 jordmassor) | 3 | 2 |
| Vetenskap | Störst | Vilket finns det fler av? | Träd på jorden (ca 3 000 miljarder), inte Stjärnor i Vintergatan (ca 200 miljarder) | 3 | 2 |
| Vetenskap | Störst | Vem har flest ben? | En nyfödd bebis (ca 300), inte En vuxen människa (206) | 2 | 1 |
| Vetenskap | Störst | Vad är längst? | Tunntarmen (ca 6 m), inte Tjocktarmen (ca 1,5 m) | 2 | 1 |
| Vetenskap | Störst | Vilket är tyngst per kubikcentimeter? | Guld (19,3 g/cm³), inte Bly (11,3 g/cm³) | 2 | 1 |
| Vetenskap | Störst | Vad är varmast? | En blixt (ca 30 000 °C), inte Solens yta (ca 5 500 °C) | 2 | 1 |
| Vetenskap | Siffran | Ungefär hur många liter luft andas en vuxen in per dygn? | 11000 liter, ±3000 | 3 | 2 |
| Vetenskap | Ordna | Ordna strålningen efter våglängd, kortast först | Röntgenstrålning, Ultraviolett ljus, Synligt ljus, Radiovågor | 2 | 3 |
| Vetenskap | Störst | Var färdas ljud snabbast? | I vatten (ca 1 480 m/s), inte I luft (ca 343 m/s) | 2 | 1 |
| Vetenskap | Störst | Vad väger mest? | En liter vatten (ca 1 kg), inte En liter is (ca 0,92 kg) | 2 | 1 |
| Vetenskap | Ordna | Ordna efter avstånd från jorden, närmast först | Månen, Solen, Närmaste stjärnan efter solen, Andromedagalaxen | 1 | 2 |
| Natur | Ordna | Ordna djuren, tyngst först | Blåval, Afrikansk elefant, Flodhäst, Häst | 1 | 2 |
| Natur | Ordna | Ordna efter antal ben, minst först | Orm, Struts, Katt, Myra | 1 | 2 |
| Natur | Siffran | Hur mycket kan en blåvals tunga väga? | 2700 kg, ±1000 | 3 | 2 |
| Natur | Störst | Vilket djur blir äldst? | Grönlandshajen (över 250 år), inte Jättesköldpaddan (ca 150 år) | 2 | 1 |
| Natur | Störst | Vilket djur sover mest per dygn? | Koalan (ca 20 timmar), inte Katten (ca 14 timmar) | 2 | 1 |
| Natur | Ordna | Ordna djuren efter vikt, lättast först | Katt, Varg, Lejon, Elefant | 1 | 2 |
| Natur | Siffran | Hur många ben har den mest benrika dubbelfoting som hittats? | 1306 ben, ±300 | 3 | 2 |
| Natur | Störst | Vilket djur sover mest per dygn? | Lejonet (upp till 20 timmar), inte Hunden (ca 12–14 timmar) | 2 | 1 |
| Natur | Störst | Vilket djur har flest tänder? | Öresvinet (delfin) (upp till ca 100), inte Nilkrokodilen (ca 66) | 3 | 2 |
| Natur | Ordna | Ordna djuren, lättast först | Kolibri, Mus, Katt, Varg | 1 | 2 |
| Mat | Störst | Vilket innehåller mest vatten? | Gurka (ca 96 %), inte Vattenmelon (ca 92 %) | 3 | 2 |
| Mat | Störst | Vilket innehåller mest C-vitamin? | Röd paprika (ca 128 mg per 100 g), inte Apelsin (ca 53 mg per 100 g) | 2 | 1 |
| Mat | Störst | Vilket är starkast? | Carolina Reaper (ca 2 200 000 SHU), inte Habanero (ca 350 000 SHU) | 2 | 1 |
| Mat | Störst | Vilket innehåller flest kalorier per 100 g? | Olivolja (884 kcal), inte Smör (717 kcal) | 3 | 1 |
| Mat | Störst | Vilken krydda är dyrast per kilo? | Saffran (flera tusen dollar per kilo), inte Vanilj (några hundra dollar per kilo) | 2 | 1 |
| Mat | Ordna | Ordna efter när man äter det under året i Sverige | Semla, Påskägg, Kräftor, Lussekatt | 1 | 2 |
| Mat | Ordna | Ordna måtten efter volym, minst först | Kryddmått, Tesked, Matsked, Deciliter | 1 | 2 |
| Mat | Ordna | Ordna efter fetthalt, minst först | Lättmjölk, Mellanmjölk, Standardmjölk, Vispgrädde | 1 | 2 |
| Mat | Ordna | Ordna efter vikt, lättast först | Hönsägg, Apelsin, Ananas, Vattenmelon | 1 | 2 |
| Mat | Ordna | Ordna kaffedryckerna efter hur mycket mjölk de har, minst först | Espresso, Macchiato, Cappuccino, Caffè latte | 1 | 2 |
| Mat | Störst | Vilket innehåller mest koffein? | En kopp bryggkaffe (ca 95 mg), inte En espresso (ca 65 mg) | 3 | 2 |
| Mat | Störst | Vad har mest protein per 100 g? | Mandlar (ca 21 g), inte Ägg (ca 13 g) | 3 | 2 |
| Mat | Störst | Vilket land producerar mest avokado? | Mexiko (ca en tredjedel av världens), inte Peru (ca en tiondel) | 2 | 1 |
| Film | Störst | Vilken film har tjänat mest? | Avatar (ca 2,9 miljarder USD), inte Titanic (ca 2,3 miljarder USD) | 2 | 1 |
| Film | Störst | Vilken film är längst? | Sagan om konungens återkomst (201 min), inte Titanic (194 min) | 3 | 2 |
| Film | Störst | Vem har flest Oscarsstatyetter? | Walt Disney (22), inte Steven Spielberg (3) | 2 | 1 |
| Film | Ordna | Ordna Pixarfilmerna, äldst först | Toy Story, Hitta Nemo, Upp, Insidan ut | 2 | 3 |
| Film | Siffran | Hur många gånger har Meryl Streep nominerats till Oscar? | 21 gånger, ±4 | 3 | 2 |
| Film | Siffran | Hur många år tog det att spela in filmen Boyhood, där skådespelarna åldras på riktigt? | 12 år, ±2 | 3 | 2 |
| Film | Siffran | Hur många officiella Bondfilmer gjorde Sean Connery? | 6 filmer, ±1 | 3 | 2 |
| Film | Störst | Vilken film är längst? | Gudfadern (175 min), inte Avatar (162 min) | 3 | 2 |
| Film | Störst | Vilken komediserie har flest avsnitt? | Vänner (236 avsnitt), inte Seinfeld (180 avsnitt) | 3 | 2 |
| Musik | Siffran | Hur många gånger har Sverige vunnit Eurovision Song Contest (till och med 2026)? | 7 gånger, ±1 | 3 | 2 |
| Musik | Ordna | Ordna Beatles-albumen efter utgivningsår, äldst först | Please Please Me, Rubber Soul, Sgt. Pepper’s Lonely Hearts Club Band, Abbey Road | 2 | 3 |
| Musik | Ordna | Ordna låtarna efter utgivningsår, äldst först | Imagine, Thriller, Smells Like Teen Spirit, Rolling in the Deep | 2 | 3 |
| Musik | Ordna | Ordna låtarna efter utgivningsår, äldst först | Hey Jude, Bohemian Rhapsody, Billie Jean, Wonderwall | 2 | 3 |
| Musik | Ordna | Ordna kompositörerna efter födelseår, äldst först | Johann Sebastian Bach, Wolfgang Amadeus Mozart, Frédéric Chopin, Igor Stravinskij | 2 | 3 |
| Musik | Störst | Vilket band bildades först? | Metallica (1981), inte Nirvana (1987) | 2 | 1 |
| Musik | Störst | Vem skrev flest symfonier? | Joseph Haydn (104 symfonier), inte Wolfgang Amadeus Mozart (ca 41 symfonier) | 3 | 1 |
| Sport | Störst | Vem har flest OS-guld? | Michael Phelps (23), inte Usain Bolt (8) | 2 | 1 |
| Sport | Ordna | Ordna bollarna efter storlek, minst först | Golfboll, Tennisboll, Handboll, Basketboll | 1 | 2 |
| Sport | Ordna | Ordna efter antal spelare per lag på plan, minst först | Beachvolleyboll, Basket, Ishockey, Fotboll | 1 | 2 |
| Sport | Ordna | Ordna sommar-OS efter år, äldst först | Moskva, Seoul, Atlanta, Aten | 2 | 3 |
| Sport | Ordna | Ordna efter hur lång en match är (ren speltid), kortast först | Basket (FIBA), Ishockey, Rugby, Fotboll | 2 | 3 |
| Sport | Ordna | Ordna vinter-OS-orterna efter år, tidigast först | Chamonix, Sapporo, Lillehammer, Milano-Cortina | 2 | 3 |
| Sport | Störst | Vilken boll är tyngst? | Basketboll (ca 600 g), inte Fotboll (ca 430 g) | 2 | 1 |
| Teknik | Ordna | Ordna uppfinningarna, äldst först | Boktryckarkonsten, Telefonen, Tv:n, Smarta mobilen (iPhone) | 1 | 2 |
| Teknik | Störst | Vilket lanserades först? | Twitter (2006), inte iPhone (2007) | 3 | 2 |
| Teknik | Ordna | Ordna efter lansering, äldst först | Windows 95, Google, Facebook, iPhone | 2 | 3 |
| Teknik | Ordna | Ordna spelkonsolerna efter lanseringsår, äldst först | Nintendo 64, PlayStation 2, Xbox 360, Nintendo Switch | 2 | 3 |
| Teknik | Ordna | Ordna tjänsterna efter lansering, äldst först | Facebook, Twitter, Spotify, Instagram | 2 | 3 |
| Teknik | Ordna | Ordna lagringsenheterna, minst först | Kilobyte, Megabyte, Gigabyte, Terabyte | 1 | 2 |
| Teknik | Ordna | Ordna efter när de blev vanliga i svenska hem, tidigast först | Radio, Tv, Mikrovågsugn, Bredband | 1 | 2 |
| Teknik | Störst | Vilket företag grundades först? | Microsoft (1975), inte Apple (1976) | 3 | 2 |
| Teknik | Störst | Vilket företag grundades först? | Nintendo (1889), inte Sony (1946) | 2 | 1 |
| Teknik | Ordna | Ordna uppfinningarna, äldst först | Ångloket, Bensinbilen, Motorflygplanet, Satelliten | 2 | 3 |
| Teknik | Ordna | Ordna de svenska företagen, äldst först | Ericsson, IKEA, H&M, Spotify | 2 | 3 |
| Språk | Siffran | Ungefär hur många språk talas i världen? | 7100 språk, ±1500 | 3 | 2 |
| Språk | Störst | Vilket språk har flest modersmålstalare? | Spanska (ca 485 miljoner), inte Engelska (ca 380 miljoner) | 3 | 2 |
| Språk | Ordna | Ordna alfabetena efter antal bokstäver, minst först | Hebreiska, Engelska, Svenska, Ryska | 2 | 3 |
| Språk | Störst | Vilket språk har flest modersmålstalare? | Bengali (ca 240 miljoner), inte Ryska (ca 145 miljoner) | 3 | 2 |
| Språk | Störst | Vilket språk har flest modersmålstalare? | Japanska (ca 120 miljoner), inte Tyska (ca 75 miljoner) | 2 | 1 |
| Språk | Störst | Vilket land har flest invånare som talar spanska som modersmål? | Mexiko (ca 125 miljoner), inte Spanien (ca 43 miljoner) | 2 | 1 |
| Blandat | Ordna | Ordna efter när de infaller under året | Valborg, Midsommarafton, Halloween, Lucia | 1 | 2 |
| Blandat | Ordna | Ordna händelserna, äldst först | ABBA vinner Eurovision, Första Harry Potter-boken, Facebook grundas, Första iPhonen | 2 | 3 |
| Blandat | Ordna | Ordna efter antal hörn, minst först | Triangel, Kvadrat, Femhörning, Stoppskylt | 1 | 2 |
| Blandat | Störst | Vilket är äldst? | Lego (1932), inte Barbie (1959) | 2 | 1 |
| Blandat | Ordna | Ordna efter antal, minst först | Sidor på en tärning, Ben på en spindel, Månader på ett år, Timmar på ett dygn | 1 | 2 |
| Blandat | Ordna | Ordna stjärntecknen i den ordning de infaller på året, med början vid nyår | Stenbocken, Vattumannen, Fiskarna, Väduren | 2 | 3 |
| Blandat | Ordna | Ordna böckerna efter utgivningsår, äldst först | Don Quijote, Stolthet och fördom, Moby Dick, Bilbo – En hobbits äventyr | 2 | 3 |
| Blandat | Störst | Vilket spel är äldst? | Monopol (1935), inte Scrabble (1948) | 3 | 2 |
| Blandat | Störst | Vem föddes först? | Astrid Lindgren (1907), inte Tove Jansson (1914) | 3 | 2 |
| Oceanic | Ordna | Ordna djuren, lättast först | Näbbdjur, Koala, Vombat, Röd känguru | 1 | 2 |
| Oceanic | Ordna | Ordna händelserna, äldst först | James Cook når Australiens östkust, Waitangifördraget skrivs under, Sydney Opera House invigs, Första Sagan om ringen-filmen | 2 | 3 |
| Oceanic | Ordna | Ordna fåglarna, tyngst först | Kasuar, Emu, Kiwi, Kookaburra | 2 | 3 |
| Oceanic | Ordna | Ordna händelserna, äldst först | Aboriginska kulturer finns i Australien, Maorierna kommer till Nya Zeeland, Abel Tasman ser Nya Zeeland, Australien blir en federation | 2 | 3 |
| Oceanic | Siffran | Hur stor del av Australien är torrt eller halvtorrt land? | 70 %, ±10 | 3 | 2 |
| Oceanic | Siffran | Hur lång är kustlinjen runt Australiens fastland? | 35900 km, ±8000 | 3 | 2 |
| Oceanic | Siffran | Hur många ägg lägger ett näbbdjur åt gången? | 2 ägg, ±1 | 2 | 1 |
| Oceanic | Störst | Vad är högst? | Uluru (348 m), inte Eiffeltornet (330 m) | 3 | 2 |
| Oceanic | Siffran | Ungefär hur många timmar tar det att flyga Sydney–Auckland? | 3 timmar, ±1 | 2 | 1 |
| Oceanic | Ordna | Ordna sevärdheterna från norr till söder | Kakadu nationalpark, Uluru, Great Ocean Road, Cradle Mountain, Tasmanien | 2 | 3 |
| Oceanic | Störst | Vilken stad ligger längst söderut? | Christchurch (ca 43,5° S), inte Hobart (ca 42,9° S) | 3 | 2 |
| Oceanic | Störst | Vilket torn är högst? | Sky Tower i Auckland (328 m), inte Sydney Tower (309 m) | 3 | 2 |
| Australien | Ordna | Ordna filmerna, äldst först | Krokodil-Dundee, Priscilla – öknens drottning, Hitta Nemo, Mad Max: Fury Road | 2 | 3 |
| Australien | Siffran | Ungefär hur många kängurur finns i Australien? (i miljoner) | 40 miljoner, ±15 | 3 | 2 |
| Australien | Siffran | Hur många åskådare rymmer Melbourne Cricket Ground ungefär? | 100000 personer, ±25000 | 3 | 2 |
| Australien | Störst | Vilket är längst? | Great Barrier Reef (ca 2 300 km), inte Sverige från norr till söder (ca 1 570 km) | 2 | 1 |
| Australien | Störst | Vilket land har flest får? | Australien (ca 75 miljoner), inte Nya Zeeland (ca 23 miljoner) | 2 | 1 |
| Australien | Siffran | Ungefär hur många invånare per kvadratkilometer har Australien? | 3,5 invånare/km², ±1,5 | 3 | 1 |
| Australien | Ordna | Ordna de stora australiska sportevenemangen efter när på året de hålls, tidigast först | Australian Open, Formel 1 i Melbourne, AFL-finalen, Melbourne Cup | 2 | 3 |
| Finland | Siffran | Ungefär hur många bastur finns i Finland? | 3000000 bastur, ±1000000 | 3 | 2 |
| Finland | Siffran | Ungefär hur många sjöar finns det i Finland? | 188000 sjöar, ±40000 | 3 | 2 |
| Finland | Siffran | Hur lång är banan i VM i kärringkånk? | 253,5 meter, ±80 | 3 | 2 |
| Finland | Störst | Vilket land har störst yta? | Finland (338 000 km²), inte Italien (301 000 km²) | 3 | 2 |
| Finland | Störst | Vilken sjö är störst? | Saimen (ca 4 400 km²), inte Päijänne (ca 1 080 km²) | 2 | 1 |
| Finland | Störst | Vilket land dricker mest kaffe per person? | Finland (ca 12 kg per år), inte Italien (ca 6 kg per år) | 2 | 1 |
| Finland | Siffran | Ungefär hur många tamrenar finns det i Finland? | 200000 renar, ±50000 | 3 | 2 |
| Finland | Ordna | Ordna städerna från väst till öst | Vasa, Åbo, Helsingfors, Joensuu | 2 | 3 |
| Finland | Störst | Vem har tagit flest OS-medaljer? | Paavo Nurmi (12 medaljer), inte Usain Bolt (8 medaljer) | 3 | 2 |
| Israel | Ordna | Ordna platserna efter höjd över havet, högst först | Jerusalem, Tel Aviv, Genesarets sjö, Döda havet | 2 | 3 |
| Israel | Ordna | Ordna de hebreiska bokstäverna i alfabetisk ordning | Alef (א), Bet (ב), Gimel (ג), Dalet (ד) | 1 | 2 |
| Israel | Siffran | Hur många flyttfåglar passerar över Israel varje vår och höst? (i miljoner) | 500 miljoner, ±150 | 3 | 2 |
| Israel | Siffran | Ungefär hur lång är Jordanfloden? | 250 km, ±50 | 3 | 2 |
| Israel | Ordna | Ordna de hebreiska räkneorden efter värde, lägst först | Echad, Shtayim, Shalosh, Arba | 2 | 3 |
| Israel | Störst | Vilket ligger lägst under havsytan? | Döda havet (ca −430 m), inte Kaspiska havet (ca −28 m) | 2 | 1 |
| Sverige | Ordna | Ordna städerna, nordligast först | Kiruna, Umeå, Stockholm, Malmö | 1 | 2 |
| Sverige | Ordna | Ordna städerna, flest invånare först | Stockholm, Göteborg, Malmö, Uppsala | 1 | 2 |
| Sverige | Ordna | Ordna djuren efter vikt, tyngst först | Älg, Varg, Räv, Igelkott | 1 | 2 |
| Sverige | Ordna | Ordna händelserna, äldst först | Vikingatiden börjar, Regalskeppet Vasa sjunker, Första Nobelpriset delas ut, ABBA vinner Eurovision | 1 | 2 |
| Sverige | Siffran | Ungefär hur många sjöar större än en hektar finns i Sverige? | 100000 sjöar, ±25000 | 3 | 2 |
| Sverige | Siffran | Ungefär hur många öar finns det i Stockholms skärgård? | 30000 öar, ±8000 | 3 | 2 |
| Sverige | Störst | Vilket land delar Sverige längst gräns med? | Norge (ca 1 619 km), inte Finland (ca 545 km) | 2 | 1 |
| Sverige | Störst | Vem har sålt flest skivor? | ABBA (ca 400 miljoner), inte Roxette (ca 75 miljoner) | 2 | 1 |
| Finland | Vanlig | Vilket monsterklätt hårdrocksband vann Eurovision för Finland 2006? | Lordi | 2 | 1 |
| Finland | Vanlig | Linux skapades av finländaren Linus Torvalds. Vad är Linux? | Ett operativsystem för datorer | 2 | 1 |
| Finland | Vanlig | Vad är Fazer, ett känt finskt varumärke? | Choklad och godis | 2 | 1 |
| Finland | Vanlig | Vilken finsk stad kallar sig jultomtens officiella hemstad? | Rovaniemi | 2 | 1 |
| Oceanic | Vanlig | Vad heter världens största sandö, utanför Queensland? | K’gari (Fraser Island) | 2 | 3 |
| Oceanic | Vanlig | I vilken nationalpark ligger fjorden Milford Sound? | Fiordland | 2 | 3 |

## Alla frågor i de sex nya länderna

### Tyskland (66)

| p | Typ | Fråga | Svar | Fun fact | Källa |
|---|---|---|---|---|---|
| 1 | Vanlig | I vilken stad hålls Oktoberfest? | München | Trots namnet börjar festen redan i september. Då är chansen större att ölen inte regnar bort. | [länk](https://en.wikipedia.org/wiki/Oktoberfest) |
| 1 | Vanlig | Vad är en Brezel? | En saltad kringla | Kringlan är de tyska bagarnas gamla skråmärke. Den hänger fortfarande som skylt utanför många bagerier. | [länk](https://en.wikipedia.org/wiki/Pretzel) |
| 1 | Vanlig | Vad är en currywurst? | Korv med curryketchup | Herta Heuwer i Berlin hittade på såsen 1949, med ketchup och currypulver som hon fått av brittiska soldater. | [länk](https://en.wikipedia.org/wiki/Currywurst) |
| 1 | Vanlig | Vad värmer man sig med i mugg på en tysk julmarknad? | Glühwein, kryddat vin | Beställer man den "mit Schuss" får man en slurk rom eller annan sprit i. | [länk](https://en.wikipedia.org/wiki/Mulled_wine) |
| 1 | Vanlig | Vad heter klänningen som många kvinnor bär på Oktoberfest? | Dirndl | Rosetten på förklädet sägs avslöja läget: vänster sida betyder singel, höger upptagen. | [länk](https://en.wikipedia.org/wiki/Dirndl) |
| 1 | Vanlig | Vilket bilmärke har sitt högkvarter i Wolfsburg? | Volkswagen | Staden byggdes 1938 för fabrikens arbetare och hette först Stadt des KdF-Wagens, efter bilen som blev Bubblan. | [länk](https://en.wikipedia.org/wiki/Wolfsburg) |
| 1 | Vanlig | Vad heter de tyska motorvägarna där det ofta är fritt fram att gasa? | Autobahn | Att få bensinstopp där är inte bara pinsamt utan kan ge böter. Man får inte stanna i onödan. | [länk](https://en.wikipedia.org/wiki/Autobahn) |
| 1 | Vanlig | Vilka tyska bröder samlade in sagorna om Snövit, Askungen och Hans och Greta? | Bröderna Grimm | I deras första utgåva var det Snövits riktiga mamma som ville bli av med henne. Styvmodern kom till senare. | [länk](https://en.wikipedia.org/wiki/Snow_White) |
| 1 | Vanlig | Vilken tysk tonsättare skrev "Till glädjen" i sin nionde symfoni? | Beethoven | Han var nästan döv vid premiären 1824. En av solisterna fick vända honom mot publiken så att han såg jublet. | [länk](https://en.wikipedia.org/wiki/Symphony_No._9_%28Beethoven%29) |
| 1 | Vanlig | Vilket tyskt godisföretag uppfann gummibjörnen? | Haribo | Namnet är en förkortning av grundaren och hans stad: HAns RIegel, BOnn. | [länk](https://en.wikipedia.org/wiki/Haribo) |
| 1 | Vanlig | Vilket tyskt bilmärke har en trekantig stjärna på huven? | Mercedes-Benz | De tre uddarna står för land, vatten och luft, där företagets motorer skulle användas. | [länk](https://en.wikipedia.org/wiki/Mercedes-Benz) |
| 1 | Vanlig | Vilket tyskt band är känt för eldkastare på scen och låten "Du hast"? | Rammstein | Sångaren Till Lindemann är utbildad pyrotekniker. Som ung var han också elitsimmare. | [länk](https://en.wikipedia.org/wiki/Till_Lindemann) |
| 1 | Vanlig | Vad är Sauerkraut? | Syrad vitkål | Kaptenen James Cook tog med sig surkål på sina långresor. Den höll skörbjuggen borta. | [länk](https://en.wikipedia.org/wiki/Sauerkraut) |
| 1 | Vanlig | Vilken veckodag är nästan alla affärer i Tyskland stängda? | Söndag | Söndagsvilan är skyddad i grundlagen. Att borra i väggen den dagen är ett säkert sätt att få arga grannar. | [länk](https://en.wikipedia.org/wiki/Sunday_shopping) |
| 1 | Vanlig | Vilket djur finns på Berlins stadsvapen? | En björn | Därför heter priset på stadens filmfestival Guldbjörnen. | [länk](https://en.wikipedia.org/wiki/Coat_of_arms_of_Berlin) |
| 1 | Vanlig | I vilken tysk stad blev döner i bröd gatumat på 1970-talet? | Berlin | Den turkiske invandraren Kadir Nurman brukar få äran. Han såg att berlinarna ville äta i farten. | [länk](https://en.wikipedia.org/wiki/Doner_kebab) |
| 1 | Vanlig | Vilket tyskt skogsområde är känt för gökur och en gräddig körsbärstårta? | Schwarzwald | Den svenska schwarzwaldtårtan med marängbottnar är en helt annan tårta än den tyska, som är chokladtårta med körsbärssprit. | [länk](https://en.wikipedia.org/wiki/Black_Forest) |
| 1 | Vanlig | Vad spikade Martin Luther enligt traditionen upp på en kyrkport i Wittenberg? | Sina 95 teser | Forskarna är oense om hammaren alls var framme. Säkert är att han skickade teserna med posten. | [länk](https://en.wikipedia.org/wiki/Ninety-five_Theses) |
| 1 | Vanlig | Vilken klubb har vunnit flest ligatitlar i tysk fotboll? | Bayern München | På 1990-talet fick klubben öknamnet FC Hollywood för allt skvaller kring spelarna. | [länk](https://en.wikipedia.org/wiki/FC_Bayern_Munich) |
| 1 | Siffran | Hur många ljus har en vanlig adventskrans, en uppfinning från Hamburg? | 4 ljus, ±0 | Den allra första, 1839, hade ett ljus för varje dag fram till jul. Prästen Wichern gjorde den för otåliga barn. | [länk](https://en.wikipedia.org/wiki/Advent_wreath) |
| 1 | Störst | Vilken huvudstad breder ut sig mest? | Berlin (891 km²), inte Paris (105 km²) | En tredjedel av Berlin är skog, parker och vatten. Vildsvin promenerar ibland i förorterna. | [länk](https://en.wikipedia.org/wiki/Berlin) |
| 2 | Ordna | Bygg Bremens stadsmusikanter. Vem står underst, och vem överst? | Åsnan, Hunden, Katten, Tuppen | Djuren kommer aldrig fram till Bremen i sagan. De skrämmer bort ett rövargäng och flyttar in i deras hus. | [länk](https://en.wikipedia.org/wiki/Town_Musicians_of_Bremen) |
| 2 | Ordna | Fyra generationer tysk musik: ordna efter vem som kom först | Bach, Beethoven, Kraftwerk, Rammstein | Kraftwerks melodier har samplats flitigt inom hiphop. "Planet Rock" bygger på två av deras låtar. | [länk](https://en.wikipedia.org/wiki/Kraftwerk) |
| 2 | Vanlig | Vad äter man om man äter Abendbrot? | Bröd med pålägg till middag | Ordet betyder "kvällsbröd". Den varma maten åt man traditionellt mitt på dagen. | [länk](https://en.wikipedia.org/wiki/Culture_of_Germany) |
| 2 | Vanlig | Vad ska den tyska julkakan Stollen, vit av florsocker, föreställa enligt traditionen? | Jesusbarnet i linda | I Dresden bakas varje år en jättestollen på flera ton som körs genom staden med häst och vagn. | [länk](https://en.wikipedia.org/wiki/Stollen) |
| 2 | Vanlig | Varför är den 3 oktober helgdag i Tyskland? | Öst och väst blev ett land | Muren föll den 9 november, men det datumet hade för mörka minnen från 1938 för att bli festdag. | [länk](https://en.wikipedia.org/wiki/German_Unity_Day) |
| 2 | Vanlig | Vilken tysk stad har gett namn åt eau de cologne? | Köln | Doften skapades 1709 av italienaren Farina. Han skrev till sin bror att den påminde om en vårmorgon efter regn. | [länk](https://en.wikipedia.org/wiki/Eau_de_Cologne) |
| 2 | Vanlig | Hur slutade VM-semifinalen 2014 när Tyskland mötte hemmalaget Brasilien? | 7–1 | Tyskland gjorde fyra av målen på sex minuter. Det stod 5–0 innan en halvtimme hade gått. | [länk](https://en.wikipedia.org/wiki/Brazil_v_Germany_%282014_FIFA_World_Cup%29) |
| 2 | Vanlig | Vad gör en bayersk Weissbier så grumlig? | Vete och jäst | Länge hade hertigen ensamrätt på att brygga veteöl i Bayern, en riktig guldgruva. | [länk](https://en.wikipedia.org/wiki/Wheat_beer) |
| 2 | Vanlig | Vad är speciellt med en tysk strand märkt FKK? | Man badar naken | FKK står för Freikörperkultur, "fri kroppskultur". Den var extra populär i Östtyskland. | [länk](https://en.wikipedia.org/wiki/Naturism) |
| 2 | Vanlig | Vad måste tyskar se på tv varje nyårsafton? | Grevinnan och betjänten | Sketchen spelades in 1963 på engelska av tysk tv. I Storbritannien är den nästan okänd. | [länk](https://en.wikipedia.org/wiki/Dinner_for_One) |
| 2 | Vanlig | Vad längtar tyskar efter under Spargelzeit på våren? | Vit sparris | Säsongen slutar den 24 juni. Efter det får plantorna vila till nästa år. | [länk](https://en.wikipedia.org/wiki/White_asparagus) |
| 2 | Vanlig | Vad har tysken som klagar över en Ohrwurm, "öronmask"? | En låt på hjärnan | Ordet är så träffande att engelskan har lånat det rakt av: earworm. | [länk](https://en.wikipedia.org/wiki/Earworm) |
| 2 | Vanlig | Vilket sportmärke startade Rudolf Dassler efter ett bråk med sin bror Adi, som grundade Adidas? | Puma | I hemstaden Herzogenaurach tittade folk först på varandras skor. Den kallades de böjda nackarnas stad. | [länk](https://en.wikipedia.org/wiki/Puma_%28brand%29) |
| 2 | Vanlig | Vilken läsk uppfanns i Tyskland under andra världskriget, när Coca-Cola-sirapen tog slut? | Fanta | Den gjordes av rester som vassle och äppelmassa. Namnet kom när chefen bad personalen använda sin "Fantasie". | [länk](https://en.wikipedia.org/wiki/Fanta) |
| 2 | Vanlig | Från vilken stad lockade Råttfångaren enligt sagan bort först råttorna och sedan barnen? | Hameln | På gatan där barnen sist sågs är det än i dag förbjudet att spela musik. | [länk](https://en.wikipedia.org/wiki/Pied_Piper_of_Hamelin) |
| 2 | Vanlig | Vad händer med ballongerna i Nenas hit "99 Luftballons"? | De misstas för ufon | Idén kom på en Rolling Stones-konsert i Västberlin, där bandet såg ballonger driva mot muren. | [länk](https://en.wikipedia.org/wiki/99_Luftballons) |
| 2 | Vanlig | Vilket bayerskt slott med spetsiga torn inspirerade Disneys Törnrosaslott? | Neuschwanstein | Kung Ludwig II hann aldrig bli klar. Bara sex veckor efter hans död släpptes betalande turister in. | [länk](https://en.wikipedia.org/wiki/Neuschwanstein_Castle) |
| 2 | Vanlig | Vad avlades taxen, tyskarnas Dachshund, fram för att jaga? | Grävling | Namnet betyder helt enkelt "grävlingshund". Taxen Waldi var maskot vid OS i München 1972. | [länk](https://en.wikipedia.org/wiki/Dachshund) |
| 2 | Vanlig | Vad är i den stora pappstruten, Schultüte, som tyska barn får första skoldagen? | Godis och små presenter | Traditionen är över 200 år gammal. Förr sa man att strutarna växte på ett träd i skolan. När de var stora nog var man redo att börja. | [länk](https://en.wikipedia.org/wiki/Schult%C3%BCte) |
| 2 | Ordna | Tyska snilleblixtar: ordna dem, äldst först | Tryckpressen, Benz bil, Röntgenstrålar, MP3-formatet | MP3-forskarna finslipade ljudet med Suzanne Vegas "Tom’s Diner", som de spelade om och om igen. | [länk](https://en.wikipedia.org/wiki/Aspirin) |
| 2 | Ordna | Berlins landmärken: ordna efter när de stod klara | Brandenburger Tor, Olympiastadion, Tv-tornet, Riksdagens glaskupol | Napoleon tog med sig fyrspannet från Brandenburger Tor till Paris som krigsbyte. Det kom tillbaka 1814. | [länk](https://en.wikipedia.org/wiki/Brandenburg_Gate) |
| 2 | Ordna | Den tyska julen: vad kommer först? | Första ljuset i adventskransen, Sankt Nikolaus fyller skorna, Julklapparna delas ut, De tre vise männen knackar på | Barn utklädda till vise män skriver året och C+M+B med krita på dörren, som en välsignelse. | [länk](https://en.wikipedia.org/wiki/Christmas_in_Germany) |
| 2 | Ordna | Skål i Tyskland! Börja med det glas som rymmer minst | Stange i Köln, En Halbe, Mass, Stövel på ölhak | I Köln byter kyparen ditt tomma glas mot ett nytt tills du lägger underlägget ovanpå. | [länk](https://en.wikipedia.org/wiki/Beer_glassware) |
| 2 | Siffran | Ungefär hur många miljoner besökare har Oktoberfest per år? | 6,5 miljoner, ±1,5 | På hittegodset har man genom åren hittat löständer, vigselringar och en toalettborste. | [länk](https://en.wikipedia.org/wiki/Oktoberfest) |
| 2 | Siffran | Hur många ingredienser fick öl innehålla enligt Bayerns renhetslag från 1516? | 3 ingredienser, ±0 | Vatten, korn och humle. Jästen nämns inte. | [länk](https://en.wikipedia.org/wiki/Reinheitsgebot) |
| 2 | Siffran | Hur många cent får man i pant (Pfand) för en burk i Tyskland? | 25 cent, ±5 | Många ställer tomflaskor bredvid papperskorgen, så att den som samlar pant slipper gräva. | [länk](https://en.wikipedia.org/wiki/Container-deposit_legislation) |
| 2 | Störst | Vilken stad har flest broar? | Hamburg (ca 2 500), inte Venedig (ca 400) | Hamburg har fler broar än Venedig, Amsterdam och London tillsammans. | [länk](https://en.wikipedia.org/wiki/Hamburg) |
| 2 | Störst | Vad sålde Volkswagen flest av 2019: bilar av märket Volkswagen eller sin egen currywurst? | Currywurst (ca 7 miljoner), inte Bilar (ca 6,3 miljoner) | Korven görs i fabriken i Wolfsburg och har ett eget reservdelsnummer. | [länk](https://en.wikipedia.org/wiki/Volkswagen_currywurst) |
| 2 | Störst | Vem kom först av de två godingarna? | Steiffs teddybjörn (1902), inte Haribos gummibjörn (1922) | Margarete Steiff grundade företaget. Hon satt i rullstol efter polio och började med nåldynor formade som elefanter. | [länk](https://en.wikipedia.org/wiki/Teddy_bear) |
| 2 | Störst | Vilken folkvagn har tillverkats i flest exemplar? | Golf (över 37 miljoner), inte Bubblan (typ 1) (ca 21,5 miljoner) | Den sista klassiska Bubblan rullade ut i Mexiko 2003, till tonerna av en mariachiorkester. | [länk](https://en.wikipedia.org/wiki/Volkswagen_Golf) |
| 2 | Störst | Vilket tyskt kyrktorn är högst? | Ulms domkyrka (161,5 m), inte Kölnerdomen (157 m) | Ulm var världens högsta kyrka i över hundra år, fram till att Sagrada Família i Barcelona gick om. | [länk](https://en.wikipedia.org/wiki/Ulm_Minster) |
| 3 | Vanlig | Vad är Ampelmännchen, som har blivit kultfigur i Berlin? | Gubben i trafikljuset | Han kommer från Östberlin och har hatt. När de skulle bytas ut efter återföreningen protesterade folk. | [länk](https://en.wikipedia.org/wiki/Ampelm%C3%A4nnchen) |
| 3 | Vanlig | Vad samlas miljontals tyskar kring klockan 20.15 på söndagar? | Deckarserien Tatort | Serien har gått sedan 1970, och poliserna byts ut beroende på vilken stad det är som mördas i. | [länk](https://en.wikipedia.org/wiki/Tatort) |
| 3 | Vanlig | Vad är en Strandkorb, som står i hundratal vid tyska kusten? | En flätad strandsoffa med tak | En korgmakare i Rostock gjorde den första 1882 åt en kvinna med reumatism som ville sitta på stranden. | [länk](https://en.wikipedia.org/wiki/Strandkorb) |
| 3 | Vanlig | Vad gör gästerna på en Polterabend, festen före bröllopet? | Krossar porslin | Brudparet får sopa upp skärvorna tillsammans, som träning inför äktenskapet. Glas får man inte krossa. | [länk](https://en.wikipedia.org/wiki/Polterabend) |
| 3 | Vanlig | Vad är Kummerspeck, ordagrant "sorgfläsk"? | Kilon man tröstätit sig till | Tyskan bygger gärna ihop ord. En handske heter Handschuh, alltså handsko. | [länk](https://en.wiktionary.org/wiki/Kummerspeck) |
| 3 | Vanlig | Hur blev Bertha Benz historisk 1888? | Hon gjorde första långa bilresan | Hon tog makens bil utan att fråga, tankade på ett apotek och rensade bränsleröret med en hattnål. | [länk](https://en.wikipedia.org/wiki/Bertha_Benz) |
| 3 | Vanlig | Vad är speciellt med lokaltåget i Wuppertal? | Det hänger under rälsen | 1950 fick elefantungen Tuffi åka med som reklam. Hon hoppade ut genom väggen, landade i floden och klarade sig. | [länk](https://en.wikipedia.org/wiki/Wuppertal_Schwebebahn) |
| 3 | Vanlig | Varför springer Lola genom Berlin i filmen "Spring Lola"? | Hon måste få fram pengar på 20 minuter | Historien spelas upp tre gånger, och små slumpar ger tre helt olika slut. | [länk](https://en.wikipedia.org/wiki/Run_Lola_Run) |
| 3 | Ordna | Följ med på båttur nerför Rhen mot havet. Vilken stad passerar du först? | Mannheim, Mainz, Köln, Düsseldorf | Köln och Düsseldorf tävlar om allt. Beställ aldrig en Altbier i Köln eller en Kölsch i Düsseldorf. | [länk](https://en.wikipedia.org/wiki/Rhine) |
| 3 | Ordna | Tysklands VM-guld i fotboll: ordna finalstäderna, äldst först | Bern, München, Rom, Rio de Janeiro | Segern 1954 mot storfavoriten Ungern kallas miraklet i Bern. Laget hade skor med skruvbara dobbar från Adi Dassler. | [länk](https://en.wikipedia.org/wiki/Germany_national_football_team) |
| 3 | Siffran | Ungefär hur många sorters bröd räknar man med i Tyskland? | 3000 sorter, ±500 | Bagarna för register över sorterna, och varje år utses Årets bröd. | [länk](https://en.wikipedia.org/wiki/German_bread) |
| 3 | Siffran | Ungefär hur många liter öl dricker en tysk i snitt per år? | 90 liter, ±15 | Tjeckerna dricker ännu mer, runt 140 liter. Tyskarnas siffra har sjunkit i flera årtionden. | [länk](https://en.wikipedia.org/wiki/List_of_countries_by_beer_consumption_per_capita) |
| 3 | Siffran | Hur många bokstäver har det tyska lagordet Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz? | 63 bokstäver, ±8 | Det handlar om vem som ska övervaka märkningen av nötkött. Lagen avskaffades 2013, till skrivmaskinernas lättnad. | [länk](https://en.wikipedia.org/wiki/Rinderkennzeichnungs-_und_Rindfleischetikettierungs%C3%BCberwachungsaufgaben%C3%BCbertragungsgesetz) |
| 3 | Siffran | Hur många år dröjde det från att Kölnerdomen påbörjades tills den var klar? | 632 år, ±120 | En byggkran av trä stod kvar på det halvfärdiga tornet i ungefär 400 år och blev stadens kännetecken. | [länk](https://en.wikipedia.org/wiki/Cologne_Cathedral) |

### USA (63)

| p | Typ | Fråga | Svar | Fun fact | Källa |
|---|---|---|---|---|---|
| 1 | Vanlig | Vilken fågel står på bordet på Thanksgiving? | Kalkon | Varje år benådar presidenten en kalkon vid Vita huset. Den slipper ugnen och får flytta till en gård. | [länk](https://en.wikipedia.org/wiki/National_Thanksgiving_Turkey_Presentation) |
| 1 | Vanlig | Varför skjuter amerikaner fyrverkerier den 4 juli? | Landet firar sin självständighet | Två av grundarna, John Adams och Thomas Jefferson, dog båda den 4 juli 1826, exakt 50 år efteråt. | [länk](https://en.wikipedia.org/wiki/Independence_Day_%28United_States%29) |
| 1 | Vanlig | Vilken sport avgörs i Super Bowl? | Amerikansk fotboll | Bara på Thanksgiving äter amerikanerna mer mat än den söndagen. Kycklingvingar går åt i miljardtal. | [länk](https://en.wikipedia.org/wiki/Super_Bowl) |
| 1 | Vanlig | I vilken sport reser sig hela publiken och sjunger i sjunde inningen? | Baseball | Låten heter "Take Me Out to the Ball Game". Mannen som skrev texten hade då aldrig sett en match. | [länk](https://en.wikipedia.org/wiki/Seventh-inning_stretch) |
| 1 | Vanlig | Vad menar amerikaner med "soccer"? | Vanlig fotboll | Ordet är faktiskt brittiskt. Studenter i Oxford kortade av "association football". | [länk](https://en.wikipedia.org/wiki/Soccer_%28word%29) |
| 1 | Vanlig | Vilken stad kallas "The Big Apple"? | New York | En sportjournalist gjorde namnet känt på 1920-talet. Han hade hört det bland stallskötare i hästsporten. | [länk](https://en.wikipedia.org/wiki/Big_Apple) |
| 1 | Vanlig | Vad stod det från början på den berömda Hollywoodskylten? | Hollywoodland | Skylten från 1923 var reklam för ett villaområde och skulle bara sitta uppe i ungefär ett och ett halvt år. | [länk](https://en.wikipedia.org/wiki/Hollywood_Sign) |
| 1 | Vanlig | Vilken musik växte fram i New Orleans omkring år 1900? | Jazz | Där kan även begravningar svänga. Orkestern spelar sorgligt på vägen dit och glatt på vägen hem. | [länk](https://en.wikipedia.org/wiki/New_Orleans) |
| 1 | Vanlig | Vilken musik är staden Nashville mest känd för? | Country | Radioprogrammet Grand Ole Opry har sänts därifrån sedan 1925. Där föll country i smaken på hela landet. | [länk](https://en.wikipedia.org/wiki/Grand_Ole_Opry) |
| 1 | Vanlig | Vad vill barnen ha när de ropar "trick or treat" på Halloween? | Godis | Barnen hotar egentligen med ett bus om de inte får något. De flesta väljer att betala. | [länk](https://en.wikipedia.org/wiki/Trick-or-treating) |
| 1 | Vanlig | Vem bodde på Graceland i Memphis? | Elvis Presley | Bakom huset finns en egen squashhall, och inne i det berömda djungelrummet är även taket klätt med matta. | [länk](https://en.wikipedia.org/wiki/Graceland) |
| 1 | Vanlig | Vilken dryck blandade apotekaren John Pemberton till i Atlanta 1886? | Coca-Cola | Den såldes som medicin mot huvudvärk och trötthet. Första året gick det åt ungefär nio glas om dagen. | [länk](https://en.wikipedia.org/wiki/John_Pemberton) |
| 1 | Vanlig | Vilken färg har amerikanska skolbussar? | Gula | Nyansen bestämdes på en konferens 1939, för att svart text på gult syns bäst i gryningen. | [länk](https://en.wikipedia.org/wiki/School_bus_yellow) |
| 1 | Vanlig | Vilken tecknad familj bor i Springfield? | The Simpsons | De flesta i familjen är döpta efter skaparen Matt Groenings egna släktingar. Bart är en omkastning av "brat", snorunge. | [länk](https://en.wikipedia.org/wiki/The_Simpsons) |
| 1 | Vanlig | Vilken stad i öknen kallas "Sin City"? | Las Vegas | De flesta kända kasinona ligger inte i själva staden, utan strax utanför gränsen i orten Paradise. | [länk](https://en.wikipedia.org/wiki/Las_Vegas_Strip) |
| 1 | Vanlig | Vilken rovfågel finns på nästan allt från dollarsedlar till pass i USA? | Vithövdad havsörn | Dess eget läte är ett ynkligt pipande. På film dubbas den ofta med skriket från en röd vråk. | [länk](https://en.wikipedia.org/wiki/Bald_eagle) |
| 1 | Vanlig | Vem är det gröna monstret som stjäl julen hos Dr. Seuss? | Grinchen | I boken från 1957 är han svartvit med röda ögon. Den gröna färgen kom först med tv-filmen. | [länk](https://en.wikipedia.org/wiki/How_the_Grinch_Stole_Christmas!) |
| 1 | Siffran | Hur många spelare per lag är på planen i basket, en sport från Massachusetts? | 5 spelare, ±0 | James Naismith hittade på spelet 1891 med två persikokorgar. Någon fick klättra upp efter bollen vid varje mål. | [länk](https://en.wikipedia.org/wiki/Basketball) |
| 1 | Siffran | Hur gammal måste man vara för att köpa en öl i USA? | 21 år, ±0 | Man får alltså köra bil, gifta sig och rösta flera år innan man får skåla för det. | [länk](https://en.wikipedia.org/wiki/Legal_drinking_age) |
| 1 | Störst | Vad fanns redan när det andra grundades? | Universitetet Harvard (1636), inte Landet USA (1776) | När Harvard öppnade fanns varken Sir Isaac Newton eller hans tyngdlag än. | [länk](https://en.wikipedia.org/wiki/Harvard_University) |
| 1 | Störst | Var finns det flest tunnelbanestationer? | New York (472), inte Stockholm (100) | New Yorks tunnelbana går dygnet runt, alla dagar om året. | [länk](https://en.wikipedia.org/wiki/New_York_City_Subway) |
| 2 | Ordna | Bilsemester från kust till kust: vilken stad kommer du till först om du startar i öster? | New York, Chicago, Denver, Los Angeles | Rekordet mellan New York och Los Angeles, helt olagligt, ligger på under 26 timmar. | [länk](https://en.wikipedia.org/wiki/U.S._Route_66) |
| 2 | Ordna | Följ ett barn genom den amerikanska skolan. Vad kommer först? | Kindergarten, Elementary school, Middle school, High school | Förstaårseleven i high school heter freshman och den i fjärde året senior. Däremellan är man sophomore och junior. | [länk](https://en.wikipedia.org/wiki/Education_in_the_United_States) |
| 2 | Vanlig | Vad är det i en Philly cheesesteak? | Skivad biff och smält ost i bröd | Den uppfanns av en korvgubbe i Philadelphia. Många där vill ha den med Cheez Whiz, en ostsås på burk. | [länk](https://en.wikipedia.org/wiki/Cheesesteak) |
| 2 | Vanlig | Vad lägger man mellan kexen i en s’more vid lägerelden? | Marshmallow och choklad | Namnet är en sammandragning av "some more". Receptet trycktes i en scoutbok på 1920-talet. | [länk](https://en.wikipedia.org/wiki/S'more) |
| 2 | Vanlig | Hur mycket dricks räknar servitören med på en restaurang i USA? | Runt 15–20 procent | Serveringspersonal får ha mycket låg grundlön i många delstater, eftersom dricksen räknas in. | [länk](https://en.wikipedia.org/wiki/Gratuity) |
| 2 | Vanlig | Hur vet murmeldjuret Punxsutawney Phil att vintern blir lång? | Han ser sin egen skugga | Han har rätt i mindre än hälften av fallen. Enligt hans fans beror det på tolken. | [länk](https://en.wikipedia.org/wiki/Punxsutawney_Phil) |
| 2 | Vanlig | Vad är Old Faithful i Yellowstone, som turister sitter och väntar på? | En gejser | Den sprutar ungefär 20 gånger om dagen. Förr tvättade man kläder i den. | [länk](https://en.wikipedia.org/wiki/Old_Faithful) |
| 2 | Vanlig | Vilken president finns inte uthuggen i Mount Rushmore? | John F. Kennedy | Den fjärde är Theodore Roosevelt. Näsorna är sex meter långa. | [länk](https://en.wikipedia.org/wiki/Mount_Rushmore) |
| 2 | Vanlig | Vad gör man på en "tailgate party" utanför en fotbollsarena? | Grillar och festar vid bilen | "Tailgate" är bakluckan på en pickup, som får bli bord. Somliga kommer dit utan att ens ha biljett till matchen. | [länk](https://en.wikipedia.org/wiki/Tailgate_party) |
| 2 | Vanlig | Vad köpte USA av Ryssland 1867, till mångas skratt? | Alaska | Priset blev ungefär två cent per tunnland. Sedan hittade man guld, och därefter olja. | [länk](https://en.wikipedia.org/wiki/Alaska_Purchase) |
| 2 | Vanlig | Vilken kaffekedja från Seattle är döpt efter en styrman i romanen Moby Dick? | Starbucks | Grundarna var nära att välja Pequod, namnet på båten i boken. | [länk](https://en.wikipedia.org/wiki/Starbucks) |
| 2 | Vanlig | Vad ska Ruth Wakefield enligt historien ha fått av Nestlé för receptet på chocolate chip cookies? | Livstids förbrukning av choklad | Själv berättade hon att hon blev lovad en dollar. Kakorna bakades på hennes värdshus Toll House i Massachusetts. | [länk](https://en.wikipedia.org/wiki/Chocolate_chip_cookie) |
| 2 | Vanlig | Vad är General Sherman i Kalifornien? | Ett jätteträd | Det är världens största träd räknat i volym och över 2 000 år gammalt. Vid skogsbränder slås det in i folie. | [länk](https://en.wikipedia.org/wiki/General_Sherman_%28tree%29) |
| 2 | Vanlig | Vad betyder "y’all", som man hör överallt i södern? | Ni allihop | Är det riktigt många säger somliga "all y’all". | [länk](https://en.wikipedia.org/wiki/Y'all) |
| 2 | Vanlig | Vad har du gjort om du blir stoppad för "jaywalking"? | Gått över gatan på fel ställe | "Jay" var slang för en bortkommen lantis. Bilbranschen gjorde ordet populärt på 1920-talet. | [länk](https://en.wikipedia.org/wiki/Jaywalking) |
| 2 | Vanlig | Vad kastas från vagnarna under karnevalen Mardi Gras i New Orleans? | Halsband av plastpärlor | Efter karnevalen 2018 hade staden rensat upp över 40 ton pärlhalsband ur avloppsbrunnarna. | [länk](https://en.wikipedia.org/wiki/Mardi_Gras_in_New_Orleans) |
| 2 | Vanlig | Vad tävlar amerikanska barn i när de är med i en "spelling bee"? | Stavning | 2019 tog de svåra orden slut i den nationella finalen. Då fick åtta barn dela på segern. | [länk](https://en.wikipedia.org/wiki/Scripps_National_Spelling_Bee) |
| 2 | Ordna | Amerikanska mynt: ordna efter värde, minst först | Penny, Nickel, Dime, Quarter | En dime är mindre än en penny men värd tio gånger mer. Den gjordes förr av silver. | [länk](https://en.wikipedia.org/wiki/Coins_of_the_United_States_dollar) |
| 2 | Ordna | Ordna artisterna efter debutalbum, äldst först | Elvis Presley, Michael Jackson, Madonna, Taylor Swift | Michael Jackson var bara 13 år när hans första soloskiva kom. | [länk](https://en.wikipedia.org/wiki/Elvis_Presley_%28album%29) |
| 2 | Ordna | Fyra presidenter: vem flyttade in i ämbetet först? | George Washington, Abraham Lincoln, Franklin D. Roosevelt, John F. Kennedy | Lincoln var också en fruktad brottare. Han är invald i brottningens Hall of Fame. | [länk](https://en.wikipedia.org/wiki/List_of_presidents_of_the_United_States) |
| 2 | Ordna | Amerikanska jättar: vem öppnade först? | Coca-Cola, McDonald’s, Subway, Starbucks | Subway startades av en 17-åring som ville ha råd att läsa till läkare. | [länk](https://en.wikipedia.org/wiki/McDonald's) |
| 2 | Siffran | Hur många ränder har USA:s flagga? | 13 ränder, ±0 | En för varje koloni som bröt sig loss. En tid gjorde man en flagga med 15 ränder, men det blev ohållbart. | [länk](https://en.wikipedia.org/wiki/Flag_of_the_United_States) |
| 2 | Siffran | Vilket år öppnade Disneyland i Kalifornien? | 1955, ±6 | Invigningen var kaos. Biljetter hade förfalskats och asfalten var så färsk att klackar fastnade. | [länk](https://en.wikipedia.org/wiki/Disneyland) |
| 2 | Störst | Vilken revolution kom först? | Den amerikanska (1775), inte Den franska (1789) | Fransmännen hjälpte amerikanerna så frikostigt att statskassan tog slut. Det bidrog till deras egen revolution. | [länk](https://en.wikipedia.org/wiki/American_Revolution) |
| 2 | Störst | Vad är störst, delstaten eller landet? | Texas (696 000 km²), inte Frankrike i Europa (552 000 km²) | I Texas finns en ranch som är större än Luxemburg: King Ranch. | [länk](https://en.wikipedia.org/wiki/Texas) |
| 2 | Störst | Vilken skyskrapa i New York är högst? | One World Trade Center (541 m), inte Empire State Building (443 m) | Höjden 1 776 fot är ingen slump. Det är året då USA blev självständigt. | [länk](https://en.wikipedia.org/wiki/One_World_Trade_Center) |
| 2 | Siffran | Hur många sekunder varade bröderna Wrights första motorflygning 1903? | 12 sekunder, ±2 | Den blev 37 meter lång, kortare än avståndet mellan vingspetsarna på en jumbojet. | [länk](https://en.wikipedia.org/wiki/Wright_Flyer) |
| 2 | Störst | Vilka är flest? | Kanadensarna (ca 41 miljoner), inte Kalifornierna (ca 39 miljoner) | Kalifornien låg länge före. Kanada gick om omkring 2022. | [länk](https://en.wikipedia.org/wiki/California) |
| 2 | Störst | Vilken stad ligger längst västerut? | Reno, Nevada (119,8° V), inte Los Angeles (118,2° V) | Kaliforniens kust böjer av kraftigt åt öster, så ökenstaden vinner. | [länk](https://en.wikipedia.org/wiki/Reno,_Nevada) |
| 3 | Vanlig | Vad kan en dam i södern egentligen mena när hon ler och säger "bless your heart"? | Att du är lite dum | Frasen kan också vara helt uppriktig. Det gäller att lyssna på tonen. | [länk](https://en.wikipedia.org/wiki/Bless_your_heart) |
| 3 | Vanlig | Vad är grits, som serveras till frukost i sydstaterna? | Majsgröt | Rätten kommer från ursprungsfolken. Georgia har gjort den till officiell delstatsmat. | [länk](https://en.wikipedia.org/wiki/Grits) |
| 3 | Vanlig | Vad får du om du beställer "biscuits and gravy" i en diner? | Mjuka scones med vit köttsås | En amerikansk "biscuit" är alltså inte ett kex. Det heter "cookie" eller "cracker". | [länk](https://en.wikipedia.org/wiki/Biscuits_and_gravy) |
| 3 | Vanlig | Vilket språk använde marinkåren som hemlig kod under andra världskriget? | Navajo | En stridsvagn kallades "sköldpadda" på navajo. Koden knäcktes aldrig av fienden. | [länk](https://en.wikipedia.org/wiki/Code_talker) |
| 3 | Vanlig | Vad lovade över två miljoner människor på Facebook att göra tillsammans 2019? | Storma Area 51 | Planen var att springa fortare än kulorna och "få se rymdvarelserna". Runt 150 personer kom fram till grinden. | [länk](https://en.wikipedia.org/wiki/Storm_Area_51) |
| 3 | Vanlig | Vad patenterade Levi Strauss och skräddaren Jacob Davis 1873? | Nitar i byxor | Kunderna klagade på att fickorna sprack. Davis hade inte råd med patentet och skrev till tyghandlaren Strauss. | [länk](https://en.wikipedia.org/wiki/Jacob_W._Davis) |
| 3 | Vanlig | Vilken grönsak står det om på registreringsskyltarna i Idaho? | Potatis | "Famous Potatoes" står det. På nyårsafton sänker de en jättepotatis i huvudstaden Boise. | [länk](https://en.wikipedia.org/wiki/Idaho) |
| 3 | Ordna | Amerikanska köksmått: ordna dem, minst först | Cup, Pint, Quart, Gallon | Varje steg är en fördubbling, utom det sista som är fyra gånger så stort. | [länk](https://en.wikipedia.org/wiki/United_States_customary_units) |
| 3 | Ordna | Vilken delstat kom med i USA först? | Delaware, Texas, Kalifornien, Hawaii | Delaware har "The First State" på sina registreringsskyltar och missar aldrig chansen att påpeka det. | [länk](https://en.wikipedia.org/wiki/List_of_U.S._states_by_date_of_admission_to_the_Union) |
| 3 | Siffran | Hur hög är Frihetsgudinnan från marken till facklan? | 93 meter, ±12 | Hon var kopparbrun från början. Det gröna är ärg som skyddar plåten, som bara är lite drygt två millimeter tjock. | [länk](https://en.wikipedia.org/wiki/Statue_of_Liberty) |
| 3 | Siffran | Hur lång var Route 66 mellan Chicago och Santa Monica? | 3940 km, ±500 | Vägen ströks ur nätet 1985. En bit i New Mexico spelade en patriotisk sång om man höll rätt fart över räfflorna. | [länk](https://en.wikipedia.org/wiki/U.S._Route_66) |
| 3 | Siffran | Hur många rum finns det i Vita huset? | 132 rum, ±25 | Dessutom 35 toaletter, en bowlingbana och en biograf. | [länk](https://en.wikipedia.org/wiki/White_House) |
| 3 | Siffran | Vilken temperatur uppmättes i Death Valley i juli 1913, det officiella världsrekordet? | 56,7 °C, ±4 | Orten heter passande nog Furnace Creek, ungefär "Ugnsbäcken". | [länk](https://en.wikipedia.org/wiki/Death_Valley) |

### Italien (63)

| p | Typ | Fråga | Svar | Fun fact | Källa |
|---|---|---|---|---|---|
| 1 | Vanlig | En pizza margherita har samma färger som Italiens flagga. Vad är det gröna? | Basilika | Den ska ha döpts efter drottning Margherita när hon besökte Neapel 1889. | [länk](https://en.wikipedia.org/wiki/Pizza_Margherita) |
| 1 | Vanlig | Vilken stad räknas som pizzans hemstad? | Neapel | Pizzabagarnas hantverk där är med på Unescos lista över immateriellt kulturarv. Gräddningen tar högst 90 sekunder. | [länk](https://en.wikipedia.org/wiki/Neapolitan_pizza) |
| 1 | Vanlig | Hur är pastan kokt om den är "al dente"? | Med lite tuggmotstånd | Det betyder "till tanden". Pasta som kokas så ger dessutom ett jämnare blodsocker. | [länk](https://en.wikipedia.org/wiki/Al_dente) |
| 1 | Vanlig | Vad lägger en äkta romare aldrig i en carbonara? | Grädde | Krämigheten kommer av ägg och ost som rörs ner i den varma pastan. Kinden på grisen, guanciale, sköter resten. | [länk](https://en.wikipedia.org/wiki/Carbonara) |
| 1 | Vanlig | Vad beställer man i en gelateria? | Glass | Gelato vispas långsammare än vanlig glass och innehåller mindre luft. Därför smakar den mer. | [länk](https://en.wikipedia.org/wiki/Gelato) |
| 1 | Vanlig | Vem är "nonna", som alltid lagar för mycket mat? | Mormor eller farmor | I Italien har mor- och farföräldrar en egen dag, den 2 oktober. | [länk](https://en.wikipedia.org/wiki/Grandmother) |
| 1 | Vanlig | Vilken sport pratar italienare om när de säger "calcio"? | Fotboll | Ordet betyder egentligen spark. Det är dessutom italienska för grundämnet kalcium. | [länk](https://en.wiktionary.org/wiki/calcio) |
| 1 | Vanlig | Vad åker man i Venedig i stället för buss? | Båt | Även ambulansen, sopbilen och begravningsbilen är båtar. | [länk](https://en.wikipedia.org/wiki/Vaporetto) |
| 1 | Vanlig | När började tornet i Pisa luta? | Redan under bygget | Marken var för mjuk redan vid tredje våningen. Arkitekterna byggde de övre våningarna lite sneda för att rätta till det. | [länk](https://en.wikipedia.org/wiki/Leaning_Tower_of_Pisa) |
| 1 | Vanlig | Vilken vulkan begravde Pompeji år 79? | Vesuvius | Väggarna är fulla av klotter. En hälsning lyder ungefär: "Vägg, det är ett under att du inte rasat av allt trams." | [länk](https://en.wikipedia.org/wiki/Pompeii) |
| 1 | Vanlig | Vad betyder Vespa, namnet på den italienska skotern? | Geting | Chefen Enrico Piaggio hörde motorn surra, såg den smala midjan och utbrast att den liknade en geting. | [länk](https://en.wikipedia.org/wiki/Vespa) |
| 1 | Vanlig | Vad tar en bank i norra Italien emot som säkerhet för lån? | Parmesanost | Banken Credem har enorma lager där hundratusentals ostar får mogna under tiden. | [länk](https://en.wikipedia.org/wiki/Parmigiano_Reggiano) |
| 1 | Vanlig | Vilket djur stegrar sig på Ferraris märke? | En häst | Hästen satt först på flygaresset Francesco Baraccas plan. Hans mamma föreslog att Enzo Ferrari skulle ta över den. | [länk](https://en.wikipedia.org/wiki/Ferrari) |
| 1 | Vanlig | Vad ska man kasta i Fontana di Trevi för att få återvända till Rom? | Ett mynt | Ungefär 3 000 euro om dagen hamnar där. Pengarna går till hjälp åt behövande. | [länk](https://en.wikipedia.org/wiki/Trevi_Fountain) |
| 1 | Vanlig | Vem är den italienska trädockan vars näsa växer när han ljuger? | Pinocchio | I originalboken slår han ihjäl den pratande syrsan med en hammare redan i fjärde kapitlet. | [länk](https://en.wikipedia.org/wiki/The_Adventures_of_Pinocchio) |
| 1 | Vanlig | Vilken nöt är det i Nutella, som kommer från Piemonte? | Hasselnöt | Efter kriget var kakao dyrt, så konditorn Pietro Ferrero drygade ut chokladen med nötter. | [länk](https://en.wikipedia.org/wiki/Nutella) |
| 1 | Vanlig | Vad målade Michelangelo i Sixtinska kapellet mellan 1508 och 1512? | Taket | Han låg inte ner, som många tror. Han stod upp med nacken bakåt och skrev en gnällig dikt om hur ont det gjorde. | [länk](https://en.wikipedia.org/wiki/Sistine_Chapel_ceiling) |
| 1 | Vanlig | När på dagen är det dags för aperitivo? | Strax före middagen | I Milano är tilltugget ibland så generöst att det blir hela middagen. Då kallas det apericena. | [länk](https://en.wikipedia.org/wiki/Ap%C3%A9ritif_and_digestif) |
| 1 | Siffran | Hur många kullar byggdes Rom på, enligt traditionen? | 7 kullar, ±0 | En av dem, Capitolium, har gett oss ordet kapitol. Vatikankullen räknas inte in bland dem. | [länk](https://en.wikipedia.org/wiki/Seven_hills_of_Rome) |
| 1 | Störst | Vilken italiensk klassiker lämnade fabriken först? | Vespan (1946), inte Nutella (1964) | Under namnet Supercrema fanns en föregångare till Nutella redan 1951. | [länk](https://en.wikipedia.org/wiki/Nutella) |
| 1 | Störst | Vilket torn sticker upp mest? | Kaknästornet i Stockholm (155 m), inte Lutande tornet i Pisa (ca 56 m) | Tornet i Pisa rätades upp ungefär 40 centimeter runt år 2000. Man vågade inte ta bort hela lutningen, för turisternas skull. | [länk](https://en.wikipedia.org/wiki/Leaning_Tower_of_Pisa) |
| 2 | Ordna | Tåg genom stöveln: vilken stad passerar du först om du åker från Alperna och söderut? | Milano, Florens, Rom, Palermo | Tåget till Sicilien körs ombord på en färja, vagn för vagn, med passagerarna kvar i. | [länk](https://en.wikipedia.org/wiki/Autostrada_A1_%28Italy%29) |
| 2 | Ordna | En italiensk matdag: ordna måltiderna, tidigast först | Colazione, Pranzo, Aperitivo, Cena | Colazione är ofta bara en kaffe och en söt bulle, gärna stående i en bar. | [länk](https://en.wikipedia.org/wiki/Italian_meal_structure) |
| 2 | Vanlig | Vilken dryck höjer ögonbrynen i Italien om du beställer den efter middagen? | Cappuccino | Så mycket mjölk hör till frukosten, tycker italienarna. Namnet kommer från kapucinmunkarnas bruna kåpor. | [länk](https://en.wikipedia.org/wiki/Cappuccino) |
| 2 | Vanlig | Vad får du om du bara ber om "un caffè" i en italiensk bar? | En espresso | Ber du om "latte" får du ett glas mjölk. | [länk](https://en.wikipedia.org/wiki/Espresso) |
| 2 | Vanlig | Vad betyder "tiramisù" ordagrant? | Dra upp mig | Det syftar på kaffet, som piggar upp. Efterrätten är yngre än många tror, troligen från 1960-talet. | [länk](https://en.wikipedia.org/wiki/Tiramisu) |
| 2 | Vanlig | Varför är halva Italien stängt den 15 augusti? | Det är Ferragosto, sommarhelgen | Traditionen går tillbaka till kejsar Augustus, som gav folket ledigt efter skörden. | [länk](https://en.wikipedia.org/wiki/Ferragosto) |
| 2 | Vanlig | Vem flyger på kvast till italienska barn natten till den 6 januari? | Häxan Befana | Snälla barn får godis i strumpan och stygga får kol. I dag är kolet gjort av svart socker. | [länk](https://en.wikipedia.org/wiki/Befana) |
| 2 | Vanlig | Vad gör italienarna på "la passeggiata"? | Flanerar på kvällen | Man går långsamt, klär upp sig lite och ser till att bli sedd. | [länk](https://en.wiktionary.org/wiki/passeggiata) |
| 2 | Vanlig | Vad är det i cacio e pepe, förutom pasta? | Ost och svartpeppar | Namnet betyder helt enkelt ost och peppar. Konsten är att få såsen slät, för osten klumpar sig gärna. | [länk](https://en.wikipedia.org/wiki/Cacio_e_pepe) |
| 2 | Vanlig | Vad kan man vinna i hästloppet Palio i Siena även om jockeyn har ramlat av? | Hela loppet | Det är hästen som räknas. Stadsdelarna får också muta varandra, det hör till. | [länk](https://en.wikipedia.org/wiki/Palio_di_Siena) |
| 2 | Vanlig | Vilken italienare skickade 1901 radiosignaler över Atlanten? | Guglielmo Marconi | Signalen var bokstaven S i morse: tre korta. Marconi hade också biljett till Titanic men tog en annan båt. | [länk](https://en.wikipedia.org/wiki/Guglielmo_Marconi) |
| 2 | Vanlig | Vilken miniatyrrepublik ligger helt inne i Italien? | San Marino | Den kallar sig världens äldsta republik och räknar sitt år noll från år 301. | [länk](https://en.wikipedia.org/wiki/San_Marino) |
| 2 | Vanlig | På vilken ö ligger vulkanen Etna? | Sicilien | Etna puffar ibland ut perfekta rökringar. Folk kallar den Lady of the Rings. | [länk](https://en.wikipedia.org/wiki/Mount_Etna) |
| 2 | Vanlig | Vilken färg måste en gondol i Venedig ha? | Svart | Rika familjer försökte överglänsa varandra med prål på båtarna. Till slut bestämdes det i lag att alla skulle vara svarta. | [länk](https://en.wikipedia.org/wiki/Gondola) |
| 2 | Vanlig | Vad har gjort ön Murano utanför Venedig berömd? | Glas | Glasblåsarna tvingades flytta dit 1291, eftersom staden var rädd för bränder. | [länk](https://en.wikipedia.org/wiki/Venetian_glass) |
| 2 | Vanlig | Vilken italiensk festival inspirerade Eurovision Song Contest? | Sanremofestivalen | Den har hållits sedan 1951. Finalen slutar ofta långt efter midnatt, för ingen vågar korta ner den. | [länk](https://en.wikipedia.org/wiki/Sanremo_Music_Festival) |
| 2 | Vanlig | Vilket italienskt rockband med danskt namn vann Eurovision 2021? | Måneskin | Basisten Victoria är halvdansk och hittade på namnet i farten, inför en tävling för unga band. | [länk](https://en.wikipedia.org/wiki/M%C3%A5neskin) |
| 2 | Vanlig | Vem regisserade spaghettiwestern som "Den gode, den onde, den fule"? | Sergio Leone | Vilda västern i filmen är egentligen Spanien. Statisterna var spanska soldater. | [länk](https://en.wikipedia.org/wiki/Sergio_Leone) |
| 2 | Vanlig | Vilken rörelse startade italienare efter att en hamburgerkedja ville öppna vid Spanska trappan 1986? | Slow Food | Demonstranterna delade ut pennepasta till folk på gatan. Rörelsens symbol är en snigel. | [länk](https://en.wikipedia.org/wiki/Slow_Food) |
| 2 | Vanlig | Vilken italienare uppfann batteriet och har gett namn åt en elektrisk enhet? | Volta | Han staplade metallplattor med saltindränkt papp emellan. Napoleon blev så imponerad att han gjorde honom till greve. | [länk](https://en.wikipedia.org/wiki/Alessandro_Volta) |
| 2 | Ordna | Ordna rätterna i en stor italiensk middag, den som serveras först överst | Antipasto, Primo, Secondo, Dolce | Den som äter sig mätt på pastan är alltså bara halvvägs. | [länk](https://en.wikipedia.org/wiki/Italian_meal_structure) |
| 2 | Ordna | Pasta med ögonmått: ordna från smalast till bredast | Capellini, Spaghetti, Tagliatelle, Pappardelle | I Bologna finns ett officiellt mått på tagliatelle, gjutet i guld: 8 millimeter kokt. | [länk](https://en.wikipedia.org/wiki/List_of_pasta) |
| 2 | Ordna | Den eviga staden: vad hände först? | Romulus grundar Rom, enligt sagan, Julius Caesar mördas, Colosseum invigs, Peterskyrkan blir färdig | Caesar mördades vid Largo di Torre Argentina. I dag är ruinen hem för en stor kattkoloni. | [länk](https://en.wikipedia.org/wiki/History_of_Rome) |
| 2 | Siffran | Ungefär hur många åskådare rymde Colosseum? | 65000 åskådare, ±15000 | Biljetterna var krukskärvor med nummer på. Uppskattningarna går från 50 000 till 80 000. | [länk](https://en.wikipedia.org/wiki/Colosseum) |
| 2 | Siffran | Ungefär hur många sekunder ska det ta för en espresso att rinna ner i koppen? | 27 sekunder, ±7 | Går det fortare blir den sur, och tar det längre tid blir den besk. | [länk](https://en.wikipedia.org/wiki/Espresso) |
| 2 | Störst | Vilket land har flest VM-guld i fotboll? | Italien (4), inte Frankrike (2) | I finalen 2006 slog Italien just Frankrike på straffar, efter att Zinédine Zidane skallat Marco Materazzi. | [länk](https://en.wikipedia.org/wiki/FIFA_World_Cup) |
| 2 | Siffran | Hur många år måste äkta balsamvinäger från Modena lagras som minst? | 12 år, ±2 | Den som är märkt "extravecchio" har fått minst 25 år på sig. Familjer startade förr en tunna när en dotter föddes. | [länk](https://en.wikipedia.org/wiki/Traditional_balsamic_vinegar) |
| 2 | Störst | Vilken av Roms turistmagneter är äldst? | Colosseum (år 80), inte Pantheon (dagens) (ca år 126) | Pantheons kupol är fortfarande världens största i oarmerad betong. Den har ett hål mitt i taket, och golvet har avlopp. | [länk](https://en.wikipedia.org/wiki/Pantheon,_Rome) |
| 2 | Störst | Vad startade först, föreläsningarna eller kyrkbygget? | Universitetet i Bologna (1088), inte Notre-Dame i Paris, byggstarten (1163) | Bologna räknas som världens äldsta universitet i drift. Studenterna anställde lärarna och bötfällde dem om de kom sent. | [länk](https://en.wikipedia.org/wiki/University_of_Bologna) |
| 3 | Vanlig | Vilket instrument byggde Bartolomeo Cristofori i Florens omkring år 1700? | Pianot | Han kallade det en cembalo med "piano e forte", svagt och starkt. Bara tre av hans pianon finns kvar. | [länk](https://en.wikipedia.org/wiki/Bartolomeo_Cristofori) |
| 3 | Vanlig | Vad kastar invånarna i Ivrea på varandra under karnevalen? | Apelsiner | Röd mössa visar att man bara tittar på. Utan mössa är man ett lovligt mål. | [länk](https://en.wikipedia.org/wiki/Battle_of_the_Oranges) |
| 3 | Vanlig | På vilken italiensk ö blir ovanligt många över hundra år? | Sardinien | Särskilt männen utmärker sig. En del forskare misstänker att slarviga folkbokföringar har hjälpt till. | [länk](https://en.wikipedia.org/wiki/Blue_zone) |
| 3 | Vanlig | Vad upptäckte Galileo runt Jupiter 1610? | Fyra månar | Han ville kalla dem de mediceiska stjärnorna, för att ställa sig in hos den rika familjen Medici. | [länk](https://en.wikipedia.org/wiki/Galilean_moons) |
| 3 | Vanlig | Vilken Fellinifilm har gett oss ordet paparazzi? | La dolce vita | I filmen heter en påträngande pressfotograf Paparazzo. | [länk](https://en.wikipedia.org/wiki/Paparazzi) |
| 3 | Vanlig | Vad betydde hälsningen "ciao" från början, på venetianska? | Jag är din slav | Det var ungefär som svenskans "ödmjukaste tjänare". I dag säger man det bara till folk man känner. | [länk](https://en.wikipedia.org/wiki/Ciao) |
| 3 | Vanlig | Vad svarar man när någon önskar lycka till med "in bocca al lupo", i vargens mun? | Crepi!, må den dö | Att bara säga tack anses ge otur, precis som när någon säger "spotta och spänn" i Sverige. | [länk](https://en.wikipedia.org/wiki/In_bocca_al_lupo) |
| 3 | Vanlig | Vilket tal ger otur i Italien och saknas som rad på flera flygplan? | 17 | De romerska siffrorna XVII kan kastas om till VIXI, "jag har levt". Alltså: jag är död. | [länk](https://en.wikipedia.org/wiki/Heptadecaphobia) |
| 3 | Vanlig | Vad betyder "pronto", som italienare svarar i telefon? | Redo | Det sägs komma från telefonens barndom, då växeln frågade om man var redo att kopplas. | [länk](https://en.wiktionary.org/wiki/pronto) |
| 3 | Ordna | Konstens tungviktare: ordna efter födelseår, äldst först | Giotto, Botticelli, Leonardo da Vinci, Caravaggio | Caravaggio slog ihjäl en man, enligt en version efter ett bråk om tennis, och var på flykt resten av livet. | [länk](https://en.wikipedia.org/wiki/Italian_Renaissance) |
| 3 | Siffran | Ungefär hur många olika pastaformer brukar man räkna med? | 310 former, ±55 | En av dem heter strozzapreti, "prästkvävare". | [länk](https://en.wikipedia.org/wiki/Pasta) |
| 3 | Siffran | Ungefär hur många kilo pasta äter en italienare per år? | 23 kg, ±3 | Det är världsrekord. Amerikanerna stannar på ungefär nio. | [länk](https://en.wikipedia.org/wiki/Pasta) |
| 3 | Siffran | Ungefär hur många öar är Venedig byggt på? | 118 öar, ±20 | Husen står på miljontals träpålar. Under vatten kommer inget syre åt, så de ruttnar inte. | [länk](https://en.wikipedia.org/wiki/Venice) |

### Nya Zeeland (63)

| p | Typ | Fråga | Svar | Fun fact | Källa |
|---|---|---|---|---|---|
| 1 | Vanlig | Vad betyder "kia ora", som man hör överallt i Nya Zeeland? | Hej | Ordagrant önskar man någon liv och hälsa. 1984 blev en telefonist degraderad för att hon svarade så. | [länk](https://en.wikipedia.org/wiki/Kia_ora) |
| 1 | Vanlig | Var lagas maten när man gör hāngī? | I en grop i marken | Heta stenar läggs i botten, maten i korgar ovanpå, och så jord över alltihop i några timmar. | [länk](https://en.wikipedia.org/wiki/H%C4%81ng%C4%AB) |
| 1 | Vanlig | Hur hälsar man med en hongi? | Trycker näsa mot näsa | Man delar livets andedräkt. Efteråt räknas gästen som en av folket på platsen. | [länk](https://en.wikipedia.org/wiki/Hongi) |
| 1 | Vanlig | Vilken nyzeeländsk biodlare var med Tenzing Norgay först uppe på Mount Everest 1953? | Edmund Hillary | När han kom ner sa han till en vän: "Well, George, we knocked the bastard off." Han finns på femdollarsedeln. | [länk](https://en.wikipedia.org/wiki/Edmund_Hillary) |
| 1 | Vanlig | På vad för slags gård byggdes filmbyn Hobbiton utanför Matamata? | En fårgård | Filmarna fick syn på gården från luften. Armén hjälpte till att bygga vägen dit. | [länk](https://en.wikipedia.org/wiki/Hobbiton_Movie_Set) |
| 1 | Vanlig | Varifrån kommer kiwifrukten från början? | Kina | Den kallades kinesiskt krusbär tills nyzeeländska exportörer döpte om den 1959. Det sålde bättre. | [länk](https://en.wikipedia.org/wiki/Kiwifruit) |
| 1 | Vanlig | Vad hoppade AJ Hackett från i Paris 1987, med ett gummiband om fötterna? | Eiffeltornet | Han greps av polisen men släpptes nästan direkt. Året därpå öppnade han sin bungybro hemma i Nya Zeeland. | [länk](https://en.wikipedia.org/wiki/AJ_Hackett) |
| 1 | Vanlig | Hur såg moafågeln ut, som levde i Nya Zeeland tills människan åt upp den? | Som en jättestruts utan vingar | De största nådde över tre meter med sträckt hals. Den hade inte ens små vingstumpar. | [länk](https://en.wikipedia.org/wiki/Moa) |
| 1 | Vanlig | Vilka däggdjur på land fanns i Nya Zeeland före människan? | Bara fladdermöss | Därför kunde fåglarna sluta flyga och bli tjocka. En av fladdermössen springer hellre på marken än flyger. | [länk](https://en.wikipedia.org/wiki/New_Zealand_lesser_short-tailed_bat) |
| 1 | Vanlig | Vad är det i Nya Zeelands flagga, förutom den brittiska i hörnet? | Fyra röda stjärnor | Ett förslag till ny flagga 2015 visade en kiwi som skjuter laser ur ögonen. Det vann inte. | [länk](https://en.wikipedia.org/wiki/Flag_of_New_Zealand) |
| 1 | Vanlig | Vad är huvudstaden Wellington ökänd för? | Blåsten | På kullen vid flygplatsen stod länge en Hollywoodliknande skylt där bokstäverna i WELLINGTON blåser bort. | [länk](https://en.wikipedia.org/wiki/Wellington) |
| 1 | Vanlig | Vad gör en nyzeeländare som är ute och "trampar", "tramping"? | Vandrar i naturen | Landet har omkring tusen enkla stugor längs lederna, där vem som helst får sova. | [länk](https://en.wikipedia.org/wiki/Tramping_in_New_Zealand) |
| 1 | Vanlig | Vad köper man i en "dairy" i Nya Zeeland? | Lite av varje, det är en närbutik | Förr fick de ha öppet på helgen eftersom mjölk räknades som nödvändigt. Då sålde de allt möjligt annat också. | [länk](https://en.wikipedia.org/wiki/Dairy_%28store%29) |
| 1 | Vanlig | Vad är det i glassmaken hokey pokey, nyzeeländarnas favorit? | Bitar av knäckig kola | Bara vanlig vanilj säljer bättre. Bitarna skummas upp med bikarbonat. | [länk](https://en.wikipedia.org/wiki/Hokey_pokey_%28ice_cream%29) |
| 1 | Vanlig | Vilken växt har idrottslagen i Nya Zeeland på bröstet? | Ormbunken | Bladets undersida är silvervit. Maorierna lade ut blad med den sidan upp för att hitta hem i månskenet. | [länk](https://en.wikipedia.org/wiki/Silver_fern_flag) |
| 1 | Vanlig | Vem regisserade de tre filmerna om hobbiten Bilbo? | Peter Jackson | Han har själv en minimal roll i nästan alla sina filmer. I en av dem äter han en morot i regnet. | [länk](https://en.wikipedia.org/wiki/The_Hobbit_%28film_series%29) |
| 1 | Vanlig | Vart flyger forskare och soldater från flygplatsen i Christchurch, med pälskragen redo? | Antarktis | Resan tar ungefär fem timmar med jetplan. Blir vädret dåligt vänder man halvvägs, och det kallas bumerangflyg. | [länk](https://en.wikipedia.org/wiki/Christchurch_Airport) |
| 1 | Siffran | Hur många timmar före Sverige är Nya Zeeland när vi har vintertid? | 12 timmar, ±1 | Under svensk sommartid krymper skillnaden till tio, eftersom Nya Zeeland då har vinter. | [länk](https://en.wikipedia.org/wiki/Time_in_New_Zealand) |
| 1 | Siffran | Hur många spelare per lag är på planen i rugby union, Nya Zeelands nationalsport? | 15 spelare, ±2 | I varianten sevens spelar man sju mot sju på lika stor plan. Matchen är slut efter en kvart, och det är lungorna också. | [länk](https://en.wikipedia.org/wiki/Rugby_union) |
| 1 | Störst | Vilken resa är längst fågelvägen? | Auckland till Sydney (ca 2 160 km), inte Stockholm till Rom (ca 1 980 km) | Havet emellan, Tasmanska sjön, kallas "the Ditch", diket, av folk på båda sidor. | [länk](https://en.wikipedia.org/wiki/Tasman_Sea) |
| 1 | Störst | Vilket örike har mest mark att gå på? | Nya Zeeland (268 000 km²), inte Storbritannien (244 000 km²) | På många världskartor saknas Nya Zeeland helt. Premiärministern gjorde 2018 en skämtfilm om saken. | [länk](https://en.wikipedia.org/wiki/List_of_countries_and_dependencies_by_area) |
| 2 | Ordna | Fåglar i storleksordning: börja med den minsta | Dvärgpingvin, Kiwi (stor fläckig), Struts, Jättemoa (utdöd) | Kiwin är trots storleksskillnaden inte närmast släkt med moan, utan med Madagaskars utdöda elefantfåglar. | [länk](https://en.wikipedia.org/wiki/Birds_of_New_Zealand) |
| 2 | Vanlig | Vad är en marae? | En mötesplats för maorierna | Skorna av innan man går in i huset. Ofta sover alla gäster på madrasser i samma sal. | [länk](https://en.wikipedia.org/wiki/Marae) |
| 2 | Vanlig | Vad är tā moko? | Maorisk tatuering | Traditionellt skars mönstret in med mejsel, så huden blev räfflad. Mönstret berättar vilken släkt man tillhör. | [länk](https://en.wikipedia.org/wiki/T%C4%81_moko) |
| 2 | Vanlig | Vad smakar läsken L&P, "världsberömd i Nya Zeeland"? | Citron | L:et står för "lemon" och P:et för staden Paeroa, där mineralvattnet kom ifrån. Där står en sju meter hög flaska. | [länk](https://en.wikipedia.org/wiki/Lemon_&_Paeroa) |
| 2 | Vanlig | Vad är en "bach" för en nyzeeländare? | En enkel sommarstuga | Det uttalas "batsch". Längst i söder säger man "crib" i stället. | [länk](https://en.wikipedia.org/wiki/Bach_%28New_Zealand%29) |
| 2 | Vanlig | Vad handlade Peter Jacksons första långfilm "Bad Taste" om? | Utomjordingar som gör snabbmat av människor | Den spelades in på helger under fyra år. Rymdvarelsernas masker gräddades i hans mammas ugn. | [länk](https://en.wikipedia.org/wiki/Bad_Taste) |
| 2 | Vanlig | Vad är huvudpersonerna i den nyzeeländska komedin "What We Do in the Shadows"? | Vampyrer som delar lägenhet | De bråkar mest om vem som ska diska. Taika Waititi, som gjorde filmen med en vän, vann senare en Oscar. | [länk](https://en.wikipedia.org/wiki/What_We_Do_in_the_Shadows) |
| 2 | Vanlig | Vilken krigarprinsessa spelade Lucy Lawless från Auckland på 90-talet? | Xena | Serien om antikens Grekland spelades in i Nya Zeeland. En dvärgplanet var länge uppkallad efter henne på skoj. | [länk](https://en.wikipedia.org/wiki/Xena:_Warrior_Princess) |
| 2 | Vanlig | Vilken duo kallar sig "Nya Zeelands fjärde populäraste gitarrbaserade folkkomiker"? | Flight of the Conchords | Den ena av dem, Bret McKenzie, vann senare en Oscar för en låt i en Mupparna-film. | [länk](https://en.wikipedia.org/wiki/Flight_of_the_Conchords) |
| 2 | Vanlig | Vad är speciellt med den nyzeeländska papegojan kākāpō? | Den kan inte flyga | Den är världens tyngsta papegoja och luktar gott, ungefär som honung. Det finns bara ett par hundra och alla har namn. | [länk](https://en.wikipedia.org/wiki/K%C4%81k%C4%81p%C5%8D) |
| 2 | Vanlig | Vad är en jättewētā? | En insekt som väger som en sparv | En hona i fångenskap vägde 71 gram. Effektstudion bakom Sagan om ringen heter Wētā Workshop. | [länk](https://en.wikipedia.org/wiki/Giant_w%C4%93t%C4%81) |
| 2 | Vanlig | Vad ligger utspridda på stranden vid Moeraki, till turisternas förtjusning? | Runda jättestenar | Enligt sagan är de ålkorgar och kalebasser som spolats i land från en strandad kanot. De största är över två meter. | [länk](https://en.wikipedia.org/wiki/Moeraki_Boulders) |
| 2 | Vanlig | Vad är nyzeeländaren Ernest Rutherford mest känd för att ha upptäckt? | Atomkärnan | Han var fysiker men fick Nobelpriset i kemi. Han skojade om att det var den snabbaste förvandling han sett. | [länk](https://en.wikipedia.org/wiki/Ernest_Rutherford) |
| 2 | Vanlig | Vad retade hästen Joe så mycket att bonden Bill Gallagher uppfann ett elstängsel på 1930-talet? | Han kliade sig mot bilen | Bilen fick en liten stöt varje gång den gungade. Företaget säljer i dag stängsel över hela världen. | [länk](https://en.wikipedia.org/wiki/Electric_fence) |
| 2 | Vanlig | Vad är Matariki, som Nya Zeeland fick en röd dag för 2022? | Maoriernas nyår | Det firas när stjärnhopen Plejaderna syns igen på morgonhimlen mitt i vintern. | [länk](https://en.wikipedia.org/wiki/Matariki) |
| 2 | Vanlig | Vad kallas Nya Zeelands herrlandslag i basket? | Tall Blacks | Landslaget i badminton kallades en kort tid Black Cocks. Förbundet hittade på ett nytt namn. | [länk](https://en.wikipedia.org/wiki/New_Zealand_men's_national_basketball_team) |
| 2 | Vanlig | Vad uppfann fårbonden Bill Hamilton för att kunna köra uppför grunda floder? | Jetbåten | Båten sprutar ut vatten bakåt och saknar propeller. Den klarar sig med någon decimeter vatten. | [länk](https://en.wikipedia.org/wiki/Jetboat) |
| 2 | Vanlig | Vad fick Ian Channell lön för av staden Christchurch i över 20 år? | Trollkarl | Han höll tal på stegen vid katedralen, i spetsig hatt. 2021 fick han sparken. | [länk](https://en.wikipedia.org/wiki/Wizard_of_New_Zealand) |
| 2 | Vanlig | Varför har staden Napier så ovanligt många hus i art deco? | Den byggdes upp efter ett jordskalv 1931 | Skalvet lyfte havsbotten så att staden fick 40 kvadratkilometer ny mark. Där ligger nu flygplatsen. | [länk](https://en.wikipedia.org/wiki/Napier,_New_Zealand) |
| 2 | Ordna | Peter Jacksons filmer: vilken kom först? | Bad Taste, Sagan om ringen, King Kong, Hobbit: En oväntad resa | Flygbolaget Air New Zealand gjorde en säkerhetsfilm med alver och orcher. Den blev en jättehit på nätet. | [länk](https://en.wikipedia.org/wiki/Peter_Jackson) |
| 2 | Ordna | Nya Zeelands invandrare, med två ben och fyra: vem hann dit först? | Tuataran, Maorierna, James Cook, Pungråttan possum | Possumen togs dit för pälsens skull och äter nu skogen. Pälsen blandas med ull i mössor och vantar. | [länk](https://en.wikipedia.org/wiki/History_of_New_Zealand) |
| 2 | Vanlig | När kom de första människorna till Nya Zeeland? | Runt år 1300 | Det var den sista stora landmassan människan hittade, bortsett från Antarktis. | [länk](https://en.wikipedia.org/wiki/M%C4%81ori_people) |
| 2 | Siffran | Ungefär hur många kākāpō-papegojor finns det i världen? | 240 fåglar, ±60 | 1995 var de bara 51. En berömd hane vid namn Sirocco försökte para sig med en zoologs huvud i direktsänd tv. | [länk](https://en.wikipedia.org/wiki/K%C4%81k%C4%81p%C5%8D) |
| 2 | Störst | Vilken blå fläck är störst på kartan? | Vättern i Sverige (1 890 km²), inte Taupō på Nordön (616 km²) | Taupōs senaste stora utbrott var ett av de våldsammaste på jorden de senaste 5 000 åren. | [länk](https://en.wikipedia.org/wiki/Lake_Taup%C5%8D) |
| 2 | Störst | Vem kom till Nya Zeeland först av de två sjöfararna? | Abel Tasman (1642), inte James Cook (1769) | Tasman gick aldrig i land. Han trodde att landet hängde ihop med Sydamerika. | [länk](https://en.wikipedia.org/wiki/Abel_Tasman) |
| 2 | Störst | Var trängs flest nyzeeländare? | I Auckland (ca 1,5 miljoner), inte På hela Sydön (ca 1,3 miljoner) | Sydön är större än Nordön till ytan, men ungefär tre av fyra nyzeeländare bor i norr. | [länk](https://en.wikipedia.org/wiki/North_Island) |
| 2 | Vanlig | Vem fick marängtårtan pavlova sitt namn efter? | En rysk ballerina | Anna Pavlova turnerade här på 1920-talet. Nya Zeeland och Australien bråkar än om vem som bakade först. | [länk](https://en.wikipedia.org/wiki/Pavlova_%28dessert%29) |
| 2 | Störst | Vilken fågel var tyngst? | Jättemoan (ca 230 kg), inte Strutsen (ca 120 kg) | Moahonorna kunde väga dubbelt så mycket som hanarna. Forskarna trodde länge att de var två olika arter. | [länk](https://en.wikipedia.org/wiki/Moa) |
| 3 | Vanlig | Vad har den nyzeeländska reptilen tuatara ovanpå huvudet, dolt av fjäll? | Ett tredje öga | Den ser ut som en ödla men är det inte. Den kan bli över hundra år, och hanen Henry blev pappa vid ungefär 111. | [länk](https://en.wikipedia.org/wiki/Tuatara) |
| 3 | Vanlig | Vad är fel med namnet Milford Sound? | Det är en fjord, inte ett sund | Ett sund är en dränkt floddal, men den här grävdes ut av is. Det regnar där ungefär varannan dag, nästan sju meter om året. | [länk](https://en.wikipedia.org/wiki/Milford_Sound) |
| 3 | Vanlig | Vad är Tāne Mahuta, som man måste borsta skorna för att få besöka? | Ett jättelikt kauriträd | Det är uppkallat efter skogens gud och kan vara 2 000 år gammalt. Skorna borstas för att inte sprida en rotsjukdom. | [länk](https://en.wikipedia.org/wiki/T%C4%81ne_Mahuta) |
| 3 | Vanlig | Hur åker man i den nyzeeländska uppfinningen zorb? | Rullande inuti en stor plastboll | Man rullar nerför en backe. I varianten med vatten i bollen är det ungefär som att bli tvättad i maskin. | [länk](https://en.wikipedia.org/wiki/Zorbing) |
| 3 | Vanlig | En kulle i Nya Zeeland har ett av världens längsta ortnamn. Vad gjorde Tamatea där, enligt namnet? | Spelade flöjt för sin älskade | Namnet har 85 bokstäver. De som bor där säger bara Taumata. | [länk](https://en.wikipedia.org/wiki/Taumatawhakatangihangakoauauotamateaturipukakapikimaungahoronukupokaiwhenuakitanatahu) |
| 3 | Vanlig | Varför har fördraget från Waitangi 1840 vållat så mycket huvudbry? | Versionerna på maori och engelska säger olika saker | En präst och hans son översatte det över en natt. Råttor hann sedan gnaga på originalet innan någon tog hand om det. | [länk](https://en.wikipedia.org/wiki/Treaty_of_Waitangi) |
| 3 | Vanlig | Hur fick Nya Zeelands segelbåt extra kraft när den vann America’s Cup 2017? | Besättningen trampade på cyklar | Ben är starkare än armar, och hydrauliken krävde mycket tryck. En av cyklisterna hade tagit OS-brons på velodrom. | [länk](https://en.wikipedia.org/wiki/2017_America's_Cup) |
| 3 | Vanlig | Vilken grönsak kallas kūmara i Nya Zeeland? | Sötpotatis | Den kommer från Sydamerika. Polynesierna hade den långt före Columbus, så någon måste ha seglat dit. | [länk](https://en.wikipedia.org/wiki/Sweet_potato) |
| 3 | Ordna | Nyzeeländska bragder: vad hände först? | Rutherford får Nobelpriset, Hillary når Everests topp, Bungyhopp från Eiffeltornet, Lordes "Royals" blir etta i USA | Hillary körde fem år efter Everest traktor hela vägen till Sydpolen. | [länk](https://en.wikipedia.org/wiki/List_of_New_Zealand_inventors) |
| 3 | Ordna | Ordna öarna efter yta, störst först | Sydön, Nordön, Stewart Island, Waiheke | Waiheke ligger en färjetur från Auckland och är full av vingårdar. | [länk](https://en.wikipedia.org/wiki/List_of_islands_of_New_Zealand) |
| 3 | Siffran | Hur många kilometer från havet kan man som längst komma i Nya Zeeland? | 119 km, ±20 | Fågelvägen, alltså. Det är som från Stockholm till en bit förbi Västerås. | [länk](https://en.wikipedia.org/wiki/Geography_of_New_Zealand) |
| 3 | Siffran | Hur stor del av kiwihonans vikt kan ägget utgöra? | 20 procent, ±5 | Det är som om en människa födde en fyraåring. Sedan får hanen ruva. | [länk](https://en.wikipedia.org/wiki/Kiwi_%28bird%29) |
| 3 | Siffran | Hur bred var spännvidden på Haasts örn, som jagade moafåglar? | 2,8 meter, ±0,5 | Den vägde upp till 15 kilo och är en av de största örnar man känner till. När moan tog slut gick den samma väg. | [länk](https://en.wikipedia.org/wiki/Haast's_eagle) |
| 3 | Vanlig | Vad kallas regeringens runda hus i Wellington? | Bikupan | Arkitekten Basil Spence sägs ha skissat det på en servett under en middag med premiärministern. | [länk](https://en.wikipedia.org/wiki/Beehive_%28New_Zealand%29) |

### Storbritannien (63)

| p | Typ | Fråga | Svar | Fun fact | Källa |
|---|---|---|---|---|---|
| 1 | Vanlig | Vad är egentligen Big Ben? | Klockan inne i tornet | Tornet heter Elizabeth Tower. Klockan sprack redan första året, och därför låter den lite skorrande. | [länk](https://en.wikipedia.org/wiki/Big_Ben) |
| 1 | Vanlig | Vad hör till en full engelsk frukost? | Vita bönor i tomatsås | Bönorna uppfanns i Boston i USA. Britterna såg dem först som en lyxvara från finaste varuhuset. | [länk](https://en.wikipedia.org/wiki/Full_breakfast) |
| 1 | Vanlig | Vad menar en britt med "crisps"? | Chips i påse | Beställer man "chips" får man alltså pommes frites. Smaker med räkcocktail och rostbiff är helt vanliga. | [länk](https://en.wikipedia.org/wiki/Potato_chip) |
| 1 | Vanlig | Vad varnar rösten "Mind the gap" för i Londons tunnelbana? | Glappet mellan tåg och perrong | På stationen Embankment spelas en gammal inspelning för att skådespelarens änka ska få höra sin man. | [länk](https://en.wikipedia.org/wiki/Mind_the_gap) |
| 1 | Vanlig | Vad är det för djur på Wales flagga? | En röd drake | Draken syns inte i Union Jack. Wales räknades redan som en del av England när flaggan ritades. | [länk](https://en.wikipedia.org/wiki/Flag_of_Wales) |
| 1 | Vanlig | I vilken sjö ska monstret Nessie bo? | Loch Ness | 2018 letade forskare efter dna i vattnet. De hittade inget monster men väldigt mycket ål. | [länk](https://en.wikipedia.org/wiki/Loch_Ness_Monster) |
| 1 | Vanlig | Från vilken perrong går tåget till Hogwarts? | 9¾ | På King’s Cross i London sitter en halv bagagevagn i väggen, och folk köar för att bli fotade med den. | [länk](https://en.wikipedia.org/wiki/King's_Cross_railway_station) |
| 1 | Vanlig | Vem bor på 221B Baker Street? | Sherlock Holmes | Adressen fanns inte när böckerna skrevs. En bank i närheten hade en anställd som bara svarade på hans post. | [länk](https://en.wikipedia.org/wiki/221B_Baker_Street) |
| 1 | Vanlig | Vad har björnen Paddington alltid under hatten? | En marmeladsmörgås | Drottning Elizabeth avslöjade 2022, i en sketch med björnen, att hon hade sin i handväskan. | [länk](https://en.wikipedia.org/wiki/Paddington_Bear) |
| 1 | Vanlig | På vilken gata går Beatles över övergångsstället på sitt berömda skivomslag? | Abbey Road | Turister gör likadant varje dag, till bilisternas stora förtjusning. Webbkameran på platsen är alltid igång. | [länk](https://en.wikipedia.org/wiki/Abbey_Road) |
| 1 | Vanlig | Hur gick det för de sex fruarna till Henrik VIII? | Två skildes han från och två lät han halshugga | Engelska barn lär sig ramsan "divorced, beheaded, died, divorced, beheaded, survived". | [länk](https://en.wikipedia.org/wiki/Wives_of_King_Henry_VIII) |
| 1 | Vanlig | Vad är Stonehenge? | En ring av jättestenar | 1915 såldes det på auktion till en man som egentligen skulle köpa stolar, sägs det. Han gav det till staten. | [länk](https://en.wikipedia.org/wiki/Stonehenge) |
| 1 | Vanlig | Vad försökte Guy Fawkes spränga den 5 november 1605? | Parlamentet | Britterna firar än med brasor och fyrverkerier. Källaren genomsöks fortfarande av vakter inför parlamentets öppnande. | [länk](https://en.wikipedia.org/wiki/Guy_Fawkes_Night) |
| 1 | Vanlig | Vad finns inuti en brittisk "Christmas cracker" som smäller när man drar? | Papperskrona och en dålig vits | Alla förväntas ha kronan på sig hela middagen, också farfar. | [länk](https://en.wikipedia.org/wiki/Christmas_cracker) |
| 1 | Vanlig | Vad är skotsk haggis? | Hackad fårinälva med havre | En rejäl andel amerikanska turister har i en undersökning trott att haggis är ett djur som springer på kullarna. | [länk](https://en.wikipedia.org/wiki/Haggis) |
| 1 | Vanlig | Vad kör Mr. Bean för bil? | En Mini | Han låser den med hänglås. Rowan Atkinson är i verkligheten civilingenjör och samlar på sportbilar. | [länk](https://en.wikipedia.org/wiki/Mr._Bean) |
| 1 | Vanlig | Vilken färg har de klassiska telefonkioskerna i Storbritannien? | Röda | Arkitekten inspirerades av en grav han såg på en kyrkogård. Många är i dag minibibliotek eller har hjärtstartare. | [länk](https://en.wikipedia.org/wiki/Red_telephone_box) |
| 1 | Siffran | Ungefär hur många miljoner koppar te dricker britterna varje dag? | 100 miljoner, ±35 | Elnätet förbereder sig på att alla sätter på vattenkokaren samtidigt när ett populärt tv-program är slut. | [länk](https://en.wikipedia.org/wiki/Tea_in_the_United_Kingdom) |
| 1 | Störst | Vad är högst? | Eiffeltornet (330 m), inte The Shard, Londons högsta hus (310 m) | När the Shard byggdes hittade man en räv på 72:a våningen. Den levde på byggarbetarnas matrester. | [länk](https://en.wikipedia.org/wiki/The_Shard) |
| 1 | Störst | Vilken bokfigur dök upp först? | Björnen Paddington (1958), inte Harry Potter (1997) | Författaren Michael Bond köpte en ensam leksaksbjörn på julafton. Lappen om halsen kom av minnet av barn som evakuerades under kriget. | [länk](https://en.wikipedia.org/wiki/Paddington_Bear) |
| 2 | Ordna | Storbritanniens fyra delar: börja med den som har flest invånare | England, Skottland, Wales, Nordirland | I fotboll har de varsitt landslag, men i OS tävlar de tillsammans. | [länk](https://en.wikipedia.org/wiki/Countries_of_the_United_Kingdom) |
| 2 | Ordna | Harry Potter-böckerna: vilken läser man först? | De vises sten, Hemligheternas kammare, Fången från Azkaban, Den flammande bägaren | Första upplagan var på 500 inbundna böcker. Ett exemplar kan vara värt miljoner i dag. | [länk](https://en.wikipedia.org/wiki/Harry_Potter) |
| 2 | Siffran | Hur många kast ingår i en "over" i cricket? | 6 kast, ±1 | En testmatch kan pågå i fem dagar och ändå sluta oavgjort. Man tar förstås paus för te varje dag. | [länk](https://en.wikipedia.org/wiki/Over_%28cricket%29) |
| 2 | Vanlig | Varför har smörgåsen fått namn efter earlen av Sandwich? | Han ville äta utan att lämna spelbordet | Så berättade i alla fall en skvallrig resebok. Hans försvarare säger att han satt fast vid skrivbordet. | [länk](https://en.wikipedia.org/wiki/John_Montagu,_4th_Earl_of_Sandwich) |
| 2 | Vanlig | Vilken linje kan man stå med en fot på var sida om i Greenwich? | Nollmeridianen | Den exakta linjen enligt dagens gps går genom parken, ungefär 100 meter bredvid mässingslisten. | [länk](https://en.wikipedia.org/wiki/Prime_meridian_%28Greenwich%29) |
| 2 | Vanlig | Vad jagar folk nerför den branta Cooper’s Hill varje vår? | En ost | Osten når över 100 kilometer i timmen. Vinnaren får behålla den, och en kvinna vann 2023 medan hon var medvetslös. | [länk](https://en.wikipedia.org/wiki/Cooper's_Hill_Cheese-Rolling_and_Wake) |
| 2 | Vanlig | Vad händer enligt sägnen om korparna lämnar Towern i London? | Riket faller | Därför finns det alltid minst sex. En korp fick sparken för att han förstörde tv-antenner. | [länk](https://en.wikipedia.org/wiki/Ravens_of_the_Tower_of_London) |
| 2 | Vanlig | I vilken stad föddes William Shakespeare? | Stratford-upon-Avon | Det finns sex säkra namnteckningar av honom. Han stavade inte till sitt namn likadant i dem. | [länk](https://en.wikipedia.org/wiki/Stratford-upon-Avon) |
| 2 | Vanlig | Vad ser tidsmaskinen i "Doctor Who" ut som? | En blå poliskiosk | Den är större på insidan. Polisen försökte få tillbaka rätten till kioskens utseende men förlorade mot BBC. | [länk](https://en.wikipedia.org/wiki/TARDIS) |
| 2 | Vanlig | Vad hette bröderna som bråkade sig igenom bandet Oasis? | Gallagher | 2009 slutade bandet efter ett bråk där en gitarr slogs sönder. Först 2024 meddelade de att de skulle spela ihop igen. | [länk](https://en.wikipedia.org/wiki/Oasis_%28band%29) |
| 2 | Vanlig | Vad är gitarristen Brian May i Queen doktor i? | Astrofysik | Han tog en paus från avhandlingen 1974 och lämnade in den 2007. Gitarren byggde han med sin pappa av en gammal spiselkrans. | [länk](https://en.wikipedia.org/wiki/Brian_May) |
| 2 | Vanlig | Vad äter publiken traditionellt på Wimbledon? | Jordgubbar med grädde | En tränad vråk vid namn Rufus jagar bort duvorna varje morgon. | [länk](https://en.wikipedia.org/wiki/The_Championships,_Wimbledon) |
| 2 | Vanlig | Vad ger Earl Grey-te dess speciella smak? | Olja från frukten bergamott | Earl Grey var premiärminister och ingen vet säkert hur teet fick hans namn. | [länk](https://en.wikipedia.org/wiki/Earl_Grey_tea) |
| 2 | Vanlig | Vad är "toad in the hole", paddan i hålet? | Korv i ugnspannkaka | Ingen har hittat någon padda i receptet. Man serverar den med löksås. | [länk](https://en.wikipedia.org/wiki/Toad_in_the_hole) |
| 2 | Vanlig | Vad är reklamen för Marmite byggd på? | Att man älskar eller hatar det | Det salta pålägget görs av jäst som blir över från ölbryggning. "Marmite" har blivit ord för allt som delar folk. | [länk](https://en.wikipedia.org/wiki/Marmite) |
| 2 | Vanlig | Vad måste en taxichaufför i London kunna för att klara provet "The Knowledge"? | Tiotusentals gator utantill | Det tar oftast tre till fyra år. Forskare har sett att minnescentrum i hjärnan växer under tiden. | [länk](https://en.wikipedia.org/wiki/Taxicabs_of_the_United_Kingdom) |
| 2 | Vanlig | Var började den stora branden i London 1666? | I ett bageri på Pudding Lane | Borgmästaren väcktes, muttrade att en kvinna kunde kissa ut den och gick därifrån. | [länk](https://en.wikipedia.org/wiki/Great_Fire_of_London) |
| 2 | Vanlig | Vilket namn vann när britterna 2016 fick rösta om vad ett forskningsfartyg skulle heta? | Boaty McBoatface | Fartyget fick i stället heta Sir David Attenborough, men en liten ubåt ombord fick namnet. | [länk](https://en.wikipedia.org/wiki/RRS_Sir_David_Attenborough) |
| 2 | Vanlig | Vad menar en cockney som ska ta "the apples and pears"? | Trappan, "stairs" | Slangen bygger på rim. Ofta hoppar man över själva rimordet, så att ingen utomstående hänger med. | [länk](https://en.wikipedia.org/wiki/Rhyming_slang) |
| 2 | Vanlig | Var tävlar man i VM i träsksnorkling? | I Wales | Man simmar 110 meter i ett dike genom en mosse. Vanliga simtag är förbjudna, så det blir mest plask med fenorna. | [länk](https://en.wikipedia.org/wiki/World_Bog_Snorkelling_Championship) |
| 2 | Ordna | Brittiska tv-klassiker: vilken sändes först? | Doctor Who, Pang i bygget, Mr. Bean, Sherlock | Pang i bygget blev bara tolv avsnitt. John Cleese fick idén av en ohygglig hotellägare i Torquay. | [länk](https://en.wikipedia.org/wiki/Fawlty_Towers) |
| 2 | Ordna | Brittiska band: vilket bildades först? | The Beatles, Queen, Spice Girls, One Direction | Spice Girls hittades genom en annons i en branschtidning, och 400 tjejer kom till provsjungningen. | [länk](https://en.wikipedia.org/wiki/British_pop_music) |
| 2 | Ordna | Med båten nerför Themsen, från väst till öst: vad passerar du först? | Big Ben, London Eye, Tower Bridge, Greenwich | Themsen förklarades biologiskt död 1957. Nu simmar sälar och ibland sjöhästar i den. | [länk](https://en.wikipedia.org/wiki/River_Thames) |
| 2 | Siffran | Hur lång är Kanaltunneln mellan England och Frankrike? | 50 km, ±8 | Britter och fransmän grävde från var sitt håll och missade varandra med bara några decimeter. | [länk](https://en.wikipedia.org/wiki/Channel_Tunnel) |
| 2 | Siffran | Hur många ton väger klockan Big Ben? | 13,7 ton, ±4 | Urverket finjusteras med gamla penny. Ett mynt på pendeln ändrar tiden med 0,4 sekunder om dygnet. | [länk](https://en.wikipedia.org/wiki/Big_Ben) |
| 2 | Siffran | Ungefär hur många corgis ägde drottning Elizabeth II under sin tid som drottning? | 30 hundar, ±8 | Nästan alla härstammade från Susan, som hon fick på sin 18-årsdag och tog med sig på smekmånaden. | [länk](https://en.wikipedia.org/wiki/Royal_corgis) |
| 2 | Störst | Vad kom igång först, på var sin sida av Atlanten? | Undervisningen i Oxford (1096), inte Aztekernas huvudstad Tenochtitlan (1325) | Oxford har ingen känd grundare och inget säkert startår. Man vet bara att någon föreläste där 1096. | [länk](https://en.wikipedia.org/wiki/University_of_Oxford) |
| 2 | Störst | Vilken tunnelbana öppnade först? | Londons (1863), inte Stockholms (1950) | De första åren drogs tågen av ånglok, i tunnlarna. Röken sades vara bra för astma. | [länk](https://en.wikipedia.org/wiki/London_Underground) |
| 2 | Störst | Var finns det mest vatten? | I Loch Ness (7,4 km³), inte I alla sjöar i England och Wales tillsammans (mindre än Loch Ness) | Sjön är över 200 meter djup, och vattnet är brunt av torv. Bra gömställe, med andra ord. | [länk](https://en.wikipedia.org/wiki/Loch_Ness) |
| 2 | Störst | Vem föddes först? | William Shakespeare (1564), inte Gustav II Adolf (1594) | Shakespeare skrev om ett slott i Helsingör men var troligen aldrig utomlands. | [länk](https://en.wikipedia.org/wiki/William_Shakespeare) |
| 3 | Vanlig | Vilket fantasidjur har Skottland valt som sitt eget? | Enhörningen | I vapnet är den fastkedjad, för den ansågs farlig. På andra sidan står Englands lejon, dess gamla ärkefiende. | [länk](https://en.wikipedia.org/wiki/National_symbols_of_Scotland) |
| 3 | Vanlig | Vad räknar kungens män i roddbåtar på Themsen varje sommar? | Svanar | Kungen äger alla omärkta svanar på öppet vatten. Förr åt man dem på fester. | [länk](https://en.wikipedia.org/wiki/Swan_Upping) |
| 3 | Vanlig | Vem fick det klonade skotska fåret Dolly sitt namn efter? | Dolly Parton | Cellen kom från ett juver, och forskarna kunde inte komma på något mer imponerande par bröst. | [länk](https://en.wikipedia.org/wiki/Dolly_%28sheep%29) |
| 3 | Vanlig | Vilka tecknade ostälskare räddade ostfabriken i Wensleydale? | Wallace och Gromit | Skaparen Nick Park valde osten mest för att namnet gav Wallace en rolig min att uttala. | [länk](https://en.wikipedia.org/wiki/Wensleydale_cheese) |
| 3 | Vanlig | Vad visade skotten John Logie Baird upp för forskare i en vindsvåning i London 1926? | Television | Första ansiktet i rutan tillhörde en buktalardocka vid namn Stooky Bill. Baird försökte också göra strumpor mot fotsvett. | [länk](https://en.wikipedia.org/wiki/John_Logie_Baird) |
| 3 | Vanlig | Varför har en cornish pasty en tjock vikt kant, enligt traditionen? | Gruvarbetarna höll i den med smutsiga händer | I gruvorna fanns arsenik, så kanten slängdes. Det sades vara till för gruvans småtroll. | [länk](https://en.wikipedia.org/wiki/Pasty) |
| 3 | Vanlig | Vad är "elevenses"? | Fika på förmiddagen | Både Nalle Puh och hoberna i Tolkiens böcker är mycket noga med den. | [länk](https://en.wikipedia.org/wiki/Elevenses) |
| 3 | Vanlig | Vilket lag gick igenom hela Premier League 2003–04 utan att förlora? | Arsenal | De fick ett eget exemplar av pokalen i guld. Freddie Ljungberg från Halmstad var med. | [länk](https://en.wikipedia.org/wiki/The_Invincibles_%28English_football%29) |
| 3 | Ordna | Vem satt på tronen först? | Henrik VIII, Elizabeth I, Viktoria, George VI | George VI hette egentligen Albert. Drottning Viktoria hette Alexandrina. | [länk](https://en.wikipedia.org/wiki/List_of_British_monarchs) |
| 3 | Ordna | Henrik VIII:s fruar: i vilken ordning gifte han sig? | Katarina av Aragonien, Anne Boleyn, Jane Seymour, Catherine Parr | Den sista, Catherine Parr, överlevde honom och gifte om sig samma år. Hon hann med fyra män totalt. | [länk](https://en.wikipedia.org/wiki/Wives_of_King_Henry_VIII) |
| 3 | Siffran | Hur många kilometer är den kortaste vägen från Land’s End i sydväst till John o’ Groats i norr? | 1311 km, ±200 | Folk har tagit sig sträckan på skateboard, i badkar och på en motoriserad toalett. | [länk](https://en.wikipedia.org/wiki/Land's_End_to_John_o'_Groats) |
| 3 | Siffran | Hur många pence gick det på ett pund före 1971? | 240 pence, ±30 | Tolv pence var en shilling och tjugo shilling ett pund. Barnen lärde sig räkna i ett helvete. | [länk](https://en.wikipedia.org/wiki/%C2%A3sd) |
| 3 | Siffran | Ungefär hur många kilometer bort hämtades de mindre blåstenarna till Stonehenge? | 230 km, ±40 | De kommer från Wales. Den stora altarstenen kom ännu längre bort, från nordöstra Skottland, visade forskare 2024. | [länk](https://en.wikipedia.org/wiki/Stonehenge) |

### Japan (61)

| p | Typ | Fråga | Svar | Fun fact | Källa |
|---|---|---|---|---|---|
| 1 | Vanlig | Vad kastar sumobrottarna i ringen före matchen? | Salt | Saltet ska rena ringen från onda andar. Under en stor turnering går det åt omkring 45 kilo om dagen. | [länk](https://en.wikipedia.org/wiki/Sumo) |
| 1 | Vanlig | Vad gör man på ett japanskt karaokeställe? | Sjunger till inspelad musik | Ordet betyder "tom orkester". Där hyr man oftast ett eget rum, så bara vännerna får lida. | [länk](https://en.wikipedia.org/wiki/Karaoke) |
| 1 | Vanlig | Från vilket land kommer ordet emoji? | Japan | Det har inget med "emotion" att göra. E betyder bild och moji skrivtecken. | [länk](https://en.wikipedia.org/wiki/Emoji) |
| 1 | Vanlig | Vilken gul Pokémon har svans som en blixt? | Pikachu | "Pika" är japanska för gnistrande och "chu" är ljudet av en mus. | [länk](https://en.wikipedia.org/wiki/Pikachu) |
| 1 | Vanlig | Vad saknar Hello Kitty i ansiktet? | Munnen | Enligt företaget är hon inte en katt utan en flicka som bor utanför London. | [länk](https://en.wikipedia.org/wiki/Hello_Kitty) |
| 1 | Vanlig | Vad väckte filmmonstret Godzilla 1954? | Vätebombsprov | Vrålet gjordes genom att dra en hartsad läderhandske över strängarna på en kontrabas. | [länk](https://en.wikipedia.org/wiki/Godzilla) |
| 1 | Vanlig | Vad är Shinkansen? | Snabbtåg | Nosen på ett av tågen formades efter kungsfiskarens näbb, för att slippa en knall när det kör ut ur tunnlar. | [länk](https://en.wikipedia.org/wiki/Shinkansen) |
| 1 | Vanlig | Vad har blivit klassisk julmat i Japan? | Friterad kyckling från KFC | En reklamkampanj 1974 började alltihop. Många beställer sin tunna flera veckor i förväg. | [länk](https://en.wikipedia.org/wiki/Christmas_in_Japan) |
| 1 | Vanlig | Vad ska man aldrig göra med ätpinnarna i en risskål i Japan? | Sticka ner dem så att de står | Så serveras ris till de döda vid begravningar. | [länk](https://en.wikipedia.org/wiki/Chopsticks) |
| 1 | Vanlig | Vad är en onsen? | Ett bad i en varm källa | Man tvättar sig noga innan man kliver i, och man badar naken. På många ställen är tatueringar förbjudna. | [länk](https://en.wikipedia.org/wiki/Onsen) |
| 1 | Vanlig | Vad tittar japanerna på när de firar hanami på våren? | Körsbärsblommor | Vädertjänsten följer blomningen söder ifrån som ett oväder. Förstaåringar på jobbet får ibland sitta och vakta filten. | [länk](https://en.wikipedia.org/wiki/Hanami) |
| 1 | Vanlig | Vilket material används i origami? | Papper | Den som viker tusen tranor ska enligt traditionen få en önskan uppfylld. | [länk](https://en.wikipedia.org/wiki/Origami) |
| 1 | Vanlig | Vad hette Tokyo förr? | Edo | Namnet byttes 1868 när kejsaren flyttade dit. Tokyo betyder "östra huvudstaden". | [länk](https://en.wikipedia.org/wiki/Tokyo) |
| 1 | Vanlig | Vad är Fuji för slags berg? | En vulkan | Senaste utbrottet var 1707, och då föll det aska över Tokyo. Högst uppe finns ett postkontor. | [länk](https://en.wikipedia.org/wiki/Mount_Fuji) |
| 1 | Vanlig | Vad var en samuraj? | En krigare | De fick bära två svärd, ett långt och ett kort. En samuraj utan herre kallades ronin. | [länk](https://en.wikipedia.org/wiki/Samurai) |
| 1 | Vanlig | Vad gör de berömda snöaporna i Nagano på vintern? | Badar i varma källor | En ung hona hoppade i 1963, och resten av flocken tog efter. Rang avgör vem som får bästa platsen. | [länk](https://en.wikipedia.org/wiki/Japanese_macaque) |
| 1 | Vanlig | Vad kunde man göra med Sonys Walkman från 1979? | Lyssna på kassett på språng | Första modellen hade två hörlursuttag, för chefen tyckte att det vore oartigt att lyssna ensam. | [länk](https://en.wikipedia.org/wiki/Walkman) |
| 1 | Vanlig | Vad betyder ordet karate? | Tom hand | Sporten kommer från Okinawa. Förr skrevs namnet med tecken som betydde "kinesisk hand". | [länk](https://en.wikipedia.org/wiki/Karate) |
| 1 | Siffran | Hur många stavelser har en klassisk haiku sammanlagt? | 17 stavelser, ±0 | Fem, sju och fem. Dikten ska också ha ett ord som avslöjar årstiden. | [länk](https://en.wikipedia.org/wiki/Haiku) |
| 1 | Störst | Vilken japansk figur såg dagens ljus först? | Hello Kitty (1974), inte Pikachu (1996) | Hello Kittys första pryl var en liten portmonnä av plast. Den kostade ungefär som en glass. | [länk](https://en.wikipedia.org/wiki/Hello_Kitty) |
| 1 | Störst | Vilken japansk pryl låg i folks fickor först? | Sonys Walkman (1979), inte Tamagotchin (1996) | Sonys grundare ville lyssna på opera under sina långa flygresor. | [länk](https://en.wikipedia.org/wiki/Walkman) |
| 2 | Vanlig | Varför sörplar japaner högt när de äter nudlar? | Det är normalt och kyler nudlarna | Att prata i mobilen på tåget anses däremot riktigt ofint. | [länk](https://en.wikipedia.org/wiki/Ramen) |
| 2 | Vanlig | Varför byter man tofflor på vägen in på toaletten i Japan? | Rummet räknas som orent | Klassisk turistmiss: att glömma byta tillbaka och komma ut till middagen i toatofflorna. | [länk](https://en.wikipedia.org/wiki/Toilets_in_Japan) |
| 2 | Vanlig | Vad får man i ett kapselhotell? | En sovplats stor som en säng | Det första öppnade i Osaka 1979. Tanken var att hjälpa kontorister som missat sista tåget. | [länk](https://en.wikipedia.org/wiki/Capsule_hotel) |
| 2 | Vanlig | Vad används guld till i hantverket kintsugi? | Laga trasigt porslin | Sprickan döljs inte utan får glänsa. Tanken är att skadorna hör till sakens historia. | [länk](https://en.wikipedia.org/wiki/Kintsugi) |
| 2 | Vanlig | Varför måste kocken ha licens för att servera fisken fugu? | Den är dödligt giftig | Giftet finns bland annat i levern och saknar motgift. Kejsaren får inte äta den. | [länk](https://en.wikipedia.org/wiki/Fugu) |
| 2 | Vanlig | Vad är det mesta av den "wasabi" man får utanför Japan gjord på? | Pepparrot och grön färg | Äkta wasabi odlas i rinnande vatten och tappar smaken en kvart efter att den rivits. | [länk](https://en.wikipedia.org/wiki/Wasabi) |
| 2 | Vanlig | Vilken grundsmak upptäckte den japanske kemisten Kikunae Ikeda 1908? | Umami | Han undrade varför hans soppa på tång var så god. Svaret blev också ett smakpulver som gjorde honom rik. | [länk](https://en.wikipedia.org/wiki/Umami) |
| 2 | Vanlig | Vad är nattō, som delar även japaner i två läger? | Jästa sojabönor med långa trådar | Den luktar som gammal ost och äts gärna till frukost. Man rör om många varv så att trådarna blir fler. | [länk](https://en.wikipedia.org/wiki/Natt%C5%8D) |
| 2 | Vanlig | Vad är det inuti takoyaki, de runda bollarna från Osaka? | Bläckfisk | De gräddas i en järnplåt med gropar och vänds med en sticka. Inuti är de ungefär lika heta som solen. | [länk](https://en.wikipedia.org/wiki/Takoyaki) |
| 2 | Vanlig | Varifrån fick japanerna idén till tempura på 1500-talet? | Från portugiser | Ordet kommer troligen från fastetider då katoliker åt fisk och grönsaker i stället för kött. | [länk](https://en.wikipedia.org/wiki/Tempura) |
| 2 | Vanlig | Vad gör många av hjortarna i parken i Nara när de vill ha ett kex? | Bugar | Enligt sagan red en gud dit på en vit hjort. Får de inget kex kan de bli rätt närgångna. | [länk](https://en.wikipedia.org/wiki/Nara_Park) |
| 2 | Vanlig | Vad är ön Ōkunoshima full av? | Kaniner | Ön ströks från kartan på 1930-talet eftersom det låg en hemlig giftgasfabrik där. I dag finns ett museum om det. | [länk](https://en.wikipedia.org/wiki/%C5%8Ckunoshima) |
| 2 | Vanlig | Varför hoppar en del japanska hus över våning fyra? | Fyra låter som "död" | Även nio är känsligt, för det låter som "lidande". Man ger inte bort saker i fyrpack. | [länk](https://en.wikipedia.org/wiki/Tetraphobia) |
| 2 | Vanlig | Vad tillverkade Nintendo när företaget startade 1889? | Spelkort | De har däremellan provat på taxi och snabbris. Spelkorten säljs fortfarande. | [länk](https://en.wikipedia.org/wiki/Nintendo) |
| 2 | Vanlig | Vad uppfanns QR-koden för 1994? | Hålla reda på bildelar | Ingenjören fick idén till mönstret när han spelade brädspelet go på lunchen. | [länk](https://en.wikipedia.org/wiki/QR_code) |
| 2 | Vanlig | Varför skänker folk Kit Kat till studenter före prov i Japan? | Namnet låter som "du klarar det" | De har funnits i hundratals smaker, bland annat soja, wasabi och sake. | [länk](https://en.wikipedia.org/wiki/Kit_Kats_in_Japan) |
| 2 | Vanlig | Vad gjorde hunden Hachikō vid Shibuya station i nästan tio år? | Väntade på sin döde husse | Hans staty är Tokyos vanligaste mötesplats. Husse var professor och dog på jobbet 1925. | [länk](https://en.wikipedia.org/wiki/Hachik%C5%8D) |
| 2 | Ordna | Nintendos maskiner: vilken kom först? | Game Boy, Wii, Switch | En Game Boy som brändes i Gulfkriget fungerade fortfarande och ställdes ut i en butik i New York. | [länk](https://en.wikipedia.org/wiki/List_of_Nintendo_video_game_consoles) |
| 2 | Ordna | I badhuset: vad gör man först? | Tar av skorna, Tvättar sig sittande på en pall, Kliver ner i det varma vattnet | Den lilla handduken får inte ner i vattnet. Lägg den på huvudet, det gör alla. | [länk](https://en.wikipedia.org/wiki/Public_bathing) |
| 2 | Ordna | Studio Ghiblis filmer: vilken kom först? | Min granne Totoro, Prinsessan Mononoke, Spirited Away, Ponyo | Totoro gick rätt trögt på bio. Det var gosedjuren som räddade studion. | [länk](https://en.wikipedia.org/wiki/Studio_Ghibli) |
| 2 | Ordna | Med snabbtåget från Tokyo mot sydväst: vilken stad kommer först? | Nagoya, Kyoto, Osaka, Hiroshima | Städpersonalen har sju minuter på sig att göra hela tåget skinande rent. | [länk](https://en.wikipedia.org/wiki/Tokaido_Shinkansen) |
| 2 | Siffran | Hur högt är Fuji? | 3776 meter, ±700 | Ett ordspråk säger att den vise bestiger Fuji en gång och att bara en dåre gör det två gånger. | [länk](https://en.wikipedia.org/wiki/Mount_Fuji) |
| 2 | Siffran | Ungefär hur många miljoner varuautomater finns det i Japan? | 4 miljoner, ±1 | De säljer dryck varm och kall, men också ägg, paraplyer och insekter. | [länk](https://en.wikipedia.org/wiki/Vending_machine) |
| 2 | Störst | Var finns det flest öar? | Sverige (ca 267 000), inte Japan (ca 14 000) | Japan räknade om sina öar 2023 och hittade över 7 000 fler än man trodde. Länderna räknar inte öar på samma sätt. | [länk](https://en.wikipedia.org/wiki/List_of_islands_of_Japan) |
| 2 | Störst | Vilket torn är högst? | Tokyo Tower (333 m), inte Eiffeltornet (330 m) | Tokyo Tower är målat i orange och vitt för flygets skull. En del av stålet kom från skrotade stridsvagnar. | [länk](https://en.wikipedia.org/wiki/Tokyo_Tower) |
| 2 | Störst | Vilket land är längst från ände till ände? | Japan (ca 3 000 km), inte Sverige (ca 1 570 km) | Därför kan man åka skidor i norr och snorkla bland koraller i söder samma dag. | [länk](https://en.wikipedia.org/wiki/Geography_of_Japan) |
| 3 | Vanlig | Vad säger japaner innan de börjar äta? | Itadakimasu | Det betyder ungefär "jag tar ödmjukt emot". Efteråt säger man gochisosama. | [länk](https://en.wikipedia.org/wiki/Itadakimasu) |
| 3 | Vanlig | Vad kallas en geisha under upplärning i Kyoto? | Maiko | Hon har sitt eget hår uppsatt i en vecka och sover med nacken på ett särskilt stöd. | [länk](https://en.wikipedia.org/wiki/Maiko) |
| 3 | Vanlig | Vad hissar familjer på Barnens dag i maj? | Tygfiskar, karpar | Karpen simmar mot strömmen och ska göra barnen starka. Största fisken är traditionellt pappa. | [länk](https://en.wikipedia.org/wiki/Koinobori) |
| 3 | Vanlig | Vad kallar japaner den gröna färgen i trafikljus? | Blå | Ordet ao täckte förr både blått och grönt. Därför har många ljus fått en lite blåare ton av grönt. | [länk](https://en.wikipedia.org/wiki/Blue%E2%80%93green_distinction_in_language) |
| 3 | Vanlig | Vad kallas den högsta rangen i sumo? | Yokozuna | Rangen infördes på 1600-talet och ungefär 75 brottare har haft den. En yokozuna kan inte flyttas ner, han förväntas sluta. | [länk](https://en.wikipedia.org/wiki/Yokozuna) |
| 3 | Vanlig | Vad uppfann Momofuku Ando i ett skjul bakom huset 1958? | Snabbnudlar | Han såg frun fritera och kom på hur nudlar kunde torkas. Vid 95 års ålder hade han fått se dem ätas i rymden. | [länk](https://en.wikipedia.org/wiki/Momofuku_Ando) |
| 3 | Vanlig | Vad tillverkade familjen Toyoda innan de började med bilar? | Vävstolar | Namnet blev Toyota bland annat för att det skrivs med åtta penseldrag, och åtta är ett turtal. | [länk](https://en.wikipedia.org/wiki/Toyota_Industries) |
| 3 | Vanlig | Vilket berg syns i bakgrunden på Hokusais berömda bild av en jättevåg? | Fuji | Hokusai bytte namn över 30 gånger och kallade sig till sist "gubben som är tokig i att måla". | [länk](https://en.wikipedia.org/wiki/The_Great_Wave_off_Kanagawa) |
| 3 | Vanlig | Vad är sant om sudoku? | Det moderna spelet uppfanns av en amerikan | Howard Garns arkitektritade "Number Place" kom 1979. Namnet sudoku fick det när en japansk tidning tog över idén. | [länk](https://en.wikipedia.org/wiki/Sudoku) |
| 3 | Ordna | Japans fyra stora öar: börja med den största | Honshu, Hokkaido, Kyushu, Shikoku | På Shikoku finns en pilgrimsled mellan 88 tempel. Går man baklänges sägs det ge extra tur på skottår. | [länk](https://en.wikipedia.org/wiki/List_of_islands_of_Japan) |
| 3 | Ordna | Japanska prylar: vad kom först? | Walkman, PlayStation, Tamagotchi, Nintendo DS | PlayStation föddes ur ett samarbete med Nintendo som sprack inför öppen ridå. | [länk](https://en.wikipedia.org/wiki/Electronics_industry_in_Japan) |
| 3 | Siffran | Hur många människor kan som mest gå över övergångsstället i Shibuya på ett enda grönt ljus? | 3000 personer, ±400 | Ändå krockar nästan ingen. Bilarna får rött från alla håll samtidigt. | [länk](https://en.wikipedia.org/wiki/Shibuya_Crossing) |
| 3 | Siffran | Vilken högsta fart kör de snabbaste Shinkansentågen i trafik? | 320 km/h, ±30 | Medelförseningen är under en minut per tåg. | [länk](https://en.wikipedia.org/wiki/Shinkansen) |
| 3 | Siffran | Ungefär hur många miljoner resenärer passerar Shinjuku station, världens mest trafikerade, varje dag? | 3,6 miljoner, ±0,7 | Stationen har över 200 utgångar. Folk har gått vilse där i timmar. | [länk](https://en.wikipedia.org/wiki/Shinjuku_Station) |
