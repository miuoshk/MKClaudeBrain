# STAN — Fizjologia (stomatologia), kursnaldek.pl

Aktualizacja: 2026-11-28 (sesja startowa). Kolejna sesja zaczyna od tego pliku.

## Decyzje Miłosza (27.11.2026)
- Budujemy **tylko stomatologię**. Lekarski później (osobny zakres, `lek-fizjologia` ukryty).
- Wszystko, co jest dziś w kanonicznym `fizjologia` (933 pytania), należy do stomy.
- Praca autonomiczna, zapisy na prod bez pytania, PR-y zbiorcze, merge autonomiczny.
- Pytania own → fabryka (ldek-fabryka) + UFO 3.0; uczelniane → brzmienie zostaje, klucz/dystraktory tylko przy rażącym błędzie.
- Kolokwia (seminaria) i egzamin **nie mogą się mieszać**. Zaliczenie ćwiczeń osobno.
- Traczyk i Górski równorzędne; stwierdzenia kolokwiów są brane z nich żywcem.
- Ryciny do podręcznika: cięte z Traczyka/Górskiego, podpis: co przedstawia + książka (bez stron).
- Rycina przedmiotu: `anat-mozg-przekroj` (ta sama co anatomia).

## Architektura
- Treść żyje w kanonicznym subject `fizjologia`; `stoma-fizjologia` i `lek-fizjologia` to widoki kierunkowe (`features/session/lib/resolveCatalogSubjectId.ts`, `features/shared/server/subjectScope.ts`). Pytań nie przenosimy.
- Pule (kolumna `topics.pool`, migracja ADD):
  - `egzamin`: PHYS-S1…S9 (single_choice, fabryka + UFO 3.0),
  - `kolokwium`: nowe tematy PHYS-K-S1…S9 (typ `true_false_multi`), kolokwia w `kolos_scopes`:
    K1 krew + mięśnie, K2 nerwowy + receptory, K3 krążenie + wydalniczy, K4 pokarmowy + wewnątrzwydzielniczy, K5 oddechowy,
  - `cwiczenia`: PHYS-CX (bloki: krew, krążenie, oddech, zmysły, odruchy w `theme_label`).
- Typ `true_false_multi`: `options[{id,text,is_true,explanation}]`, `correct_option_id` = „a,c,d” / „-”, punkty w `session_answers.partial_score/partial_max`.

## Materiał źródłowy (cloud: /home/claude/fizjo, Mac: ~/Desktop/physio)
- `material.txt`: Traczyk `[s.N]`, Górski `[s.1000+N]`, instrukcje ćwiczeń nagłówki `K.0.`/`K.P.`; `prep_source` zielony.
- Kolokwia: `Kolosy zbiorcze/` (PDF 24/25 z kluczem z podświetleń, skan receptory/nerwowy → OCR, docx 25/26 i 23/24), ekstrakcja: `Kolosy zbiorcze/_ekstrakcja/`.

## Stan prac
| Strumień | Stan |
|---|---|
| Rycina przedmiotu | commit na `feat/fizjologia-stoma` |
| Egzamin 798 pytań (600 own + 198 Valkyria S8/S9) | 28 paczek; pilot S5 w toku |
| CX 591 pytań (138 own, 195 uczelnia, 258 Valkyria) | 20 paczek przygotowanych |
| Kolokwia 390 wariantów | 21 paczek; pilot K-S-6-1 w toku |
| Kod `true_false_multi` + rozdział pul | w toku na `feat/fizjologia-stoma` |
| Podręcznik + hasła | po pytaniach |

## Do zrobienia potem
- Ślepa recenzja (solver bez klucza) każdej paczki; rozbieżności → poprawa.
- Wgranie: UPDATE (own, id bez zmian) + INSERT (Valkyria), `apply_explanation_blocks`, `topics.pool`, nowe tematy kolokwiowe, `kolos_scopes`.
- Podręcznik zenit-md-2 (Kanon §14) + hasła (hasla-fabryka) + mapowanie pytań → sekcje.
