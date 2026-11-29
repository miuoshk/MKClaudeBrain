# Kurs na Nauki Podstawowe — mapa przedmiotów, nomenklatura i zasady sprzątania (od Darka, 2026-11-23)

Czytaj przy każdej pracy nad folderem „Kurs na Nauki Podstawowe” na Dysku i nad pytaniami z nauk podstawowych w Supabase/GitHub.

## Nomenklatura batchy i ID
- Nazwa pliku/batcha: `PRZEDMIOT[KIERUNEK]-<typ><rok>-<termin>`, np. `ANATLEK-e2025-1` = egzamin z anatomii na lekarskim, 2025, termin 1.
- ZASADA: każdy prefiks zawiera kierunek (LEK/STO), także dla przedmiotów jednokierunkowych — dla klarowności na przyszłość (Darek, 2026-11-23).
- Typy: `e` egzamin, `z` zaliczenie, `m` mała teoria, `r` rozbój (całościowe zaliczenie przed egzaminem dla tych, co mają coś niezaliczone), `voc…` słówka z książek (angielski: `vocmed` = English for Medicine, `vocdent` = English for Dentistry, nr = Unit/Part). Propozycja (niezatwierdzona): `b` = baza o nieznanym pochodzeniu (np. stara baza biofizyki).
- `eXXXX-1` = rok nieznany (PATOMORSTO-eXXXX-1) — zostaje, celowo „undefined”.
- ID pytania na Dysku: `PREFIKS-batch-numer`, np. `ANATLEK-e2021-1-1` (wdrożone 2026-11-23 we wszystkich plikach; numery globalne jeszcze nieuporządkowane — kolejny etap).
- PiHM (Profesjonalizm i humanizm w medycynie, LEK rok 1): jeden prefiks `PIHMLEK`. Egzamin: `PIHMLEK-e2025-1`. Pytania autorskie na bazie pytań trzech katedr: `a` + kod katedry + nr batcha: `aPSYHUM1` (psychologia i humanizacja medycyny), `aSOCLEK1–3` (socjologia w medycynie), `aPSYCHI1–4` (psychiatria). Numery autorskie 1–500 ciągłe.
- SOCMEDSTO = socjologia medycyny — osobny przedmiot STOMATOLOGII (rok 1), nie PiHM. Batch `SOCMEDSTO-z-1` nie ma roku w oznaczeniu (zaliczenie, rok nieznany) — do ewentualnego doprecyzowania.
- Angielski stomatologia: prefiks `ANGSTO`, batche `ANGSTO-vocmed-1/2/3` (English for Medicine Unit 1–3) i `ANGSTO-vocdent-1/2/3` (English for Dentistry Part 1–3), jedna ciągła numeracja 1–1361 w całym przedmiocie (np. `ANGSTO-vocdent-3-1361`). Pliki angielskiego: inny format (pytanie zaczyna się „N. …”, `Poprawna:`), linia `ID:` dodana nad każdym pytaniem; bez dopisku „dorobione…” w nazwie.

## Plan ujednolicenia ID i pochodzenia (uzgodniony koncepcyjnie 2026-11-23, NIE rozpoczęty)
Zasady:
1. `questions.id` w bazie NIE zmieniamy (wisi na nim postęp użytkowników, powtórki, zgłoszenia, historia edycji).
2. Nowa kolumna `global_code` (dodatkowa, unikalna) = czytelny kod w formacie Dysku: `PREFIKS-batch-NNNN` (np. `ANATLEK-e2025-1-0412`). Do decyzji: 4 czy 5 cyfr.
3. Numeracja per PULA WIDOCZNOŚCI (zaakceptowane przez Darka):
   - przedmioty w pełni wspólne (anatomia, biofizyka, farmakologia): jedna numeracja na cały przedmiot, wspólna dla LEK i STO (prefiks mówi tylko o pochodzeniu);
   - przedmioty mieszane (histologia, fizjologia, biochemia): osobna numeracja per prefiks (HISLEK / HISSTO, FIZLEK / FIZSTO, BIOCHEMLEK / BIOCHEMSTO), każda od 1. Prefiks = pula widoczności: HISLEK obie, HISSTO tylko stoma; FIZLEK/BIOCHEMLEK tylko lek, FIZSTO/BIOCHEMSTO obie.
   - Uwaga: w histologii szersza pula = LEK, w fizjologii/biochemii szersza = STO. O widoczności decyduje `questions.tracks`; prefiks ma być z nim zgodny (sprawdzać automatycznie).
   - Duplikaty tego samego pytania między pulami przedmiotu mieszanego: zostaje jedna kopia w puli szerszej (histo → HISLEK, fizjo/biochem → STO).
   - Numer raz nadany jest stały; usunięte pytanie zostawia dziurę; nowe batche dostają kolejne numery. Kolejność nadania: rok → typ (e, r, z, m) → termin → kolejność w batchu.
