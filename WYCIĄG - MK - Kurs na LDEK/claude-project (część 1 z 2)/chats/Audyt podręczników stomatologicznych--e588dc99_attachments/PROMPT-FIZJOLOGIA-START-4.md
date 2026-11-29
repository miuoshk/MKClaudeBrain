Budujesz od zera **Fizjologię** na kursnaldek.pl: podręcznik w zenit-md-2, hasła atlasu i całą infrastrukturę pytań, która spina pytania z rozdziałami, sekcjami i hasłami. Prod Supabase: `unfcpipxraiyacyzqanh`. Repo: `/Users/miuoshk/Documents/Cursor/kursnaldek` (przez most z Maca; `.env.local` tylko przez env, nigdy nie wypisuj kluczy). Źródła: `~/Desktop/physio` (poproś o dostęp do folderu, jeśli nie jest podpięty).

## 0. Najpierw przeczytaj (bez pisania czegokolwiek)
- Pamięć projektu: `areas/fizjologia.md`, `question-pipeline.md`, `areas/kurs-na-ldek.md`, `ways-of-working.md`.
- Repo:
  - `docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md` (**§14 Kanon po audycie = standard, obowiązuje**);
  - `docs/podrecznik/04-FABRYKA-TRESCI.md`, `05-REDAKCJA-PREMIUM.md`, `PLAN-PRZEDMIOT-V2.md`, `START-NOWY-CZAT.md`, `ARCHITEKTURA.md`;
  - `docs/hasla/04-KONTRAKT-TRESCI-HASEL.md` (sekcja Kanon), `KONTRAKT.md`, `IMPORT.md`;
  - `scripts/podrecznik/latki/README.md`.
