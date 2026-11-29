# Wytyczne: zdjęcia kliniczne, RTG i zdjęcia z zabiegów z otwartych licencji

Stan: 15.11.2026. Dotyczy 2 274 pozycji z `ZAMOWIENIE-KEJSY.csv` (zdjęcia kliniczne 1 758, zdjęcia z zabiegów 303, RTG 213). GPT robi już tylko anatomię, sprzęt i histologię (535 zamówień).

Zasada jest jedna: **bierzemy prawdziwe zdjęcie, na które mamy licencję pozwalającą na użycie komercyjne i na przycięcie. Jeśli nie ma takiej licencji, nie bierzemy zdjęcia, nawet jeśli jest idealne.**

---

## 1. Licencje

Kurs na LDEK to produkt płatny, więc każda licencja „NC” (non‑commercial) wypada. Przycinamy, zmniejszamy i kompresujemy, a w świetle licencji to już utwór zależny, więc odpada też „ND” (no derivatives).

| Licencja | Decyzja | Warunek |
|---|---|---|
| CC0, domena publiczna (w tym prace rządowe USA, np. NIH, CDC) | **TAK** | Mimo wszystko zapisujemy źródło |
| CC BY (2.0, 3.0, 4.0) | **TAK** | Autor, tytuł, licencja z linkiem, źródło i informacja „zmieniono: kadr” |
| CC BY‑SA | **TAK, z uwagą** | Jak CC BY. Przycięty plik udostępniamy dalej na CC BY‑SA. Podręcznik jako całość tej licencji nie dziedziczy (to zbiór, a nie przeróbka). Na takim zdjęciu nie stawiamy „©” |
| CC BY‑ND | NIE | Nie wolno przyciąć |
| Wszystko z „NC” (BY‑NC, BY‑NC‑SA, BY‑NC‑ND) | NIE | Produkt komercyjny |
| „Free for educational use”, „do użytku niekomercyjnego”, brak licencji, „fair use”, „źródło: internet” | NIE | |
| GFDL bez równoległego CC | NIE | Wymaga dołączenia pełnego tekstu licencji, nie do obsłużenia w aplikacji |

**Źródła, które z założenia odpadają:**
- **Radiopaedia**: CC BY‑NC‑SA ze zmianami w regulaminie, zakazane użycie komercyjne.
- **DermNet**: CC BY‑NC‑ND, wprost zakazane użycie komercyjne i przeróbki.
- **NC Commons**, **MedPix**, materiały z Open‑i bez sprawdzenia licencji artykułu.
- Pinterest, Instagram, blogi gabinetów, strony producentów, Google Grafika.

Pojedynczy przypadek z takiego źródła da się kupić albo dostać za zgodą autora (Radiopaedia przekazuje prośby autorom), ale to tryb ręczny, opisany w punkcie 7.

**Pułapka w artykułach open access:** licencja artykułu nie zawsze obejmuje wszystkie ryciny. Jeśli podpis ryciny mówi „reprinted with permission”, „adapted from”, „© [wydawca]” albo „courtesy of”, ta rycina jest wyłączona z licencji. Odrzucamy.

**Obrazy wygenerowane przez AI** (Commons ma ich coraz więcej: kategoria „AI-generated”, opisy „Midjourney”, „DALL‑E”, „Stable Diffusion”) odrzucamy. Szukamy prawdziwego przypadku.

---

## 2. Gdzie szukać (kolejność)

1. **Europe PMC i PubMed Central, open access, tylko licencje komercyjne.** To najlepsze źródło: opisy przypadków z potwierdzonym rozpoznaniem (często histopatologicznym) i ze zgodą pacjenta na publikację.
   - PMC: zapytanie + filtr `"cc by license"[filter]` albo `"cc0 license"[filter]`. Nie wystarczy `open access[filter]`, bo obejmuje też NC.
   - Europe PMC: zapytanie + `(LICENSE:"CC-BY" OR LICENSE:"CC0" OR LICENSE:"CC-BY-SA")`.
   - Pobieranie automatyczne wyłącznie przez oficjalne usługi (PMC OA Web Service, FTP, Cloud, E‑utilities, Europe PMC REST). PMC zakazuje innych automatów.
   - Najlepsze czasopisma do zapytań: Case Reports in Dentistry, BMC Oral Health, Journal of Medical Case Reports, Clinical Case Reports, Cureus (sprawdzić licencję numeru), International Journal of Surgery Case Reports, Dentistry Journal (MDPI), Frontiers in Oral Health, PLOS One.
