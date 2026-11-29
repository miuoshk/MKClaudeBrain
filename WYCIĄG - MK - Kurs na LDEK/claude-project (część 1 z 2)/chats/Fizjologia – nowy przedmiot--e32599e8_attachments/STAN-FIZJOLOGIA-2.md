# STAN — Fizjologia (stomatologia), kursnaldek.pl

Aktualizacja: 2026-11-28, ok. 02:00. Kolejna sesja zaczyna od tego pliku.

## Decyzje Miłosza (27.11.2026)
- Budujemy **tylko stomatologię**. Lekarski później (osobny zakres, `lek-fizjologia` ukryty).
- Wszystko, co było w kanonicznym `fizjologia` (933 pytania), należy do stomy.
- Praca autonomiczna, zapisy na prod bez pytania, PR-y zbiorcze, merge autonomiczny.
- Pytania own → fabryka (ldek-fabryka) + UFO 3.0; uczelniane → brzmienie zostaje, klucz/dystraktory tylko przy rażącym błędzie.
- Kolokwia (seminaria) i egzamin **nie mogą się mieszać**. Zaliczenie ćwiczeń osobno.
- Traczyk i Górski równorzędne; stwierdzenia kolokwiów są brane z nich żywcem.
- Ryciny do podręcznika: cięte z Traczyka/Górskiego, podpis: co przedstawia + książka (bez stron).
- Rycina przedmiotu: `anat-mozg-przekroj` (ta sama co anatomia).

## Architektura
- Treść w kanonicznym subject `fizjologia`; `stoma-fizjologia`/`lek-fizjologia` to widoki kierunkowe. Pytań nie przenosimy.
- Pule (`topics.pool`): `egzamin` PHYS-S1…S9; `kolokwium` PHYS-SEM-S1…S9 (typ `true_false_multi`), kolokwia `fizjologia-stoma-k1..k5` w `kolos_scopes` (K1 S1+S2, K2 S3+S4, K3 S6+S7, K4 S8+S9, K5 S5); `cwiczenia` PHYS-CX (bloki w `theme_label`: Krew, Krążenie, Oddychanie i wydolność, Narządy zmysłów, Odruchy i EEG).
- `true_false_multi`: `options[{id,text,is_true,explanation}]`, `correct_option_id` = „a,c,d” / „-”, punkty w `session_answers.partial_score/partial_max`. Kod na prodzie (PR #291).

## Stan prac (wszystko zweryfikowane hashami: treść + klucz + opcje + bloki UFO, baza vs pliki)
| Strumień | Stan |
|---|---|
| Kolokwia | **100% na prodzie**: 386 pytań physio-kol-001…386, 386 occurrences, hash 386/386 |
| Egzamin PHYS-S1…S9 | **100% na prodzie**: 780 aktywnych, 28 paczek, każde pytanie z blokami UFO 3.0 i `reviewed`; ODRZUĆ (is_active=false): exam-025, 111, 121, 146, 188, 202, 203, 205, 211, 259, 330, 353, 354, 553, 576 |
| CX PHYS-CX | **100% na prodzie**: 588 aktywnych z blokami i theme_label; wyłączone: cx-021 (duplikat), cx-228, cx-230 |
| Podręcznik | pilot PHYS-S5 (oddechowy) — commit `1c4bc86c` na `feat/fizjologia-podrecznik` (lokalnie, niewypchnięty); 10 rycin `lit-phys-s5-*` (licencja `quote`); solver podręcznika nieuruchomiony (brak klucza API w chmurze) |
| Hasła | 0% |

## Ładowanie — jak to działa w chmurze
- Brak dostępu do `.env.local` na Macu → wgrywanie przez `execute_sql` agentami „loader” (`BRIEF-LOADER.md`), pliki pocięte na ≤28 KB (`sql/egzchunks`, `sql/cxchunks2`, `sql/chunks`), apply_explanation_blocks po 8.
- Loadery przepisują SQL ręcznie → literówki zdarzają się (pole `refs` nie trafia do bazy, nieistotne). **Zawsze weryfikuj hashem** (`/home/claude/tools/full_hash.py`, zapytanie w historii sesji: md5 z text|klucz|opcje|takeaway|correctReason|pivot|trap|distractors, agregat per temat).
- Filtr uprawnień potrafi zablokować plik, który zeruje `explanation_blocks` — ponowienie tylko za zgodą Miłosza (dał ją 28.11 dla S3-3 i S8-4).

## Do decyzji Miłosza
- Uderzenie koniuszkowe (cx-190, cx-319): instrukcja „skurcz izotoniczny”, klucz katedry + Traczyk/Górski „izowolumetryczny”.
- valkyria-295: bazofil jako prekursor mastocytu (Traczyk „przypuszcza się”).
- cx-184 (15 s vs wytyczne 5–10 s), cx-252 (norma Hb), cx-274 (dojrzewanie retikulocytów), cx-340 (próba ortostatyczna).
- Duplikaty treści w kolokwiach (identyczny hash): kol-086/087, 102/103, 117/118, 162/163/164, 185/186, 194/195, 278/279 — zostawić jedno + obie serie w occurrences?
- Kolokwia: 24 niejednoznaczne stwierdzenia (lista arbitra: `kolokwia/blind/`).
- Górski s.178 (przekrój dróg oddechowych w 23. generacji) — sprzeczność wewnętrzna, kolokwium K-S-5 uznaje za prawdę.

## Następne kroki
1. PR z pilotem PHYS-S5 → akceptacja Miłosza → rozdziały S1–S4, S6–S9 + CX.
2. Hasła (hasla-fabryka) po podręczniku; przepięcie tabel X vs Y na `:::roznicowanie`.
3. Mapowanie pytań → sekcje (question_concepts, ≤10% bez §), wagi kolosów.
4. Lekarski — osobny projekt, później.
