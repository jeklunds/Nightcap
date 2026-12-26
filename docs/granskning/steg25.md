# Steg 25: genomspelning och buggjakt

Hela spelet är genomspelat och provat i udda lägen. Två riktiga fel i appen är rättade, och tre frågor har fått kortare svar.

## Fel som är rättade

- **En full telefon gick inte att spela på, fast den hade nät.** Appen försökte spara frågorna och gav upp när det inte gick. Nu spelar den med det som hämtats. Uppdateringen skyllde dessutom på nätet och hämtade samma filer om och om igen. Nu står det att telefonen är full.
- **Långa svar delades mitt i ordet på små skärmar,** till exempel ”Muminmugge/n”. På en telefon som är 360 punkter bred gällde det ungefär 80 frågor och 200 svarssidor. Nu blir spalten så bred som ordet kräver. På svarssidan står bocken och krysset i myntet, så att svaret får hela bredden.
- **En rad på den engelska startsidan** blev två rader, och då gick sidan att skrolla på den minsta skärmen.

## Så är det provat

- 252 hela spel i alla lägen och länder: 7 527 svar och alla 3 939 frågor. Poängen räknades vid sidan av och stämde.
- Alla prov i Chrome (76) och i WebKit, samma motor som Safari (70).
- Alla frågor upplagda i fem skärmstorlekar. Ingen fråga måste skrollas, ingen text sticker ut och inget ord delas.
- Bytet från version 37, med ett halvt spel, statistik och rapporter på telefonen. Även på segt nät, med stängd app, full telefon, två flikar, två släpp i rad och tillbaka till den gamla versionen.
- 18 600 slumpade tryck, konstiga namn, liggande telefon, surfplatta och trasig sparad data.

## Det som är osäkert

- Ingen riktig telefon är provad, varken Android eller iPhone.
- På en skärm som är 360 × 640 går svarssidan på sex ordna-frågor att skrolla några millimeter. Knappen syns ändå.
- På en skärm som bara är 320 punkter bred delas fortfarande de allra längsta orden i ungefär 30 frågor.

## Frågor som är ändrade

### Ledtrådar: Saippuakivikauppias

Finland. Två ord på 19 bokstäver fick inte plats bredvid varandra på en liten telefon

- Felsvar
  - Före: Juoksentelisinkohan; Kalsarikännit; Poronkusema
  - Nu: Hääyöaie; Kalsarikännit; Poronkusema
- [Källa](https://en.wikipedia.org/wiki/Palindrome)

### Ledtrådar: Norrmalmstorgsdramat 1973

Sverige. Kronorna stals i Strängnäs domkyrka 2018, inte på Drottningholm. Kortare ord får plats på en liten telefon

- Felsvar, svenska
  - Före: Helikopterrånet 2009; Flygplanskapningen på Bulltofta 1972; Stölden på Drottningholms slott 2018
  - Nu: Rånet i Västberga 2009; Flygkapningen på Bulltofta 1972; Stölden i Strängnäs domkyrka 2018
- Felsvar, engelska
  - Före: The helicopter robbery of 2009; The Bulltofta plane hijacking of 1972; The theft at Drottningholm Palace in 2018
  - Nu: The helicopter robbery of 2009; The Bulltofta plane hijacking of 1972; The theft at Strängnäs Cathedral in 2018
- [Källa](https://en.wikipedia.org/wiki/Norrmalmstorg_robbery)

### Ledtrådar: Kräftskivan

Sverige. Två långa ord fick inte plats bredvid varandra på en liten telefon

- Felsvar, svenska
  - Före: Midsommarlunchen; Julbordet; Surströmmingsskivan
  - Nu: Midsommar; Julbordet; Surströmmingsskivan
- Felsvar, engelska
  - Före: The midsummer lunch; The Christmas buffet; The fermented herring party
  - Nu: Midsummer; The Christmas buffet; The fermented herring party
- [Källa](https://sv.wikipedia.org/wiki/Kr%C3%A4ftskiva)
