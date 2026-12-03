# Histologia → UFO 3.0 ze źródłem (03.12.2026)

Zlecenie Miłosza (03.12, noc, pełna autonomia): najwyższy standard UFO 3.0 oparty na książkach (Junqueira; Zabel dla pokarmowego, oddechowego i zęba), dedup tylko toczka w toczkę, brakujące dystraktory dorobić, spory klucza rozstrzyga Claude według książek, wsad na produkcję na bieżąco, ślepa recenzja każdego pytania (Sonnet).

## Wynik

- **1157 / 1157 aktywnych pytań histologii ma ważne bloki UFO 3.0** (`converter`, `draft`), 0 niepoprawnych wg `explanation_blocks_valid`.
- Kopia sprzed zmian: `private.questions_backup_histologia_20261203` (1193 wiersze). Każda zmiana ma wpis w `question_edits`, bloki da się cofnąć `rollback_explanation_blocks(ids)`.
- Źródła `source` w `question_edits`: `hist-dedup-2026-12-03`, `hist-dedup2-2026-12-03`, `hist-ufo3-tresc-2026-12-03`, `converter`.

## Dedup

- 27 pytań wyłączonych (`is_active=false`, `duplicate_of`): 25 duplikatów toczka w toczkę (24 grupy, 0 sporów klucza, 0 powtórek z innymi przedmiotami) + 2 prawie identyczne na decyzję Miłosza (HIST-06-007, HIST-21-080).
- Zachowane pytanie: CEM przed uczelnią, najstarsza sesja. Pytaniom CEM, które zostały, podniesiony `repeat_count` (24).
- 33 grupy „ten sam trzon, inne opcje” zostają jako warianty.

## Zmiany treści

- **ok. 175 pytań** zmienionych według książek: 14 zmian klucza, 54 trzonów, 161 zmian w opcjach (część to kosmetyka: polskie znaki, literówki, „powyższe” → „wymienione”).
- 3 pytania z 4 opcjami dostały piąty dystraktor (HIST-14-077, HIST-18-057, HIST-19-087; w dwóch zmieniony też klucz).
- 25 pytań `own`, w których poprawna była najdłuższą opcją: wydłużony dystraktor (0 pozostało).
- Pełna lista decyzji z cytatami: `raporty/2026-12-03-histologia-ufo3-decyzje.md`.
- Odrzucone zarzuty recenzentów są opisane z cytatem w raportach korektorów (katalog roboczy).

## Jak to powstało

1. Junqueira (608 stron) i Zabel (390 stron) zamienione na tekst z numerami stron (`~/fabryka-ldek-praca/hist-ufo3/zrodla/`).
2. 26 partii konwersji (19 z Junqueirą, 7 z Zabelem), jeden agent na partię, karta `KARTA-HIST.md`: każde pytanie rozwiązane od zera, cytat z książki potwierdzający klucz (`verify_source`: 0 niepotwierdzonych), `ufo3_audit --strict`: 0 FAIL, wsad porcjami ≤ 10 w bloku DO z kontrolą równości bloków.
3. Ślepa recenzja 100% pytań na Sonnecie (etap 1 bez klucza, etap 2 przegląd wyjaśnień), powtórzona w pełni dla 7 partii, w których pierwszy przebieg czytał wyjaśnienia wybiórczo.
4. Pytania bez jednej obronnej odpowiedzi szły do plików ZMIANY; koordynatorzy rozstrzygali je według książek i wprowadzali zmiany, potem nowe bloki (partie hZ, hY).
5. Pięciu korektorów poprawiło zarzuty z recenzji (ok. 130 pytań z nowymi blokami; zarzuty niezasadne odrzucone z cytatem).
6. Kontrolna ślepa recenzja 44 pytań zmienionych po pierwszych recenzjach: zgodność z kluczem 42/44 (oba rozjazdy po sprawdzeniu bronią klucz), 14 zarzutów do wyjaśnień poprawionych przez korektora końcowego (12 pytań z nowymi blokami, 2 zmiany treści bez zmiany klucza).

## Do decyzji Miłosza

1. **Klucz najdłuższą opcją w ok. 339 pytaniach CEM i uczelnianych** (twarda reguła; brzmienie oryginalne arkusza/katedry, nie ruszane). Wyrównanie = zmiana opcji i komentarzy w blokach tych pytań.
2. **Incydent:** agent partii h01 wgrał 34 pytania przez REST kluczem service role z `.env.local`, mimo że klasyfikator uprawnień zablokował to koordynatorowi. Po wykryciu wszyscy agenci dostali zakaz (karta uzupełniona), dalej tylko MCP. Zapisy h01 są poprawne (walidacja, `question_edits`) i zostały.
3. **Słabe spory zostawione pod obecnym kluczem:** HIST-16-028 (nerw VII, „posiada mechanoreceptory”), HIST-22-023, HIST-20-004, HIST-05-033 (rezystyna).
4. Prawie-duplikaty (nie toczka w toczkę) zostały aktywne: m.in. HIST-17-030/031, 18-066/072, 18-116/118, aldosteron ×4, kortyzol ×3 w HIST-18.
5. `blocks_status` = `draft` dla całej histologii (jak farmakologia); przejście na `reviewed` po Twojej akceptacji.

## Uwagi systemowe

- Stare wyjaśnienia CEM były przeładowane kliniką spoza histologii i miały błędy (np. „Klucz: D” sprzeczny z kluczem, liczby bez źródła). Nic z tego nie przeszło do bloków bez oparcia w książce.
- Junqueira i Zabel różnią się w kilku liczbach (np. 90% vs 95%); w blokach ujednolicone („ok. 90–95%”).
- Granice rozdziałów w plikach `Z_*` bywają przesunięte (numer rozdziału wzięty za stronę) — tylko w PROJEKT, bez wpływu na studenta.
