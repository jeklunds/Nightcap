# Nightcap

Nightcap is a party quiz game for one shared phone. Two to six players, or two teams, pass the phone around and play rounds of four question types:

- **Classic questions**: pick the right answer out of four.
- **Put in order**: tap the items in the right order.
- **Guess the number**: say your answer out loud, then tap right or wrong.
- **Which is bigger?**: two options, tap the right one (tallest, oldest, longest and so on).

Harder questions are worth 1 to 3 points. The game keeps a leaderboard on the device, remembers which questions you have already seen, and works in Swedish and English.

## Game modes

- **Evening game**: 4 rounds of about 8 questions each, one question type per round. Takes about 40 minutes.
- **Quick game**: 1 mixed round. Takes about 10 minutes.
- **Culture Clash**: 3 mixed rounds where every question is about another player's home country, never your own. Each player (or team) picks a home country in the setup. Swedish, Australian, Finnish, Israeli, German, American and Italian questions are included. Each question takes on the colours of its culture's flag, and the final screen hands out an expert award per culture.

All modes also work solo: enter one name and the phone is never passed on.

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
| `engine.js` | Game rules only: picking questions, scoring, rounds and awards. Has no screen code, so it can be reused later, for example for a multi-phone version. |
| `app.js` | All screens and interaction: menu, setup, game, results, leaderboard, settings and the custom question editor. |
| `stats.js` | Statistics only: leaderboard, duels, records, titles and name matching, worked out from the saved games. No screen code and no storage. |
| `i18n.js` | Interface text in Swedish and English, plus the funny titles and wrong-answer lines. |
| `sfx.js` | Sound and vibration. Wood knocks, brass bells and a counter tick, made with Web Audio. There are no audio files. |
| `style.css` | The look, "Klubbrummet": dark walnut, brass with carved mahogany edges like the logo, and a slate board for the question. Rules in `docs/stilguide.md`. |
| `packs/` | Question content. See below. |
| `img/` | Optional images (see `img/README.md`): home mark, winner picture, per-country icons. The app looks complete without them. |

## Adding questions

Questions live in `packs/*.js`. Each file adds a pack to `window.QUIZ_PACKS`. A text can be a plain string or a pair `["Svenska", "English"]`.

- `base.js`, `base-world.js`, `base-science.js` and `base-culture.js` together make up the base game. The last three use `addTo: 'base'` to merge into it.
- `culture-se.js`, `culture-au.js`, `culture-fi.js`, `culture-il.js`, `culture-de.js`, `culture-us.js` and `culture-it.js` are the Culture Clash packs, one per culture. They have `culture: 'xx'` set, are only used in Culture Clash and never show up in the other modes. To add a country, copy one of these files, change `id`, `culture`, `theme` (the flag colours) and `expert` (the award title), draw the flag in `FLAGS` in `app.js`, and add a `<script>` line in `index.html`.
- `oceanic.js` is an add-on pack about New Zealand and Australia, with its own colour theme and titles. Packs can be switched on and off in the settings.

Each question has a type (`classic`, `order`, `number` or `compare`), a difficulty `d` from 1 to 3, and a category `c` (`geo`, `hist`, `sci`, `nat`, `food`, `film`, `music`, `sport`, `tech`, `lang` or `misc`). Look at the existing questions in `packs/base.js` for the exact format of each type.

Every question also has a topic tag `tag` (a string, or a list of strings), such as `'judisk-hogtid'` or `'planeter'`. The engine never puts two questions with the same tag in one round and allows at most two per game, so similar questions don't come in a row. The rule is soft: if the pool runs out, it gives way. Reuse an existing tag when a new question is about the same thing. The tag is not part of the question's id, so changing it doesn't reset seen questions or stats. Run `node tools/test-taggar.js` to check the rule.

Players can also write their own questions in the app. Those are saved in the browser and can be copied out as text for backup.

## Saved data

Everything is stored in the browser's `localStorage` under keys starting with `qor.`: settings, the last player setup, your own questions, seen questions, a game in progress, saved players (`qor.players`) and finished games (`qor.history`). Nothing is sent to a server.

## Statistics

Everything on the statistics page is worked out from `qor.history`, one entry per finished game. The format is described at the top of `stats.js`. Games saved before version 18 lack categories but count everywhere else.

- The leaderboard ranks by share of games won, then by points per question. Totals never affect the ranking, so a new player can catch up. You are ranked after three nights played.
- "Played together" counts only games where everyone picked took part, and compares only them.
- Duels count only games where both players took part.
- Solo games count towards right answers, streaks and categories, never as wins, nights or score records.
- Teams have their own list.

Run `node tools/test-statistik.js` to check the rules.
