# Anatomia: dopełnienie rycin (07.12.2026)

Zlecenie Miłosza: sprawdzić, czy rycin w anatomii jest dość, potem „ruszaj” i pełna autonomia (zgoda na merge i wgranie na prod).

## Diagnoza
- Przed: 132 ryciny na ok. 99 tys. słów (1 na ok. 750 słów; fizjologia 1 na ok. 630), ryciny w 23% podsekcji. 15 działów > 400 słów bez ryciny, najsłabiej KON, TRZ, ODD, RDZ, KDO, TUL.
- Głowa i szyja (NER, NAC, JAM, CZA, SZY) obsadzone dobrze.

## Wynik
- 56 nowych rycin (54 tablice łacińskiego Nettera + Bochenek T4 ryc. 78 i 253) z polskimi kontenerkami; po: 188 rycin, ok. 1 na 525 słów.
- Wstawki w 12 rozdziałach (CZA 1, JAM 3, KON 7, TUL 5, TRZ 8, ODD 4, RDZ 4, KDO 7, MPL 6, SER 4, OBW 4, OUN 3).
- 7 agentów tłumaczyło, 3 recenzowało (ok. 30 poprawek). Błędy wydania łacińskiego: tabl. 288 (t. wątrobowa wspólna), 225 (strona lewa), 235 (naczynia podobojczykowe lewe).
- Kontrole: podrecznik:check 0 błędów, test:content 21/21, quoteSources 7/7.
- Prod (07.12, za zgodą Miłosza): 56 rycin published, 12 rozdziałów zaimportowanych, wszystkie 16 rozdziałów anatomii published. PR #390.

## Do decyzji Miłosza
- Ciemne nagłówki przy pogrubionych nazwach kości ze strzałką (tabl. 409, 428, 446) i przy legendach (173, 171) – renderer.
- Tabl. 203: część cyfr żeber w kontenerkach, część rastrowa (5–9) – niejednolite.
- Tabl. 73: „zęby sieczne” i „siekacz” na jednej tablicy (ujednolicenie psuje dojście linii).
- Tabl. 367: „zwieracz wewnętrzny” + „cewki moczowej” jako dwa kontenerki pod sobą.
- Kilka kontenerków z automatycznie zmniejszoną czcionką w ciasnych miejscach.
