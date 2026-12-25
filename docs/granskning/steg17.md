# Steg 17: engelskan

Alla engelska texter till de 3 279 frågorna är lästa: frågor, svar, ledtrådar och fun facts. **134 frågor** är ändrade. Nästan allt är småsaker, och svenskan är i stort sett orörd.

## Sammanfattning

- **28 frågor visade ett svenskt ord för den som spelar på engelska.** Rätt svar på frågan om den sista drottningen av Egypten var till exempel ”Kleopatra” i stället för ”Cleopatra”.
- **34 frågor hade siffror eller procent på fel sätt.** 1 538 och 2,5 skrivs 1,538 och 2.5 på engelska, och procent skrivs ”per cent”.
- **30 frågor hade amerikanska ord eller ojämn stavning.** Nu står det cockerel, bin lorry och mobile phone.
- **7 frågor är tydligare eller säger samma sak på båda språken.** Två frågade vad som går snabbast, fast man skulle börja med det långsammaste.
- **35 frågor** hade en punkt som inte skulle vara där, eller saknade en.
- Rättade frågor räknas fortfarande som sedda.

## Så det inte händer igen

`test-innehall.js` stoppar nu svenska siffror i engelska texter, engelska siffror i svenska texter, vanliga amerikanska ord och stavningar, ordna-frågor med punkt på slutet och ledtrådar utan punkt. Testet hittade felen innan de rättades och är grönt efteråt.

Stavningen är också kontrollerad mot en brittisk och en svensk ordlista. Alla ord som ordlistorna inte kände igen är lästa. Inga stavfel hittades.

## Det som är osäkert

- Ingen med engelska som modersmål har läst texterna.

## Tydligare, eller samma sak på båda språken

### Vilken av dessa färger har kortast våglängd?

Vetenskap. Samma sak på båda språken.

- Fun fact, svenska
  - Före: Bortom violett finns ultraviolett, som vi inte ser men som ger solbränna.
  - Nu: Bortom violett finns ultraviolett. Det syns inte, men det bränner i solen.
- Fun fact, engelska
  - Före: Beyond violet lies ultraviolet, which we can’t see but which gives us sunburn.
  - Nu: Beyond violet lies ultraviolet. You can’t see it, but it is what gives you sunburn.