4. Ujednolicić `batch_label` (pełny batch, np. `ANATLEK-e2025-1`), `source_exam`, `tracks` wg zasad przypisania.
5. Dopasowanie Dysk ↔ baza po treści (hashe `stem_hash_v3` / `content_hash_v3` + porównanie), niepewne → lista do ręcznego przeglądu.
6. Na końcu te same numery w plikach na Dysku (Dysk = baza 1:1).

Kroki (bez tąpnięcia dla użytkowników):
- Krok 0: raport dopasowań Dysk ↔ baza (tylko odczyt), w tym duplikaty między pulami.
- Krok 1: migracja dodająca pustą kolumnę `global_code` (addytywna).
- Krok 2: wypełnienie kodów/batchy partiami (dry-run → zapis → weryfikacja).
- Krok 3: zmiana `tracks` — jedyny krok zmieniający to, co widzą użytkownicy; wcześniej przegląd kodu aplikacji (liczniki, powtórki/SRS, fiszki, statystyki, cache katalogu) czy wszędzie respektuje filtr `tracks`, i akceptacja Darka. Zmiana musi przejść w pełni, bez tąpnięcia na platformie.
- Krok 4: przenumerowanie plików na Dysku.

## Wyjaśnienia
- Wyjaśnienia z plików .txt („stare wyjaśnienia”) są do wyrzucenia na stronie — docelowo wszędzie standaryzowane wyjaśnienia UFO.
- Nowe batche robimy bez wyjaśnień plikowych.
- Na stronie (Supabase) pytania są często już po korekcie: poprawione klucze, usunięte bezsensowne pytania, częściowo wgrane UFO. Dysk ≠ stan bazy — przy sprzątaniu baza ma pierwszeństwo co do treści/kluczy; Dysk daje pochodzenie (batch/źródło), którego w bazie często brakuje.
- GitHub (`miuoshk/KursNaLDEK`) to kod aplikacji; treść pytań żyje w Supabase (Miłosz: odchodzimy od repo jako źródła treści).

## Przypisanie pytań do kierunków/lat
Ogólna reguła dla przedmiotów, gdzie lekarski ma „trudniejszą” wersję (biochemia, fizjologia): pytania `...LEK` → tylko lekarski; pytania `...STO` → lekarski i stoma.

| Przedmiot | Zasada |
|---|---|
| Anatomia (ANATLEK, ANATSTO) | Ten sam program LEK i STO → wszystkie pytania (egzaminy i rozboje, LEK i STO) idą i na lekarski, i na stomę. |
| Angielski (ANGSTO) | Tylko stoma. |
| Biofizyka (BIOFIZLEK) | Pełna unifikacja: wszystko wszędzie (także 1. rok stomy). Lwia część pytań to stara baza pytań, którą Miłosz kiedyś wgrał — Darek ma ją w Excelu (dośle). |
| Choroby zakaźne (ZAKLEK, ZAKSTO) | Całe zakaźne (także pytania ZAKLEK) tylko dla stomy, rok 3. LEK ma egzamin później — na razie nie interesuje. Dawne zaliczenia i egzaminy razem (uczelnia zmieniła formę z zaliczenia na egzamin). |
| Farmakologia (FARLEK, FARSTO) | Wszystko wszędzie (ten sam program). Obecny układ w bazie (shared, rok 3) jest OK. |
| Fizjologia | FIZLEK → tylko lekarski; FIZSTO → lekarski i stoma (jak biochemia). Obecnie są tylko małe teorie FIZLEK. W bazie fizjologia jest teraz `shared` — do przeorganizowania. |
| Histologia (HISLEK, HISSTO) | Pytania z egzaminów LEK → i LEK, i STO. Pytania z egzaminów STO → tylko STO (STO = LEK + rozwój zęba itp.). Potwierdzone przez Darka. |
| Patomorfologia stomatologiczna (PATOMORSTO) | Tylko stoma, rok 2. |
| PiHM (PIHMLEK) | Tylko lekarski, rok 1. |
| Socjologia medycyny (SOCMEDSTO) | Tylko stoma, rok 1. |
| Biochemia | BIOCHEMLEK → tylko LEK; BIOCHEMSTO → i LEK, i STO. W bazie obecnie syf (shared 2084 + stoma-biochemia 10), biochemia nie była wgrywana z klasycznych .txt — do przeorganizowania wg tej reguły, w osobnym etapie. |
| Mikrobiologia (obecna, shared r2, 560 pyt.) | To mikrobiologia TYLKO dla stomy. Mikrobiologii lekarskiej jeszcze nie robiliśmy (inny rok, inny program). |
| Mikrobiologia jamy ustnej | Tylko stoma. |
| Anatomia i fizjologia narządu żucia (STO rok 2) | Obecnie „straszny syf” — na później, nie ruszać. |
| Puste przedmioty w bazie | Zostają na razie jak leżą. |

