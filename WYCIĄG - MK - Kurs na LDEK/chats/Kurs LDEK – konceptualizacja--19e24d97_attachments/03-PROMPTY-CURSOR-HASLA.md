# Prompty dla Cursora: moduł haseł (wszystkie przedmioty)

Stan na 13.11.2026. Repo `miuoshk/KursNaLDEK`, gałąź `main`, commit `a4c077a`.

## Zanim zaczniesz

1. Skopiuj do repo trzy rzeczy z folderu konceptu:
   - `01-HASLA-wpiecie-w-aplikacje.md` → `docs/hasla/SPEC.md`
   - `04-KONTRAKT-TRESCI-HASEL.md` → `docs/hasla/KONTRAKT.md`
   - folder `hasla/` → `content/periodontologia/hasla/PER-05/` (plik `PER-05-lista-hasel.md` zapisz jako `_lista.md`)
2. Prompty puszczaj po kolei, każdy w osobnej rozmowie i na osobnej gałęzi. Następny dopiero po przejrzeniu raportu z poprzedniego.
3. Prompty 2–6 zaczynaj od wklejenia bloku „Zasady wspólne".

Co daje który krok:

| Prompt | Wynik | Scenariusz „wpisuję GI" działa |
|---|---|---|
| 1 | raport z rekonesansu, zero zmian w kodzie | nie |
| 2 | tabele i funkcje w bazie na stagingu | nie |
| 3 | walidator i importer, 15 haseł w bazie stagingu | nie |
| 4 | strona hasła i indeks w atlasie | częściowo (wejście z atlasu) |
| 5 | wyszukiwanie w Ctrl+K | tak |
| 6 | chipy haseł w wyjaśnieniu pytania, link z notatek | tak, plus wejście z pytań |

Mockupy ekranów: canvas „Kurs na LDEK: Hasła w Atlasie, mockupy".

---

## Zasady wspólne (wklejaj na początku promptów 2–6)

````text
Pracujesz w repo Kurs na LDEK. Zanim napiszesz kod:

1. Przeczytaj AGENTS.md i przewodniki w node_modules/next/dist/docs/ dotyczące tego,
   czego dotkniesz (routing, server actions, cache). Ta wersja Next.js różni się od
   znanej Ci z treningu.
2. Przeczytaj docs/hasla/SPEC.md i docs/hasla/KONTRAKT.md. Kontrakt jest nadrzędny:
   jeśli coś w kodzie da się zrobić prościej kosztem kontraktu, zatrzymaj się i zapytaj.
3. Przeczytaj docs/hasla/REKONESANS.md (wynik promptu 1), jeśli już istnieje.

Reguły repo, których nie łamiesz:
- feature-folders: features/{feature}/components|server|hooks|lib|api,
- zero importów między feature'ami poza features/shared/,
- najwyżej 150 linii na plik,
- teksty UI przez next-intl (messages/pl.json i en.json), bez literałów w komponentach,
- nowe pliki *.spec.ts dopisujesz do skryptu "test" w package.json, inaczej się nie uruchomią,
- migracje to pliki SQL w scripts/ z datą w nazwie, każda z plikiem -down.sql,
- treści płatne (md hasła) czyta wyłącznie serwer po sprawdzeniu dostępu do przedmiotu,
  tak jak robi to features/notes/server/loadNote.ts,
- w UI nie pokazujesz source_exam, batch_label, roku ani terminu egzaminu,
- nic w kodzie nie może być pisane pod jeden przedmiot: przedmiot, temat i prefiks
  przychodzą z rejestru (KONTRAKT, sekcja 2).

Baza:
- pracujesz wyłącznie na stagingu (docs/STAGING.md). Na produkcji nie uruchamiasz niczego.
- żadnych DELETE na tabelach z treścią. Dezaktywacja przez is_active = false.

Na koniec każdego zadania:
- npm run lint, npx tsc --noEmit, npm test: wszystkie zielone, wklej wynik,
- lista zmienionych plików z jednym zdaniem przy każdym,
- lista rzeczy, których nie zrobiłeś albo nie sprawdziłeś, i dlaczego.
````

---

## Prompt 1. Rekonesans (bez zmian w kodzie)

````text
Zadanie: sprawdź, na czym stanie moduł haseł, i zapisz raport w docs/hasla/REKONESANS.md.
Niczego nie zmieniasz poza dodaniem tego jednego pliku.

