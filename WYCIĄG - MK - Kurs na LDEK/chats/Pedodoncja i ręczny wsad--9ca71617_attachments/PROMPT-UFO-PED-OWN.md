# Zadanie: wyjaśnienia UFO 3.0.2 dla istniejących pytań autorskich — STOMATOLOGIA DZIECIĘCA

## Cel
1060 aktywnym pytaniom autorskim (`source='own'`) z przedmiotu `ldew-stomatologia-dziecieca` (tematy PED-01…PED-19) dopisz bloki UFO 3.0.2 (`explanation_blocks`, version 3) i wgraj je do Supabase (projekt `unfcpipxraiyacyzqanh`). Pytania napisaliśmy sami i są dobre. Głównym zadaniem są więc wyjaśnienia, a nie przebudowa pytań. Pytań CEM (`source='cem'`, 493 szt.) nie ruszasz.

Na koniec w bazie: 1060/1060 pytań own z `explanation_blocks->>'version'='3'`, każde zweryfikowane z plikiem źródłowym (hash trzonu, opcji, klucz, temat, md5 takeaway i correctReason → 0 rozjazdów).

## Materiały
- Książka: folder, który podepnę (txt po rozdziałach, znaczniki stron). Najpierw zbuduj mapę rozdział → temat PED-NN i pokaż ją w jednej tabeli. Nie startuj, zanim nie potwierdzisz dostępu do wszystkiego.
- Standard i narzędzia UFO: projekt „Kurs na LDEK”, `claude/ufo3/` (karty, check_tresc.py, make_apply_sql.py) oraz skill UFO 3.0 (ufo3_build, ufo3_audit, verify_source). Wzorzec procesu i narzędzi: `claude/RAPORT-CHIRURGIA-CEM-UFO3.md`.
- Znane błędy i specyfika przedmiotu: pytania CEM z pedodoncji są już opracowane — raport `claude/RAPORT-PEDODONCJA-CEM.md` (sprawdź, czy wymienia błędy książki i rozbieżności z aktualnymi wytycznymi: fluorki/dawkowanie wg wieku, IADT dla urazów zębów mlecznych i stałych niedojrzałych, leczenie miazgi zębów mlecznych — w tych miejscach książki szybko się starzeją). Największe tematy: PED-13 urazy (117), PED-07 (109), PED-10 profilaktyka (108), PED-08 (101), PED-12 miazga (97), PED-09 (96).
- Pytania pobierasz SELECT-em przez Supabase MCP. Kopię lokalną sprawdzasz hashami. Nie twórz funkcji SECURITY DEFINER ani innych obejść dostępu.

## Zasady treści (pytania są dobre — minimalna ingerencja)
1. Treść pytania zmieniasz TYLKO, gdy: (a) klucz jest merytorycznie zły, (b) da się obronić drugą odpowiedź, (c) w treści jest błąd merytoryczny albo zapisu. Każda zmiana ma wiersz `zmiana-treści: <było> → <jest> — powód`, a zmiana klucza wiersz `korekta: klucz X → Y — powód`.
2. Nie przebudowujesz pytań ze względów stylistycznych. Reguły formy (klucz najdłuższą opcją, „żadne/wszystkie wymienione”, odwołania do materiału) tylko raportujesz w `uwaga:`. Poprawiasz je wyłącznie wtedy, gdy podpowiadają odpowiedź.
3. Nic nie wyłączasz (`is_active` bez zmian). Złe pytanie poprawiasz.
4. Klucz = prawda kliniczna według aktualnej wiedzy. Jeśli książka jest nieaktualna albo błędna, klucz opierasz na wiedzy ogólnej (`wiedza-ogólna:`) i dopisujesz błąd do listy pól minowych.

## Pisanie UFO = audyt (jedno przejście, bez osobnej rundy korekty)
Każdy blok ma dowód z książki: `dowód: [pedNN s.N] „dosłowny cytat”`, sprawdzany skryptem w rozdziale danego tematu. Brak dowodu albo książka mówi co innego → popraw pytanie albo oznacz `do-recenzji: <powód>`.

Przy pisaniu stosujesz od razu checklistę korektora:
- siła zdania = siła źródła: książka mówi „zwykle/może/zaleca się” → blok nie mówi „zawsze/wyklucza/jedyny/konieczny” i nie stawia strzałki „→” jak przy pewnym skutku;
- zero mechanizmów, „bo” i skutków bez pokrycia w dowodzie; fakt spoza książki → `wiedza-ogólna:` i ostrożne sformułowanie;
- opinia autora lub wynik jednego badania ≠ reguła ogólna;
- komentarz do każdej błędnej opcji obala dokładnie jej fałszywy element, z jej kwalifikatorem;
- PIVOT = najsilniejszy dystraktor; akapit 1 go odcina;
- Pułapka nie powtarza Zasady od drugiej strony; Zasada działa jako fiszka;
- liczby, progi i jednostki zgodne z dowodem.

Przed oddaniem partii pisarz robi „przejście korektora” po własnych blokach.

Bramki dla każdej partii, wszystkie muszą przejść przed wsadem: check_tresc → verify_source (0 błędów, 0 ostrzeżeń) → ufo3_build → `ufo3_audit --strict` (0 FAIL; WARN tylko z `uwaga: E0x — uzasadnienie`).

## Ślepa recenzja i eskalacja
- Próbka per partia: wszystkie `do-recenzji:` + losowe 10%. Recenzent nie widzi plików pisarza. Etap 1: rozwiązuje bez klucza. Etap 2: czyta bloki z książką obok.
- Eskalacja — dwa progi liczone z próbki partii:
  - klucze: > 5% rozbieżnych → ślepa recenzja całej partii;
  - bloki: > 15% pytań z zarzutem krytycznym (zdanie mocniejsze niż książka, fakt bez pokrycia, komentarz mija fałszywy element, druga obronna odpowiedź) → korekta CAŁEJ partii, nie tylko próbki.
- Zarzuty z próbki poprawiasz zawsze (przyjęte lub odrzucone z powodem w `recenzja:`).

## Organizacja
- Agentów rekrutujesz tylko tyle, ile trzeba (maks. 20 naraz). Partie po ~50 pytań, w obrębie tematu albo sąsiednich tematów. Bez pilotów. Spory rozstrzygasz sam, z książką.
- Lista zadań widoczna przez cały czas. Kopia zapasowa pracy do mojego folderu.

## Wsad
- SQL po 10 pytań na plik, każdy plik to jedna transakcja: UPDATE bloków (+ treści, jeśli zmieniona) + wpis do `question_edits` (before/after) + SELECT kontrolny `ok`. Literały bez średników, backslashy i apostrofów (dollar-quoting + replace z chr()).
- Plik zatrzymany przez klasyfikator bezpieczeństwa: nie ponawiasz, nie dzielisz, nie przekodowujesz. Pomijasz go i idziesz dalej. Na koniec sklejasz wszystkie zablokowane pliki w jeden `WSZYSTKO_JEDNYM_RUCHEM.sql`, wrzucasz do mojego folderu i piszesz mi jedno zdanie, co mam zrobić. Po moim „wgrane” weryfikujesz.
- Weryfikacja każdej paczki po wgraniu (0 rozjazdów) i kontrola całości na końcu, łącznie z licznikami tematów.

## Raport końcowy
Do projektu `claude/RAPORT-PED-OWN-UFO3.md`:
- liczby (wgrane, zmienione treści, zmienione klucze z listą ID i powodem);
- wyniki próbek per partia i eskalacje;
- lista do recenzji klinicznej;
- nowe błędy książki;
- ryzyka.

Bez recapu kroków.
