// Alla texter i gränssnittet, på svenska och engelska.
// Innehållspaket har sina egna texter i packs/.
window.I18N = {
  sv: {
    tagline: 'Sällskapsspelet där alla har fel ibland',
    version: 'Version', updateAvail: 'Ny version finns', updateTap: 'Tryck för att uppdatera',
    evening: 'Kvällsomgång', eveningSub: '4 rundor, ca 40 minuter',
    quick: 'Snabbspel', quickSub: '1 blandad runda, ca 10 minuter',
    clash: 'Culture Clash', clashSub: 'Frågor om varandras hemländer, ca 25 minuter',
    clashRounds: ['Uppvärmning', 'Skärpt läge', 'Finalen'], clashRoundHelp: ['Lätta frågor, 1 poäng styck.', 'Lite klurigare frågor, 2 poäng styck.', 'De svåra frågorna, 3 poäng styck.'],
    clashHelp: 'Alla får frågor om de andra spelarnas hemländer, aldrig om sitt eget.',
    clashHint: 'Välj varje spelares hemland. Du får frågor om de andras länder, aldrig om ditt eget.',
    awardWhyCult: (n, c) => `Flest rätt om ${c} (${n})`,
    homeCult: 'Hemland', noCult: 'Hemland…', solo: 'solo', yourScore: 'Ditt resultat',
    soloHint: 'Spelar du ensam? Skriv bara ditt eget namn.',
    custom: 'Egna frågor', settings: 'Inställningar',
    who: 'Vilka spelar?', players: 'Spelare', teams: 'Två lag',
    addPlayer: 'Lägg till spelare', namePh: 'Namn', start: 'Kör igång!',
    needPlayers: 'Skriv minst ett namn.', back: 'Tillbaka',
    teamA: 'Lag Blixt', teamB: 'Lag Kaos',
    round: 'Runda', of: 'av', question: 'Fråga',
    points: 'poäng', point: 'poäng', pts: 'p', pt: 'p',
    passTo: 'Skicka telefonen till', passAbout: a => `Fråga om ${a} kultur`, ready: 'Visa frågan',
    yourTurn: 'Din tur!',
    types: { classic: 'Vanliga frågor', order: 'Ordna i rätt ordning', number: 'Gissa siffran', compare: 'Vem eller vad är störst?', mixed: 'Blandat kaos' },
    typeHelp: {
      classic: 'Välj rätt svar bland fyra alternativ.',
      order: 'Tryck på sakerna i rätt ordning. Allt måste stämma för poäng.',
      number: 'Säg ditt svar högt. Är du inom marginalen blir det poäng.',
      compare: 'Två alternativ, ett svar. Vilket är högst, äldst, störst eller längst?',
      mixed: 'Alla frågetyper huller om buller.'
    },
    letsGo: 'Kör!', next: 'Nästa', nextRound: 'Nästa runda', results: 'Resultat',
    sayAloud: 'Säg ditt svar högt!', reveal: 'Visa svaret',
    within: 'Rätt om du är inom', answerIs: 'Rätt svar',
    wasRight: 'Rätt!', wasWrong: 'Fel',
    judgeRight: 'Jag var inom!', judgeWrong: 'Nej, miss',
    tapOrder: 'Tryck i ordning', undo: 'Ångra', check: 'Kolla svaret',
    compareVs: 'eller', compareVals: 'Så här ligger det till',
    correct: 'Rätt!', wrong: 'Fel!', ptsTo: (n, w) => `+${n} poäng till ${w}`, noPts: w => `Inga poäng till ${w} den här gången`,
    menu: 'Meny', soundVib: 'Ljud och vibration', endGame: 'Avsluta spelet', close: 'Stäng', withPack: p => `Med paketet ${p}`,
    answering: (n, c) => c ? `${n} svarar, hemland ${c}` : `${n} svarar`, nextQ: 'Nästa fråga',
    standings: 'Ställning', afterRound: 'efter runda',
    leader: 'leder', tie: 'Det är dött lopp!',
    winner: 'Kvällens vinnare', playAgain: 'Spela igen', home: 'Till start',
    awards: 'Utmärkelser',
    place: n => `${n}:${n === 1 || n === 2 ? 'a' : 'e'} plats`,
    awardWhy: { classic: n => `Flest rätt på vanliga frågor (${n})`, order: n => `Flest rätt på ordna-frågor (${n})`, number: n => `Flest rätt på gissa siffran (${n})`, compare: n => `Flest rätt på störst-frågor (${n})`,
      streak: n => `Längsta svit i rad: ${n} rätt`, hard: n => `Flest rätt på svåra 3-poängsfrågor (${n})`, oops: n => `Flest fel svar, men glad i hågen (${n})` },
    quit: 'Avsluta spelet?', quitYes: 'Ja, avsluta', quitNo: 'Nej, spela vidare',
    lang: 'Språk', packs: 'Innehållspaket', qtypes: 'Frågetyper',
    needType: 'Minst en frågetyp måste vara på.', needPack: 'Minst ett paket måste vara på.',
    qcount: 'frågor', resetSeen: 'Glöm vilka frågor vi sett',
    seenReset: 'Klart! Alla frågor känns nya igen.',
    themeFrom: 'Utseende från paket',
    // Egna frågor
    customIntro: 'Skriv egna frågor. De sparas i den här webbläsaren och kommer med i spelet när paketet "Mina frågor" är på.',
    newQ: 'Ny fråga', type: 'Typ', difficulty: 'Svårighet (poäng)',
    qText: 'Frågan', qTextEn: 'Frågan på engelska (valfritt)',
    rightAns: 'Rätt svar', wrongAns: 'Fel svar', wrongN: 'Fel svar',
    itemsInOrder: 'Saker i rätt ordning (första först)', item: 'Sak', itemVal: 'Visa efteråt (t.ex. årtal)',
    number: 'Rätt siffra', tolerance: 'Marginal (±)', unit: 'Enhet (valfritt)',
    cmpRight: 'Rätt alternativ', cmpOther: 'Det andra alternativet', cmpRightVal: 'Värde för rätt (valfritt)', cmpOtherVal: 'Värde för det andra (valfritt)', funFact: 'Kul fakta efteråt (valfritt)',
    save: 'Spara frågan', saved: 'Sparad!', del: 'Ta bort', edit: 'Ändra', cancel: 'Avbryt',
    noCustom: 'Inga egna frågor än. Skriv den första!',
    exportBtn: 'Kopiera alla som text', importBtn: 'Klistra in frågor',
    importPh: 'Klistra in text du kopierat tidigare…', importDo: 'Lägg till',
    copied: 'Kopierat! Spara texten någonstans säkert.', imported: 'frågor tillagda.',
    badImport: 'Kunde inte läsa texten.', fillAll: 'Fyll i alla obligatoriska fält.',
    myPack: 'Mina frågor', myPackDesc: 'Frågor du skrivit själv.',
    vs: 'mot', mode: 'Läge', resume: 'Fortsätt spelet', exact: 'Bara exakt rätt svar ger poäng.', tooFew: 'Det finns för få frågor. Slå på ett paket eller lägg till fler egna frågor.', dupNames: 'Två spelare kan inte heta likadant.', stats: 'Topplista', statsEmpty: 'Här hamnar vinnarna. Spela en kväll så börjar listan.',
    statLine: (g, p, b) => `${g} ${g === 1 ? 'spel' : 'spel'}, ${p} % rätt, bästa svit ${b}`, wins: 'vinster', win1: 'vinst',
    recGame: 'Högsta poäng en kväll', recStreak: 'Längsta svit', recent: 'Senaste spelen',
    statsReset: 'Nollställ topplistan', statsResetQ: 'Nollställa topplistan?', statsResetYes: 'Ja, börja om',
    cats: { geo: 'Geografi', hist: 'Historia', sci: 'Vetenskap', nat: 'Natur och djur', food: 'Mat och dryck', film: 'Film och tv', music: 'Musik', sport: 'Sport', tech: 'Uppfinningar och teknik', lang: 'Språk och ord', misc: 'Allmänt' }, soundOn: 'Slå på ljud', soundOff: 'Stäng av ljud', sound: 'Ljudeffekter'
  },
  en: {
    tagline: 'The party game where everyone is wrong sometimes',
    version: 'Version', updateAvail: 'New version available', updateTap: 'Tap to update',
    evening: 'Game night', eveningSub: '4 rounds, about 40 minutes',
    quick: 'Quick game', quickSub: '1 mixed round, about 10 minutes',
    clash: 'Culture Clash', clashSub: 'Questions about each other\u2019s home countries, about 25 minutes',
    clashRounds: ['Warm-up', 'Getting serious', 'The finale'], clashRoundHelp: ['Easy questions, 1 point each.', 'Trickier questions, 2 points each.', 'The hard ones, 3 points each.'],
    clashHelp: 'Everyone gets questions about the other players\u2019 home countries, never their own.',
    clashHint: 'Pick each player\u2019s home country. You get questions about the others\u2019 countries, never your own.',
    awardWhyCult: (n, c) => `Most right about ${c} (${n})`,
    homeCult: 'Home country', noCult: 'Home country…', solo: 'solo', yourScore: 'Your score',
    soloHint: 'Playing on your own? Just enter your name.',
    custom: 'Your questions', settings: 'Settings',
    who: 'Who is playing?', players: 'Players', teams: 'Two teams',
    addPlayer: 'Add player', namePh: 'Name', start: 'Let\u2019s go!',
    needPlayers: 'Enter at least one name.', back: 'Back',
    teamA: 'Team Thunder', teamB: 'Team Chaos',
    round: 'Round', of: 'of', question: 'Question',
    points: 'points', point: 'point', pts: 'pts', pt: 'pt',
    passTo: 'Pass the phone to', passAbout: a => `Question about ${a} culture`, ready: 'Show the question',
    yourTurn: 'Your turn!',
    types: { classic: 'Classic questions', order: 'Put it in order', number: 'Guess the number', compare: 'Which is bigger?', mixed: 'Mixed mayhem' },
    typeHelp: {
      classic: 'Pick the right answer out of four.',
      order: 'Tap the things in the right order. Everything must be right to score.',
      number: 'Say your answer out loud. Within the margin means points.',
      compare: 'Two options, one answer. Which is taller, older, bigger or longer?',
      mixed: 'Every question type, all jumbled up.'
    },
    letsGo: 'Go!', next: 'Next', nextRound: 'Next round', results: 'Results',
    sayAloud: 'Say your answer out loud!', reveal: 'Reveal the answer',
    within: 'Correct if you are within', answerIs: 'Correct answer',
    wasRight: 'Right!', wasWrong: 'Wrong',
    judgeRight: 'I was within!', judgeWrong: 'Nope, missed',
    tapOrder: 'Tap in order', undo: 'Undo', check: 'Check answer',
    compareVs: 'or', compareVals: 'Here\u2019s how it stands',
    correct: 'Right!', wrong: 'Wrong!', ptsTo: (n, w) => `+${n} ${n === 1 ? 'point' : 'points'} to ${w}`, noPts: w => `No points for ${w} this time`,
    menu: 'Menu', soundVib: 'Sound and vibration', endGame: 'Quit the game', close: 'Close', withPack: p => `With the ${p} pack`,
    answering: (n, c) => c ? `${n} answers, home country ${c}` : `${n} answers`, nextQ: 'Next question',
    standings: 'Standings', afterRound: 'after round',
    leader: 'leads', tie: 'It\u2019s a dead heat!',
    winner: 'Tonight\u2019s winner', playAgain: 'Play again', home: 'Home',
    awards: 'Awards',
    place: n => `${n}${['st', 'nd', 'rd'][n - 1] || 'th'} place`,
    awardWhy: { classic: n => `Most right on regular questions (${n})`, order: n => `Most right on put-in-order (${n})`, number: n => `Most right on guess the number (${n})`, compare: n => `Most right on which-is-bigger (${n})`,
      streak: n => `Longest streak: ${n} right in a row`, hard: n => `Most right on hard 3-point questions (${n})`, oops: n => `Most wrong answers, still smiling (${n})` },
    quit: 'Quit the game?', quitYes: 'Yes, quit', quitNo: 'No, keep playing',
    lang: 'Language', packs: 'Question packs', qtypes: 'Question types',
    needType: 'At least one question type must be on.', needPack: 'At least one pack must be on.',
    qcount: 'questions', resetSeen: 'Forget which questions we have seen',
    seenReset: 'Done! Every question feels new again.',
    themeFrom: 'Look from pack',
    customIntro: 'Write your own questions. They are saved in this browser and join the game when the "Your questions" pack is on.',
    newQ: 'New question', type: 'Type', difficulty: 'Difficulty (points)',
    qText: 'Question (Swedish)', qTextEn: 'Question in English (optional)',
    rightAns: 'Right answer', wrongAns: 'Wrong answers', wrongN: 'Wrong answer',
    itemsInOrder: 'Things in the right order (first first)', item: 'Item', itemVal: 'Show afterwards (e.g. year)',
    number: 'Right number', tolerance: 'Margin (±)', unit: 'Unit (optional)',
    cmpRight: 'Correct option', cmpOther: 'The other option', cmpRightVal: 'Value of the correct one (optional)', cmpOtherVal: 'Value of the other one (optional)', funFact: 'Fun fact afterwards (optional)',
    save: 'Save question', saved: 'Saved!', del: 'Delete', edit: 'Edit', cancel: 'Cancel',
    noCustom: 'No questions of your own yet. Write the first one!',
    exportBtn: 'Copy all as text', importBtn: 'Paste questions',
    importPh: 'Paste text you copied earlier…', importDo: 'Add',
    copied: 'Copied! Keep the text somewhere safe.', imported: 'questions added.',
    badImport: 'Could not read that text.', fillAll: 'Fill in all required fields.',
    myPack: 'Your questions', myPackDesc: 'Questions you wrote yourself.',
    vs: 'vs', mode: 'Mode', resume: 'Continue the game', exact: 'Only the exact answer scores.', tooFew: 'There are too few questions. Turn on a pack or add more of your own.', dupNames: 'Two players can\u2019t have the same name.', stats: 'Leaderboard', statsEmpty: 'Winners end up here. Play a game night to start the list.',
    statLine: (g, p, b) => `${g} ${g === 1 ? 'game' : 'games'}, ${p}% right, best streak ${b}`, wins: 'wins', win1: 'win',
    recGame: 'Highest score in a night', recStreak: 'Longest streak', recent: 'Recent games',
    statsReset: 'Reset the leaderboard', statsResetQ: 'Reset the leaderboard?', statsResetYes: 'Yes, start over',
    cats: { geo: 'Geography', hist: 'History', sci: 'Science', nat: 'Nature and animals', food: 'Food and drink', film: 'Film and TV', music: 'Music', sport: 'Sport', tech: 'Inventions and tech', lang: 'Words and language', misc: 'General' }, soundOn: 'Turn sound on', soundOff: 'Turn sound off', sound: 'Sound effects'
  }
};

