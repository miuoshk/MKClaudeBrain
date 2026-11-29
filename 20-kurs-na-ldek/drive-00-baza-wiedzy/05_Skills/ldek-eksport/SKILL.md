---
name: ldek-eksport
description: Audytuje technicznie batch pytań i konwertuje go na SQL dla Supabase (Kurs na LDEK / Zenit Labs) albo na inny format wyjściowy. Użyj ZAWSZE, gdy użytkownik ma gotowe pytania (w TXT, JSON, wklejone w czacie albo z fabryki pytań) i chce z nich SQL, INSERT-y, wsad do bazy, eksport do Supabase, albo prosi o sprawdzenie/audyt istniejącego batcha pod kątem technicznym. Użyj też przy migracji pytań z innego formatu, konwersji plików od zewnętrznych autorów i przy pytaniach o zgodność ze schematem bazy. Generuje SQL zgodny z konwencjami projektu — małe litery a–e, self-numbering ID, ON CONFLICT, UPDATE question_count.
---

# Etap 2: audyt techniczny i eksport

Fabryka (`ldek-fabryka`) produkuje pytania. Ten skill je **sprawdza technicznie**
i **zamienia na SQL**, który bezpiecznie wejdzie do produkcyjnej bazy.

Rozdzielenie jest celowe. Generowanie to praca twórcza, eksport to praca
deterministyczna. Mieszanie ich kończy się tym, że model „poprawia" SQL w locie i
psuje bazę.

**Nigdy nie pisz SQL-a ręcznie.** Zawsze przez skrypt. Ręcznie pisany INSERT z
polskimi znakami, apostrofami i JSONB-em to zaproszenie do awarii.

## Przepływ

```
batch (.txt / .json / wklejka)
   → walidacja techniczna      scripts/validate.py
   → naprawa błędów            (ręcznie, w źródle — nie w SQL-u)
   → generacja SQL             scripts/to_sql.py
   → weryfikacja wyjścia       (przeczytaj, sprawdź licznik)
   → oddanie pliku .sql
```

### 1. Wczytaj i zwaliduj

```bash
python3 scripts/validate.py batch.txt --topic-id ORTO-03
```

Skrypt sprawdza to, co rozwala bazę albo frontend:

- kompletność bloków i pól
- klucz małą literą, w zakresie `a`–`e`
- dokładnie pięć opcji
- znaki łamiące JSONB (proste cudzysłowy `"`), znaki sterujące
- kolizje z dollar-quotingiem (`$E$` przy treści z LaTeX-em)
- odwołania do liter w wyjaśnieniach
- duplikaty ID i duplikaty treści
- puste opcje, puste wyjaśnienia

**Napraw błędy w pliku źródłowym, nie w wygenerowanym SQL-u.** Jeśli naprawisz w
SQL-u, przy następnej regeneracji błąd wróci.

### 2. Wygeneruj SQL

```bash
python3 scripts/to_sql.py batch.txt \
  --topic-id ORTO-03 \
  --id-prefix ORTO \
  --output /mnt/user-data/outputs/orto_batch_01.sql
```

Skrypt sam dobiera bezpieczny tag dollar-quotingu i sam numeruje ID przez CTE.

### 2a. Batch UFO 3.0 — bloki wyjaśnień (obowiązkowe, gdy batch ma pola UFO)

Batch z fabryki v4 ma zamiast prozy pola `WYJAŚNIENIE`, `ZASADA`, `PIVOT`,
`DLACZEGO-NIE` / `STWIERDZENIA`, `PUŁAPKA`, `KONTRAST`. Rozpoznasz go po
liniach `ZASADA:` i `PIVOT:`. Taki batch **nie może** wejść do bazy samym
`to_sql.py`: kolumna `explanation` dostałaby surowy zrzut pól, a pytanie nie
miałoby bloków v3. Ścieżka:

```bash
python3 scripts/ufo3_build.py build batch.txt --out-prefix out/batch --source writer
python3 scripts/ufo3_audit.py out/batch.full.jsonl        # 0 FAIL, inaczej STOP
python3 scripts/validate.py batch.txt --topic-id CHS-10
python3 scripts/to_sql.py batch.txt --schema ldew --topic-id CHS-10 --id-prefix chs \
  --batch-label <etykieta> --output /mnt/user-data/outputs/batch.sql
python3 scripts/ufo3_sql.py batch.txt out/batch.full.jsonl /mnt/user-data/outputs/batch.sql --source writer
```

- `--schema ldew` jest obowiązkowe: baza kursnaldek ma kolumnę `text` i opcje
  jako tablicę `{id, text}`, a kontrakt v3 w bazie sprawdza bloki właśnie wobec
  tej tablicy.
- `ufo3_sql.py` wstawia przed końcowym `COMMIT` po jednym bloku `DO` na pytanie:
  `UPDATE … SET explanation_blocks = …` dopasowany po `topic_id` + treść trzonu
  (ten sam literał, który wstawił INSERT) i `explanation_blocks IS NULL`. Każdy
  UPDATE musi trafić dokładnie 1 wiersz, inaczej `RAISE` i cały batch się
  wycofuje. Trigger w bazie renderuje `explanation` z bloków, constraint odrzuca
  bloki niezgodne z kontraktem v3 i wtedy też wycofuje się całość. Pytanie nigdy
  nie jest widoczne bez wyjaśnienia v3.
