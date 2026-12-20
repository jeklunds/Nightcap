# Nightcap – stilguide (Neonlinje)

Stilen kommer från Joels Gemini-bilder (logotyp, typikoner, bakgrunder, utmärkelsebrickor). Koden ritar bara det bilderna inte ger: knappar, kort, ramar. Allt med CSS-kantlinjer.

## Färger
| Namn | Värde | Används till |
|---|---|---|
| Natt | `#0b0420` / `#130a2e` | bakgrund, paneler |
| Rosa | `#ff2bd6` | primär knapp, spelare 1, kvällsomgång |
| Cyan | `#22e4ff` | paneler, svarsrutor, språkväxlare |
| Gul | `#ffe14d` | frågekort, bokstäver A–D, poäng |
| Violett | bakgrundsbilderna | stjärnor, konfetti (bara i bild) |
| Grön / röd | `#3dff8b` / `#ff3d5e` | rätt / fel, aldrig som dekor |

Varje innehållspack byter bara `--a --b --c` och bakgrundsbild.

## Linjer
- Kärnlinje **2,5 px** (`--lw`), rundade ändar. Mindre ytor (svarsrutor, fält): 2 px.
- **Dubbellinje** på det som ska märkas: knappar, paneler, frågekort. Kärna i kanten plus en svag ring 3 px utanför (`outline`, 1,5 px, 42 % färg). Så ser typikonerna ut.
- Inga glöd-filter, inga suddiga skuggor, inga hårda förskjutna skuggor, ingen CRT/korn.

## Former
- Stora rundade hörn: kort och paneler 22–26 px, knappar 22 px, svarsrutor och fält 16 px.
- Chips, språkväxlare och spelarnamn: hela pillen (99 px).
- Bokstavsmärken: ringad cirkel (linje, inte fylld). Vald/rätt/fel fylls.
- Fyrspetsig stjärna (linje) som enda dekor på frågekortet.

## Text
- En familj: **Fredoka** (rundad, matchar logotypens bokstäver). Rubriker 700, knappar 600, brödtext 500.
- Ingen pixelfont, ingen versalrad som etikett.

## Rörelse
- Bara det som svarar på handling: tryck = 97,5 % storlek, resultatskylten slår in, konfetti vid rätt. Inget som blinkar av sig självt.

## Regel för nya bilder (Gemini)
Mörk indigo bakgrund, ren neonlinje i rosa/cyan/gul, rundade former, inga fyllda gradienter. Bakgrunder: motiv i kanterna, tom mitt.
