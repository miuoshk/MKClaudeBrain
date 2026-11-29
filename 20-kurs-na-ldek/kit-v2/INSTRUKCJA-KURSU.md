# Instrukcja dla nowego czatu: prezentacje Kursu na LDEK

Wersja 2.1 · 13 listopada 2026 (2.1: builder v2, pełny łuk, literatura EN, endodoncja). Zastępuje wersję z 26 października 2026 (stara szata: ciemna zieleń `#002A27`, DM Serif Display). Przeczytaj całość przed pierwszym ruchem. Potem pracuj samodzielnie do końca; pytaj tylko o to, czego nie da się ustalić z plików.

Kolejność ważności, gdy coś się wyklucza:

1. Ta instrukcja.
2. `Materialy marki/prezentacje/PREZENTACJE.md` (siatka, typografia, kolory).
3. `claude/AUDYT_PREZENTACJI_2026-11-12.md` (diagnoza starych prezentacji; część zaleceń Miłosz odrzucił, patrz §2).

---

## 1. Kontekst

- **Użytkownik:** Miłosz, student stomatologii (SUM), prowadzi z tych prezentacji zajęcia na żywo.
  - Pisz po polsku, na „Ty”, na luzie, ale fachowo.
  - Wyliczenia zawsze w punktorach. Bezpośredni feedback, bez pochwał i bez zwrotów brzmiących jak AI.
- **Odbiorcy:** lekarze dentyści z Ukrainy przed egzaminem nostryfikacyjnym. Znają polski dobrze. Nie upraszczaj języka i nie zakładaj bariery językowej; prezentacja ma być dobra dla każdego lekarza.
- **Produkt:** edytowalny PPTX z notatkami prelegenta. PDF tylko na prośbę.
- **Dwa formaty:**
  - A. Kurs na LDEK: wykłady z 8 przedmiotów (38 wykładów wg arkusza „Program nauki”, Drive `1sUDZIQi2z_rv3nmyrKpi4UwxblY2vlhJ5qUEvQVEJm8`).
  - B. Zajęcia na uczelni: seminaria Miłosza z jednego rozdziału (§18).

---

## 2. Dwanaście zasad, które decydują o jakości

1. **Baza treści to polski podręcznik.** Z literatury anglojęzycznej i z sieci bierzemy ryciny, zdjęcia i aktualizacje, a nie tok wykładu.
2. **Treści nie tniemy dla objętości.** Wolno i trzeba być szczegółowym; Miłosz sam przeskakuje. Gdy slajd się nie mieści, powstaje drugi slajd, a pismo zostaje.
3. **Forma akademicka.** Żadnych slajdów-pytań, quizów, „pułapek egzaminacyjnych”, słów „egzamin”, „LDEW” ani „na teście” na slajdach. Pytania do sali trafiają do notatki.
4. **Bez czasu.** Żadnych minut na slajdach, w planie ani w nazwie. Bez „wykład 2 z 3” i „część N”.
5. **Marka:** pełny łuk zębowy (16 kuleczek i słońce; `zenit/logo/znak-pelny/`, nie przycięty znak kompakt) i napis „Kurs na LDEK”. Napis „zenit.stomatologia” nie pojawia się nigdzie: ani na slajdzie, ani w tekście alternatywnym, ani w metadanych pliku.
6. **Okładka:** nazwa przedmiotu jako tytuł, pod nią punktory z zakresem wykładu, stonowana rycina ton w ton.
7. **Różnorodność form.** Katalog z §7 ma 32 wzorce; wykład używa co najmniej 10 i nie powtarza wzorca więcej niż 2 razy pod rząd.
8. **Schematy w jednej gramatyce** (§8), duże, czytelne z końca sali.
9. **Zdjęcie zamiast opisu.** Wszystko, co rozpoznaje się wzrokiem, ma zdjęcie lub rycinę ze źródłem.
10. **Złota kropka** oznacza treść bardzo często pytaną (§9). Bursztyn nie ma innych zastosowań.
11. **Notatka prelegenta to tekst do powiedzenia**, z rozszerzeniem i ciekawostką (§11).
12. **Zero slopu** (§10): każdy punkt to sprawdzalny fakt, każdy element graficzny coś znaczy.

Zalecenia z audytu, które zostały odrzucone i nie obowiązują: cięcie objętości do 45 slajdów, slajdy-pytania, ramka „Pułapka LDEW”, limit 90 słów notatki, upraszczanie języka.

---

## 3. Gdzie co leży

| Co | Gdzie |
|---|---|
| Polskie podręczniki (PDF + TXT z numerami stron) | Mac: `~/Downloads/Claude prezentacje/_zach_src`, `_pedo_src`, `_prot_src`, `_perio_src`, `_blony_src`, `_chir_src`; nowe rozdziały przychodzą z Drive lub w czacie |
| Literatura uzupełniająca po angielsku (PDF) | Drive, folder `1nLQJbu64oy-IwHElpFcN6KLii5xErbP1` (§5.2) |
| Stare prezentacje (v1) | Drive `1iONvqa16PUNuNfnYBAkfAKsHktHQBd-E`; Mac `~/Downloads/Claude prezentacje/` |
| Szata graficzna | Mac, podłączony folder `Zenit Stomatologia/Materialy marki/`: `prezentacje/PREZENTACJE.md`, `prezentacje/szablon-zenit-prezentacja.pptx`, `prezentacje/zrodla-szablonu/` (`build.js`, `fix.py`), `tokeny/`, `font/`, `zenit/logo/znak-pelny/` |
| Rośliny Köhlera (42 tablice) | `Materialy marki/ryciny-kohler/`: `svg-krem/`, `svg-mech/`, `svg-zielen/`, katalog zastosowań w `ZIELNIK.md` |
| Ryciny stomatologiczne (46 + 7) | Mac: `~/Desktop/RYCINKI FINAL/FINAL tura3-stomatologia 2/` i `FINAL tura4-uzupelnienia/`: `svg-krem/`, `svg-mech/`, `svg-oryginal/`, `svg-web/`, `manifest.csv` (źródła), `audyt-produkcyjny.csv` (decyzje) |
| Wzór wyglądu slajdów | artefakt „Mockup prezentacji · Kurs na LDEK”: https://claude.ai/artifact/5E7cbDKPLSj8APyxK4PFgX |
| Wzór schematów i złotej kropki | repo `miuoshk/KursNaLDEK`, `content/farmakologia/notatki/`, `public/img/ryciny/` |
| Narzędzia v1 (render, przycinanie, pobieranie zdjęć) | Mac: `~/Downloads/Claude prezentacje/tools/` |

Dostęp:

- Mac: `device_list_dir`, `device_bash` (foldery pod `$HOME/mnt/<nazwa>`), `device_stage_files` do kontenera, `device_commit_files` z powrotem.
- Drive: `search_files` z zapytaniem `parentId = 'ID'`. Duże pliki pobieraj przez `device_bash`: `curl -L "https://drive.usercontent.google.com/download?id=ID&export=download&confirm=t"`, w pętli po kawałku poniżej 170 s, bez `nohup` (proces w tle ginie).
- Kopia tej instrukcji na Macu (`~/Downloads/Claude prezentacje/INSTRUKCJA_NOWY_CZAT_PREZENTACJE.md`) jest stara. Obowiązuje wersja z projektu.

---

## 4. Jak wycinać książkę: treść

### 4.1 Podręczniki bazowe

