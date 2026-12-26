# Nightcap

Nightcap is a party quiz game for one shared phone. Two to six players, or two teams, pass the phone around and play rounds of four question types:

- **Classic questions**: pick the right answer out of four.
- **Put in order**: tap the items in the right order.
- **Guess the number**: say your answer out loud, then tap right or wrong.
- **Clues**: three clues, from hard to easy. Answer after the first for 3 points, or ask for one more and play for 2, then 1. You get one try.

Harder questions are worth more, 1 to 3 points (see Points below). The game keeps a leaderboard on the device, remembers which questions you have already seen, and works in Swedish and English.

## Game modes

- **Evening game**: 4 rounds of about 8 questions each, one question type per round. Takes about 40 minutes.
- **Quick game**: 1 mixed round. Takes about 10 minutes.
- **Culture Clash**: 3 mixed rounds where every question is about another player's home country, never your own. Each player (or team) picks a home country in the setup. Eleven countries are included: Australia, Finland, France, Germany, Israel, Italy, Japan, New Zealand, Sweden, the United Kingdom and the USA. The strip at the top always shows who is answering, and the board shows which country the question is about. Australia, Finland, Israel, Japan, New Zealand and Sweden have their own hand-painted plaque with a figure that reacts to the answer. The other countries use the slate board with their flag. The final screen hands out an expert award per culture.

Two settings in the Culture Clash setup change who gets which countries:

- **Block countries**: the line under each name. Your home country is always blocked, and you can block more. Questions about a blocked country skip that player, and the others still get them. The app remembers a saved player's blocks after a finished game.
- **Extra countries**: countries everybody gets questions about even though nobody has them as a home country.

