# Fabryka UFO 3.0 — pakiet do replikowalnej produkcji wyjaśnień

Ten folder to wszystko, czego potrzebuje nowe okno Claude (albo Ty), żeby od zera:
napisać nowe pytania z wyjaśnieniami w UFO 3.0, przepisać istniejące wyjaśnienia
z bazy, przepuścić je przez bramki i wrzucić na staging. Standard treści:
`../02-STANDARD-UFO-3.0.md`. Ten plik opisuje maszynerię.

```
04-fabryka-ufo3/
├── README.md                     ← ten plik
├── PATCH-SKILL-ldek-fabryka.md   ← co podmienić w SKILL.md fabryki (sekcja 5 + format)
├── prompty/
│   ├── PISARZ-NOWE-PYTANIA.md    ← nowe pytania od zera ze źródła (strumień E i nowe batche)
│   ├── PRZEPISYWACZ-BAZA.md      ← przepisanie eksportu z bazy (strumienie A, B, C-uzupełnienia)
│   ├── KONWERTER-LEGACY.md       ← proza → bloki, zero nowych faktów (strumień D)
│   ├── RECENZJA-SLEPA.md         ← osobne okno, bez dostępu do intencji autora
│   └── KARTA-NOCNEJ-ZMIANY-UFO3.md ← autonomiczna praca partiami
├── scripts/
│   ├── ufo3_contract.py          ← kontrakt v3 (FAIL C01–C06, C08, T1–T9)
│   ├── ufo3_templates.py         ← szablony „Uznane za prawdziwe / Pominięte / Zawiera fałsz / Pomija”
│   ├── ufo3_build.py             ← batch.txt → JSONL; eksport z bazy → batch.txt
│   └── ufo3_audit.py             ← kontrakt + C07 + reguły redakcyjne (E01–E14), raport .md
├── wzorce/
│   ├── poprawki-chs-ufo3.txt     ← 3 przepisane pytania z prod (SBA winieta, SBA pamięciowe, zestaw)
│   ├── poprawki-chs-ufo3.full.jsonl   ← to samo po buildzie (fixture dla Zod/SQL)
│   └── poprawki-chs-ufo3.apply.jsonl  ← gotowy wsad poprawek (po U1 na stagingu)
└── testy/
    ├── v2-z-prod.jsonl           ← 2 prawdziwe bloki 2.x z wadami (negatywy)
    ├── test_negatywy.py          ← 25 mutacji + parser + build (kody T/C/E)
    └── run_tests.sh              ← odpal po każdej zmianie skryptów
```

Wymagania: Python 3.10+, tylko biblioteka standardowa. Skrypty z `ldek-fabryka`
(`verify_source.py`, `zest_builder.py`, `apply_plan.py`, `blind_review.py`,
`registry.py`) dalej obowiązują — ten pakiet je uzupełnia, nie zastępuje.

---

## 1. Instalacja (raz)

```bash
# obok istniejącej fabryki
cp -r 04-fabryka-ufo3 ~/fabryka/ufo3
cd ~/fabryka/ufo3 && bash testy/run_tests.sh      # musi skończyć się „WSZYSTKO OK”
```

W repo aplikacji (`kursnaldek`) skrypty wsadowe już są: `scripts/apply-blocks.mjs`,
`scripts/rollback-blocks.mjs`, `scripts/parse-standard-v1.ts`. Wsad v3 wymaga, żeby
baza znała `version: 3` — to krok **U1** z `../03-UNIFIKACJA-SZABLONY.md`. Dopóki
U1 nie wejdzie na branch `ufo-staging`, `apply-blocks.mjs` odrzuci v3 jako `invalid_blocks`.

---

## 2. Format batch.txt (fabryka 3.0)

Nagłówki, `PYTANIE`, opcje i `KLUCZ` jak w dotychczasowym formacie fabryki.
Pole `WYJAŚNIENIE:` z prozą znika; w jego miejsce wchodzą pola UFO.

### SBA

