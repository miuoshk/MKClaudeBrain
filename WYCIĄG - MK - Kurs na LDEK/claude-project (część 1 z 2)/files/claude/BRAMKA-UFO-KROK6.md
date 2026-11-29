# Bramka po KROKU 6 — decyzja i poprawki (2026-09-05)

## Werdykt

**(a) Wsad chirurgii na prod: TAK, po KROKU 6b i po KROKU 7 + guardrail.**
Parser jest dobry. Sprawdziłem na branchu `ufo-staging` bezpośrednio w bazie,
nie z raportu:

| co | wynik |
|---|---:|
| pozycji listy „Dlaczego nie pozostałe?" w legacy | 6488 |
| przypisanych do opcji | 6212 (95,7%) |
| zgubionych (`distractor_unmatched`) | 276 w 121 pytaniach |
| przypisanych do **złej** opcji | **1 pytanie** (`chs-04-109`: „1 i 2" ↔ „1, 2, 4 i 5" zamienione) |
| powodów dystraktora, których nie ma w legacy tego samego pytania | 0 (brak kontaminacji między pytaniami po bugu paginacji) |
| pytań z listami numerowanymi („stwierdzenia 1, 2 i 3") | 768 z 2349 — w nich 2045 dystraktorów, 1 zły |

Screenshoty: render czysty, tabela kontrastu 3×3 czytelna na 390 px,
blockquote ze złotą krawędzią, zero emoji. Sesja pokazuje sam
`correctReason`, bo KROK 7 nie wszedł — zgodne z oczekiwaniem, ale to
znaczy, że **na prod przed wsadem musi wejść KROK 7 i guardrail hasBlocks**
(kolejność z protokołu v1.1: 7 → 10.2 → 6-prod).

**(b) Poprawki parsera: trzy, wszystkie małe (KROK 6b niżej).**

**(c) Kolejka DO-UZUPEŁNIENIA dla fabryki:** 121 pytań ze zgubionym
dystraktorem (po 6b będzie mniej), 568 bez Zasady, 1304 bez Pułapki,
2 z Zasadą > 200 znaków. Legacy zostaje w `explanation_legacy`, więc nic nie
przepada — fabryka dopisze brakujące pola z klikalnością jako priorytetem.

`verdict_mismatch` (817) i inwariant 42,9% — **nie są problemem**, patrz niżej.

## Dlaczego 817 i 42,9% to nie błąd

`verdict_mismatch` to parafraza autora („stwierdzenia 1, 2 i 3") kontra
dosłowna treść opcji („1, 2 i 3") albo odmiana („nacięcie" vs „nacięciu").
Render bierze treść opcji, bo tak brzmi to, co student widział i klikał.
Zero działań.

Inwariant Levenshteina na całym tekście mierzy kolejność i separatory,
nie treść. Zastępujemy go porównaniem per sekcja (6b.3) — to jest dowód,
którego chcę, a nie 42,9%.

---

## KROK 6b — poprawki parsera (wklej do Cursora)

```
Zadanie: trzy poprawki w scripts/parse-standard-v1.ts, ponowny przebieg
na branchu ufo-staging, raport. Zero zmian poza parserem, testem
inwariantu i rollback+apply na branchu.

1. DOPASOWANIE OPCJI NUMERYCZNYCH. Jeśli tekst opcji po normalizacji
   pasuje do ^[0-9]+([,\s]+(i|oraz)?[\s,]*[0-9]+)*$ (listy „1, 2 i 3"),
   dopasowanie dystraktora do opcji odbywa się WYŁĄCZNIE przez równość
   zbiorów liczb ({1,2,4,5} == {1,2,4,5}), nigdy przez similarity.
   Brak równości = unmatched. To naprawia chs-04-109 (zamiana „1 i 2"
   z „1, 2, 4 i 5") i wyklucza ciche pomyłki w 768 pytaniach tego typu.
   Dodaj test jednostkowy na chs-04-109.

2. DRUGI PRZEBIEG DLA UNMATCHED (276 pozycji). Po pierwszym przebiegu,
   dla każdej niedopasowanej pozycji listy: weź opcje, które NIE dostały
   jeszcze dystraktora i nie są kluczem. Jeśli została DOKŁADNIE JEDNA
   taka opcja, a pozycja ma similarity ≥ 0.5 do niej — przypisz i
   oznacz flag: distractor_matched_by_elimination (do przeglądu, nie
   do odrzucenia). Jeśli zostało więcej niż jedna albo similarity < 0.5
   — nadal unmatched. Dla opcji numerycznych ten krok NIE obowiązuje
   (tylko reguła 1). W raporcie: ile pozycji odzyskano, lista id
   z tą flagą.

3. INWARIANT PER SEKCJA zamiast Levenshteina na całości. Dla każdego
   pytania porównaj osobno:
   a) mechanizm: legacy (akapity między werdyktem a „Dlaczego nie
      pozostałe?") == blocks.correctReason po normalizacji białych
      znaków — wymagane 100% równości;
   b) dystraktory: multiset zdań-powodów z legacy minus zgłoszone
      unmatched == multiset wartości blocks.distractors — 100%;
   c) trap: tekst po „Pułapka:" bez emoji == blocks.trap — 100%;
   d) takeaway: tekst po „Haczyk:" bez emoji == blocks.takeaway —
      100% poza 2 zgłoszonymi too_long;
   e) contrast: komórki tabeli == blocks.contrast — 100%.
   Raport: per sekcja liczba pytań z różnicą + pierwsze 10 diffów.
   Oczekuję zer poza jawnie zgłoszonymi flagami. Każde inne zero to
   bug parsera — napraw przed raportem.

4. Na branchu: rollback-blocks.mjs dla chirurgii (2349), ponowny
   apply-blocks.mjs --apply, SELECT blocks_status count = 2349 draft,
   SELECT dla chs-04-109 pokazujący poprawne przypisanie.

5. Wypisz do pliku scripts/out/chs-do-uzupelnienia.csv: id, brakujące
   pola (takeaway/trap/distractor:<opt_id>), powód. To idzie do fabryki.

W PR: nowy raport (zbiorczo + flagi + inwariant per sekcja), CSV,
SELECT-y z pkt 4. Prod nadal nietknięty.
```

Po 6b i po zmergowaniu KROKU 7 + guardraila: wsad na prod tym samym
skryptem, partiami po 50, raport, potem `set-learning-experiment-rollout
--percent 5`.

---

## Zamknięcie bramki (2026-09-06)

KROK 6b zrobiony (PR #12). Zweryfikowane na `ufo-staging` bezpośrednio
w bazie, niezależnie od raportu Cursora:

| co | wynik |
|---|---:|
| pytań z blokami | 2349, wszystkie przebudowane po północy 06.09 |
| pozycji listy w legacy / przypisanych / zgubionych | 6488 / 6212 / 276 (121 pytań) |
| opcje numeryczne przypisane do złej opcji | **0** (`chs-04-109`: d = „1, 2, 4 i 5", e = „1 i 2", b = „3 i 5" — poprawnie) |
| ten sam powód przypisany do dwóch opcji | 0 |
| dystraktor przypisany do klucza | 0 |
| elimination odzyskane | 0 — w pytaniach z niedopasowaną pozycją zostaje ≥ 2 wolnych opcji, więc reguła słusznie nie strzela |
| inwariant per sekcja | 0 / 0 / 0 / 0 / 0 |

Zgubione 276 pozycji to skróty autora („okołomigdałkowemu" zamiast pełnej
treści opcji) — idą do fabryki przez `chs-do-uzupelnienia.csv`, legacy
zostaje w bazie.

**Bramka zamknięta. Kolejność do prod:** guardrail 10.2 (osobny PR) →
merge stosu #3 → #12 → CI `npm test` (10.1) → wsad chirurgii na prod przez
`apply-blocks.mjs --apply` partiami po 50 → `set-learning-experiment-rollout
--percent 5`.

Uwaga do pomiaru: żadne pytanie chirurgii nie ma > 100 odpowiedzi w 90 dni,
więc 5% na chirurgii daje bezpieczeństwo wdrożenia, nie dane. Dane zaczną
się z konwerterem anatomii (1554 żywe bez bloków).