## Stan bazy Supabase (produkt `knnp`, odczyt 2026-11-23)
Pytania siedzą w przedmiotach `track = shared` i w kilku stomatologicznych/lekarskich; przedmioty `lek-*` i `stoma-*` o tej samej nazwie co `shared` są puste (0 tematów):
- shared: anatomia (r1, 1568 pyt.), biofizyka (r1, 852), histologia (r1, 1193), biochemia (r2, 2084), fizjologia (r2, 933), mikrobiologia (r2, 560), farmakologia (r3, 2426)
- lekarski: lek-prof-humanizm (r1, 608)
- stomatologia: stoma-angielski (r1, 1361), stoma-socjologia (r1, 64), stoma-patologia (r2, 577), stoma-biochemia (r2, 10), stoma-mikrobio-ju (r2, 465), stoma-narzad-zucia (r2, 111), stoma-zakazne (r3, 883)
- puste placeholdery: lek-biologia-mol, lek-immunologia, lek-patofizjologia, lek-mikrobio, lek-angielski, stoma-biologia, stoma-chemia, stoma-mikrobio, stoma-okulistyka, stoma-interna (+ puste lek-/stoma- duplikaty przedmiotów shared)

### Pola pochodzenia w tabeli `questions` (stan 2026-11-23)
- `id` (text) — chaos: inny wzór w każdym przedmiocie (np. `ana-cza-001`, `HIST-01-001`, `physio-exam-607`, `zaklek-690`, `zaksto-z2026-1-9`, `eng-u1-001`); w anatomii 11 wzorów.
- `batch_label`, `source_exam`, `source_code` — wypełnione wybiórczo: pełne w anatomii, farmakologii (batch), angielskim, patomorfologii, PiHM; brak w mikrobiologii, narządzie żucia, stoma-biochemii; częściowo w fizjologii (195/933), biofizyce (139/852), histologii (339/1193 batch).
- `tracks` (text[]) — ISTNIEJE i aplikacja już po nim filtruje pytania (`lib/content/topicTrackVisibility.ts`: NULL/pusta = oba kierunki, `{lekarski}` / `{stomatologia}` = tylko ten). Ustawione już: histologia 279× `stomatologia`, biochemia 1396× `lekarski`, biofizyka 69× `lekarski`. Topics też mają `tracks`.
- Są hashe treści: `content_hash`, `content_hash_v2`, `stem_hash_v3`, `content_hash_v3`; `duplicate_of`.

### Jak aplikacja mapuje przedmioty (repo, 2026-11-23)
- `features/shared/server/subjectScope.ts`: model „kanon + powłoki”. Kanoniczny subject (`anatomia`, `histologia`, `biofizyka`, `biochemia`, `fizjologia`, `mikrobiologia`, `farmakologia`) trzyma całą treść, a `stoma-*`/`lek-*` to powłoki UI/entitlementu.
- Filtrowanie per pytanie po kierunku działa przez `questions.tracks` (patrz wyżej) — reguły LEK/STO da się wdrożyć danymi, po weryfikacji, że wszystkie ścieżki aplikacji respektują filtr.
- `lib/content/catalogSubjectVisibility.ts`: w katalogu stomy ukryte `stoma-fizjologia`, `stoma-mikrobio`, `stoma-mikrobio-ju`; globalnie ukryta `lek-fizjologia` (od 22.11.2026).
- Repo nie zawiera przedmiotów KNNP spoza bazy (jedyne inne ID: `lek-zakazne`, `stoma-patomorfologia` — tylko w testach/fixtures).