// Skämtsamma kommentarer vid fel svar
window.WRONG_LINES = {
  sv: [
    'Modigt. Fel, men modigt.', 'Det där svaret ska ramas in. På dass.', 'Nära! Typ som Stockholm är nära Sydney.',
    'Hjärnan tog visst en fika.', 'Jag säger inget. Men konfettin stannar i lådan.', 'Fel, men med stil.',
    'Det var ett svar. Tekniskt sett.', 'Någon har pluggat på fel bok.', 'Statistiskt sett var det där osannolikt dumt.',
    'Ditt självförtroende är en inspiration för oss alla.', 'Rätt svar i ett parallellt universum!',
    'Oj. Vi låtsas att det aldrig hände.', 'Hade det varit en gissning hade det varit en dålig gissning.',
    'Det svaret får eget kapitel i memoarerna.', 'Fel! Men fel är det nya rätt. Nej förresten.'
  ],
  en: [
    'Bold. Wrong, but bold.', 'Frame that answer. Hang it in the loo.', 'Close! Like Stockholm is close to Sydney.',
    'Your brain went on a coffee break.', 'I\u2019m saying nothing. But the confetti stays in the box.', 'Wrong, but with style.',
    'That was an answer. Technically.', 'Someone studied the wrong book.', 'Statistically, that was impressively wrong.',
    'Your confidence is an inspiration to us all.', 'Correct in a parallel universe!',
    'Oof. Let\u2019s pretend that never happened.', 'If that was a guess, it was a bad guess.',
    'That answer gets its own chapter in your memoirs.', 'Wrong! But wrong is the new right. Actually no.'
  ]
};

