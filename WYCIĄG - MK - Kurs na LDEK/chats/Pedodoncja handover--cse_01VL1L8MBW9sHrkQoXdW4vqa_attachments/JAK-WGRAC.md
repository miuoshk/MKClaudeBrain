# Jak wgrać 1060 pytań pedodoncji

Komplet waży 1,4 MB, a edytor SQL w Supabase odmawia przy dużych zapytaniach.
Dlatego masz cztery warianty tego samego wsadu — wybierz jeden.

---

## Krok 0 (zawsze) — sprawdź schemat i czy tematy są puste

```sql
-- 1. Jakie kolumny NOT NULL bez defaultu czyhają w questions
SELECT column_name, data_type, is_nullable, column_default
  FROM information_schema.columns
 WHERE table_schema = 'public' AND table_name = 'questions'
   AND is_nullable = 'NO'
 ORDER BY ordinal_position;

-- 2. Czy tematy PED-% istnieją i czy są puste
SELECT t.id, t.name, t.question_count,
       (SELECT COUNT(*) FROM public.questions q WHERE q.topic_id = t.id) AS realnie
  FROM public.topics t
 WHERE t.id LIKE 'PED-%'
 ORDER BY t.display_order;
```

**Jeśli w punkcie 1 jest `reserve_bucket`** → bierz wariant **z-bucket**.
Jeśli go nie ma albo dostał default → wariant **bez-bucket**.
Jeśli pojawi się jakaś INNA kolumna `NOT NULL` bez defaultu → daj znać, dopiszę łatkę.

**Jeśli w punkcie 2 kolumna `realnie` nie jest zerem** → zatrzymaj się i napisz. ID w tym
wsadzie są przypisane na sztywno `ped-NN-001…`, więc przy niepustym temacie nadpisałyby
istniejące pytania (przez `ON CONFLICT DO UPDATE`).

---

## Wariant A — psql, jedna komenda (najprościej, jeśli masz terminal)

Connection string: Supabase → Project Settings → Database → Connection string → URI.

```bash
psql "postgresql://postgres:HASŁO@db.XXXX.supabase.co:5432/postgres" \
  -v ON_ERROR_STOP=1 \
  -f PEDODONCJA-KOMPLET-z-bucket.sql
```

`ON_ERROR_STOP=1` przerwie na pierwszym błędzie zamiast lecieć dalej. Każdy temat jest
w osobnej transakcji, więc ewentualna wywrotka cofa tylko ten jeden temat.

## Wariant B — Supabase CLI

```bash
supabase db execute --file PEDODONCJA-KOMPLET-z-bucket.sql
```

## Wariant C — edytor SQL, 19 wklejek (po jednym temacie)

Katalog `per-temat/` (albo `per-temat-bez-bucket/`). Pliki od 9 KB do 149 KB.
Wklejaj po kolei `ped01.sql` → `ped19.sql`. Jeśli edytor zaprotestuje przy największych
(ped07, ped08, ped09, ped10, ped12, ped13, ped17) — dla tych użyj wariantu D.

## Wariant D — edytor SQL, 40 wklejek (kawałki po ≤50 KB)

Katalog `kawalki/` (albo `kawalki-bez-bucket/`). Największy plik ma 50 KB, więc przejdzie
na pewno. Kolejność alfabetyczna jest prawidłowa:

```
ped01.sql, ped02.sql, ped03.sql, ped04.sql, ped05.sql,
ped06-cz1.sql … ped06-cz3.sql,
ped07-cz1.sql … ped07-cz4.sql,
...
ped19.sql
```

Części jednego tematu **muszą** iść po kolei tylko dlatego, że `UPDATE question_count`
siedzi w ostatniej części. Same `INSERT`-y są od siebie niezależne.

---

## Co ten wsad robi

- **ID deterministyczne**: `ped-01-001` … `ped-19-011`. Nie zależą od stanu bazy.
- **Idempotentny**: `ON CONFLICT (id) DO UPDATE` nadpisuje treść, opcje, klucz i wyjaśnienie.
  Możesz puścić ten sam plik dwa razy — nie zrobi duplikatów.
- **Transakcyjny**: każdy plik ma własne `BEGIN` … `COMMIT`.
- **Bez `DELETE`, `DROP`, `TRUNCATE`, `ALTER`** — sprawdzone skryptem na wszystkich 118 plikach.
- Każdy temat kończy się `UPDATE public.topics SET question_count`.

## Kontrola po wgraniu

```sql
SELECT topic_id, COUNT(*) AS pytan,
       COUNT(*) FILTER (WHERE jsonb_array_length(options) <> 5) AS zle_opcje,
       COUNT(*) FILTER (WHERE correct_option_id NOT IN ('a','b','c','d','e')) AS zle_klucze
  FROM public.questions
 WHERE topic_id LIKE 'PED-%'
 GROUP BY topic_id
 ORDER BY topic_id;
```

Oczekiwane liczby: 32 · 23 · 18 · 23 · 11 · 76 · 109 · 101 · 96 · 108 · 49 · 97 · 117 · 40 · 5 · 31 · 80 · 33 · 11 = **1060**, a obie kolumny kontrolne wszędzie na zerze.