2. **Wikimedia Commons.** Licencja jest w metadanych pliku (API `imageinfo` z `extmetadata`: `LicenseShortName`, `Artist`, `Credit`). Dobre do: przypadków podręcznikowych (geograficzny język, liszaj płaski, fluoroza, hipoplazja), RTG, zdjęć narzędzi w użyciu.
3. **Openverse** (agregator CC) z filtrem licencji komercyjnej i modyfikacji. Traktujemy jako wyszukiwarkę: licencję sprawdzamy u źródła, a nie w agregatorze.
4. **Zbiory danych z badań** (Zenodo, figshare, Mendeley Data, Kaggle): zdjęcia wewnątrzustne, pantomogramy, CBCT. Tylko gdy plik ma licencję CC BY albo CC0 i zbiór dopuszcza publikację pojedynczych obrazów. Licencja „research only” odpada.
5. **Plan B** (punkt 7), gdy nic z powyższych nie daje wyniku.

---

## 3. Co ma być na zdjęciu (trafność kliniczna)

Rycina ma uczyć rozpoznawania, więc liczy się, czy pokazuje dokładnie to, co jest w zamówieniu w kolumnie `co_ma_byc_widac`, a nie samo „coś na ten temat”.

- **Rozpoznanie potwierdzone w źródle.** Opis przypadku z rozpoznaniem (najlepiej histopatologicznym albo radiologicznym) jest lepszy niż zdjęcie z podpisem jednego słowa. Zdjęcie bez opisu klinicznego można wziąć tylko dla obrazów jednoznacznych (np. język geograficzny, uzupełnienie protetyczne).
- **Postać typowa, a nie ciekawostka.** Szukamy obrazu, który student zobaczy na egzaminie i w gabinecie. Rzadki wariant bierzemy tylko wtedy, gdy zamówienie wprost go opisuje.
- **Jedna rzecz na zdjęciu.** Z ryciny wieloczęściowej (A, B, C) wycinamy tylko panel pasujący do zamówienia. Jeśli zamówienie opisuje porównanie („po lewej… po prawej…”), a pole `co_ma_byc_widac` wskazuje jeden obraz, szukamy tylko tego jednego.
- **Widok z kolumny `widok` jest podpowiedzią.** Jeśli lepiej uczy inny widok (np. zdjęcie zewnątrzustne zamiast wewnątrzustnego), bierzemy lepszy i notujemy to w `uwagi`. Mniej więcej 1 na 10 pozycji ma źle odgadniętą kategorię (np. pakiet sterylizacyjny opisany jako „zdjęcie wewnątrzustne”). Wtedy szukamy tego, co opisuje treść.
- **Etap zabiegu = ten etap.** Przy zdjęciach z zabiegów: widać dokładnie opisany etap (np. odwarstwiony płat, a nie już zszyty). Zdjęcie na fantomie albo na modelu jest w porządku, gdy dobrze pokazuje technikę.
- **RTG:** właściwa projekcja (zdjęcie wewnątrzustne, skrzydłowo‑zgryzowe, pantomogram, CBCT, cefalogram), cecha diagnostyczna widoczna bez lupy, zdjęcie bez obrotu i nieprześwietlone.

Ocena trafności w `trafnosc_1_5`:
- 5: podręcznikowy przykład;
- 4: dobry, drobne braki (kadr, światło);
- 3: pokazuje temat, ale słabo uczy;
- 2 i 1: odrzucamy.

**Do podręcznika idą tylko 4 i 5.** Pozycje z 3 zostają kandydatami, dopóki nie znajdzie się lepsze zdjęcie.

---

## 4. Jakość techniczna

| Cecha | Wymóg |
|---|---|
| Rozdzielczość | Minimum z kolumny `min_rozdzielczosc`: zdjęcia kliniczne i z zabiegów 1 200 px dłuższy bok, RTG wewnątrzustne 700 px, pantomogram 1 600 px szerokości, CBCT i cefalogram 1 000 px. Mniejsze: tylko gdy nie ma nic innego i nadal widać cechę, z adnotacją w `uwagi` |
| Ostrość | Struktura diagnostyczna ostra. Poruszone albo rozmyte odpada |
| Kolor | Naturalny, bez mocnego zielonego lub żółtego zafarbu. Delikatna korekta balansu bieli jest dozwolona i zapisujemy ją w `zmiany` |
| Kompresja | Bez widocznych bloków JPEG na zmianie |
| Znaczniki | Strzałki, litery, podziałki w źródle: dopuszczalne, jeśli da się je wyciąć kadrem albo usunąć bez ruszania tkanki. Usunięcie zapisujemy w `zmiany`. Nie usuwamy cudzych znaków wodnych ani podpisów autora |
| Retusz | Nie zmieniamy treści klinicznej: żadnego wybielania, wygładzania ani klonowania tkanki |
| Format zapisu | Plik źródłowy w oryginale (JPEG, PNG albo TIFF). Konwersję do WebP i dodanie podpisu robi import, nie człowiek |

