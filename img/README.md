# Bilder

| Fil | Var | Storlek |
|---|---|---|
| `logo-nightcap.webp` | logotypen på hemskärmen | 1000 x 387, genomskinlig |
| `tex-*.webp` | valnöt, skiffer, mässing och skinn som material i `style.css` | |
| `cat-<kategori>.webp`, `cat-oceanic.webp`, `cat-trophy.webp` | medaljong för kategorin eller paketet: på frågan, på svaret, i kategorivalet och i statistiken | 128 x 128, genomskinlig |
| `typ-<rundtyp>.webp`, `typ-p1.webp` till `typ-p3.webp` | medaljong inför varje runda. `p1` till `p3` är rundorna i Culture Clash | 288 x 288, genomskinlig |
| `tit-<namn>.webp` | utmärkelser på resultatskärmen, titlar och rekord i statistiken | 128 x 128, genomskinlig |
| `krita-*.webp` | kritsymbolen i hörnet på varje sida. Ritas med `python3 tools/krita/rita.py` | 192 px, 28 kB tillsammans |
| `fx-*.webp` | det som rör sig: stjärnor, ring, streck, mynt, spik, penselstreck, telefon med nattmössa, sejdel med skum. Ritas med `node tools/tecken/rita.js && python3 tools/tecken/pressa.py` | dubbel visningsstorlek, 65 kB tillsammans |
| `land/<kod>/*.webp` | landets plakett i Culture Clash, fyra bilder. Ritas med `tools/landstema`, se `docs/landsguide.md` | högst 150 kB tillsammans |

Medaljongerna ritas med `tools/medaljonger` (se `docs/bildstil.md`). `art`, `body`, `faith`, `life`, `people`, `trad` och `oceanic` och alla `typ-` och `tit-` är gjorda så, de andra tolv kommer från Gemini. Ny bild direkt i `img/` ska också in i listan `FILES` i `sw.js`.

`mark.webp`, `vinnare.webp` och `tex-leather.webp` används inte i appen just nu.
