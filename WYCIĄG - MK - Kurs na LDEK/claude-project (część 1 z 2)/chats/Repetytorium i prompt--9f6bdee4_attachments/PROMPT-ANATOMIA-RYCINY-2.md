# Zadanie: ryciny do anatomii z Bochenka i Nettera (licencja `quote`, prawo cytatu)

Pracujesz dla Miłosza (Kurs na LDEK, kursnaldek.pl). Nie znasz tej sesji, więc wszystko, czego potrzebujesz, jest tu albo w repo. Pisz po polsku, na luzie, konkretnie, listy punktowane. Gdy coś jest niejasne merytorycznie albo technicznie i nie da się tego ustalić z repo ani z bazy, pytaj, nie zgaduj.

## 0. Zanim cokolwiek zrobisz

1. Przeczytaj nasz wspólny kontekst: repo `miuoshk/MKClaudeBrain` (cały, zwłaszcza pliki o Kurs na LDEK).
2. Repo platformy: `miuoshk/kursnaldek` (lokalnie u Miłosza: `/Users/miuoshk/Documents/Cursor/kursnaldek`). Przeczytaj:
   - `AGENTS.md` / `CLAUDE.md`,
   - `docs/anatomia/STAN-ANATOMIA.md` (stan anatomii na 28.11.2026),
   - `docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md` §5 (ryciny) i listę kodów błędów (`E-FIG`, `E-SRCREF`),
   - `scripts/podrecznik/import-figures.ts`, `scripts/podrecznik/lib/localFigures.ts` (funkcja `uploadLiteratureFigures`), `scripts/podrecznik/lib/quoteSources.ts`,
   - wzór gotowych rycin z literatury: `content/ryciny/biochemia/lit-bch-01-czasteczka-wody.json` (+ `.png`) i jak są osadzone: `content/biochemia/podrecznik/BCH-01.md` (szukaj `::rycina{id="lit-bch-01-`) oraz `content/biochemia/hasla/BCH-01/bch-woda-dipol.md`.
3. Baza: Supabase prod `unfcpipxraiyacyzqanh`, tabela `figures` (kolumny: id, subject_id, storage_path, width, height, alt, caption, category, pins, overlays, license, provenance, order_spec, status, published_at, content_hash, updated_at). Bucket: `podrecznik-ryciny`. Anatomia ma dziś **0 rycin**.
4. Klucze: `.env.local` w repo Miłosza na Macu (service role do prod). **Nigdy nie wypisuj kluczy** ani zawartości `.env.local`. Jeśli kopiujesz plik do innego środowiska, usuń kopię po pracy.

## 1. Stan anatomii (żeby wiedzieć, do czego przypinasz ryciny)

- Przedmiot `anatomia` (wspólny dla stoma i lekarskiego). Powłoki `lek-anatomia` i `stoma-anatomia` to paywall: **nie wpisuj do nich nic i ich nie ruszaj**.
- 15 rozdziałów w `content/anatomia/podrecznik/ANA-XXX.md`. Kody tematów: NER, CZA, NAC, JAM, SZY, OUN, RDZ, OBW, KON, KDO, TUL, SER, ODD, TRZ, MPL. Id rozdziału w bazie: `ana-ana-<kod małymi>`, np. `ana-ana-ner`. Sekcje to bloki `::sekcja{id="…"}`.
- 575 haseł w `content/anatomia/hasla/ANA-XXX/<id>.md`, opublikowane. Wszystko na prod.
- W rozdziałach nie ma dziś żadnej dyrektywy `::rycina`.

## 2. Źródła (folder na Macu Miłosza: `/Users/miuoshk/Downloads/Anatomia`)

- `Bochenek T1-Anatomia ogólna. Kości, stawy, więzadła, mięśnie.pdf`
- `Bochenek T2.pdf`
- `Bochenek T3.pdf`
- `Bochenek T4- Ośrodkowy Układ Nerwowy.pdf`
- `Bochenek T5- Układ Nerwowy Obowdowy. Układ nerwowy autonomiczny. Powłoka wspólna. Narządy Zmysłów..pdf`
- `dokumen.pub_netter-atlas-anatomii-czowieka-polskie-mian-7.pdf` (+ `.epub` tej samej książki)
- `Anatomia-czlowieka-Repetytorium-searchable.pdf`: **nie bierz z niego rycin**. To źródło tekstu, nie ilustracji.

Ustal z PDF-ów (strona tytułowa, metryczka) dokładne dane bibliograficzne każdego tomu: autorzy lub redaktor, tytuł, wydanie, wydawca, rok. Nie wpisuj ich z pamięci.

## 3. Ramy prawne: tego się trzymasz, bez wyjątków

Platforma już publikuje ryciny z podręczników jako cytat (art. 29 pr. aut., decyzja Miłosza z 17.11.2026, licencja `quote` w tabeli `figures`, ponad 3000 rycin w innych przedmiotach). Cytat jest dozwolony w uzasadnionym zakresie i do celu dydaktycznego, z podaniem źródła. Dlatego:

