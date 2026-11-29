# Schemat bazy — konwencje projektu

Baza: Supabase (PostgreSQL) · projekt Kurs na LDEK / Zenit Labs.

Te reguły są wyprowadzone z produkcji. Każda z nich powstała po jakiejś awarii.

---

## Tabela `questions`

| Kolumna | Typ | Uwagi |
|---|---|---|
| `id` | text | PK, format `PREFIX-NNN`, numerowany per temat |
| `topic_id` | text | FK do `topics`; **nie zgaduj** |
| `question_text` | text | trzon pytania |
| `options` | jsonb | klucze **`a`–`e`** małą literą |
| `correct_option_id` | text | **litera** `a`–`e`, nie pozycja |
| `explanation` | text | markdown, **bez odwołań do liter** |
| `question_type` | text | `single_choice`, `ordering`, `image_identify`, `conversion_drill` |
| `is_active` | boolean | domyślnie `true`; wyłączone pytania nadal zajmują ID |

**Kolumna `difficulty` została usunięta ze schematu.** INSERT z nią kończy się
błędem. Jeśli widzisz ją w starym skrypcie — to skrypt jest nieaktualny.

## Dlaczego małe litery

Frontend renderuje opcje po kluczach `a`–`e`. JSONB z `"A"` przechodzi walidację
bazy i nie rzuca błędu — po prostu **nic się nie wyświetla**. To najgorszy rodzaj
błędu: cichy, wykrywany dopiero przez studenta.

To samo z `correct_option_id`. Wartość `'A'` nie zmatchuje się z żadną opcją →
**każda odpowiedź jest niepoprawna**, na każdym pytaniu w batchu.

## Dlaczego zero liter w wyjaśnieniach

Frontend **tasuje kolejność opcji przy każdym renderowaniu**. To celowe —
zapobiega zapamiętywaniu pozycji zamiast treści.

Skutek: wyjaśnienie „poprawna jest odpowiedź C" jest prawdziwe wyłącznie w
momencie generowania i fałszywe u każdego studenta.

Odwołuj się do **treści**:

> ~~Odpowiedź B jest błędna, bo…~~
> **Wariant mówiący o resorpcji zewnętrznej** jest błędny, bo…

Wyjątek: pytania, w których opcje odwołują się do numerów stwierdzeń (T-ZEST,
T-OCEN). Platforma **automatycznie wyłącza tasowanie** dla takich pytań, więc
numery stwierdzeń są bezpieczne. Ale litery opcji A–E nadal nie.

## Numerowanie ID

Nie używaj sztywnych offsetów opartych o `question_count`. Nieaktywne pytania
(`is_active = false`) nadal zajmują ID, a `question_count` ich nie liczy → kolizja.

Wzorzec CTE, który działa:

```sql
WITH nastepny AS (
  SELECT COALESCE(
    MAX((regexp_match(id, '([0-9]+)$'))[1]::int), 0
  ) AS baza
  FROM questions
  WHERE topic_id = 'ORTO-03'
),
nowe AS (
  SELECT * FROM (VALUES
    (...), (...)
  ) AS t(stem, opts, key, expl, ord)
)
INSERT INTO questions (id, topic_id, question_text, options, correct_option_id, explanation, question_type, is_active)
SELECT
  'ORTO-' || LPAD((nastepny.baza + ROW_NUMBER() OVER (ORDER BY nowe.ord))::text, 3, '0'),
  'ORTO-03', nowe.stem, nowe.opts::jsonb, nowe.key, nowe.expl, 'single_choice', true
FROM nowe CROSS JOIN nastepny;
```

`ROW_NUMBER() OVER (PARTITION BY topic_id)` gdy batch obejmuje wiele tematów.

## Dollar-quoting

Wyjaśnienia zawierają apostrofy, cudzysłowy i markdown. Zamiast escapować
wszystko, użyj dollar-quotingu:

```sql
$E$Tekst z apostrofem: pacjent's… i **markdownem**.$E$
```

**Kolizja z LaTeX-em:** treść biofizyki zawiera `$E$` jako notację matematyczną
(energia). Wtedy tag `$E$` zamyka literał w złym miejscu i SQL się rozjeżdża.

Reguła: jeśli w treści batcha występuje `$` — użyj `$EXPL$` dla wyjaśnień i
`$SUB$` dla trzonów. Skrypt `to_sql.py` wykrywa to automatycznie.

W literałach cytowanych pojedynczo apostrof escapuje się jako `''`. W blokach
dollar-quotowanych apostrofy są dosłowne i nie wymagają niczego.

## Cudzysłowy w JSONB

Proste cudzysłowy (`"` U+0022) wewnątrz wartości tekstowych JSONB rozwalają
parsowanie. Normalizuj do typograficznych: `„"` (polskie) albo `""`.

Skrypt robi to automatycznie. Jeśli robisz coś ręcznie — pamiętaj.

## ON CONFLICT

```sql
ON CONFLICT (id) DO UPDATE SET
  question_text = EXCLUDED.question_text,
  options = EXCLUDED.options,
  correct_option_id = EXCLUDED.correct_option_id,
  explanation = EXCLUDED.explanation
```

**Nigdy nie dopisuj tu `is_active`.** Pytanie mogło zostać wyłączone świadomie —
błąd merytoryczny, brakująca grafika, zgłoszenie od studenta. Nadpisanie
`is_active = true` wskrzesza je bez wiedzy nikogo.

## Licznik pytań

`topics.question_count` **nie aktualizuje się sam**. Każdy batch musi kończyć się:

```sql
UPDATE topics
SET question_count = (
  SELECT COUNT(*) FROM questions
  WHERE topic_id = topics.id AND is_active = true
)
WHERE id IN ('ORTO-03');
```

Bez tego siatka przedmiotów pokazuje złe liczby, a ANTARES źle liczy pokrycie
tematu → rozjeżdża się `mastery_score` i `exam_readiness_score`.

## Zakazy bezwzględne

- Żadnego `DELETE`, `DROP`, `TRUNCATE` w batchu. Nigdy.
- Żadnego `ALTER TABLE` — migracje idą osobno.
- Żadnego ręcznego edytowania wygenerowanego SQL-a.

## Przypadki szczególne

**Pytania z obrazem** (`imageUrl` w źródle, brak pliku) → `is_active = false`
plus zakomentowany blok `UPDATE ... SET is_active = true` do odpalenia po
wgraniu grafiki.

**Przedmiot z markdown rendering** (mikrobiologia) → nie usuwaj pogrubień,
tabel ani notacji. Flaga `--preserve-markdown`.

**Wszystkie pytania NZ** (anatomia narządu żucia) trafiają do `topic_id = 'NZ-01'`
niezależnie od podtematu anatomicznego.

**Format `subject_id`**: `[przedmiot]-[rok]-[kierunek]`.
**Format `topic_id`**: prefiks przedmiotu + kod, np. `ORTO-03`, `ENDO-02`.
