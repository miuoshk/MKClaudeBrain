# Etap 2 — weryfikacja bloków UFO pisarzy (CEM ortodoncja)

Twoje odpowiedzi z etapu 1 zostały porównane z kluczami pisarzy; rozbieżności już rozstrzygnięto. Teraz sprawdzasz **bloki wyjaśnień** dla pytań ze swojej partii (te same kody co w `rN_blind.jsonl`). Bloki są w plikach pisarzy:
- R1 → `w1_out.jsonl`, `w2_out.jsonl`, `w7_out.jsonl`
- R2 → `w3_out.jsonl`, `w4_out.jsonl`
- R3 → `w5_out.jsonl`, `w6_out.jsonl`
(katalog `/home/claude/orto/work/`). Kontrakt i styl: `/home/claude/orto/BRIEF-PISARZ.md`.

Lokalne kopie części rozdziałów: `/home/claude/orto/book/` (ch2, ch4_1–4, ch7, ch9, ch11). Pozostałe czytaj z Drive.

## Co sprawdzasz w każdym pytaniu
1. Klucz zgodny z Twoją oceną i książką? (Jeśli nie — patrz niżej.)
2. Czy któreś zdanie bloków jest merytorycznie błędne albo sprzeczne z książką?
3. Czy któreś zdanie mówi mocniej niż źródło („zawsze”, „wyklucza”, „jedyny”, `→` przy skutku tylko częstym)?
4. Czy komentarz do dystraktora trafia dokładnie w element, przez który opcja jest fałszywa (albo — w pytaniach z przeczeniem — prawdziwa)? Przy statement_set: czy werdykty P/F stwierdzeń są poprawne, a `correction` brzmi jak prawda?
5. Czy cytat w `evidence` istnieje dosłownie w książce (sprawdź `grep` w lokalnych kopiach, gdy plik jest na dysku)?
6. Zakazy z briefu (litery opcji, meta-odwołania, -łeś/-łaś, prosty cudzysłów).

## Jak poprawiasz
- Poprawiaj **bezpośrednio** w plikach pisarzy ze swojej listy (edytuj tylko swoje kody; zapisz plik w całości, zachowując pozostałe linie bez zmian — najlepiej skryptem Python: wczytaj JSONL, zmień obiekt, zapisz).
- **Treści pytania i opcji nie ruszasz** (nie ma ich w tych plikach).
- Zmiana **klucza** tylko wtedy, gdy książka (cytat) albo jednoznaczna wiedza przesądza; przepisz wtedy całe bloki pod nowy klucz i dodaj w `notes` „rozstrzygnięcie: …”.
- Po poprawkach: `cd /home/claude/orto/scripts && python3 check_writer.py ../work/wX_out.jsonl` → 0 FAIL dla każdego pliku.
- Każdą zmianę zaloguj w `/home/claude/orto/work/rN_review.jsonl`: `{"code":…,"severity":"krytyczny|istotny|drobny","what":"co było źle → co zmieniono"}` (krytyczny = klucz albo fakt błędny, istotny = zdanie mocniejsze niż źródło / zły komentarz dystraktora, drobny = styl).

Raport końcowy: liczba sprawdzonych, liczba zmian wg wagi, lista zmian kluczy (kod: stary → nowy, powód), 0 FAIL w plikach.
