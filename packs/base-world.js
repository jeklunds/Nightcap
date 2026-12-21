// GRUNDSPELET, fler frågor: geografi, historia, språk och ord.
// addTo: 'base' betyder att frågorna läggs in i grundspelet.
// c = kategori (geo, hist, sci, nat, food, film, music, sport, tech, lang, misc)
(window.QUIZ_PACKS = window.QUIZ_PACKS || []).push({
  addTo: 'base',
  questions: [
    // ---------- GEOGRAFI ----------
    { type: 'classic', c: 'geo', d: 1, q: ['Vilket är världens minsta land?', 'What is the smallest country in the world?'], a: ['Vatikanstaten', 'Vatican City'], w: ['Monaco', 'San Marino', 'Liechtenstein'] },
    { type: 'classic', c: 'geo', d: 1, q: ['Vilken flod rinner genom Paris?', 'Which river flows through Paris?'], a: 'Seine', w: ['Loire', 'Rhône', ['Rhen', 'Rhine']] },
    { type: 'classic', c: 'geo', d: 2, q: ['Vilket land har flest invånare i Afrika?', 'Which African country has the most people?'], a: 'Nigeria', w: [['Egypten', 'Egypt'], ['Etiopien', 'Ethiopia'], ['Sydafrika', 'South Africa']] },
    { type: 'classic', c: 'geo', d: 1, q: ['I vilket land ligger Machu Picchu?', 'Which country is Machu Picchu in?'], a: 'Peru', w: ['Bolivia', 'Chile', ['Mexiko', 'Mexico']] },
    { type: 'classic', c: 'geo', d: 1, q: ['Vilket hav ligger mellan Europa och Afrika?', 'Which sea lies between Europe and Africa?'], a: ['Medelhavet', 'The Mediterranean'], w: [['Röda havet', 'The Red Sea'], ['Svarta havet', 'The Black Sea'], ['Kaspiska havet', 'The Caspian Sea']] },
    { type: 'classic', c: 'geo', d: 1, q: ['Vilken är Sveriges största sjö?', 'What is Sweden\u2019s largest lake?'], a: ['Vänern', 'Vänern'], w: ['Vättern', ['Mälaren', 'Mälaren'], 'Storsjön'] },
    { type: 'classic', c: 'geo', d: 2, q: ['Vilken stad var Västtysklands huvudstad?', 'Which city was the capital of West Germany?'], a: 'Bonn', w: ['Frankfurt', ['München', 'Munich'], 'Hamburg'] },
    { type: 'classic', c: 'geo', d: 2, q: ['Vilken är Europas längsta flod?', 'What is the longest river in Europe?'], a: 'Volga', w: [['Donau', 'Danube'], ['Rhen', 'Rhine'], ['Dnepr', 'Dnieper']] },
    { type: 'classic', c: 'geo', d: 3, q: ['Vilket land har flest pyramider?', 'Which country has the most pyramids?'], a: ['Sudan', 'Sudan'], w: [['Egypten', 'Egypt'], ['Mexiko', 'Mexico'], 'Peru'], fun: ['Sudan har över 200 pyramider, fler än Egypten.', 'Sudan has over 200 pyramids, more than Egypt.'] },
    { type: 'classic', c: 'geo', d: 1, q: ['Hur många länder har Sverige landgräns mot?', 'How many countries does Sweden share a land border with?'], a: '2', w: ['1', '3', '4'] },
    { type: 'order', c: 'geo', d: 2, q: ['Ordna huvudstäderna från norr till söder', 'Order the capitals from north to south'], items: [{ x: 'Oslo' }, { x: 'Berlin' }, { x: ['Rom', 'Rome'] }, { x: ['Kairo', 'Cairo'] }] },
    { type: 'order', c: 'geo', d: 2, q: ['Ordna floderna, kortast först', 'Order the rivers, shortest first'], items: [{ x: ['Themsen', 'The Thames'], v: '346 km' }, { x: ['Rhen', 'The Rhine'], v: '1 230 km' }, { x: ['Donau', 'The Danube'], v: '2 850 km' }, { x: ['Nilen', 'The Nile'], v: '6 650 km' }] },
    { type: 'order', c: 'geo', d: 2, q: ['Ordna städerna efter invånare, minst först', 'Order the cities by population, smallest first'], items: [{ x: ['Göteborg', 'Gothenburg'], v: ['ca 0,6 miljoner', 'c. 0.6 million'] }, { x: 'Stockholm', v: ['ca 1 miljon', 'c. 1 million'] }, { x: 'Paris', v: ['ca 2,1 miljoner', 'c. 2.1 million'] }, { x: 'Tokyo', v: ['ca 14 miljoner', 'c. 14 million'] }] },
    { type: 'number', c: 'geo', d: 2, q: ['Hur många länder finns det i Afrika?', 'How many countries are there in Africa?'], a: 54, tol: 3, unit: ['länder', 'countries'] },
    { type: 'number', c: 'geo', d: 2, q: ['Hur många kommuner har Sverige?', 'How many municipalities does Sweden have?'], a: 290, tol: 15, unit: ['kommuner', 'municipalities'] },
    { type: 'number', c: 'geo', d: 1, q: ['Hur många delstater har USA?', 'How many states does the USA have?'], a: 50, tol: 0, unit: ['delstater', 'states'] },
    { type: 'number', c: 'geo', d: 2, q: ['Hur stor del av Sverige är täckt av skog?', 'How much of Sweden is covered by forest?'], a: 69, tol: 6, unit: '%' },

    // ---------- HISTORIA ----------
    { type: 'classic', c: 'hist', d: 2, q: ['Vilket år valdes Gustav Vasa till kung?', 'In which year was Gustav Vasa elected king?'], a: '1523', w: ['1397', '1611', '1658'] },
    { type: 'classic', c: 'hist', d: 1, q: ['Vilket år började andra världskriget?', 'In which year did World War II begin?'], a: '1939', w: ['1938', '1941', '1914'] },
    { type: 'classic', c: 'hist', d: 1, q: ['Vem var USA:s första president?', 'Who was the first president of the USA?'], a: 'George Washington', w: ['Abraham Lincoln', 'Thomas Jefferson', 'Benjamin Franklin'] },
    { type: 'classic', c: 'hist', d: 1, q: ['Vilken stad begravdes när Vesuvius fick utbrott år 79?', 'Which city was buried when Vesuvius erupted in AD 79?'], a: ['Pompeji', 'Pompeii'], w: [['Neapel', 'Naples'], ['Rom', 'Rome'], ['Aten', 'Athens']] },
    { type: 'classic', c: 'hist', d: 1, q: ['Vilket skepp sjönk på sin jungfrufärd i Stockholm 1628?', 'Which ship sank on its maiden voyage in Stockholm in 1628?'], a: 'Vasa', w: ['Kronan', 'Titanic', ['Svärdet', 'Svärdet']] },
    { type: 'classic', c: 'hist', d: 2, q: ['Vilket år mördades Olof Palme?', 'In which year was Olof Palme assassinated?'], a: '1986', w: ['1982', '1989', '1976'] },
    { type: 'classic', c: 'hist', d: 2, q: ['Vem var den första kvinnan i rymden?', 'Who was the first woman in space?'], a: ['Valentina Teresjkova', 'Valentina Tereshkova'], w: ['Sally Ride', 'Christina Koch', 'Mae Jemison'] },
    { type: 'classic', c: 'hist', d: 2, q: ['Vilket folk byggde Machu Picchu?', 'Which people built Machu Picchu?'], a: ['Inkafolket', 'The Inca'], w: [['Aztekerna', 'The Aztecs'], ['Mayafolket', 'The Maya'], ['Olmekerna', 'The Olmecs']] },
    { type: 'classic', c: 'hist', d: 1, q: ['Vilket land gav Frihetsgudinnan till USA?', 'Which country gave the Statue of Liberty to the USA?'], a: ['Frankrike', 'France'], w: [['Storbritannien', 'Britain'], ['Spanien', 'Spain'], ['Nederländerna', 'The Netherlands']] },
    { type: 'classic', c: 'hist', d: 2, q: ['Vid vilket slag förlorade Napoleon slutgiltigt?', 'At which battle was Napoleon finally defeated?'], a: 'Waterloo', w: ['Austerlitz', 'Leipzig', 'Trafalgar'] },
    { type: 'order', c: 'hist', d: 2, q: ['Ordna de svenska regenterna, tidigast först', 'Order the Swedish monarchs, earliest first'], items: [{ x: 'Gustav Vasa', v: '1523' }, { x: ['Drottning Kristina', 'Queen Christina'], v: '1632' }, { x: ['Karl XII', 'Charles XII'], v: '1697' }, { x: 'Carl XVI Gustaf', v: '1973' }] },
    { type: 'order', c: 'hist', d: 2, q: ['Ordna händelserna, äldst först', 'Order the events, oldest first'], items: [{ x: ['Julius Caesar mördas', 'Julius Caesar is assassinated'], v: ['44 f.Kr.', '44 BC'] }, { x: ['Vikingarna plundrar Lindisfarne', 'Vikings raid Lindisfarne'], v: '793' }, { x: ['Digerdöden når Sverige', 'The Black Death reaches Sweden'], v: '1350' }, { x: ['Luther spikar upp sina teser', 'Luther posts his theses'], v: '1517' }] },
    { type: 'order', c: 'hist', d: 2, q: ['Ordna händelserna, äldst först', 'Order the events, oldest first'], items: [{ x: ['Ryska revolutionen', 'The Russian Revolution'], v: '1917' }, { x: ['Andra världskriget tar slut', 'World War II ends'], v: '1945' }, { x: ['Berlinmuren byggs', 'The Berlin Wall is built'], v: '1961' }, { x: ['Sovjetunionen upplöses', 'The Soviet Union dissolves'], v: '1991' }] },
    { type: 'number', c: 'hist', d: 2, q: ['Vilket år gick Sverige med i EU?', 'In which year did Sweden join the EU?'], a: 1995, tol: 2, unit: '' },
    { type: 'number', c: 'hist', d: 3, q: ['Hur många år varade hundraårskriget?', 'How many years did the Hundred Years\u2019 War last?'], a: 116, tol: 15, unit: ['år', 'years'] },
    { type: 'number', c: 'hist', d: 2, q: ['Vilket år bytte Sverige till högertrafik?', 'In which year did Sweden switch to driving on the right?'], a: 1967, tol: 3, unit: '' },
    { type: 'number', c: 'hist', d: 2, q: ['Hur många fruar hade Henrik VIII?', 'How many wives did Henry VIII have?'], a: 6, tol: 0, unit: ['fruar', 'wives'] },

    // ---------- SPRÅK OCH ORD ----------
    { type: 'classic', c: 'lang', d: 1, q: ['Vad kallas ett ord som blir samma baklänges, som "kajak"?', 'What do you call a word that reads the same backwards, like "kayak"?'], a: ['Palindrom', 'Palindrome'], w: [['Anagram', 'Anagram'], ['Synonym', 'Synonym'], ['Homonym', 'Homonym']] },
    { type: 'classic', c: 'lang', d: 1, q: ['Hur många bokstäver har det svenska alfabetet?', 'How many letters are in the Swedish alphabet?'], a: '29', w: ['26', '28', '30'] },
    { type: 'classic', c: 'lang', d: 1, q: ['Vad betyder "carpe diem"?', 'What does "carpe diem" mean?'], a: ['Fånga dagen', 'Seize the day'], w: [['Gud är stor', 'God is great'], ['Jag kom, jag såg', 'I came, I saw'], ['Fisken är död', 'The fish is dead']] },
    { type: 'classic', c: 'lang', d: 1, q: ['Vilket språk talas i Brasilien?', 'Which language is spoken in Brazil?'], a: ['Portugisiska', 'Portuguese'], w: [['Spanska', 'Spanish'], ['Brasilianska', 'Brazilian'], ['Italienska', 'Italian']] },
    { type: 'classic', c: 'lang', d: 2, q: ['Vad kallas ett ord som betyder motsatsen till ett annat?', 'What is a word that means the opposite of another called?'], a: ['Antonym', 'Antonym'], w: [['Synonym', 'Synonym'], ['Akronym', 'Acronym'], ['Pseudonym', 'Pseudonym']] },
    { type: 'classic', c: 'lang', d: 2, q: ['Hur många officiella språk har Schweiz?', 'How many official languages does Switzerland have?'], a: '4', w: ['2', '3', '5'] },
    { type: 'classic', c: 'lang', d: 3, q: ['Vilket av dessa är INTE ett nationellt minoritetsspråk i Sverige?', 'Which of these is NOT a national minority language in Sweden?'], a: ['Norska', 'Norwegian'], w: [['Samiska', 'Sámi'], ['Meänkieli', 'Meänkieli'], ['Jiddisch', 'Yiddish']] },
    { type: 'classic', c: 'lang', d: 1, q: ['Vilket alfabet används för ryska?', 'Which alphabet is used for Russian?'], a: ['Det kyrilliska', 'Cyrillic'], w: [['Det grekiska', 'Greek'], ['Det latinska', 'Latin'], ['Det arabiska', 'Arabic']] },
    { type: 'classic', c: 'lang', d: 2, q: ['Vad kallas tecknet @ på svenska?', 'What do Swedes call the @ sign?'], a: ['Snabel-a', 'Snabel-a (elephant-trunk a)'], w: [['Kanelbulle-a', 'Cinnamon-bun a'], ['Apsvans', 'Monkey tail'], ['Bläckfisk-a', 'Octopus a']] },
    { type: 'order', c: 'lang', d: 2, q: ['Ordna språken, flest modersmålstalare först', 'Order the languages, most native speakers first'], items: [{ x: 'Mandarin' }, { x: ['Spanska', 'Spanish'] }, { x: ['Engelska', 'English'] }, { x: ['Svenska', 'Swedish'] }] },
    { type: 'order', c: 'lang', d: 3, q: ['Ordna efter antal bokstäver i alfabetet, minst först', 'Order by number of letters in the alphabet, fewest first'], items: [{ x: ['Hawaiiska', 'Hawaiian'], v: '13' }, { x: ['Engelska', 'English'], v: '26' }, { x: ['Svenska', 'Swedish'], v: '29' }, { x: ['Ryska', 'Russian'], v: '33' }] },
    { type: 'number', c: 'lang', d: 3, q: ['Ungefär hur många ord finns i Svenska Akademiens ordlista?', 'Roughly how many words are in the Swedish Academy\u2019s word list?'], a: 126000, tol: 25000, unit: ['ord', 'words'] },
    { type: 'number', c: 'lang', d: 3, q: ['Hur många språk är listade i Indiens konstitution?', 'How many languages are listed in India\u2019s constitution?'], a: 22, tol: 3, unit: ['språk', 'languages'] },
    { type: 'number', c: 'lang', d: 3, q: ['Hur många bokstäver har det koreanska alfabetet idag?', 'How many letters does the Korean alphabet have today?'], a: 24, tol: 3, unit: ['bokstäver', 'letters'] },
  ]
});
