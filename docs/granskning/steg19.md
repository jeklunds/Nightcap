# Steg 19: dubbletter och frågor som avslöjar varandra

När hela spelet hade spelats igenom syntes det att en del frågor ställdes två gånger med olika ord. De tidigare granskningarna och testet hade missat dem. Den här omgången letar upp dem, byter ut dem och gör testet skarpare.

## Sammanfattning

- **35 frågor är utbytta.** De frågade om samma sak som en annan fråga, eller ordnade samma saker i tiden. 29 är helt nya, och i sex är några av sakerna att ordna utbytta.
- **Fyra frågor är omformulerade.** Två av dem avslöjade svaret på en annan fråga om koalan.
- **183 frågor har fått samma ämnestagg som en annan fråga.** De avslöjade svaret på varandra, eller handlade om samma sak. Med samma tagg kommer de aldrig i samma runda. ”Vem skrev boken Om arternas uppkomst?” och ledtrådarna om Charles Darwin är ett sådant par.
- **Samma ämne kommer tillbaka mer sällan under en kväll.** Spelet väljer hellre ett ämne som inte har varit uppe. Osedda frågor går fortfarande först, och svårigheterna fördelas som förut.

| Ämnen som kommer tillbaka i samma spel | Före | Nu |
| --- | --- | --- |
| Kvällsomgång, 2 spelare | 0,45 | 0 |
| Kvällsomgång, 4 spelare | 0,50 | 0 |
| Culture Clash, Sverige och Israel | 2,2 | 0,8 |
| Culture Clash, Australien och Nya Zeeland | 2,2 | 1,1 |
| Culture Clash, 4 spelare | 0,9 | 0,03 |

Siffrorna är snittet per spel över 240 spel. Med två spelare i Culture Clash räcker frågorna inte till för att komma ner till noll, för då kommer alla frågor från bara två länder.

## Så det inte händer igen

`test-innehall.js` stoppar nu också:

- samma fråga med andra ord, även när svaren är olika,
- två tidslinjer som delar minst två saker,
- en fråga som avslöjar svaret på en annan utan att de har en gemensam ämnestagg.

Innan något rättades slog testet larm på 24 likadana par och 119 par som kan avslöja varandra. Nu är det grönt. 22 par ser lika ut men är det inte. De står i `tools/godkanda-par.txt` med en förklaring var.

## Det som är osäkert

- Testet jämför ord. Två frågor om samma sak med helt olika ord slinker fortfarande igenom.
- De flesta källorna är Wikipedia.

## Utbytta frågor

### Ordna efter när de första människorna kom dit, tidigast först

Historia, 2 poäng. Samma byggnader i två andra frågor.

