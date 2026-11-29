# ZDJECIA-MANIFEST — zakupione stocki (Adobe Stock) → miejsca na stronie

> Uzupełnienie KROKU 6 z `PROMPTY-CURSOR-STRONA.md`. Pliki źródłowe od Miłosza,
> nazwy docelowe do `public/photos/`. Alt-teksty do `content/photoAlts.ts`.
> Mockupy telefonu (Z5): Miłosz dostarczy z innego źródła — poza tym manifestem.

## Mapowanie

| Plik źródłowy | Nazwa docelowa | Miejsce | Kadr/uwagi |
|---|---|---|---|
| AdobeStock_2152361072.jpeg | z1-home.jpg | Home, sekcja „dla kogo" | 4:3 z prawej części kadru (postać + notatki) |
| AdobeStock_159598530.jpeg | z2-ldek-fantom.jpg | /ldek hero lub sekcja bólu | 3:2; instrument i fantom muszą zostać w kadrze |
| AdobeStock_2119098860.jpeg | z2b-implant.jpg | /ldek lub /ldew, detal sekcyjny | 1:1 crop na model + dłonie |
| AdobeStock_1761205383.jpeg | z4-ldew.jpg | /ldew, sekcja „znasz to" | 3:2; zostawić przestrzeń po lewej (tekst obok) |
| AdobeStock_239299778.jpeg | z6-studia.jpg | /studia hero | 3:2; obie postacie w kadrze |
| AdobeStock_507335466.jpeg | z7-jakdziala.jpg | /jak-dziala, przerywnik pełnej szerokości | natywna panorama ~3:1 — idealna na full-width band |
| AdobeStock_324425990.jpeg | z8-poranek.jpg | /o-nas lub /cennik, nastrój | 3:2 |
| AdobeStock_76041634.jpeg | r1-pracownia.jpg | REZERWA (/studia, druga sekcja) | uśmiechy na granicy stockowości — użyć tylko, jeśli sekcja potrzebuje ludzi |
| AdobeStock_2152388659.jpeg | r2-podloga.jpg | REZERWA | chłodne tony — wymaga mocniejszego warm grade niż reszta (patrz niżej) |

Brak w koszyku względem shot listy: fiszka (dawne Z7) — rolę przerywnika
/jak-dziala przejmuje panorama 507335466 (dłoń z ołówkiem robi tę samą robotę).
Tekstura Z9: robimy w CSS, nie kupujemy.

## Korekta kolorów (scripts/optimize-photos.mjs)

Wszystkie: resize max 2400 px po długim boku, WebP + AVIF q80, nasycenie −8%,
temperatura +5 (warm), delikatna winieta.
Wyjątek `r2-podloga.jpg`: temperatura +12 — zdjęcie jest chłodne i bez tego
odstaje od reszty puli.
Zrzuty produktu (public/screens/): bez żadnej korekty.

## Alt-teksty (content/photoAlts.ts)

```ts
export const photoAlts = {
  "z1-home": "Studentka w scrubsach robi notatki, leżąc na dywanie w salonie",
  "z2-ldek-fantom": "Ćwiczenie na fantomie stomatologicznym — dłonie w rękawiczkach prowadzą instrument",
  "z2b-implant": "Model implantu zęba w dłoniach w niebieskich rękawiczkach",
  "z4-ldew": "Lekarka w scrubsach uczy się przy laptopie w kuchni",
  "z6-studia": "Dwie studentki uczą się z podręczników w bibliotece",
  "z7-jakdziala": "Dłoń z ołówkiem nad notatnikiem, obok otwarty laptop",
  "z8-poranek": "Biurko z laptopem i kawą w porannym świetle",
  "r1-pracownia": "Studenci stomatologii rozmawiają w pracowni",
  "r2-podloga": "Notatki i podręczniki rozłożone na podłodze, widok z góry",
} as const;
```

## Anty-slop (obowiązuje każdy tekst, który powstanie przy stronie)

Copy przenosi się 1:1 z `STRONA-COPY.md` — Cursor nie pisze własnych tekstów.
Jeśli jakikolwiek tekst musi powstać poza copy dokiem (microcopy, alt, meta),
obowiązuje grep-lista fraz zakazanych — wystąpienie = przepisać:

„warto zauważyć", „co więcej", „nie tylko…, ale także", „podsumowując",
„w dzisiejszych czasach", „kluczowy" (jako ozdobnik), „innowacyjny",
„rewolucyjny", „kompleksowy" (jako ozdobnik), „już dziś", „odkryj",
„zanurz się", „podnieś swoją naukę na wyższy poziom", nagłówki w schemacie
„X: dlaczego Y", emoji, wykrzykniki w nagłówkach, trzy przymiotniki z rzędu.
Test końcowy: przeczytaj zdanie na głos — jeśli nie powiedziałbyś tak koledze
z roku, przepisz.