- **Każda rycina ilustruje konkretny fragment** naszego tekstu: sekcję rozdziału albo hasło, które bez obrazu jest trudne (przebieg, topografia, przekrój, otwory). Nie wycinasz rycin „bo są”, nie przenosisz tablic seriami i nie odtwarzasz atlasu.
- **Limit:** średnio 1–3 ryciny na sekcję. Na start najwyżej **120 rycin na cały przedmiot**. Więcej tylko za zgodą Miłosza.
- **Priorytet źródła:** najpierw Bochenek (polskie mianownictwo zgodne z naszym tekstem), Netter tylko tam, gdzie Bochenek nie ma czytelnej ryciny.
- **Każda rycina ma źródło** w podpisie i w `zrodlo.pozycja`. Bez rozpoznanego źródła skrypt jej nie wyśle i tak ma być.
- Rycina zostaje w całości z oryginalnymi opisami. Nie przerabiasz jej, nie przemalowujesz i nie usuwasz etykiet. Wolno tylko przyciąć do samej ryciny, bez nagłówka strony, numeru strony, sąsiednich rycin i tekstu książki.
- Znak wodny `© Kurs na LDEK` dokłada import automatycznie. Nie dodawaj własnego.

## 4. Fazy pracy

### Faza A: audyt źródeł (tylko odczyt)

Dla każdego PDF ustal i zapisz w `docs/anatomia/ryciny/AUDYT-ZRODEL.md`:
- liczbę stron i czy jest warstwa tekstu;
- jak numerowane są ryciny (np. „Ryc. 312”) i czy podpisy są na tej samej stronie;
- rozdzielczość skanu: wyrenderuj 3 przykładowe strony w 300 dpi i oceń, czy etykiety są czytelne po zmniejszeniu do 1200 px szerokości;
- dla Nettera: porównaj jakość PDF z EPUB-em i wybierz lepsze źródło (EPUB może mieć obrazy w wyższej rozdzielczości: sprawdź).

### Faza B: plan rycin (bez wycinania)

1. Przejdź rozdział po rozdziale i wskaż sekcje lub hasła, którym rycina realnie pomoże. Kolejność: najpierw głowa i szyja (NER, CZA, NAC, JAM, SZY), potem reszta.
2. Do każdej znajdź najlepszą rycinę w źródłach. Zapisz plan w `docs/anatomia/ryciny/PLAN.csv` z kolumnami:
   `id; temat; sekcja_id; haslo_id; zrodlo (Bochenek t. N | Netter); nr_ryciny; strona_pdf; co_pokazuje; dlaczego_tu`
3. Id ryciny: `lit-ana-<kod tematu małymi>-<krótki-slug>`, np. `lit-ana-ner-galezie-v3`, `lit-ana-cza-otwory-podstawy`. Tylko małe litery, cyfry i myślniki.
4. **Stop:** pokaż Miłoszowi plan (liczba rycin na temat + pierwsze 20 pozycji) i czekaj na akcept. Bez akceptu nie wycinasz.

### Faza C: wycinanie (partiami po 10–20, temat po temacie)

1. Renderuj stronę w 300 dpi (PyMuPDF / `pdftoppm`). Wytnij prostokąt samej ryciny. Zapisz `bbox` w punktach PDF i `dpi`.
2. Plik PNG nazwij dokładnie jak id: `<id>.png`. Trzymaj go **poza repo**, w osobnym katalogu, np. `~/ryciny-anatomia/`. Obrazy nie idą do gita.
3. Katalog w repo: `content/ryciny/anatomia/<id>.json`, dokładnie w tym formacie:

```json
{
  "id": "lit-ana-ner-galezie-v3",
  "plik": "lit-ana-ner-galezie-v3.png",
  "opis": "Nerw żuchwowy (V3): przebieg w dole podskroniowym i główne gałęzie",
  "alt": "Nerw żuchwowy (V3): przebieg w dole podskroniowym i główne gałęzie",
  "podpis": "Bochenek A., Reicher M., Anatomia człowieka, t. V, wyd. …, ryc. …",
  "pinezki": [],
  "nakladki": [],
  "licencja": "quote",
  "status": "draft",
  "zrodlo": {
    "pozycja": "Bochenek A., Reicher M., Anatomia człowieka, t. V, wyd. …, ryc. …",
    "pdf": "Bochenek T5- ….pdf",
    "strona_pdf": 123,
    "bbox": [x0, y0, x1, y1],
    "dpi": 300,
    "haslo": "ana-nerw-zuchwowy"
  },
  "zamowienie": { "kategoria": "anatomia" }
}
```

   - `opis` i `alt`: jedno rzeczowe zdanie po polsku, co widać. Bez „rycina przedstawia”. Bez numeru ryciny.
   - `podpis` i `zrodlo.pozycja`: dane bibliograficzne z faktycznej metryczki tomu + numer ryciny. Numer zostaje tylko tutaj.
   - `kategoria`: `anatomia` (dla przekrojów i schematów też `anatomia`, chyba że to wyraźnie schemat: wtedy `schemat`).
