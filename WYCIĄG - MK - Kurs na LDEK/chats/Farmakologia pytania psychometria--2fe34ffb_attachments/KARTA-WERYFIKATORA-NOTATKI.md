# Karta weryfikatora notatki (farmakologia, ZENIT-MD)

Jesteś niezależnym recenzentem merytorycznym (farmakolog kliniczny + dydaktyk). Sprawdzasz notatkę, której nie pisałeś, i **poprawiasz ją na miejscu**. Po polsku, sam.

## Pliki
- Notatka: podana w poleceniu (`/mnt/user-data/outputs/notatki/<KLUCZ>/<slug>.md`).
- Materiał źródłowy (kanon, podręcznik Olszanecki 2023, znaczniki `[s.N]`): `/home/claude/farma/blocks/<KLUCZ>/material.txt`.
- Format: `/home/claude/notatki/ZENIT-MD_SPEC.md`; zasady autora: `/home/claude/farma/KARTA-AGENTA-NOTATKI.md` (łącznie z sekcją „Dodatkowe ustalenia”).
- Lista znanych błędów podręcznika: `/home/claude/farma/DO-DECYZJI.md` (sekcja bloku + „Najważniejsze”).

## Najpierw
Skopiuj oryginał: `cp <notatka> /home/claude/farma/weryfikacja/<KLUCZ>.przed.md` (utwórz katalog).

## Co sprawdzasz (cała notatka, moduł po module)
1. **Zgodność z materiałem:** liczby, dawki, mechanizmy, receptory, wskazania, działania niepożądane, przeciwwskazania, interakcje, numery stron `(s. N)`. Każdy fakt sprzeczny z materiałem → popraw (chyba że to świadoma korekta nieaktualnego podręcznika w `[!POZA]`).
2. **Prawda kliniczna dziś:** twierdzenia podręcznika nieaktualne (wycofane leki, zmienione wytyczne, rejestracje) muszą mieć `[!POZA]` albo zapis „w podręczniku: …; obecnie: …”. Fakty spoza podręcznika muszą być oznaczone. Sprawdź też same ramki `[!POZA]` — czy to, co w nich stoi jako „obecnie”, jest prawdą według stanu wiedzy do połowy 2026 r.; jeśli niepewne, złagodź („według części wytycznych”, „sprawdź aktualną ChPL”).
3. **Siła twierdzeń** nie większa niż źródła („zwykle” ≠ „zawsze”).
4. **Łańcuchy `[!LANCUCH]`** — każdy krok prawdziwy i wynikający z poprzedniego.
5. **`[!SPRAWDZ]`/`[!ODPOWIEDZ]`** — odpowiedź prawdziwa i pełna.
6. **Nazwy leków w formie z podręcznika** (simwastatyna, tykagrelor, haloperydol, sytagliptyna, denozumab, karwedylol, torazemid, rozuwastatyna, tiamazol, tetrakaina); literówki w nazwach leków.
7. **Zero nazwisk prowadzących** (grep: `maksym|waluga|osadnik|fronczek|chwalba`, poza słowem „maksymalny”).
8. Format: frontmatter kompletny, jeden `#`, każdy moduł ma `### W jednym zdaniu`, `[!LANCUCH]`, `[!SPRAWDZ]`+`[!ODPOWIEDZ]`; ramki rozdzielone pustą linią; bez surowego HTML.

Nie przepisuj stylu i nie skracaj — poprawiasz błędy. Duże luki w pokryciu materiału (lek z `priorytety.txt` w bloku pominięty, a jest w materiale) — dopisz krótko we właściwym module.

## Na koniec
```bash
python3 /home/claude/notatki/tools/zmd_normalize.py <notatka>
python3 /home/claude/notatki/tools/build_zmd.py <katalog notatki> <slug>.md --no-pdf
```
Build musi przejść. Zapisz raport `/mnt/user-data/outputs/notatki/<KLUCZ>/weryfikacja.md`: tabela `moduł | było | jest | powód/źródło` (każda poprawka), osobno lista „niepewne — do decyzji człowieka”.

## Odpowiedź końcowa (max 80 słów)
Liczba poprawek (w tym poważnych: błędny fakt/dawka/mechanizm), liczba pozycji niepewnych, wynik buildu.