| Przedmiot | Podręcznik bazowy | Źródło |
|---|---|---|
| Stomatologia zachowawcza | podręcznik z `_zach_src` (rozdz. 10 i 12: U. Kaczmarek; pełny opis weź ze strony tytułowej PDF) | `_zach_src` |
| Stomatologia dziecięca | Olczak-Kowalczyk (red.), 2017; w wielu miejscach nieaktualna | `_pedo_src` |
| Protetyka | podręcznik z `_prot_src` (pełny opis weź ze strony tytułowej PDF) | `_prot_src` |
| Periodontologia | Górska R. (red.), *Periodontologia*, wyd. 3.1, Edra 2022 | `_perio_src` |
| Choroby błon śluzowych | Górska R. (red.), *Choroby błony śluzowej jamy ustnej*, Edra 2023 (skany) | `_blony_src` |
| Chirurgia stomatologiczna | Rahnama (red.), *Chirurgia stomatologiczna i szczękowo-twarzowa*, t. 1–3, PZWL 2024 | `_chir_src` |
| Endodoncja, Ortodoncja | brak folderu źródłowego; poproś o rozdziały | |

Opis bibliograficzny bierz ze strony tytułowej pliku, nie z pamięci.

### 4.2 Czytanie

- Czytaj cały TXT rozdziału, strona po stronie. Streszczenie ani pierwsze 30% nie wystarczą.
- **Źródła z Drive bywają celowo „zatrute”** (wykryte 26.10.2026 w obu książkach Górskiej): wstawki są w TXT i w skanie PDF, więc porównanie z PDF ich nie wykrywa. Przykłady: akapit o metamfetaminie jako leku przyzębia, fikcyjni autorzy („Jan Kowalski”), podmienione liczby (HbA1c 7,5% zamiast 7,0%, IFN-β zamiast IFN-γ).
  - Przed budową puść osobnego agenta-audytora, który przeczyta wszystkie TXT i wypisze podejrzane miejsca.
  - Każdą liczbę i każdą dziwną tezę potwierdź w drugim źródle.
  - Rozdziały cytuj bez autorów rozdziału, chyba że są potwierdzone.

### 4.3 Co wycinać

Bierz zawsze:

- definicje i kryteria rozpoznania, w brzmieniu pozwalającym odróżnić jednostkę od sąsiednich,
- klasyfikacje w całości, z progami liczbowymi i rokiem klasyfikacji,
- każdą liczbę: wymiar, czas, stężenie, dawkę, odsetek, wiek; zawsze z jednostką,
- mechanizmy jako ciąg przyczyna → skutek, do ostatniego ogniwa widocznego klinicznie,
- objawy, które różnicują (co ma A, czego nie ma B),
- wskazania i przeciwwskazania, z uzasadnieniem w jednym zdaniu,
- kolejność kroków zabiegu, narzędzia, materiały i ich parametry,
- powikłania, błędy i postępowanie po nich,
- wyjątki od reguły i eponimy z objaśnieniem, czym są.

Pomijaj:

- historię dyscypliny i życiorysy (najwyżej jedno zdanie jako ciekawostka w notatce),
- wstępy, przejścia i zdania organizujące tekst,
- powtórzenia z innego wykładu (wystarczy odsyłacz w notatce),
- opisy metodyki cytowanych badań i listy nazwisk z datami,
- treści organizacyjno-prawne bez znaczenia klinicznego.

Treści nieaktualnej nie pomijaj po cichu: na slajd idzie wersja aktualna z pigułką „Aktualizacja”, a notatka mówi, co podaje podręcznik i skąd jest korekta (§14).

### 4.4 Arkusz wycinki

Zanim powstanie pierwszy slajd, zrób plik `wycinka.md`: jeden wiersz na fakt.

| Pole | Zawartość |
|---|---|
| fakt | jedno twierdzenie własnymi słowami, terminologia jak w podręczniku |
| strona | numer strony z TXT, numer tabeli lub ryciny |
| typ | definicja · klasyfikacja · liczba · mechanizm · obraz kliniczny · badanie · różnicowanie · postępowanie · lek · powikłanie · wyjątek |
| forma | wzorzec slajdu z §7 |
| kropka | tak / nie (§9) |
| rycina | numer ryciny z podręcznika albo „szukać” |

Zasady:

- Nie przepisuj zdań z książki. Jedno zdanie podręcznika z trzema faktami to trzy wiersze.
- Kontrola kompletności: po napisaniu treści przejdź śródtytuły rozdziału i odhacz każdy. Pominięte rzeczy wypisz w raporcie.
- Spis rycin i tabel rozdziału (numer, strona, co pokazuje) zrób od razu; to lista zakupów do §5.

### 4.5 Od treści do formy

| Typ treści | Wzorzec (§7) |
|---|---|
| definicja | Definicja; przy kilku pojęciach Kafle |
| klasyfikacja jednowymiarowa | Tabela albo Skala |
| klasyfikacja dwuwymiarowa | Macierz |
| progi i wartości | Liczby |
| mechanizm, etiopatogeneza | Łańcuch przyczynowo-skutkowy albo Schemat |
| budowa, topografia | Rycina z oznaczeniami, Przekrój warstwowy |
| obraz kliniczny | Rycina i punkty, Atlas |
| obraz radiologiczny | Zdjęcie RTG |
| różnicowanie | Różnicowanie, Dwie ryciny |
| wybór postępowania | Algorytm |
| przebieg zabiegu | Kroki zabiegu |
| rozwój, gojenie, terminy | Oś czasu |
| lek, materiał | Karta leku lub materiału |
| powikłania | Punkty i ciemna karta, Tabela |
| dwa stany, dwie metody | Dwie kolumny |

Rytm jednostki chorobowej (z farmakologii Kursu na LDEK): w jednym zdaniu → skąd się bierze → jak wygląda → jak rozpoznać → co robić → co może pójść źle. Każdy z tych kroków ma inny wzorzec slajdu, więc rytm sam daje różnorodność.

---

## 5. Jak wycinać książkę: ryciny i zdjęcia

### 5.1 Kolejność źródeł

1. Polski podręcznik bazowy: ryciny, do których tekst się odwołuje.
2. Literatura uzupełniająca z Dysku (§5.2): gdy rycina z podręcznika jest słabym skanem, czarno-biała, za mała albo jej brak.
3. Sieć, zawsze z podaniem źródła: Wikimedia Commons, DermNet, NIDCR, artykuły w otwartym dostępie (Cureus, BMC, MDPI, PMC). Zgoda Miłosza z 26.10.2026: prezentacje są na jego użytek, licencja nie blokuje, ale źródło musi być podane.

Nie używamy: obrazów generowanych przez AI jako rycin klinicznych lub anatomicznych, zdjęć stockowych, zdjęć ze znakiem wodnym, portretów osób.

### 5.2 Literatura uzupełniająca na Dysku

| Przedmiot | Książka | Uwaga |
|---|---|---|
| Zachowawcza | Sturdevant's Art and Science of Operative Dentistry, wyd. 7 | preparacje, narzędzia, adhezja |
| Endodoncja | Cohen's Pathways of the Pulp | anatomia kanałów, RTG, etapy leczenia |
| Periodontologia | Lindhe, Clinical Periodontology and Implant Dentistry, wyd. 5 | tylko histologia, anatomia i chirurgia; klasyfikacja sprzed 2017, nazewnictwa stamtąd nie bierz |
| Błony śluzowe | Neville, Oral and Maxillofacial Pathology; Pocket Atlas of Oral Diseases | zdjęcia kliniczne i histologia |
| Dziecięca | McDonald and Avery's Dentistry for the Child and Adolescent, 2021 | |
| Ortodoncja | Graber, Orthodontics: Current Principles and Techniques, 2017 | |
| Protetyka | Rosenstiel, Contemporary Fixed Prosthodontics | tylko protetyka stała |
| Radiologia | atlas Oral Radiology; Różyło (PL) | do slajdów RTG w każdym przedmiocie |
| Chirurgia | Rahnama t. 1–3 (PL) | po angielsku brak |