Przeczytaj docs/hasla/SPEC.md i docs/hasla/KONTRAKT.md, potem odpowiedz na pytania.
Przy każdej odpowiedzi podaj ścieżkę pliku i numery linii.

A. Baza (czytaj scripts/2026-08-25-learning-concepts.sql, lib/supabase/database.types.ts,
   docs/SUPABASE.md):
   1. Dokładna definicja tabel concepts, question_concepts, user_concept_state:
      kolumny, CHECK-i, indeksy, polityki RLS.
   2. Czy rozszerzenie CHECK concepts.source o 'entry' i dodanie kolumn kind, aliases,
      name_norm, is_frequent, cem_hits koliduje z czymkolwiek, co czyta concepts.
   3. Jakie relacje question_concepts istnieją i kto je czyta. W szczególności:
      features/session/lib/antares/conceptTransfer.ts - po jakiej relacji dobiera
      pytanie siostrzane i co się stanie, gdy pytanie dostanie drugie, drobniejsze pojęcie.
   4. Czy pg_trgm i unaccent są dostępne na stagingu i produkcji.
   5. Jak zbudowana jest funkcja farma_import_apply (scripts/2026-10-10-farma-import-rpc.sql)
      i czy import haseł powinien dostać własną funkcję, czy nowy "kind" w istniejącej.

B. Render treści:
   6. Gdzie żyje renderer ZENIT-MD (features/notes/lib/renderPipeline.ts, remarkZenit.ts)
      i kto go importuje spoza features/notes. Zaproponuj, jak udostępnić go modułowi
      haseł bez importu między feature'ami (przeniesienie do features/shared czy inaczej).
   7. Jak remarkZenit linkuje pogrubione nazwy leków (buildDrugIndex.ts, loadDrugIndex.ts)
      i co trzeba dodać, żeby tak samo linkował hasła.

C. Dostęp i zakres:
   8. Jak resolveSubjectHub, visibleHubSections i requireNotesHub decydują o dostępie
      i widoczności sekcji. Co zmienić, żeby zakładka "Atlas" pojawiała się przy hasłach,
      gdy przedmiot nie ma leków.
   9. Jak getSubjectScopeIds (features/session/server/sharedSubjects.ts) i ldekShellIdFor
      (lib/content/clinicalSubjects.ts) mapują ldek-* na ldew-*. Potwierdź, że hasło
      zapisane pod ldew-periodontologia będzie widoczne z powłoki LDEK.