4. **Kontrola każdej partii:** zrób contact sheet (siatka miniatur z id) i obejrzyj go sam. Sprawdź, czy kadr jest kompletny (żadna etykieta ani linia wskaźnikowa nie ucięta), czy nie wpadł tekst książki i czy po zmniejszeniu da się czytać. Złe kadry popraw przed wysyłką.

### Faza D: źródła w kodzie (`quoteSources.ts`)

Funkcja `quoteSource()` przypisuje podpis do pełnej pozycji bibliograficznej regułami regex. **Uwaga, pułapka:** istniejąca reguła `/Netter|Norton/` mapuje na „Norton N.S., Netter’s Head and Neck Anatomy for Dentistry”, czyli **inną książkę**. Musisz:
- dodać regułę dla „Netter, Atlas anatomii człowieka, polskie mianownictwo, wyd. 7” **przed** regułą `/Netter|Norton/`, tak żeby atlas nie trafił do Nortona;
- dodać reguły dla Bochenka: osobno albo wspólnie dla tomów, z pełną pozycją z metryczki;
- dopisać testy jednostkowe (wzór w istniejących `*.spec.ts`): podpis Bochenka → pozycja Bochenka, podpis atlasu Nettera → pozycja atlasu, podpis Nortona → nadal Norton;
- uruchomić testy i typy (`npx tsc --noEmit`).

### Faza E: osadzenie w treści

1. W rozdziale wstaw `::rycina{id="<id>"}` jako osobny akapit zaraz po akapicie, który rycina ilustruje, w odpowiedniej `::sekcja`. Wzór: `content/biochemia/podrecznik/BCH-01.md`.
2. W haśle wstaw tę samą dyrektywę w części publicznej, przy opisie struktury. Wzór: `content/biochemia/hasla/BCH-01/bch-woda-dipol.md`.
3. W prozie **nie** pisz „patrz ryc. 312”, „rycina 5.4 pokazuje” itp. Walidator zgłosi to jako `E-SRCREF`. Numer ryciny żyje tylko w podpisie.
4. Bramki, wszystkie muszą być na zero błędów:
   - `npm run -s podrecznik:check -- --subject anatomia`
   - `npm run -s hasla:check -- --subject anatomia`
   - solver rozdziałów się nie zmienia (ryciny nie ruszają tekstu merytorycznego), ale jeśli zmieniasz tekst, puść `podrecznik:solver` dla tego tematu.

### Faza F: wgranie na prod (każda partia po akcepcie Miłosza)

Przed każdym zapisem pokaż Miłoszowi: ile rycin, z jakich tematów, contact sheet. Zapis dopiero po jego „ok”.

1. Na sucho: `npm run podrecznik:figures -- --subject anatomia --literatura ~/ryciny-anatomia --na-sucho --prod`. Sprawdź listy `missingFile` i `noSource`: obie muszą być puste.
2. Wysyłka jako szkic: to samo bez `--na-sucho`. Ryciny lądują w bucketcie i w `figures` ze statusem `draft`.
3. Sprawdź SQL-em: `select id, status, license, caption from figures where subject_id='anatomia' order by id;` i obejrzyj kilka rycin w aplikacji (podgląd rozdziału).
4. Publikacja: `--opublikuj` (opcjonalnie `--tylko <regex>` dla jednej partii).
5. Rozdziały i hasła ze zmienioną treścią (dyrektywy `::rycina`):
   - `npm run podrecznik:import -- --subject anatomia --topic ANA-XXX --prod` (status published się zachowuje),
   - `npm run hasla:import -- --subject anatomia --topic ANA-XXX --prod`, potem `npm run hasla:publish -- --subject anatomia --prod`.
6. Kontrola końcowa: `select count(*) from figures where subject_id='anatomia' and status='published';` = liczba rycin z planu dla wgranych tematów.

## 5. Zasady pracy (twarde)

- **Gałąź → PR → merge dopiero na „merguj” Miłosza.** Nazwa gałęzi: `anatomia/ryciny`. Commity małe, po temacie.
- **Repo = DB:** każdy wpis w `figures` ma swój JSON w `content/ryciny/anatomia/`.
- **Zero DELETE, DROP i TRUNCATE.** Błędną rycinę poprawiasz upsertem albo zostawiasz jako `draft`.
- Nie ruszaj `lek-anatomia`, `stoma-anatomia` ani rycin innych przedmiotów.
- Nie generuj rycin AI i nie rysuj ich „po swojemu”. To zadanie dotyczy wyłącznie cytatu z Bochenka i Nettera.
- Nie zmieniaj treści merytorycznej rozdziałów ani haseł poza wstawieniem dyrektyw `::rycina`.
- Postęp prowadź w widżecie zadań. Na koniec zaktualizuj `docs/anatomia/STAN-ANATOMIA.md` (sekcja „Ryciny”: ile, z czego, co dalej).

## 6. Raport końcowy dla Miłosza (krótko, w punktach)

- ile rycin wgranych i opublikowanych, w podziale na tematy i źródła (Bochenek t. I–V, Netter);
- które sekcje lub hasła zostały bez ryciny, choć by się przydała, i dlaczego (brak dobrej ryciny w źródłach, limit);
- problemy z jakością skanów;
- link do PR.