Luki: protezy ruchome i całkowite, zaburzenia czynnościowe (Okeson), chirurgia po angielsku (Hupp, Fragiskos), atlas anatomii. Tam szukaj w sieci.

### 5.3 Szukanie ryciny w książce

- `pdftotext -f A -l B -layout ksiazka.pdf -` i wyszukanie podpisów (`Fig.`, `Ryc.`) ze słowem kluczowym; z tego krótka lista stron.
- Obejrzyj stronę, zanim wytniesz: `pdftoppm -r 110 -f N -l N`.
- Sprawdź, czy rycina pokazuje dokładnie to, co mówi slajd (ten sam ząb, ta sama postać choroby, ta sama projekcja). Niepasującej ryciny nie dajemy „dla ozdoby”.

### 5.4 Technika wycinania

- E-book z osadzonymi obrazami: `pdfimages -j -f N -l N` daje oryginalną rozdzielczość. To zawsze pierwsza próba.
- Skan: `pdftoppm -r 300 -f N -l N` dla pojedynczej ryciny, 200 dpi dla całostronicowej. Po jednej stronie naraz (cały plik w 300 dpi przekracza limit czasu).
- Kadr: sam obraz. Bez podpisu, numeru ryciny, paginy i sąsiedniego tekstu. Litery A, B, C wewnątrz ryciny zostają, jeśli podpis na slajdzie się do nich odwołuje.
- Po wycięciu: `tools/trim.py`, wyprostowanie skanu, delikatne wyrównanie poziomów przy pożółkłym papierze. Bez wyostrzania, bez powiększania przez AI.
- Zdjęć RTG nie koloruj i nie zmieniaj kontrastu poza wyrównaniem poziomów.
- Rozdzielczość: co najmniej 150 px na cal wyświetlanej szerokości, docelowo 200. Rycina na pół slajdu (ok. 6,5 cala) potrzebuje około 1000–1300 px szerokości. Mniejszej nie rozciągaj: daj ją do Atlasu albo znajdź lepszą.
- Format: zdjęcia JPEG 88–92, rysunki kreskowe i RTG PNG.
- Proporcji nie zmieniamy. Przycięcie do ramki wolno zrobić tylko wtedy, gdy nie obcina niczego diagnostycznego.
- Długi, płaski pasek zdjęć rozłóż na dwa rzędy.
- Obejrzyj każdy wycięty plik przed użyciem.

### 5.5 Oznaczenia i podpis

- Angielskie lub niemieckie etykiety na rycinie: przetłumacz. Jeśli tło pod etykietą jest jednolite, zakryj ją i nałóż polską (wzorzec „Rycina z oznaczeniami”); jeśli nie, zostaw numery lub litery i daj polską legendę obok.
- Podpis pod ryciną, pismo 12–14 pt, kolor las:
  - książka: `Neville i wsp., Oral and Maxillofacial Pathology, wyd. 4, ryc. 10-23`,
  - podręcznik bazowy: `Górska R. (red.), Periodontologia, 2022, ryc. 4.5`,
  - sieć: `Wikimedia Commons, autor, CC BY-SA 4.0` albo `DermNet`; pełny URL i data dostępu w notatce i w bibliografii,
  - schemat własny: bez podpisu na slajdzie, w notatce „schemat własny na podstawie: …”.
- Wydanie i numer ryciny przepisuj z pliku. Nie zgaduj.

### 5.6 Ile i gdzie

- Rycina, zdjęcie albo schemat na co najmniej 45% slajdów treści; nie więcej niż 3 slajdy czysto tekstowe pod rząd.
- Każda jednostka rozpoznawana wzrokiem (błony śluzowe, przyzębie, zmiany kości, urazy) ma zdjęcie kliniczne, a jednostka radiologiczna zdjęcie RTG.
- Zdjęcie zajmuje co najmniej 50% powierzchni pola treści. Małych „znaczków” w rogu nie robimy.
- Tekst nigdy nie leży na zdjęciu.

---

## 6. Szata graficzna

Źródłem jest `PREZENTACJE.md` z pakietu marki (ten sam system obejmuje Kurs na LDEK). Skrót tego, co wiąże, i odstępstwa dydaktyczne.

### 6.1 Siatka, kolory, pismo

- Slajd 16:9, 33,87 × 19,05 cm (13,333 × 7,5 cala), siatka 1920 × 1080 px; 1 px = 0,5 pt.
- Marginesy 128 px z boków i od góry; stopka w pasie 64–160 px od dołu.
- Karty: białe, obramowanie 1 px mgła `#CFDBD1`, zaokrąglenie 22 px (małe kafle 14 px, pigułki pełne). Bez cieni, gradientów i obrazków w tle.
- Kolory:
  - tło treści kość `#F7F3E8`; okładka, przekładki i zakończenie butelka `#173A2A`,
  - tekst butelka `#173A2A`, drugorzędny las `#4A6E52`; na ciemnym krem `#EFE4C6` i `#C9D6CB`,
  - zieleń `#2F5A33`, szron `#E4ECE5`, mgła `#CFDBD1`, porost `#AFC2B3`, patyna `#87A08F`, mech `#5E7F6A`,
  - ciepłe tła: `#F6F1E1` z obwódką `#C9B37F`; zagrożenie: tło `#F3D9D2`, tekst `#8F2F22`,
  - bursztyn `#E9A53A` wyłącznie jako kropka: w znaku i jako złota kropka (§9). Nigdy tło, tekst, linia ani wypełnienie pola.
- Krój: Hanken Grotesk, pliki statyczne z `Materialy marki/font/`. W PowerPoincie nazwy `Hanken Grotesk` (400), `Hanken Grotesk SemiBold` (600), `Hanken Grotesk ExtraBold` (800). Bez zainstalowanych fontów PowerPoint podstawi Arial, więc sprawdź `fc-list | grep -i hanken` przed renderem i przypomnij o instalacji na komputerze, z którego idzie pokaz.

| Rola | PowerPoint | Uwagi |
|---|---|---|
| tytuł okładki (nazwa przedmiotu) | 56–64 pt, 800 | jedna lub dwie linie |
| punktory okładki | 20 pt, 400 | 3–5 pozycji |
| tytuł przekładki | 72–80 pt, 800 | litera bloku jako etykieta nad tytułem |
| etykieta sekcji | 18 pt, 700, wersaliki, rozstrzelenie | kolor las |
| tytuł slajdu | 34–40 pt, 800, tracking −1 pt | najwyżej 2 wiersze |
| tekst, punkty | 18–20 pt, 400 | interlinia 1,3–1,4 |
| nagłówek karty lub kafla | 20–22 pt, 800 | |
| liczba na kaflu | 42–54 pt, 800 | jednostka 24 pt |
| komórka tabeli | 16–18 pt | nagłówek tabeli 700 |
| etykiety w schemacie | min. 16 pt | |
| podpis źródła ryciny | 12–14 pt | jedyny tekst poniżej 16 pt |
| stopka | 16–18 pt | „Kurs na LDEK · Przedmiot” i numer |

