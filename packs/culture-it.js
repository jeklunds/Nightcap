// CULTURE CLASH – Italien. Mat, kaffe, högtider och vardagsliv. Tänkt för den som INTE kommer från Italien.
(window.QUIZ_PACKS = window.QUIZ_PACKS || []).push({
  id: 'culture-it',
  culture: 'it',
  theme: { bg: '#06170e', bg2: '#0d3a22', ink: '#f6fff8', a: '#25c46f', b: '#ffffff', c: '#ff5d5d', grid: 'rgba(37,196,111,.2)' },
  expert: ['Italienexperten', 'The Italy Expert'],
  name: ['Italien', 'Italy'],
  adj: ['italiensk', 'Italian'],
  desc: ['Pasta, espresso och la dolce vita.', 'Pasta, espresso and la dolce vita.'],
  questions: [
    // ---------- VANLIGA FRÅGOR ----------
    { type: 'classic', c: 'food', d: 1, q: ['Vilken stad är pizzans hemstad?', 'Which city is the home of pizza?'], a: ['Neapel', 'Naples'], w: [['Rom', 'Rome'], ['Milano', 'Milan'], ['Turin', 'Turin']], tag: 'pizza-pasta' },
    { type: 'classic', c: 'food', d: 1, q: ['Vilken ost används på en äkta pizza margherita?', 'Which cheese is used on an authentic pizza margherita?'], a: 'Mozzarella', w: ['Parmesan', 'Gorgonzola', 'Pecorino'], tag: 'pizza-pasta' },
    { type: 'classic', c: 'food', d: 1, q: ['Vad betyder "al dente" om pasta?', 'What does "al dente" mean for pasta?'], a: ['Fast i tuggan', 'Firm to the bite'], w: [['Med mycket ost', 'With lots of cheese'], ['Kokt i grädde', 'Cooked in cream'], ['Serverad kall', 'Served cold']], tag: 'pizza-pasta' },
    { type: 'classic', c: 'food', d: 2, q: ['När dricker italienare traditionellt cappuccino?', 'When do Italians traditionally drink cappuccino?'], a: ['Bara till frukost', 'Only at breakfast'], w: [['Efter middagen', 'After dinner'], ['Hela dagen', 'All day long'], ['Bara på söndagar', 'Only on Sundays']], tag: 'kaffe' },
    { type: 'classic', c: 'food', d: 2, q: ['Vad får du om du beställer "un caffè" i Italien?', 'What do you get if you order "un caffè" in Italy?'], a: ['En espresso', 'An espresso'], w: [['Kaffe med mjölk i stor kopp', 'Milky coffee in a big cup'], ['Svart bryggkaffe', 'Black filter coffee'], ['Iskaffe', 'Iced coffee']], tag: 'kaffe' },
    { type: 'classic', c: 'food', d: 2, q: ['Vad betyder tiramisù ordagrant?', 'What does tiramisù literally mean?'], a: ['Pigga upp mig', 'Pick me up'], w: [['Söt dröm', 'Sweet dream'], ['Kaffe och kaka', 'Coffee and cake'], ['Kall tårta', 'Cold cake']], tag: 'efterratter' },
    { type: 'classic', c: 'food', d: 1, q: ['Vad kallas italiensk glass?', 'What is Italian ice cream called?'], a: 'Gelato', w: ['Cannoli', 'Panna cotta', 'Biscotti'], tag: 'efterratter' },
    { type: 'classic', c: 'food', d: 1, q: ['Vilken ost kallas "ostarnas kung" och rivs över pasta?', 'Which cheese is called "the king of cheeses" and grated over pasta?'], a: ['Parmigiano Reggiano (parmesan)', 'Parmigiano Reggiano (Parmesan)'], w: ['Mozzarella', 'Ricotta', 'Gorgonzola'], tag: 'ost' },
    { type: 'classic', c: 'food', d: 1, q: ['Vad är aperitivo?', 'What is aperitivo?'], a: ['En lätt drink med tilltugg före middagen', 'A light drink with snacks before dinner'], w: [['En sen frukost', 'A late breakfast'], ['En söndagsmiddag', 'A Sunday dinner'], ['En kaffelikör', 'A coffee liqueur']], tag: 'vardag' },
    { type: 'classic', c: 'misc', d: 1, q: ['Vilken stad är känd för karnevalen med masker och kanaler?', 'Which city is famous for its carnival with masks and canals?'], a: ['Venedig', 'Venice'], w: [['Florens', 'Florence'], ['Rom', 'Rome'], 'Verona'], tag: 'stader' },
    { type: 'classic', c: 'misc', d: 1, q: ['Vilken liten stat ligger mitt inne i Rom?', 'Which tiny state lies inside Rome?'], a: ['Vatikanstaten', 'Vatican City'], w: ['San Marino', 'Monaco', 'Malta'], tag: 'landyta' },
    { type: 'classic', c: 'misc', d: 2, q: ['Vad är Ferragosto?', 'What is Ferragosto?'], a: ['En semesterhelg den 15 augusti', 'A holiday on 15 August'], w: [['En tomatfest', 'A tomato festival'], ['Nyårsafton', 'New Year\u2019s Eve'], ['En vinskörd i oktober', 'A wine harvest in October']], tag: 'it-hogtider' },
    { type: 'classic', c: 'misc', d: 2, q: ['Vad är Befana?', 'Who is Befana?'], a: ['En snäll häxa som delar ut presenter den 6 januari', 'A kind witch who brings gifts on 6 January'], w: [['En pastarätt', 'A pasta dish'], ['En karnevalsmask', 'A carnival mask'], ['En vulkan', 'A volcano']], tag: 'it-hogtider' },
    { type: 'classic', c: 'misc', d: 2, q: ['Vad är "la passeggiata"?', 'What is "la passeggiata"?'], a: ['Den lugna kvällspromenaden där man umgås', 'The relaxed evening stroll for socialising'], w: [['En dans', 'A dance'], ['En bil', 'A car'], ['En middagsrätt', 'A dish']], tag: 'vardag' },
    { type: 'classic', c: 'misc', d: 3, q: ['Vad firar Italien den 2 juni?', 'What does Italy celebrate on 2 June?'], a: ['Republikens dag', 'Republic Day'], w: [['Nationella pizzadagen', 'National Pizza Day'], ['Påsk', 'Easter'], ['Befrielsedagen', 'Liberation Day']], tag: 'it-hogtider' },
    { type: 'classic', c: 'misc', d: 1, q: ['Vad är en Vespa?', 'What is a Vespa?'], a: ['En skoter', 'A scooter'], w: [['En cykel', 'A bicycle'], ['En sportbil', 'A sports car'], ['En kaffemaskin', 'A coffee machine']], tag: 'bilar' },
    { type: 'classic', c: 'geo', d: 1, q: ['Vilken stad är känd för sitt lutande torn?', 'Which city is famous for its leaning tower?'], a: 'Pisa', w: ['Siena', 'Bologna', ['Genua', 'Genoa']], tag: 'sevardheter' },
    { type: 'classic', c: 'geo', d: 1, q: ['Vilken vulkan begravde Pompeji år 79?', 'Which volcano buried Pompeii in AD 79?'], a: 'Vesuvius', w: ['Etna', 'Stromboli', 'Vulcano'], tag: 'antiken' },
    { type: 'classic', c: 'misc', d: 1, q: ['Vem målade Mona Lisa?', 'Who painted the Mona Lisa?'], a: 'Leonardo da Vinci', w: ['Michelangelo', 'Rafael', 'Botticelli'], tag: 'konst' },
    { type: 'classic', c: 'sport', d: 1, q: ['Vad heter fotboll på italienska?', 'What is football called in Italian?'], a: 'Calcio', w: ['Balla', 'Palla', 'Gioco'], tag: 'ord' },
    { type: 'classic', c: 'music', d: 3, q: ['Vilket instrument byggde Bartolomeo Cristofori i Florens omkring år 1700?', 'Which instrument did Bartolomeo Cristofori build in Florence around 1700?'], a: ['Pianot', 'The piano'], w: [['Fiolen', 'The violin'], ['Gitarren', 'The guitar'], ['Dragspelet', 'The accordion']], tag: 'instrument' },
    { type: 'classic', c: 'misc', d: 1, q: ['Vad kallar italienare sin mormor eller farmor?', 'What do Italians call their grandmother?'], a: 'Nonna', w: ['Mamma', 'Zia', 'Sorella'], tag: 'ord' },

    // ---------- ORDNA ----------
    { type: 'order', c: 'geo', d: 2, q: ['Ordna städerna, flest invånare först', 'Order the cities, most people first'], items: [{ x: ['Rom', 'Rome'], v: ['ca 2,8 miljoner', 'c. 2.8 million'] }, { x: ['Milano', 'Milan'], v: ['ca 1,4 miljoner', 'c. 1.4 million'] }, { x: ['Neapel', 'Naples'], v: ['ca 0,9 miljoner', 'c. 0.9 million'] }, { x: ['Turin', 'Turin'], v: ['ca 0,85 miljoner', 'c. 0.85 million'] }], tag: 'stader' },
    { type: 'order', c: 'geo', d: 1, q: ['Ordna städerna, nordligast först', 'Order the cities, northernmost first'], items: [{ x: ['Milano', 'Milan'] }, { x: ['Florens', 'Florence'] }, { x: ['Rom', 'Rome'] }, { x: 'Palermo' }], tag: 'stader' },
    { type: 'order', c: 'hist', d: 2, q: ['Ordna händelserna, äldst först', 'Order the events, oldest first'], items: [{ x: ['Pompeji förstörs', 'Pompeii is destroyed'], v: ['79 e.Kr.', 'AD 79'] }, { x: ['Italien enas', 'Italy is unified'], v: '1861' }, { x: ['Italien blir republik', 'Italy becomes a republic'], v: '1946' }, { x: ['Euron införs', 'The euro is introduced'], v: '2002' }], tag: 'it-historia' },
    { type: 'order', c: 'misc', d: 3, q: ['Ordna konstnärerna efter födelseår, äldst först', 'Order the artists by birth year, oldest first'], items: [{ x: 'Giotto', v: ['ca 1267', 'c. 1267'] }, { x: 'Leonardo da Vinci', v: '1452' }, { x: 'Michelangelo', v: '1475' }, { x: 'Caravaggio', v: '1571' }], tag: 'konst' },
    { type: 'order', c: 'food', d: 1, q: ['Ordna italienarnas dag, tidigast först', 'Order the Italian day, earliest first'], items: [{ x: ['Colazione (frukost)', 'Colazione (breakfast)'] }, { x: ['Pranzo (lunch)', 'Pranzo (lunch)'] }, { x: 'Aperitivo' }, { x: ['Cena (middag)', 'Cena (dinner)'] }], tag: 'vardag' },
    { type: 'order', c: 'geo', d: 3, q: ['Ordna bergen efter höjd, högst först', 'Order the mountains by height, highest first'], items: [{ x: 'Mont Blanc', v: '4 806 m' }, { x: 'Monte Rosa', v: '4 634 m' }, { x: 'Gran Paradiso', v: '4 061 m' }, { x: 'Etna', v: '3 357 m' }], tag: 'berg' },
    { type: 'order', c: 'sport', d: 2, q: ['Ordna Italiens VM-titlar i fotboll, tidigast först', 'Order Italy\u2019s football World Cup wins, earliest first'], items: [{ x: 'Rom', v: '1934' }, { x: 'Paris', v: '1938' }, { x: 'Madrid', v: '1982' }, { x: 'Berlin', v: '2006' }], tag: 'fotbolls-vm' },

    // ---------- GISSA SIFFRAN ----------
    { type: 'number', c: 'geo', d: 2, q: ['Hur många länder gränsar Italien till, inklusive de små staterna?', 'How many countries border Italy, counting the tiny states?'], a: 6, tol: 0, unit: ['länder', 'countries'], fun: ['Frankrike, Schweiz, Österrike, Slovenien, San Marino och Vatikanstaten.', 'France, Switzerland, Austria, Slovenia, San Marino and Vatican City.'], tag: 'grans' },
    { type: 'number', c: 'geo', d: 2, q: ['Hur många invånare har Italien? (i miljoner)', 'How many people live in Italy? (in millions)'], a: 59, tol: 3, unit: ['miljoner', 'million'], tag: 'befolkning' },
    { type: 'number', c: 'food', d: 3, q: ['Ungefär hur många olika pastaformer finns det?', 'Roughly how many different pasta shapes are there?'], a: 350, tol: 100, unit: ['former', 'shapes'], tag: 'pizza-pasta' },
    { type: 'number', c: 'food', d: 3, q: ['Hur många kilo pasta äter en italienare i snitt per år?', 'How many kilos of pasta does the average Italian eat per year?'], a: 23, tol: 3, unit: 'kg', tag: 'pizza-pasta' },
    { type: 'number', c: 'geo', d: 3, q: ['Hur många grader lutar Pisatornet ungefär?', 'Roughly how many degrees does the Leaning Tower of Pisa lean?'], a: 4, tol: 1, unit: ['grader', 'degrees'], tag: 'sevardheter' },
    { type: 'number', c: 'hist', d: 3, q: ['Vilket år invigdes Colosseum?', 'In which year was the Colosseum opened?'], a: 80, tol: 10, unit: ['e.Kr.', 'AD'], tag: 'antiken' },

  ]
});
