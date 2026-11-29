# Cursor Composer Prompt — Schema & Content Fixes

Wykonaj po kolei. Każdy krok = osobny commit.

---

## Krok 1: Nowa tabela `saved_questions` + migracja SQL

Utwórz plik `scripts/saved-questions-schema.sql`:

```sql
-- Zapisane pytania (zakładki użytkownika)
CREATE TABLE IF NOT EXISTS saved_questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  question_id TEXT NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  note TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (user_id, question_id)
);

CREATE INDEX IF NOT EXISTS idx_saved_questions_user
  ON saved_questions (user_id, created_at DESC);

ALTER TABLE saved_questions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users own saved_questions SELECT"
  ON saved_questions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users own saved_questions INSERT"
  ON saved_questions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users own saved_questions DELETE"
  ON saved_questions FOR DELETE USING (auth.uid() = user_id);
```

Dodaj też ten blok na końcu `supabase-schema.sql` (przed komentarzem końcowym, jeśli jest).

Commit: `feat: add saved_questions table schema`

---

## Krok 2: Server action do zapisu/usuwania zakładek

Utwórz `features/session/api/toggleBookmark.ts`:

```ts
"use server";

import { createClient } from "@/lib/supabase/server";

type ToggleBookmarkResult =
  | { ok: true; saved: boolean }
  | { ok: false; message: string };

export async function toggleBookmark(
  questionId: string,
): Promise<ToggleBookmarkResult> {
  const supabase = await createClient();
  const {
    data: { user },
    error: authErr,
  } = await supabase.auth.getUser();

  if (authErr || !user) {
    return { ok: false, message: "Musisz być zalogowany." };
  }

  // Check if already saved
  const { data: existing } = await supabase
    .from("saved_questions")
    .select("id")
    .eq("user_id", user.id)
    .eq("question_id", questionId)
    .maybeSingle();

  if (existing) {
    // Remove bookmark
    const { error } = await supabase
      .from("saved_questions")
      .delete()
      .eq("id", existing.id);
    if (error) return { ok: false, message: "Nie udało się usunąć zakładki." };
    return { ok: true, saved: false };
  }

  // Add bookmark
  const { error } = await supabase
    .from("saved_questions")
    .insert({ user_id: user.id, question_id: questionId });
  if (error) return { ok: false, message: "Nie udało się zapisać pytania." };
  return { ok: true, saved: true };
}
```

Utwórz `features/session/api/isQuestionSaved.ts`:

```ts
"use server";

import { createClient } from "@/lib/supabase/server";

export async function isQuestionSaved(questionId: string): Promise<boolean> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return false;

  const { data } = await supabase
    .from("saved_questions")
    .select("id")
    .eq("user_id", user.id)
    .eq("question_id", questionId)
    .maybeSingle();

  return Boolean(data);
}
```

Commit: `feat: add toggleBookmark and isQuestionSaved server actions`

---

## Krok 3: Podłącz "Zapisz" w `SessionQuestionActions.tsx`

Zamień placeholder "Funkcja notatek wkrótce!" na prawdziwy toggle.

W pliku `features/session/components/SessionQuestionActions.tsx`:

1. Dodaj import: `import { toggleBookmark } from "@/features/session/api/toggleBookmark";`
2. Zmień state:
   - Zamień `const [bookmarkToast, setBookmarkToast] = useState(false);` na `const [saved, setSaved] = useState(false);` i `const [saving, setSaving] = useState(false);`
3. Zamień `handleBookmark` na:
```ts
const handleBookmark = useCallback(async () => {
  if (saving) return;
  setSaving(true);
  const res = await toggleBookmark(questionId);
  if (res.ok) setSaved(res.saved);
  setSaving(false);
}, [questionId, saving]);
```
4. Zamień tekst buttona z `{bookmarkToast ? "Funkcja notatek wkrótce!" : "Zapisz"}` na `{saved ? "Zapisano ✓" : "Zapisz"}`
5. Jeśli `saved` jest true, dodaj wizualny indicator — zmień kolor ikony Bookmark na `text-brand-gold` zamiast domyślnego.
6. Dodaj `useEffect` resetujący `saved` do `false` gdy `questionId` się zmienia.
7. Dodaj sprawdzenie aktualnego stanu na mount — import `isQuestionSaved` i wywołaj w `useEffect` z `questionId` jako dependency, ustaw `setSaved` na wynik.

Nie zmieniaj nic w Dyskusja ani Zgłoś błąd. Nie ruszaj stylów pozostałych buttonów.

