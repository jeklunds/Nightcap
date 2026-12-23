# Bildplatser

Appen ser bra ut utan bilder. Lägg en fil med rätt namn här så dyker den upp. Saknas filen visas inget (eller flaggan).

| Fil | Var | Storlek |
|---|---|---|
| `mark.webp` | liten bild ovanför Nightcap på hemskärmen | 256 x 256, genomskinlig |
| `vinnare.webp` | ovanför resultatlistan på slutskärmen | 512 x 512, genomskinlig |
| `land-se.webp`, `land-au.webp`, `land-fi.webp`, `land-il.webp`, `land-de.webp`, `land-us.webp`, `land-it.webp` | landsremsan ovanför frågan i Culture Clash, på lämna-över-skärmen och som expertmärke | 512 x 512, genomskinlig |
| `land/<kod>/*.webp` | landets plakett i Culture Clash, fem bilder. Ritas med `tools/landstema`, se `docs/landsguide.md` | högst 150 kB tillsammans |
| `cat-<kategori>.webp` | liten medaljong bredvid kategorin på frågan. `art`, `body`, `faith`, `trad`, `people` och `life` är ritade i kod och kan bytas mot Gemini-bilder med samma namn | som de andra `cat-`-filerna, genomskinlig |

Bilderna ligger alltid i en egen remsa och täcks aldrig av frågan.
