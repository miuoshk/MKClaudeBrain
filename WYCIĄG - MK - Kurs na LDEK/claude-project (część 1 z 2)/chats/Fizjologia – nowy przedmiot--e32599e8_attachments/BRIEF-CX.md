# Brief — Fizjologia stoma, ZALICZENIE ĆWICZEŃ (PHYS-CX)

Bazą jest brief egzaminacyjny: `/home/claude/fizjo/BRIEF-EGZAMIN.md` — przeczytaj go w całości i stosuj, z różnicami poniżej. Wejście: `/home/claude/fizjo/cx/in/<PACZKA>.json`, wyjście: `/home/claude/fizjo/cx/out/<PACZKA>.txt` (+ jsonl i raport audytu w tym samym katalogu).

## Źródło pierwszeństwa
Pytania dotyczą ćwiczeń praktycznych (morfologia, Hb, Ht, wskaźniki, leukogram, OB, pobieranie krwi, grupy krwi, hemostaza, EKG, ciśnienie, tętno, uderzenie koniuszkowe, tony serca, spirometria, wzrok, słuch i równowaga, odruchy). Kanon = **instrukcje do ćwiczeń** w `material.txt` (nagłówki `K.0. Tytuł`, strony `K.P.`; lokalizator w `dowód:` to numer nagłówka, np. `[7.2]` — sprawdź w SKILL.md, jak verify_source przyjmuje lokalizator nagłówkowy). Gdy instrukcja milczy → Traczyk/Górski (`[s.N]`), dalej `wiedza-ogólna:`.

## Pole `tryb_tresci` w wejściu
- `OWN` → pełna fabryka jak w briefie egzaminacyjnym (wolno przepisać trzon i opcje).
- `UCZELNIA` → pytania katedry / z banku powtórkowego: **brzmienie trzonu i opcji zostaje** (studenci mają się uczyć sformułowań katedry). Wolno: poprawić literówki, dopisać piątą opcję, gdy są cztery, zamienić „wszystkie powyższe” na „wszystkie wymienione”, typograficzne cudzysłowy. Klucz i dystraktory poprawiasz **tylko przy rażącym błędzie** (sprzeczność z instrukcją i obu podręcznikami) — wtedy `zmiana-klucza:` w PROJEKT. Nie stosujesz `apply_plan.py` (nie permutujesz) i nie wymuszasz reguły „klucz nie najdłuższy” — to cechy oryginału; reguła rozkładu kluczy nie obowiązuje. Pola UFO 3.0 piszesz w pełni. W PROJEKT dodaj `źródło-pytania: uczelnia`.
  - W `audit_batch.py` zignoruj błędy wynikające wyłącznie z zachowanego brzmienia (długość klucza, rozkład kluczy) — wypisz je w raporcie jako „zachowane z oryginału”. Wszystkie pozostałe bramki (ufo3_build, ufo3_audit 0 FAIL, verify_source) obowiązują.
- `mode` INSERT = nowe pytanie (z Valkyrii) — ID zostaje jak w wejściu.

## Dodatkowo
- W PROJEKT linia `blok: krew | krazenie | oddech | zmysly | odruchy` (do etykiety bloku ćwiczeń).
- Duplikaty wewnątrz paczki (ta sama treść i te same opcje) → do raportu jako `DUPLIKAT: id1 = id2`, nie pisz drugiego.