### 6.2 Odstępstwa od `PREZENTACJE.md` (świadome)

- Marka pokazów firmowych to znak zenit z nazwą; u nas pełny łuk (`zenit/logo/znak-pelny/`, wersja krem na ciemnym, zieleń na jasnym; w kit_v2 gotowe `art/luk-krem.png` i `art/luk-zielen.png`) i napis „Kurs na LDEK” krojem 800. Z pliku SVG usuń `<title>` i `aria-label`, bo zawierają nazwę marki.
- Limit „5 punktów po 12 słów” nie obowiązuje. Nasz limit: 6 punktów, punkt do 2 wierszy; więcej treści oznacza kolejny slajd.
- Zdjęcia kliniczne i RTG są podstawą wykładu (zakaz „zdjęć zębów” dotyczy pokazów firmowych).
- Dochodzą wzorce dydaktyczne z §7, których szablon firmowy nie ma.
- Tytuł-zdanie stosujemy tam, gdzie slajd coś twierdzi („BoP poniżej 10% miejsc oznacza zdrowe dziąsło”). Tabela, atlas i klasyfikacja mogą mieć tytuł-nazwę.

### 6.3 Okładka, stopka, przekładka

- **Okładka:** tło butelka; tytuł = nazwa przedmiotu („Periodontologia”); pod nim 3–5 punktorów z zakresem wykładu (kropki w kolorze mech); lewy dół: łuk w kremie (ok. 66 px wysokości na siatce 1920) i „Kurs na LDEK” krojem 800, 20 pt; po prawej rycina częściowo za krawędzią, ton w ton: plik `svg-krem` z kryciem 25% albo `svg-mech` z kryciem 80%. Bez etykiety „wykład N z M”, bez daty, bez numeru slajdu.
- **Stopka slajdów treści:** z lewej łuk w zieleni (36 px wysokości), „Kurs na LDEK”, kropka, nazwa przedmiotu; z prawej numer slajdu.
- **Przekładka bloku:** tło butelka, litera bloku jako etykieta, tytuł bloku, jedno zdanie o zakresie, rycina w zieleni `#2F5A33` (tylko ta jedna para kolorów daje tak niski kontrast, o to chodzi).
- **Zakończenie:** jedno zdanie-wniosek z całego wykładu, łuk i „Kurs na LDEK”. Bez „Dziękuję za uwagę” i bez „Pytania?”.

---

## 7. Katalog wzorców slajdów

Każdy slajd treści ma etykietę sekcji (nazwa bloku), tytuł, treść i stopkę. Wzorce:

**Konstrukcja wykładu**

| # | Wzorzec | Kiedy | Skład |
|---|---|---|---|
| 1 | Okładka | slajd 1 | §6.3 |
| 2 | Skróty i oznaczenia | slajd 2 | tabela skrótów (skrót, polskie rozwinięcie, termin angielski) i legenda: złota kropka, pigułki |
| 3 | Plan wykładu | slajd 3 | bloki A–D jako 3–5 kafli z 2–3 hasłami; bez minut |
| 4 | Przekładka bloku | początek bloku | §6.3 |
| 5 | Podsumowanie bloku | koniec bloku | 4–6 twierdzeń pełnymi zdaniami; te ze złotą kropką na górze |
| 6 | Zakończenie | po ostatnim bloku | §6.3 |
| 7 | Aneks | po zakończeniu | rozszerzenia; etykieta sekcji „Aneks” |
| 8 | Bibliografia | ostatnie slajdy | do 7 pozycji na slajd; grupy: podręcznik bazowy, literatura uzupełniająca, wytyczne (rok, URL), źródła rycin |

**Tekst i liczby**

| # | Wzorzec | Kiedy | Skład |
|---|---|---|---|
| 9 | Tytuł i punkty | jedna myśl, 3–6 faktów | lista na całą szerokość |
| 10 | Punkty i ciemna karta | fakty plus wyjątki, przeciwwskazania albo „uwaga” | kolumna 1040 px i karta butelka 584 px |
| 11 | Definicja | pojęcie otwierające wątek | jedno zdanie 28–32 pt i 2–4 składowe pod spodem |
| 12 | Dwie kolumny | dwa stany, dwie metody | dwie karty z nagłówkiem i listą |
| 13 | Trzy kolumny | trzy postaci, trzy stopnie | trzy karty 533 px |
| 14 | Kafle | 4–8 równorzędnych elementów | siatka białych kart: nagłówek i opis |
| 15 | Liczby | progi, wymiary, czasy | 3–4 kafle: liczba, jednostka, opis |
| 16 | Tabela | cechy × jednostki | nagłówek szron, do 7 wierszy i 5 kolumn; dłuższa idzie na dwa slajdy |
| 17 | Macierz | klasyfikacja o dwóch osiach (stadium × stopień) | siatka pól, natężenie skalą zieleni |
| 18 | Kryteria | rozpoznanie wymagające spełnienia warunków | lista warunków z oznaczeniem „wszystkie” albo „co najmniej N z M” |

**Obraz**

| # | Wzorzec | Kiedy | Skład |
|---|---|---|---|
| 19 | Rycina i punkty | obraz kliniczny z opisem | zdjęcie 55–60% szerokości, 3–5 punktów obok |
| 20 | Rycina na całą szerokość | zdjęcie lub rycina mówi samo | obraz w całym polu treści, jedno zdanie pod spodem |
| 21 | Dwie ryciny | zdrowe i chore, przed i po, dwie jednostki | dwa równe zdjęcia z nagłówkami |
| 22 | Atlas | 4–6 obrazów jednej grupy | siatka zdjęć z jednowierszowymi podpisami |
| 23 | Rycina z oznaczeniami | anatomia, narzędzie, RTG z punktami | obraz, numerowane znaczniki, legenda |
| 24 | Zdjęcie RTG | obraz radiologiczny | zdjęcie w ciemnej karcie butelka, opis obok: co widać, gdzie, co to znaczy |

**Schemat** (§8)

| # | Wzorzec | Kiedy |
|---|---|---|
| 25 | Łańcuch przyczynowo-skutkowy | patomechanizm, działanie leku |
| 26 | Algorytm | wybór postępowania, drzewo decyzji |
| 27 | Oś czasu | wyrzynanie, gojenie, etapy leczenia, wizyty kontrolne |
| 28 | Kroki zabiegu | procedura w 3–6 krokach, najlepiej ze zdjęciem lub rysunkiem każdego kroku |
| 29 | Skala, przekrój, cykl | stopniowanie nasilenia; warstwy tkanek; proces powtarzalny |

**Klinika**

| # | Wzorzec | Kiedy | Skład |
|---|---|---|---|
| 30 | Przypadek kliniczny i Omówienie | 2–4 pary na wykład | para slajdów, opis niżej |
| 31 | Różnicowanie | jednostki podobne | tabela cech, cecha rozstrzygająca wyróżniona tłem |
| 32 | Karta leku lub materiału | lek, materiał, preparat | mechanizm, wskazanie, dawka lub parametry, przeciwwskazania, działania niepożądane |

**Przypadek kliniczny (para slajdów):**