### Rozbieżności baza vs ustalenia (do sprzątania)
- Fizjologia: `shared`, a FIZLEK ma być tylko LEK.
- Mikrobiologia: `shared`, a ma być tylko stoma (obecnie w katalogu stomy ukryta).
- Biochemia: `shared` + `stoma-biochemia`, a ma być wg reguły LEK/STO.
- Histologia: `shared`, a HISSTO ma być tylko stoma (279 już ma `tracks = stomatologia` — sprawdzić czy to dokładnie HISSTO).
- Mikrobiologia jamy ustnej: 465 pytań, ale ukryta w katalogu stomy.

## Struktura folderu PRZEDMIOTY na Dysku (od 2026-11-23 = jedyne miejsce plików przedmiotów)
`Kurs na Nauki Podstawowe / PRZEDMIOTY / <rok><pula> / <Przedmiot> / <podfolder>`. Pula = widoczność: `wspólne` (LEK+STO), `LDEK` (tylko stoma), `LEK` (tylko lekarski) — odpowiada przypisaniu kierunków powyżej. Foldery `Inne` w przedmiotach — na razie pomijane.
- 1wspólne: Anatomia (Egzaminy, Rozboje), Biofizyka (Egzaminy), Histologia (LEK) (Egzaminy)
- 1LDEK: Histologia (STO) (Egzaminy), Socjologia medycyny (Zaliczenia), Język angielski (Przerobione zestawy z Quizleta), Chemia medyczna, Biologia z genetyką
- 1LEK: Profesjonalizm i humanizm (Egzaminy, Pytania autorskie, PiHM Psychiatria, PiHM Władyka), Biologia molekularna, Genetyka
- 2wspólne: Biochemia (STO), Fizjologia (STO); 2LEK: Biochemia (LEK) (Egzaminy, Małe teorie), Fizjologia (LEK) (Małe teorie)
- 2LDEK: Patomorfologia (Egzaminy), Mikrobiologia jamy ustnej (Egzaminy)
- 3wspólne: Farmakologia (Egzaminy); 3LDEK: Choroby zakaźne (**Egzaminy i zaliczenia** — całe zakaźne, także ZAKLEK, tylko dla stomy); 3LEK: pusty
- Brak folderu na „zwykłą” mikrobiologię (stoma) i narząd żucia (na później).
- W podfolderach leży źródło batcha (`BATCH.pdf` + surowy `BATCH.txt`) i obok wersja `BATCH - dorobione i ze starymi wyjaśnieniami.txt`.

## Historia sprzątania Dysku 2026-11-23
- Wszystkie .txt (poza angielskim) mają w nazwie dopisek „ - dorobione i ze starymi wyjaśnieniami”.
- Usunięto z nagłówków/raportów linie z nazwami plików źródłowych (7× ANATLEK, SOCMEDSTO-z-1, 13× HISLEK). PIHMLEK-e2025-1 ma jeszcze `ŹRÓDŁO: PIHM-e2025.txt` w raporcie (celowo).
- ANAT-* → ANATLEK-* (nazwy i ID). Dawne Google Docs FARLEK/HISLEK-e2026-1 zamienione na .txt.
- Wszystkie ID mają batch; każdy prefiks kończy się na LEK/STO; brak duplikatów ID.
- 113 plików .txt (107 „dorobione” + 6 ANGSTO) przeniesiono z folderu „- dorobione i ze starymi wyjaśnieniami” do PRZEDMIOTY (obok źródeł; PiHM autorskie → nowy podfolder „Pytania autorskie”; 6 zrzutów ekranu patomorfologii → luzem w 2LDEK/Patomorfologia). Podfolder zakaźnych przemianowany na „Egzaminy i zaliczenia”. Pusty folder „- dorobione…” przeniesiony do kosza.
- Uwaga techniczna: konektor Dysku może przenosić/usuwać tylko pliki, które sam utworzył (`canMoveItemWithinDrive`/`canTrash` false dla pozostałych). Wtedy: przeglądarka wbudowana → zaznacz → Ctrl+Alt+M (Przenieś) → lupa → wklej URL folderu docelowego (sprawdź ścieżkę na dole okna) → Przenieś; kosz: zaznacz → Delete. Schowek (Ctrl+X/V) w Dysku nie działa bez uprawnień do schowka.