- `explanation_legacy` dostaje `''` (nie ma starego wyjaśnienia), `blocks_status`
  ustawia trigger na `draft`.
- Ścieżka przetestowana na stagingu 2026-10-09 (SBA i zestaw, w transakcji
  z wycofaniem): bloki v3, `explanation` zgodne z renderem, `draft`/`writer`.
- Skrypty `ufo3_*.py` są w `scripts/` tego skilla (od wersji z UFO 3.0) — te same
  co w fabryce. Nie przepisuj ich z pamięci.

### 3. Sprawdź wyjście

Przeczytaj wygenerowany plik. Zweryfikuj:
- czy na końcu jest `UPDATE topics SET question_count`
- czy nie ma `DELETE`, `DROP`, `TRUNCATE`
- czy `is_active` nie jest nadpisywane w `ON CONFLICT`
- batch UFO: czy bloków `DO $ufo_do$` jest tyle, ile pytań, i czy stoją przed
  `COMMIT`

Potem oddaj plik przez `present_files`.

## Schemat docelowy

Szczegóły i uzasadnienia: **`references/schemat.md`**. Przeczytaj przed
pierwszym eksportem do nowego przedmiotu.

Skrót najważniejszego — te rzeczy psują produkcję po cichu:

| Reguła | Dlaczego |
|---|---|
| `options` JSONB z kluczami **`a`–`e`** małą literą | frontend szuka małych; wielkie = pusty render |
| `correct_option_id` to **litera**, nie pozycja | frontend tasuje opcje przy renderowaniu |
| **Zero liter w wyjaśnieniach** | po tasowaniu „odpowiedź C" staje się kłamstwem |
| **Brak kolumny `difficulty`** | usunięta ze schematu; INSERT z nią wywala się |
| **Brak kolumny `role`** w `profiles` | operacje admina idą przez `ROTA_OWNER_IDS` / `service_role_key` |
| Self-numbering ID przez CTE | nieaktywne pytania nadal zajmują ID — sztywne offsety kolidują |
| `ON CONFLICT (id) DO UPDATE` bez `is_active` | nie wskrzeszaj wyłączonych pytań |
| Każdy batch kończy `UPDATE topics SET question_count` | licznik nie aktualizuje się sam |
| Zero `DELETE` / `DROP` / `TRUNCATE` | nigdy, w żadnym batchu |

## Formaty wejściowe

**TXT fabryki** (domyślny) — bloki rozdzielone `---`, pola `ID:`, `PYTANIE:`,
`A.`–`E.`, `KLUCZ:`, `WYJAŚNIENIE:`. Blok `PROJEKT:` jest ignorowany przy
eksporcie, ale walidator go czyta. Od fabryki v4 batch ma pola UFO 3.0 →
obowiązkowo krok 2a.

**JSON** — tablica obiektów z polami `id`, `stem`, `options` (obiekt a–e),
`key`, `explanation`, opcjonalnie `topic_id`, `type`.

**Wklejka w czacie** — zapisz najpierw do pliku, potem przetwarzaj. Nie parsuj
z kontekstu „na oko"; łatwo zgubić pytanie albo znak.

**Materiał od zewnętrznego autora** (inny format, plik od współpracownika) —
napisz jednorazowy konwerter do formatu TXT fabryki, potem normalna ścieżka. Nie
rób konwersji i eksportu w jednym kroku.

## Gdy coś nie pasuje

Jeśli batch ma inny `topic_id` per pytanie, przekaż `--topic-from-field` zamiast
`--topic-id`.

Jeśli przedmiot używa renderowania markdown (np. mikrobiologia) — **nie usuwaj**
pogrubień, tabel ani notacji matematycznej. Przekaż `--preserve-markdown`.

Jeśli treść zawiera LaTeX (`$...$`, biofizyka), skrypt automatycznie przełączy
tag dollar-quotingu na `$EXPL$` / `$SUB$`, żeby uniknąć kolizji z `$E$`.

Jeśli pytanie ma `imageUrl` albo zależy od obrazu, którego nie ma — skrypt
ustawi `is_active = false` i wypisze osobny zakomentowany blok `UPDATE` do
ręcznego włączenia po dodaniu grafiki.

## Czego nie robić

- Nie edytuj wygenerowanego SQL-a ręcznie. Popraw źródło i wygeneruj ponownie.
- Nie deklaruj, że batch jest zwalidowany merytorycznie. Ten skill sprawdza
  **technikę**. Merytoryka to walidator z wiedzą dziedzinową.
- Nie eksportuj batcha, który nie przeszedł walidacji. Ostrzeżenia można
  przemyśleć, błędy trzeba naprawić.
- Nie oddawaj SQL-a z batcha UFO bez kroku 2a i nie wpisuj JSON-a bloków
  ręcznie — tylko `ufo3_build.py` + `ufo3_sql.py`.
- Nie zgaduj `topic_id`. Jeśli nie wiesz, zapytaj — źle przypisany temat to
  pytania niewidoczne dla studentów i rozjechany licznik.