- Slajd 1, pigułka „Przypadek kliniczny”: duże zdjęcie (kliniczne, RTG albo oba) i opis: wiek, płeć, powód zgłoszenia, wywiad, badanie, wyniki. Bez rozpoznania i bez pytania na slajdzie.
- Slajd 2, „Omówienie”: rozpoznanie, przesłanki z opisu i ze zdjęcia, różnicowanie, postępowanie.
- Pytanie do sali („Co rozpoznajesz? Czego brakuje do stadium?”) jest w notatce slajdu 1.
- Przypadek pochodzi z podręcznika albo jest przykładem dydaktycznym zbudowanym wokół prawdziwego zdjęcia. W notatce napisz, którym. Dane pacjenta są fikcyjne, a opis musi zgadzać się ze zdjęciem.

**Reguły różnorodności:**

- co najmniej 10 różnych wzorców treści w wykładzie,
- ten sam wzorzec najwyżej 2 razy pod rząd,
- „Tytuł i punkty” to najwyżej 25% slajdów treści,
- każdy blok ma przynajmniej: jeden schemat, jedną tabelę albo macierz, dwa slajdy ze zdjęciem.

---

## 8. Schematy

Wzór: ryciny farmakologii w repo Kursu na LDEK (stała gramatyka kształtów) i slajd „Schemat” w mockupie.

**Gramatyka (jedna w całym kursie):**

| Element | Wygląd | Znaczenie |
|---|---|---|
| pole białe, obwódka mgła | prostokąt zaokrąglony | struktura, stan wyjściowy |
| pole szron `#E4ECE5`, obwódka mech | prostokąt zaokrąglony | proces |
| pole ciepłe `#F6F1E1`, obwódka `#C9B37F` | prostokąt zaokrąglony | skutek, objaw |
| pigułka `#F3D9D2`, tekst `#8F2F22` | kształt pigułki | lek, czynnik szkodliwy, interwencja |
| pole butelka, tekst krem | prostokąt zaokrąglony | postępowanie, decyzja kliniczna |
| strefa `#F1ECDD` z etykietą wersalikami | duży prostokąt w tle | przedział: tkanka, etap, miejsce działania |
| strzałka ciągła 2 px, butelka | | prowadzi do, nasila |
| linia zakończona kreską poprzeczną | | hamuje |
| linia przerywana | | sprzężenie zwrotne, droga opcjonalna |

**Reguły:**

- Jedna myśl na schemat, do 9 węzłów. Większy mechanizm dziel na dwa slajdy, drugi zaczyna od ostatniego węzła pierwszego.
- Schemat zajmuje co najmniej 60% slajdu. Tekst w węzłach min. 16 pt, 2–5 słów.
- Kierunek czytania: z lewej do prawej albo z góry na dół. Strzałki się nie krzyżują.
- Legenda symboli w dolnym pasku schematu, gdy występuje hamowanie, lek albo linia przerywana.
- Bursztyn tylko jako złota kropka przy węźle bardzo często pytanym.
- Rysuj natywnymi kształtami PowerPointa (edytowalne, ostre). Obraz z SVG tylko dla rysunków złożonych: `rsvg-convert -w 3200`.
- Bez ikon z bibliotek, bez piktogramów, bez perspektywy i cieni.
- 12–15 schematów na wykład, w co najmniej 5 formach z listy: łańcuch, algorytm, oś czasu, kroki, skala, macierz, przekrój warstwowy, cykl, porównanie równoległe, mapa topograficzna, piramida, lejek różnicowania.
- W notatce: „schemat własny na podstawie: strona / rycina / wytyczne”.

---

## 9. Złota kropka i pigułki

- **Złota kropka:** koło 20 px (na siatce 1920), bursztyn `#E9A53A`, przed punktem, w pierwszej komórce wiersza tabeli albo przy węźle schematu. Znaczenie: bardzo często pytane. Punkty bez kropki mają w tym miejscu kropkę szarą `#DCE4DD`, żeby tekst się nie przesuwał.
  - Podstawa: powtarzalność w pytaniach (baza Kursu na LDEK, pytania dostarczone przez Miłosza). Bez dostępu do pytań stawiaj kropkę przy progach klasyfikacji, dawkach, postępowaniu pierwszego wyboru i wyjątkach od reguły, i napisz w raporcie, że kropki są z kryteriów, a nie z bazy.
  - Do 3 kropek na slajd i do około 20% faktów w wykładzie. Kropka przy wszystkim nic nie znaczy.
  - Objaśnienie kropki jest na slajdzie „Skróty i oznaczenia”. Na slajdach nie piszemy „często na egzaminie”.
- **Pigułki** (prawy górny róg, 16 pt, 600):
  - „Aktualizacja”: treść poprawiona względem podręcznika; uzasadnienie i źródło w notatce,
  - „Rozszerzenie”: treść spoza podręcznika bazowego; do 5 slajdów na wykład poza aneksem,
  - „Przypadek kliniczny”: slajd 1 pary; tło butelka, tekst krem.
  - Pozostałe pigułki: tło szron, tekst las.

---

## 10. Tekst na slajdzie i zero slopu

**Reguły pisania:**

- Punkt to fakt, z którego da się ułożyć pytanie: liczba, kryterium, nazwa, mechanizm. Punkt bez treści sprawdzalnej wypada.
- Równoważniki zdań lub krótkie zdania; jedna konstrukcja gramatyczna w obrębie listy.
- Liczby z jednostką i w polskim zapisie: `0,2%`, `1,5 mm`, `5–7 dni`, `≥ 4 mm`.
- Leki: nazwa międzynarodowa po polsku, dawka z drogą podania i częstością.
- Zęby w systemie FDI. Klasyfikacje z rokiem przy pierwszym użyciu.
- Skróty: rozwinięcie przy pierwszym użyciu w wykładzie i wpis na slajdzie 2; do 3 nowych skrótów na slajd; własnych skrótów nie tworzymy; polskich słów nie skracamy dla miejsca.
- Termin angielski w nawiasie tylko wtedy, gdy od niego pochodzi skrót albo tak funkcjonuje w wytycznych.
- Polskie cudzysłowy „ ”, półpauza w zakresach, spacja niełamliwa po jednoliterowych spójnikach, nagłówki bez kropki, bez zdań wersalikami.

**Zakazane w tekście slajdów i notatek:**

- wypełniacze: „warto pamiętać”, „należy podkreślić”, „istotny aspekt”, „odgrywa kluczową rolę”, „kompleksowy”, „holistyczny”, „w dzisiejszych czasach”, „podsumowując”,
- konstrukcje „to nie X, tylko Y” oraz „X, a nie Y” jako ozdobnik,
- pytania retoryczne w tytułach, „Czy wiesz, że”, tytuły z dwukropkiem i hasłem reklamowym („Próchnica: cichy wróg”),
- wyliczanki trzech przymiotników, wykrzykniki, emoji,
- meta-tekst: „na tym slajdzie”, „w tym wykładzie omówimy”, „przejdźmy do”,
- odwołania do źródła na slajdzie: „w podręczniku”, „autor opisuje”, „według rozdziału” (w notatce wolno),
- „egzamin”, „LDEW”, „na teście”, minuty, „wykład N z M”, „zenit.stomatologia”,
- „Dziękuję za uwagę”, „Pytania?”.

**Zakazane w obrazie:**

- ikony z bibliotek, clipart, zdjęcia stockowe, obrazy generowane przez AI,
- cienie, gradienty, efekty 3D, kolory spoza palety, bursztyn poza kropką,
- ryciny dekoracyjne na slajdach treści (roślina i rycina historyczna tylko na okładce, przekładkach i zakończeniu),
- tekst na zdjęciu, zdjęcie rozciągnięte, zdjęcie mniejsze niż połowa pola treści,
- pusta połowa slajdu, pojedynczy osierocony punkt, wyśrodkowana ściana tekstu,
- trzy slajdy tego samego układu pod rząd.