Commit: `feat: wire up bookmark toggle in SessionQuestionActions`

---

## Krok 4: Przebuduj tabelę `subjects` — pełne curriculum

Utwórz plik `scripts/seed-subjects-curriculum.sql`. Ten skrypt:
1. Najpierw usuwa WSZYSTKIE istniejące wpisy z `subjects` (i kaskadowo z `topics` i `questions`)
2. Wstawia pełne curriculum z poniższej listy

**WAŻNE**: Przedmioty o tej samej nazwie na różnych kierunkach muszą mieć OSOBNE ID, bo pytania będą do nich przypisane niezależnie.

Konwencja ID: `{kierunek}-{skrot}` np. `stoma-anatomia`, `lek-anatomia`.

```sql
-- ============================================
-- PEŁNE CURRICULUM — Kurs na LDEK
-- UWAGA: kasuje istniejące subjects + kaskadowo topics/questions!
-- ============================================

-- Wyczyść
DELETE FROM subjects;

-- ============================================
-- STOMATOLOGIA (track = 'stomatologia', product = 'knnp')
-- ============================================

-- Rok 1
INSERT INTO subjects (id, name, short_name, icon_name, year, track, product, display_order) VALUES
  ('stoma-anatomia',     'Anatomia',                  'Anatomia',      'bone',           1, 'stomatologia', 'knnp', 1),
  ('stoma-angielski',    'Język angielski medyczny',   'Angielski',     'languages',      1, 'stomatologia', 'knnp', 2),
  ('stoma-histologia',   'Histologia i embriologia',  'Histologia',    'microscope',     1, 'stomatologia', 'knnp', 3),
  ('stoma-biofizyka',    'Biofizyka',                 'Biofizyka',     'zap',            1, 'stomatologia', 'knnp', 4),
  ('stoma-biologia',     'Biologia z genetyką',       'Biologia',      'dna',            1, 'stomatologia', 'knnp', 5),
  ('stoma-chemia',       'Chemia medyczna',           'Chemia',        'flask-conical',  1, 'stomatologia', 'knnp', 6);

-- Rok 2
INSERT INTO subjects (id, name, short_name, icon_name, year, track, product, display_order) VALUES
  ('stoma-patologia',    'Patomorfologia',            'Patologia',     'scan',           2, 'stomatologia', 'knnp', 7),
  ('stoma-osce',         'OSCE',                      'OSCE',          'clipboard-check', 2, 'stomatologia', 'knnp', 8),
  ('stoma-biochemia',    'Biochemia',                 'Biochemia',     'flask-round',    2, 'stomatologia', 'knnp', 9),
  ('stoma-fizjologia',   'Fizjologia',                'Fizjologia',    'heart-pulse',    2, 'stomatologia', 'knnp', 10),
  ('stoma-mikrobio',     'Mikrobiologia',             'Mikrobiologia', 'bug',            2, 'stomatologia', 'knnp', 11),
  ('stoma-mikrobio-ju',  'Mikrobiologia jamy ustnej', 'Mikro JU',      'microscope',     2, 'stomatologia', 'knnp', 12);

-- Rok 3
INSERT INTO subjects (id, name, short_name, icon_name, year, track, product, display_order) VALUES
  ('stoma-pediatria',    'Pediatria',                 'Pediatria',     'baby',           3, 'stomatologia', 'knnp', 13),
  ('stoma-chirurgia',    'Chirurgia',                 'Chirurgia',     'scissors',       3, 'stomatologia', 'knnp', 14),
  ('stoma-farmakologia', 'Farmakologia',              'Farmakologia',  'pill',           3, 'stomatologia', 'knnp', 15);

-- ============================================
-- LEKARSKI (track = 'lekarski', product = 'knnp')
-- ============================================

-- Rok 1
INSERT INTO subjects (id, name, short_name, icon_name, year, track, product, display_order) VALUES
  ('lek-anatomia',       'Anatomia',                  'Anatomia',      'bone',           1, 'lekarski', 'knnp', 1),
  ('lek-biofizyka',      'Biofizyka',                 'Biofizyka',     'zap',            1, 'lekarski', 'knnp', 2),
  ('lek-histologia',     'Histologia i embriologia',  'Histologia',    'microscope',     1, 'lekarski', 'knnp', 3),
  ('lek-biologia-mol',   'Biologia molekularna',      'Bio. mol.',     'dna',            1, 'lekarski', 'knnp', 4);

-- Rok 2
INSERT INTO subjects (id, name, short_name, icon_name, year, track, product, display_order) VALUES
  ('lek-biochemia',      'Biochemia',                 'Biochemia',     'flask-round',    2, 'lekarski', 'knnp', 5),
  ('lek-fizjologia',     'Fizjologia',                'Fizjologia',    'heart-pulse',    2, 'lekarski', 'knnp', 6),
  ('lek-angielski',      'Język angielski medyczny',  'Angielski',     'languages',      2, 'lekarski', 'knnp', 7),
  ('lek-immunologia',    'Immunologia',               'Immunologia',   'shield',         2, 'lekarski', 'knnp', 8);

-- Rok 3
INSERT INTO subjects (id, name, short_name, icon_name, year, track, product, display_order) VALUES
  ('lek-patofizjologia', 'Patofizjologia',            'Patofizjo.',    'activity',       3, 'lekarski', 'knnp', 9),
  ('lek-farmakologia',   'Farmakologia',              'Farmakologia',  'pill',           3, 'lekarski', 'knnp', 10),
  ('lek-mikrobio',       'Mikrobiologia',             'Mikrobiologia', 'bug',            3, 'lekarski', 'knnp', 11);
```