window.RIGHT_LINES = {
  sv: ['Geni!', 'Snyggt!', 'Vandrande uppslagsverk!', 'Vem har du ringt?', 'Pang på!', 'Hjärnan på högvarv!', 'Ren magi!', 'Bock i kanten!'],
  en: ['Genius!', 'Nailed it!', 'Walking encyclopedia!', 'Who did you phone?', 'Bang on!', 'Big brain energy!', 'Pure magic!', 'Gold star!']
};

// Titlar på resultatskärmen. Paket kan lägga till egna.
window.TITLES = {
  sv: {
    winner: ['Quizmonarken', 'Hjärnkontorets chef', 'Allvetaren', 'Den Ostoppbara'],
    last: ['Hedersklantskallen', 'Modigaste gissaren', 'Förvirringens mästare', 'Glad i alla fall'],
    middle: ['Stabil mellanmjölk', 'Det tysta hotet', 'Nästan-vinnaren', 'Gissningarnas gud'],
    order: 'Ordningsmonstret', number: 'Siffersvamlaren', compare: 'Måttstocken', classic: 'Frågesportsfanatikern',
    streak: 'Svitkungen', hard: 'Trepoängsjägaren', oops: 'Självförtroendets ambassadör'
  },
  en: {
    winner: ['Quiz Monarch', 'Head of the Brain Office', 'The Know-It-All', 'The Unstoppable'],
    last: ['Honorary Muddlehead', 'Bravest Guesser', 'Master of Confusion', 'Happy Anyway'],
    middle: ['Solidly Average', 'The Quiet Threat', 'Almost-Winner', 'God of Guesses'],
    order: 'The Order Monster', number: 'The Number Muddler', compare: 'The Tape Measure', classic: 'Quiz Fanatic',
    streak: 'Streak King', hard: 'Three-Point Hunter', oops: 'Ambassador of Confidence'
  }
};

// Titlar i Culture Clash (kulturspecifika "experttitlar" ligger i varje kulturpaket)
window.CLASH_TITLES = {
  sv: { winner: ['Världsmedborgaren', 'Passets mästare', 'Kulturambassadören', 'Globetrottern'], last: ['Turisten med guidebok', 'Förvirrad men glad', 'Kulturkrockens hjälte', 'Nästa gång lyckas vi'], middle: ['Nyfiken resenär', 'Vandrande atlas', 'Stabil gäst', 'Gränsöverskridaren'] },
  en: { winner: ['Citizen of the World', 'Master of the Passport', 'Cultural Ambassador', 'The Globetrotter'], last: ['Tourist With a Guidebook', 'Confused but Happy', 'Hero of the Culture Clash', 'Next Time, Surely'], middle: ['Curious Traveller', 'Walking Atlas', 'Steady Guest', 'Border Crosser'] }
};