---

## 11. Notatki prelegenta

Notatka jest tekstem, który Miłosz może powiedzieć. Nie powtarza punktów ze slajdu; dopowiada mechanizm, „dlaczego” i kontekst kliniczny.

Układ (etykiety dosłownie):

- **akapit główny:** 80–200 słów pełnymi zdaniami, w kolejności slajdu; bez limitu, gdy temat wymaga więcej,
- **Ciekawostka:** opcjonalnie, 1–3 zdania: historia, eponim, roślina z okładki, liczba z badań,
- **Pytanie do sali:** opcjonalnie, z oczekiwaną odpowiedzią w nawiasie,
- **Aktualizacja:** gdy slajd ma pigułkę: co podaje podręcznik, co jest aktualne, źródło z URL i datą dostępu,
- **Źródło:** strony, numery rycin i tabel podręcznika; dla rycin z sieci URL i data dostępu.

Mnemotechniki i skojarzenia są mile widziane, ale w notatce.

---

## 12. Ryciny dekoracyjne: okładki, przekładki, zakończenie

**Zasady:**

- Jedna rycina na slajd, jeden kolor, po prawej, częściowo za krawędzią (ucięta najwyżej w jednej trzeciej).
- Okładka: rycina stomatologiczna przypisana do wykładu (tabela niżej). Przekładki i zakończenie: jedna roślina Köhlera na cały wykład, dobrana tematycznie z `ZIELNIK.md` (np. gutaperkowiec przy wypełnianiu kanałów, krasnodrzew przy znieczuleniach, goździkowiec przy cementach, jaborandi przy ślinie, sosna przy lakierach fluorkowych, mak przy leczeniu bólu, papryka przy BMS). Powiązanie rośliny z tematem idzie do notatki jako ciekawostka.
- **Nigdy żuchwa ani mięsień żwacz jako motyw.** Miłosz tego nie lubi.
- Przygotowanie plików (w kontenerze, jest tam `rsvg-convert`):
  - okładka: `rsvg-convert -h 1600` z `svg-krem`, potem kanał alfa × 0,25,
  - przekładka: wypełnienie podmienione na `#2F5A33` (rośliny mają gotowy folder `svg-zielen`; w rycinach stomatologicznych podmień kolor wypełnienia w pliku),
  - pełne pliki są duże (mediana ok. 180 KB po gzipie), dlatego do PPTX idzie PNG, a nie SVG.
- Odrzucone przez Miłosza: `prot-lyzka-wyciskowa` (nie używamy). `orto-angle-klasy` zaakceptowana przez Miłosza mimo statusu WSTRZYMAĆ.
- Status rycin stomatologicznych wg `audyt-produkcyjny.csv`:
  - DO SKŁADU (22): bez ograniczeń,
  - WARUNKOWO (19): jako dekoracja bez ograniczeń; jako rycina w treści tylko z warunkiem z audytu (minimalna szerokość, właściwy podpis, źródło),
  - WSTRZYMAĆ (5): `endo-miazga-histo`, `endo-jamy-zebow`, `endo-odlew-kanalow`, `orto-angle-klasy`, `chir-le-fort`. Nie używamy nigdzie, dopóki nie przyjdzie poprawiona wersja.
- Rycina historyczna w treści wykładu (np. `chir-n-trojdzielny` jako anatomia) jest dozwolona tylko ze statusem DO SKŁADU i z podpisem źródła z `manifest.csv`.

**Okładki (stan na 13.11.2026):**

| Przedmiot | Wykłady 1…N |
|---|---|
| Zachowawcza | `zach-koferdam`, `zach-anomalie`, `zach-prochnica-stozki`, `zach-narzedzia-diagnostyczne`, `zach-ubytek-klasa-2` |
| Endodoncja | użyte: 1 `stoma-trzonowiec`, 2 `stoma-zeby-szereg`, 3 `endo-wierzcholek`, 4 `stoma-zab-przekroj`; rośliny przekładek: goździkowiec, krasnodrzew, gutaperkowiec, eukaliptus |
| Periodontologia | `perio-przyzebie-przekroj`, `perio-kamien-kieszonka`, `perio-skalery` |
| Błony śluzowe | `sluz-jezyk` (zamiast `sluz-jama-ustna`, która czeka na recenzję anatomiczną), `sluz-nablonek-histo`, `sluz-slinianki` |
| Dziecięca | `pedo-zawiazki-hunter`, `pedo-luk-mleczny`, `pedo-zeby-mleczne`, `pedo-zawiazek-histo` (zamiast `pedo-zab-niedojrzaly`, nieczytelnej jako sylwetka), `pedo-czaszka-noworodka` |
| Ortodoncja | `stoma-zwarcie-przod` (zamiast wstrzymanej `orto-angle-klasy`), `orto-camper-profile`, `orto-luk-angle`, `orto-obturator` |
| Protetyka | `prot-luki-w-zwarciu`, `prot-czaszka-bezzebna`, `prot-korona-most`, `prot-proteza-fauchard`, `prot-starcie`, `prot-artykulator` |
| Chirurgia | `chir-wezly-chlonne`, `chir-n-trojdzielny`, `chir-kleszcze`, `chir-dzwignie`, `chir-zatoka-szczekowa`, `chir-torbiel`, `stoma-czaszka-profil` (zamiast wstrzymanej `chir-le-fort`), `anat-ssz-przekroj` |

Zapas: `zach-narzedzia-reczne`, `pedo-zab-niedojrzaly`, `chir-szwy`, `chir-klucz-pelikan`, `chir-przestrzenie-szyi`, `chir-strzykawka`, `stoma-luk-staly`, `stoma-zab-przekroj`, `stoma-zeby-szereg`.

---

## 13. Budowa wykładu (format A)

1. Okładka.
2. Skróty i oznaczenia.
3. Plan wykładu (bloki A–D wg arkusza „Program nauki”).
4. Bloki: przekładka → slajdy treści w rytmie z §4.5 → podsumowanie bloku.
5. Zakończenie.
6. Aneks (opcjonalnie).
7. Bibliografia.

- Liczby slajdów nie ograniczamy z góry. Decyduje materiał; typowo 60–110. Lepiej więcej slajdów niż gęstsze slajdy.
- Nazwa pliku jak dotąd: „Przedmiot N – A. temat, B. temat, ….pptx”. Numer N jest w nazwie pliku, nie na slajdach.
- Metadane PPTX: autor i firma „Kurs na LDEK”, tytuł = nazwa pliku.

---

## 14. Poprawność medyczna

- Podręcznik bywa nieaktualny. Zalecenia, dawki, definicje i klasyfikacje sprawdzaj w aktualnych źródłach: AAPD, EAPD, ESE, AAE, EFP (S3 2020, stadium IV 2022, peri-implant 2023), klasyfikacja AAP/EFP 2017, WHO (OPMD 2020), ICOP 2020, IADT, IDSA, ERC, polskie zalecenia (np. fluorkowe 2022), Cochrane, ChPL.
- Gdy podręcznik się myli albo jest nieaktualny: na slajd idzie wersja poprawna z pigułką „Aktualizacja”, a notatka wyjaśnia różnicę i podaje URL z datą dostępu.
- Nie dopisuj szczegółów z pamięci. Fakt bez źródła nie wchodzi na slajd.
- Gdy dwa źródła się różnią, rozstrzygają aktualne wytyczne towarzystwa naukowego; rozbieżność opisz w notatce.
- Strony PubMed, PMC, Wiley i FDA często odrzucają pobranie (403, 429). Wtedy weź źródło wtórne i zaznacz to w raporcie.
- Banku pytań A–E tu nie robimy. Do tego są skille `ldek-fabryka` i `ldek-eksport`.

