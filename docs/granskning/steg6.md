# Steg 6: faktacheck av alla frågor

Alla 1 803 frågor är jämförda med en källa, och alla har nu källan sparad i `src`. Allt finns på svenska och engelska i spelet, här visas svenskan.

## Sammanfattning

- **1 006 frågor** saknade källa och har fått en. 2 frågor hade en källa som inte räckte, och den är utbytt.
- **86 frågor** är ändrade. I 15 av dem är själva frågan eller svaret rättat, i 59 är det fun facten och i 12 bara språket.
- Ett svar var rakt av fel: kejsarpingvinen har fler fjädrar än svanen.
- Ingen fråga är borttagen. En rättad fråga räknas som sedd om den gamla var sedd.
- Testet kräver nu en källa på varje fråga, även i grundspelet.

| Paket | Frågor | Nya källor | Ändrade frågor |
|---|---|---|---|
| Geografi | 119 | 70 | 5 |
| Historia | 71 | 58 | 4 |
| Vetenskap | 60 | 45 | 4 |
| Natur och djur | 91 | 67 | 11 |
| Kroppen och hälsa | 61 | 20 | 5 |
| Mat och dryck | 75 | 62 | 2 |
| Film och tv | 82 | 67 | 7 |
| Musik | 73 | 64 | 7 |
| Konst och litteratur | 53 | 14 | 2 |
| Sport | 69 | 62 | 2 |
| Uppfinningar och teknik | 81 | 68 | 2 |
| Språk och ord | 64 | 58 | 7 |
| Tro och skrock | 47 | 4 | 2 |
| Allmänt | 48 | 43 | 2 |
| Oceanic | 91 | 79 | 1 |
| Australien | 75 | 55 | 2 |
| Finland | 74 | 53 | 2 |
| Israel | 76 | 60 | 3 |
| Italien | 71 | 0 | 1 |
| Japan | 67 | 0 | 4 |
| Nya Zeeland | 61 | 0 | 2 |
| Storbritannien | 69 | 0 | 1 |
| Sverige | 85 | 57 | 6 |
| Tyskland | 73 | 0 | 1 |
| USA | 67 | 0 | 1 |
| **Totalt** | **1 803** | **1 006** | **86** |

## Så gjordes det

- För varje fråga som saknade källa hämtades en artikel, och de meningar som handlar om frågan lästes mot frågan, svaret och fun facten.
- Av de 797 frågor som redan hade källa hittade ett skript 476 svar direkt i källan. De andra 321 lästes för hand mot källan. Alla fun facts är genomlästa, och siffror som inte stod i källan kollades för sig.
- 1 774 källor är Wikipedia, 10 är Wiktionary och 19 är andra, till exempel Naturvårdsverket, Svenska Akademien, Nasa och nyzeeländska DOC.
- Allt som kan ha ändrats under 2026 kollades extra: rekord, mästare, invånarantal och personer som har dött.
- Några fun facts bygger på en anekdot. Då står det "sägs" eller "enligt" i texten.
- Kontrollen gäller mot en källa per fråga. Har källan fel kan spelet också ha fel, så rapportknappen behövs fortfarande.

## Frågor där frågan eller svaret är rättat

### Geografi

