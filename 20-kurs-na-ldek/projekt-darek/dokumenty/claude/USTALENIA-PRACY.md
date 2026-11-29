# Ustalenia pracy w projekcie Kurs na LDEK (od Darka)

Czytaj na początku każdej sesji w tym projekcie.

## 2026-11-29 — repo MKClaudeBrain = mózg projektu
- Źródło prawdy o naszej pracy: GitHub `miuoshk/MKClaudeBrain` (konto Darka ma dostęp z zapisem). Zawiera m.in. lustro „00_Baza Wiedzy” z Dysku (`20-kurs-na-ldek/drive-00-baza-wiedzy/`), kopię dokumentów tego projektu (`20-kurs-na-ldek/projekt-darek/`) i dziennik prac (`20-kurs-na-ldek/DZIENNIK.md`).
- **Przed każdym nowym zadaniem:** dołącz repo (add_repo, access push), sklonuj, przeczytaj `CLAUDE.md` i `20-kurs-na-ldek/CLAUDE.md`, przejrzyj `git log` i nowe/zmienione pliki od ostatniego wpisu w `DZIENNIK.md`. Nowości ważne dla zadania zgłoś w 1–2 zdaniach na starcie.
- **Po każdym zadaniu:** wpis w `20-kurs-na-ldek/DZIENNIK.md`, dłuższy raport w `20-kurs-na-ldek/raporty/RRRR-MM-DD-<temat>.md`, trwałe ustalenia w plikach domeny (`przedmioty/*.md`) i linia w `90-decyzje/DECISIONS.md`; commit i push na `main`.
- Raportów nie zapisujemy już w „00_Baza Wiedzy” na Dysku. Dokumenty tego projektu nadal można aktualizować, ale ta sama treść musi trafić do repo.

## 2026-11-27 — język
- Rozmawiamy po polsku. Wszystkie odpowiedzi, raporty i podsumowania dla Darka piszesz po polsku (także po wznowieniu sesji i po podsumowaniu kontekstu).

## 2026-10-22 — zespół agentów zawsze
- Przy każdym większym zadaniu (audyt, przepisywanie wyjaśnień, batch pytań, synchronizacja) rekrutuj tylu agentów (subagentów), ilu trzeba, żeby zadanie poszło szybko i efektywnie: partie równolegle, osobni recenzenci ślepi.
- Bez próbek do akceptacji, gdy Darek zleca całość: robisz całość od razu.
- Po pełnym samodzielnym audycie (ufo3_audit 0 FAIL, ślepa recenzja, utwardzanie) wsady bloków UFO wgrywasz do Supabase sam (dry-run → zapis partiami po 50 → weryfikacja). Zmiany treści pytań (trzon, opcje, klucz) nadal idą jako lista do decyzji, nie automatycznie.

## 2026-11-27 — wyjaśnienia
- W wyjaśnieniach zero odwołań do baz studenckich, dopisków, zaznaczeń, „kolokwium”, „katedra wskazywała”. Przy sporach: niejasność, stanowiska podręczników (Lippincott, Harper, Bańkowski) i uzasadnienie przyjętej odpowiedzi.
- Każde nowe pytanie ma mieć kartę „Doczytaj w podręczniku” (powiązanie w `question_concepts` z pojęciem z sekcji rozdziału).