- [Källa](https://en.wikipedia.org/wiki/Visible_spectrum)

### Ordna efter hur salt vattnet är, saltast först

Natur och djur. Lät som en vanlig fråga. Procent skrivs utan mellanslag på engelska. Engelska skriver utan mellanslag.

- Fråga, svenska
  - Före: Var är vattnet saltast? Saltast först
  - Nu: Ordna efter hur salt vattnet är, saltast först
- Fråga, engelska
  - Före: Where is the water saltiest? Saltiest first
  - Nu: Order these by how salty the water is, saltiest first
- Rätt ordning, engelska
  - Före: The Dead Sea (about 34 %) → The Mediterranean (about 3.8 %) → The Baltic Sea (under 1 %) → The Sea of Galilee (fresh water)
  - Nu: The Dead Sea (about 34%) → The Mediterranean (about 3.8%) → The Baltic Sea (under 1%) → The Sea of Galilee (fresh water)
- [Källa](https://en.wikipedia.org/wiki/Dead_Sea)

### Var i kroppen sitter trumhinnan?

Kroppen och hälsa. Konstig engelska.

- Fråga, engelska
  - Före: Where in the body is the tympanic membrane, better known as a drum?
  - Nu: Where in the body is the tympanic membrane?
- [Källa](https://en.wikipedia.org/wiki/Eardrum)

### Ordna efter hur fort hjärtat slår, långsammast först

Kroppen och hälsa. Frågan sa snabbast, men man skulle börja med det långsammaste.

- Fråga, svenska
  - Före: När slår hjärtat snabbast? Ordna, långsammast först
  - Nu: Ordna efter hur fort hjärtat slår, långsammast först
- Fråga, engelska
  - Före: When does your heart beat fastest? Order, slowest first
  - Nu: Order by how fast your heart beats, slowest first
- [Källa](https://en.wikipedia.org/wiki/Heart_rate)

### Ordna efter hur fort det går i kroppen, långsammast först

Kroppen och hälsa. Frågan sa snabbast, men man skulle börja med det långsammaste.

- Fråga, svenska
  - Före: Vad går fortast? Ordna, långsammast först
  - Nu: Ordna efter hur fort det går i kroppen, långsammast först
- Fråga, engelska
  - Före: Which is fastest? Order, slowest first
  - Nu: Order these things in the body by speed, slowest first
- [Källa](https://en.wikipedia.org/wiki/Nerve_conduction_velocity)

### Hur många pence gick det på ett pund före 1971?

Storbritannien. Samma sak på båda språken.

- Fun fact, svenska
  - Före: Tolv pence var en shilling och tjugo shilling ett pund. Barnen lärde sig räkna i ett helvete.
  - Nu: Tolv pence var en shilling och tjugo shilling ett pund. Stackars skolbarn.
- [Källa](https://en.wikipedia.org/wiki/%C2%A3sd)

### Vad händer i sagan om Hans och Greta? Ordna, det första först

Tyskland. Klumpig engelska.

- Fråga, engelska
  - Före: What happens in Hansel and Gretel? Put it in order, first one first
  - Nu: What happens in Hansel and Gretel? Put the events in order, first to last
- [Källa](https://en.wikipedia.org/wiki/Hansel_and_Gretel)

## Svenska ord och namn som visades på engelska

### Vilken flod för mest vatten av alla i världen?

Geografi. Svaret stod på svenska i den engelska versionen.

- Svar, engelska
  - Före: Amazonfloden
  - Nu: The Amazon
- [Källa](https://en.wikipedia.org/wiki/Amazon_River)

### Ordna världsdelarna efter yta, störst först

Geografi. Stod på svenska i den engelska versionen.

- Rätt ordning, engelska
  - Före: Asia (44.6 million km²) → Afrika (30.4 million km²) → North America (24.7 million km²) → South America (17.8 million km²)
  - Nu: Asia (44.6 million km²) → Africa (30.4 million km²) → North America (24.7 million km²) → South America (17.8 million km²)
- [Källa](https://en.wikipedia.org/wiki/Continent)

### Vilken farao begravdes med den berömda dödsmasken av guld?

Historia. Namnet stod på svenska i den engelska versionen. Namnen stod på svenska i den engelska versionen.

- Svar, engelska
  - Före: Tutankhamon
  - Nu: Tutankhamun
- Felsvar, engelska
  - Före: Ramses II; Cheops; Akhenaton
  - Nu: Ramses II; Khufu; Akhenaten
- [Källa](https://en.wikipedia.org/wiki/Mask_of_Tutankhamun)

### Vilken egyptisk drottning är känd för sin relation med Julius Caesar och Marcus Antonius?

Historia. Svaret stod på svenska i den engelska versionen.

- Svar, engelska
  - Före: Kleopatra
  - Nu: Cleopatra
- [Källa](https://en.wikipedia.org/wiki/Cleopatra)

### Vilken svensk drottning abdikerade 1654 och flyttade till Rom?

Historia. Namnen stod på svenska i den engelska versionen.

- Svar, engelska
  - Före: Kristina
  - Nu: Christina
- Felsvar, engelska
  - Före: Ulrika Eleonora; Margareta; Lovisa Ulrika
  - Nu: Ulrika Eleonora; Margaret I; Louisa Ulrika
- [Källa](https://en.wikipedia.org/wiki/Christina,_Queen_of_Sweden)

### Vilken ö skickades Napoleon i exil till efter Waterloo 1815?

Historia. Namnen stod på svenska i den engelska versionen.

- Svar, engelska
  - Före: Sankt Helena
  - Nu: Saint Helena
- Felsvar, engelska
  - Före: Elba; Korsika; Malta
  - Nu: Elba; Corsica; Malta
- [Källa](https://en.wikipedia.org/wiki/Napoleon)

### Ordna de svenska kungarna efter när de blev kung, äldst först

Historia. Namnen stod på svenska i den engelska versionen.

- Rätt ordning, engelska
  - Före: Gustav Vasa (1523) → Gustav II Adolf (1611) → Karl XII (1697) → Karl XIV Johan (1818)
  - Nu: Gustav Vasa (1523) → Gustavus Adolphus (1611) → Charles XII (1697) → Charles XIV John (1818)
- Fun fact, engelska
  - Före: Karl XIV Johan was originally a French marshal named Bernadotte.
  - Nu: Charles XIV John started out as a French marshal called Bernadotte.
- [Källa](https://en.wikipedia.org/wiki/Gustav_Vasa)

### Vilken svensk kung stupade i slaget vid Lützen 1632?

Historia. Namnen stod på svenska i den engelska versionen.

- Svar, engelska
  - Före: Gustav II Adolf
  - Nu: Gustavus Adolphus
- Felsvar, engelska
  - Före: Karl XII; Gustav Vasa; Karl X Gustav
  - Nu: Charles XII; Gustav Vasa; Charles X Gustav
- [Källa](https://sv.wikipedia.org/wiki/Streiff)

### Vilken svensk kung grundade Göteborg 1621?

Historia. Namnet stod på svenska i den engelska versionen.

- Svar, engelska
  - Före: Gustav II Adolf
  - Nu: Gustavus Adolphus
- [Källa](https://en.wikipedia.org/wiki/Gothenburg)

### Vad hette huvudstaden i det bysantinska riket?

Historia. Stod på svenska i den engelska versionen.

- Felsvar, engelska
  - Före: Rom; Athens; Alexandria
  - Nu: Rome; Athens; Alexandria
- [Källa](https://en.wikipedia.org/wiki/Byzantine_Empire)

### Vilken partikel i atomen har negativ laddning?

Vetenskap. Svaren stod på svenska i den engelska versionen.

- Svar, engelska
  - Före: Elektronen
  - Nu: The electron
- Felsvar, engelska
  - Före: Protonen; Neutronen; Fotonen
  - Nu: The proton; The neutron; The photon
- [Källa](https://en.wikipedia.org/wiki/Electron)

### Vilket är det hårdaste naturliga materialet?

Vetenskap. Stod på svenska i den engelska versionen.

- Felsvar, engelska
  - Före: Granit; Titan; Quartz
  - Nu: Granite; Titanium; Quartz
- [Källa](https://en.wikipedia.org/wiki/Pencil)

### Vad kallas Australiens vilda hund?

Natur och djur. Stod på svenska i den engelska versionen.

- Felsvar, engelska
  - Före: Coyote; Schakal; Hyena
  - Nu: Coyote; Jackal; Hyena
- [Källa](https://en.wikipedia.org/wiki/Dingo_Fence)

### Vilken frukt luktar så starkt att den är förbjuden i Singapores tunnelbana?

Mat och dryck. Stod på svenska i den engelska versionen.

- Felsvar, engelska
  - Före: Jackfruit; Mangostan; Rambutan
  - Nu: Jackfruit; Mangosteen; Rambutan
- [Källa](https://en.wikipedia.org/wiki/Durian)

### Vilken dryck görs på agave?

Mat och dryck. Stod på svenska i den engelska versionen.

- Felsvar, engelska
  - Före: Rom; Vodka; Whisky
  - Nu: Rum; Vodka; Whisky
- [Källa](https://en.wikipedia.org/wiki/Tequila)

### I vilken stad ligger konstmuseet Louvren?

Konst och litteratur. Stod på svenska i den engelska versionen.

- Felsvar, engelska
  - Före: Rom; Madrid; London
  - Nu: Rome; Madrid; London
- [Källa](https://en.wikipedia.org/wiki/Louvre)

### Ordna böckerna efter utgivningsår, äldst först

Konst och litteratur. Stod på svenska i den engelska versionen.

- Rätt ordning, engelska
  - Före: Don Quijote (1605) → Pride and Prejudice (1813) → Moby Dick (1851) → The Hobbit (1937)
  - Nu: Don Quixote (1605) → Pride and Prejudice (1813) → Moby Dick (1851) → The Hobbit (1937)
- [Källa](https://en.wikipedia.org/wiki/Don_Quixote)

### Vad heter den stora cykeltävlingen i Italien?

Sport. Namnet stod på svenska i den engelska versionen.

- Felsvar, engelska
  - Före: Vuelta a España; Milano–Sanremo; Tour de Suisse
  - Nu: Vuelta a España; Milan–San Remo; Tour de Suisse
- [Källa](https://en.wikipedia.org/wiki/Giro_d'Italia)

### Vad kallas de små bildtecknen som 😀 och 🍕?

Uppfinningar och teknik. Stod på svenska även i engelskan.

- Felsvar, engelska
  - Före: GIF:ar; Pixels; Icons
  - Nu: GIFs; Pixels; Icons
- [Källa](https://en.wikipedia.org/wiki/Emoji)

### Vad kallas en kvantdators minsta informationsenhet?

Uppfinningar och teknik. Stod likadant på båda språken.

- Felsvar, svenska
  - Före: Kvantbyte; Megaquant; Photon-bit
  - Nu: Kvantbyte; Megaquant; Fotonbit
- Felsvar, engelska
  - Före: Kvantbyte; Megaquant; Photon-bit
  - Nu: Quantum byte; Megaquant; Photon-bit
- [Källa](https://en.wikipedia.org/wiki/Qubit)

### Vilken jättepopulär barnserie om en hundfamilj görs i Brisbane?

Australien. Svenskt namn i den engelska texten.

- Felsvar, engelska
  - Före: Peppa Gris; Paw Patrol; Hey Duggee
  - Nu: Peppa Pig; Paw Patrol; Hey Duggee
- [Källa](https://en.wikipedia.org/wiki/Bluey_(TV_series))

### Vad heter det lilla "leende" pungdjuret på Rottnest Island som är känt för selfies?

Australien. Svenskt namn i den engelska texten.

- Felsvar, engelska
  - Före: Wombat; Possum; Bandikut
  - Nu: Wombat; Possum; Bandicoot
- [Källa](https://en.wikipedia.org/wiki/Rottnest_Island)

### Vilken finsk stad kallar sig jultomtens officiella hemstad?

Finland. Svenska namn i den engelska texten.

- Felsvar, engelska
  - Före: Uleåborg (Oulu); Kuopio; Enare (Inari)
  - Nu: Oulu; Kuopio; Inari
- [Källa](https://en.wikipedia.org/wiki/Rovaniemi)

### Vilket språk hjälpte Eliezer Ben-Yehuda att återuppliva som vardagsspråk?

Israel. Svenskt ord i den engelska texten.

- Felsvar, engelska
  - Före: Jiddisch; Aramaic; Ladino
  - Nu: Yiddish; Aramaic; Ladino
- [Källa](https://en.wikipedia.org/wiki/Eliezer_Ben-Yehuda)

### Vilken högtid är en fastedag för försoning?

Israel. Svensk stavning i den engelska texten.

- Svar, engelska
  - Före: Jom kippur
  - Nu: Yom Kippur
- [Källa](https://en.wikipedia.org/wiki/Yom_Kippur)

### Ordna de svenska högtiderna under året, tidigast först

Sverige. Svenskt ord i den engelska texten.

- Rätt ordning, engelska
  - Före: Walpurgis Night (spring bonfires) (30 April) → Midsommar (June) → Crayfish party (August) → Lucia (13 December)
  - Nu: Walpurgis Night (spring bonfires) (30 April) → Midsummer (June) → Crayfish party (August) → Lucia (13 December)
- [Källa](https://en.wikipedia.org/wiki/Crayfish_party)

### Vem är Sveriges kung?

Sverige. Svenskt namn i den engelska texten.

- Felsvar, engelska
  - Före: Gustav V; Karl XII; Oscar II
  - Nu: Gustav V; Charles XII; Oscar II
- [Källa](https://en.wikipedia.org/wiki/Carl_XVI_Gustaf)

### Ledtrådar: Valborg

Sverige. Svenskt ord i den engelska texten.

- Svar, engelska
  - Före: Valborg
  - Nu: Walpurgis Night
- [Källa](https://en.wikipedia.org/wiki/Walpurgis_Night)

## Siffror och procent

### Hur stor del av jordens yta är täckt av vatten?

Geografi. Per cent är två ord på brittisk engelska.

- Fun fact, engelska
  - Före: Only about 2.5 percent of all the water on Earth is fresh, and most of that is frozen.
  - Nu: Only about 2.5 per cent of all the water on Earth is fresh, and most of that is frozen.
- [Källa](https://en.wikipedia.org/wiki/Water_distribution_on_Earth)

### Ordna bergen, lägst först

Geografi. Siffrorna stod på svenska i den engelska versionen.

- Rätt ordning, engelska
  - Före: Kebnekaise (2 097 m) → Mont Blanc (4 806 m) → Kilimanjaro (5 895 m) → Mount Everest (8 849 m)
  - Nu: Kebnekaise (2,097 m) → Mont Blanc (4,806 m) → Kilimanjaro (5,895 m) → Mount Everest (8,849 m)
- [Källa](https://sv.wikipedia.org/wiki/Kebnekaise)

### Ordna floderna, kortast först

Geografi. Siffrorna stod på svenska i den engelska versionen.

- Rätt ordning, engelska
  - Före: The Thames (346 km) → The Rhine (1 230 km) → The Danube (2 850 km) → The Nile (6 650 km)
  - Nu: The Thames (346 km) → The Rhine (1,230 km) → The Danube (2,850 km) → The Nile (6,650 km)
- [Källa](https://en.wikipedia.org/wiki/River_Thames)

### Ordna de svenska städerna efter folkmängd, störst först

Geografi. Svenska siffror i den engelska versionen.

- Rätt ordning, engelska
  - Före: Stockholm (c. 1 million) → Gothenburg (ca 600 000) → Malmö (ca 360 000) → Uppsala (ca 240 000)
  - Nu: Stockholm (c. 1 million) → Gothenburg (about 600,000) → Malmö (about 360,000) → Uppsala (about 240,000)
- [Källa](https://en.wikipedia.org/wiki/Stockholm)

### Ordna länderna efter yta, störst först

Geografi. Svenskt decimalkomma i den engelska versionen.

- Rätt ordning, svenska
  - Före: Ryssland (17,1 M km²) → Kanada (10,0 M km²) → Brasilien (8,5 M km²) → Australien (7,7 M km²)
  - Nu: Ryssland (17,1 miljoner km²) → Kanada (10,0 miljoner km²) → Brasilien (8,5 miljoner km²) → Australien (7,7 miljoner km²)
- Rätt ordning, engelska
  - Före: Russia (17,1 M km²) → Canada (10,0 M km²) → Brazil (8,5 M km²) → Australia (7,7 M km²)
  - Nu: Russia (17.1 million km²) → Canada (10.0 million km²) → Brazil (8.5 million km²) → Australia (7.7 million km²)
- [Källa](https://en.wikipedia.org/wiki/List_of_countries_and_dependencies_by_area)

### Vilket år bytte Sverige till högertrafik?

Historia. Per cent är två ord på brittisk engelska.

- Fun fact, engelska
  - Före: In a referendum in 1955, 83 percent voted to keep driving on the left. Sweden switched anyway.
  - Nu: In a referendum in 1955, 83 per cent voted to keep driving on the left. Sweden switched anyway.
- [Källa](https://en.wikipedia.org/wiki/Dagen_H)

### Vilken gas utgör störst del av jordens atmosfär?

Vetenskap. Per cent är två ord på brittisk engelska.

- Fun fact, engelska
  - Före: About 78 percent is nitrogen and only 21 percent oxygen.
  - Nu: About 78 per cent is nitrogen and only 21 per cent oxygen.
- [Källa](https://en.wikipedia.org/wiki/Atmosphere_of_Earth)

### Hur stor del av luften är syre?

Vetenskap. Per cent är två ord på brittisk engelska.

- Fun fact, engelska
  - Före: Most of the rest of the air is nitrogen, around 78 percent.
  - Nu: Most of the rest of the air is nitrogen, around 78 per cent.
- [Källa](https://en.wikipedia.org/wiki/Atmosphere_of_Earth)

### Hur många personer behövs för att det är troligt att två av dem fyller år samma dag?

Vetenskap. Per cent är två ord på brittisk engelska.

- Fun fact, engelska
  - Före: With 23 the chance is just over 50 percent. With 70 people it is 99.9 percent.
  - Nu: With 23 the chance is just over 50 per cent. With 70 people it is 99.9 per cent.
- [Källa](https://en.wikipedia.org/wiki/Birthday_problem)

### Ordna efter storlek, minst först

Vetenskap. Siffrorna stod på svenska i den engelska versionen.

- Rätt ordning, engelska
  - Före: Mercury (4 879 km) → Mars (6 779 km) → Earth (12 742 km) → Jupiter (139 820 km)
  - Nu: Mercury (4,879 km) → Mars (6,779 km) → Earth (12,742 km) → Jupiter (139,820 km)
- [Källa](https://en.wikipedia.org/wiki/Mercury_(planet))

### Ordna efter avstånd från jorden, närmast först

Vetenskap. Siffrorna stod på svenska i den engelska versionen.

- Rätt ordning, engelska
  - Före: The Moon (384 000 km) → The Sun (150 million km) → The nearest star after the Sun (4.2 light years) → The Andromeda Galaxy (2.5 million light years)
  - Nu: The Moon (384,000 km) → The Sun (150 million km) → The nearest star after the Sun (4.2 light years) → The Andromeda Galaxy (2.5 million light years)
- [Källa](https://en.wikipedia.org/wiki/Andromeda%E2%80%93Milky_Way_collision)

### Ordna efter smältpunkt, lägst först

Vetenskap. Siffrorna stod på svenska i den engelska versionen.

- Rätt ordning, engelska
  - Före: Mercury (−39 °C) → Ice (0 °C) → Lead (327 °C) → Iron (1 538 °C)
  - Nu: Mercury (−39 °C) → Ice (0 °C) → Lead (327 °C) → Iron (1,538 °C)
- [Källa](https://en.wikipedia.org/wiki/Mercury_(element))

### Ordna djuren efter höjd, kortast först

Natur och djur. Siffrorna stod på svenska i den engelska versionen.

- Rätt ordning, engelska
  - Före: Emperor penguin (1,2 m) → Ostrich (2,7 m) → African elephant (3,3 m) → Giraffe (5,5 m)
  - Nu: Emperor penguin (1.2 m) → Ostrich (2.7 m) → African elephant (3.3 m) → Giraffe (5.5 m)
- [Källa](https://en.wikipedia.org/wiki/Giraffe)

### Ordna djuren efter vikt, lättast först

Natur och djur. Svensk förkortning i den engelska versionen.

- Rätt ordning, engelska
  - Före: Cat (ca 4 kg) → Wolf (ca 40 kg) → Lion (ca 190 kg) → Elephant (c. 5 tonnes)
  - Nu: Cat (about 4 kg) → Wolf (about 40 kg) → Lion (about 190 kg) → Elephant (about 5 tonnes)
- [Källa](https://en.wikipedia.org/wiki/Elephant)

### Vad ser man dåligt om man är närsynt?

Kroppen och hälsa. Per cent är två ord på brittisk engelska.

- Fun fact, engelska
  - Före: By 2050, nearly 40 percent of the world’s children are expected to be short-sighted.
  - Nu: By 2050, nearly 40 per cent of the world’s children are expected to be short-sighted.
- [Källa](https://en.wikipedia.org/wiki/Myopia)

### Hur stor del av hjärnan använder vi?

Kroppen och hälsa. Per cent är två ord på brittisk engelska.

- Felsvar, engelska
  - Före: 10 percent; Half; A quarter
  - Nu: 10 per cent; Half; A quarter
- Fun fact, engelska
  - Före: That we use only ten percent is a myth, often wrongly credited to Einstein.
  - Nu: That we use only ten per cent is a myth, often wrongly credited to Einstein.
- [Källa](https://en.wikipedia.org/wiki/Ten_percent_of_the_brain_myth)

### Ungefär hur många procent av alla människor är vänsterhänta?

Kroppen och hälsa. Per cent är två ord på brittisk engelska.

- [Källa](https://en.wikipedia.org/wiki/Handedness)

### Hur mycket väger en vuxen människas hjärna, i kilo?

Kroppen och hälsa. Per cent är två ord på brittisk engelska.

- Fun fact, engelska
  - Före: It is two percent of the body’s weight but uses a fifth of its energy.
  - Nu: It is two per cent of the body’s weight but uses a fifth of its energy.
- [Källa](https://en.wikipedia.org/wiki/Human_brain)

### Varför rycker man till när man håller på att somna, enligt en teori?

Kroppen och hälsa. Per cent är två ord på brittisk engelska.

- Fun fact, engelska
  - Före: The reflex may date from when our ancestors slept in trees. About 70 percent have felt it.
  - Nu: The reflex may date from when our ancestors slept in trees. About 70 per cent have felt it.
- [Källa](https://en.wikipedia.org/wiki/Hypnic_jerk)

### Ordna efter kalorier per 100 gram, minst först

Mat och dryck. Per cent är två ord på brittisk engelska.

- Fun fact, engelska
  - Före: Butter is about 80 percent fat.
  - Nu: Butter is about 80 per cent fat.
- [Källa](https://en.wikipedia.org/wiki/Butter)

### Ordna efter fetthalt, minst först

Mat och dryck. Siffrorna stod på svenska i den engelska versionen.

- Rätt ordning, engelska
  - Före: Skimmed milk (0,5 %) → Semi-skimmed milk (1,5 %) → Whole milk (3 %) → Whipping cream (40 %)
  - Nu: Skimmed milk (0.5%) → Semi-skimmed milk (1.5%) → Whole milk (3%) → Whipping cream (40%)
- [Källa](https://sv.wikipedia.org/wiki/Mj%C3%B6lk)

### Ordna hoppgrenarna efter världsrekordet för herrar, kortast först

Sport. Siffrorna stod på svenska i den engelska versionen.

- Rätt ordning, engelska
  - Före: High jump (2,45 m) → Pole vault (over 6 m) → Long jump (8,95 m) → Triple jump (18,29 m)
  - Nu: High jump (2.45 m) → Pole vault (over 6 m) → Long jump (8.95 m) → Triple jump (18.29 m)
- [Källa](https://en.wikipedia.org/wiki/High_jump)

### Vilket örike tjänar pengar på nätadresser med ändelsen tv?

Uppfinningar och teknik. Per cent är två ord på brittisk engelska.

- Fun fact, engelska
  - Före: In 2019 the addresses brought in over eight percent of the government’s revenue.
  - Nu: In 2019 the addresses brought in over eight per cent of the government’s revenue.
- [Källa](https://en.wikipedia.org/wiki/.tv)

### Ordna efter hur fort de färdas, långsammast först

Uppfinningar och teknik. Siffrorna stod på svenska i den engelska versionen.

- Fråga, svenska
  - Före: Ordna efter hur fort de färdas, långsammast först.
  - Nu: Ordna efter hur fort de färdas, långsammast först
- Fråga, engelska
  - Före: Put these in order of speed, slowest first.
  - Nu: Put these in order of speed, slowest first
- Rätt ordning, engelska
  - Före: The TGV train (320 km/h) → The jumbo jet (c. 900 km/h) → The space station (28 000 km/h)
  - Nu: The TGV train (320 km/h) → The jumbo jet (about 900 km/h) → The space station (28,000 km/h)
- [Källa](https://en.wikipedia.org/wiki/TGV)

### Hur många officiella språk har Schweiz?

Språk och ord. Per cent är två ord på brittisk engelska.

- Fun fact, engelska
  - Före: The fourth language, Romansh, is spoken by under one percent.
  - Nu: The fourth language, Romansh, is spoken by less than one per cent.
- [Källa](https://en.wikipedia.org/wiki/Romansh_language)

### Ordna efter längd, kortast först

Allmänt. Siffrorna stod på svenska i den engelska versionen.

- Rätt ordning, engelska
  - Före: A football pitch (105 m) → The Eiffel Tower (height) (330 m) → The Golden Gate Bridge (2 737 m) → The Øresund Bridge (7 845 m)
  - Nu: A football pitch (105 m) → The Eiffel Tower (height) (330 m) → The Golden Gate Bridge (2,737 m) → The Øresund Bridge (7,845 m)
- Fun fact, engelska
  - Före: The whole Oresund link, including the tunnel and artificial island, is about 16 kilometres long.
  - Nu: The whole Øresund link, including the tunnel and artificial island, is about 16 kilometres long.
- [Källa](https://en.wikipedia.org/wiki/%C3%98resund_Bridge)

### Hur många minuter är ett dygn?

Allmänt. Siffrorna stod på svenska i den engelska versionen.

- Svar, engelska
  - Före: 1 440
  - Nu: 1,440
- Felsvar, engelska
  - Före: 1 240; 1 640; 2 400
  - Nu: 1,240; 1,640; 2,400
- [Källa](https://en.wikipedia.org/wiki/Minute)

### Ordna de gamla längdmåtten, kortast först

Allmänt. Siffrorna stod på svenska i den engelska versionen.

- Rätt ordning, engelska
  - Före: Inch (2,54 cm) → Foot (30,5 cm) → Yard (91 cm) → Mile (1,6 km)
  - Nu: Inch (2.54 cm) → Foot (30.5 cm) → Yard (91 cm) → Mile (1.6 km)
- [Källa](https://en.wikipedia.org/wiki/Inch)

### Vilken färg har den "svarta lådan" i ett flygplan egentligen?

Allmänt. Grader skrivs likadant överallt.

- Fun fact, engelska
  - Före: It has to survive temperatures above 1,000°C and an impact of 3,400 g.
  - Nu: It has to survive temperatures above 1,000 °C and an impact of 3,400 g.
- [Källa](https://en.wikipedia.org/wiki/Flight_recorder)

### Ordna efter höjd över havet, lägst först

Oceanic. Siffrorna stod på svenska i den engelska versionen.

- Rätt ordning, engelska
  - Före: Uluru (863 m) → Mount Kosciuszko (2 228 m) → Mount Ruapehu (2 797 m) → Aoraki / Mount Cook (3 724 m)
  - Nu: Uluru (863 m) → Mount Kosciuszko (2,228 m) → Mount Ruapehu (2,797 m) → Aoraki / Mount Cook (3,724 m)
- [Källa](https://en.wikipedia.org/wiki/Mount_Kosciuszko)

### Ordna efter yta, minst först

Oceanic. Svenska siffror i den engelska texten.

- Rätt ordning, svenska
  - Före: Tasmanien (68 000 km²) → Nya Zeeland (268 000 km²) → Western Australia (2,5 M km²) → Australien (7,7 M km²)
  - Nu: Tasmanien (68 000 km²) → Nya Zeeland (268 000 km²) → Western Australia (2,5 miljoner km²) → Australien (7,7 miljoner km²)
- Rätt ordning, engelska
  - Före: Tasmania (68 000 km²) → New Zealand (268 000 km²) → Western Australia (2,5 M km²) → Australia (7,7 M km²)
  - Nu: Tasmania (68,000 km²) → New Zealand (268,000 km²) → Western Australia (2.5 million km²) → Australia (7.7 million km²)
- [Källa](https://en.wikipedia.org/wiki/Tasmania)

### Ordna det finländare dricker, svagast först

Finland. Engelska skriver utan mellanslag.

- Rätt ordning, engelska
  - Före: Milk (0 %) → Lonkero (about 5%) → Koskenkorva (38%)
  - Nu: Milk (0%) → Lonkero (about 5%) → Koskenkorva (38%)
- [Källa](https://en.wikipedia.org/wiki/Lonkero)

### Ordna den svenska julen, tidigast först

Sverige. Månader har stor bokstav på engelska.

- Rätt ordning, engelska
  - Före: Lucia (13 december) → Donald Duck on TV (24 december) → The tree is thrown out (13 January)
  - Nu: Lucia (13 December) → Donald Duck on TV (24 December) → The tree is thrown out (13 January)
- [Källa](https://en.wikipedia.org/wiki/Saint_Knut%27s_Day)

### Vad tycker tyskar om den "gamla tyska seden" att gömma en gurka i julgranen?

Tyskland. Per cent är två ord på brittisk engelska.

- Fun fact, engelska
  - Före: In a survey, 92 percent did not know it. It is an American custom, and whoever finds the pickle gets a present.
  - Nu: In a survey, 92 per cent did not know it. It is an American custom, and whoever finds the pickle gets a present.
- [Källa](https://en.wikipedia.org/wiki/Christmas_pickle)

## Brittiskt ordval och stavning

### Hur många länder har Sverige landgräns mot?

Geografi. Bron stavas likadant överallt.

- Fun fact, engelska
  - Före: Sweden also has a fixed link to Denmark, the Oresund Bridge, but no land border.
  - Nu: Sweden also has a fixed link to Denmark, the Øresund Bridge, but no land border.
- [Källa](https://en.wikipedia.org/wiki/Sweden)

### Ordna de svenska regenterna, tidigast först

Historia. Samma stavning av namnet överallt.

- Fun fact, engelska
  - Före: Kristina became queen at just five years old.
  - Nu: Christina became queen when she was only five years old.
- [Källa](https://en.wikipedia.org/wiki/Gustav_Vasa)

### Vad heter vår galax?

Vetenskap. Karlavagnen heter the Plough på brittisk engelska.

- Felsvar, engelska
  - Före: Andromeda; The Big Dipper; Orion
  - Nu: Andromeda; The Plough; Orion
- [Källa](https://en.wikipedia.org/wiki/Milky_Way)

### Hur många ägg värper en värphöna ungefär per år?

Natur och djur. Brittiskt ordval.

- Fun fact, engelska
  - Före: A hen lays eggs even without a rooster. They just aren’t fertilised.
  - Nu: A hen lays eggs even without a cockerel. They just aren’t fertilised.
- [Källa](https://en.wikipedia.org/wiki/Chicken)

### Vad kallas det när någon går omkring medan hen sover?

Kroppen och hälsa. Skrivs som två ord på engelska.

- Felsvar, engelska
  - Före: Daydreaming; A waking coma; Jetlag
  - Nu: Daydreaming; A waking coma; Jet lag
- [Källa](https://en.wikipedia.org/wiki/Sleepwalking)

### Ledtrådar: Ambulansen

Kroppen och hälsa. Brittiskt ordval.

- Felsvar, engelska
  - Före: The fire engine; The police car; The tow truck
  - Nu: The fire engine; The police car; The breakdown truck
- [Källa](https://en.wikipedia.org/wiki/Ambulance)

### Vad heter det tunna majs- eller vetebrödet som tacos görs av?

Mat och dryck. Brittiskt ordval.

- Fråga, engelska
  - Före: What is the thin corn or wheat flatbread used for tacos called?
  - Nu: What is the thin maize or wheat flatbread used for tacos called?
- [Källa](https://en.wikipedia.org/wiki/Tortilla)

### Vilken ost är känd för sina stora hål?

Mat och dryck. Osten heter Emmental på brittisk engelska.

- Svar, engelska
  - Före: Emmentaler
  - Nu: Emmental
- [Källa](https://en.wikipedia.org/wiki/Emmental_cheese)

### Vilken gröda görs popcorn av?

Mat och dryck. Maize på brittisk engelska.

- Svar, engelska
  - Före: Corn
  - Nu: Maize
- Fun fact, engelska
  - Före: The water inside the kernel turns to steam and bursts the hull. Only certain kinds of corn pop properly.
  - Nu: The water inside the kernel turns to steam and bursts the hull. Only certain kinds of maize pop properly.
- [Källa](https://en.wikipedia.org/wiki/Popcorn)

### Vad gör en foleyartist som arbetar med film?

Film och tv. Cornflour på brittisk engelska.

- Fun fact, engelska
  - Före: Crunching snow is best made with corn starch in a leather pouch. Frozen lettuce sounds like breaking bones.
  - Nu: Crunching snow is best made with cornflour in a leather pouch. Frozen lettuce sounds like breaking bones.
- [Källa](https://en.wikipedia.org/wiki/Foley_(sound_design))

### Vad bet Mike Tyson av på sin motståndare Evander Holyfield 1997?

Sport. Brittisk stavning.

- Fun fact, engelska
  - Före: He got in two bites before he was disqualified, and he lost his boxing license.
  - Nu: He got in two bites before he was disqualified, and he lost his boxing licence.
- [Källa](https://en.wikipedia.org/wiki/Holyfield%E2%80%93Tyson_II)

### Vad misstänktes vara ett hemligt meddelande under schack-VM 1978?

Sport. Brittisk stavning.

- Svar, engelska
  - Före: A blueberry yogurt
  - Nu: A blueberry yoghurt
- [Källa](https://en.wikipedia.org/wiki/World_Chess_Championship_1978)

### Vilka var de första passagerarna i en varmluftsballong, 1783?

Uppfinningar och teknik. Brittiskt ordval.

- Svar, engelska
  - Före: A sheep, a duck and a rooster
  - Nu: A sheep, a duck and a cockerel
- [Källa](https://en.wikipedia.org/wiki/Montgolfier_brothers)

### Vem ringde Martin Cooper när han testade den handhållna mobilen på gatan 1973?

Uppfinningar och teknik. Britter säger mobile phone, inte cell phone.

- Fråga, engelska
  - Före: Who did Martin Cooper call when he tested the handheld cell phone in the street in 1973?
  - Nu: Who did Martin Cooper call when he tested the handheld mobile phone in the street in 1973?
- Fun fact, engelska
  - Före: The first cell phone in stores took ten hours to charge and lasted for half an hour of talk.
  - Nu: The first mobile phone in shops took ten hours to charge and gave you half an hour of talk.
- [Källa](https://en.wikipedia.org/wiki/Martin_Cooper_(inventor))

### Vilken var den första varan som lästes av med streckkod i en butik, 1974?

Uppfinningar och teknik. Brittiskt ordval.

- Fråga, engelska
  - Före: What was the first item scanned by its barcode in a store, in 1974?
  - Nu: What was the first item scanned by its barcode in a shop, in 1974?
- Fun fact, engelska
  - Före: It cost 67 cents, at a store in Ohio. A copy of the pack ended up in a museum.
  - Nu: It cost 67 cents, at a shop in Ohio. A copy of the pack ended up in a museum.
- [Källa](https://en.wikipedia.org/wiki/Universal_Product_Code)

### Vad var "spam" innan det började betyda skräppost?

Uppfinningar och teknik. Brittiskt ordval.

- Svar, engelska
  - Före: Canned meat
  - Nu: Tinned meat
- [Källa](https://en.wikipedia.org/wiki/Email_spam)

### Ledtrådar: Dammsugaren

Uppfinningar och teknik. Brittiskt ordval.

- Ledtråd 3, engelska
  - Före: It lives in the closet, or drives around the floor by itself.
  - Nu: It lives in a cupboard, or drives around the floor by itself.
- [Källa](https://en.wikipedia.org/wiki/Hubert_Cecil_Booth)

### Vad gav schweizaren George de Mestral idén till kardborrbandet?

Uppfinningar och teknik. Brittiskt ordval.

- Felsvar, engelska
  - Före: A broken zipper; A cat in the curtains; Glue on his shoes
  - Nu: A broken zip; A cat in the curtains; Glue on his shoes
- [Källa](https://en.wikipedia.org/wiki/Hook-and-loop_fastener)

### Vad kallas ord som härmar ljud, som "plask" och "kuckeliku"?

Språk och ord. Brittiskt ordval.

- Fun fact, engelska
  - Före: A rooster’s crow is kuckeliku in Swedish, kikeriki in German and cock-a-doodle-doo in English.
  - Nu: A cockerel’s crow is kuckeliku in Swedish, kikeriki in German and cock-a-doodle-doo in English.
- [Källa](https://en.wikipedia.org/wiki/Onomatopoeia)

### Vad säger tuppen på franska?

Språk och ord. Brittiskt ordval.

- Fråga, engelska
  - Före: What does a rooster say in French?
  - Nu: What does a cockerel say in French?
- [Källa](https://en.wikipedia.org/wiki/Cross-linguistic_onomatopoeias)

### Vilket djur bajsar kuber?

Oceanic. Brittisk engelska.

- Fråga, engelska
  - Före: Which animal poops cubes?
  - Nu: Which animal poos cubes?
- [Källa](https://en.wikipedia.org/wiki/Wombat)

### Vem bor i bastun enligt gammal finsk folktro?

Finland. Brittiskt ordval.

- Felsvar, engelska
  - Före: A bear; A water spirit; A talking rooster
  - Nu: A bear; A water spirit; A talking cockerel
- [Källa](https://en.wikipedia.org/wiki/Finnish_sauna)

### Allt det här kom från Frankrike. Ordna från äldst till yngst

Frankrike. Brittiskt ordval.

- Fun fact, engelska
  - Före: Canned food, the hairdryer and neon lighting are French inventions too.
  - Nu: Tinned food, the hairdryer and neon lighting are French inventions too.
- [Källa](https://en.wikipedia.org/wiki/List_of_French_inventions_and_discoveries)

### På vilken högtid klär man ut sig och läser berättelsen om Ester?

Israel. Brittiskt ordval.

- Felsvar, engelska
  - Före: Sukkot; Passover; Tu bishvat
  - Nu: Sukkot; Passover; Tu BiShvat
- Fun fact, engelska
  - Före: People eat triangular cookies that in Hebrew are called “Haman’s ears”.
  - Nu: People eat three-cornered biscuits that in Hebrew are called “Haman’s ears”.
- [Källa](https://en.wikipedia.org/wiki/Hamantash)

### Vad äter man under pesach i stället för jäst bröd?

Israel. Samma engelska stavning som i de andra frågorna.

- Felsvar, engelska
  - Före: Challa; Pita; Bagel
  - Nu: Challah; Pita; Bagel
- [Källa](https://en.wikipedia.org/wiki/Passover)

### Ledtrådar: Ptitim

Israel. Samma engelska stavning som i de andra frågorna.

- Felsvar, engelska
  - Före: Bulgur; Freekeh; Matza
  - Nu: Bulgur; Freekeh; Matzah
- [Källa](https://en.wikipedia.org/wiki/Ptitim)

### Vad åker man i Venedig i stället för buss?

Italien. Brittiskt ordval.

- Fun fact, engelska
  - Före: The ambulance, the rubbish truck and the hearse are boats too.
  - Nu: The ambulance, the bin lorry and the hearse are boats too.
- [Källa](https://en.wikipedia.org/wiki/Vaporetto)

### Ledtrådar: Mokabryggaren

Italien. Brittiskt ordval.

- Ledtråd 3, engelska
  - Före: It bubbles on the stove and makes strong coffee.
  - Nu: It bubbles on the hob and makes strong coffee.
- [Källa](https://en.wikipedia.org/wiki/Moka_pot)

### Ledtrådar: Burns Night

Storbritannien. Högtiden skrivs med stort N.

- Svar
  - Före: Burns night
  - Nu: Burns Night
- [Källa](https://en.wikipedia.org/wiki/Burns_supper)

### Bygg Bremens stadsmusikanter: börja längst ner och sluta längst upp

Tyskland. Brittiskt ordval.

- Rätt ordning, engelska
  - Före: The donkey (at the bottom) → The dog (second) → The cat (third) → The rooster (on top)
  - Nu: The donkey (at the bottom) → The dog (second) → The cat (third) → The cockerel (on top)
- [Källa](https://en.wikipedia.org/wiki/Town_Musicians_of_Bremen)

## Punkt på slutet

- Ordna förhistoriens åldrar, äldst först (Historia)
- Ordna personerna efter när de föddes, tidigast först (Historia)
- Ordna vardagssakerna, äldst först (Historia)
- Ordna efter hastighet, långsammast först (Vetenskap)
- Ordna metallerna efter hur mycket en liter väger, lättast först (Vetenskap)
- Ordna efter hur länge man brukar säga att man klarar sig utan det, kortast först (Kroppen och hälsa)
- Ordna efter hur länge de lever innan kroppen byter ut dem, kortast först (Kroppen och hälsa)
- Ordna efter vad de väger hos en vuxen, lättast först (Kroppen och hälsa)
- Ordna efter när de började säljas, äldst först (Mat och dryck)
- Ordna filmerna efter när de utspelar sig, tidigast först (Film och tv)
- Ordna körens röster, ljusast först (Musik)
- Ordna tempoorden i noterna, långsammast först (Musik)
- Ordna konststilarna efter när de kom, tidigast först (Konst och litteratur)
- Ordna seriefigurerna efter när de dök upp, tidigast först (Konst och litteratur)
- Ordna statyerna efter hur höga de är, lägst först (Konst och litteratur)
- Ordna svenskarna efter när de föddes, tidigast först (Konst och litteratur)
- Ordna idrottsytorna efter längd, kortast först (Sport)
- Ordna boxningens viktklasser, lättast först (Sport)
- Ordna efter rekordfarten, långsammast först (Sport)
- Ordna språken efter hur många som har dem som modersmål, flest först (Språk och ord)
- Ordna de påhittade språken efter ålder, äldst först (Språk och ord)
- Ordna religionerna efter hur många anhängare de har, flest först (Tro och skrock)
- Ordna religionerna efter ålder, äldst först (Tro och skrock)
- Ordna spelen efter ålder, äldst först (Allmänt)
- Ordna leksakerna efter när de kom, äldst först (Allmänt)
- Ordna pokerhänderna efter hur mycket de är värda, sämst först (Allmänt)
- Ordna flaggorna efter hur gamla de är, äldst först (Allmänt)
- Ledtrådar: Bouillabaisse (Frankrike)
- Ledtrådar: Giljotinen (Frankrike)
- Ledtrådar: Silhuett (Frankrike)
- Ledtrådar: Zinédine Zidane (Frankrike)
- Ledtrådar: Beaujolais nouveau (Frankrike)
- Ledtrådar: Jacques Cousteau (Frankrike)
- Ledtrådar: Citroën 2CV (Frankrike)
- Ledtrådar: Mont-Saint-Michel (Frankrike)