```
KLUCZ: a

ZASADA: jedna linia, ≤ 140 znaków
WYJAŚNIENIE:
Akapit 1 — granica decyzji: dane z trzonu → kryterium → decyzja.

Akapit 2 — mechanizm ze strzałkami.
PIVOT: d | kryterium, które odcina d od klucza
DLACZEGO-NIE:
b: jedno zdanie, co pasuje i co przeważa za kluczem
c: …
d: …
e: …
PUŁAPKA: heurystyka przenośna, celowana w pivot (opcjonalnie)
KONTRAST:
| Cecha | X | Y |
|---|---|---|
| … | … | … |

PROJEKT:
dowód: [s.142] "…"
```

### Zestaw stwierdzeń (`statement_set`)

Stwierdzenia stoją w `PYTANIE` jako `1) …`, `2) …`. Opcje to zestawy numerów
(`2, 4 i 5`, `tylko 1`, `wszystkie wymienione`) — buduj je `zest_builder.py`.

```
ZASADA: …
STWIERDZENIA:
1 | F | etykieta ≤ 60 znaków | uzasadnienie dokładnie elementu, który przesądza | korekta: jak brzmi prawda
2 | P | etykieta | uzasadnienie
PIVOT: 5 | kryterium
PUŁAPKA: …
```

`P`/`F` (albo `prawda`/`fałsz`). Korekta obowiązkowa dla `F`, zakazana dla `P`.
`optionStatements` liczy builder z tekstu opcji — nigdy nie wpisuj ich ręcznie.

---

## 3. Przepływ: nowy batch od zera

```bash
# 0–4: jak w ldek-fabryka (plan, claims, konstrukty, dystraktory, proza, PROJEKT)
python3 ../ldek-fabryka/scripts/apply_plan.py batch.txt          # rozkład kluczy (SBA) — PRZED polami UFO
python3 ../ldek-fabryka/scripts/verify_source.py batch.txt --source material.txt
# 5: pola UFO 3.0 — prompty/PISARZ-NOWE-PYTANIA.md (litery już ostateczne)
python3 scripts/ufo3_build.py build batch.txt --out-prefix out/batch
python3 scripts/ufo3_audit.py out/batch.full.jsonl --report out/batch.audyt.md
#   FAIL → napraw w batch.txt, przebuduj, audytuj ponownie
#   WARN → popraw albo uzasadnij w PROJEKT (uwaga: E05 …)
# 8: ślepa recenzja — prompty/RECENZJA-SLEPA.md w osobnym oknie
# SQL treści pytań — ldek-eksport z explanation = '' i is_active = false,
#   potem wsad bloków (trigger wyrenderuje explanation), potem
#   UPDATE questions SET is_active = true WHERE id IN (…) — pytanie nigdy nie jest
#   widoczne bez wyjaśnienia
node ../kursnaldek/scripts/apply-blocks.mjs out/batch.apply.jsonl --source writer            # dry-run na stagingu
node ../kursnaldek/scripts/apply-blocks.mjs out/batch.apply.jsonl --source writer --apply    # po bramce
```

Kolejność jest ważna: `apply_plan.py` permutuje opcje i przenosi tylko etykiety
`A:`–`E:` w PROJEKT. Pola `DLACZEGO-NIE` i `PIVOT` odwołują się do liter, więc
piszesz je **po** permutacji. Jeśli musisz permutować później, przepisz litery
w obu polach ręcznie i przebuduj — audyt (C02/C05) złapie rozjazd tylko wtedy,
gdy brakuje komentarza, nie gdy komentarz trafił pod złą literę.

## 4. Przepływ: przepisanie istniejących wyjaśnień

### 4.1 Eksport z bazy (SQL Editor albo MCP, tylko odczyt)

```sql
-- partia: 50 pytań z jednego tematu, najpierw żywe (D9)
select json_build_object(
  'id', q.id, 'topic_id', q.topic_id, 'text', q.text, 'options', q.options,
  'correct_option_id', q.correct_option_id,
  'explanation_blocks', q.explanation_blocks,
  'explanation', coalesce(q.explanation_legacy, q.explanation)
)::text as row
from questions q
where q.topic_id = 'CHS-10' and q.is_active
order by q.id
limit 50;
```

Zapisz kolumnę `row` jako `partia.jsonl` (jedna linia = jeden obiekt).

### 4.2 Eksport do batch.txt i przepisanie