- Före: Ordna byggnadsverken, äldst först (Pyramiderna i Giza → Colosseum → Eiffeltornet → Burj Khalifa)
- Svar: Australien (för minst 50 000 år sedan) → Island (800-talet) → Sydpolen (1911) → Mount Everests topp (1953)
- Fun fact: Hillary och Tenzing grävde ner godis och ett litet kors i snön på Everests topp.
- På engelska: Order by when the first people got there, earliest first
- [Källa](https://en.wikipedia.org/wiki/1953_British_Mount_Everest_expedition)

### Ordna sätten att betala, äldst först

Historia, 1 poäng. Lajka och Gagarin ordnas redan i en annan fråga.

- Före: Ordna rymdresenärerna, först upp överst (Hunden Lajka → Jurij Gagarin → Christer Fuglesang från Sverige)
- Svar: Mynt (600-talet f.Kr.) → Sedlar (1000-talet) → Kreditkort (1950-talet)
- Fun fact: De första sedlarna kom i Kina. De skulle ersätta tunga järnmynt.
- På engelska: Order the ways to pay, oldest first
- [Källa](https://en.wikipedia.org/wiki/Jiaozi_(currency))

### Ordna klockorna efter när de dök upp, äldst först

Historia, 2 poäng. Boktryckarkonsten och telefonen ordnas redan i teknik.

- Före: Ordna uppfinningarna efter år, äldst först (Boktryckarkonsten → Ångmaskinen (Watt) → Telefonen → Motorflygplanet)
- Svar: Soluret (ca 1500 f.Kr.) → Timglaset (1300-talet) → Pendeluret (1656) → Det digitala armbandsuret (1972)
- Fun fact: Det första digitala armbandsuret, Pulsar, hade guldboett och kostade 2 100 dollar. Året därpå bar James Bond samma märke.
- På engelska: Order the timekeepers by when they appeared, oldest first
- [Källa](https://en.wikipedia.org/wiki/Pulsar_(watch))

### Ordna kläderna efter när de var nya, äldst först

Historia, 1 poäng. Kleopatra och Jeanne d’Arc ordnas redan i en annan fråga.

- Före: Ordna kvinnorna efter när de levde, äldst först (Kleopatra → Jeanne d’Arc → Marie Curie)
- Svar: Togan (antikens Rom) → Riddarens plåtrustning (medeltiden) → Jeansen (1873, med nitar)
- Fun fact: Romarna tyckte själva att togan var tung, het och svår att få på sig.
- På engelska: Order the clothes by when they were new, oldest first
- [Källa](https://en.wikipedia.org/wiki/Toga)

### Ordna efter tid på Sveriges tron, kortast först

Historia, 2 poäng. Samma kungar i samma ordning i en annan fråga.

- Före: Ordna de svenska kungarna efter när de blev kung, äldst först (Gustav Vasa → Gustav II Adolf → Karl XII → Karl XIV Johan)
- Svar: Ulrika Eleonora (drygt ett år) → Karl XII (21 år) → Gustav Vasa (37 år) → Carl XVI Gustaf (över 50 år)
- Fun fact: Ulrika Eleonora ville regera ihop med sin man. Det fick hon inte, så då gav hon honom kronan.
- På engelska: Order by time on the Swedish throne, shortest first
- [Källa](https://en.wikipedia.org/wiki/Ulrika_Eleonora,_Queen_of_Sweden)

### Hur gör havsuttrar för att inte driva iväg från varandra när de sover?

Natur och djur, 2 poäng. Kookaburran finns redan i Oceanien-paketet.

- Före: Vilken australisk fågel är känd för sitt skrattande läte? (Kookaburra)
- Svar: De rullar in sig i tång (fel svar: De sover på botten, De biter sig fast i en sten, De turas om att hålla vakt)
- Fun fact: En grupp som vilar ihop kallas flotte på engelska. Man har sett över 1 000 uttrar flyta tillsammans.
- På engelska: How do sea otters avoid drifting apart while they sleep?
- [Källa](https://www.doi.gov/blog/12-facts-about-otters-sea-otter-awareness-week)

### Ordna efter antal ögon, minst antal först

Natur och djur, 2 poäng. Nästan samma toppfarter i en annan fråga.

- Före: Ordna efter toppfart, långsammast först (Trädgårdssnigel → Usain Bolt → Kapplöpningshäst → Gepard)
- Svar: Ekorre (2) → Honungsbi (5) → Spindel (oftast 8) → Kammussla (upp till 200)
- Fun fact: Kammusslans ögon sitter på rad längs skalets kant. Den kan också simma, genom att klappa med skalen.
- På engelska: Order by number of eyes, fewest first
- [Källa](https://en.wikipedia.org/wiki/Scallop)

### Japanska forskare har byggt något som sprutar ut doften av wasabi. Vad är det?

Mat och dryck, 2 poäng. Samma fråga som i Japan.

- Före: Vad är den gröna klicken wasabi oftast gjord av, utanför Japan? (Pepparrot med grön färg)
- Svar: En brandvarnare (fel svar: Ett myggmedel, En parfym, Ett gosedjur)
- Fun fact: Den är till för döva. I ett test vaknade 13 av 14 inom två minuter. Den fick ett Ig Nobel, forskningens skämtpris.
- På engelska: Japanese researchers have built something that sprays the smell of wasabi. What is it?
- [Källa](https://en.wikipedia.org/wiki/Wasabi)

### Ordna maten efter när den kom till, äldst först

Mat och dryck, 3 poäng. Samma flaskor som i Frankrike.

- Före: Ordna vinflaskorna efter storlek, minst först (Vanlig flaska → Magnum → Jeroboam → Nebukadnessar)
- Svar: Popcorn (över 6 000 år sedan) → Sandwichen (1700-talet) → Chokladkakan (1840-talet) → Snabbnudlarna (1958)
- Fun fact: Fram till 1700-talet var choklad nästan alltid något man drack.
- På engelska: Order the foods by when they came about, oldest first
- [Källa](https://en.wikipedia.org/wiki/Chocolate_bar)

### Kinas lersoldater var målade i starka färger. Vad hände när de grävdes fram?

Konst och litteratur, 2 poäng. Samma fråga som i historia.

- Före: Vad hittade bönder i Kina 1974 när de grävde en brunn? (Tusentals soldater av lera)
- Svar: Färgen lossnade på några minuter (fel svar: Färgerna lyste i mörkret, Färgen fastnade på grävarnas händer, Färgerna blev starkare i solen)
- Fun fact: Skulptörerna skrev sina namn i soldaternas armhålor.
- På engelska: China’s clay soldiers were painted in bright colours. What happened when they were dug up?
- [Källa](https://en.wikipedia.org/wiki/Terracotta_Army)

### Ordna idrottsstjärnorna efter längd, kortast först

Sport, 2 poäng. Antal spelare per lag ställs redan i en annan fråga.

- Före: Ordna efter antal spelare per lag på plan, minst först (Beachvolleyboll → Basket → Ishockey → Fotboll)
- Svar: Diego Maradona (fotboll) (165 cm) → Serena Williams (tennis) (175 cm) → Usain Bolt (löpning) (195 cm) → Yao Ming (basket) (229 cm)
- Fun fact: Yao Ming var 165 cm redan som tioåring, lika lång som Maradona blev som vuxen.
- På engelska: Order the sports stars by height, shortest first
- [Källa](https://en.wikipedia.org/wiki/Yao_Ming)

### 1785 flög två män ballong över Engelska kanalen. Vad kastade de ut för att inte störta i havet?

Uppfinningar och teknik, 2 poäng. Samma fråga som i Frankrike.

- Före: Vilka var de första passagerarna i en varmluftsballong, 1783? (Ett får, en anka och en tupp)
- Svar: Nästan alla sina kläder (fel svar: En kanon, Ett får, Varandra)
- Fun fact: Över den franska skogen kissade de dessutom över kanten, för att hålla sig uppe hela vägen till Calais.
- På engelska: In 1785 two men crossed the English Channel by balloon. What did they throw out to avoid crashing into the sea?
- [Källa](https://www.smithsonianmag.com/smart-news/on-this-day-in-1785-two-men-braved-death-when-they-flew-across-the-english-channel-in-a-balloon-180985724/)

### Ordna efter när de infaller under året, tidigast först

Allmänt, 2 poäng. Samma högtider som i Sverige.

- Före: Ordna efter när de infaller under året (Valborg → Midsommarafton → Halloween → Lucia)
- Svar: Kinesiska nyåret (januari–februari) → Saint Patrick’s Day (17 mars) → USA:s nationaldag (4 juli) → Halloween (31 oktober)
- Fun fact: Kinesiska nyåret börjar vid nymåne, så datumet flyttar sig från år till år.
- På engelska: Order by when they fall in the year, earliest first
- [Källa](https://en.wikipedia.org/wiki/Chinese_New_Year)

### Vad är speciellt med 146 kilometer av vägen Eyre Highway över Nullarborslätten?

Oceanic, 2 poäng. Samma fråga som i Australien.

- Före: Vilket djur står bredvid kängurun i Australiens riksvapen? (Emu)
- Svar: Det finns inte en enda kurva (fel svar: Vägen går under jorden, Man får bara köra på natten, Asfalten är rosa)
- Fun fact: Delar av vägen är också reservlandningsbana för de flygande läkarna.
- På engelska: What is special about 146 kilometres of the Eyre Highway across the Nullarbor Plain?
- [Källa](https://en.wikipedia.org/wiki/Eyre_Highway)

### Bonden Cliff Young vann loppet från Sydney till Melbourne 1983. Hur gammal var han?

Australien, 2 poäng. Samma fråga som i Oceanien-paketet.

- Före: Vilket år hölls sommar-OS i Sydney? (2000)
- Svar: 61 år, ±5 godkänns
- Fun fact: Han sprang 875 kilometer medan de andra sov. För att orka låtsades han att han jagade får före en storm.
- På engelska: The farmer Cliff Young won the race from Sydney to Melbourne in 1983. How old was he?
- [Källa](https://en.wikipedia.org/wiki/Cliff_Young_(athlete))

### Vad användes ofta som pengar i det tidiga Sydney?

Australien, 2 poäng. Canberra och Melbourne finns redan i Oceanien-paketet.

- Före: Vilken stad fungerade som Australiens huvudstad innan Canberra var färdigt? (Melbourne)
- Svar: Sprit, helst rom (fel svar: Opaler, Ullstrumpor, Torkat kött)
- Fun fact: Guvernör Bligh förbjöd det och blev avsatt av sina egna soldater. Det var hans andra myteri. Det första var på Bounty.
- På engelska: What was often used as money in early Sydney?
- [Källa](https://en.wikipedia.org/wiki/Rum_Rebellion)

### Vad gömde en australisk cricketspelare i byxorna under en match 2018?

Australien, 2 poäng. The Ashes är svaret på en annan fråga i paketet.

- Före: Vad heter den klassiska cricketserien mellan Australien och England? (The Ashes)
- Svar: Sandpapper (fel svar: En extra boll, En mobil, En korv)
- Fun fact: Det var till för att göra bollen ojämn. Skandalen kallas Sandpapergate.
- På engelska: What did an Australian cricketer hide down his trousers during a match in 2018?
- [Källa](https://en.wikipedia.org/wiki/2018_Australian_ball-tampering_scandal)

### Vad hette pengarna i Finland före euron?

Finland, 1 poäng. Grundspelet har redan året då euron kom.

- Före: Vilket år började man betala med euro-sedlar och mynt i Finland? (2002)
- Svar: Mark (fel svar: Krona, Rubel, Daler)
- Fun fact: Finland fick egna pengar 1860, fast landet då tillhörde Ryssland.
- På engelska: What was Finland’s money called before the euro?
- [Källa](https://en.wikipedia.org/wiki/Finnish_markka)

### Vad sägs det blå i Finlands flagga stå för?

Finland, 1 poäng. Flaggans utseende finns redan i grundspelet.

- Före: Hur ser Finlands flagga ut? (Ett blått kors på vit botten)
- Svar: Sjöarna (fel svar: Blåbären, Tystnaden, Vintermörkret)
- Fun fact: Det vita är snön. Enligt traditionen kom idén från poeten Topelius, omkring 1860.
- På engelska: What is the blue in Finland’s flag said to stand for?
- [Källa](https://en.wikipedia.org/wiki/Flag_of_Finland)

### Colosseum invigdes med ett jättelikt kalas år 80. Hur många dagar höll det på?

Italien, 2 poäng. Antalet åskådare finns redan i grundspelet.

- Före: Ungefär hur många åskådare rymde Colosseum? (65000 åskådare)
- Svar: 100 dagar, ±20 godkänns
- Fun fact: En elefant som hade besegrat en tjur gick sedan ner på knä framför kejsaren.
- På engelska: The Colosseum opened with a gigantic party in AD 80. How many days did it go on?
- [Källa](https://en.wikipedia.org/wiki/Inaugural_games_of_the_Flavian_Amphitheatre)

### Hur många poäng ger ett försök, en try, i rugby union?

Nya Zeeland, 1 poäng. Samma frågeform i tre länder.

- Före: Hur många spelare per lag är på planen i rugby union, Nya Zeelands nationalsport? (15 spelare)
- Svar: 5 poäng, ±1 godkänns
- Fun fact: Från början gav det inga poäng alls. Man fick bara försöka sparka mål efteråt, och därav namnet.
- På engelska: How many points is a try worth in rugby union?
- [Källa](https://en.wikipedia.org/wiki/Try_(rugby))

### Vad får man om man beställer ”southern sushi” längst ner på Nya Zeelands sydö?

Nya Zeeland, 2 poäng. Pavlova är svaret på en fråga i Australien.

- Före: Vem fick marängtårtan pavlova sitt namn efter? (En rysk ballerina)
- Svar: En rostad brödrulle med ost (fel svar: Rå öring på kall potatis, Fårkött i sjögräs, Kiwi rullad i ris)
- Fun fact: Skolor och idrottsklubbar säljer dem för att få in pengar. I fyllningen är det ofta lök och pulversoppa.
- På engelska: What do you get if you order “southern sushi” in the far south of New Zealand?
- [Källa](https://en.wikipedia.org/wiki/Cheese_roll)

### Vem föddes först? Ordna britterna i tur och ordning

Storbritannien, 2 poäng. Samma Bondskådespelare som i grundspelet.

- Före: Ordna Bondskådespelarna, den första först (Sean Connery → Roger Moore → Pierce Brosnan → Daniel Craig)
- Svar: William Shakespeare (1564) → Isaac Newton (1643) → Charles Darwin (1809) → Stephen Hawking (1942)
- Fun fact: Newton var så liten som nyfödd att han fick plats i en mugg, enligt hans mamma.
- På engelska: Who was born first? Put these Brits in order
- [Källa](https://en.wikipedia.org/wiki/Isaac_Newton)

### Vilket år slopades motboken, svenskarnas ransonering av sprit?

Sverige, 2 poäng. Samma fråga som i grundspelet.

- Före: Vilket år gick Sverige med i EU? (1995)
- Svar: 1955, ±4 godkänns
- Fun fact: En del stockholmare firade med att kasta sin motbok från broarna.
- På engelska: In which year did Sweden scrap the motbok, its ration book for alcohol?
- [Källa](https://sv.wikipedia.org/wiki/Motbok)

### Ordna efter när de kom till Sverige, tidigast först

Sverige, 2 poäng. Samma kungar som i grundspelet.

- Före: På Sveriges tron: ordna efter vem som regerade först (Gustav Vasa → Drottning Kristina → Gustav III → Carl XVI Gustaf)
- Svar: Potatisen (1600-talet) → Järnvägen (1800-talet) → Tv-sändningarna (1950-talet) → McDonald’s (1973)
- Fun fact: Olof Rudbeck planterade potatis i Uppsala 1658. Han kallade den peruansk nattskatta.
- På engelska: Order by when they came to Sweden, earliest first
- [Källa](https://sv.wikipedia.org/wiki/Potatis)

### Zlatan köpte in sig i Hammarby 2019. Vad fick snart näsan avsågad i Malmö?

Sverige, 1 poäng. Grundspelet har redan att han talar i tredje person.

- Före: Vilken svensk fotbollsspelare talar gärna om sig själv i tredje person? (Zlatan Ibrahimović)
- Svar: Hans egen staty (fel svar: Malmö FF:s maskot, En snögubbe av honom, Hans gamla skåp)
- Fun fact: Två veckor senare sågades den av vid fötterna och välte. Lagningen kostade 350 000 kronor.
- På engelska: Zlatan bought into Hammarby in 2019. What soon had its nose sawn off in Malmö?
- [Källa](https://en.wikipedia.org/wiki/Statue_of_Zlatan)

### Ordna Astrid Lindgrens figurer efter när deras första bok kom, äldst först

Sverige, 3 poäng. Samma ABBA-låtar som i grundspelet.

- Före: Ordna ABBA-låtarna, äldst först (Waterloo → Mamma Mia → Dancing Queen → The Winner Takes It All)
- Svar: Pippi Långstrump (1945) → Karlsson på taket (1955) → Emil i Lönneberga (1963) → Ronja Rövardotter (1981)
- Fun fact: Karlsson hette från början herr Liljonkvast. Då var han snällare och hade ingen propeller.
- På engelska: Order Astrid Lindgren’s characters by when their first book came out, oldest first
- [Källa](https://en.wikipedia.org/wiki/Karlsson-on-the-Roof)

### Varför börjar Oktoberfest redan i september?

Tyskland, 1 poäng. Samma frågeform som Nobelfesten i Sverige.

- Före: I vilken stad hålls Oktoberfest? (München)
- Svar: Kvällarna är varmare då (fel svar: Ölet är billigare då, Någon räknade fel på månaderna, Fotbollen börjar i oktober)
- Fun fact: Den första festen, 1810, var ett bröllop. Kronprins Ludwig gifte sig, och hela München fick vara med.
- På engelska: Why does Oktoberfest start in September?
- [Källa](https://en.wikipedia.org/wiki/Oktoberfest)

### Vad kastade man bollen i när basketen uppfanns i USA 1891?

USA, 1 poäng. Samma frågeform i tre länder.

- Före: Hur många spelare per lag är på planen i basket, en sport från Massachusetts? (5 spelare)
- Svar: Persikokorgar (fel svar: Soptunnor, Fiskenät, Mjölkhinkar)
- Fun fact: Vaktmästaren fick hämta ner bollen med stege efter varje mål. Första matchen slutade 1–0.
- På engelska: What did players throw the ball into when basketball was invented in the USA in 1891?
- [Källa](https://en.wikipedia.org/wiki/History_of_basketball)

### Ordna händelserna, äldst först

Historia, 2 poäng. Två av händelserna ordnas redan i en annan fråga.

- Före: Ordna händelserna, äldst först (Vikingatiden börjar → Columbus når Amerika → Franska revolutionen → Första världskriget börjar)
- Svar: Vikingatiden börjar (ca 800) → Första korståget (1096) → Columbus når Amerika (1492) → Franska revolutionen (1789)
- Fun fact: Vikingatiden räknas oftast från överfallet på klostret Lindisfarne år 793.
- På engelska: Order the events, oldest first
- [Källa](https://en.wikipedia.org/wiki/Viking_Age)

### Ordna byggnadsverken, äldst först

Historia, 3 poäng. Stonehenge och Cheopspyramiden ordnas redan i en annan fråga.

- Före: Ordna byggnadsverken, äldst först (Stonehenge → Cheopspyramiden → Parthenon → Colosseum)
- Svar: Cheopspyramiden (ca 2600 f.Kr.) → Parthenon (447 f.Kr.) → Colosseum (år 80) → Hagia Sofia i Istanbul (år 537)
- Fun fact: Colosseum kunde fyllas med vatten för låtsade sjöslag, åtminstone de första åren.
- På engelska: Put the monuments in order, oldest first
- [Källa](https://en.wikipedia.org/wiki/Colosseum)

### Ordna filmerna, äldst först

Film och tv, 2 poäng. Star Wars och Titanic ordnas redan i en annan fråga.

- Före: Ordna filmerna, äldst först (Snövit och de sju dvärgarna → Star Wars → Titanic → Frost)
- Svar: Snövit och de sju dvärgarna (1937) → Grease (1978) → Shrek (2001) → Frost (2013)
- Fun fact: Både Walt Disneys fru och hans bror försökte prata honom ur idén. I Hollywood kallades filmen ”Disneys dårskap”.
- På engelska: Order the films, oldest first
- [Källa](https://en.wikipedia.org/wiki/Snow_White_and_the_Seven_Dwarfs_(film))

### Ordna händelserna, äldst först

Allmänt, 2 poäng. Facebook och iPhone ordnas redan i teknik.

- Före: Ordna händelserna, äldst först (ABBA vinner Eurovision → Första Harry Potter-boken → Facebook grundas → Första iPhonen)
- Svar: ABBA vinner Eurovision (1974) → Första Harry Potter-boken (1997) → Första iPhonen (2007) → Gangnam Style släpps (2012)
- Fun fact: Gangnam Style fick så många visningar att YouTube måste byta räkneverk. Det gamla tog slut vid drygt två miljarder.
- På engelska: Order the events, oldest first
- [Källa](https://en.wikipedia.org/wiki/Gangnam_Style)

### Japan gav oss de här. Ordna dem, äldst först

Japan, 2 poäng. Walkman och Tamagotchi ordnas redan i grundspelet.

- Före: Japan gav oss de här. Ordna dem, äldst först (Snabbnudlarna → Karaokemaskinen → Walkman → Tamagotchi)
- Svar: Snabbnudlarna (1958) → Snabbtåget Shinkansen (1964) → Karaokemaskinen (1971) → Tamagotchi (1996)
- Fun fact: Karaokemannen fick ett skämtpris för att ha gett oss ett nytt sätt att lära oss stå ut med varandra.
- På engelska: Japan gave us these. Put them in order, oldest first
- [Källa](https://en.wikipedia.org/wiki/Daisuke_Inoue)

### Amerikanska jättar: ordna från den äldsta till den yngsta

USA, 2 poäng. Coca-Cola och McDonald’s ordnas redan i grundspelet.

- Före: Amerikanska jättar: ordna från den äldsta till den yngsta (Coca-Cola → McDonald’s → Subway → Starbucks)
- Svar: Heinz ketchup (1876) → Oreo (1912) → Kentucky Fried Chicken (1952) → Subway (1965)
- Fun fact: Subway startades av en 17-åring som ville ha råd att läsa till läkare.
- På engelska: American giants: put them in order from the oldest to the youngest
- [Källa](https://en.wikipedia.org/wiki/Fred_DeLuca)

## Omformulerade frågor

### Vilket australiskt djur äter nästan bara eukalyptusblad?

Natur och djur. Avslöjade svaret på hur länge koalan sover.

- Fråga, svenska
  - Före: Vilket australiskt djur sover upp till 20 timmar om dygnet och äter nästan bara eukalyptusblad?
  - Nu: Vilket australiskt djur äter nästan bara eukalyptusblad?
- Fråga, engelska
  - Före: Which Australian animal sleeps up to 20 hours a day and eats almost only eucalyptus leaves?
  - Nu: Which Australian animal eats almost nothing but eucalyptus leaves?
- [Källa](https://en.wikipedia.org/wiki/Koala)

### Vad är koalans ursäkt för att sova nästan jämt?

Natur och djur. Avslöjade svaret på hur länge koalan sover.

- Fråga, svenska
  - Före: Vad är koalans ursäkt för att sova runt 20 timmar om dygnet?
  - Nu: Vad är koalans ursäkt för att sova nästan jämt?
- Fråga, engelska
  - Före: What is the koala’s excuse for sleeping about 20 hours a day?
  - Nu: What is the koala’s excuse for sleeping almost all the time?
- [Källa](https://en.wikipedia.org/wiki/Koala)

### Vilket spel uppfanns 1970 av en israelisk postmästare?

Israel. Krånglig mening.

- Fråga, svenska
  - Före: Vilket spel hittade en israelisk postmästare på 1970?
  - Nu: Vilket spel uppfanns 1970 av en israelisk postmästare?
- Fråga, engelska
  - Före: Which game did an Israeli postmaster invent in 1970?
  - Nu: Which game was invented in 1970 by an Israeli postmaster?
- [Källa](https://en.wikipedia.org/wiki/Mastermind_(board_game))

### Vad menar en israel som ropar ”yalla”?

Israel. Samma formulering som en fråga i USA.

- Fråga, svenska
  - Före: Vad betyder "yalla", som hörs överallt i Israel?
  - Nu: Vad menar en israel som ropar ”yalla”?
- Fråga, engelska
  - Före: What does "yalla", heard everywhere in Israel, mean?
  - Nu: What does an Israeli mean by shouting “yalla”?
- [Källa](https://en.wikipedia.org/wiki/Yalla)

## Bättre källa

- Ordna körens röster, ljusast först (Musik): den gamla källan sa inget om det som står i fun facten. [Ny källa](https://en.wikipedia.org/wiki/Tim_Storms)
