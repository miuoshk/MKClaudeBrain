Budujesz **Anatomię** na kursnaldek.pl: podręcznik w zenit-md-2, treść haseł atlasu i spięcie istniejących pytań z rozdziałami, sekcjami i hasłami. Prod Supabase: `unfcpipxraiyacyzqanh`. Repo: `/Users/miuoshk/Documents/Cursor/kursnaldek` (przez most z Maca; `.env.local` tylko przez env, nigdy nie wypisuj kluczy). Książki: na Macu w `~/Downloads/anatomia` albo `~/Downloads/Anatomia-czlowieka-Repetytorium` (tę drugą ścieżkę podaje raport UFO3; sprawdź przez `device_list_dir`, gdzie naprawdę leży PDF, i poproś o dostęp tylko do tego folderu przez `device_request_folder_access`). Główne źródło to *Anatomia człowieka. Repetytorium*, PZWL 2014, na bazie Bochenka; sprawdź, co jeszcze jest w folderze.

## 0. Najpierw przeczytaj (bez pisania czegokolwiek)
- Pamięć projektu: `areas/kurs-na-ldek.md`, `question-pipeline.md`, `ways-of-working.md`.
- Projekt: `claude/RAPORT-ANATOMIA-UCZELNIA-UFO3.md` (dedup, korekty kluczy, UFO 3.0.2, lista 250 pytań do recenzji, znane błędy repetytorium).
- Repo:
  - `docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md` (**§14 Kanon po audycie = standard, obowiązuje**);
  - `docs/podrecznik/04-FABRYKA-TRESCI.md`, `05-REDAKCJA-PREMIUM.md`, `PLAN-PRZEDMIOT-V2.md`, `START-NOWY-CZAT.md`, `ARCHITEKTURA.md`;
  - `docs/hasla/04-KONTRAKT-TRESCI-HASEL.md` (sekcja Kanon), `KONTRAKT.md`, `IMPORT.md`;
  - `scripts/podrecznik/latki/README.md`.
