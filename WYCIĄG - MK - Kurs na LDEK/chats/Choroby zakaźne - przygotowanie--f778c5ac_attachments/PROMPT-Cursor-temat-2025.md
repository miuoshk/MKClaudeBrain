# Prompt dla Cursora — widok tematu "2025" (biofizyka, filtr po theme_label)

## Kontekst danych (fakt, nie do zmiany)
W bazie Supabase wgrano 70 pytań biofizyki z egzaminu 2025. Każde ma:
- `subject_id = biofizyka` (kanon shared)
- `topic_id` ∈ jeden z 10 działów merytorycznych (BIOF-C1..W5) — pytania SĄ rozdane tematycznie
- **`theme_label = '2025'`** ← to jest znacznik rocznika, wspólny dla wszystkich 70
- `batch_label = 'e_biof_2025/1'`

Cel: na liście tematów biofizyki (widocznej dla studenta) ma pojawić się DODATKOWA pozycja "2025", która po wejściu uruchamia sesję ze wszystkich 70 pytań z `theme_label='2025'`. Pytania mają jednocześnie pozostać w swoich działach merytorycznych (Bioreologia itd.) — to NIE przeniesienie, tylko drugi, równoległy widok.

## Zadanie — NAJPIERW zbadaj, potem implementuj

### Krok 1 — rozpoznanie (zrób to zanim cokolwiek napiszesz)
Przejrzyj kod i odpowiedz sobie (wypisz mi w odpowiedzi):
1. Jak budowana jest lista tematów dla przedmiotu? Skąd front bierze `topics` — query do Supabase w jakim pliku/hooku? (szukaj: `topics`, `topic_id`, `getTopics`, `useTopics`, `resolveCatalogSubjectId`, `sharedSubjects`)
2. Jak definiowana jest sesja nauki dla tematu — po jakim polu filtruje pytania? (szukaj: `session`, `startSession`, `questions where topic_id`)
3. Czy `theme_label` jest gdziekolwiek już używane w kodzie? (grep `theme_label`)
4. Czy lista tematów to wyłącznie wiersze z tabeli `topics`, czy front może dokładać pozycje wirtualne (computed/derived)?

### Krok 2 — zaproponuj podejście (wybierz najmniej inwazyjne, pasujące do istniejących wzorców)
Dwie typowe drogi — wybierz tę zgodną z architekturą, którą zobaczysz:

**Opcja A — temat wirtualny (preferowana, jeśli lista tematów jest budowana w kodzie):**
- Dołóż do listy tematów biofizyki syntetyczną pozycję `{ id: 'BIOF-THEME-2025', name: '2025', isVirtual: true }`.
- Sesja dla tej pozycji filtruje pytania po `theme_label = '2025'` (a nie po `topic_id`).
- Nie tworzysz wiersza w tabeli `topics`.

**Opcja B — realny wiersz topics + filtr sesji (jeśli architektura wymaga wierszy w DB):**
- NIE twórz zwykłego topiku, bo pytania mają już swoje `topic_id` i nie chcemy ich przenosić.
- Zamiast tego rozszerz logikę sesji tak, by temat oznaczony jako "rocznikowy" filtrował po `theme_label`. Jeśli to wymaga kolumny znacznikowej w `topics` (np. `theme_filter text`), zaproponuj migrację.

W obu przypadkach licznik pytań w pozycji "2025" = `COUNT(*) WHERE subject_id='biofizyka' AND theme_label='2025'` (czyli 70).

### Krok 3 — implementacja
- Zaimplementuj wybraną opcję.
- Pozycja "2025" ma się pokazać na liście tematów biofizyki na STOMA i LEK (przedmiot jest shared — sprawdź `stoma-biofizyka` / `lek-biofizyka` powłoki).
- Wejście w "2025" → sesja z 70 pytaniami (po `theme_label`), z poprawnym licznikiem.
- Nie ruszaj `topic_id` istniejących pytań — pozostają w działach merytorycznych.

## Weryfikacja
- Lista tematów biofizyki pokazuje 10 działów merytorycznych + pozycję "2025" z licznikiem 70.
- Sesja "2025" serwuje pytania z `theme_label='2025'`.
- Te same pytania nadal są dostępne przez swoje działy (np. prawo Ficka w Bioreologii).
- Po `npm run build` / `tsc --noEmit` brak błędów.

## Uwaga na przyszłość
Jeśli to zadziała, kolejne roczniki (2024, 2026) dodaje się tym samym mechanizmem — pytania dostają `theme_label='2024'` itd., a widok rocznika filtruje po tym polu. Zaprojektuj rozwiązanie tak, by dało się je uogólnić na dowolny `theme_label`, nie hardkoduj samego "2025".
