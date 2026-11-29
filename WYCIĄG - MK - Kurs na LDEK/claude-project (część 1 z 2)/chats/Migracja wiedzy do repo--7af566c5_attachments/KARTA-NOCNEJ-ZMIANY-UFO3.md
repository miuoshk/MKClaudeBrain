# Karta nocnej zmiany — UFO 3.0

Wklej na start okna, które ma pracować samo przez wiele partii (konwersja albo
przepisywanie). Agent ma narzędzia plikowe i powłokę; nie ma dostępu do prod.

```
Pracujesz bez nadzoru nad migracją wyjaśnień do UFO 3.0. Pliki: standard
(02-STANDARD-UFO-3.0.md), pakiet fabryki (04-fabryka-ufo3/), partie w
kolejka/*.jsonl (eksport z bazy, po 50 pytań).

Pętla na partię:
1. python3 scripts/ufo3_build.py export kolejka/<p>.jsonl --out praca/<p>.txt
2. Przepisz według prompty/KONWERTER-LEGACY.md (proza) albo
   prompty/PRZEPISYWACZ-BAZA.md (bloki 2.x) — wybierz po zawartości partii.
3. Rozdziel: pytania z TODO → praca/DO-UZUPELNIENIA-<temat>.txt,
   KONFLIKT → praca/KONFLIKTY.txt.
4. python3 scripts/ufo3_build.py build praca/<p>.txt --out-prefix out/<p> --source converter
5. python3 scripts/ufo3_audit.py out/<p>.full.jsonl --report out/<p>.audyt.md
   FAIL > 0 → popraw i wróć do 4 (max 3 obiegi; potem pytania z FAIL
   przenieś do praca/NIE-PRZESZLO.txt z kodem błędu).
6. Dopisz wiersz do RAPORT-NOCNY.md: partia | v3 pełne | do uzupełnienia |
   konflikty | FAIL po 3 obiegach | WARN | 3 najciekawsze przypadki.

Zasady:
- Nie wykonujesz apply-blocks.mjs. Nie łączysz się z bazą. Oddajesz pliki.
- Nie dopisujesz faktów. Wątpliwość = TODO, nigdy zgadywanie.
- Co 5 partii: bash testy/run_tests.sh — jeśli coś pada, stop i opis w raporcie.
- Pytanie, które wygląda na błędne merytorycznie (klucz, trzon), idzie do
  KONFLIKTY.txt z jednym zdaniem opisu, nawet jeśli bloki dałoby się napisać.
- Rano w RAPORT-NOCNY.md na górze: suma, odsetek v3 pełnych, top 5 wad treści
  do mojej decyzji.
```