- Wzorce:
  - biochemia (BCH): jeden podręcznik dla dwóch kierunków;
  - farmakologia (#261): migracja na rozdziały, hasła, fiszki;
  - PR #281/#283: tryb kolosa, tabela `kolos_scopes`.
- Skille: `hasla-fabryka`, `ldek-fabryka`, `ldek-eksport`.

## 1. Stan na 27.11.2026 (zweryfikuj, nie ufaj ślepo)
- Subject `fizjologia` (bez prefiksu): **933 aktywne pytania**, źródła own + uczelnia, wszystkie `single_choice`, 10 tematów:
  - PHYS-S1 Pobudliwość i mięśnie (52);
  - S2 Homeostaza i krew (91);
  - S3 Układ nerwowy (85);
  - S4 Receptory (62);
  - S5 Oddechowy (29);
  - S6 Krążenie (77);
  - S7 Wydalniczy (53);
  - S8 Pokarmowy (66);
  - S9 Wewnątrzwydzielniczy i rozrodczy (85);
  - PHYS-CX Zaliczenie ćwiczeń (333).
- Puste szkielety: `lek-fizjologia` i `stoma-fizjologia` (0 tematów, 0 pytań).
- Pozostałe przedmioty:
  - `lek-patofizjologia` jest pusty – nie ruszaj go;
  - `stoma-narzad-zucia` (111 pytań own) to osobny przedmiot – kieruj do niego tylko odsyłaczami.
- Fizjologia nie ma w bazie żadnych `notes`, czyli podręcznika jeszcze nie ma.
- W bazie istnieje tylko `question_type = single_choice` (29 136 pytań). Formatu kolokwium (wielokrotne prawda/fałsz) aplikacja dziś **nie modeluje**.

## 2. Fakty o przedmiocie
- 2. rok, **dwa kierunki: lekarski i stomatologia, z zupełnie innymi zakresami**. Wspólne są tylko nazwa i ilustracja `anat-mozg-przekroj.svg`.
- Źródła w `~/Desktop/physio`: Traczyk, Górski oraz pliki pytań od Valkyrii (jej rocznik, rok wcześniej, bez spójnego standardu).
- Tematy stomatologii są dziedziczone z Valkyrii: S-1…S-9 + CX (obecne PHYS-*). Zakres lekarski **zaproponuj** i poczekaj na akcept.
- **Kolokwia (seminaria):**
  - każde pytanie za 5 pkt;
  - kilka stwierdzeń prawda/fałsz, każde punktowane osobno;
  - nie wolno zostawić pustego.
- **Egzamin:** klasyczny jednokrotny wybór. Pytania kolokwialne i egzaminacyjne **nie mogą się mieszać**. Pytania egzaminacyjne trzeba „przetłumaczyć” na nasz standard.
- **Zaliczenie ćwiczeń:** osobny byt, dla obu kierunków.

## 3. Fazy pracy
Każda faza kończy się raportem i czeka na „ok” Miłosza przed zapisem na prod.

### F1. Inwentaryzacja (tylko odczyt)
- Pełna lista plików w `~/Desktop/physio` (rekursywnie): typy, rozmiary, co jest książką, a co pytaniami.
- Profil 933 pytań:
  - rozkład per temat i źródło;
  - `duplicate_of`, `blocks_status`, rozkład kluczy a–e;
  - ile pytań ma `explanation_blocks`;
  - ile łamie zasady pipeline’u: poprawna najdłuższa, „Zaznacz”, meta-odwołania, opcje pozycyjne.
- Wyłap kolokwialne P/F wciśnięte w single_choice (np. „prawdziwe są: 1, 3, 4”).
- Sprawdź, jak działa tryb kolosa (`kolos_scopes`, #281/#283) i czy obsłuży dwa kierunki.
- Wynik: `STAN-FIZJOLOGIA.md` w repo + krótkie podsumowanie w czacie.

### F2. Architektura i decyzje (sam plan, zero zapisu)
Zaproponuj do akceptu:
- **Struktura przedmiotów:**
  - gdzie żyją pytania stomy: przeniesienie z `fizjologia` do `stoma-fizjologia` czy zostawienie;
  - co z lekarskim;
  - id pytań się nie zmieniają, `topic_id` przenosisz UPDATE-em, bez DELETE.
- **Podręcznik:**
  - wspólny rdzeń + rozdziały kierunkowe czy dwa osobne komplety;
  - rozdziały wspólne, tylko-lek i tylko-stoma (dla stomy: jama ustna, ślina, żucie, połykanie, ból zęba, smak, z odsyłaczami do `stoma-narzad-zucia`);
  - spis rozdziałów z wagami (waga 3 ≤40%, liczona z pytań).
- **Model kolokwium P/F:**
  - nowy `question_type` (np. `true_false_multi`) z `statements jsonb` [{id, text, is_true, explanation}];
  - ocena 5 pkt = suma poprawnych stwierdzeń, każde stwierdzenie wymagane;
  - migracja tylko ADD, z domyślną wartością, bez łamania 29k single_choice;
  - zmiany w UI sesji, `session_answers`, statystykach i trybie kolosa;
  - flaga „kolokwium vs egzamin”, która twardo rozdziela pule w sesjach;
  - najpierw sprawdź w repo, czy coś podobnego już nie istnieje.
- **Zaliczenie ćwiczeń:** osobne tematy CX per kierunek.

### F3. Podręcznik (zenit-md-2)
- Pisz z Traczyka i Górskiego. Standard to **KONTRAKT §14 Kanon**:
  - 6–12 sekcji po 300–1200 słów, maks. ~12k słów na rozdział;
  - ZAPAMIĘTAJ bez tytułu, potem haczyk kliniczny;
  - sekcje wagi 3 mają łańcuch przyczynowo-skutkowy lub analogię i „Wytłumacz prościej”;
  - [B] 1–2 na 1k słów, bez pseudo-nagłówków, ~13 słów na zdanie;
  - bez głosu autora; nazwiska tylko przy prawach, klasyfikacjach i metodach (Frank–Starling, Fick, Hagen–Poiseuille);
  - zero słów egzamin/kolokwium/wejściówka/klucz w prozie (poza Pułapką);
  - „(s. N)” na końcu akapitu, bibliografia bez stron, `:przypis[Autor, rok]`;
  - [!POZA] wyświetla się jako „Uzupełnienie”; `aktualizacja` tylko przy źródle nowszym niż podręcznik;
  - wartości prawidłowe i wzory w tabelach, `:::roznicowanie` tam, gdzie ma sens.
- Każdy rozdział przechodzi:
  - `npm run podrecznik:check` bez błędów;
  - solver ≥0.85;
  - repo = DB bajt w bajt (md5); toc, word_count, content_hash = sha256(md).
- Upload: łatki SQL z guardami md5 przed i po (`scripts/podrecznik/latki/`), pliki ≤45 KB, `$zq$`.
- Pierwszy rozdział → pokaż Miłoszowi → dopiero potem seria.

### F4. Hasła i fiszki
- Skill `hasla-fabryka` dla każdego rozdziału. Kanon haseł:
  - ZAPAMIĘTAJ bez tytułu;
  - obowiązkowa analogia;
  - bibliografia bez stron;
  - bez „kluczowy” i bez meta.
- Każde hasło ma dom (rozdział + sekcja).
- Jedno hasło kanoniczne na pojęcie:
  - jeśli pojęcie istnieje w innym przedmiocie (biochemia, anatomia, farmakologia, narząd żucia), robisz odsyłacz `:h{slug przedmiot}`, nie duplikat;
  - najpierw sprawdź w `concepts`, czy hasło już istnieje.
- Fiszki:
  - co najmniej 1 na hasło wagi 3, ≥3 typy;
  - flaga „często pytane” liczona z danych pytań, nie na oko.
- Niezależna recenzja agentem, który nie widział pisania.

### F5. Pytania – import, tłumaczenie, rozdział puli
- **Parsowanie Valkyrii:** skrypt w `scripts/fizjologia/`, który czyta pliki z physio i wypluwa JSON per pytanie:
  - źródło i plik;
  - rodzaj: kolokwium P/F, egzamin SC albo ćwiczenia;
  - temat i kierunek.
- **Dedup:**
  - z 933 istniejącymi i wewnątrz partii (normalizacja tekstu + podobieństwo);
  - `content_hash` jest generowany – nigdy go nie ustawiaj;
  - duplikaty oznaczasz w `duplicate_of`, nie dodajesz nowych wierszy.
- **Egzamin → single_choice:**
  - 5 opcji a–e, małe litery;
  - poprawna nigdy nie najdłuższa;
  - bez „Zaznacz” i bez meta-odwołań;
  - typograficzne cudzysłowy;
  - „wszystkie wymienione” zamiast opcji pozycyjnych.
- **Pytania uczelniane:**
  - zachowują brzmienie;
  - klucz i dystraktory poprawiasz tylko przy rażącym błędzie;
  - zamiast hedgingu „klucz… obecnie” naprawiasz pytanie.
- **Kolokwium → true_false_multi:**
  - dopiero po wdrożeniu modelu z F2;
  - każde stwierdzenie z własnym wyjaśnieniem;
  - do tego czasu kolokwia tylko w stagingu (JSON w repo), nie na prod.
- **UFO 3 (wyjaśnienia w blokach) – obowiązkowe dla wszystkich pytań:** dziś **0/933** pytań fizjologii ma `explanation_blocks`, więc to pełna konwersja. Zanim zaczniesz:
  - przeczytaj cały pakiet `claude/ufo3/` w projekcie (Projects → `project_info`, potem `project_read`): standard UFO 3.0, `KARTA-AGENTA-PRZEPISYWANIE.md` (tryb „konwerter ze źródłem” – to Twój tryb), `prompty/KARTA-NOCNEJ-ZMIANY-UFO3.md`, skrypty `ufo3_build.py`, `ufo3_audit.py`, `verify_source.py`; jeśli skryptów nie ma w repo, odtwórz je z projektu do `scripts/ufo3/`;
  - wzorce przebiegu: `claude/RAPORT-ANATOMIA-UCZELNIA-UFO3.md` i `claude/RAPORT-FARM-UCZELNIA-UFO3.md`;
  - książki przygotuj do cytowania (txt ze znacznikami `[s.N]`, rozdział = temat).

  Przebieg:
  - kopia `private.questions_backup_fizjologia_<data>` przed pierwszym wsadem;
  - konwersja „ze źródłem”: każde pytanie rozwiązane od zera, cytaty `dowód:` z Traczyka/Górskiego ze stroną, potwierdzone `verify_source`; `wiedza-ogólna` tylko gdy książki milczą;
  - `ufo3_audit --strict` = 0 FAIL, skan bloków bez meta-odwołań;
  - ślepy solver na ≥10% partii;
  - wsad przez `apply_explanation_blocks(…, 'converter', false)` w transakcji z guardem stanu przed i md5 bloków po; `blocks_status='draft'`;
  - nowe pytania z importu dostają bloki od razu, nie prozę;
  - kolokwia P/F piszesz w polu `STWIERDZENIA` (UFO 3 już obsługuje zestawy stwierdzeń z werdyktem ✓/✕) – sprawdź, czy to nie wystarczy jako baza modelu z F2, zamiast budować wszystko od zera.

  UFO idzie **przed** spinaniem z podręcznikiem (F6), ale **po** imporcie i dedupie – żeby nie konwertować duplikatów.
- **SQL (skill `ldek-eksport`):**
  - self-numbering CTE `COALESCE(MAX((regexp_match(id,'([0-9]+)$'))[1]::int),0)` + ROW_NUMBER per temat;
  - `ON CONFLICT` nigdy nie nadpisuje `is_active`;
  - zero DELETE/DROP/TRUNCATE, brak kolumny difficulty;
  - po każdej partii `UPDATE topics SET question_count`.
- Przed każdą partią:
  - kontrola rozkładu kluczy;
  - ślepa recenzja: agent rozwiązuje bez klucza, rozbieżności idą do poprawy.

### F6. Spięcie pytań z treścią
- Każde pytanie → sekcja rozdziału (rola pytania w rozdziale) i hasła (`question_concepts`). Cel: **≤10% pytań bez §**.
- Wagi sekcji i flaga „często pytane” wynikają z tego mapowania.
- Tryb kolosa:
  - `kolos_scopes` dla każdego kolokwium per kierunek, wyłącznie z puli kolokwialnej;
  - sesje egzaminacyjne wyłącznie z puli egzaminacyjnej;
  - test, który pilnuje, że pule się nie mieszają.
- Zaliczenie ćwiczeń: osobne zakresy dla lek i stomy.

## 4. Zasady pracy
- Prod zmieniasz sam przez konektor Supabase, ale **każdy zapis dopiero po akcepcie Miłosza** dla danej fazy lub partii. Przed zapisem pokaż, co zmieniasz i ile wierszy.
- Kod i treść:
  - gałąź → PR;
  - merge dopiero na „merguj”.
- Repo = DB: każdy rozdział i każda partia pytań ma plik w repo.
- Postęp:
  - lista zadań w widżecie;
  - `STAN-FIZJOLOGIA.md` aktualizowany na koniec każdej sesji (co zrobione, co dalej, decyzje), żeby następny czat wszedł bez kontekstu.
- Komunikacja: po polsku, na luzie, konkretnie, listy punktowane. Gdy coś jest niejasne merytorycznie (zakres lekarski, rozbieżność Traczyk vs Górski) – pytaj, nie zgaduj.

## 5. Pierwszy krok
Zrób punkt 0 i F1 (tylko odczyt), daj raport inwentaryzacji i listę decyzji do F2. Niczego nie zapisuj na prod.