---

## 5. Pacjent i dane osobowe

Zdjęcia z czasopism zwykle mają zgodę pacjenta na publikację, ale u nas i tak obowiązuje niżej opisany standard.

- **Brak rozpoznawalnej twarzy.** Na zdjęciu zewnątrzustnym oczy muszą być poza kadrem albo zakryte paskiem już w źródle. Jeśli w źródle widać całą twarz, kadrujemy tak, żeby jej nie było. Jeśli bez twarzy zdjęcie traci sens, odrzucamy je.
- **Dzieci:** tylko wnętrze jamy ustnej albo fragment twarzy bez oczu.
- **RTG:** wycinamy wtopione imię i nazwisko, datę, nazwę placówki i numer badania. Jeśli nie da się ich wyciąć bez utraty obrazu, odrzucamy.
- **Bez tatuaży, znamion, biżuterii,** po których da się rozpoznać osobę.
- Usuwamy metadane EXIF i GPS (import robi to automatycznie, ale nie zapisujemy oryginałów z EXIF w folderach udostępnianych).
- Zdjęcia z mediów społecznościowych i forów nie wchodzą w grę, nawet z licencją CC, bo nie wiemy, czy pacjent wyraził zgodę.

---

## 6. Metadane (obowiązkowe, bez nich zdjęcie nie wchodzi)

Wypełniamy w `ZAMOWIENIE-KEJSY.csv`, w wierszu zamówienia:

| Kolumna | Przykład |
|---|---|
| `szukaj_en` | `geographic tongue benign migratory glossitis` |
| `status` | `do znalezienia` → `kandydat` → `zatwierdzone` / `brak` / `plan B` |
| `kandydat` | 1, 2 albo 3 (maks. 3 kandydatów na pozycję, w osobnych wierszach z tym samym id) |
| `url_obrazu` | bezpośredni link do pliku |
| `url_strony` | strona pliku albo artykułu |
| `autor` | jak w źródle |
| `tytul_zrodla` | tytuł artykułu albo pliku |
| `doi` | jeśli artykuł |
| `licencja` | `CC BY 4.0`, `CC0`, `CC BY-SA 3.0`, `PD-USGov` |
| `url_licencji` | link do tekstu licencji |
| `data_pobrania` | 2026‑11‑16 |
| `zmiany` | `kadr; usunięto strzałkę; balans bieli` |
| `plik` | `<id>.jpg` (rozszerzenie oryginału) |
| `sha256` | skrót pliku po pobraniu (do wykrywania duplikatów) |
| `szer_px`, `wys_px` | wymiary oryginału |
| `trafnosc_1_5` | ocena z punktu 3 |
| `recenzent` | kto zatwierdził |
| `plan_b` | puste albo wybrana opcja z punktu 7 |

W bazie (`figures`) to się mapuje tak:
- `license`: `cc_by`, `cc_by_sa` albo `public_domain`;
- `provenance`: cała reszta jako JSON;
- `category`: `kliniczne`, `rtg` albo `technika`.

**Podpis w aplikacji:** pod ryciną automatycznie dodaje się linia: „Fot.: {autor}, {tytuł skrócony}, {licencja z linkiem}, {źródło z linkiem}; zmieniono: {zmiany}”.

**Znak wodny:** na zdjęciach z cudzą licencją nie stawiamy „© Kurs na LDEK”, bo prawa należą do autora. Zamiast tego w rogu jest ta sama linia atrybucji w małym kroju. Nasz znak wodny zostaje na rycinach własnych i z GPT.

**Duplikaty:** jedno zdjęcie może obsłużyć kilka zamówień o tej samej treści (np. „liszaj płaski siateczkowy” w perio i w błonie śluzowej). Ten sam `sha256` = jeden plik w magazynie i kilka id. Importer to wykrywa.

---