- **I vilket land ligger vulkanen Krakatau, som exploderade 1883?**
  - Frågan hette: Vilket land har flest aktiva vulkaner?
  - Felsvar: Japan, Island, Italien → Japan, Filippinerna, Italien
  - Poäng: 3 → 2
  - Fun fact före: Indonesien har runt 130 aktiva vulkaner. Krakatau-utbrottet 1883 hördes nästan 5 000 kilometer bort.
  - Fun fact nu: Smällen hördes nästan 5 000 kilometer bort och räknas som ett av de högsta ljuden i historien.
  - Varför: Vilket land som har flest aktiva vulkaner beror på hur man räknar, så frågan är omskriven. [Källa](https://en.wikipedia.org/wiki/1883_eruption_of_Krakatoa)

### Historia

- **Vilken farao begravdes med den berömda dödsmasken av guld?**
  - Frågan hette: Vilken faraos gyllene dödsmask hittades i hans grav 1922?
  - Fun fact före: Masken väger över 10 kilo massivt guld.
  - Fun fact nu: Masken väger över 10 kilo. Graven hittades 1922, men först 1925 fick man se masken.
  - Varför: Graven hittades 1922 men masken först 1925, och den är inte helt av rent guld. [Källa](https://en.wikipedia.org/wiki/Mask_of_Tutankhamun)

### Natur och djur

- **Vilket av de här djuren sover minst?**
  - Frågan hette: Vilket djur är känt för att sova bara ett par timmar per dygn?
  - Fun fact före: Giraffer sover ofta bara i korta tupplurar på några minuter.
  - Fun fact nu: I fångenskap sover giraffer drygt fyra timmar per dygn, oftast i korta stunder.
  - Varför: Mätningar visar drygt fyra timmar, inte ett par. [Källa](https://en.wikipedia.org/wiki/Giraffe)
- **Ordna efter toppfart, långsammast först**
  - Svar: Trädgårdssnigel (0,05 km/h), Usain Bolt (44 km/h), Kapplöpningshäst (70 km/h), Gepard (110 km/h) → Trädgårdssnigel (0,05 km/h), Usain Bolt (44 km/h), Kapplöpningshäst (70 km/h), Gepard (ca 100 km/h)
  - Varför: De säkraste mätningarna av geparder ligger på 93 till 104 km/h. [Källa](https://en.wikipedia.org/wiki/Snail)
- **Vad väger ungefär lika mycket som en blåvals tunga?**
  - Frågan hette: Hur mycket kan en blåvals tunga väga?
  - Svar: 2 700 kg (godkänt ±1 000) → En elefant
  - Felsvar: inga → En häst, En gorilla, En motorcykel
  - Fun fact före: Lika mycket som en mindre elefant!
  - Fun fact nu: Den tyngsta tungan i djurriket väger flera ton. Ändå äter blåvalen mest räkor som är några centimeter långa.
  - Varför: Uppgifterna om vikten går från knappt tre till fyra ton, så sifferfrågan är omskriven. [Källa](https://www.guinnessworldrecords.com/world-records/83817-heaviest-tongue)
- **Hur fort kan en gepard springa som snabbast?**
  - Svar: 110 km/h (godkänt ±15) → 104 km/h (godkänt ±15)
  - Varför: Högsta säkert uppmätta fart är 104 km/h, högre siffror är inte bekräftade. [Källa](https://en.wikipedia.org/wiki/Cheetah)
- **I Oregon täcker en enda organism nästan tio kvadratkilometer skog. Vad är det?**
  - Frågan hette: Vilken sorts organism räknas som världens största till ytan?
  - Svar: En svamp i Oregon → En svamp
  - Felsvar: En blåval, En jättesequoia, Ett korallrev i Australien → Ett träd, En myrkoloni, En lav
  - Fun fact före: Honungsskivlingen breder ut sig under jorden över nästan tio kvadratkilometer och kan vara tusentals år gammal.
  - Fun fact nu: Det är en honungsskivling, kanske tusentals år gammal. En sjögräsplanta utanför Australien är ännu större, omkring 200 kvadratkilometer.
  - Varför: Sedan 2022 är en sjögräsplanta i Australien störst till ytan, så frågan är omskriven. [Källa](https://en.wikipedia.org/wiki/Armillaria_ostoyae)
- **Vilken av de här fåglarna har flest fjädrar?**
  - Frågan hette: Vilken fågel har flest fjädrar?
  - Svar: Svanen → Kejsarpingvinen
  - Felsvar: Strutsen, Påfågeln, Kungsörnen → Svanen, Kungsörnen, Kolibrin
  - Fun fact före: En svan kan ha över 25 000 fjädrar. En kolibri har under 1 000.
  - Fun fact nu: Vid en räkning hamnade man på omkring 80 000 fjädrar på en enda pingvin. En svan har runt 25 000 och en liten kolibri under 1 000.
  - Varför: Kejsarpingvinen har fler fjädrar än svanen, så det gamla svaret var fel. [Källa](https://www.birdnote.org/node/15491)
- **Ungefär hur många kākāpō-papegojor finns det i världen?**
  - Svar: 240 fåglar (godkänt ±60) → 325 fåglar (godkänt ±60)
  - Fun fact före: 1995 var de bara 51. En berömd hane vid namn Sirocco försökte para sig med en zoologs huvud i direktsänd tv.
  - Fun fact nu: 1995 var de bara 51. En berömd hane vid namn Sirocco försökte para sig med en zoologs huvud i tv.
  - Varför: Rekordhäckningen 2026 gav 325 fåglar. [Källa](https://www.doc.govt.nz/news/media-releases/2026-media-releases/kakapo-population-reaches-new-milestone/)
- **Vad var ovanligt med honorna hos den utdöda jättefågeln moa?**
  - Svar: De vägde dubbelt så mycket som hanarna → De vägde över dubbelt så mycket som hanarna
  - Varför: Honorna vägde upp till 280 procent av hanarnas vikt. [Källa](https://en.wikipedia.org/wiki/Moa)

### Uppfinningar och teknik

- **Vilken svensk uppfann den moderna skiftnyckeln?**
  - Frågan hette: Vem uppfann skiftnyckeln?
  - Varför: Enklare skiftnycklar fanns redan i England. [Källa](https://en.wikipedia.org/wiki/Adjustable_spanner)

### Språk och ord

- **Ungefär hur många ord finns i Svenska Akademiens ordlista?**
  - Svar: 126 000 ord (godkänt ±25 000) → 127 600 ord (godkänt ±25 000)
  - Fun fact före: Svenska Akademien har gett ut SAOL sedan 1874.
  - Fun fact nu: Svenska Akademien har gett ut SAOL sedan 1874. I upplagan från 2026 kom 2 800 nya ord in.
  - Varför: Ny upplaga kom i januari 2026 med omkring 127 600 ord. [Källa](https://www.gu.se/nyheter/svenska-akademiens-ordlista-far-tusentals-nya-ord)

### Finland

- **Vad får vinnarna i VM i kärringkånk enligt traditionen?**
  - Frågan hette: Vad får vinnaren i VM i kärringkånk?
  - Varför: Arrangören skriver numera bara "dryck", så frågan säger enligt traditionen. [Källa](https://www.ksl.com/article/46588727)

### Israel

- **Vilken chattjänst skapades i Israel 1996?**
  - Frågan hette: Vilken chattjänst skapades av fyra unga israeler 1996?
  - Fun fact före: Namnet uttalas som engelskans "I seek you".
  - Fun fact nu: Namnet uttalas som engelskans "I seek you". Tjänsten stängdes först 2024.
  - Varför: De var fem grundare, inte fyra. [Källa](https://en.wikipedia.org/wiki/Mirabilis_(company))

### Japan

- **Vilken sport är det?** (Sumo)
  - Ledtråd: Domaren har fina kläder och en solfjäder, och förr en dolk. → Domaren har fina kläder och en solfjäder, och de främsta bär dolk.
  - Varför: De två främsta domarna bär dolk än i dag. [Källa](https://en.wikipedia.org/wiki/Sumo)

## Rättade fun facts

### Geografi

- **Vilken är världens största ö (som inte räknas som kontinent)?**
  - Fun fact före: Det mesta av Grönland är täckt av en inlandsis som är upp till tre kilometer tjock.
  - Fun fact nu: Det mesta av Grönland täcks av en inlandsis som på sina ställen är över tre kilometer tjock.
  - Varför: Isen är som mest runt 3 500 meter tjock. [Källa](https://en.wikipedia.org/wiki/Greenland)
- **Vilket land har flest sjöar?**
  - Fun fact före: Kanada har fler sjöar än resten av världen tillsammans.
  - Fun fact nu: Kanada har minst två miljoner sjöar. Ingen vet exakt hur många.
  - Varför: Att Kanada har fler sjöar än resten av världen tillsammans går inte att belägga. [Källa](https://en.wikipedia.org/wiki/Lake)
- **Ungefär hur många miljoner människor bor i storstadsområdet Tokyo?**
  - Fun fact före: Det är fler än i hela Kanada. Ett tågbolag där bad en gång officiellt om ursäkt för att ett tåg gick 20 sekunder för tidigt.
  - Fun fact nu: Det är mer än tre gånger så många som i hela Sverige. Ett tågbolag där bad en gång officiellt om ursäkt för att ett tåg gick 20 sekunder för tidigt.
  - Varför: Kanada har numera fler invånare, omkring 41 miljoner. [Källa](https://en.wikipedia.org/wiki/Greater_Tokyo_Area)
- **Vilket land har flest invånare i Afrika?**
  - Fun fact före: Enligt FN-prognoser blir Nigeria ett av världens största länder till 2050.
  - Fun fact nu: Nigeria har över 230 miljoner invånare och är världens sjätte folkrikaste land.
  - Varför: Den gamla texten var en prognos, nu står ett faktum. [Källa](https://en.wikipedia.org/wiki/Nigeria)

### Historia

- **Ordna från äldst till nyast**
  - Fun fact före: Cheopspyramiden var världens högsta byggnad i över 3 800 år.
  - Fun fact nu: Cheopspyramiden var världens högsta byggnad i över 3 700 år.
  - Varför: Räknat från omkring 2560 f.Kr. till 1200-talet blir det drygt 3 700 år. [Källa](https://en.wikipedia.org/wiki/Great_Pyramid_of_Giza)
- **Ordna händelserna, äldst först**
  - Fun fact före: Franska revolutionen började med stormningen av Bastiljen den 14 juli 1789.
  - Fun fact nu: Den 14 juli, dagen då Bastiljen stormades 1789, är i dag Frankrikes nationaldag.
  - Varför: Revolutionen hade börjat redan före stormningen av Bastiljen. [Källa](https://en.wikipedia.org/wiki/French_Revolution)
- **Vilket år valdes Gustav Vasa till kung?**
  - Fun fact före: Valet 1523 hölls den 6 juni, vilket är orsaken till Sveriges nationaldag.
  - Fun fact nu: Han valdes den 6 juni, och det är en av orsakerna till att Sverige har nationaldag just då.
  - Varför: Nationaldagen firas också för 1809 års grundlag. [Källa](https://en.wikipedia.org/wiki/National_Day_of_Sweden)

### Vetenskap

- **Vilken gas tar växter upp för att göra fotosyntes?**
  - Fun fact före: Det mesta av en växts vikt kommer från luften, inte från jorden den står i.
  - Fun fact nu: Om man tar bort vattnet kommer det mesta av en växts vikt från luften, inte från jorden den står i.
  - Varför: Gäller torrvikten, en levande växt är mest vatten. [Källa](https://en.wikipedia.org/wiki/Plant_nutrition)
- **Vem skrev boken "Om arternas uppkomst"?**
  - Frågan hette: Vem skrev boken „Om arternas uppkomst”?
  - Fun fact före: Boken kom 1859, och första upplagan på 1 250 exemplar sålde slut på en dag.
  - Fun fact nu: Boken kom 1859. Bokhandlarna köpte upp hela första upplagan på en gång.
  - Varför: Det var bokhandlarna som köpte upplagan, den såldes inte slut till läsarna på en dag. [Källa](https://en.wikipedia.org/wiki/On_the_Origin_of_Species)
- **Ordna strålningen efter våglängd, kortast först**
  - Fun fact före: Radiovågor kan vara flera kilometer långa. Röntgenstrålning är mindre än en atom.
  - Fun fact nu: Radiovågor kan vara flera kilometer långa. Röntgenstrålningens vågor är ungefär lika små som en atom.
  - Varför: Röntgenvågor är ungefär lika stora som en atom, inte alltid mindre. [Källa](https://en.wikipedia.org/wiki/X-ray)
- **Vilket är det hårdaste naturliga materialet?**
  - Fun fact före: Både diamant och blyertsstift består av kol.
  - Fun fact nu: Både diamant och grafiten i en blyertspenna är rent kol.
  - Varför: Blyertsstift innehåller också lera, det är grafiten som är kol. [Källa](https://en.wikipedia.org/wiki/Pencil)

### Natur och djur

- **Vilket djur bygger dammar av trästammar och grenar?**
  - Fun fact före: Den största kända bäverdammen, i Kanada, är omkring 850 meter lång och syns från rymden.
  - Fun fact nu: Den största kända bäverdammen, i Kanada, är över 700 meter lång och hittades på satellitbilder.
  - Varför: Dammen mäts nu till omkring 775 meter. [Källa](https://en.wikipedia.org/wiki/Beaver)
- **Vad är speciellt med den nyzeeländska papegojan kākāpō?**
  - Fun fact före: Den är världens tyngsta papegoja och luktar gott, ungefär som honung. Det finns bara ett par hundra och alla har namn.
  - Fun fact nu: Den är världens tyngsta papegoja och luktar gott, ungefär som honung. Det finns bara drygt 300 och alla har namn.
  - Varför: De har blivit fler, 325 efter häckningen 2026. [Källa](https://en.wikipedia.org/wiki/K%C4%81k%C4%81p%C5%8D)
- **Ordna djuren efter vikt, tyngst först**
  - Fun fact före: Det finns omkring 300 000 älgar i Sverige på sommaren.
  - Fun fact nu: När jakten började hösten 2025 fanns det omkring 320 000 älgar i Sverige.
  - Varför: Ny siffra från Naturvårdsverket. [Källa](https://www.naturvardsverket.se/om-oss/aktuellt/nyheter-och-pressmeddelanden/2026/oktober/algstammen-okar-for-tredje-aret-i-rad/)

### Kroppen och hälsa

- **Vilket är människokroppens längsta ben?**
  - Fun fact före: Lårbenet är också kroppens starkaste ben.
  - Fun fact nu: Lårbenet brukar också kallas kroppens starkaste ben. Det bär upp dig hela dagen utan att klaga.
  - Varför: Att lårbenet är starkast är omdiskuterat (tinningbenet kan vara starkare). [Källa](https://en.wikipedia.org/wiki/Femur)
- **Vilken blodgrupp är vanligast i världen?**
  - Fun fact före: Ungefär var tredje människa har 0+, vilket gör den vanligast, men andelarna varierar mycket mellan länder.
  - Fun fact nu: Nästan fyra av tio människor i världen har 0+, men andelarna varierar mycket mellan länder.
  - Varför: Andelen är närmare fyra av tio än en av tre. [Källa](https://en.wikipedia.org/wiki/Blood_type_distribution_by_country)
- **Hur många ben har en vuxen människa?**
  - Fun fact före: Bebisar föds med omkring 300 ben. Många växer ihop och blir till slut 206.
  - Fun fact nu: Bebisar föds med ungefär 270 ben. Många växer ihop och blir till slut 206.
  - Varför: Källan anger omkring 270 ben vid födseln, inte 300. [Källa](https://en.wikipedia.org/wiki/Human_skeleton)
- **Vad är naglar gjorda av?**
  - Fun fact före: Även noshörningens horn är av keratin. Fingernaglar växer ungefär tre gånger så fort som tånaglar.
  - Fun fact nu: Även noshörningens horn är av keratin. Fingernaglar växer minst dubbelt så fort som tånaglar.
  - Varför: Källorna säger två till fyra gånger så fort. [Källa](https://en.wikipedia.org/wiki/Nail_(anatomy))
- **Varför har en nyfödd bebis fler ben i kroppen än en vuxen?**
  - Fun fact före: En nyfödd har omkring 300, en vuxen 206. I skallen finns mjuka glipor som gör att huvudet kan pressas ihop vid födseln.
  - Fun fact nu: En nyfödd har omkring 270, en vuxen 206. I skallen finns mjuka glipor som gör att huvudet kan pressas ihop vid födseln.
  - Varför: Samma siffra som i den andra benfrågan. [Källa](https://en.wikipedia.org/wiki/Infant)

### Mat och dryck

- **Från vilken blomma kommer saffran?**
  - Fun fact före: Varje krokus ger bara tre röda trådar, så det går åt ungefär 150 blommor för ett gram saffran.
  - Fun fact nu: Varje krokus ger bara tre röda trådar, så det går åt över 150 blommor för ett gram saffran.
  - Varför: Källan räknar med omkring 167 blommor per gram. [Källa](https://www.uvm.edu/~saffron/pages/factsheets/SaffronbythenumbersJan2020.pdf)
- **Vilket land producerar mest vanilj?**
  - Fun fact före: Vaniljorkidén pollineras för hand, blomma för blomma, eftersom biet som pollinerar den naturligt bara finns i Mexiko.
  - Fun fact nu: Vanilj är världens näst dyraste krydda efter saffran, för varje blomma måste pollineras för hand.
  - Varför: Vilken insekt som pollinerar vanilj i naturen är omdiskuterat. Historien om Edmond Albius står redan i en annan vaniljfråga. [Källa](https://en.wikipedia.org/wiki/Vanilla)

### Film och tv

- **Vad heter Musse Piggs hund?**
  - Fun fact före: Pluto pratar aldrig, men hans kompis Långben är också en hund och går på två ben.
  - Fun fact nu: Pluto beter sig som en vanlig hund. Hans kompis Långben är också hund, men han pratar och går på två ben.
  - Varför: Pluto har sagt några ord i en gammal kortfilm, så "aldrig" stämmer inte. [Källa](https://en.wikipedia.org/wiki/Pluto_(Disney))
- **Vad heter trollkarlsskolan i Harry Potter?**
  - Fun fact före: Rowling har berättat att namnet kommer från en växt, hogwort, som hon sett i Kew Gardens.
  - Fun fact nu: Rowling tror att namnet kom från växten hogwort, som hon måste ha sett någonstans och glömt bort.
  - Varför: Rowling har sagt att det var omedvetet, inte ett medvetet val. [Källa](https://en.wikipedia.org/wiki/Hogwarts)
- **Hur många officiella Bondfilmer gjorde Sean Connery?**
  - Fun fact före: Han gjorde också den inofficiella "Never Say Never Again" 1983, då 52 år gammal.
  - Fun fact nu: Han gjorde också den inofficiella "Never Say Never Again" 1983. Då var han 53 år.
  - Varför: Han var 53 när filmen kom, inte 52. [Källa](https://en.wikipedia.org/wiki/Sean_Connery)
- **Ordna filmerna efter premiär, äldst först**
  - Fun fact före: I "Tillbaka till framtiden" reser Marty från 1985 tillbaka till 1955, exakt 30 år.
  - Fun fact nu: I "Tillbaka till framtiden" hamnar Marty i 1955 och råkar nästan stoppa sina egna föräldrar från att bli ihop.
  - Varför: Resan är inte exakt 30 år (26 oktober 1985 till 5 november 1955). [Källa](https://en.wikipedia.org/wiki/The_Godfather)

### Musik

- **Vem var trummis i The Beatles?**
  - Fun fact före: Ringo Starr hette egentligen Richard Starkey. Ringo kommer av alla ringar han bar.
  - Fun fact nu: Ringo Starr heter egentligen Richard Starkey. Ringo kommer av alla ringar han bar.
  - Varför: Han lever, så "hette" blev "heter". [Källa](https://en.wikipedia.org/wiki/Ringo_Starr)
- **Vilket band släppte albumet "The Dark Side of the Moon"?**
  - Frågan hette: Vilket band släppte albumet „The Dark Side of the Moon”?
  - Fun fact före: Albumet låg på Billboards albumlista i över 900 veckor, sammanlagt.
  - Fun fact nu: Albumet har legat på Billboards albumlista i omkring 1 000 veckor, sammanlagt.
  - Varför: Siffran har växt sedan frågan skrevs, och citattecknen är ändrade. [Källa](https://en.wikipedia.org/wiki/The_Dark_Side_of_the_Moon)
- **Ordna Beatles-albumen efter utgivningsår, äldst först**
  - Fun fact före: Please Please Me spelades in på en enda dag, den 11 februari 1963.
  - Fun fact nu: Please Please Me spelades till största delen in på en enda dag, den 11 februari 1963.
  - Varför: Fyra av låtarna var redan inspelade. [Källa](https://en.wikipedia.org/wiki/Please_Please_Me)
- **Vilket svenskt band gjorde "The Sign"?**
  - Fun fact före: The Sign blev 1994 års mest sålda singel i USA.
  - Fun fact nu: The Sign blev etta på Billboards årslista i USA 1994.
  - Varför: Den var årslistans etta, men inte den mest sålda singeln. [Källa](https://en.wikipedia.org/wiki/The_Sign_(song))
- **Vilka är det?** (ABBA)
  - Fun fact före: I London kan man se dem som digitala figurer på scen varje kväll, unga för evigt.
  - Fun fact nu: I London kan man se dem som digitala figurer på scen, unga för evigt.
  - Varför: Föreställningen går inte varje kväll. [Källa](https://en.wikipedia.org/wiki/ABBA)

### Konst och litteratur

- **Ordna böckerna efter utgivningsår, äldst först**
  - Fun fact före: Jane Austen gav ut sina böcker anonymt. På titelsidan stod bara "av en dam".
  - Fun fact nu: Jane Austen gav ut sina böcker anonymt. På den första stod det bara att den var skriven "av en dam".
  - Varför: Bara den första boken hade "av en dam" på titelsidan. [Källa](https://en.wikipedia.org/wiki/Don_Quixote)
- **Vad heter katten i Sven Nordqvists böcker om bonden Pettson?**
  - Fun fact före: Findus fick sitt namn från ett frysmatsmärke. Pettson köpte nämligen honom i en Findus-kartong.
  - Fun fact nu: Pettson fick kattungen i en kartong som det stod Findus gröna ärtor på. Så fick katten sitt namn.
  - Varför: Pettson köpte inte katten, han fick den i lådan. [Källa](https://en.wikipedia.org/wiki/Pettson_and_Findus)

### Sport

- **Vilken svensk vann Wimbledon fem år i rad?**
  - Fun fact före: Borg hade en vilopuls på omkring 40 slag per minut.
  - Fun fact nu: Lugnet på banan gav Borg smeknamnet Ice-Borg. Att hans vilopuls skulle ha varit 35 är däremot en myt.
  - Varför: Uppgiften om den låga vilopulsen är en myt. [Källa](https://en.wikipedia.org/wiki/Bj%C3%B6rn_Borg)

### Uppfinningar och teknik

- **Vilket av dessa spel skapades i Sverige?**
  - Fun fact före: Minecraft är världens mest sålda dataspel, med över 300 miljoner sålda exemplar.
  - Fun fact nu: Minecraft är världens mest sålda dataspel, med över 400 miljoner sålda exemplar.
  - Varför: Siffran har växt sedan frågan skrevs. [Källa](https://en.wikipedia.org/wiki/Minecraft)

### Språk och ord

- **Ungefär hur många språk talas i Papua Nya Guinea?**
  - Fun fact före: Det är världens mest språkrika land, med ungefär vart tionde språk på jorden, på knappt tio miljoner invånare.
  - Fun fact nu: Det är världens mest språkrika land. Mer än vart tionde språk på jorden talas där.
  - Varför: Landet har numera mer än tio miljoner invånare. [Källa](https://en.wikipedia.org/wiki/Papua_New_Guinea)
- **Hur många språk är listade i Indiens konstitution?**
  - Fun fact före: Det står värdet på Indiens sedlar på 15 språk.
  - Fun fact nu: Värdet på Indiens sedlar står på 17 språk.
  - Varför: 15 språk står i rutan på baksidan, plus hindi och engelska. [Källa](https://en.wikipedia.org/wiki/Languages_with_official_recognition_in_India)
- **Vilket språk är det?** (Esperanto)
  - Fun fact före: Namnet betyder "den som hoppas". Ludwik Zamenhof gav ut det 1887, och hans barn talade det hemma.
  - Fun fact nu: William Shatner, kapten Kirk i Star Trek, gjorde en skräckfilm helt på esperanto på 1960-talet. Uttalet gjorde språkets vänner besvikna.
  - Varför: Inget stöd för att skaparens barn talade esperanto hemma. [Källa](https://en.wikipedia.org/wiki/Esperanto)

### Tro och skrock

- **Vilket stjärntecken har den som föds på nyårsdagen?**
  - Fun fact före: Julius Caesar gjorde 1 januari till årets första dag år 45 f.Kr.
  - Fun fact nu: Att året börjar 1 januari har vi romarna att tacka för. Deras konsuler började tillträda den dagen 153 f.Kr.
  - Varför: 1 januari var nyår långt före Julius Caesar. [Källa](https://en.wikipedia.org/wiki/Capricorn_(astrology))

### Oceanic

- **Vad är the outback?**
  - Fun fact före: Den största boskapsfarmen, Anna Creek, är större än Israel.
  - Fun fact nu: Den största boskapsfarmen, Anna Creek, är större än hela Skåne.
  - Varför: En del av farmen såldes 2016, så jämförelsen med Israel är osäker. [Källa](https://en.wikipedia.org/wiki/Outback)

### Australien

- **Vad kallar australiensare ofta en grillfest?**
  - Fun fact före: Frasen ”throw another shrimp on the barbie” kom från en turistreklam med Paul Hogan.
  - Fun fact nu: Paul Hogan lovade i en turistreklam på 1980-talet att slänga på en extra räka på "the barbie".
  - Varför: Hogan sa inte ordagrant "throw another shrimp". [Källa](https://en.wikipedia.org/wiki/Shrimp_on_the_barbie)
- **Hur många åskådare rymmer Melbourne Cricket Ground ungefär?**
  - Fun fact före: MCG är världens största cricketarena.
  - Fun fact nu: MCG är södra halvklotets största arena och var huvudarena för OS 1956.
  - Varför: Narendra Modi-stadion i Indien är större, så MCG är inte störst i världen. [Källa](https://en.wikipedia.org/wiki/Melbourne_Cricket_Ground)

### Finland

- **Vad heter Finland på finska?**
  - Fun fact före: Ingen vet säkert var namnet Suomi kommer ifrån. En teori kopplar det till ordet "suo", myr.
  - Fun fact nu: Ingen vet säkert var namnet Suomi kommer ifrån. Länge gissade man på ordet "suo", myr, men den idén har språkforskarna övergett.
  - Varför: Förklaringen med myr avfärdas av språkforskarna. [Källa](https://en.wikipedia.org/wiki/Finland)

### Israel

- **Vilken hamnstad i norr är känd för sina bahá’í-trädgårdar på berget Karmel?**
  - Fun fact före: Haifa har Israels enda tunnelbana, Carmelit, en kort bergbana under jord.
  - Fun fact nu: Haifa har en egen liten tunnelbana, Carmelit, som egentligen är en bergbana inne i berget.
  - Varför: Tel Avivs nya spårväg går också under jord, så Carmelit är inte längre ensam. [Källa](https://en.wikipedia.org/wiki/Bah%C3%A1%CA%BC%C3%AD_World_Centre_buildings)
- **Vilken fågel valdes till Israels nationalfågel 2008?**
  - Fun fact före: Valet gjordes genom en omröstning där hundratusentals israeler deltog.
  - Fun fact nu: Valet gjordes i en omröstning där omkring 155 000 israeler deltog.
  - Varför: Källan anger 155 000 röster, inte hundratusentals. [Källa](https://en.wikipedia.org/wiki/Hoopoe)

### Italien

- **Vem är det?** (Valentino Rossi)
  - Fun fact före: Efter segrar kunde han fira med uppträdanden, till exempel genom att åka bakom en polis som gav honom böter.
  - Fun fact nu: Efter en hemmaseger 2002 stoppades han av två låtsaspoliser och fick böter för fortkörning.
  - Varför: Nu står det vad som hände och när. [Källa](https://en.wikipedia.org/wiki/Valentino_Rossi)

### Japan

- **Vad kallas den högsta rangen i sumo?**
  - Fun fact före: Rangen infördes på 1600-talet och ungefär 75 brottare har haft den. En yokozuna kan inte flyttas ner, han förväntas sluta.
  - Fun fact nu: Bara omkring 75 brottare har haft den genom tiderna. En yokozuna kan inte flyttas ner, han förväntas sluta.
  - Varför: Att rangen infördes på 1600-talet är en legend. [Källa](https://en.wikipedia.org/wiki/Yokozuna)
- **Vilken högsta fart kör de snabbaste Shinkansentågen i trafik?**
  - Fun fact före: Medelförseningen är under en minut per tåg.
  - Fun fact nu: Medelförseningen mellan Tokyo och Osaka är under två minuter per tåg, och då räknas även tyfoner in.
  - Varför: Järnvägsbolagets egen siffra är nu 1,6 minuter. [Källa](https://en.wikipedia.org/wiki/Shinkansen)
- **Vad är konstnären Yayoi Kusama känd för att måla nästan överallt?**
  - Frågan hette: Vad är konstnären Yayoi Kusama besatt av att måla?
  - Fun fact före: Hon såg prickar överallt i hallucinationer som barn. I decennier har hon bott på ett mentalsjukhus i Tokyo, frivilligt, och gått till ateljén varje dag.
  - Fun fact nu: Hon såg prickar överallt i hallucinationer som barn. Från 1977 bodde hon frivilligt på ett mentalsjukhus i Tokyo, nära ateljén.
  - Varför: Texten stämmer nu också efter hennes död i augusti 2026. [Källa](https://en.wikipedia.org/wiki/Yayoi_Kusama)

### Nya Zeeland

- **Vad är huvudstaden Wellington ökänd för?**
  - Fun fact före: På kullen vid flygplatsen stod länge en Hollywoodliknande skylt där bokstäverna i WELLINGTON blåser bort.
  - Fun fact nu: På en kulle vid flygplatsen finns en Hollywoodliknande skylt där bokstäverna i WELLINGTON blåser bort.
  - Varför: Inget tyder på att skylten är borta. [Källa](https://en.wikipedia.org/wiki/Wellington)
- **Nya Zeelands invandrare, med två ben och fyra: vem hann dit först?**
  - Svar: Tuataran (för över 80 miljoner år sedan), Maorierna (på 1300-talet), James Cook (1769), Pungråttan possum (1837) → Tuataran (för över 80 miljoner år sedan), Maorierna (på 1300-talet), James Cook (1769), Pungdjuret possum (1837)
  - Varför: Pungråttor är amerikanska, possumen är ett annat pungdjur. [Källa](https://en.wikipedia.org/wiki/History_of_New_Zealand)

### Storbritannien

- **Vad hör till en full engelsk frukost?**
  - Fun fact före: Bönorna uppfanns i Boston i USA. Britterna såg dem först som en lyxvara från finaste varuhuset.
  - Fun fact nu: Bönorna kom från USA. Britterna såg dem först som en lyxvara från finaste varuhuset.
  - Varför: Att de uppfanns just i Boston går inte att belägga. [Källa](https://en.wikipedia.org/wiki/Full_breakfast)

### Sverige

- **Vad tittar miljontals svenskar på klockan 15 på julafton?**
  - Fun fact före: Programmet har visats på julafton sedan slutet av 1950-talet, med nästan samma klipp varje år.
  - Fun fact nu: Programmet har visats varje julafton sedan 1960, med nästan samma klipp varje år.
  - Varför: Det började 1960, inte på 1950-talet. [Källa](https://sv.wikipedia.org/wiki/Kalle_Anka_och_hans_v%C3%A4nner_%C3%B6nskar_God_Jul)
- **Vad är IKEA:s klassiker Billy?**
  - Fun fact före: Billy kom 1979 och har sålts i över 100 miljoner exemplar.
  - Fun fact nu: Billy kom 1979 och har sålts i över 140 miljoner exemplar.
  - Varför: Siffran har växt sedan frågan skrevs. [Källa](https://en.wikipedia.org/wiki/IKEA_Billy)
- **Vad är en smörgåstårta?**
  - Fun fact före: Smörgåstårtan blev populär på 1960-talet och är en klassiker på studentfester och födelsedagar.
  - Fun fact nu: Ordet stod i en tidning redan 1934. När ransoneringen efter kriget tog slut blev tårtan riktigt populär.
  - Varför: Den var populär redan på 1940-talet, inte först på 1960-talet. [Källa](https://sv.wikipedia.org/wiki/Sm%C3%B6rg%C3%A5st%C3%A5rta)
- **Vilket djur kallas "skogens konung" i Sverige?**
  - Fun fact före: Det finns runt 300 000 älgar i Sverige vintertid. Varningsskyltarna är så populära att de ofta blir stulna.
  - Fun fact nu: När jakten började hösten 2025 fanns det omkring 320 000 älgar i Sverige. Varningsskyltarna är så populära att de ofta blir stulna.
  - Varför: 300 000 stämmer på hösten före jakten, inte på vintern. [Källa](https://www.naturvardsverket.se/om-oss/aktuellt/nyheter-och-pressmeddelanden/2026/oktober/algstammen-okar-for-tredje-aret-i-rad/)
- **Vilken färg har marsipanen på en klassisk prinsesstårta?**
  - Fun fact före: Tårtan fick sitt namn på 1930-talet efter tre svenska prinsessor som sägs ha älskat den.
  - Fun fact nu: En teori är att tre svenska prinsessor älskade tårtan när de gick hos kokboksförfattaren Jenny Åkerström.
  - Varför: Namnet är äldre än 1930-talet och ursprunget är en teori. [Källa](https://sv.wikipedia.org/wiki/Prinsesst%C3%A5rta)
- **Vilken svensk fotbollsspelare talar gärna om sig själv i tredje person?**
  - Fun fact före: Han är Sveriges bästa målskytt genom tiderna och har svart bälte i taekwondo. Verbet "zlatanera" togs upp på Språkrådets nyordslista 2012.
  - Fun fact nu: Han är herrlandslagets bästa målskytt någonsin och har svart bälte i taekwondo. Verbet "zlatanera" kom med på Språkrådets nyordslista 2012.
  - Varför: Lotta Schelin har gjort fler mål i damlandslaget. [Källa](https://en.wikipedia.org/wiki/Zlatan_Ibrahimović)

### Tyskland

- **Ungefär hur många liter öl dricker en tysk i snitt per år?**
  - Fun fact före: Tjeckerna dricker ännu mer, runt 140 liter. Tyskarnas siffra har sjunkit i flera årtionden.
  - Fun fact nu: Tjeckerna dricker mest i världen, omkring 125 liter. Tyskarnas siffra har sjunkit i flera årtionden.
  - Varför: Tjeckernas siffra var gammal, 2024 var den 126 liter. [Källa](https://en.wikipedia.org/wiki/List_of_countries_by_beer_consumption_per_capita)

### USA

- **Vem är det?** (Dolly Parton)
  - Ledtråd: Hon har skänkt över 200 miljoner böcker till barn. → Hennes bokprogram har gett barn över 200 miljoner böcker.
  - Varför: Bokprogrammet delar ut böckerna, och texten stämmer nu också efter hennes död i augusti 2026. [Källa](https://en.wikipedia.org/wiki/Dolly_Parton)

## Bara språk

### Film och tv

- **Vem regisserade "Jurassic Park"?**
  - Frågan hette: Vem regisserade „Jurassic Park”?
  - Varför: Felvända citattecken. [Källa](https://en.wikipedia.org/wiki/Jurassic_Park)
- **Vilken film innehåller repliken "I’ll be back"?**
  - Frågan hette: Vilken film innehåller repliken „I’ll be back”?
  - Varför: Felvända citattecken. [Källa](https://en.wikipedia.org/wiki/The_Terminator)
- **Vad har regissören James Cameron gjort som få andra?**
  - Frågan hette: Vad kan regissören James Cameron göra som få andra?
  - Varför: Språkfel i den svenska frågan. [Källa](https://en.wikipedia.org/wiki/James_Cameron)

### Musik

- **Vem kallas "popens drottning"?**
  - Frågan hette: Vem kallas „popens drottning”?
  - Varför: Bara citattecknen ändrade. [Källa](https://en.wikipedia.org/wiki/Madonna)
- **Vem komponerade "För Elise"?**
  - Frågan hette: Vem komponerade „För Elise”?
  - Varför: Bara citattecknen ändrade. [Källa](https://en.wikipedia.org/wiki/F%C3%BCr_Elise)

### Sport

- **I vilken sport använder man orden "birdie" och "bogey"?**
  - Frågan hette: I vilken sport använder man orden „birdie” och „bogey”?
  - Fun fact före: Birdie kommer från amerikansk slang där ”a bird” betydde något utmärkt.
  - Fun fact nu: Birdie kommer från amerikansk slang där "a bird" betydde något utmärkt.
  - Varför: Bara citattecknen ändrade. [Källa](https://en.wikipedia.org/wiki/Golf)

### Språk och ord

- **Vad kallas ord som låter likadant men stavas olika, som "sea" och "see"?**
  - Frågan hette: Vad kallas ord som låter likadant men stavas olika, som „sea” och „see”?
  - Varför: Bara citattecknen ändrade. [Källa](https://en.wikipedia.org/wiki/Homonym)
- **Hur säger man "skål" på finska?**
  - Frågan hette: Hur säger man „skål” på finska?
  - Varför: Bara citattecknen ändrade. [Källa](https://en.wikipedia.org/wiki/Toast_(salutation))
- **Vad heter "tack" på japanska?**
  - Frågan hette: Vad heter „tack” på japanska?
  - Fun fact före: Arigatō kommer troligen från ett gammalt ord som betyder ”svårt att få”.
  - Fun fact nu: Arigatō kommer troligen från ett gammalt ord som betyder "svårt att få".
  - Varför: Bara citattecknen ändrade. [Källa](https://en.wikipedia.org/wiki/Honorific_speech_in_Japanese)

### Tro och skrock

- **Vad sägs ge tur om man hänger den ovanför dörren?**
  - Felsvar: En paraply, En stekpanna, Ett ankare → Ett paraply, En stekpanna, Ett ankare
  - Varför: Språkfel, det heter ett paraply. [Källa](https://en.wikipedia.org/wiki/Horseshoe)

### Allmänt

- **Vilken färg har den "svarta lådan" i ett flygplan egentligen?**
  - Frågan hette: Vilken färg har den „svarta lådan” i ett flygplan egentligen?
  - Varför: Bara citattecknen ändrade. [Källa](https://en.wikipedia.org/wiki/Flight_recorder)
- **Hur många är ett "bageridussin"?**
  - Frågan hette: Hur många är ett „bageridussin”?
  - Varför: Bara citattecknen ändrade. [Källa](https://en.wikipedia.org/wiki/Dozen)