---

## 15. Narzędzia i builder

**Stan na 13.11.2026:**

- **Kit v1** (`~/Downloads/Claude prezentacje/`: `tools/build.mjs`, `wzorce/`, `motifs/`, `fonts/`) rysuje starą szatę. Do nowych prezentacji nie używaj `build.mjs`, `motifs/` ani fontów DM. Zostają w użyciu: `tools/render.sh` (LibreOffice → PDF i PNG), `tools/trim.py`, `tools/commons.py` (pobieranie z Wikimedia Commons i dowolnego URL), `tools/imgsize.mjs`.
- **Szablon marki** (`Materialy marki/prezentacje/`): `szablon-zenit-prezentacja.pptx` z 17 układami i jego generator `zrodla-szablonu/build.js` (pptxgenjs 4) z poprawkami `fix.py` (paleta motywu, polskie nazwy pól, prawdziwa stopka, język pl-PL, zaokrąglenia).
- **Builder v2 (`kit_v2`) — GOTOWY (13.11.2026).** Archiwum na Macu: `~/Downloads/Claude prezentacje/kit_v2.tgz` (bez `node_modules`; w kontenerze: `tar xzf … && cd kit_v2 && npm install pptxgenjs@4.0.1`). Zawartość:
  - `build.mjs` + `lib/*.mjs`: 29 typów slajdów treści + slajdy konstrukcyjne (okładka, skróty i oznaczenia, plan, przekładki, zakończenie, aneks, bibliografia), schematy natywnymi kształtami PowerPointa w gramatyce z §8, złota kropka, pigułki, notatki, mierzenie tekstu metrykami fontu, ostrzeżenia `WARN`, raport różnorodności (`out/*.stats.txt`).
  - `SCHEMA.md` — KONTRAKT treści (pliki `deck.json` + `part*.mjs`, typy i pola). `README.md` — limity znaków każdego typu, proporcje obrazów, ograniczenia. `demo/` — przykład każdego typu.
  - `render.sh` (LibreOffice → PDF, PNG, arkusze `sheet-N.jpg`; blokada `flock`), `tools/cutfig.py` (wycinanie rycin ze stron PDF z siatką podglądu), `tools/commons.py` (Wikimedia Commons), `tools/webtext.sh` (strona/PDF z sieci jako tekst, bez pytań o zgodę), `art/` (łuk i ryciny dekoracyjne w PNG: `<id>-krem25.png` okładka, `<id>-zielen.png` przekładki).
  - Polecenia (w katalogu wykładu): `node kit_v2/build.mjs --part partAB.mjs` (sama część), `node kit_v2/build.mjs --deck` (cały wykład), `bash kit_v2/render.sh out/<plik>.pptx`.
  - Znaki α β ₂ ⅓ nie istnieją w Hanken Grotesk — builder daje im Arial; lepiej pisać słowami.
- **Organizacja pracy przy wykładzie (sprawdzona na endodoncji):** katalog `EN/` z `deck.json`; jedna część (`partAB.mjs`, `partC.mjs` …) na agenta; każdy agent: wycinka → ryciny → część → `--part` → render → przegląd; potem redaktor całego wykładu: `--deck`, spójność, przerzedzenie złotych kropek, powtórzenia między blokami, kontrola każdego slajdu.

**Instalacja w kontenerze:**

```bash
mkdir -p ~/.fonts && cp "Materialy marki/font/"HankenGrotesk-{Regular,Medium,SemiBold,Bold,ExtraBold}.ttf ~/.fonts/ && fc-cache -f
npm install pptxgenjs@4.0.1
which soffice pdftoppm pdfimages pdftotext rsvg-convert
```

- Render: `bash tools/render.sh out/NAZWA.pptx`; przy kilku prezentacjach równolegle przez `flock /tmp/render.lock`.
- VM na Macu nie ma `rsvg-convert` ani cairosvg; konwersję SVG rób w kontenerze.

---

## 16. Proces pracy

1. Ustal zakres wykładu z arkusza „Program nauki” i przeczytaj cały materiał (§4.2).
2. Równolegle: agent-audytor „zatrutych” źródeł.
3. `wycinka.md` i spis rycin (§4.4).
4. Weryfikacja aktualności (§14).
5. Dobór i wycięcie rycin (§5); obejrzyj każdą.
6. `content.mjs`: slajdy, notatki, źródła.
7. Build, render, przegląd każdego slajdu (§17). Poprawki do czysta.
8. Dostarczenie i raport.

Duże zlecenia (kilka wykładów): subagenci, każdy z własnym SPEC zawierającym tę instrukcję, zakres stron, sąsiednie wykłady (żeby nie dublować), listę wytycznych do sprawdzenia i raport audytora. Wyniki subagentów przeglądasz sam, slajd po slajdzie.

---

## 17. Kontrola jakości przed oddaniem

Render do PNG i obejrzenie **każdego** slajdu (siatki 4 × 5 na przegląd, pojedyncze slajdy przy wątpliwościach).

- [ ] Nic nie wychodzi poza slajd, na stopkę ani w marginesy; tabela i bibliografia nie nachodzą na dół.
- [ ] Pismo: tekst min. 18 pt, tabele i schematy min. 16 pt, tylko podpis źródła mniejszy.
- [ ] Font w renderze to Hanken Grotesk (`pdffonts render/NAZWA.pdf`), nie Arial.
- [ ] Kolory tylko z palety; bursztyn tylko w kropkach.
- [ ] Co najmniej 10 wzorców; żaden więcej niż 2 razy pod rząd; „Tytuł i punkty” do 25%.
- [ ] Zdjęcie, rycina albo schemat na min. 45% slajdów treści; brak ciągu 4 slajdów tekstowych.
- [ ] 12–15 schematów w min. 5 formach, każdy w gramatyce z §8, z legendą tam, gdzie trzeba.
- [ ] Każda rycina: ostra, niezniekształcona, zgodna z treścią slajdu, z podpisem źródła.
- [ ] Każdy skrót rozwinięty przy pierwszym użyciu i obecny na slajdzie 2.
- [ ] Złote kropki: do 3 na slajd, do ok. 20% faktów, legenda na slajdzie 2.
- [ ] Każdy przypadek ma slajd omówienia; opis zgadza się ze zdjęciem.
- [ ] Każdy slajd treści ma notatkę z akapitem głównym i źródłem.
- [ ] Liczby: jednostki, polski zapis, zgodność z arkuszem wycinki.
- [ ] `grep` po `content.mjs` i po rozpakowanym PPTX: lista zakazanych zwrotów z §10 oraz frazy z raportu audytora. `unzip -p plik.pptx | grep -a -c -i "zenit\.stomatologia"` ma dać 0.
- [ ] Śródtytuły rozdziału odhaczone; lista pominięć gotowa do raportu.

---

## 18. Format B: zajęcia na uczelni