## 7. Plan B (gdy nie ma zdjęcia z dobrą licencją)

Limit: 15 minut ręcznego szukania na pozycję priorytetu A i 5 minut na B. Harvester automatyczny ma limit zapytań w konfiguracji. Po przekroczeniu limitu wpisujemy `status = brak` i wybieramy jedną z opcji:

1. **Slot zostaje ukryty.** Rozdział działa bez ryciny, a zdjęcie wskoczy, gdy się znajdzie. To domyślna opcja dla priorytetu B i C.
2. **Prośba o zgodę do autora** (artykuł z NC, Radiopaedia, kolega z kliniki). Szablon maila w `uwagi`. Zgodę zapisujemy jako plik PDF lub zrzut maila, a licencję jako `licensed`.
3. **Zdjęcie własne z praktyki,** tylko za pisemną zgodą pacjenta na wykorzystanie w materiałach edukacyjnych, po anonimizacji z punktu 5. Licencja `own`.
4. **Schemat zamiast zdjęcia** (kod SVG albo ilustracja GPT w stylu anatomii). Tylko gdy schemat uczy tego samego, np. klasy Blacka albo przebieg cięcia. Licencja `own_ai` lub `own`, podpis „Ilustracja”.
5. **Zakup** z banku zdjęć medycznych, gdy pozycja ma priorytet A i nie ma innego wyjścia. Licencja `licensed`, z zapisaną umową.

Zdjęć klinicznych, RTG i zdjęć z zabiegów **nie generujemy przez AI jako zastępstwa**. Test z kleszczami pokazał, że szczegóły technik i obrazy diagnostyczne wychodzą przekonujące i błędne, a student zapamięta błąd.

---

## 8. Instrukcja dla harvestera (agent albo skrypt)

Wklej jako instrukcję systemową agenta, który ma dostęp do sieci:

```
Szukasz zdjęć do podręcznika stomatologii. Dostajesz jeden wiersz zamówienia (id, co_ma_byc_widac, widok, kontekst_dydaktyczny, min_rozdzielczosc).

1. Przetłumacz „co_ma_byc_widac” na 2–4 zapytania po angielsku: termin medyczny, synonim, termin MeSH, a dla zabiegów nazwa etapu. Zapisz najlepsze w szukaj_en.
2. Szukaj kolejno: Europe PMC / PMC z filtrem licencji CC BY, CC0, CC BY‑SA → Wikimedia Commons → Openverse z filtrem użycia komercyjnego i modyfikacji → zbiory danych na CC BY lub CC0.
3. Dla każdego trafienia sprawdź u źródła: licencję pliku (nie agregatora), podpis ryciny (odrzuć „reprinted with permission”, „adapted from”, „© wydawca”, „courtesy of”), czy nie jest AI, rozdzielczość, twarz i dane osobowe.
4. Oceń trafność 1–5 względem co_ma_byc_widac i kontekstu. Odrzuć poniżej 3.
5. Zwróć maksymalnie 3 kandydatów, od najlepszego, z kompletem metadanych z punktu 6 wytycznych. Nie zwracaj kandydata, któremu brakuje autora, licencji albo url_strony.
6. Jeśli nic nie spełnia warunków, zwróć status „brak” i jedno zdanie, czego brakowało (licencja, jakość, trafność).
Nigdy nie zgaduj licencji. Nigdy nie pobieraj z Radiopaedia, DermNet, NC Commons, Pinterest, Instagram, Google Grafika. Pobieraj z PMC tylko przez oficjalne API.
```

Wynik harvestera trafia do CSV jako `status = kandydat`. Zatwierdza człowiek (lekarz, dla priorytetu A zawsze Miłosz). Po zatwierdzeniu:

```
npm run podrecznik:figures -- --harvest HARVEST/ZAMOWIENIE-KEJSY.csv --files kejsy/
```

Import pobiera tylko wiersze `zatwierdzone`, robi WebP, usuwa EXIF, dodaje linię atrybucji i ustawia status `reviewed`. `--publish` odsłania ukryty slot w rozdziale.

---

## 9. Kolejność pracy

1. Priorytet A, przedmioty od najwyższej wagi na LDEK: zachowawcza i endodoncja → dziecięca → chirurgia → protetyka → perio i błona śluzowa → ortodoncja.
2. Potem B w tej samej kolejności, potem C.
3. Raz w tygodniu raport: ile `zatwierdzone`, `kandydat`, `brak`, i lista „brak” z priorytetu A do decyzji o planie B.
