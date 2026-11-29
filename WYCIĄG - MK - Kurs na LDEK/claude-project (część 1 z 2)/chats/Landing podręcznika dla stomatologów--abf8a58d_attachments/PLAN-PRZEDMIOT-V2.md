# Przedmiot v2: Pytania i Podręcznik

Plan wdrożenia projektu z kanwy „Podręcznik — landing przedmiotu (Kurs na LDEK)”, strona „Wersja 2”
(https://claude.ai/artifact/FRysjxUSVxbo6UJsSnJjEN). Stan: listopad 2026.

## Cel

Każdy przedmiot ma dwie części: **Pytania** i **Podręcznik**. Gdy przedmiot ma tylko jedną, wejście w przedmiot
od razu ją otwiera. Treść w bazie się nie zmienia: przepinamy nawigację i dokładamy widoki.

## Zasady

- Bez kasowania treści i bez migracji danych, poza jedną kolumną na część rozdziału (K3).
- Stare adresy działają. `/testy`, `/atlas`, `/karty`, `/notatki`, `/podrecznik` zostają, zmienia się tylko to,
  jak użytkownik do nich trafia (decyzja w `DECYZJE.md`).
- Kolory, odstępy i zaokrąglenia tylko z tokenów aplikacji. Butelkowa okładka to `scope-dark`, bez HEX-ów w kodzie.
- Pliki do 150 linii, granice feature-folderów jak w `features/` (cross-import tylko przez `features/shared`).
- Każdy krok to osobny PR z testami jednostkowymi, `npm run lint`, `tsc` i `npm test` na zielono.

## Kroki

| Krok | Zakres | Główne pliki |
| --- | --- | --- |
| K1 | Dwie części w nawigacji: przełącznik Pytania / Podręcznik, w Podręczniku pasek narzędzi (Spis treści, Atlas, Karty, Notatki). Strona przedmiotu: dwie karty albo przekierowanie do jedynej części. | `features/subject-hub/lib/subjectParts.ts`, `SubjectHubFrame`, `SubjectPartSwitch`, `SubjectHubDoors`, `app/(dashboard)/przedmioty/[subjectId]/page.tsx` |
| K2 | Landing Podręcznika: okładka (scope-dark, rycina przedmiotu), wyszukiwarka, liczby, Czytaj dalej (`note_progress.last_section`), spis treści z kuleczkami sekcji i wagą LDEK, Od czego zacząć, Na skróty, źródła. | `features/podrecznik/server/loadPodrecznikLanding.ts`, `features/podrecznik/components/landing/*` |
| K3 | Części I–IV: pole `czesc` we frontmatterze rozdziału, kolumna `notes.part`, importer, grupowanie w spisie treści. | migracja, `scripts/podrecznik/import-chapters.ts` |
| K4 | Indeksy: hasła A–Z przedmiotu, galeria rycin, lista algorytmów. | `app/(dashboard)/przedmioty/[subjectId]/podrecznik/{hasla,ryciny,algorytmy}` |
| K5 | Nowy ekran Pytań: łuk opanowania (`zenit/ArchGauge`), panel sesji ze źródłem i liczbą pytań, KPI, działy z „Rozdział” i „Ćwicz”, kalendarz kuleczek, trzy tryby. | `features/subjects/components/*` |
| K6 | Farmakologia i przedmioty bez rozdziałów: notatki jako rozdziały w spisie treści (adapter), atlas leków i mapa ciała jako narzędzia. | `loadPodrecznikLanding` |
| K7 | Podgląd przed zakupem: landing dla konta bez roku, rozdział 01 bez zakupu, przycisk zakupu. Wymaga decyzji o cenie i darmowym rozdziale. | `features/access`, landing |

## Kryteria odbioru

- Przedmiot z pytaniami i podręcznikiem: strona przedmiotu pokazuje dwie karty, przełącznik widać na każdej podstronie.
- Przedmiot z jedną częścią: wejście przekierowuje do niej, przełącznika nie ma.
- Każda dotychczasowa podstrona otwiera się pod tym samym adresem i należy do jednej z dwóch części.
- Działa w motywie jasnym i ciemnym, przy 768 px i na telefonie, z klawiatury.