- Wzorce: farmakologia (#261: rozdziały, hasła, fiszki z istniejącego banku), biochemia (BCH), tryb kolosa (#281/#283, `kolos_scopes`).
- Skille: `hasla-fabryka`, `ldek-fabryka`, `ldek-eksport`.

## 1. Stan na 28.11.2026 (zweryfikuj, nie ufaj ślepo)
- Subject `anatomia`: **1451 aktywnych pytań**, wszystkie `source='uczelnia'`, 17 tematów po skomasowaniu:
  - ANA-OGL Anatomia ogólna (15);
  - ANA-TUL Grzbiet, klatka piersiowa i ściany brzucha (69);
  - ANA-KON Kończyna górna (105);
  - ANA-KDO Kończyna dolna i miednica (103);
  - ANA-SER Serce, śródpiersie i duże naczynia (126);
  - ANA-ODD Układ oddechowy (61);
  - ANA-TRZ Układ pokarmowy i otrzewna (129);
  - ANA-MPL Układ moczowo-płciowy, nadnercza i krocze (122);
  - ANA-RDZ Rdzeń kręgowy i drogi nerwowe (51);
  - ANA-OUN Mózgowie, komory i opony (115);
  - ANA-OBW Nerwy rdzeniowe, sploty i autonomiczny (118);
  - ANA-NER Nerwy czaszkowe i zwoje głowy (133);
  - ANA-CZA Czaszka, oczodół, ucho, jama nosowa (100);
  - ANA-MIE Twarz: mięśnie, SSŻ, doły (24);
  - ANA-JAM Jama ustna, język, ślinianki (34);
  - ANA-NAC Naczynia głowy, szyi i mózgowia (70);
  - ANA-SZY Szyja: topografia, krtań, gardło, tarczyca (76).
- **UFO 3.0.2 jest na 1451/1451** (`blocks_status='draft'`, od 05.11). Nie konwertuj ich drugi raz.
- Hasła: **782 `concepts` bez żadnego `concept_entries`** (szkielet listy bez treści). `question_concepts`: **3136 powiązań, z czego 2902 na aktywnych pytaniach**; pozostałe 234 wiszą na wyłączonych duplikatach. Statystyki haseł (pytania na hasło, „często pytane”) licz tylko z aktywnych. Najpierw oceń jakość tej listy, potem pisz.
- Podręcznika nie ma: 0 `notes`.
- **Treść tylko w `anatomia`.** `lek-anatomia` i `stoma-anatomia` to powłoki paywalla: przez nie studenci kupują dostęp i na nie zapisują się sesje (ok. 54 tys.). Nie wpisuj do nich treści, ale też ich nie ruszaj, nie wyłączaj i nie „sprzątaj”.
- `stoma-narzad-zucia` to osobny przedmiot: 111 pytań own, wszystkie w NZ-01, pozostałe 6 tematów puste. Z anatomii tylko odsyłacze. Histologia to osobny przedmiot.
- Zmiany z 27–28.11 (już na prod, nie powtarzaj):
  - `ana-zal-075` i `ana-obw-054` mają dopisaną 5. opcję (log `question_edits`: `ana-5-opcja-2026-11-28`);
  - 100 wyłączonych duplikatów z dedupu 05.11 ma odtworzone `duplicate_of` (z logów `ana-dedup-…`, `ana-dedup2-…`);
  - historyczne sesje przepięte z `anatomia` na powłoki (kopia: `_shell_remap_backup_20261128`), a nowe sesje zapisują się na powłoki (PR #288).
- `theme_label` jest pusty u wszystkich pytań od przebudowy tematów 17.11 (stare etykiety w `anatomia_reorg_backup_20261117`). Nie przywracaj ich bez decyzji Miłosza.

## 2. Fakty o przedmiocie
- **Jeden wspólny bank i jeden podręcznik dla stomy i lekarskiego**, bez podziału na kierunki – egzamin jest praktycznie taki sam. Nie projektuj ścieżek kierunkowych.
- Głowa i szyja (CZA, MIE, JAM, NAC, NER, SZY) to rdzeń dla stomy: tu najgęściej pytania, tu najwięcej haseł wagi 3.
- Brzmienie pytań katedry zostaje; literówki bez wpływu na sens zostały celowo.
- Znane rozjazdy w repetytorium (splot szyjny C1–C4 vs C2–C4, włókna n. łzowego, podział śródpiersia, kąt łopatki) są opisane w raporcie – w podręczniku przyjmij wersję poprawną, bez wytykania książki.
- **Kolokwia z anatomii to zwykłe testy jednokrotnego wyboru** – ten sam format co egzamin, nie trzeba nowego typu pytania ani rozdzielania puli. Tryb kolosa (`kolos_scopes`) dla anatomii obecnie ma 0 zakresów: zakresy kolokwiów (które tematy na które kolokwium) ustal z Miłoszem w F2.

## 3. Fazy pracy
Każda faza kończy się raportem i czeka na „ok” Miłosza przed zapisem na prod.

### F1. Inwentaryzacja (tylko odczyt)
- Lista plików źródłowych: co jest, w jakim formacie, czy tekst jest wydobywalny (OCR?).
- 782 concepts: duplikaty, pojęcia za szerokie/za wąskie, rozkład na tematy, ile pytań na hasło, hasła bez pytań, pytania bez haseł.
- Pokrywanie się z hasłami innych przedmiotów (histologia, narząd żucia, fizjologia, farmakologia) – kandydaci na odsyłacze zamiast duplikatów.
- Stan UFO: ile pytań ma `korekta-legacy`, `wiedza-ogólna` bez cytatu (było 287), ile z 250 „do recenzji” nadal otwartych.
- Wynik: `STAN-ANATOMIA.md` w repo + krótkie podsumowanie w czacie.

### F2. Plan (zero zapisu)
- Spis rozdziałów: 1 temat ≈ 1 rozdział, z wagami sekcji (waga 3 ≤40%, liczona z pytań). **ANA-MIE (24 pytania) łączysz z ANA-JAM w jeden rozdział** – sama MIE nie wypełni 6–12 sekcji Kanonu. Inne zbyt małe tematy (np. ANA-OGL, 15 pytań) zgłoś z propozycją.
- Lista haseł po czyszczeniu: co zostaje, co scalasz, co dochodzi, co staje się odsyłaczem. **Bez DELETE**: zbędne concepts wyłączasz/scalasz zgodnie z `docs/hasla/IMPORT.md`, a `question_concepts` przepinasz.
- Kolejność: głowa i szyja najpierw.
- Zakresy kolokwiów do `kolos_scopes`: lista kolokwiów i przypisanych tematów do akceptu (wgrywasz po zatwierdzeniu, w F5).

### F3. Podręcznik (zenit-md-2)
- Pisz z repetytorium (Bochenek); [!POZA] („Uzupełnienie”) dla treści spoza książki.
- **KONTRAKT §14 Kanon**:
  - 6–12 sekcji po 300–1200 słów, maks. ~12k słów na rozdział;
  - ZAPAMIĘTAJ bez tytułu, potem haczyk kliniczny (dla głowy i szyi – stomatologiczny: znieczulenia, szerzenie zakażeń, urazy);
  - sekcje wagi 3 mają łańcuch przyczynowo-skutkowy lub analogię i „Wytłumacz prościej”;
  - [B] 1–2 na 1k słów, bez pseudo-nagłówków, ~13 słów na zdanie;
  - bez głosu autora; eponimy tylko jako nazwy struktur i klasyfikacji;
  - zero słów egzamin/kolokwium/wejściówka/klucz w prozie (poza Pułapką);
  - „(s. N)” na końcu akapitu, bibliografia bez stron, `:przypis[Autor, rok]`;
  - przebiegi, unerwienia, unaczynienia, przyczepy w tabelach; `:::roznicowanie` dla mylonych struktur (np. otwory czaszki, gałęzie V).
- Figury: sprawdź `figures` i istniejące SVG (np. `anat-mozg-przekroj.svg`), zaproponuj listę brakujących zamiast rysować w ciemno.
- Każdy rozdział: `npm run podrecznik:check` bez błędów, solver ≥0.85, repo = DB bajt w bajt (md5), toc, word_count, content_hash = sha256(md).
- Upload łatkami SQL z guardami md5 przed i po (`scripts/podrecznik/latki/`), pliki ≤45 KB, `$zq$`.
- Pierwszy rozdział (proponuję ANA-NER) → pokaż Miłoszowi → dopiero potem seria.

### F4. Hasła i fiszki
- Skill `hasla-fabryka`, zasilony oczyszczoną listą z F2. Kanon: ZAPAMIĘTAJ bez tytułu, obowiązkowa analogia, bibliografia bez stron, bez „kluczowy” i meta.
- Każde hasło ma dom (rozdział + sekcja); jedno hasło kanoniczne, reszta to odsyłacze `:h{slug przedmiot}`.
- Fiszki: co najmniej 1 na hasło wagi 3, ≥3 typy; flaga „często pytane” liczona z danych pytań.
- Niezależna recenzja agentem, który nie widział pisania.

### F5. Spięcie pytań z treścią
- Każde pytanie → sekcja rozdziału i hasła. Cel: **≤10% pytań bez §**.
- Bloki UFO zostają (standard i skrypty: pakiet `claude/ufo3/` w projekcie); gdzie podręcznik daje lepszy cytat niż `wiedza-ogólna`, popraw blok tym samym trybem (`apply_explanation_blocks`, kopia przed, `question_edits`, md5 po).
- Wgraj zatwierdzone zakresy kolokwiów do `kolos_scopes` i sprawdź w aplikacji, że sesja kolosa losuje tylko z właściwych tematów.
- Nie ruszaj `blocks_status` bez decyzji Miłosza (draft czeka na recenzję katedralną).
- Pytań nie dopisujemy w tej sesji. Jeśli widzisz luki (hasła wagi 3 bez pytań), daj listę – to osobna partia przez `ldek-fabryka`.

## 4. Zasady pracy
- Prod zmieniasz sam przez konektor Supabase, ale **każdy zapis dopiero po akcepcie Miłosza** dla danej fazy lub partii. Przed zapisem pokaż, co zmieniasz i ile wierszy. Zero DELETE/DROP/TRUNCATE.
- Kod i treść: gałąź → PR → merge dopiero na „merguj”.
- Repo = DB: każdy rozdział i każda partia ma plik w repo.
- Postęp: lista zadań w widżecie; `STAN-ANATOMIA.md` aktualizowany na koniec każdej sesji (co zrobione, co dalej, decyzje).
- Komunikacja: po polsku, na luzie, konkretnie, listy punktowane. Gdy coś jest niejasne merytorycznie – pytaj, nie zgaduj.

## 5. Pierwszy krok
Zrób punkt 0 i F1 (tylko odczyt), daj raport i listę decyzji do F2. Niczego nie zapisuj na prod.
