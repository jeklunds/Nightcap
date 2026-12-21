// GRUNDSPELET, ännu fler frågor. Extra fokus på de kategorier som hade minst: språk, musik, teknik, historia, film.
(window.QUIZ_PACKS = window.QUIZ_PACKS || []).push({
  addTo: 'base',
  questions: [
    // ---------- SPRÅK ----------
    { type: 'classic', c: 'lang', d: 2, q: ['Vilket språk har flest personer som modersmål?', 'Which language has the most native speakers?'], a: ['Mandarin (kinesiska)', 'Mandarin Chinese'], w: [['Engelska', 'English'], ['Spanska', 'Spanish'], 'Hindi'] },
    { type: 'classic', c: 'lang', d: 2, q: ['Vilket språk talas i Katalonien vid sidan av spanska?', 'Which language is spoken in Catalonia alongside Spanish?'], a: ['Katalanska', 'Catalan'], w: [['Baskiska', 'Basque'], ['Galiciska', 'Galician'], ['Portugisiska', 'Portuguese']] },
    { type: 'classic', c: 'lang', d: 1, q: ['Vad betyder "bon appétit"?', 'What does "bon appétit" mean?'], a: ['Smaklig måltid', 'Enjoy your meal'], w: [['Tack för maten', 'Thanks for the meal'], ['God natt', 'Good night'], ['Skål', 'Cheers']] },
    { type: 'classic', c: 'lang', d: 1, q: ['Vad heter "tack" på italienska?', 'What is "thank you" in Italian?'], a: 'Grazie', w: ['Gracias', 'Merci', 'Obrigado'] },
    { type: 'classic', c: 'lang', d: 1, q: ['Från vilket språk kommer ordet "sayonara"?', 'Which language does the word "sayonara" come from?'], a: ['Japanska', 'Japanese'], w: [['Koreanska', 'Korean'], ['Kinesiska', 'Chinese'], ['Thailändska', 'Thai']] },
    { type: 'classic', c: 'lang', d: 2, q: ['Vad kallas ord som härmar ljud, som "plask" och "kuckeliku"?', 'What are words that imitate sounds, like "splash" and "buzz", called?'], a: ['Onomatopoetika', 'Onomatopoeia'], w: [['Palindromer', 'Palindromes'], ['Akronymer', 'Acronyms'], ['Eufemismer', 'Euphemisms']] },
    { type: 'classic', c: 'lang', d: 2, q: ['Vilket av dessa språk skrivs från höger till vänster?', 'Which of these languages is written right to left?'], a: ['Arabiska', 'Arabic'], w: [['Grekiska', 'Greek'], 'Hindi', ['Thailändska', 'Thai']] },
    { type: 'classic', c: 'lang', d: 2, q: ['Vilket språk talas av flest människor totalt, när man räknar in andraspråk?', 'Which language has the most speakers in total, counting second-language speakers?'], a: ['Engelska', 'English'], w: [['Mandarin', 'Mandarin'], ['Spanska', 'Spanish'], 'Hindi'] },
    { type: 'order', c: 'lang', d: 3, q: ['Ordna språken efter antal modersmålstalare, flest först', 'Order the languages by native speakers, most first'], items: [{ x: 'Mandarin', v: ['ca 940 miljoner', 'c. 940 million'] }, { x: ['Spanska', 'Spanish'], v: ['ca 485 miljoner', 'c. 485 million'] }, { x: ['Engelska', 'English'], v: ['ca 380 miljoner', 'c. 380 million'] }, { x: 'Hindi', v: ['ca 345 miljoner', 'c. 345 million'] }] },
    { type: 'number', c: 'lang', d: 2, q: ['Hur många språk talas det ungefär i världen?', 'Roughly how many languages are spoken in the world?'], a: 7100, tol: 800, unit: ['språk', 'languages'] },
    { type: 'number', c: 'lang', d: 2, q: ['Hur många bokstäver har det grekiska alfabetet?', 'How many letters does the Greek alphabet have?'], a: 24, tol: 1, unit: ['bokstäver', 'letters'] },

    // ---------- MUSIK ----------
    { type: 'classic', c: 'music', d: 2, q: ['Vem vann Eurovision för Sverige 2012 med "Euphoria"?', 'Who won Eurovision for Sweden in 2012 with "Euphoria"?'], a: 'Loreen', w: ['Zara Larsson', 'Robyn', 'Mans Zelmerlöw'] },
    { type: 'classic', c: 'music', d: 3, q: ['Vem komponerade symfonin "Eroica"?', 'Who composed the "Eroica" symphony?'], a: ['Beethoven', 'Beethoven'], w: ['Mozart', 'Bach', 'Haydn'] },
    { type: 'classic', c: 'music', d: 2, q: ['Vad heter Taylor Swifts turné som blev den mest inkomstbringande någonsin?', 'What is Taylor Swift\u2019s tour called that became the highest-grossing ever?'], a: 'The Eras Tour', w: ['Reputation Stadium Tour', 'Lover Fest', '1989 World Tour'] },
    { type: 'classic', c: 'music', d: 2, q: ['Vilket svenskt band gjorde "The Sign"?', 'Which Swedish group made "The Sign"?'], a: 'Ace of Base', w: ['Roxette', 'Europe', 'The Cardigans'] },
    { type: 'classic', c: 'music', d: 2, q: ['Vem låg bakom "Wake Me Up" från 2013?', 'Who was behind "Wake Me Up" from 2013?'], a: 'Avicii', w: ['Alesso', 'Swedish House Mafia', 'Zara Larsson'] },
    { type: 'classic', c: 'music', d: 2, q: ['Vilken musikstil föddes i Bronx i New York på 1970-talet?', 'Which music style was born in the Bronx, New York, in the 1970s?'], a: ['Hiphop', 'Hip hop'], w: ['Disco', 'Punk', 'Techno'] },
    { type: 'classic', c: 'music', d: 1, q: ['Vem sjöng "Rolling in the Deep"?', 'Who sang "Rolling in the Deep"?'], a: 'Adele', w: ['Amy Winehouse', 'Lady Gaga', 'Rihanna'] },
    { type: 'order', c: 'music', d: 2, q: ['Ordna låtarna efter utgivningsår, äldst först', 'Order the songs by release year, oldest first'], items: [{ x: 'Imagine', v: '1971' }, { x: 'Thriller', v: '1982' }, { x: 'Smells Like Teen Spirit', v: '1991' }, { x: 'Rolling in the Deep', v: '2010' }] },
    { type: 'order', c: 'music', d: 3, q: ['Ordna albumen efter utgivningsår, äldst först', 'Order the albums by release year, oldest first'], items: [{ x: 'Abbey Road', v: '1969' }, { x: 'The Dark Side of the Moon', v: '1973' }, { x: 'Rumours', v: '1977' }, { x: 'Nevermind', v: '1991' }] },
    { type: 'number', c: 'music', d: 3, q: ['Hur lång är Beethovens nionde symfoni ungefär?', 'Roughly how long is Beethoven\u2019s Ninth Symphony?'], a: 70, tol: 10, unit: ['minuter', 'minutes'] },

    // ---------- TEKNIK ----------
    { type: 'classic', c: 'tech', d: 3, q: ['Vad står "Wi-Fi" för?', 'What does "Wi-Fi" stand for?'], a: ['Ingenting, det är bara ett varumärke', 'Nothing, it\u2019s just a brand name'], w: ['Wireless Fidelity', 'Wide Frequency', 'Wireless Fiber'] },
    { type: 'classic', c: 'tech', d: 2, q: ['Vilken teknik har fått sitt namn efter en dansk vikingakung?', 'Which technology is named after a Danish Viking king?'], a: 'Bluetooth', w: ['Wi-Fi', 'NFC', 'Zigbee'] },
    { type: 'classic', c: 'tech', d: 1, q: ['Vilket företag äger operativsystemet Android?', 'Which company owns the Android operating system?'], a: 'Google', w: ['Samsung', 'Apple', 'Microsoft'] },
    { type: 'classic', c: 'tech', d: 1, q: ['Vad kallas det när man luras att lämna ut lösenord via falska mejl?', 'What is it called when you are tricked into giving away passwords through fake emails?'], a: ['Nätfiske (phishing)', 'Phishing'], w: [['Spamning', 'Spamming'], ['Brandvägg', 'Firewall'], ['Kryptering', 'Encryption']] },
    { type: 'classic', c: 'tech', d: 1, q: ['Vad heter Apples röstassistent?', 'What is Apple\u2019s voice assistant called?'], a: 'Siri', w: ['Alexa', 'Cortana', 'Bixby'] },
    { type: 'classic', c: 'tech', d: 1, q: ['Vem skapade spelet Minecraft?', 'Who created the game Minecraft?'], a: ['Markus "Notch" Persson', 'Markus "Notch" Persson'], w: ['Daniel Ek', 'Linus Torvalds', 'Peter Molyneux'] },
    { type: 'classic', c: 'tech', d: 1, q: ['Hur många bitar är en byte?', 'How many bits are in a byte?'], a: '8', w: ['4', '10', '16'] },
    { type: 'order', c: 'tech', d: 2, q: ['Ordna tjänsterna efter lansering, äldst först', 'Order the services by launch, oldest first'], items: [{ x: 'Facebook', v: '2004' }, { x: 'Twitter', v: '2006' }, { x: 'Spotify', v: '2008' }, { x: 'Instagram', v: '2010' }] },
    { type: 'order', c: 'tech', d: 1, q: ['Ordna lagringsenheterna, minst först', 'Order the storage units, smallest first'], items: [{ x: 'Kilobyte' }, { x: 'Megabyte' }, { x: 'Gigabyte' }, { x: 'Terabyte' }] },
    { type: 'number', c: 'tech', d: 2, q: ['Vilket år lanserades den första iPhonen?', 'In which year was the first iPhone launched?'], a: 2007, tol: 1, unit: '' },
    { type: 'number', c: 'tech', d: 2, q: ['Vilket år lanserades YouTube?', 'In which year was YouTube launched?'], a: 2005, tol: 1, unit: '' },
    { type: 'number', c: 'tech', d: 2, q: ['Vilket år släpptes ChatGPT?', 'In which year was ChatGPT released?'], a: 2022, tol: 0, unit: '' },

    // ---------- HISTORIA ----------
    { type: 'classic', c: 'hist', d: 2, q: ['Vilken svensk kung stupade i slaget vid Lützen 1632?', 'Which Swedish king fell at the Battle of Lützen in 1632?'], a: 'Gustav II Adolf', w: ['Karl XII', 'Gustav Vasa', 'Karl X Gustav'] },
    { type: 'classic', c: 'hist', d: 1, q: ['Vilken egyptisk drottning är känd för sin relation med Julius Caesar och Marcus Antonius?', 'Which Egyptian queen is known for her relationships with Julius Caesar and Mark Antony?'], a: 'Kleopatra', w: ['Nefertiti', 'Hatshepsut', 'Isis'] },
    { type: 'classic', c: 'hist', d: 1, q: ['Vem blev Sveriges första kvinnliga statsminister?', 'Who became Sweden\u2019s first female prime minister?'], a: 'Magdalena Andersson', w: ['Mona Sahlin', 'Anna Lindh', 'Maud Olofsson'] },
    { type: 'classic', c: 'hist', d: 2, q: ['Vilket år gick Sverige med i EU?', 'In which year did Sweden join the EU?'], a: '1995', w: ['1986', '1991', '2000'] },
    { type: 'classic', c: 'hist', d: 2, q: ['Vem upptäckte penicillinet?', 'Who discovered penicillin?'], a: 'Alexander Fleming', w: ['Louis Pasteur', 'Marie Curie', 'Robert Koch'] },
    { type: 'classic', c: 'hist', d: 2, q: ['Vilken svensk drottning abdikerade 1654 och flyttade till Rom?', 'Which Swedish queen abdicated in 1654 and moved to Rome?'], a: 'Kristina', w: ['Ulrika Eleonora', 'Margareta', 'Lovisa Ulrika'] },
    { type: 'order', c: 'hist', d: 2, q: ['Ordna händelserna, äldst först', 'Order the events, oldest first'], items: [{ x: ['Pyramiden i Giza byggs', 'The Great Pyramid of Giza is built'], v: ['ca 2500 f.Kr.', 'c. 2500 BC'] }, { x: ['De första olympiska spelen i Grekland', 'The first Olympic Games in Greece'], v: ['776 f.Kr.', '776 BC'] }, { x: ['Västroms fall', 'Fall of the Western Roman Empire'], v: '476' }, { x: ['Columbus når Amerika', 'Columbus reaches the Americas'], v: '1492' }] },
    { type: 'order', c: 'hist', d: 1, q: ['Ordna händelserna, äldst först', 'Order the events, oldest first'], items: [{ x: ['Franska revolutionen börjar', 'The French Revolution begins'], v: '1789' }, { x: ['Första världskriget börjar', 'World War I begins'], v: '1914' }, { x: ['Människan landar på månen', 'Humans land on the Moon'], v: '1969' }, { x: ['Berlinmuren faller', 'The Berlin Wall falls'], v: '1989' }] },
    { type: 'number', c: 'hist', d: 1, q: ['Vilket år föll Berlinmuren?', 'In which year did the Berlin Wall fall?'], a: 1989, tol: 0, unit: '' },
    { type: 'number', c: 'hist', d: 1, q: ['Vilket år började första världskriget?', 'In which year did World War I begin?'], a: 1914, tol: 0, unit: '' },
    { type: 'number', c: 'hist', d: 3, q: ['Hur många år varade hundraårskriget mellan England och Frankrike?', 'How many years did the Hundred Years\u2019 War between England and France last?'], a: 116, tol: 5, unit: ['år', 'years'] },

    // ---------- FILM ----------
    { type: 'classic', c: 'film', d: 2, q: ['Vem regisserade Titanic (1997)?', 'Who directed Titanic (1997)?'], a: 'James Cameron', w: ['Steven Spielberg', 'Ridley Scott', 'Christopher Nolan'] },
    { type: 'classic', c: 'film', d: 3, q: ['Vilken fantasyfilm vann 11 Oscars år 2004, lika många som Titanic och Ben-Hur?', 'Which fantasy film won 11 Oscars in 2004, as many as Titanic and Ben-Hur?'], a: ['Sagan om konungens återkomst', 'The Lord of the Rings: The Return of the King'], w: [['Harry Potter och De Vises Sten', 'Harry Potter and the Philosopher\u2019s Stone'], ['Narnia', 'The Chronicles of Narnia'], ['Hobbit', 'The Hobbit']] },
    { type: 'classic', c: 'film', d: 1, q: ['Vad heter trollkarlsskolan i Harry Potter?', 'What is the wizarding school in Harry Potter called?'], a: 'Hogwarts', w: ['Beauxbatons', 'Durmstrang', 'Ilvermorny'] },
    { type: 'classic', c: 'film', d: 1, q: ['Vilken Pixar-film handlar om en clownfisk som letar efter sin son?', 'Which Pixar film is about a clownfish looking for his son?'], a: ['Hitta Nemo', 'Finding Nemo'], w: [['Monsters, Inc.', 'Monsters, Inc.'], ['Cars', 'Cars'], ['Ratatouille', 'Ratatouille']] },
    { type: 'classic', c: 'film', d: 2, q: ['Vilken regissör står bakom Pulp Fiction?', 'Which director made Pulp Fiction?'], a: 'Quentin Tarantino', w: ['Martin Scorsese', 'David Fincher', 'Wes Anderson'] },
    { type: 'classic', c: 'film', d: 1, q: ['Vad heter Shreks fru?', 'What is Shrek\u2019s wife called?'], a: 'Fiona', w: ['Elsa', 'Belle', 'Jasmine'] },
    { type: 'classic', c: 'film', d: 1, q: ['Vem spelade Jack i Titanic?', 'Who played Jack in Titanic?'], a: 'Leonardo DiCaprio', w: ['Brad Pitt', 'Matt Damon', 'Johnny Depp'] },
    { type: 'order', c: 'film', d: 2, q: ['Ordna filmerna efter premiär, äldst först', 'Order the films by release, oldest first'], items: [{ x: 'Star Wars', v: '1977' }, { x: 'Jurassic Park', v: '1993' }, { x: 'Titanic', v: '1997' }, { x: 'Avatar', v: '2009' }] },
    { type: 'number', c: 'film', d: 1, q: ['Hur många Harry Potter-filmer finns det?', 'How many Harry Potter films are there?'], a: 8, tol: 0, unit: ['filmer', 'films'] },
    { type: 'number', c: 'film', d: 3, q: ['Hur många Oscars vann Titanic?', 'How many Oscars did Titanic win?'], a: 11, tol: 1, unit: 'Oscars' },

    // ---------- MAT OCH DRYCK ----------
    { type: 'classic', c: 'food', d: 1, q: ['Vilket land kommer sushi från?', 'Which country does sushi come from?'], a: ['Japan', 'Japan'], w: [['Kina', 'China'], ['Korea', 'Korea'], ['Thailand', 'Thailand']] },
    { type: 'classic', c: 'food', d: 1, q: ['Vilken ost används i en klassisk grekisk sallad?', 'Which cheese is used in a classic Greek salad?'], a: ['Fetaost', 'Feta'], w: ['Mozzarella', 'Parmesan', 'Brie'] },
    { type: 'classic', c: 'food', d: 1, q: ['Vad är huvudingrediensen i hummus?', 'What is the main ingredient in hummus?'], a: ['Kikärtor', 'Chickpeas'], w: [['Linser', 'Lentils'], ['Sojabönor', 'Soybeans'], ['Vita bönor', 'White beans']] },
    { type: 'classic', c: 'food', d: 2, q: ['Vad mäter Scoville-skalan?', 'What does the Scoville scale measure?'], a: ['Hur stark chili är', 'How hot chili is'], w: [['Sötma i frukt', 'Sweetness of fruit'], ['Alkoholhalt', 'Alcohol content'], ['Salthalt', 'Saltiness']] },
    { type: 'classic', c: 'food', d: 2, q: ['Vilket land odlar mest kaffe?', 'Which country grows the most coffee?'], a: ['Brasilien', 'Brazil'], w: ['Colombia', 'Vietnam', ['Etiopien', 'Ethiopia']] },
    { type: 'classic', c: 'food', d: 1, q: ['Vad är tofu gjort av?', 'What is tofu made from?'], a: ['Sojabönor', 'Soybeans'], w: [['Ris', 'Rice'], ['Kikärtor', 'Chickpeas'], ['Mandel', 'Almonds']] },
    { type: 'classic', c: 'food', d: 2, q: ['Vilken dryck görs på agave?', 'Which drink is made from agave?'], a: 'Tequila', w: ['Rom', 'Vodka', 'Whisky'] },
    { type: 'order', c: 'food', d: 2, q: ['Ordna efter hur starka de är, svagast först', 'Order by heat, mildest first'], items: [{ x: 'Paprika', v: '0 SHU' }, { x: ['Jalapeño', 'Jalapeño'], v: ['ca 5 000 SHU', 'c. 5,000 SHU'] }, { x: 'Cayenne', v: ['ca 40 000 SHU', 'c. 40,000 SHU'] }, { x: 'Habanero', v: ['ca 200 000 SHU', 'c. 200,000 SHU'] }] },

    // ---------- SPORT ----------
    { type: 'classic', c: 'sport', d: 1, q: ['Vilket land vann fotbolls-VM 2022?', 'Which country won the 2022 football World Cup?'], a: ['Argentina', 'Argentina'], w: [['Frankrike', 'France'], ['Brasilien', 'Brazil'], ['Kroatien', 'Croatia']] },
    { type: 'classic', c: 'sport', d: 2, q: ['Vilken svensk tennisspelare vann elva Grand Slam-titlar på 1970- och 80-talen?', 'Which Swedish tennis player won eleven Grand Slam titles in the 1970s and 80s?'], a: 'Björn Borg', w: ['Stefan Edberg', 'Mats Wilander', 'Thomas Enqvist'] },
    { type: 'classic', c: 'sport', d: 2, q: ['Vem har vunnit flest OS-guld genom tiderna?', 'Who has won the most Olympic gold medals of all time?'], a: 'Michael Phelps', w: ['Usain Bolt', 'Carl Lewis', 'Mark Spitz'] },
    { type: 'classic', c: 'sport', d: 1, q: ['Hur långt är ett maratonlopp?', 'How long is a marathon?'], a: '42,195 km', w: ['40 km', '45 km', '50 km'] },
    { type: 'classic', c: 'sport', d: 1, q: ['Hur många Grand Slam-turneringar spelas det i tennis varje år?', 'How many Grand Slam tournaments are played in tennis each year?'], a: '4', w: ['3', '5', '6'] },
    { type: 'order', c: 'sport', d: 2, q: ['Ordna sporterna efter antal spelare per lag på plan, flest först', 'Order the sports by players per team on court, most first'], items: [{ x: ['Fotboll', 'Football'], v: '11' }, { x: ['Handboll', 'Handball'], v: '7' }, { x: ['Volleyboll', 'Volleyball'], v: '6' }, { x: ['Basket', 'Basketball'], v: '5' }] },
    { type: 'number', c: 'sport', d: 3, q: ['Vilket år hölls sommar-OS i Stockholm?', 'In which year did Stockholm host the Summer Olympics?'], a: 1912, tol: 0, unit: '' },
    { type: 'number', c: 'sport', d: 2, q: ['Hur snabbt är världsrekordet på 100 meter för män?', 'What is the men\u2019s 100 metres world record time?'], a: 9.58, tol: 0.3, unit: ['sekunder', 'seconds'] },

    // ---------- ÖVRIGT, GEOGRAFI, NATUR, VETENSKAP ----------
    { type: 'classic', c: 'misc', d: 1, q: ['Hur många dagar har ett skottår?', 'How many days does a leap year have?'], a: '366', w: ['365', '364', '367'] },
    { type: 'classic', c: 'nat', d: 1, q: ['Vilket är det snabbaste landdjuret?', 'What is the fastest land animal?'], a: ['Geparden', 'The cheetah'], w: [['Lejonet', 'The lion'], ['Antilopen', 'The antelope'], ['Hästen', 'The horse']] },
    { type: 'classic', c: 'nat', d: 2, q: ['Hur många hjärtan har en bläckfisk?', 'How many hearts does an octopus have?'], a: '3', w: ['1', '2', '4'] },
    { type: 'classic', c: 'nat', d: 1, q: ['Vilket är världens största däggdjur?', 'What is the world\u2019s largest mammal?'], a: ['Blåvalen', 'The blue whale'], w: [['Elefanten', 'The elephant'], ['Kaskeloten', 'The sperm whale'], ['Noshörningen', 'The rhinoceros']] },
    { type: 'classic', c: 'sci', d: 1, q: ['Vad heter vår galax?', 'What is our galaxy called?'], a: ['Vintergatan', 'The Milky Way'], w: ['Andromeda', ['Karlavagnen', 'The Big Dipper'], ['Orion', 'Orion']] },
  ]
});