```bash
python3 scripts/ufo3_build.py export partia.jsonl --out partia.txt
# partia.txt ma pola UFO wypełnione z v2 (jeśli były) i znaczniki TODO
# pisarz: prompty/PRZEPISYWACZ-BAZA.md (bloki v2) albo prompty/KONWERTER-LEGACY.md (sama proza)
# TODO zostawione w partii: PIVOT/STWIERDZENIA → błąd buildu, tekst → FAIL T9 w audycie
python3 scripts/ufo3_build.py build partia.txt --out-prefix out/partia --source converter
python3 scripts/ufo3_audit.py out/partia.full.jsonl --report out/partia.audyt.md
```

Eksport sam rozpoznaje pytania zestawieniowe (stwierdzenia `1)` w trzonie + opcje
będące zestawami) i z bloków v2.2 (`**n) skrót — prawda.** …`) wyciąga etykiety
i uzasadnienia. Brakujące `correction` i `PIVOT` zostają jako TODO.

### 4.3 Konwerter nie może uzupełnić

Jeśli proza nie daje materiału na `PIVOT`, któryś `DLACZEGO-NIE` albo `correction`,
konwerter zostawia `TODO` i dopisuje w PROJEKT `do-uzupełnienia: …`. Takie pozycje
nie idą do buildu jako v3. Zbierasz je do pliku `DO-UZUPELNIENIA-<temat>.txt`
i przepuszczasz przez pisarza ze źródłem (strumień E).

---

## 5. Bramki — kiedy partia może iść na staging

| Bramka | Warunek |
|---|---|
| Kontrakt | `ufo3_audit.py` → 0 FAIL |
| Redakcja | WARN poprawione albo uzasadnione w PROJEKT; dla strumieni A i E `--strict` |
| Źródło | `verify_source.py` 0 błędów (nowe fakty tylko z cytatem) |
| Ślepa recenzja | 100% dla A i E, 10% losowo dla C i D; każdy zarzut „pivot ≠ najsilniejszy dystraktor” → poprawka |
| Klinika | liczby, progi i kierunki zależności sprawdzone (lista z raportu: każda liczba w blokach) |
| Staging | `apply-blocks.mjs` dry-run bez `rejected`, potem `--apply`, 10 pytań obejrzanych w apce na 390 px |

Na prod partia idzie dopiero po obejrzeniu na stagingu. Rollback zawsze możliwy:
`rollback-blocks.mjs --from-report …` (legacy zachowane w `explanation_legacy`).

---

## 6. Pętla danych (po wsadzie)

Co tydzień:

```sql
-- pytania v3, w których najczęściej klikany dystraktor ≠ pivot (≥ 50 pierwszych prób)
select q.id, q.explanation_blocks->'pivot'->>'option' as pivot, s.option_id as top_wrong,
       s.pct_of_wrong_first
from questions q
join lateral (
  select option_id, pct_of_wrong_first, n_first_total from distractor_stats_90d d
  where d.question_id = q.id and d.option_id <> q.correct_option_id
  order by pct_of_wrong_first desc nulls last limit 1
) s on true
where q.explanation_blocks->>'version' = '3'
  and q.explanation_blocks->>'questionType' = 'single_best_answer'
  and s.n_first_total >= 50
  and s.option_id <> q.explanation_blocks->'pivot'->>'option';
```

Wynik → partia do przepisania (pisarz zmienia `PIVOT`, akapit 1 i Pułapkę).
Martwe dystraktory (< 3% pierwszych prób) → kolejka wymiany opcji w fabryce.

---

## 7. Testy

```bash
bash testy/run_tests.sh
```

Sprawdza: szablony, że wzorce przechodzą `--strict`, że prawdziwe bloki 2.x
z prod są łapane (C07 redundancja, T4 meta-odwołanie, T6 „Usuń/dodaj”, brak pivot),
że eksport v2.2 daje poprawne `STWIERDZENIA`. Każda zmiana regexów albo progów
→ najpierw test, potem zmiana. Ten sam zestaw przypadków ma przejść port w Zod
(`features/shared/lib/ufo/schemaV3.spec.ts`) i w SQL (`scripts/tests/ufo3_valid.sql`) — krok U1.
