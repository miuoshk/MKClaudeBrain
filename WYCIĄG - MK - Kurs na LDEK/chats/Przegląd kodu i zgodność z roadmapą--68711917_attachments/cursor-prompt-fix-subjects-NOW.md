# POPRAW PRZEDMIOTY — nie działa nic z tego co zostało zlecone

## Co jest źle

1. W bazie NADAL są stare przedmioty bez prefiksu (`anatomia`, `biochemia` itd.) zamiast nowych (`stoma-anatomia`, `lek-biochemia`). Plik `scripts/seed-subjects-curriculum.sql` istnieje, ale **nigdy nie został odpalony** — a `supabase-schema.sql` nadal insertuje stare dane.
2. Filtrowanie po roku studenta **nie istnieje w kodzie**. `knnpCatalogCache.ts` nie filtruje po `year` — student widzi WSZYSTKIE przedmioty ze wszystkich lat.
3. Wymaganie: student 2. roku widzi **TYLKO** przedmioty z roku 2 — nie z roku 1, nie z roku 3. Tylko swój aktualny rok.

## Co musisz zrobić

### Krok 1: Zaktualizuj `supabase-schema.sql` — zamień stare INSERT na nowe

W pliku `supabase-schema.sql` znajdź blok:

```sql
INSERT INTO subjects (id, name, short_name, icon_name, year, track, product, display_order) VALUES
  ('anatomia', 'Anatomia', ...
  ...
  ('patologia', 'Patomorfologia', 'Patomorfologia', 'scan', 3, 'stomatologia', 'knnp', 10);
```

**Usuń go w całości** i wklej na jego miejsce pełne curriculum z `scripts/seed-subjects-curriculum.sql` (bez `DELETE FROM subjects;` na początku, bo schema to fresh install). Czyli wklej te 3 bloki INSERT (stoma rok 1/2/3 + lek rok 1/2/3) z tego pliku.

Commit: `fix: replace old subjects in schema with full curriculum`

---

### Krok 2: Filtruj przedmioty po roku — TYLKO aktualny rok

W `features/shared/server/knnpCatalogCache.ts`, zmień sygnaturę i dodaj filtr:

```ts
export const getCachedKnnpCatalog = cache(async (track?: string, year?: number): Promise<KnnpCatalogRows> => {
  const supabase = await createClient();
  let query = supabase
    .from("subjects")
    .select("id, name, short_name, icon_name, year, track, product, display_order")
    .eq("product", "knnp");

  if (track) {
    query = query.eq("track", track);
  }
  if (year != null) {
    query = query.eq("year", year);
  }

  const { data: subjectRows, error: se } = await query
    .order("display_order", { ascending: true });
```

Użyj `.eq("year", year)` — **NIE** `.lte("year", year)`. Student 2. roku widzi TYLKO rok 2.

---

### Krok 3: Przekaż rok z profilu do katalogu

W `features/subjects/server/loadKnnpSubjects.ts`, zmień linię:

```ts
const catalog = await getCachedKnnpCatalog(track);
```

na:

```ts
const yearFilter = profileRow?.current_year ?? 1;
const catalog = await getCachedKnnpCatalog(track, yearFilter);
```

---

### Krok 4: Sprawdź KAŻDE inne wywołanie `getCachedKnnpCatalog`

Przeszukaj cały projekt:
```
grep -rn "getCachedKnnpCatalog" features/ app/ lib/ --include="*.ts" --include="*.tsx"
```

Każde wywołanie musi przekazywać `track` i `year` z profilu użytkownika. Jeśli jakieś wywołanie jest w kontekście gdzie profil jest dostępny (np. `app/(dashboard)/layout.tsx`), dodaj tam rok. Jeśli profil nie jest dostępny — zostaw bez year (pokaże wszystko).

---

### Krok 5: Zaktualizuj `seed-content.sql` — nowe subject ID

W `scripts/seed-content.sql` zmień:
- `subject_id = 'biochemia'` → `subject_id = 'stoma-biochemia'`  
- `subject_id = 'anatomia'` → `subject_id = 'stoma-anatomia'`

Dotyczy INSERT INTO topics — kolumna `subject_id`.

---

### Krok 6: Usuń grupowanie po roku z SubjectGrid (jeśli dodane)

Skoro student widzi TYLKO swój rok, nie ma sensu grupować po roku. `SubjectGrid` powinien być flat grid jak wcześniej — bez sekcji "Rok 1", "Rok 2" itp.

Jeśli `SubjectGrid` ma grupowanie po roku — usuń je, wróć do prostego:

```tsx
export function SubjectGrid({ subjects }: SubjectGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {subjects.map((subject) => (
        <SubjectCard key={subject.id} subject={subject} />
      ))}
    </div>
  );
}
```

---

### Krok 7: Upewnij się, że `npm run build` przechodzi

Uruchom `npm run build`. Jeśli są błędy — napraw je. Wylistuj commity.

**NIE DODAWAJ** żadnych nowych features. Żadnych nowych komponentów. Napraw to co jest zepsute i nic więcej.