D. Istniejące wzorce do skopiowania:
   10. Importery scripts/farma/*: podział na lib, raport, --dry-run, content_hash.
       Które pliki z scripts/farma/lib nadają się do wspólnego użytku bez zmian.
   11. scripts/farma/import-cards.ts ma SUBJECT na sztywno i regex bloku /^[WL][0-9]{2}$/.
       Opisz najmniejszą zmianę, która pozwoli importować karty dowolnego przedmiotu
       i nie zmieni zachowania dla farmakologii.
   12. features/shared/components/CommandPalette.tsx i
       features/shared/api/loadSearchableSubjects.ts: skąd biorą dane, jak filtrują,
       gdzie dopiąć wyniki z serwera.
   13. Trasy atlasu: app/(dashboard)/przedmioty/[subjectId]/atlas/** - jak dodać
       /atlas/haslo/[slug] zgodnie z wzorcem /atlas/lek/[id].
   14. Sesja kart z jawną listą kart i sesja pytań z jawną listą questionIds:
       czy takie wejścia już istnieją, pod jakim parametrem.

E. Ryzyka: wypisz wszystko, co w SPEC albo KONTRAKCIE nie zgadza się z kodem,
   i zaproponuj poprawkę dokumentu albo kodu.

Format raportu: sekcje A-E, pod każdym pytaniem odpowiedź w 2-6 zdaniach i ścieżki.
Na końcu tabela "decyzje do podjęcia przez właściciela" z Twoją rekomendacją.
````

---

## Prompt 2. Baza: tabele, funkcja importu, funkcja wyszukiwania

````text
[Zasady wspólne]

Zadanie: migracja na stagingu według SPEC (sekcja 3) i KONTRAKTU, z poprawkami
z REKONESANSU. Plik scripts/<data>-entries.sql i scripts/<data>-entries-down.sql.

Zakres:
1. concepts: kolumny kind, aliases text[], name_norm, is_frequent, cem_hits;
   CHECK source rozszerzony o 'entry'; indeks trigramowy na name_norm, GIN na aliases.
2. Nowe tabele:
   - concept_entries (concept_id PK, summary, md, pages, source_ref, outside_textbook boolean,
     status draft|reviewed|published, reviewed_by_label text, reviewed_at, version,
     content_hash, updated_at),
   - concept_links (from_id, to_id, relation z listy KONTRAKTU, note),
   - concept_cards (concept_id, flashcard_id).
3. RLS:
   - concepts: bez zmian (metadane czytelne jak dotąd),
   - concept_entries: brak polityk SELECT dla anon i authenticated. Treść czyta tylko
     service role w loaderze po sprawdzeniu dostępu, jak notatki,
   - concept_links, concept_cards: odczyt jak concepts.
4. Funkcja entries_import_apply(payload jsonb): jedna transakcja, upserty haseł,
   powiązań, kart i linków do pytań; EXECUTE tylko dla service role. Wzorzec:
   farma_import_apply. Żadnych DELETE: znikające powiązania i linki oznaczaj
   albo zastępuj w obrębie jednego hasła według content_hash.
5. Funkcja search_entries(q text, subject_ids text[], lim int):
   - wejście znormalizowane tak samo jak features/shared/lib/normalizePl.ts
     (opisz w komentarzu, jak utrzymujesz zgodność obu normalizacji),
   - ranking: 1) alias równy zapytaniu, 2) prefiks nazwy, 3) od 3 znaków zawieranie
     albo podobieństwo trigramowe > 0,3; remis: is_frequent, potem cem_hits,
   - zapytanie krótsze niż 3 znaki szuka tylko po aliasach,
   - zwraca tylko hasła ze statusem published i is_active, z polami do listy wyników:
     slug, name, subject_id, topic_id, kind, is_frequent, outside_textbook, summary,
   - SECURITY DEFINER dopuszczalne tylko wtedy, gdy funkcja sama zawęża wyniki do
     subject_ids przekazanych z serwera; klient przeglądarkowy jej nie woła.
6. Zaktualizuj lib/supabase/database.types.ts.

Testy: skrypt SQL albo test node, który na stagingu wstawia 3 hasła testowe
(aliasy "GI", "PI", "PI"), sprawdza ranking dla "GI", "PI", "kiesz", "gingiv"
i sprząta po sobie przez is_active = false.

Nie rób: zmian w aplikacji, importera, czegokolwiek na produkcji.
````

---

## Prompt 3. Walidator i importer (dowolny przedmiot)

````text
[Zasady wspólne]

Zadanie: scripts/hasla/ - walidator i importer treści z content/<folder>/hasla/**.

1. scripts/hasla/lib/subjects.ts: rejestr przedmiotów z KONTRAKTU (sekcja 2).
   Jedyne miejsce, gdzie padają nazwy przedmiotów.
2. scripts/hasla/lib/entrySchema.ts: schemat zod frontmattera (KONTRAKT, sekcja 4).
   Frontmatter zawiera listy i obiekty, więc istniejący splitFrontmatter z scripts/farma
   nie wystarczy: dodaj zależność "yaml" i parsuj nią. Nie zmieniaj parsera farmakologii.
3. scripts/hasla/lib/readEntries.ts: czyta drzewo, pomija pliki i foldery na "_",
   ucina treść na nagłówku "## Uwagi redakcyjne", wyciąga summary z pierwszej ramki
   [!ZAPAMIETAJ], liczy content_hash treści publicznej, liczy name_norm przez normalizePl.
4. scripts/hasla/check-entries.ts: wszystkie kontrole z KONTRAKTU (sekcja 9).
   Tryb domyślny bez bazy; --db dokłada kontrole pytań, tematów i celów powiązań.
   Test kart używa features/flashcards/lib/matchAnswer.ts, nie własnej kopii.
   Wynik: czytelny raport w konsoli i kod wyjścia 1 przy błędach.
5. scripts/hasla/import-entries.ts --subject <folder> [--topic PER-05] [--dry-run]
   [--with-drafts]: kolejność hasła -> powiązania -> karty -> linki do pytań,
   przez entries_import_apply. Importuje tylko status "zatwierdzone", chyba że --with-drafts.
   Raport jak w farmakologii: ile nowych, zmienionych, bez zmian, pominiętych i dlaczego.
6. scripts/hasla/publish-entries.ts --subject <folder> [--topic ...]: reviewed -> published.
7. Karty: uogólnij import kart tak, by przyjmował przedmiot i walidował blok względem
   tematów przedmiotu. Farmakologia ma działać jak dotąd; dowodem jest --dry-run
   farmakologii przed i po zmianie z identycznym raportem.
8. cem_hits i is_frequent: importer liczy cem_hits jako liczbę pytań hasła, które mają
   niepuste source_exam; is_frequent = pole B z pliku.
9. Skrypty npm: hasla:check, hasla:import, hasla:publish.

Testy (dopisz do "test" w package.json):
- entrySchema: poprawny plik, brak ZAPAMIETAJ, zły typ, zła relacja, id niezgodne z plikiem,
- readEntries: ucinanie "Uwag redakcyjnych" (ani jedno słowo z tej sekcji nie może
  trafić do md ani do summary),
- symetria relacji roznicuj i para.

Dowód działania: npm run hasla:check na content/periodontologia (15 haseł, 19 kart)
bez błędów; import --dry-run, potem import na staging; wklej oba raporty.

Nie rób: UI, zmian w features/*.
````

---

## Prompt 4. Moduł `features/entries`: strona hasła i indeks w atlasie

````text
[Zasady wspólne]

Zadanie: student otwiera Atlas przedmiotu, widzi indeks haseł i wchodzi w hasło.
Wygląd według canvasu "Hasła w Atlasie, mockupy", ekrany 2 i 3. Tokeny i ramki
z istniejących stylów notatek, żadnych nowych kolorów.

1. Renderer ZENIT-MD udostępnij modułowi haseł tak, jak ustalono w REKONESANSIE
   (bez importu features/notes z features/entries).
2. features/entries/server:
   - loadEntry(subjectId, slug): sprawdza dostęp jak loadNote, czyta concept + concept_entries
     (tylko published), powiązania pogrupowane po relacji, liczbę kart i pytań,
   - loadEntryIndex(subjectId, { topic, kind, frequent, page }): lista metadanych,
     stronicowana, bez md,
   - zakres przedmiotu przez getSubjectScopeIds, żeby powłoka ldek-* widziała hasła ldew-*.
3. Trasa app/(dashboard)/przedmioty/[subjectId]/atlas/haslo/[slug]/page.tsx.
   Slug z pola "zastepuje" przekierowuje na nowe hasło.
4. Strona hasła: nagłówek (eyebrow z tematem, tytuł, aliasy, typ, złota kropka przy
   is_frequent, strony), treść, prawa kolumna: rycina (jeśli jest), powiązane hasła
   pogrupowane po relacji, źródło. Przyciski "Karty (N)" i "Pytania (M)" prowadzą do
   istniejących sesji z jawną listą; przy zerze przycisku nie ma. Jeden złoty przycisk na ekran.
5. Hasło spoza podręcznika (outside_textbook) ma znacznik przy tytule.
6. Atlas przedmiotu: gdy przedmiot ma hasła, zakładka "Atlas" jest widoczna
   (visibleHubSections: entries > 0), a widok pokazuje indeks haseł. Gdy przedmiot ma
   i leki, i hasła (farmakologia w przyszłości), oba widoki współistnieją; opisz w raporcie,
   jak to rozwiązałeś.
7. Indeks: lista tematów z liczbą haseł, filtry typu, filtr "tylko często pytane",
   pole szukania w obrębie przedmiotu (woła search_entries przez akcję serwera).
8. loadSubjectHub liczy hasła; kafel atlasu pokazuje "N haseł".
9. Stany: brak haseł w temacie, błąd ładowania, brak dostępu. Dostępność: prawdziwe
   <a> i <button>, fokus widoczny, kontrast jak w reszcie aplikacji.

Testy: loadEntry odrzuca status inny niż published; zakres ldek -> ldew;
grupowanie powiązań; parser parametrów indeksu.

Dowód: zrzuty ekranu strony /atlas i /atlas/haslo/per-bop ze stagingu, desktop i telefon.

Nie rób: palety Ctrl+K, zmian w panelu wyjaśnień.
````

---

## Prompt 5. Wyszukiwanie w Ctrl+K

````text
[Zasady wspólne]

Zadanie: student wciska Ctrl+K, wpisuje "GI", widzi hasło na górze, Enter otwiera stronę.
Wygląd według canvasu, ekran 1.

1. features/entries/server/searchEntries.ts (akcja serwera): bierze zapytanie, ustala
   przedmioty użytkownika tą samą logiką co loadSearchableSubjects, rozszerza je przez
   getSubjectScopeIds, woła search_entries, zwraca najwyżej 8 wyników. Limit wywołań
   i długości zapytania po stronie serwera.
2. features/shared/components/CommandPalette.tsx: nowa grupa "Hasła" nad nawigacją.
   Paleta leży w features/shared, a wyszukiwanie w features/entries: przekaż funkcję
   szukającą przez props albo kontekst z poziomu layoutu, bez importu z entries do shared.
3. Zachowanie:
   - zapytanie od 2 znaków, debounce 150 ms, anulowanie poprzedniego żądania,
   - wynik: nazwa, przedmiot, typ, dopasowany alias, złota kropka przy is_frequent,
   - przy zaznaczonym wyniku podgląd po prawej: summary, typ, temat, przyciski
     "Otwórz hasło", "Karty (N)", "Pytania (M)",
   - pod zaznaczonym hasłem do 3 haseł powiązanych,
   - kolizja skrótu (dwa hasła z tym samym aliasem): oba na liście, z przedmiotem i tematem,
   - brak wyników: jedno zdanie i podpowiedź o 3 znakach,
   - klawiatura: strzałki, Enter, Esc; istniejące skróty palety bez zmian.
4. Paleta dotąd szuka lokalnie w nawigacji i przedmiotach. To zostaje; wyniki haseł
   dochodzą asynchronicznie i nie blokują wpisywania.
5. Telefon: podgląd pod listą albo ukryty, lista na pełną szerokość.

Testy: funkcja scalająca wyniki lokalne i serwerowe; kolejność grup; obsługa
odpowiedzi, która przyszła po nowszym zapytaniu.

Dowód: nagranie albo zrzuty: "GI", "bop", "kiesz", zapytanie bez wyników.
````

---

## Prompt 6. Wejścia z pytań i notatek

````text
[Zasady wspólne]

Zadanie: hasła pojawiają się tam, gdzie student już jest. Wygląd według canvasu, ekran 4.

1. Panel wyjaśnienia (UFO): pod "Zasadą" wiersz "Hasła z tego pytania" z chipami haseł
   przypiętych do pytania (question_concepts z relacją primary i transfer, tylko hasła
   published). Hasło główne pierwsze. Klik otwiera boczny podgląd: summary, najważniejsza
   tabela nie jest potrzebna, wystarczy summary, przyciski "Otwórz hasło" i "Karty (N)".
   Dane dociągaj leniwie po odsłonięciu wyjaśnienia, nie w ładunku sesji.
2. ANTARES: zgodnie z ustaleniem z REKONESANSU dobór pytania siostrzanego ma korzystać
   z hasła głównego, jeśli pytanie je ma, a z pojęcia tematu w pozostałych przypadkach.
   Zmiana za flagą; dołącz test do conceptTransfer.spec.ts.
3. Notatki i hasła: remarkZenit dostaje indeks haseł obok indeksu leków. Pogrubiony
   termin równy nazwie albo aliasowi hasła staje się linkiem. Przy kolizji z lekiem
   wygrywa lek w notatkach farmakologii, hasło w hasłach.
4. Panel admina, widok "Lustro": per temat liczba haseł bez pytań i pytań bez hasła,
   z listami. Tylko odczyt.

Testy: kolejność chipów; brak chipów dla hasła nieopublikowanego; linkowanie terminów
z kolizją nazw.

Nie rób: edytora haseł w panelu admina. Treść powstaje w plikach.
````

---

## Czego te prompty nie obejmują

- Jasny tryb czytania i reszta wariantu pośredniego layoutu.
- Ryciny autorskie (osobny tor: format SVG, plansza, podpisy).
- Mapa powiązań haseł jako graf.
- Wdrożenie na produkcję: po prompcie 5 osobna checklista (migracja, import, publikacja tematu, test na koncie bez uprawnień).