If nothing is left for a player (everyone else's country is blocked and there are no extra countries), that player gets questions about all other countries, still without the blocked ones. The rule is `landsFor` in `engine.js`, and the setup screen uses the same function to say who gets what.

All modes also work solo: enter one name and the phone is never passed on.

Every player always gets equally many 1, 2 and 3 point questions and equally many of each question type. The engine deals in laps: one question to each player, all with the same difficulty and type. Unseen questions come first, then the ones seen longest ago.

Every round goes from easy to hard: the 1 point questions first, then 2, then 3, with clues last. A round with three laps or more has all three levels, and a round with two laps (four players or more) has two different ones. In Culture Clash the climb runs across the rounds instead: 1 point in the first, 2 in the second and 3 in the third. The game says what the questions are worth when a round starts and whenever the level changes, on the page before the question and never on the question itself. A solo player gets a short pause there. The engine stores the changes in `round.steps`, and the lines are `climb` in `i18n.js`.

Which categories come up is chosen in the setup. The base game and Culture Clash have their own lists: science and geography do not exist in Culture Clash, where everything is about life in a country.

**Catalogue** on the start page lists every question with its answer and fun fact, also from countries and packs that are turned off. Filter by country or pack, category, question type and points, or search the text.

The phone's back button (or the back gesture) goes one screen back at a time and closes the app only from the start page. In the middle of a game it asks first, and an unfinished game can always be picked up again.

## Running it

The game is plain HTML, CSS and JavaScript with no build step and no dependencies. To run it locally, serve the folder with any static web server, for example:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000 on your computer or on a phone on the same network.

## Hosting with GitHub Pages

1. Go to the repository's **Settings > Pages**.
2. Under **Build and deployment**, set **Source** to "Deploy from a branch".
3. Pick the branch `main` and the folder `/ (root)`, then press **Save**.
4. After a minute or so, the game is live at `https://jeklunds.github.io/Nightcap/`.

GitHub Pages on a free account needs the repository to be public. To use your own domain, enter it under **Custom domain** on the same page and point a CNAME record at `jeklunds.github.io`.

The repository includes an empty `.nojekyll` file so that GitHub Pages serves the files as they are.

## Project structure

| File | What it does |
| --- | --- |
| `index.html` | The page itself. Loads fonts, the content packs and the scripts. |
| `bibliotek.js` | The library: fetches question packs when needed and saves them on the phone. |
| `engine.js` | Game rules only: picking questions, scoring, rounds and awards. Has no screen code, so it can be reused later, for example for a multi-phone version. |
| `app.js` | All screens and interaction: menu, setup, game, results, leaderboard, settings and the custom question editor. |
| `stats.js` | Statistics only: leaderboard, duels, records, titles and name matching, worked out from the saved games. No screen code and no storage. |
| `katalog.js` | The question catalogue: builds the list, filters, counts and searches. No screen code. |
| `i18n.js` | Interface text in Swedish and English, plus the funny titles and wrong-answer lines. |
| `sfx.js` | Sound and vibration. Wood knocks, brass bells and a counter tick, made with Web Audio. There are no audio files. |
| `style.css` | The look, "Klubbrummet": dark walnut, brass with carved mahogany edges like the logo, and a slate board for the question. Rules in `docs/stilguide.md`. |
| `sw.js`, `version.js` | Offline support and updates. Bump the number in `version.js` for every release and run `node tools/register.js`. See below. |
| `packs/` | Question content. See below. |
| `tools/` | Tests, the pack register and the single-file build. Not part of the app. |
| `tools/skarmar/` | Browser tests, run with Playwright. `prov.js` plays the app like a person: whole games in every mode, the Back button, double taps, no network and a new release over a bad network. Run it before every release. `genomspelning.js` plays whole games with every number of players and every country, keeps its own score from the pack files and compares it with the screen; with `alla` it goes on until every question has come up. Run it after changes to the rules. `mat.js` puts every question on screen and measures that nothing scrolls, gets cut off or has a word split in two; `bilder.js` photographs every screen. Run both after changes to the look, and `mat.js` after adding questions. With `MOTOR=webkit` in front they run in Safari’s engine instead (`webkit.js` says what to install). Always do that with `MOTOR=webkit node tools/skarmar/prov.js . uppdatering` after changes to `sw.js`: some things that work there in Chrome fail in Safari, and then iPhones never get the new version. |
| `tools/medaljonger/` | Draws the brass medallions (`img/cat-*`, `typ-*`, `tit-*`). See `docs/bildstil.md`. |
| `tools/tecken/` | Draws the small things that move: stars, coins, the phone with the nightcap and the winner's tankard (`img/fx-*`). When and how they move is described in `docs/stilguide.md`. |
| `tools/krita/` | Draws the chalk symbol in the corner of each page: the pictures (`img/krita-*`) and `krita.js`, the strokes that the app uses to draw them in. |
| `tools/landstema/` | Drawing tools for the country plaques that frame the questions. The finished pictures are in `img/land/`. Read `docs/landsguide.md` before making a country. |
| `img/` | Logo, textures, medallions and country plaques (see `img/README.md`). A missing medallion is simply left out. |

## Offline and updates

The phone always runs one complete version of the app, never a mix of old and new files.

- The app starts straight from the copy on the phone and never waits for the network. At the same time `sw.js` asks the server whether there is a new version.
- `sw.js` holds a list of every app file and every question pack, each with a fingerprint. A new version downloads only the files that have changed and copies the rest from the old version. Every file is saved as soon as it arrives, so a download that is interrupted carries on where it stopped. A file with the wrong fingerprint is never saved, so an old file from the server cannot slip in right after a release.
- The start page shows how far the download has come, and says when it is waiting for a connection or when the phone is full. A full phone can still play with whatever it can download, and tries the update again the next time the app is opened. When everything is in place the start page reloads by itself. In the middle of a game nothing happens until you are back on the start page, where a row says that a new version is ready.
- After a change in `app.js`, `style.css` or any other app file: raise the number in `version.js`, then run `node tools/register.js`, which writes the number and the fingerprints into `sw.js`. If only questions have changed, leave the number alone but still run the tool.
- **If you forget the tool, no phone gets the update.** The fingerprints do not match, so every phone keeps the old version. The test on GitHub warns about it.

## Question packs

Each country and each category is its own JSON file, with one question per line:

- `packs/bas/*.json`: the base game, one file per category. They share the id `base` and merge into one pack.
- `packs/resa/*.json`: travel packs. `oceanic.json` covers New Zealand and Australia and has its own colours.
- `packs/land/*.json`: one file per country, used only in Culture Clash.
- `packs/register.js`: the generated list of all packs with name, question counts and a fingerprint per file. The app starts from this list alone and fetches the questions when they are needed.

Packs are saved on the phone in their own cache, which survives new versions of the app. When a file changes, only that file is fetched again. Under **Settings > Countries** you pick which countries are saved for offline play.

### Adding a country

1. Copy a file in `packs/land/` and name it after the country code, for example `fr.json`.
2. Change `id`, `culture`, `name`, `adj`, `desc`, `expert` (the award title), `tone` (the colour) and `flag` (SVG, 24 × 16). No code needs to change.
3. Optional: give the country its own plaque, with five pictures in `img/land/<code>/` and a `plak` line in the same file. See `docs/landsguide.md`. Without it the slate board is used.
4. Write the questions, each with a source in `src` (see below).
5. Run `node tools/register.js` and then the tests below.

### Adding or changing a question

A text is a plain string or a pair `["Svenska", "English"]`. Each question has a `type` (`classic`, `order`, `number` or `clues`), points `d`, a category `c`, a topic `tag` and a `fun` fact. Copy an existing line of the same type for the exact format.

- The English is British, with metric units and “double” quotation marks, and nothing in Swedish except titles and names. The content test stops the usual American spellings, Swedish number formats, stray Swedish words and single quotation marks.
- Every question has a source in `src`: one web address that backs up the answer, and preferably the fun fact too. The content test stops questions without one. Numbers that change every year (inhabitants, records, sales) need a wide enough margin, or a text that says which year it was.
- Categories in the base game: `geo`, `hist`, `sci`, `nat`, `body`, `food`, `art`, `film`, `music`, `sport`, `tech`, `lang`, `faith` and `misc`. Use `misc` only when nothing else fits.
- Categories in a country: `food`, `hist`, `lang`, `sport`, `trad`, `people`, `life` and `faith`.
- A `clues` question has `clues`, three pairs of texts from hard to easy, plus `a` and three wrong answers `w`. `d` is always 3. The first clue should be possible to reason from, and the last should give it away to most people.
- The id of a question is worked out from its text and answers. If you correct a question, put its old id in `was: ["pack:type:hash"]`. It then still counts as seen, and reports on the old version show as fixed.
- The engine never puts two questions with the same tag in one round and allows at most two per game. It also prefers a topic that has not come up earlier in the same game. The rules are soft: if the pool runs out, they give way. Reuse an existing tag when a question is about the same thing. A question can have several tags in a list.
- **A question must not give away the answer to another one.** If its text, answers or fun fact do, give the two a shared tag. They then never end up in the same round. The content test finds most of these pairs.
- **No copy-paste questions between countries.** "What is the highest mountain in X?" may exist once in total, not once per country. The content test stops questions that are phrased alike, the same question in other words, and two timelines that share two or more things. Pairs that are fine anyway go in `tools/godkanda-par.txt` with a reason.

### Points

Points follow how hard the question is, but also how likely a pure guess is to be right. No question gives top points for a coin toss.

| Type | Points |
| --- | --- |
| Clues | 3 after the first clue, 2 after the second, 1 after the third. |
| Put in order | Two things give 1, three give at most 2, four give 2 or 3. |
| Guess the number | At most 1 if 40 % or more of the reasonable guesses are accepted, at most 2 from 20 %, otherwise up to 3. |
| Classic questions | 1 to 3 by difficulty. |

The limits are in `maxPts` in `engine.js`. The goal for the base game and the travel packs is about 35/40/25 per cent of 1, 2 and 3 points, not counting clues. In Culture Clash each player gets the same number of 1, 2 and 3 point questions, so a country should have equally many of each, at least 30.

### Tests

```sh
node tools/register.js        # update the register after any change in packs/
node tools/test-innehall.js   # content: duplicates, fun facts, points, mix, similar questions, give-aways
node tools/test-rattvisa.js   # fairness: points and types per player, unseen first, small pools
node tools/test-taggar.js     # topic tags: how often a topic comes back
node tools/test-statistik.js  # statistics
node tools/test-katalog.js    # the catalogue: every question is there, filters and search
```

`node tools/test-innehall.js jp` shows everything about one pack, warnings included. GitHub runs all of them on every pull request.

### Reporting a question

After each answer there is a "report this question" link. Reports are saved on the phone and can be copied as text under **Settings > Reported questions**. A reported question does not come up again on that phone.

Players can also write their own questions in the app. Those are saved in the browser and can be copied out as text for backup.

## Saved data

Everything is stored in the browser's `localStorage` under keys starting with `qor.`: settings, the last player setup, your own questions, seen questions, a game in progress, reported questions (`qor.reports`), saved players (`qor.players`) and finished games (`qor.history`). Nothing is sent to a server.

## Statistics

Everything on the statistics page is worked out from `qor.history`, one entry per finished game. The format is described at the top of `stats.js`. Games saved before version 18 lack categories but count everywhere else.

- The leaderboard ranks by share of games won, then by points per question. Totals never affect the ranking, so a new player can catch up. You are ranked after three nights played.
- "Played together" counts only games where everyone picked took part, and compares only them.
- Duels count only games where both players took part.
- Solo games count towards right answers, streaks and categories, never as wins, nights or score records.
- Teams have their own list.

Run `node tools/test-statistik.js` to check the rules.

## Single file and app stores

`python3 tools/build-single.py` builds `dist/nightcap-offline.html`, one file with everything baked in, handy for a preview. The app has no build step and loads nothing from other sites, so the same folder can later be wrapped as a store app, for example with Capacitor or as a Trusted Web Activity on Android. The packs then come along in the app and work without a connection from the start.