- Ta sama szata, te same wzorce i te same reguły treści.
- Różnice:
  - bez napisu „Kurs na LDEK” i bez łuku; stopka to nazwa przedmiotu i numer; w metadanych też nic o kursie (`unzip -p plik.pptx | grep -a -c LDEK` daje 0),
  - okładka: nazwa przedmiotu, punktory z tematem seminarium,
  - bez planu wykładu i bez aneksu; 35–45 slajdów treści i 1–2 slajdy źródeł,
  - materiał wyłącznie z podanego rozdziału; wszystkie ryciny i tabele rozdziału trafiają na slajdy,
  - złota kropka tylko wtedy, gdy Miłosz o nią poprosi.

---

## 19. Dostarczenie i raport

- PPTX do `/mnt/user-data/outputs/` i przez SendUserFile; jeśli folder z Maca jest podłączony, także `device_commit_files` do `~/Downloads/Claude prezentacje/<Przedmiot>/`.
- Raport, krótko i w punktorach:
  - liczba slajdów (treść, aneks, bibliografia) i lista użytych wzorców z licznikami,
  - liczba rycin wg źródła (podręcznik, literatura uzupełniająca, sieć) i liczba schematów,
  - korekty merytoryczne względem podręcznika, ze źródłem,
  - podstawa złotych kropek (baza pytań czy kryteria),
  - pominięte fragmenty rozdziału i powód,
  - rzeczy do sprawdzenia przez Miłosza przed wykładem.

---

## 20. Znane pułapki

- Upload PPTX z Maca bywa zawodny; wtedy pracuj na PDF-ach albo stage'uj plik ponownie.
- Zerwane połączenie z Makiem: nie ponawiaj `device_commit_files` w kółko; wyślij pliki do czatu i powiedz o tym.
- `device_bash`: usuwanie plików jest zablokowane bez zgody; procesy z `nohup … &` giną po wywołaniu.
- Wikimedia Commons przy kilku agentach szybko zwraca 429; wtedy DermNet, NIDCR i artykuły CC-BY przez `commons.py url`.
- Bibliografia powyżej 7 pozycji na slajd wchodzi na dół.
- Pliki SVG rycin z folderu `svg/` mają `fill="currentColor"` i wstawione jako obraz wychodzą czarne; bierz foldery z wpisanym kolorem.
- Lindhe (na Dysku jest wyd. 7) i pedodoncja z 2017 r.: sprawdzaj nazewnictwo z aktualnymi klasyfikacjami.
- **Narzędzie WebFetch wymaga ręcznej zgody Miłosza przy każdej domenie — nie używaj go.** Strony i PDF-y pobieraj z terminala: `bash kit_v2/tools/webtext.sh URL /tmp/x.txt`. Subagentom wpisz to w SPEC.
- **Pliki z Dysku Miłosza** pobierają się bez logowania tylko przy udostępnieniu „każdy, kto ma link” (`curl -L "https://drive.usercontent.google.com/download?id=ID&export=download&confirm=t"`). Literatura EN (folder `1nLQJbu64oy-IwHElpFcN6KLii5xErbP1`) jest tak udostępniona od 13.11.2026. Listę plików folderu bez narzędzia Drive daje `https://drive.google.com/embeddedfolderview?id=ID`.
- Ryciny z literatury EN (Cohen, Torabinejad, White & Pharoah) mają zwykle ok. 150 ppi i 300–500 px — nadają się do atlasu i pół slajdu, rzadko na całą szerokość; kolorowe skany Arabskiej (300 dpi) są lepsze.
- Polskie źródła endodoncji (Arabska-Przedpełska, Pawlicka 2011; Jańczuk, Kaczmarek, Lipski wyd. IV 2014) nie mają celowych wstawek, ale mają błędy rzeczowe (np. kanał przysieczny „3–4 ml” zamiast 0,3–0,4 ml, 40 mA zamiast 40 µA, stożkowatość „0,6 mm/mm”).
- Limit modelu w trakcie dużej pracy: agenci zostawiają pliki na dysku; nowi agenci wznawiają od wycinki i assets (sekcja „Wznowienie” w SPEC).

---

## 21. Gotowe prezentacje w starej szacie (v1, do 26.10.2026)

Do przerobienia na v2 w kolejności ustalonej z Miłoszem. Treść jest punktem wyjścia, ale przechodzi cały proces z §16.

- Stomatologia zachowawcza 1–5, Stomatologia dziecięca 1–5, Protetyka 1–6 (pliki w `~/Downloads/Claude prezentacje/`).
- Chirurgia stomatologiczna 1–8 (Rahnama t. 1–3): 1 zakażenia, kwalifikacja, stany nagłe, dokumentacja (rozdz. 2, 4.1–4.3, 18); 2 znieczulenia, n. V, antybiotyki i ból (3, 4.4, 6); 3 cięcia, ekstrakcje, zęby zatrzymane, powikłania (4.5–4.8); 4 chirurgia endodontyczna i przedprotetyczna, implanty, lasery (4.9–4.10, 5, 16); 5 zapalenia, kości, zapalenia swoiste, zatoki (7, 9); 6 torbiele, ślinianki, guzy, OPMD (8, 4.11, 10); 7 traumatologia (11a–c); 8 SSŻ, ortognatyka, rehabilitacja, plastyka (13, 12, 14–15, 17).
- Periodontologia 1–3 (Górska 2022): 1 anatomia, etiopatogeneza, epidemiologia, choroby ogólne (rozdz. 1, 2, 3, 16); 2 klasyfikacja, badanie, RTG, profilaktyka (4–7); 3 leczenie niechirurgiczne i chirurgiczne, implanty, lasery, SPT, protetyka, ortodoncja (8–15).
- Choroby błon śluzowych 1–3 (Górska 2023): 1 anatomia, badanie i wykwity, język, zakażenia wirusowe z HIV (1–4); 2 kandydozy, kiła, gruźlica, promienica, aftozy, choroby skórno-śluzówkowe (5, 6, 7, 9); 3 OPMD, alergie, choroby tkanki łącznej, ślina, BMS, krew (8, 10–14).
- Zajęcia: Etiologia próchnicy (rozdz. 10), Przebieg kliniczny i podział próchnicy (rozdz. 12).
- Ortodoncji 1–4 nie ma na tej liście; przed startem sprawdź Dysk i zapytaj o rozdziały źródłowe.

## 22. Gotowe prezentacje w nowej szacie (v2)

- **Endodoncja 1–4** (13.11.2026; Arabska-Przedpełska B., Pawlicka H. (red.), *Współczesna endodoncja w praktyce*, Bestom 2011 + Jańczuk wyd. IV 2014 rozdz. 15–20, 22, 23 + Cohen, Torabinejad, White & Pharoah). Źródła PL na Drive: Arabska `1eRN5aw6aiKTd1n8n2UiEG1MLMkNaG1AQ`, Jańczuk `1sX9xsEtSoXUmCphix9n9iWOowtqJ4NCl`. Pliki: `~/Downloads/Claude prezentacje/Endodoncja/`.
  - 1: A morfologia i funkcja endodontium, B etiologia i profilaktyka, C etiopatogeneza, D symptomatologia (Arabska rozdz. 1–4).
  - 2: A diagnostyka kliniczna, B morfologia jam zębowych, C rentgenodiagnostyka, D znieczulenia (rozdz. 5–8).
  - 3: A powiększenie, instrumentarium, koferdam, B długość robocza, C opracowanie i irygacja, D wypełnianie (rozdz. 9–14).
  - 4: A stany nagłe i leczenie (w tym biologiczne), B powikłania i re-endo, C urazy, przebarwienia, odbudowa, D endo-perio, resorpcje, chirurgia (rozdz. 15–24).
