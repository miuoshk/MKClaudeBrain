# Brief: testy UX/UI kursnaldek.pl (listopad 2026)

Wklej ten tekst jako pierwszą wiadomość w nowym czacie w projekcie „Kurs na LDEK”. Pracujesz sam, nikt nie odpowie na pytania: decyzje zapisuj w raporcie.

## Cel
Znaleźć i naprawić niedociągnięcia UX/UI, które przeszkadzają studentowi w nauce: rzeczy zepsute, mylące, nieczytelne, wolne, niespójne. Nie przebudowujemy aplikacji i nie dodajemy funkcji.

## Środowisko i zasady
- Repo: miuoshk/KursNaLDEK (dodaj je do sesji i sklonuj).
- Każda zmiana: gałąź → PR → squash-merge przez REST (`gh api`) po zielonym CI; nigdy push do main.
- Push: `git -c push.negotiate=true push origin HEAD:<gałąź>`.
- Bez `git stash` (worktree współdzielą stash); każda poprawka w osobnym worktree.
- Nie wypisuj i nie commituj sekretów (.env.local, .env.staging).
- Tabela `questions`: tylko SELECT. Żadnych zmian w danych produkcyjnych poza tym, co robi sama aplikacja przy klikaniu jako zwykły użytkownik.
- Migracje tylko gdy konieczne: najpierw staging (slmeaosqkyqehcicwoja), potem prod (unfcpipxraiyacyzqanh).
- Teksty po polsku, w 2. osobie, bez AI-slopu; po jednoliterowych słowach twarda spacja (brand-lint w CI to sprawdza).
- Testujesz produkcję (https://kursnaldek.pl) i lokalny dev. Konto testowe: sekrety CI `E2E_EMAIL`/`E2E_PASSWORD`; bez nich testuj na dev podpiętym pod staging. Nie zakładaj kont na produkcji.
- Repo ma Playwright z audytem (e2e/audit.spec.ts, routes.ts, metrics.ts: axe, cele dotyku 44 px, przewijanie w bok, LCP) w projektach desktop i mobile (390×844) oraz motyw jasny/ciemny. Wykorzystaj to i dopisuj testy do tego, co naprawiasz.

## Zakres (kolejność = priorytet)
1. Podręcznik: `/podrecznik`, `/przedmioty/[id]/podrecznik`, rozdział `/przedmioty/[id]/podrecznik/[topicId]`, wyszukiwarka `/przedmioty/[id]/podrecznik/szukaj`, diagnoza `/podrecznik/diagnoza`. W rozdziale: spis, tryb skupienia, zakreślanie i notatki, mini-karty haseł (linki w tekście), ryciny ze znacznikami (Podpisy/Odkrywaj/Test), schematy z wykładów (SVG, powiększenie), algorytmy krok po kroku, pytania osadzone, bibliografia na dole.
2. Atlas haseł: `/przedmioty/[id]/atlas`, hasło `/atlas/haslo/[slug]` („W podręczniku”, powiązania, fiszki, pytania).
3. Fiszki: `/przedmioty/[id]/karty`, sesja, katalog.
4. Testy i sesje: `/przedmioty/[id]/testy`, `/sesja/[id]`, podsumowanie, `/arkusze`.
5. Pulpit i statystyki: `/pulpit`, `/dashboard/*`, `/statystyki`, `/osiagniecia`, `/zapisane`, `/ustawienia`, `/wybor-roku`.
6. Logowanie, rejestracja, reset hasła, `/cennik` (bez płacenia, nie przechodź przez Stripe).

Poza zakresem: `/admin/*` (chyba że wysypuje się coś studenckiego), `/dev/*`, `/studio`, strona główna (celowo „w przebudowie”), `/kalkulator` (do decyzji osobno).

## Na co patrzysz
- Telefon (390 px) i desktop, motyw jasny i ciemny.
- Czy w 2–3 kliknięciach dojdziesz od wyszukania pojęcia do wyjaśnienia; czy linki prowadzą tam, gdzie obiecują; brak 404 i pustych stanów bez komunikatu.
- Czytelność: kontrast, wielkość tekstu, schematy i ryciny czytelne bez zoomu na desktopie.
- Dotyk: cele ≥ 44 px, nic nie zasłania treści (paski, klawiatura, okna).
- Treść widoczna dla studenta nie może pokazywać id pytań, „s. N”, odwołań do numerów rycin/tabel/rozdziałów cudzych książek ani słowa „podręcznik” w znaczeniu cudzej książki. Jeśli znajdziesz, zgłoś z adresem (treść poprawia osobny proces; Ty poprawiasz tylko kod wyświetlania).
- Wydajność: LCP, przeskoki układu, długie ładowanie.
- Spójność: te same komponenty i słownictwo w podobnych miejscach.

## Wiadomo, nie zgłaszaj
- Odsłuch rozdziału jest celowo ukryty (zły polski głos syntezy).
- Hasła periodontologii są właśnie scalane (z ok. 528 do ok. 300), stare adresy będą przekierowywać. Nie poprawiaj treści perio.
- Brak funkcji AI dla studenta („Zapytaj podręcznik” wycięte świadomie).

## Wynik
1. Poprawki: małe PR-y pogrupowane tematycznie (np. „atlas: puste stany”, „mobile: zasłanianie przez pasek”), każdy z testem albo zrzutem przed/po, zmergowane po zielonym CI.
2. Raport w czacie (albo w projekcie, jeśli jest miejsce): co sprawdzone (ekran × urządzenie × motyw), co naprawione (PR), czego nie naprawiłeś i dlaczego (adres, zrzut, propozycja), lista problemów treści do osobnego procesu.
