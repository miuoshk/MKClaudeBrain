# Pipeline pytań — twarde zasady

Stan: 2026-10-21. To są reguły wypracowane na błędach produkcyjnych. Przeczytaj przed generowaniem, naprawą albo eksportem jakiegokolwiek batcha. Szczegółowe procedury żyją w skillach (`05_Skills/ldek-fabryka`, `05_Skills/ldek-eksport`); ten plik to skrót „czego nie wolno zapomnieć”.

## Przepływ batcha

```
materiał źródłowy
  → ldek-fabryka: plan (plan_batch) → pytania → apply_plan → pola UFO 3.0
  → audit_batch.py + ufo3_build.py + ufo3_audit.py (0 FAIL)
  → verify_source.py (cytaty istnieją w źródle)
  → ŚLEPA RECENZJA w osobnym oknie (blind_review.py)
  → ldek-eksport: validate.py → to_sql.py --schema ldew → ufo3_sql.py
  → SQL Editor w Supabase
```

- `fabryka.py` (lokalny runner) obniża koszt API ok. 15× dzięki cache'owaniu SKILL.md i referencji; do naprawy idą tylko pytania, które nie przechodzą.

## Generowanie

- **Ślepa recenzja jest obowiązkowa**, niezależnie od modelu i bramek automatycznych. Automaty nie sprawdzą, czy klucz jest merytorycznie prawdziwy.
- **Żelazna zasada dystraktorów:** poprawna odpowiedź NIGDY nie jest najdłuższa. Długie, złożone dystraktory jako błędne odpowiedzi są dozwolone i zalecane (pułapka na szukających najdłuższej).
- Pytania T-ZEST tylko z kombinacji z `zest_builder.py`. Pisanie ich ręcznie daje systemowe błędy audytu.
- Zakaz meta-odwołań do źródła („zgodnie z materiałem”, „materiał wymienia”). Skan: `skan_meta_odwolan.py`, bramka `SOURCE_VOICE` w `audit_batch.py`.
- Opcje odwołujące się do liter („A i B prawidłowe”) są bezpieczne: KNNP automatycznie wyłącza tasowanie takich pytań (głównie ocena prawda/fałsz).
- Zatrucia dystraktorów w pytaniach kombinacyjnych różnicuj tak, żeby zestawy odpadały z różnych powodów (reguła M5).
- Rozkład kluczy 15–25% na literę to twarda blokada tylko dla batchy ≥20 pytań. Mniejsze: ostrzeżenie, gdy litery brak albo przekracza 40%.
- Obserwacja: batche z najdłuższą pętlą naprawczą często mają zero zastrzeżeń w ślepej recenzji, a te z najkrótszą mają ich najwięcej.

### Pętla naprawcza (kolejność)

1. wypisz faktyczne maski
2. wygeneruj struktury opcji programowo
3. przelicz opisy mutacji skryptem
4. napraw wykręty w wierszu `fałsz:`
5. napraw długości kluczy
6. `apply_plan.py`
7. solver saturacji (hill-climbing)
8. ponownie przelicz mutacje po solverze
9. napraw cytaty w `verify_source.py`

### Wyjaśnienia

- Od fabryki v4 wyjaśnienia powstają od razu w standardzie **UFO 3.0** (pola ZASADA, WYJAŚNIENIE, PIVOT, DLACZEGO-NIE / STWIERDZENIA, PUŁAPKA, KONTRAST). Proza = dług do konwersji.
- Wyjaśnienie nigdy nie asekuruje się formułą „X, ale klucz/katedra mówi Y” („Klucz egzaminacyjny: …; obecnie: …”). Jeśli klucz jest nieaktualny albo sporny, popraw pytanie tak, żeby było prawdziwe dziś, i pisz czyste bloki (decyzja X 2026; zastępuje dawną regułę „nie zmieniaj klucza katedry”).
- Siła twierdzenia = siła źródła: „zwykle” w źródle nie staje się „zawsze” w Zasadzie.

### Pytania z uczelni

- Pytania z banku uczelni (`source='uczelnia'`) to pytania katedry. Studenci muszą nauczyć się, jak katedra formułuje pytania, więc ich brzmienie i forma zostają, nie przepisujemy ich.

## Styl CEM (z korpusu)

- Trzy dominujące typy: T-UZUP (36%), T-ZEST (30%), T-OCEN (25%).
- „Zaznacz” nie występuje w korpusie CEM ani razu. Negacji nigdy nie kapitalizujemy („nie jest”, nie „NIE jest”).
- Potwierdzone skrzywienia modeli: +6,5 pp w stronę najdłuższej opcji, +16 pp w stronę „wszystkie wymienione” jako poprawnej.
- Przy krótkich opcjach procentowa różnica długości jest bezużyteczna — licz znaki.
- Porównania max/ratio na krótkich, podobnej długości tekstach: logika ściśle-większe-niż, remisy raportuj osobno.

## SQL i baza — konwencje

- `profiles` NIE ma kolumny `role`. Operacje admina: `service_role_key` albo Dashboard.
- Kolumna `difficulty` usunięta z `questions` — nigdy w INSERT-ach.
- Wszystkie pytania przedmiotu NZ idą do `topic_id = 'NZ-01'` niezależnie od podtematu.
- **Samonumerujące ID przez CTE** (krytyczne): `COALESCE(MAX((regexp_match(id, '([0-9]+)$'))[1]::int), 0)` per temat + `ROW_NUMBER() OVER (PARTITION BY topic_id ORDER BY seq)`. Sztywne numery startowe kolidują, bo `question_count` liczy tylko `is_active=true`.
- `to_sql.py` tworzy duplikaty zamiast aktualizować. Poprawki wgranych pytań: `make_update_sql.py` (UPDATE po pozycji w temacie, w transakcji).
- Dollar-quoting: `$E$...$E$` dla wyjaśnień; `$EXPL$`, gdy treść zawiera LaTeX z `$E$`.
- Opcje: JSONB z małymi `a`–`e`; `correct_option_id` to litera. Zero DELETE / DROP / TRUNCATE. Każdy batch kończy `UPDATE topics SET question_count`.
- `ON CONFLICT DO UPDATE` nigdy nie nadpisuje `is_active`.
- Apostrofy w stringach w pojedynczych cudzysłowach: `''`. Dollar-quoting ich nie wymaga.
- Proste cudzysłowy `"` w polach JSON psują JSONB — normalizuj do „ ”.
- „Wszystkie powyższe/poniższe” przepisuj na „wszystkie wymienione” (opcje są tasowane).
- `question_count` jest statyczny — synchronizuj ręcznie po masowych insertach.

## Pipeline TS→SQL (biofizyka 713, fizjologia 738, mikrobiologia 560)

- `extract.mjs` zdejmuje typy TS i ewaluuje do JSON; `generate.mjs` robi SQL.
- Małe ID opcji, bez `difficulty`, usuń emoji, zachowaj markdown dla RichContent (mikrobiologia), `imageUrl` → `is_active=false` z osobnym blokiem UPDATE, identyczne duplikaty pomijaj, kolizje ID przenumeruj.
- `subject_id='[przedmiot]-[rok]-[ścieżka]'`, `topic_id` = prefiks + kod, na końcu `UPDATE question_count`.

## Narzędzia

`fabryka.py`, `audit_batch.py` (16 rodzin wzorców SOURCE_VOICE), `zest_builder.py`, `apply_plan.py`, `make_update_sql.py`, `skan_meta_odwolan.py`, `verify_source.py`, `blind_review.py`, `ufo3_*.py`. Kanoniczne kopie skryptów skilli: `05_Skills/`.