**NIE modyfikuj** `supabase-schema.sql` — ten skrypt jest standalone migracja. Dodaj komentarz na górze: `-- UWAGA: ten skrypt kasuje istniejące subjects! Uruchom PRZED seed-content.sql`.

Commit: `feat: add full curriculum seed for stomatologia + lekarski`

---

## Krok 5: Zaktualizuj `seed-content.sql` — nowe subject ID

W `scripts/seed-content.sql`, zmień wszystkie referencje do starych ID:
- `'biochemia'` → `'stoma-biochemia'`
- `'anatomia'` → `'stoma-anatomia'`

Dotyczy to `INSERT INTO topics (...) VALUES` — kolumna `subject_id`.

Nie zmieniaj ID samych topiców (BIO-AA, BIO-ENZ itd.) ani pytań — tylko `subject_id` w topicach.

Commit: `fix: update seed-content.sql to use new subject IDs`

---

## Krok 6: Zaktualizuj `seed-all.sh`

Dodaj nowy skrypt do `scripts/seed-all.sh`, **przed** `seed-content.sql`:

```bash
echo "▸ Seeding curriculum subjects..."
psql "$DB_URL" -f scripts/seed-subjects-curriculum.sql
```

Commit: `chore: add curriculum seed to seed-all.sh`

---

## Krok 7: Nota o profilaktyce → pedodoncji (manual SQL)

Utwórz plik `scripts/fix-profilaktyka-to-pedodoncja.sql`:

```sql
-- Ręczna korekta: temat "Profilaktyka" powinien być przypisany
-- do stacji/przedmiotu OSCE Pedodoncja, nie do osobnej stacji.
-- Dostosuj topic_id i subject_id do faktycznych wartości w Twojej bazie.

-- Przykład:
-- UPDATE topics SET subject_id = 'stoma-osce' WHERE id = '<id-profilaktyki>';
-- Lub jeśli to kwestia nazwy stacji OSCE:
-- UPDATE subjects SET name = 'Pedodoncja' WHERE id = '<id-stacji-profilaktyka>';

-- WAŻNE: sprawdź faktyczne ID w bazie przed uruchomieniem!
-- SELECT id, name, subject_id FROM topics WHERE name ILIKE '%profilaktyka%';
-- SELECT id, name FROM subjects WHERE name ILIKE '%profilaktyka%';
```

Commit: `chore: add profilaktyka→pedodoncja fix template`

---

## Krok 8: Dodaj track `lekarski` do profilu i UI

W pliku `features/subjects/server/loadKnnpSubjects.ts` (lub gdziekolwiek filtrowane są przedmioty po `track`):

Sprawdź czy filtrowanie uwzględnia profil użytkownika (`profiles.current_track`). Jeśli jest hardcoded na `'stomatologia'`, zmień na dynamiczne pobieranie z profilu:

```ts
const profile = await getProfileByUserId(user.id);
const track = profile?.current_track ?? 'stomatologia';
```

I użyj `track` w query `.eq('track', track)`.

Nie zmieniaj niczego innego. Jeśli filtrowanie jest już dynamiczne — skip this step.

Commit: `fix: use dynamic track from profile for subject filtering`

---

Po zakończeniu wylistuj commity.
