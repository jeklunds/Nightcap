// OCEANIC – Resepaket för Nya Zeeland och Australien: resa, natur, djur, sevärdheter och NZ.
// Australisk vardagskultur (mat, slang, traditioner) ligger i Culture Clash-paketet culture-au.
// Paketet har egen färgsättning (theme) och egna titlar.
(window.QUIZ_PACKS = window.QUIZ_PACKS || []).push({
  id: 'oceanic',
  name: 'Oceanic',
  desc: ['Resepaketet för Nya Zeeland och Australien: natur, djur, sevärdheter och vägen dit.', 'The travel pack for New Zealand and Australia: nature, animals, sights and the road there.'],
  theme: {
    bg: '#031a22', bg2: '#06303a', ink: '#eafffb',
    a: '#00f0c8',   // turkos lagun
    b: '#ff6b5a',   // korall
    c: '#ffd23f',   // outbacksol
    grid: 'rgba(0,240,200,.18)',
    style: 'ocean'
  },
  // Extra kommentarer som bara visas på frågor från det här paketet
  quips: {
    wrong: { sv: ['Pingvinerna skakar på huvudet.', 'En kookaburra skrattar åt dig just nu.', 'Vombaten är besviken.'], en: ['The penguins are shaking their heads.', 'A kookaburra is laughing at you right now.', 'The wombat is disappointed.'] },
    right: { sv: ['Bonza!', 'Sweet as!'], en: ['Bonza!', 'Sweet as!'] }
  },
  titles: {
    sv: { winner: ['Kängurukungen', 'Kiwi-kejsaren', 'Outbackens orakel'], last: ['Vombatens beskyddare', 'Koala i dvala', 'Fast i Fjordland'] },
    en: { winner: ['King of the Kangaroos', 'Kiwi Emperor', 'Oracle of the Outback'], last: ['Guardian of the Wombat', 'Hibernating Koala', 'Lost in Fiordland'] }
  },
  questions: [
    // ---------- VANLIGA FRÅGOR ----------
    { type: 'classic', d: 1, q: ['Vad är Australiens huvudstad?', 'What is the capital of Australia?'], a: 'Canberra', w: ['Sydney', 'Melbourne', 'Perth'] },
    { type: 'classic', d: 1, q: ['Vad är Nya Zeelands huvudstad?', 'What is the capital of New Zealand?'], a: 'Wellington', w: ['Auckland', 'Christchurch', 'Queenstown'] },
    { type: 'classic', d: 1, q: ['Vad kallas en kängurubebis?', 'What is a baby kangaroo called?'], a: 'Joey', w: ['Kid', ['Valp', 'Pup'], ['Kalv', 'Calf']] },
    { type: 'classic', d: 1, q: ['Vilken flygoförmögen fågel är Nya Zeelands nationalsymbol?', 'Which flightless bird is New Zealand\u2019s national symbol?'], a: 'Kiwi', w: ['Kea', 'Tui', ['Albatross', 'Albatross']] },
    { type: 'classic', d: 1, q: ['Vad heter Nya Zeelands ursprungsbefolkning?', 'What are New Zealand\u2019s Indigenous people called?'], a: ['Maorier', 'Māori'], w: [['Aboriginer', 'Aboriginal Australians'], ['Samoaner', 'Samoans'], ['Inuiter', 'Inuit']] },
    { type: 'classic', d: 2, q: ['Utanför vilken delstat ligger Stora barriärrevet?', 'Off which state does the Great Barrier Reef lie?'], a: 'Queensland', w: ['New South Wales', 'Western Australia', 'Victoria'] },
    { type: 'classic', d: 1, q: ['Vilken filmtrilogi spelades in i Nya Zeeland?', 'Which film trilogy was shot in New Zealand?'], a: ['Sagan om ringen', 'The Lord of the Rings'], w: ['Harry Potter', 'Star Wars', 'Indiana Jones'] },
    { type: 'classic', d: 1, q: ['Vad heter den stora röda klippan mitt i Australien?', 'What is the big red rock in the middle of Australia called?'], a: 'Uluru', w: ['Kata Tjuta', 'Wave Rock', 'Mount Kosciuszko'] },
    { type: 'classic', d: 2, q: ['Vilket djur bajsar kuber?', 'Which animal poops cubes?'], a: ['Vombaten', 'The wombat'], w: [['Koalan', 'The koala'], ['Näbbdjuret', 'The platypus'], ['Tasmanska djävulen', 'The Tasmanian devil']], fun: ['Kuberna rullar inte iväg, så vombaten kan markera revir med dem.', 'Cubes don\u2019t roll away, so wombats use them to mark territory.'] },
    { type: 'classic', d: 1, q: ['Vilket av dessa däggdjur lägger ägg?', 'Which of these mammals lays eggs?'], a: ['Näbbdjuret', 'The platypus'], w: [['Koalan', 'The koala'], ['Vombaten', 'The wombat'], ['Wallabyn', 'The wallaby']] },
    { type: 'classic', d: 1, q: ['Vad äter koalor nästan bara?', 'What do koalas eat almost exclusively?'], a: ['Eukalyptusblad', 'Eucalyptus leaves'], w: [['Bambu', 'Bamboo'], ['Akaciafrön', 'Acacia seeds'], ['Myror', 'Ants']] },
    { type: 'classic', d: 1, q: ['Vad heter Nya Zeelands rugbylandslag?', 'What is New Zealand\u2019s rugby union team called?'], a: 'All Blacks', w: ['Wallabies', 'Springboks', 'Black Caps'] },
    { type: 'classic', d: 1, q: ['Vad heter den maoriska dansen som All Blacks gör före matcher?', 'What is the Māori dance the All Blacks perform before matches?'], a: 'Haka', w: ['Hula', 'Siva', 'Tango'] },
    { type: 'classic', d: 2, q: ['Vilken australisk storstad ligger på västkusten?', 'Which big Australian city is on the west coast?'], a: 'Perth', w: ['Brisbane', 'Adelaide', 'Darwin'] },
    { type: 'classic', d: 1, q: ['Vad är Aotearoa?', 'What is Aotearoa?'], a: ['Maoriskt namn på Nya Zeeland', 'The Māori name for New Zealand'], w: [['En vulkan', 'A volcano'], ['En fågel', 'A bird'], ['En grillsås', 'A barbecue sauce']] },
    { type: 'classic', d: 1, q: ['Vilket år hölls sommar-OS i Sydney?', 'In which year did Sydney host the Summer Olympics?'], a: '2000', w: ['1996', '2004', '1992'] },
    { type: 'classic', d: 2, q: ['Vilken papegoja i Nya Zeeland är ökänd för att plocka sönder bilar?', 'Which New Zealand parrot is notorious for pulling cars apart?'], a: 'Kea', w: ['Kakapo', 'Kiwi', 'Tui'] },
    { type: 'classic', d: 3, q: ['Vilka djur orsakar flest djurrelaterade dödsfall i Australien?', 'Which animals cause the most animal-related deaths in Australia?'], a: ['Hästar och kor', 'Horses and cows'], w: [['Hajar', 'Sharks'], ['Spindlar', 'Spiders'], ['Krokodiler', 'Crocodiles']], fun: ['Inte så exotiskt, men sant. Akta er för korna!', 'Not very exotic, but true. Beware of the cows!'] },
    { type: 'classic', d: 3, q: ['Vem ritade Sydney Opera House?', 'Who designed the Sydney Opera House?'], a: 'Jørn Utzon', w: ['Frank Gehry', 'Alvar Aalto', 'Le Corbusier'] },
    { type: 'classic', d: 1, q: ['Vilken sida av vägen kör man på i Australien och Nya Zeeland?', 'Which side of the road do you drive on in Australia and New Zealand?'], a: ['Vänster', 'Left'], w: [['Höger', 'Right'], ['I mitten, för säkerhets skull', 'The middle, just to be safe'], ['Den som har minst kängurur', 'Whichever has fewer kangaroos']] },
    { type: 'classic', d: 2, q: ['Vad heter Australiens högsta berg?', 'What is Australia\u2019s highest mountain?'], a: 'Mount Kosciuszko', w: ['Uluru', 'Mount Cook', 'Blue Mountains'] },
    { type: 'classic', d: 2, q: ['Vad heter Nya Zeelands högsta berg?', 'What is New Zealand\u2019s highest mountain?'], a: 'Aoraki / Mount Cook', w: ['Mount Ruapehu', 'Mount Taranaki', ['Domedagsberget', 'Mount Doom']] },
    { type: 'classic', d: 2, q: ['Vad är en jandal i Nya Zeeland?', 'What is a jandal in New Zealand?'], a: ['En flipflop-sandal', 'A flip-flop'], w: [['En sorts korv', 'A kind of sausage'], ['En kanotpaddel', 'A canoe paddle'], ['En hälsning', 'A greeting']] },
    { type: 'classic', d: 2, q: ['Vilket djur står bredvid kängurun i Australiens riksvapen?', 'Which animal stands beside the kangaroo on Australia\u2019s coat of arms?'], a: 'Emu', w: ['Koala', 'Kookaburra', ['Näbbdjur', 'Platypus']] },
    { type: 'classic', d: 1, q: ['Vilken fågel låter som ett gapskratt?', 'Which bird sounds like someone laughing?'], a: 'Kookaburra', w: ['Emu', ['Kakadua', 'Cockatoo'], 'Kiwi'] },
    { type: 'classic', d: 2, q: ['Vad heter sundet mellan Nya Zeelands Nordö och Sydö?', 'What is the strait between New Zealand\u2019s North and South Islands called?'], a: ['Cooksundet', 'Cook Strait'], w: [['Bass sund', 'Bass Strait'], ['Foveauxsundet', 'Foveaux Strait'], ['Tasmanhavet', 'The Tasman Sea']] },
    { type: 'classic', d: 1, q: ['Vilken australisk delstat är en ö?', 'Which Australian state is an island?'], a: ['Tasmanien', 'Tasmania'], w: ['Victoria', 'Queensland', 'Northern Territory'] },
    { type: 'classic', d: 2, q: ['Vad lyser i taket i Waitomo-grottorna?', 'What glows on the ceiling of the Waitomo Caves?'], a: ['Lysmaskar', 'Glowworms'], w: [['Självlysande svamp', 'Glowing fungi'], ['Neonmaneter', 'Neon jellyfish'], ['Gamla turisters mobiler', 'Old tourists\u2019 phones']] },
    { type: 'classic', d: 2, q: ['Vilken nyzeeländsk premiärminister fick barn under sin tid på posten 2018?', 'Which New Zealand prime minister had a baby while in office in 2018?'], a: 'Jacinda Ardern', w: ['Helen Clark', 'Julia Gillard', 'Christopher Luxon'] },
    { type: 'classic', d: 1, q: ['Vad är the outback?', 'What is the outback?'], a: ['Australiens glesbefolkade inland', 'Australia\u2019s remote interior'], w: [['Ett ölmärke', 'A beer brand'], ['En surfstrand', 'A surf beach'], ['En grillsås', 'A barbecue sauce']] },

    // ---------- ORDNA ----------
    { type: 'order', d: 2, q: ['Ordna städerna från norr till söder', 'Order the cities from north to south'], items: [{ x: 'Auckland' }, { x: 'Wellington' }, { x: 'Christchurch' }, { x: 'Queenstown' }] },
    { type: 'order', d: 2, q: ['Ordna städerna från väst till öst', 'Order the cities from west to east'], items: [{ x: 'Perth' }, { x: 'Adelaide' }, { x: 'Melbourne' }, { x: 'Sydney' }] },
    { type: 'order', d: 1, q: ['Ordna djuren, lättast först', 'Order the animals, lightest first'], items: [{ x: ['Näbbdjur', 'Platypus'], v: ['ca 1,5 kg', 'c. 1.5 kg'] }, { x: 'Koala', v: ['ca 8 kg', 'c. 8 kg'] }, { x: ['Vombat', 'Wombat'], v: ['ca 30 kg', 'c. 30 kg'] }, { x: ['Röd känguru', 'Red kangaroo'], v: ['upp till 85 kg', 'up to 85 kg'] }] },
    { type: 'order', d: 2, q: ['Ordna efter antal invånare, minst först', 'Order by population, smallest first'], items: [{ x: ['Tasmanien', 'Tasmania'], v: ['0,6 miljoner', '0.6 million'] }, { x: 'Auckland', v: ['1,7 miljoner', '1.7 million'] }, { x: ['Nya Zeeland', 'New Zealand'], v: ['5,3 miljoner', '5.3 million'] }, { x: ['Australien', 'Australia'], v: ['27 miljoner', '27 million'] }] },
    { type: 'order', d: 2, q: ['Ordna händelserna, äldst först', 'Order the events, oldest first'], items: [{ x: ['James Cook når Australiens östkust', 'James Cook reaches Australia\u2019s east coast'], v: '1770' }, { x: ['Waitangifördraget skrivs under', 'The Treaty of Waitangi is signed'], v: '1840' }, { x: ['Sydney Opera House invigs', 'The Sydney Opera House opens'], v: '1973' }, { x: ['Första Sagan om ringen-filmen', 'The first Lord of the Rings film'], v: '2001' }] },
    { type: 'order', d: 3, q: ['Ordna efter höjd över havet, lägst först', 'Order by height above sea level, lowest first'], items: [{ x: 'Uluru', v: '863 m' }, { x: 'Mount Kosciuszko', v: '2 228 m' }, { x: 'Mount Ruapehu', v: '2 797 m' }, { x: 'Aoraki / Mount Cook', v: '3 724 m' }] },
    { type: 'order', d: 2, q: ['Ordna städerna, nordligast först', 'Order the cities, northernmost first'], items: [{ x: 'Darwin' }, { x: 'Cairns' }, { x: 'Brisbane' }, { x: 'Hobart' }] },
    { type: 'order', d: 2, q: ['Ordna fåglarna, tyngst först', 'Order the birds, heaviest first'], items: [{ x: ['Kasuar', 'Cassowary'], v: ['upp till 70 kg', 'up to 70 kg'] }, { x: 'Emu', v: ['upp till 55 kg', 'up to 55 kg'] }, { x: 'Kiwi', v: ['ca 3 kg', 'c. 3 kg'] }, { x: 'Kookaburra', v: ['ca 0,4 kg', 'c. 0.4 kg'] }] },
    { type: 'order', d: 2, q: ['Ordna efter yta, minst först', 'Order by area, smallest first'], items: [{ x: ['Tasmanien', 'Tasmania'], v: '68 000 km²' }, { x: ['Nya Zeeland', 'New Zealand'], v: '268 000 km²' }, { x: 'Western Australia', v: '2,5 M km²' }, { x: ['Australien', 'Australia'], v: '7,7 M km²' }] },
    { type: 'order', d: 2, q: ['Ordna händelserna, äldst först', 'Order the events, oldest first'], items: [{ x: ['Aboriginska kulturer finns i Australien', 'Aboriginal cultures are in Australia'], v: ['över 50 000 år sedan', 'over 50,000 years ago'] }, { x: ['Maorierna kommer till Nya Zeeland', 'The Māori arrive in New Zealand'], v: ['ca 1300', 'c. 1300'] }, { x: ['Abel Tasman ser Nya Zeeland', 'Abel Tasman sights New Zealand'], v: '1642' }, { x: ['Australien blir en federation', 'Australia becomes a federation'], v: '1901' }] },
    { type: 'order', d: 2, q: ['Vem firar nyår först? Först först!', 'Who celebrates New Year first? First first!'], items: [{ x: 'Auckland', v: 'UTC+13' }, { x: 'Sydney', v: 'UTC+11' }, { x: 'Perth', v: 'UTC+8' }, { x: 'Stockholm', v: 'UTC+1' }] },

    // ---------- GISSA SIFFRAN ----------
    { type: 'number', d: 1, q: ['Hur många invånare har Australien? (i miljoner)', 'How many people live in Australia? (in millions)'], a: 27, tol: 2, unit: ['miljoner', 'million'] },
    { type: 'number', d: 2, q: ['Hur många invånare har Nya Zeeland? (i miljoner)', 'How many people live in New Zealand? (in millions)'], a: 5.3, tol: 0.5, unit: ['miljoner', 'million'] },
    { type: 'number', d: 2, q: ['Hur många får finns det i Nya Zeeland? (i miljoner)', 'How many sheep are there in New Zealand? (in millions)'], a: 23, tol: 5, unit: ['miljoner', 'million'], fun: ['Det blir över fyra får per människa.', 'That\u2019s more than four sheep per person.'] },
    { type: 'number', d: 2, q: ['Hur långt är Stora barriärrevet?', 'How long is the Great Barrier Reef?'], a: 2300, tol: 400, unit: 'km' },
    { type: 'number', d: 3, q: ['Hur högt är Sydney Harbour Bridge till toppen av bågen?', 'How high is the Sydney Harbour Bridge to the top of its arch?'], a: 134, tol: 15, unit: ['meter', 'metres'] },
    { type: 'number', d: 2, q: ['Vilket år invigdes Sydney Opera House?', 'In which year did the Sydney Opera House open?'], a: 1973, tol: 3, unit: '' },
    { type: 'number', d: 2, q: ['Hur långt är det fågelvägen från Stockholm till Sydney?', 'How far is it from Stockholm to Sydney as the crow flies?'], a: 15600, tol: 1500, unit: 'km' },
    { type: 'number', d: 2, q: ['Hur långt kan en röd känguru hoppa i ett enda skutt?', 'How far can a red kangaroo jump in a single bound?'], a: 9, tol: 2, unit: ['meter', 'metres'] },
    { type: 'number', d: 3, q: ['Hur stor del av Australien är torrt eller halvtorrt land?', 'How much of Australia is arid or semi-arid land?'], a: 70, tol: 10, unit: '%' },
    { type: 'number', d: 1, q: ['Hur många timmar per dygn sover en koala?', 'How many hours a day does a koala sleep?'], a: 20, tol: 2, unit: ['timmar', 'hours'] },
    { type: 'number', d: 3, q: ['Hur gammal är sandstenen i Uluru? (i miljoner år)', 'How old is the sandstone in Uluru? (in millions of years)'], a: 550, tol: 100, unit: ['miljoner år', 'million years'] },
    { type: 'number', d: 2, q: ['Vilket år fick kvinnor rösträtt i Nya Zeeland, först i världen?', 'In which year did women get the vote in New Zealand, first in the world?'], a: 1893, tol: 5, unit: '' },
    { type: 'number', d: 2, q: ['Hur högt är Sky Tower i Auckland?', 'How tall is the Sky Tower in Auckland?'], a: 328, tol: 25, unit: ['meter', 'metres'] },
    { type: 'number', d: 3, q: ['Hur lång är kustlinjen runt Australiens fastland?', 'How long is the coastline of mainland Australia?'], a: 35900, tol: 8000, unit: 'km' },
    { type: 'number', d: 2, q: ['Hur lång är en vuxen emu?', 'How tall is an adult emu?'], a: 1.8, tol: 0.3, unit: ['meter', 'metres'] },
    { type: 'number', d: 2, q: ['Hur stor andel av Nya Zeelands befolkning är maorier?', 'What share of New Zealand\u2019s population is Māori?'], a: 17, tol: 4, unit: '%' },
    { type: 'number', d: 2, q: ['Hur långt är det fågelvägen mellan Sydney och Perth?', 'How far is it from Sydney to Perth as the crow flies?'], a: 3290, tol: 400, unit: 'km' },
    { type: 'number', d: 2, q: ['Vilken är den högsta temperatur som uppmätts i Australien?', 'What is the highest temperature ever recorded in Australia?'], a: 50.7, tol: 2, unit: '°C' },
    { type: 'number', d: 2, q: ['Hur många ägg lägger ett näbbdjur åt gången?', 'How many eggs does a platypus lay at a time?'], a: 2, tol: 1, unit: ['ägg', 'eggs'] },
    { type: 'number', d: 2, q: ['Hur högt är Aoraki / Mount Cook?', 'How high is Aoraki / Mount Cook?'], a: 3724, tol: 150, unit: ['meter', 'metres'] },

  ]
});
