# Fizjologia LEK (2. rok lekarski) — raport wsadu, 2026-11-28

## Wynik
- **4141 pytań** gotowych jako SQL (ukryte: `is_active=false`, `tracks={lekarski}`, `source='uczelnia'`), w subject `fizjologia`, w nowych tematach LEK:
  - FIZLEK-SEM-S1…S9 (pool `kolokwium`): **1506 zestawów P/F** (`true_false_multi`, 5 stwierdzeń, punkt za stwierdzenie) ze zbiorczych 2022–2027;
  - FIZLEK-S1…S9 (pool `egzamin`): **1506 MCQ pochodnych** z P/F (`…-m1`) + egzaminy 2017–2026 i rozboje 2026;
  - FIZLEK-CX (pool `cwiczenia`): małe teorie 2019–2026 (kanon: Jochem, skrypt do ćwiczeń).
  - SBA (egzaminy, rozboje, małe teorie): 1129; łącznie SBA+MCQ 2635 z blokami UFO 3.0 (trigger renderuje `explanation`).
  - `question_occurrences`: 4110 wystąpień (warianty z różnych lat scalone w jedno pytanie, ID zunifikowane w obrębie grupy).
- SQL: repo miuoshk/KursNaLDEK, gałąź `fizjologia-lek-wsad`, katalog `supabase/wsady/fizjologia-lek/` (README z poleceniem psql, kontrolą i wycofaniem). Do bazy jeszcze nie wgrany.
- Kafelek `lek-fizjologia` i pytania/tematy stomy (PHYS-*) **nietknięte**.
- Odrzucone: 48 pytań (szczątki bez trzonu/klucza).

## Kontrola jakości
- Bramki globalne: cytaty `dowód:` 18 609 / 0 błędów (Konturek, Jochem; strona ±1), check_pf i check_sba 0 błędów, `ufo3_audit` 2635 · 0 FAIL · 17 WARN.
- Ślepa recenzja 100% pytań (61 recenzentów bez klucza): rozjazd z kluczem SBA 2,8%, P/F 5,5% stwierdzeń (część to tylko zapis T zamiast P).
- Korekta: 87 paczek P/F pełne utwardzanie (siła twierdzeń = siła źródła, zdania bez pokrycia, komentarze), pozostałe 83 paczki w trybie oszczędnym (tylko flagi recenzji).
- Dry-run na prod (DO + raise → rollback): trigger renderuje bloki, constraint `explanation_blocks_valid` przechodzi, TF bez bloków OK.

## Do decyzji (plik FIZJOLOGIA-LEK-DECYZJE.md w tym folderze)
- 340 zmian klucza względem materiałów, 775 sporów o klucz (7 o sile wysokiej, np. osteoblasty w hormonach, czas retikulocytozy, CO2 a krążenie mózgowe wg Jochema), 106 pozycji `do-weryfikacji` (liczby spoza kanonu, m.in. odsetki objawów chorób podwzgórza), 136 flag `norma:` do aktualizacji po nowych wytycznych (ESC 2024 a klasyfikacja ciśnienia u Jochema itd.).
- Treść pytań bywała przeredagowana (np. usunięte „studenci”, „zaznacz”, „katedra” — bramka słów zakazanych).

## Uwagi dla Miłosza
- Tematy stomy PHYS-* mają `tracks = NULL` → po upublicznieniu LEK pokażą się też lekarskim; warto ustawić `{stomatologia}`.
- Karta „Doczytaj w podręczniku” (`question_concepts`) i tagi tematów — po powstaniu podręcznika LEK.
- Brak lokalnych duplikatów ID; możliwe duplikaty treści między grupami (np. krew -61 vs -4) do przejrzenia.
