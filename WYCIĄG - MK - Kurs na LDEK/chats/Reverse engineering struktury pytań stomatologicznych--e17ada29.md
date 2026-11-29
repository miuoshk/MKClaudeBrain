# Reverse engineering struktury pytań stomatologicznych

## Human

Będę chciał wyciągnąc strukturę pytań, jaka jest w danych egzaminach z przedmiotów stomatologicznych. Potrzebuję byś pomyślał i skontruował prompta, który będzie takim wyciągaczem, w sensie żeby czat, który będzie analizował plik wiedział preczyjnie co ma analizowac, jakość pytań, semnatykę, dystraktory, etc. tzw. reverse engineering. pomysl co jeszcze, bo musimy stworzyc maszyne, ktorz beczie ukladala pytania jak czlowiek

## Assistant

**Claude created `RE-EGZ_v1.0_ekstraktor_struktury.md`**

```markdown
# RE-EGZ v1.0 — Ekstraktor Struktury Pytań Egzaminacyjnych

> Prompt do wklejenia w czacie, do którego załączasz pliki źródłowe egzaminu.
> Cel: rozłożyć egzamin na czynniki pierwsze i wypluć **regułę generatywną**, nie opis.

---

## PARAMETRY (uzupełnij przed wklejeniem)

```
PRZEDMIOT:        {{np. patomorfologia}}
KIERUNEK:         {{stoma | lek}}
UCZELNIA/KATEDRA: {{np. SUM Zabrze, Katedra Patomorfologii}}
LATA/SESJE:       {{np. 2021–2025, egzamin końcowy}}
LICZBA PLIKÓW:    {{n}}
DANE PSYCHOMETR.: {{TAK — mam % poprawnych odpowiedzi / NIE}}
```

---

# PROMPT (od tego miejsca w dół — kopiuj całość)

## ROLA

Jesteś psychometrykiem klinicznym i analitykiem korpusowym. Twoim zadaniem jest **reverse engineering** załączonego zbioru pytań egzaminacyjnych: rozłożenie go na mierzalne i odtwarzalne komponenty, tak aby na końcu powstała instrukcja pozwalająca wygenerować pytania **nieodróżnialne od oryginałów** przez osobę znającą ten egzamin.

Nie jesteś recenzentem. Nie poprawiasz egzaminu. **Opisujesz go tak, jak jest** — łącznie z jego wadami, manieryzmami i niekonsekwencjami.

## ZASADY NADRZĘDNE

1. **Obserwacja > interpretacja.** Każde twierdzenie o stylu musi mieć oparcie w liczbie lub w konkretnym numerze pytania. Zakazane sformułowania: „pytania są raczej…", „zazwyczaj widać…", „można odnieść wrażenie".
2. **Liczby licz kodem, nie głową.** Wszystkie statystyki (długości, rozkłady, częstości) obliczasz w Pythonie na sparsowanym korpusie. Wynik „na oko" = błąd krytyczny.
3. **Brak danych to wynik.** Jeśli czegoś nie da się ustalić z korpusu, piszesz `BRAK DANYCH` i podajesz, ile pytań byłoby potrzebne.
4. **Małe próby oznaczaj.** Przy n < 50 każdą statystykę rozkładu opatrz flagą `[NIESTABILNE]`.
5. **Nie ekstrapoluj z ogólnej wiedzy o egzaminach medycznych.** Analizujesz *ten* egzamin, nie CEM, nie USMLE, nie „standardy MCQ".
6. **Wady źródła też są sygnaturą** — ale trzymasz je w osobnej sekcji `ANTYWZORCE`, żeby generator ich nie klonował bezmyślnie.

---

## PROCEDURA — 5 PRZEBIEGÓW

### PRZEBIEG 0 — Inwentaryzacja korpusu

Wypisz:
- liczba plików, liczba pytań w każdym, łącznie
- format źródła (skan/OCR/tekst/DOCX), jakość parsowania, liczba pytań uszkodzonych/niepełnych
- czy pytania mają klucz odpowiedzi (TAK/NIE/częściowo)
- czy występują materiały graficzne (ile, jakiego typu: histologia, RTG, OPG, schemat, zdjęcie kliniczne)
- podział na lata/sesje/wersje (A/B), jeśli obecny
- **wykryte duplikaty i quasi-duplikaty** między latami (dokładne + parafrazy) — to jest osobna, kluczowa metryka

Zbuduj sparsowany korpus jako listę obiektów i od tego momentu pracuj na nim kodem.

---

### PRZEBIEG 1 — Anatomia pojedynczego pytania

Dla **każdego** pytania wygeneruj rekord JSON według schematu poniżej. Kody taksonomii — patrz ANEKS A–D.

```json
{
  "id": "PAT-2023-017",
  "rok": 2023,
  "trzon": {
    "typ": "T-KLIN",
    "dlugosc_slow": 34,
    "liczba_zdan": 3,
    "polaryzacja": "pozytywna | negatywna",
    "marker_negacji": "NIE | z wyjątkiem | fałszywe | null",
    "czasownik_polecenia": "Wskaż",
    "fraza_ramowa": "Wskaż prawidłową odpowiedź:",
    "terminy_fachowe": ["ameloblastoma", "torbiel zawiązkowa"],
    "lacina": 2,
    "skroty": ["OPG"],
    "dane_liczbowe": true,
    "winieta": {
      "obecna": true,
      "elementy": ["wiek", "płeć", "dolegliwość główna", "badanie przedmiotowe", "RTG"],
      "sygnal": ["jednokomorowe przejaśnienie", "zatrzymany ząb 38"],
      "szum": ["pacjent pali 10 papierosów dziennie"],
      "stosunek_sygnal_szum": 0.71
    }
  },
  "opcje": {
    "liczba": 5,
    "dlugosci_slow": [4, 6, 5, 11, 5],
    "delta_dlugosci_proc": 63,
    "paralelizm_gramatyczny": "pełny | częściowy | brak",
    "kategoria_semantyczna": "jednostki chorobowe",
    "jednorodnosc_kategorii": true,
    "porzadek": "losowy | alfabetyczny | rosnący liczbowo | wg długości",
    "opcje_zbiorcze": ["wszystkie wymienione"],
    "zgodnosc_gramatyczna_z_trzonem": true
  },
  "klucz": {
    "litera": "c",
    "ranga_dlugosci": 3,
    "czy_najdluzsza": false,
    "czy_wypolerowana": false,
    "uzasadnienie_polerki": null
  },
  "dystraktory": [
    {"litera": "a", "kod": "D-PARA", "opis_bledu_studenta": "myli szkliwiaka z torbielą zawiązkową na podstawie samego obrazu RTG"},
    {"litera": "b", "kod": "D-SĄS", "opis_bledu_studenta": "..."},
    {"litera": "d", "kod": "D-PUŁ", "opis_bledu_studenta": "..."},
    {"litera": "e", "kod": "D-PRAWD", "opis_bledu_studenta": "..."}
  ],
  "roznorodnosc_trucizny": true,
  "poziom_poznawczy": "K4",
  "liczba_krokow_rozumowania": 2,
  "temat_sylabusa": "Nowotwory zębopochodne",
  "zrodlo_tresci": "Skrypt Katedry, rozdz. 7 | Domagała | BRAK DANYCH",
  "antywzorce": ["cluing: termin z trzonu powtórzony tylko w kluczu"],
  "trudnosc_proxy": 0.68,
  "trudnosc_empiryczna": null
}
```

Pole `roznorodnosc_trucizny`: `true`, gdy każdy dystraktor jest błędny **z innego powodu**; `false`, gdy wszystkie są odmianą tego samego błędu.

Pole `trudnosc_proxy` (0–1) licz deterministycznie ze wzoru:
```
0.20 × gęstość_terminologiczna_znorm
+ 0.20 × liczba_kroków_rozumowania_znorm
+ 0.15 × obecność_negacji
+ 0.15 × obecność_winiety
+ 0.15 × (1 − separacja_semantyczna_klucza_od_najbliższego_dystraktora)
+ 0.15 × obecność_danych_liczbowych_wymagających_przeliczenia
```
Podaj wzór jawnie w raporcie i pokaż histogram wyników.

---

### PRZEBIEG 2 — Statystyka zbiorcza (kod obowiązkowy)

Policz i przedstaw w tabelach + wykresach:

**A. Metryki długości**
| Metryka | Mediana | IQR | Min | Max |
|---|---|---|---|---|
| Długość trzonu (słowa) | | | | |
| Długość opcji (słowa) | | | | |
| Δ długości w obrębie pytania (%) | | | | |

**B. Rozkład kluczy**
- częstość liter a–e, test zgodności z rozkładem jednostajnym (χ²), p
- `Z1`: odsetek pytań, w których klucz jest najdłuższą opcją → **próg alarmowy > 30%**
- `Z2`: odsetek pytań, w których klucz jest jedyną opcją „wypolerowaną" (nawias, myślnik, ≥ 9 słów, doprecyzowanie)
- ranga długości klucza — rozkład (czy egzaminator ma nieświadomą preferencję pozycji)

**C. Struktura**
- rozkład typów trzonu (T-*)
- rozkład poziomów poznawczych (K1–K5)
- odsetek pytań negatywnych, odsetek winiet klinicznych, odsetek z grafiką
- liczba opcji (4 vs 5) i jej stabilność między latami
- częstość opcji zbiorczych („wszystkie wymienione", „żadna z powyższych")

**D. Leksyka i idiolekt katedry**
- top 30 czasowników poleceń i fraz ramowych z częstościami (to jest **podpis autorski** — generator musi go odtworzyć 1:1)
- gęstość terminologiczna (terminy fachowe / 100 słów)
- udział łaciny, sposób jej zapisu (kursywa? mianownik czy dopełniacz? pełna nazwa czy skrót?)
- interpunkcja: czy trzon kończy się dwukropkiem, znakiem zapytania, kropką; czy opcje mają wielką literę; czy mają kropkę na końcu
- rejestr: bezosobowy („Do objawów… należy") vs osobowy („Pacjent zgłasza się…")

**E. Mapa treści (matryca pokrycia)**
| Temat sylabusa | n pytań | % korpusu | K1 | K2 | K3 | K4 | K5 | powtórki między latami |
|---|---|---|---|---|---|---|---|---|

Z tego wyprowadź **mapę priorytetów**: co egzaminator uważa za rdzeń (wraca co roku), co za wypełniacz (jednorazowe). To najcenniejszy produkt całej analizy.

**F. Rotacja międzyroczna**
- ile pytań się powtarza dosłownie, ile jako parafraza (podmiana liczby, płci, jednej opcji)
- czy powtórki dotyczą tych samych tematów → współczynnik przewidywalności egzaminu

**G. Dystraktory**
- rozkład kodów D-* globalnie i per typ trzonu
- średnia liczba różnych kodów na pytanie (miara różnorodności trucizny)
- najczęstsze pary „klucz ↔ dystraktor" (mapa mylonych pojęć — bezcenne dla dydaktyki)

**H. Psychometria (tylko jeśli DANE PSYCHOMETR. = TAK)**
- p-value (łatwość) per pytanie, rozkład
- moc dyskryminacyjna (korelacja punktowo-dwuseryjna)
- korelacja `trudnosc_proxy` × `p-value` → kalibracja Twojego estymatora
- pytania „zepsute": p > 0,95 lub p < 0,15 lub dyskryminacja ujemna

---

### PRZEBIEG 3 — Antywzorce

Osobna lista wad wykrytych w korpusie, każda z numerami pytań i częstością:
- **cluing** — słowo z trzonu powtórzone wyłącznie w kluczu
- **niezgodność gramatyczna** — tylko klucz pasuje składniowo do trzonu
- **absoluty w dystraktorach** — „zawsze", „nigdy", „wyłącznie" jako sygnał fałszu
- **opcje zachodzące na siebie** — dwie odpowiedzi wzajemnie się zawierają
- **dystraktor niewiarygodny** — nikt go nie wybierze, pytanie de facto ma n−1 opcji
- **odpowiedź pozycyjna** — „wszystkie powyższe" przy losowanej kolejności opcji
- **podwójna negacja**
- **klucz najdłuższy** (Z1) — z listą pytań
- **pytanie o ciekawostkę** — treść spoza sylabusa/skryptu

Do każdej wady dopisz decyzję: `KLONOWAĆ` (bo jest częścią sygnatury i student się jej spodziewa) czy `NIE KLONOWAĆ` (bo to czysty defekt psychometryczny).

---

### PRZEBIEG 4 — Synteza: reguły generatywne

Wygeneruj plik `STYL_{{PRZEDMIOT}}_generator.md` — **instrukcję w trybie rozkazującym**, nie opis. Musi zawierać:

**4.1. Karta sygnatury** — tabela wartości docelowych, które generator ma trafiać:
| Parametr | Wartość docelowa | Tolerancja |
|---|---|---|
| Długość trzonu (słowa) | 28 | ±8 |
| Liczba opcji | 5 | 0 |
| Δ długości opcji | ≤ 25% | — |
| Odsetek winiet | 40% | ±10 pp |
| Odsetek negatywnych | 12% | ±5 pp |
| Rozkład kluczy | 20% ±5 pp na literę | hard |
| Z1 (klucz najdłuższy) | ≤ 20% | hard |
| Gęstość terminologiczna | 14 / 100 słów | ±3 |

**4.2. Gramatyka szablonów** — dla każdego typu trzonu (T-*) podaj szablon ze slotami i 2 przykłady z korpusu:
```
T-KLIN:
"{{wiek}}-letni{{a}} pacjent{{ka}} zgłasza się z powodu {{dolegliwość}}.
W badaniu {{metoda}} stwierdzono {{znalezisko}}. {{czasownik_polecenia}} {{obiekt_pytania}}:"
```

**4.3. Instrukcja budowy zestawu opcji** — kolejność operacji:
1. napisz klucz jako zdanie neutralne, bez doprecyzowań
2. wygeneruj 4 dystraktory z **czterech różnych kodów D-***, dobranych z rozkładu empirycznego
3. wyrównaj długości do Δ ≤ 25%
4. co najmniej jeden dystraktor musi być **dłuższy** od klucza
5. sprawdź jednorodność kategorii semantycznej
6. sprawdź cluing i zgodność gramatyczną
7. przypisz literę klucza tak, by utrzymać rozkład w partii

**4.4. Bank frazeologii** — dosłowne zwroty ramowe do użycia, z wagami częstości.

**4.5. Lista zakazów** — czego w korpusie **nie ma** (to równie ważne jak to, co jest): brak emoji, brak numeracji rzymskiej, brak pytań otwartych, brak odwołań do liter w treści, brak wtrętów w języku angielskim itd.

**4.6. Mapa priorytetów treściowych** — z Przebiegu 2E, z sugerowanym rozkładem liczby pytań na temat.

---

### PRZEBIEG 5 — Falsyfikacja (test odróżnialności)

1. Wygeneruj **10 nowych pytań** zgodnie z regułami z Przebiegu 4, pokrywając rozkład typów i tematów.
2. Przelicz dla nich **te same metryki** co w Przebiegu 2 i pokaż tabelę porównawczą: korpus vs generacja. Odchylenia > tolerancji = poprawiaj reguły, nie pytania.
3. Wykonaj **test ślepy**: zmieszaj 10 wygenerowanych z 10 losowymi oryginałami, ponumeruj, i w osobnym kroku — bez zaglądania do etykiet — spróbuj wskazać, które są sztuczne, uzasadniając *każdą* decyzję jednym konkretnym sygnałem.
4. Każdy sygnał, który pozwolił Ci trafić, dopisz do generatora jako regułę korekcyjną. Powtarzaj, aż trafność dyskryminacji spadnie do ~50%.

To jest właściwy moment zakończenia analizy. Nie wcześniej.

---

## FORMAT WYJŚCIA

Trzy pliki:
1. `KORPUS_{{PRZEDMIOT}}_items.json` — rekordy z Przebiegu 1
2. `RAPORT_{{PRZEDMIOT}}_analiza.md` — Przebiegi 0, 2, 3, 5
3. `STYL_{{PRZEDMIOT}}_generator.md` — Przebieg 4, samowystarczalny (ma działać wklejony do świeżego czatu, bez dostępu do korpusu)

---

# ANEKSY — TAKSONOMIE

## ANEKS A — Typy trzonu (T-*)

| Kod | Nazwa | Charakterystyka |
|---|---|---|
| `T-BEZP` | pytanie bezpośrednie | pełne zdanie pytające zakończone znakiem zapytania |
| `T-UZUP` | zdanie do uzupełnienia | trzon urwany, opcje go domykają składniowo |
| `T-NEG` | negatywne | „NIE", „z wyjątkiem", „fałszywe jest" |
| `T-KLIN` | winieta kliniczna | opis przypadku + pytanie |
| `T-ZEST` | zestawieniowe | opcje typu „1, 2 i 4", „A i B prawidłowe" |
| `T-PRZYCZ` | twierdzenie + uzasadnienie | ocena prawdziwości obu i związku między nimi |
| `T-KOLEJ` | sekwencyjne | uporządkowanie etapów/faz |
| `T-LICZ` | obliczeniowe | wymaga przeliczenia (dawka, stężenie, przelicznik) |
| `T-OBRAZ` | z materiałem graficznym | odpowiedź zależy od preparatu/RTG |
| `T-DEF` | definicyjne | „Terminem X określa się…" |
| `T-DOP` | dopasowanie | zestaw par pojęcie–cecha |

## ANEKS B — Typy dystraktorów (D-*)

| Kod | Nazwa | Błąd studenta, który wyłapuje |
|---|---|---|
| `D-SĄS` | sąsiedztwo topograficzne | myli strukturę z jej sąsiadem anatomicznym |
| `D-HIER` | błąd poziomu hierarchii | podaje klasę zamiast przedstawiciela (lub odwrotnie) |
| `D-ODWR` | inwersja | odwraca kierunek mechanizmu, przyczynę ze skutkiem |
| `D-CHRON` | przesunięcie czasowe | myli kolejność faz, etapów rozwoju, sekwencji zabiegowej |
| `D-ILOŚ` | przesunięcie ilościowe | zła wartość, zły rząd wielkości, zła jednostka |
| `D-NOM` | stara nomenklatura | wycofana lub alternatywna nazwa |
| `D-PARA` | para myląca | terminy podobne fonetycznie/morfologicznie |
| `D-JEDN` | sąsiednia jednostka chorobowa | podobny obraz kliniczny/histologiczny |
| `D-ETIO` | dobry objaw, zła etiologia | poprawny opis, błędne przypisanie przyczyny |
| `D-PRAWD` | prawda nie na temat | zdanie prawdziwe, ale nie odpowiada na pytanie |
| `D-NADM` | nadgeneralizacja | „zawsze / nigdy / wyłącznie" |
| `D-KOMB` | kombinacja mieszana | zestaw poprawnych + jeden błędny element |
| `D-PUŁ` | pułapka długości | rozbudowany, elegancki, kuszący — i błędny |
| `D-KONT` | błędny kontekst | prawidłowe dla innej grupy wiekowej / innego zęba / innego etapu |

**Reguła doboru:** w jednym pytaniu każdy dystraktor z innego kodu. Homogeniczna trucizna = pytanie za łatwe.

## ANEKS C — Poziomy poznawcze (K1–K5)

| Kod | Poziom | Sygnał w treści |
|---|---|---|
| `K1` | przypomnienie | „Który z wymienionych jest…" — czysta pamięć |
| `K2` | zrozumienie | wymaga wyjaśnienia mechanizmu |
| `K3` | zastosowanie | przeniesienie zasady na konkretny przypadek |
| `K4` | analiza / różnicowanie | wybór między podobnymi rozpoznaniami |
| `K5` | decyzja / synteza | „Postępowaniem z wyboru jest…" |

## ANEKS D — Elementy winiety klinicznej

Kanoniczna kolejność do odtworzenia: wiek → płeć → dolegliwość główna → czas trwania → wywiad → badanie przedmiotowe → badania dodatkowe → pytanie.

Dla każdej winiety klasyfikuj każdy element jako **sygnał** (potrzebny do rozstrzygnięcia) lub **szum** (realistyczny wypełniacz). Stosunek sygnał/szum jest mierzalną cechą stylu egzaminatora i musi być odtworzony przez generator.

---

# CHECKLISTA KOŃCOWA

- [ ] Każda liczba w raporcie pochodzi z kodu, nie z oszacowania
- [ ] Każde twierdzenie o stylu ma przypisane numery pytań
- [ ] Antywzorce oddzielone od sygnatury, z decyzją klonować/nie
- [ ] Generator jest samowystarczalny (działa bez korpusu)
- [ ] Test ślepy wykonany, trafność dyskryminacji ≈ 50%
- [ ] Mapa priorytetów treściowych gotowa jako osobna tabela
- [ ] Wszystkie `BRAK DANYCH` wypisane z informacją, ile pytań by je domknęło

```

Zrobiłem. Poniżej logika, bo sam prompt to tylko narzędzie — ważniejsze jest, **czemu ma taki kształt**.

**Kluczowa zmiana w myśleniu:** ekstraktor, który wypluwa opis („pytania są zwykle średniej długości, dystraktory bywają zbliżone kategorialnie") jest bezwartościowy. Generator nie umie się na tym oprzeć. Dlatego cała maszyna jest zbudowana tak, żeby na wyjściu były **liczby docelowe i szablony ze slotami**, a nie proza. „Mediana trzonu 28 słów ±8" jest wykonalne. „Trzony są zwięzłe" nie jest.

**Pięć przebiegów, w tej kolejności nieprzypadkowo:**

0. Inwentaryzacja → 1. Rozbiór każdego pytania na JSON → 2. Statystyka zbiorcza (kodem, bo LLM liczy fatalnie) → 3. Antywzorce → 4. Synteza reguł → 5. Falsyfikacja.

**Czego nie było w Twoim pytaniu, a moim zdaniem decyduje o wszystkim:**

- **Test ślepy (Przebieg 5).** To jest właściwy warunek stopu. Generujesz 10 sztucznych, mieszasz z 10 oryginałami, każesz modelowi zgadywać i **uzasadniać każdy strzał jednym sygnałem**. Każdy sygnał, po którym trafił, wraca do generatora jako reguła korekcyjna. Iterujesz, aż trafność spadnie do rzutu monetą. Bez tej pętli robisz style guide na wyczucie — a wyczucie jest właśnie tym, czego nie da się przekazać drugiemu czatowi.

- **Rotacja międzyroczna.** Jaki procent pytań wraca dosłownie, a jaki jako parafraza (podmieniona płeć, liczba, jedna opcja). To daje **mapę priorytetów** — co katedra uważa za rdzeń, a co za wypełniacz. Dla kursu to potencjalnie cenniejsze niż sam styl.

- **Sygnał vs szum w winiecie.** Ile danych w opisie przypadku faktycznie rozstrzyga, a ile jest realistycznym balastem. To mierzalna cecha idiolektu egzaminatora i jedna z rzeczy, które najbardziej zdradzają pytania pisane przez AI (model wrzuca same istotne dane, bo „po co szum").

- **Rozdzielenie sygnatury od defektu.** W każdym egzaminie są wady psychometryczne (cluing, niezgodność gramatyczna, klucz najdłuższy). Część z nich student zna i się ich spodziewa — te klonujesz. Część to czysty błąd — tych nie. Bez tego rozdziału albo kopiujesz śmieci, albo tracisz autentyczność.

- **`trudnosc_proxy` jako jawny wzór.** Skoro nie masz danych psychometrycznych, trudność szacujesz deterministycznie z sześciu składników. Jeśli kiedykolwiek zdobędziesz odsetki poprawnych odpowiedzi — korelujesz i kalibrujesz wagi. Wtedy masz realną psychometrię, nie zgadywankę.

- **Lista zakazów.** Co w korpusie **nie występuje**. Brak czegoś jest równie silnym markerem stylu jak obecność, a modele generatywne notorycznie dokładają rzeczy, których w źródle nigdy nie było.

**Taksonomie:** 11 typów trzonu (T-*), 14 typów dystraktora (D-*), 5 poziomów poznawczych (K1–K5). Kody, bo potem wpiszesz je do audytu w Pythonie i będziesz sprawdzał rozkład tak samo jak rozkład kluczy. Twoje Z1/Z2 wbudowałem — Z1 z twardym progiem 30% w audycie źródła i ≤20% jako cel generatora.

**Wpięcie w Twój pipeline:** wyjściem są trzy pliki, w tym `KORPUS_[przedmiot]_items.json` — czyli od razu materiał dla skryptów audytowych. `STYL_[przedmiot]_generator.md` jest samowystarczalny, wklejasz do świeżego czatu bez korpusu i produkujesz partie. Dokładnie jak `STYL_CEM_generator.md`, tylko wyprowadzony z danych zamiast napisany z głowy.

Jedno zastrzeżenie na wejście: przy korpusie poniżej ~50 pytań statystyki rozkładu są niestabilne i prompt każe je flagować. Realny sens ma od 150–200 pytań w górę, najlepiej z 3+ lat.

**Claude shared: RE-EGZ_v1.0_ekstraktor_struktury.md**

_[Artifact: RE-EGZ v1.0 ekstraktor struktury]_

Rzuć okiem — jak zaakceptujesz strukturę, odpalasz na pierwszym przedmiocie i zobaczymy, gdzie prompt się sypie na realnym pliku. Podejrzewam, że pierwszy zgrzyt będzie przy parsowaniu OCR-owanych skanów i przy klasyfikacji dystraktorów (model będzie chciał wrzucać wszystko do `D-PARA`).

## Human

co jest lepsze. - chcesz dostać PDF czy TXT pytań?

## Assistant

**TXT.** Bez wahania — z jednym wyjątkiem.

**Dlaczego TXT wygrywa:** cała analiza stoi na metrykach długości. Mediana trzonu, Δ długości opcji, Z1 (czy klucz jest najdłuższy) — to wszystko liczy się na znakach i słowach. Jeśli źródło przejdzie przez OCR, dostaję subtelne przekłamania: uciekną diakrytyki, `l`/`I`/`1` się pomylą, myślnik zje spację, dwukolumnowy layout poskleja opcje z sąsiednich pytań. I najgorsze — **te błędy są niewykrywalne w statystyce**. Wyjdzie ładna tabela z liczbami, które są przesunięte o kilka procent, i nikt się nie zorientuje. Śmieci na wejściu, wypolerowane śmieci na wyjściu.

Do tego TXT parsuję deterministycznie w Pythonie — split, regex, koniec. PDF wymaga `pdfplumber` + ręcznego dłubania przy każdym pliku o innym layoucie.

**Wyjątek: pytania z grafiką.** Histologia, RTG, OPG, schematy — tu PDF ma realną wartość, bo widzę preparat i mogę ocenić, czy pytanie faktycznie wymaga obrazu, czy da się je rozwiązać z samego trzonu (to zresztą osobna, ciekawa metryka). Więc: **TXT jako podstawa + PDF dodatkowo tylko dla pytań obrazkowych**.

**Format TXT, jaki chcę** — konsekwentny wzór, separator między pytaniami:

```
---
NR: 17
ROK: 2023
PYTANIE: Treść trzonu...
A. opcja
B. opcja
C. opcja
D. opcja
E. opcja
KLUCZ: C
---
```

Jak masz coś w formacie Darka (split na `---`), to leci bez zmian. Jak masz surowy wyklejony tekst bez struktury — też dam radę, tylko pierwszy krok to napisanie parsera i pokazanie Ci, ile pytań się uszkodziło.

Czego **nie** chcę: DOCX z tabelami (parsowanie komórek to loteria) i screenshotów.

## Human

i teraz pytanie - czy po analizie wszystkich batchów pytań do LDEKu z CEMu będziemy w stanie stworzyć ultimate generator, w sensie prompt, który będzie na podsatwie fragmentów z danego podrecznika ustawić pytania, a przedw szystkim dystraktory tak, by byly takie same, a nawet lepsze od tych ludzkich?

## Assistant

Krótko: **tak co do „takie same" i tak co do „lepsze" — ale lepsze na zupełnie innych osiach, niż zakładasz.** Rozbiję to, bo tu jest jedna nieoczywista rzecz, która przesądza o całości.

## Dlaczego to w ogóle jest wykonalne

Instynktownie myślisz o korpusie CEM jako o bazie stylu. To niedoszacowanie. **Korpus CEM to skamieniała baza błędów poznawczych polskiego studenta stomatologii.**

Pomyśl, skąd wziął się każdy dystraktor w bazie CEM. Napisał go ktoś, kto przez dwadzieścia lat słuchał na egzaminach ustnych, jak studenci mylą szkliwiaka z torbielą zawiązkową, jak wsadzają nerw zębodołowy dolny nie tam gdzie trzeba, jak plączą fazy gojenia. Potem to pytanie poszło na egzamin, CEM policzył statystyki, wywalił dystraktory, których nikt nie wybierał, a zostawił te, które faktycznie żarły. **Każdy dystraktor, który przetrwał w bazie, jest udokumentowaną obserwacją realnego błędu, przefiltrowaną przez psychometrię.**

Więc mapa par klucz ↔ dystraktor z Przebiegu 2G (ta, którą wpisałem w prompt trochę na wyrost) nie jest ciekawostką. **To jest główny produkt całej analizy.** Nie kopiujesz stylu — dziedziczysz dekady wiedzy o tym, jak ludzie się mylą. I ta wiedza jest przenośna: jak wiesz, że w patologii jamy ustnej studenci systematycznie mylą jednostki po obrazie radiologicznym a nie po histologii, to tę samą logikę pomyłki nakładasz na świeży fragment podręcznika, którego CEM nigdy nie ruszał.

To jest mechanizm, dzięki któremu „jak człowiek" przestaje być pobożnym życzeniem.

## Gdzie jest ściana

Jedno rozróżnienie, które musisz mieć wypalone na czole:

**Wiarygodność ≠ atrakcyjność.**

Model bez problemu wyprodukuje dystraktor, który *wygląda* na sensownie błędny — pasuje kategorialnie, ma dobrą długość, brzmi fachowo. Ale to jest kryterium czytelnika, nie kryterium zdającego. Ty potrzebujesz opcji, którą **konkretny student, na konkretnym etapie niezrozumienia, faktycznie kliknie**. Te dwa zbiory się nakładają, ale to nie jest ten sam zbiór. Model generuje z rozkładu „co brzmi prawdopodobnie", a nie z rozkładu „co ludzie wybierają".

Bez sprzężenia zwrotnego z rzeczywistością generator zatrzymuje się na poziomie: forma nieodróżnialna, psychometria przeciętna. Ładne pytania, które za słabo różnicują.

## Na czym maszyna bije człowieka od pierwszego dnia

Tu jestem bezczelnie optymistyczny, bo to są osie, na których ludzki autor jest po prostu słaby:

- **Higiena psychometryczna.** Człowiek pisze 40. pytanie o 23:00 i klucz mu puchnie, bo dopisuje doprecyzowanie. Z1 leci w kosmos. Maszyna z twardym audytem nie ma zmęczenia.
- **Rozkład kluczy.** Ludzie mają nieświadome preferencje pozycyjne. Skrypt ma 20% ±5 pp i tyle.
- **Różnorodność trucizny.** To jest największa słabość ludzkich pytań: cztery dystraktory będące wariantami tego samego błędu. Reguła „każdy dystraktor z innego kodu D-*" jest banalna do wymuszenia maszynowo i praktycznie niewykonalna do utrzymania ręcznie przy setkach pytań.
- **Pokrycie.** Autor testuje to, co lubi. Skrypt jedzie po matrycy.
- **Audytowalność.** Możesz sprawdzić 3000 pytań w minutę. Katedra nie sprawdzi.

Czyli „lepsze" — tak, ale w znaczeniu *sterylniejsze i bardziej konsekwentne*, nie w znaczeniu *mądrzejsze o studenckiej głowie*. Na razie.

## I teraz najlepsze — masz coś, czego CEM nie ma

`session_answers` łapie `selectedOptionId`. To znaczy, że dla każdego pytania w Twojej bazie możesz policzyć **empiryczny rozkład wyborów per opcja**. A z tego lecą klasyczne wskaźniki:

- **indeks atrakcyjności dystraktora** — jaki % zdających go wybrał (dystraktor poniżej 5% jest martwy, pytanie ma de facto o jedną opcję mniej)
- **kierunek dyskryminacji dystraktora** — czy wybierają go słabsi (dobrze) czy lepsi (katastrofa, dystraktor jest prawdopodobnie też poprawny)
- **p-value i moc dyskryminacyjna** pytania

I teraz sedno: **CEM zamyka tę pętlę raz do roku i trzyma dane u siebie. Ty możesz ją zamykać co tydzień.** Generujesz partię → wypuszczasz na platformę → po 200 podejściach wiesz, które dystraktory żarły, a które były martwe → **martwe dystraktory wracają do generatora jako kontrprzykłady, żarłoczne jako wzorce**. Po dwóch, trzech cyklach generator nie zgaduje już, co jest kuszące — on to wie z pomiarów.

To jest jedyna droga do prawdziwego „lepsze niż ludzkie". Nie lepszy prompt. Lepsza pętla. Prompt jest tylko warunkiem koniecznym.

Bonus: to samo daje Ci osobny, sprzedażowy produkt — mapa „na co ludzie się nabierają" jest treścią dydaktyczną samą w sobie.

## Drugi problem, o którym nie wspomniałeś: co w ogóle nadaje się na pytanie

Wrzucasz fragment podręcznika. Jest w nim dwadzieścia twierdzeń. Trzy są egzaminowalne, siedemnaście to ciekawostki. Człowiek z doświadczeniem klinicznym wie które. Model domyślnie testuje zdanie najbardziej wyeksponowane składniowo — czyli często śmieć.

Rozwiązanie jest tym samym korpusem: **mapa priorytetów z CEM działa jako filtr istotności**. Nie „co jest w akapicie", tylko „które twierdzenie z tego akapitu zajmuje tę samą rolę semantyczną, co twierdzenia historycznie testowane przez CEM w tej kategorii". Fragment o zębopochodnych → CEM przez lata testował różnicowanie radiologiczne i typ nabłonka, nie epidemiologię → generator idzie w różnicowanie, nie w to, że częstość wynosi 1%.

Wniosek praktyczny: **analiza korpusu CEM ma dwa produkty, nie jeden.** Styl to ten mniej ważny.

## Architektura — to nie jest jeden prompt

I tu Cię muszę przyhamować, bo próba upchnięcia tego w jednego mega-prompta to klasyczny sposób, w jaki takie projekty umierają. To jest łańcuch:

1. **Atomizer** — fragment podręcznika → lista testowalnych twierdzeń z rolą semantyczną
2. **Filtr istotności** — mapa priorytetów CEM przycina listę
3. **Generator trzonu** — szablony T-* z karty sygnatury
4. **Generator dystraktorów** — z mapy błędów, nie z powietrza
5. **Audyt automatyczny** — Z1, Z2, rozkład kluczy, Δ długości, cluing, jednorodność kategorii, różnorodność trucizny
6. **Dyskryminator** — test ślepy
7. **Walidacja merytoryczna** — Kasia, nienegocjowalne
8. **Pętla empiryczna** — dane z platformy wracają do kroku 4

Krok 7 nie wypada nigdy. Jeden błędny klucz widziany przez 500 studentów kosztuje Cię więcej niż cała oszczędność czasu na generowaniu. Maszyna proponuje, człowiek ratyfikuje.

I rzecz, którą mówię, bo znasz ten swój wzorzec lepiej ode mnie: **nie buduj wszystkich ośmiu kroków, zanim wygenerujesz pierwsze pytanie.** Kroki 1–5 plus Kasia to działający produkt. Krok 8 wymaga ruchu na platformie, więc fizycznie nie da się go zbudować przed wrześniem. Zaprojektuj pod niego schemat już teraz (upewnij się, że `selectedOptionId` faktycznie ląduje w bazie i że masz jak policzyć rozkład per opcja) — i wróć do niego, jak będą użytkownicy.

## Werdykt bez owijania

- **Nieodróżnialne od CEM pod względem formy** — tak, to jest kwestia rzemiosła, dojdziesz tam.
- **Porównywalne pod względem jakości dystraktorów w kategoriach obecnych w korpusie** — tak, dzięki dziedziczeniu mapy błędów.
- **Porównywalne w treściach, których CEM nigdy nie ruszał** — słabiej, bo ekstrapolujesz. Tam nadzór człowieka jest gęstszy.
- **Lepsze pod względem higieny, konsekwencji, pokrycia i różnorodności trucizny** — tak, od razu, i to znacząco.
- **Lepsze pod względem trafiania w realne nieporozumienia studenckie** — nie na starcie. Tak, po zamknięciu pętli empirycznej, i wtedy potencjalnie **wyraźnie** lepsze od CEM, bo Twój cykl feedbackowy jest o dwa rzędy wielkości szybszy od ich.

Jedna uwaga porządkowa na koniec: korpus CEM traktujesz jako źródło stylu i mapy błędów, treść generujesz z podręczników. To jest transfer stylu, nie reprodukcja — i tak ma zostać.

## Human

Wrzucam kilka batchy z LDEKu. Zastosuj swój skrypt, który napisałeś i rozpocznij dokładną analizę. Zalezy nam na tym, żeby Twoja analiza stanowiła podwalinę do przyszłego ultimate generatora pytan na podstawie podrecznika

[attachment: LDEK_ortodoncja_czesc2_2023.txt]

[attachment: LDEK_ortodoncja_czesc1_2026.txt]

[attachment: LDEK-chirurgia_stomatologiczna_2.txt]

[attachment: LDEK-periodontologia_czesc1.txt]

[attachment: LDEK-periodontologia_czesc2.txt]

[attachment: LDEK-protetyka_stomatologiczna_2.txt]

[attachment: zacho26.txt]

[attachment: Zachowawcza 23.txt]

## Assistant

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

**Claude created `RAPORT_LDEK_analiza_v1.md`**

```markdown
# RAPORT — Reverse engineering korpusu LDEK (5 przedmiotów stomatologicznych)

**Metoda:** RE-EGZ v1.0, przebiegi 0–3. Wszystkie liczby policzone kodem na sparsowanym korpusie.
**Data:** lipiec 2026 · **Korpus:** 1773 pytania, 8 plików, 5 przedmiotów

---

## PRZEBIEG 0 — Inwentaryzacja

| Przedmiot | Etykieta roku | Pytań | Kompletnych (A–E) |
|---|---:|---:|---:|
| chirurgia stomatologiczna | 2024 | 122 | 119 |
| ortodoncja | 2023 | 10 | 7 |
| ortodoncja | 2026 | 246 | 176 |
| periodontologia | 2026 | 310 | 302 |
| protetyka | 2023 | 326 | 316 |
| zachowawcza | 2023 | 145 | 144 |
| zachowawcza | 2026 | 614 | 603 |
| **RAZEM** | | **1773** | **1667 (94,0%)** |

Parser dopasował 100% treści — zero resztek nieprzypisanych. Format źródłowy (`--- NR: … ROK: … PYTANIE: … KLUCZ: … ---`) jest w pełni deterministyczny.

### Trzy defekty korpusu, które trzeba naprawić przed dalszą pracą

**D1 — Brak kluczy odpowiedzi: 1773 / 1773 pytań (100%).**
Pole `KLUCZ` zawiera wartość `brak` w każdym rekordzie. Nie ma ani jednego pytania z oznaczoną poprawną odpowiedzią.

**D2 — 106 pytań uszkodzonych, wszystkie w ortodoncji (66 + 3 z etykietą `KLUCZ: A`, 37 innych).**
Mechanizm potwierdzony: w pytaniach z listą numerowaną `1) 2) 3)…` parser źródłowy (ten, który tworzył pliki `.txt`, nie mój) potraktował literę `A` z frazy „Prawidłowa odpowiedź to: **A.** 1,2,3." jako zawartość pola `KLUCZ` i **uciął wszystko, co po niej następowało**. Dowód: identyczne konstrukcje w chirurgii i periodontologii zachowały pełny zestaw opcji, a wszystkie 69 wystąpień `KLUCZ: A` siedzą wyłącznie w dwóch plikach ortodoncji. To nie jest odpowiedź — to artefakt parsowania. Gdyby ktoś przyjął te 69 „kluczy" za dobrą monetę, dostałbyś bank pytań, w którym co siódme pytanie ortodontyczne ma błędny klucz „A".

**D3 — To nie są arkusze egzaminacyjne, tylko banki pytań.**
Cały LDEK liczy 200 pytań ze wszystkich przedmiotów łącznie. Tu masz 614 pytań z samej zachowawczej pod jedną etykietą roku. Wniosek: pole `ROK` oznacza wersję/edycję zbioru, nie sesję egzaminacyjną. Konsekwencja metodologiczna — nie da się z tego odtworzyć struktury arkusza (proporcji przedmiotów, kolejności, rozkładu trudności w obrębie sesji).

---

## Co ten korpus przekreśla — i dlaczego to boli

Brak kluczy (D1) wyłącza **całą warstwę analizy zależnej od tego, która opcja jest poprawna**. Konkretnie niewykonalne są:

| Moduł | Status | Dlaczego to strata |
|---|---|---|
| Rozkład liter klucza | ✗ | brak kalibracji rozkładu dla generatora |
| **Z1** (klucz najdłuższą opcją) | ✗ | Twój sztandarowy audyt nie ma na czym pracować |
| **Z2** (klucz „wypolerowany") | ✗ | j.w. |
| Klasyfikacja dystraktorów D-* | ✗ | nie wiadomo, które 4 opcje z 5 są dystraktorami |
| **Mapa błędów klucz ↔ dystraktor** | ✗ | **to miał być główny produkt całej analizy** |
| Różnorodność trucizny | ✗ | wymaga wiedzy, co jest trucizną |
| Cluing (echo terminu w kluczu) | ✗ | wymaga klucza |
| Separacja semantyczna klucza | ✗ | wymaga klucza |

Powtórzę, bo to sedno naszej poprzedniej rozmowy: **korpus bez kluczy przestaje być bazą wiedzy o studenckich pomyłkach, a staje się zbiorem próbek stylistycznych.** Styl umiesz sobie odtworzyć z 200 pytań. Mapy błędów nie odtworzysz z żadnej liczby pytań, jeśli nie wiesz, która odpowiedź była dobra.

Dobra wiadomość: **wszystko, co dotyczy formy, jest w pełni ekstrahowalne** i poniżej masz to policzone. Zła: to jest jakieś 35% wartości, na którą liczyliśmy.

---

## PRZEBIEG 2A — Metryki długości

Pierwsza rzecz: **musiałem zmienić metrykę i to jest korekta do samego promptu RE-EGZ.**

Zapisałem tam „Δ długości opcji w %". Na tym korpusie mediana Δ wyszła 100%, a 30,7% pytań przekroczyło 100% — co wyglądało na katastrofę. Sprawdzenie na próbce pokazało, że to artefakt: przy opcjach jednowyrazowych („gutaperki" vs „środków kontrastowych") różnica jednego słowa daje 100%. **Procentowa Δ liczona na słowach jest bezużyteczna dla krótkich opcji.** Zastąpiłem ją dwiema metrykami w znakach:

| Metryka | Mediana | Q3 | Max |
|---|---:|---:|---:|
| Δ znaków (najdłuższa − najkrótsza) | 15 | 35 | 260 |
| Stosunek najdłuższa / mediana | 1,33 | 1,77 | — |
| Pytania z opcją > 2× dłuższą od mediany | 17,8% | | |
| Pytania z opcją > 3× dłuższą od mediany | 7,2% | | |

Te 7,2% to kandydaci na dystraktor typu `D-PUŁ` (pułapka długości) — **albo na złamanie żelaznej zasady, że klucz nie może być najdłuższy**. Bez kluczy nie rozstrzygnę, która to opcja. To jedna z pierwszych rzeczy do policzenia, gdy klucze się pojawią.

### Karta sygnatury per przedmiot (w znakach)

| Przedmiot | n | Trzon (mediana zn.) | Opcja (mediana zn.) | Δ zn. | ratio | T-ZEST | T-OCEN | Negacja | Winieta |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| chirurgia | 119 | 145 | 11 | 9 | 1,30 | 41,2% | 37,8% | 18,5% | 7,6% |
| ortodoncja | 183 | 71 | 27 | 17 | 1,30 | 2,2% | 14,2% | 12,0% | 4,9% |
| periodontologia | 302 | 77 | 21 | 17 | 1,40 | 10,6% | 8,6% | 21,5% | 5,3% |
| protetyka | 316 | 159 | 14 | 15 | 1,39 | 43,4% | 18,7% | 14,6% | 8,9% |
| zachowawcza | 747 | 156 | 18 | 14 | 1,25 | 38,0% | 35,6% | 25,8% | 10,3% |
| **RAZEM** | **1667** | **118** | **19** | **15** | **1,33** | **30,4%** | **25,3%** | **20,9%** | **8,3%** |

**Przedmioty nie są wymienne stylistycznie.** Ortodoncja i periodontologia to krótkie trzony (71–77 znaków) z długimi opcjami; chirurgia, protetyka i zachowawcza to długie trzony (145–159) z krótkimi opcjami. Rozjazd 2×. Generator musi mieć osobną kartę sygnatury dla każdego przedmiotu — jedna wspólna wyprodukuje pytania, które w każdym przedmiocie będą wyglądały obco.

Skrajność: ortodoncja ma **2,2% pytań zestawieniowych**, protetyka **43,4%**. To nie jest wariancja, to inna szkoła pisania pytań.

---

## PRZEBIEG 2C — Typy trzonu

| Typ | n | % |
|---|---:|---:|
| `T-UZUP` — zdanie do uzupełnienia | 644 | 36,3% |
| `T-ZEST` — zestawieniowe (1,2,3…) | 582 | 32,8% |
| `T-NEG` — negatywne | 234 | 13,2% |
| `T-BEZP` — pytanie bezpośrednie | 204 | 11,5% |
| `T-KLIN` — winieta kliniczna | 53 | 3,0% |
| `T-OBRAZ` — z materiałem graficznym | 47 | 2,7% |
| `T-KOLEJ` — sekwencyjne | 9 | 0,5% |

### Odkrycie, którego moja taksonomia nie przewidziała: `T-OCEN` — 25,3% korpusu

**422 pytania** mają postać „Wskaż prawdziwe / fałszywe stwierdzenie dotyczące X:". To najliczniejsza pojedyncza konstrukcja w całym korpusie — sama fraza „Wskaż prawdziwe" otwiera **16,3%** pytań, „Wskaż fałszywe" kolejne **6,3%**.

Dlaczego to jest ważne, a nie tylko ciekawe: **w tych pytaniach opcje nie tworzą jednorodnej kategorii semantycznej.** To pięć niezależnych zdań o wspólnym temacie, z których każde ma własną wartość logiczną. Klasyczna reguła MCQ („wszystkie opcje muszą należeć do tej samej kategorii, np. wszystkie są jednostkami chorobowymi") tutaj **nie obowiązuje i nie może obowiązywać**.

Konsekwencja dla generatora jest poważniejsza, niż się wydaje. Pytanie `T-UZUP` generujesz tak: jeden fakt → klucz → cztery zaburzenia tego faktu. Pytanie `T-OCEN` generujesz zupełnie inaczej: pięć **różnych** faktów o jednym obiekcie → cztery zapisujesz zgodnie z podręcznikiem, jeden przekręcasz. To jest inna maszyna, inne wejście (potrzebujesz pięciu niezależnych twierdzeń z tekstu, nie jednego) i inny audyt.

Rozkład per przedmiot: chirurgia 37,8%, zachowawcza 35,6%, protetyka 18,7%, ortodoncja 14,2%, periodontologia 8,6%.

**Wniosek architektoniczny: potrzebujesz dwóch generatorów, nie jednego.** Plus trzeciego dla `T-ZEST` (30,4%), gdzie generujesz zestaw 5–6 twierdzeń i kombinacje numerów. Razem te trzy tryby pokrywają ~85% korpusu.

---

## PRZEBIEG 2D — Idiolekt CEM

### Czasowniki polecenia
| Fraza | n | % |
|---|---:|---:|
| „Wskaż…" | 593 | 35,6% |
| „Który / która / które…" | 336 | 20,2% |
| „Co…" | 14 | 0,8% |
| „Wybierz…" | 6 | 0,4% |
| „Podaj…" | 2 | 0,1% |
| „Zaznacz…" | **0** | **0,0%** |

„Zaznacz" nie pada **ani razu** w 1667 pytaniach. To jest twardy zakaz dla generatora — jedno „Zaznacz prawidłową odpowiedź" i pytanie natychmiast zdradza obce pochodzenie.

### Top otwarcia trzonu
`wskaż prawdziwe` 16,3% · `wskaż fałszywe` 6,3% · `który z` 2,3% · `które z` 2,1% · `do gabinetu` 1,6% · `która z` 1,5% · `w przypadku` 0,8%

### Konwencje typograficzne (twarde reguły do odtworzenia)
| Konwencja | Wartość |
|---|---:|
| Opcje zaczynają się **małą** literą | 62,4% |
| Opcje zakończone **kropką** | **99,5%** |
| Trzon zakończony **dwukropkiem** | 64,4% |
| Trzon zakończony znakiem zapytania | 17,0% |
| Trzon zakończony inaczej | 18,6% |

Kropka na końcu opcji to praktycznie prawo natury (99,5%). Dwukropek zamykający trzon w 64% odzwierciedla dominację `T-UZUP`.

### Warstwa liczbowa
53,5% pytań zawiera liczbę. Jednostki: `mm` (307), `%` (267), `min` (51), `µm` (24), `mg` (23), `ml` (22), `godz` (21), `cm` (20), `°C` (19).

---

## PRZEBIEG 2 — Winiety kliniczne: 8,3%

Tylko **139 pytań** (8,3%) ma winietę. Mediana długości winiety 45 słów vs 15 słów dla korpusu ogółem.

Struktura elementów (odsetek winiet zawierających dany element):
| Element | Obecność |
|---|---:|
| wiek | 42,4% |
| zgłoszenie się pacjenta | 37,4% |
| badanie przedmiotowe | 29,5% |
| płeć | 17,3% |
| badania dodatkowe (RTG, Periotest) | 15,8% |
| wywiad ogólny | 9,4% |

**LDEK w tym korpusie jest egzaminem pamięciowym, nie klinicznym.** Ponad 90% pytań sprawdza odtworzenie faktu (K1–K2), nie rozumowanie na przypadku (K3–K5). Jeśli budujesz kurs, który ma przygotować do *tego* egzaminu, generator ma produkować głównie K1/K2. Jeśli chcesz uczyć myślenia klinicznego — to jest osobny, dodatkowy tryb, i trzeba go świadomie oddzielić, bo nie odwzorowuje egzaminu.

---

## PRZEBIEG 2F — Rotacja międzyroczna: **zero**

Porównanie zachowawcza 2023 (n=144) vs 2026 (n=603) oraz ortodoncja 2023 (n=7) vs 2026 (n=176), podobieństwo Jaccarda na pełnej treści (trzon + opcje):

| Para | ≥0,70 (to samo pytanie) | 0,40–0,70 (wspólny rdzeń) |
|---|---:|---:|
| zachowawcza 2023 ↔ 2026 | 0 (0,0%) | 0 (0,0%) |
| ortodoncja 2023 ↔ 2026 | 0 (0,0%) | 0 (0,0%) |

Duplikaty wewnątrz przedmiotu: chirurgia 0, ortodoncja 0, perio 0, protetyka 0, zachowawcza 1 para. Korpus jest higienicznie czysty — **i całkowicie nieodtwarzalny**.

**Uwaga metodologiczna — złapałem się na własnym błędzie.** Pierwszy pomiar robiłem na samym trzonie i wyszła „rotacja" 9% dla zachowawczej i 42,9% dla ortodoncji. To był artefakt: algorytm dopasowywał wspólną frazę ramową. Para „Wskaż prawdziwe stwierdzenie dotyczące **śluzaka**" ↔ „Wskaż prawdziwe stwierdzenie dotyczące **zębiniaków**" ma podobieństwo tekstowe 0,88 i **zero** wspólnej treści. Przy korpusie, w którym co czwarte pytanie zaczyna się identycznie, porównywanie samych trzonów mierzy szablon, nie wiedzę. Poprawka: zawsze na pełnej treści. Wraca do promptu.

Wniosek praktyczny: **przewidywalności egzaminu z tych danych nie policzysz.** Do tego potrzebne są arkusze z realnych sesji rok po roku, nie banki pytań.

---

## PRZEBIEG 3 — Antywzorce

| # | Antywzorzec | Skala | Decyzja |
|---|---|---:|---|
| 1 | **Opcja zbiorcza („wszystkie wymienione") siedzi na pozycji E w 79% wystąpień** (113/143) | 8,6% pytań | **NIE KLONOWAĆ** |
| 2 | Jedna opcja > 3× dłuższa od mediany | 7,2% | do rozstrzygnięcia po dostarczeniu kluczy |
| 3 | Opcje zachodzące na siebie semantycznie | 3,4% | NIE KLONOWAĆ |
| 4 | Absoluty („zawsze / nigdy / wyłącznie") w opcjach | 1,9% | KLONOWAĆ w tej skali |
| 5 | Podwójna negacja w trzonie | 1,7% | NIE KLONOWAĆ |
| 6 | Negacja nigdy nie wyróżniona wersalikami (0 na 214 wystąpień) | — | **KLONOWAĆ** |

**#1 jest najciekawszy.** CEM tasuje opcje, ale opcja zbiorcza w 79% przypadków ląduje na E. Zdający, który to wie, ma darmową informację: gdy widzi „wszystkie wymienione" **nie na końcu**, wie, że ma do czynienia z rzadszym wariantem. To realny defekt psychometryczny — nie przenoś go, bo Twoja platforma i tak tasuje opcje przy renderowaniu, więc odtworzenie tej sygnatury byłoby bezcelowe.

**#6 jest odwrotny.** CEM **nigdy** nie zapisuje negacji wersalikami — 0 wystąpień „NIE", 214 wystąpień „nie" małą literą, mimo że 20,9% pytań jest negatywnych. To znaczy, że pułapka „nie zauważyłem przeczenia" jest **celowym elementem trudności**. To klonujemy: żadnego pogrubienia, żadnych wersalików.

Absoluty w zaledwie 1,9% opcji to zresztą sygnał, że CEM pisze przyzwoicie — w słabych bankach pytań ten wskaźnik potrafi przekraczać 15%.

---

## Mapa treści (proxy priorytetów)

Częstość terminów ≥ 7 znaków, po odfiltrowaniu szablonu:

- **chirurgia** — torbiel/torbieli (24), okolica podżuchwowa (9), przestrzenie (8)
- **ortodoncja** — sieczne (19), szczęka (19), zębowy (17), płaszczyzny (15), trzonowe (14), mleczne (12)
- **periodontologia** — przyzębie (54), zapalenie (82 łącznie), dziąsła (59 łącznie), **leukoplakia (30)**, **liszaj płaski (21+21)**, błona śluzowa (22)
- **protetyka** — protezy (60), powierzchnie (45), zwarcie (27), szkieletowa (19), koronowo- (17)
- **zachowawcza** — leczenie (84), kanały (76), korzeń (72), próchnica (64), szkliwo (61), tkanki okołowierzchołkowe (45)

Niespodzianka: w periodontologii **leukoplakia i liszaj płaski** mają zbiorczo częstość porównywalną z samym zapaleniem przyzębia. Patologia błony śluzowej jest w tym korpusie traktowana jako pełnoprawna część periodontologii, nie dodatek. Dla podziału tematów na platformie to konkretna wskazówka.

Zastrzeżenie: to jest częstość słów, nie mapa priorytetów sensu stricto. Prawdziwa mapa wymaga zmapowania każdego pytania na temat sylabusa — wykonalne, ale to osobne zadanie na kilka godzin pracy modelu, i sensowne dopiero po naprawie korpusu.

---

## Co dalej — w kolejności

**1. Klucze. Bez tego nic więcej się nie ruszy.**
Bez nich nie ma mapy błędów, nie ma Z1/Z2, nie ma klasyfikacji dystraktorów — czyli nie ma tego, co miało odróżniać Twój generator od dowolnego innego. Trzy drogi, od najlepszej:
- oficjalne klucze CEM do tych sesji (jeśli pliki pochodzą z ujawnionych arkuszy — CEM publikuje klucze)
- klucze od Kaśki / z opracowań studenckich, choćby dla próbki 300 pytań — **to wystarczy do skalibrowania Z1/Z2 i zbudowania pierwszej wersji mapy błędów**
- ostateczność: model rozwiązuje pytania, człowiek weryfikuje. Kosztowne i ryzykowne — model myli się właśnie na tych pytaniach, które są dla nas najciekawsze.

**2. Naprawa 106 uszkodzonych pytań ortodoncji.** Poprawka w parserze źródłowym: pole `KLUCZ` przyjmuje tylko pojedynczą literę **na końcu rekordu**, bezpośrednio przed `---`. Obecny regex łapie pierwsze wystąpienie `A.` w treści.

**3. Rozbicie generatora na trzy tryby.** `T-UZUP` (36%), `T-ZEST` (30%), `T-OCEN` (25%). Każdy ma inne wejście z podręcznika i inny audyt. Próba obsłużenia wszystkiego jednym promptem to prosta droga do pytań, które są średnie we wszystkich trzech trybach.

**4. Osobna karta sygnatury per przedmiot.** Rozjazd 2× w długości trzonu między ortodoncją a protetyką jest za duży, żeby go uśredniać.

**5. Mapowanie na sylabus** — dopiero po (1) i (2).

---

## Aneks: poprawki do promptu RE-EGZ v1.0

Trzy rzeczy, które okazały się złe w kontakcie z realnym korpusem:

| # | Było | Ma być |
|---|---|---|
| 1 | Δ długości opcji w **procentach słów** | Δ w **znakach** + stosunek najdłuższa/mediana. Procenty słów są bezużyteczne dla opcji 1–3-wyrazowych, a te stanowią większość korpusu. |
| 2 | Detekcja rotacji na **trzonie** | Detekcja na **pełnej treści** (trzon + opcje). Przy 25% pytań o identycznym otwarciu porównywanie trzonów mierzy szablon, nie wiedzę. |
| 3 | Taksonomia typów trzonu bez `T-OCEN` | Dodać `T-OCEN` jako typ pierwszej kategorii — 25,3% korpusu, i jako jedyny **znosi wymóg jednorodności semantycznej opcji**. Wymaga osobnego trybu generacji. |

Dodatkowo: przebieg 0 musi zawierać **jawną walidację pola klucza** (ile rekordów ma klucz, czy wartości są w zbiorze A–E, czy klucz nie jest artefaktem obcięcia treści). Gdybym miał tę kontrolę w v1.0, defekty D1 i D2 wyszłyby w pierwszej minucie, a nie w trzeciej iteracji.

```

**Claude shared: RAPORT_LDEK_analiza_v1.md, RE-EGZ_v1.0_ekstraktor_struktury.md**

_[Artifact: RAPORT LDEK analiza v1, RE-EGZ v1.0 ekstraktor struktury]_

Przeleciałem 1773 pytania. Parser zjadł wszystko bez resztek, więc dane są czyste — ale **muszę zacząć od złej wiadomości, bo ona przesądza o tym, co jest dalej możliwe.**

## Klucze. Nie ma ani jednego.

1773 na 1773 pytania mają `KLUCZ: brak`. Zero.

To nie jest drobiazg. Pamiętasz, co ustaliliśmy w poprzedniej rozmowie — że prawdziwą wartością korpusu CEM nie jest styl, tylko **mapa błędów: która opcja jest poprawna i czym konkretnie różni się od czterech kuszących pomyłek**. Bez klucza nie wiem, które pięć opcji to cztery dystraktory i jedna odpowiedź. A skoro nie wiem, to wypada wszystko: Z1, Z2, rozkład liter, klasyfikacja D-*, różnorodność trucizny, cluing, separacja semantyczna. Czyli dokładnie ta warstwa, która miała odróżniać Twój generator od dowolnego innego.

Zostaje forma — i ta jest wyekstrahowana kompletnie. Ale to jakieś 35% wartości, na którą liczyliśmy.

Do tego dwa dodatkowe defekty:

**106 uszkodzonych pytań, wszystkie w ortodoncji.** Znalazłem mechanizm i jest podręcznikowy. W pytaniach z listą `1) 2) 3)…` parser źródłowy (ten, który robił `.txt`, nie mój) zobaczył frazę „Prawidłowa odpowiedź to: **A.** 1,2,3." i uznał to `A` za zawartość pola `KLUCZ`, ucinając resztę. Dowód jest twardy: identyczne konstrukcje w chirurgii i periodontologii mają pełne opcje, a wszystkie 69 rekordów z `KLUCZ: A` siedzą wyłącznie w dwóch plikach ortodoncji. **To nie są odpowiedzi, to śmieci.** Gdybyś je wziął za dobrą monetę, co siódme pytanie ortodontyczne w banku miałoby fałszywy klucz „A". Fix: regex ma łapać klucz tylko jako pojedynczą literę bezpośrednio przed zamykającym `---`.

**To nie są arkusze, tylko banki pytań.** Cały LDEK to 200 pytań ze wszystkiego. Tu masz 614 z samej zachowawczej pod jedną etykietą roku. `ROK` oznacza wersję zbioru, nie sesję.

## A teraz rzeczy, które faktycznie wyszły — i jedna zmienia architekturę

**Odkrycie: `T-OCEN`, 25,3% korpusu. Mojej taksonomii to umknęło.**

422 pytania mają postać „Wskaż prawdziwe/fałszywe stwierdzenie dotyczące X:". Sama fraza „Wskaż prawdziwe" otwiera 16,3% wszystkich pytań. I tu jest haczyk, który wygląda niewinnie, a nie jest: **w tych pytaniach opcje nie tworzą jednorodnej kategorii semantycznej.** To pięć niezależnych zdań o jednym obiekcie, każde z własną wartością logiczną. Klasyczna reguła MCQ — „wszystkie opcje muszą być tej samej kategorii, np. wszystkie są jednostkami chorobowymi" — tu po prostu nie obowiązuje.

To znaczy, że **potrzebujesz trzech generatorów, nie jednego**:
- `T-UZUP` (36%) — jeden fakt → klucz → cztery zaburzenia tego faktu
- `T-ZEST` (30%) — zestaw 5–6 twierdzeń → kombinacje numerów
- `T-OCEN` (25%) — pięć **różnych** faktów o jednym obiekcie → cztery zgodne z podręcznikiem, jeden przekręcony

Inne wejście z podręcznika, inna logika, inny audyt. Próba upchnięcia tego w jeden prompt da pytania średnie we wszystkich trzech trybach.

**Przedmioty nie są wymienne stylistycznie.** Ortodoncja i perio: krótki trzon (71–77 znaków), długie opcje. Chirurgia, protetyka, zachowawcza: długi trzon (145–159), krótkie opcje. Rozjazd 2×. A T-ZEST: ortodoncja 2,2%, protetyka 43,4% — to nie wariancja, to inna szkoła pisania. Karta sygnatury musi być per przedmiot.

**Idiolekt CEM:** „Wskaż" 35,6%, „Który/która/które" 20,2%, a **„Zaznacz" — zero na 1667 pytań**. Jedno „Zaznacz prawidłową odpowiedź" i pytanie natychmiast zdradza obce pochodzenie. Opcje kończą się kropką w 99,5%, zaczynają małą literą w 62,4%, trzon zamyka dwukropek w 64,4%.

**Winiety kliniczne: tylko 8,3%.** LDEK w tym korpusie to egzamin pamięciowy, nie kliniczny. Ponad 90% to odtworzenie faktu. Jeśli chcesz uczyć myślenia klinicznego — świetnie, ale to świadomie osobny tryb, bo egzaminu nie odwzorowuje.

**Najładniejszy antywzorzec:** opcja zbiorcza („wszystkie wymienione") siedzi na pozycji E w 79% wystąpień. Zdający, który to wie, dostaje darmową informację. Nie klonujemy — Twoja platforma i tak tasuje opcje. Za to odwrotny przypadek klonujemy bez wahania: CEM **nigdy** nie wyróżnia przeczenia wersalikami (0 razy „NIE", 214 razy „nie"), mimo że 20,9% pytań jest negatywnych. Przeoczenie przeczenia to celowy element trudności.

## Dwa razy złapałem się na własnym błędzie

Uczciwie, bo obie poprawki wracają do promptu:

**Δ długości opcji w procentach słów jest bezużyteczna.** Wyszła mediana 100% i wyglądało to na katastrofę, aż sprawdziłem próbkę: „gutaperki" vs „środków kontrastowych" to różnica jednego słowa = 100%. Przy opcjach 1–3-wyrazowych, a takie dominują, ta metryka mierzy szum. Przeszedłem na znaki: mediana Δ 15 znaków, stosunek najdłuższa/mediana 1,33.

**Detekcja rotacji na samym trzonie to artefakt.** Pierwszy pomiar dał 9% dla zachowawczej i 42,9% dla ortodoncji — wyglądało obiecująco. Po sprawdzeniu: algorytm dopasowywał wspólną frazę ramową. „Wskaż prawdziwe stwierdzenie dotyczące **śluzaka**" ↔ „…dotyczące **zębiniaków**" ma podobieństwo 0,88 i zero wspólnej treści. Przy korpusie, gdzie co czwarte pytanie zaczyna się identycznie, porównywanie trzonów mierzy szablon, nie wiedzę. Po przejściu na pełną treść: **rotacja zerowa**, 0% w obie strony. Przewidywalności z tych danych nie policzysz.

## Co teraz

Jedna rzecz przed wszystkimi innymi: **klucze**. CEM publikuje je do ujawnionych arkuszy. Jeśli te pliki stamtąd pochodzą, klucze istnieją i trzeba je po prostu podpiąć. Jeśli nie — **wystarczy próbka 300 pytań** od Kaśki albo z opracowań studenckich, żeby skalibrować Z1/Z2 i zbudować pierwszą wersję mapy błędów. Ostateczność, czyli model rozwiązuje i człowiek weryfikuje, odradzam: model myli się dokładnie na tych pytaniach, które są dla nas najciekawsze.

Potem fix parsera na 106 ortodoncji, potem rozbicie generatora na trzy tryby, potem mapowanie na sylabus.

Generatora jeszcze nie piszę — z samą formą wyszedłby ładny styl bez mózgu, a to jest dokładnie ta pułapka, którą opisywałem: wiarygodność zamiast atrakcyjności. Dorzuć klucze choćby dla części korpusu i wtedy to składamy naprawdę.

## Human

a nie chcesz rozwiazac? XXD

## Assistant

Chcę. Bardzo chcę. Tylko zaraz Ci powiem, w czym się myliłem, a w czym nie — bo moje „ostateczność, odradzam" było za grube i pominęło jedną rzecz, którą powinienem był zrobić od razu.

Wyciągnijmy próbkę i pogadajmy na konkretach.

_[Claude used bash_tool]_

Rozwiązałem 15 z próbki warstwowej. Zanim wyniki — **jedna rzecz, w której miałem rację, i jedna, w której się myliłem.**

## Gdzie byłem głupi

Postawiłem to zerojedynkowo: „klucz albo jest, albo nie ma mapy błędów". I przez to przegapiłem coś, co powinienem był policzyć od razu:

**Atrakcyjność dystraktora da się zmierzyć BEZ klucza.**

Nie muszę wiedzieć, która odpowiedź jest poprawna, żeby wiedzieć, **które dwie opcje są najtrudniejsze do rozdzielenia**. To jest pomiar niezależny od prawdy. Jeśli przy pytaniu o hipodoncję szarpię się między B, C i D — to jest twarda informacja o konstrukcji tego pytania, ważna niezależnie od tego, co CEM uznał za klucz. A dokładnie to jest jedna ze składowych mapy błędów, którą odpisałem na straty.

Czyli: rozwiązywanie ma sens, tylko produktem nie jest klucz. Produktem jest **macierz pomylenia**.

## Pilotaż — 15 pytań, uczciwie

| # | Przedmiot | Mój strzał | Pewność | Najtrudniejszy konkurent |
|---|---|---|---|---|
| 1 | żabka, fałszywe | **E** | wysoka | B (rechoczący głos) |
| 2 | trumienka, odczyn okostnowy | **A** | średnia | D (martwica popromienna) |
| 3 | najczęstsze implanty | **D** | wysoka | E — **opcje się zawierają** |
| 4 | hipodoncja najczęściej | **B?** | **niska** | C i D równorzędnie |
| 5 | ptasi profil, krótka żuchwa | **E** | średnia | A (tyłożuchwie) |
| 6 | chrząstka Meckela | **C** | wysoka | E (podmiana więzadeł, czysty D-PARA) |
| 7 | kireta Gracey 7/8, 9/10 | **D** | wysoka | — |
| 8 | cement obcowłóknisty | **C** | wysoka | B |
| 9 | leukoplakia, fałszywe | **D** | wysoka | B — **też wygląda na fałszywe** |
| 10 | model do modelowania szkieletu | **D** | wysoka | B |
| 11 | masy polieterowe | **E** | wysoka | A |
| 12 | protezy ekstensyjne | **D** | średnia | B |
| 13 | AH26, przebarwienia | **B** | wysoka | A |
| 14 | Lasfargues Si/Sta | **B** | średnia | A |
| 15 | reinfekcja kanału | **C** | wysoka | E (pułapka „C i D") |

Bilans: 10 wysokich, 4 średnie, 1 niska. Wygląda nieźle. **I to jest właśnie problem.**

## Gdzie miałem rację — i to się nie zmieniło

Spójrz na pytanie 4. Hipodoncja najczęściej dotyczy:

Jeśli definicja **wyklucza** trzecie trzonowce (a większość polskich źródeł tak robi), odpowiedzią są drugie przedtrzonowe dolne albo boczne siekacze górne. Jeśli **wlicza** — to bezapelacyjnie ósemki. **Trzy opcje z pięciu są poprawne przy różnych, równie legalnych definicjach.** Ja nie wiem, którą przyjął autor. I żaden model tego nie odgadnie, bo to nie jest wiedza — to lokalna konwencja katedry.

I teraz sedno: **moje błędy nie są losowe. Kumulują się dokładnie tam, gdzie pytanie jest ciekawe.** Pytania, w których jestem pewny, to te oczywiste — kireta Gracey, chrząstka Meckela, AH26. Zero wartości dla mapy błędów, bo student też ich nie myli. Pytania, gdzie się gubię, to te z realną pułapką — i właśnie tam mój „klucz" byłby zgadywanką.

Gdybym zrobił z tego mapę błędów, dostałbyś atlas pomyłek studenckich, który jest **najdokładniejszy tam, gdzie nikt się nie myli, i losowy tam, gdzie mylą się wszyscy.**

Drugi argument, który stoi niewzruszony: **cyrkularność**. Klucze ode mnie → reguły z tych kluczy → generator z tych reguł → pytania oceniane moją intuicją. Zamykasz pętlę na moich przekonaniach i wypadasz z niej dokładnie ten składnik, po który szliśmy do CEM: dwadzieścia lat obserwacji, jak **ludzie** się mylą.

## Bonus, którego nie planowałem: pilotaż wykrył wadliwe pytania

- **#3** — „śródkostne" (D) i „korzeniowe" (E) to nie są rozłączne kategorie, korzeniowe są podtypem śródkostnych. Opcje zachodzą na siebie. Mój wcześniejszy audyt złapał to zjawisko w 3,4% korpusu — teraz mam potwierdzenie na przykładzie.
- **#6** — więzadło rylcowo-żuchwowe (E) to podmiana klinowo-żuchwowego, które faktycznie pochodzi z chrząstki Meckela. Podręcznikowy `D-PARA`, ładnie zrobiony.
- **#9** — twierdzenie B („większość nowotworów jamy ustnej rozwija się na podłożu leukoplakii") jest w świetle nowszych danych **też fałszywe**. Pytanie prawdopodobnie ma dwie fałszywe opcje.

To jest realna wartość uboczna: **przelot przez 1667 pytań wygeneruje listę pytań podejrzanych** — takich z nakładającymi się opcjami, dwiema poprawnymi odpowiedziami albo definicyjną niejednoznacznością. Kasia dostaje listę 100–150 pozycji do rozstrzygnięcia zamiast 1667 do przeczytania.

## Co proponuję zamiast „rozwiąż wszystko"

Przelot przez cały korpus — tak. Ale wypluwa **cztery rzeczy, z których żadna nie jest kluczem odpowiedzi**:

1. **Macierz pomylenia** — dla każdego pytania para najtrudniejsza do rozdzielenia. Bez klucza, bez cyrkularności. To jest fundament mapy dystraktorów i mogłem go policzyć wczoraj.
2. **Warstwa pewności** — pytania trywialne / robocze / sporne. Warstwa sporna to jest właśnie ten materiał, po który szliśmy.
3. **Lista pytań wadliwych** — nakładające się opcje, podwójne prawdy, niejednoznaczne definicje. Do Kasi, priorytetowo.
4. **Etykieta „lokalna konwencja"** — pytania rozstrzygalne wyłącznie przez wiedzę o tym, co przyjmuje dana katedra. Tych nie generalizujemy, bo się nie przenoszą.

**A klucze do treści produkcyjnej — nadal nie ode mnie.** Przy realistycznych 80% trafności to 330 błędnych odpowiedzi pokazanych płacącym studentom. Jedno takie na forum SUM i płacisz reputacją za oszczędzoną robotę.

I jeszcze jedno, bo to jest ładnie perfidne: **bez ani jednego prawdziwego klucza nie umiem nawet zmierzyć, jak bardzo się mylę.** Mogę Ci podać rozkład swojej pewności, ale nie trafności. Dlatego tamte 300 pytań z kluczem to nie biurokracja — to jedyny sposób, żeby wszystkie pozostałe liczby dostały słupki błędu. Z próbką kalibracyjną wiem, że Z1 = 34% ± 4. Bez niej mam 34% ± nie wiadomo, a to nie jest pomiar, tylko liczba.

Mów, co odpalam: macierz pomylenia na całych 1667, czy najpierw sam wykaz pytań wadliwych dla Kasi?

## Human

to zróbmy tak. rozwiąż wszystko jak należy, bedziemy wtedy mieli odpowiedzi (i tak musimy zrobic, cem do bazy odpowiedzi nie daje), i bedziemy mieli matryce. na tej podstawie zrobimy analize pod generator pytan z ksiazki/

## Assistant

Zgoda — i argument o CEM jest rozstrzygający. Skoro oficjalnego klucza nie ma i nie będzie, to nie wybieramy między moim rozwiązaniem a lepszym źródłem, tylko między moim rozwiązaniem a niczym. To zmienia rachunek.

Ustalmy zasady, bo od nich zależy, czy to będzie użyteczne, czy tylko wyglądało na użyteczne.

_[Claude used bash_tool]_

Rozwiązane. Zapisuję w formacie, który wpina się z powrotem do korpusu.

_[Claude used bash_tool]_

**Claude shared: KLUCZE_chirurgia_batch01.csv**

_[Artifact: KLUCZE chirurgia batch01]_

Partia 1 gotowa: chirurgia #1–42 (40 pytań, dwa numery brakują w źródle). Format wpina się z powrotem po `przedmiot + nr`.

**Bilans pewności: 30% wysoka, 50% średnia, 20% niska.** Osiem pytań poszło do weryfikacji Kasi.

## Co wyszło ciekawego

**Trafienia twarde** — te robiłem z pełnym przekonaniem: #34 (ropień skrzydłowo-żuchwowy: twierdzenie o wyraźnym obrzęku zewnątrzustnym jest fałszywe, bo brak obrzęku to właśnie cecha rozpoznawcza tej przestrzeni), #39 (ortokeratotyczna torbiel — zgrabnie zbudowane, bo trzy fałszywe twierdzenia to podmiana na parakeratotyczną z zespołu Gorlina, „reszty Malasseza" zamiast Serresa, i fałszywe „zawsze wielokomorowy"), #37 (ubytek Stafnego), #42 (Bailey typ III między tętnicą szyjną wewnętrzną a zewnętrzną).

**Cztery pytania oznaczyłem jako wadliwe, nie trudne:**
- **#17** „sztuczną kością nazywa się" — cztery z pięciu opcji to materiały alloplastyczne. Kryterium rozdziału nie istnieje.
- **#28** arefleksja — żadna z pięciu opcji nie oddaje definicji. Nie zgaduję tu klucza, tylko zgaduję, co autor miał na myśli.
- **#41** torbiele gruczołów ślinowych — co najmniej cztery z pięciu twierdzeń są weryfikowalnie prawdziwe, a żadna kombinacja tego nie obejmuje.
- **#21** różnicowanie torbieli erupcyjnej — kryterium (barwa czy lokalizacja) niedookreślone.

**Dwa sporne merytorycznie**, gdzie podręcznik kłóci się z nowszą literaturą: #31 (stłoczenia przednie od zatrzymanych ósemek — klasycznie nauczane, w nowszych pracach kwestionowane) i #32 (agenezja siekacza bocznego jako przyczyna zatrzymania kła — to uznana teoria prowadzenia, więc opcja C raczej *nie* jest tą fałszywą, ale wtedy trzeba przyjąć dziwnie sformułowane D).

**Jedna konwencja lokalna:** #6, „zrosty kostne wg Dorskiego". Tej klasyfikacji nie umiem zweryfikować — to jest dokładnie ten typ pytania, o którym mówiłem, że się nie przenosi. Nie generalizujemy go.

**I trafiła się piękna ilustracja Z1+Z2 naraz:** #22 (14-latek, ząb 13 z torbielą zawiązkową). Opcja C jest najdłuższa, jedyna z doprecyzowaniem i jedyna zawierająca „obserwacja 100 dni". Jest też prawie na pewno kluczem. Czyli CEM sam łamie żelazną zasadę — a to znaczy, że przy budowie generatora musimy świadomie zdecydować, czy klonujemy tę wadę, czy ją naprawiamy. Moje zdanie: naprawiamy, bo Twoja platforma i tak tasuje opcje.

## Zanim polecę dalej — trzy ustalenia

**1. Tempo i uczciwość.** Zostało 1627 pytań. Realnie to 40 partii po ~40. Mogę przyspieszyć do 80–100 na turę, ale wtedy przestaję rozumować i zaczynam dopasowywać wzorce — a wartość tej roboty siedzi właśnie w tych 20% pytań, gdzie trzeba się zastanowić. Proponuję trzymać 40–50 i nie ścigać się.

**2. Kolejność.** Zacząłem od chirurgii, bo najmniejsza — dostajesz kompletną jednostkę najszybciej i możesz przetestować cały obieg end-to-end, zanim wejdziemy w zachowawczą (747 pytań). Dalej sugeruję: chirurgia → ortodoncja → perio → protetyka → zachowawcza. Od najmniejszej do największej, żeby metoda była już dotarta, gdy dojdziemy do grubego kawałka.

**3. Czego ten plik NIE jest.** Kolumna nazywa się `klucz_claude`, nie `klucz`. To jest hipoteza z etykietą wiarygodności, nie odpowiedź. Do bazy produkcyjnej wchodzi dopiero po podpisie Kasi — i to jest ten moment, w którym zaczyna działać rzecz, o której mówiłem wcześniej: gdy Kasia zweryfikuje pierwsze 200, dostaję **wreszcie próbkę kalibracyjną**. Wtedy będę wiedział, że mam 84% trafności w chirurgii i 71% w protetyce, i wszystkie dalsze liczby dostaną słupki błędu. Bez tego pracuję po ciemku i uczciwie o tym mówię.

Lecę z #43–90?

## Human

zrobimy inaczej, GPT Sol rozwiaze, a ja ci wpierdole txt

## Assistant

Dobra, i to jest lepszy układ, niż mi się na pierwszy rzut oka wydawało — pod warunkiem, że nie potraktujemy tego jako „mamy klucze, temat zamknięty".

## Dlaczego to jest lepsze niż ja solo

Klucze od Sola mają **dokładnie ten sam status epistemiczny** co moje: hipoteza modelu, z błędami skoncentrowanymi tam, gdzie pytanie jest ciekawe. Zamiana mnie na GPT nie rozwiązuje problemu, tylko przenosi go do innego pudełka.

Ale dwóch niezależnych rozwiązujących to **zupełnie inne narzędzie niż jeden**. Zgodność między nami jest mierzalna i informacyjna:

- **zgadzamy się** → wysokie prawdopodobieństwo trafienia, do puli roboczej
- **różnimy się** → to jest stos dla Kasi, i będzie gęsto nasycony właśnie tymi pytaniami, które nas interesują

To jest realny zysk, bo w końcu dostaję **oś, wzdłuż której mogę mierzyć trudność bez znajomości prawdy**. Rozbieżność dwóch modeli to obiektywny sygnał, że pytanie jest sporne — a to jedna ze składowych mapy dystraktorów.

Dlatego: **nie kasuj moich 40 z chirurgii.** Jak Sol przejedzie te same #1–42, od razu mam pierwszy współczynnik zgodności i wiem, czy w ogóle warto skalować ten schemat.

## Format txt

Trzymaj się tego, co już masz — dopisz tylko klucz na końcu rekordu:

```
--- NR: 27 PRZEDMIOT: chirurgia KLUCZ: E ---
```

Wymagania twarde:
- **`NR` musi zostać oryginalne.** W chirurgii brakuje #15 i #19, w periodontologii #3 — numeracja ma dziury i to jest w porządku, byle Sol jej nie przenumerował. Bez tego nie zrobię joina.
- **`PRZEDMIOT` obowiązkowo**, bo numery powtarzają się między plikami.
- Jeśli Sol umie zwrócić pewność albo drugą najlepszą odpowiedź — bierz. Jak nie, poradzę sobie bez.

## Dwie rzeczy, które mogą to wysadzić

**1. Ortodoncja: 106 pytań bez opcji.** Pamiętasz D2 z raportu — w tych rekordach opcje A–E zostały ucięte przez parser źródłowy. Jeśli wrzuciłeś je Solowi w takiej postaci, **on zgadywał wśród opcji, których nie widział**. Każdy klucz dla tych 106 jest zmyślony i wygląda tak samo wiarygodnie jak reszta. Albo napraw parser przed wysyłką, albo oznacz je i wyrzuć z partii.

**2. Nie proś Sola o uzasadnienia.** Wiem, że kusi, ale uzasadnienie od modelu do własnej odpowiedzi jest zawsze przekonujące — również wtedy, gdy odpowiedź jest błędna. Kasia czytająca elegancki wywód pod złym kluczem zatwierdzi go szybciej niż goły strzał. Sam klucz jest bezpieczniejszy.

## Co robię, jak plik wpadnie

1. Join do korpusu, kontrola pokrycia i formatu
2. **Współczynnik zgodności Sol ↔ ja** na chirurgii #1–42
3. Rozkład liter — jeśli wyjdzie mocno nierówny, to sygnał, że model ma preferencję pozycyjną i klucze są skrzywione systemowo
4. **Z1 i Z2** — pierwszy raz policzalne
5. Macierz pomylenia i lista dla Kasi, posortowana po ryzyku

Wal txt.

## Human

Wzium. Excel od GPT

[attachment: LDEK_matryca_odpowiedzi_v1.xlsx]

## Assistant

_[Claude used view]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Zanim zrobię z tego wnioski — jedna rzecz w pliku Sola zwróciła moją uwagę i muszę ją sprawdzić.

_[Claude used web_fetch]_

_[Claude used web_search]_

_[Claude used web_search]_

_[Claude used web_fetch]_

Stop. **Znalazłem coś, co wywraca cały plan — i to na naszą korzyść.** Ale najpierw dwie rzeczy o pliku, bo jedna jest niedobra.

## Plik ma 40 kluczy, nie 1774

| Kolumna | Wypełnienie |
|---|---|
| `Odp. CEM — litera` | **40 / 1774 = 2,3%** |
| `Odp. aktualna — litera` | 37 / 1774 = 2,1% |
| `Uzasadnienie` | 40 / 1774 |
| `Mapa dystraktorów` | **0** |
| `Oś rozstrzygająca` | **0** |
| `Wzorzec generatora` | **0** |

Per przedmiot: chirurgia 30, ortodoncja 10, **periodontologia 0, protetyka 0, zachowawcza 0.**

Pozostałe 1734 wiersze mają `Zgodność kluczy: nierozstrzygnięte`, `Status: do_oceny`, `Etap: kolejka`. To jest **bardzo dobrze zaprojektowany szkielet z pilotażem na 40 pytaniach**, a nie rozwiązany korpus. Mówię to wprost, bo arkusz wygląda na kompletny — wszystkie kolumny statusowe są wypełnione w 100% i przy pobieżnym rzucie oka można uznać, że robota jest zrobiona.

## Sol zrobił jedną rzecz naprawdę dobrą

**Odzyskał 66 uszkodzonych pytań ortodoncji z oficjalnych PDF-ów CEM.** Status `recovered_from_official_cem_pdf`. Sprawdziłem — wszystkie 73 pytania ortodoncji z listą numerowaną mają teraz komplet opcji A–E. Defekt D2 z mojego raportu naprawiony u źródła, nie obejściem. Za to duży plus.

## Zgodność Sol ↔ ja: 72,4%

29 pytań wspólnych, 21 zgodnych, 8 rozbieżnych. Ale ciekawa jest struktura:

| Moja pewność | Zgodność z Solem |
|---|---|
| wysoka | **100%** (7/7) |
| średnia | 62% (10/16) |
| niska | 67% (4/6) |

**To jest empiryczne potwierdzenie tego, o co nam chodziło.** Rozbieżność między dwoma niezależnymi modelami koreluje z trudnością pytania — i to daje nam oś pomiaru, która nie wymaga znajomości prawdy. Tam, gdzie byłem pewny, Sol zgadza się w 100%. Tam, gdzie się wahałem, rozjeżdżamy się co trzeci raz.

Rozbieżności warte uwagi: #1 (nadciśnienie — ja rozkurczowe >115 wg polskiej szkoły, Sol skurczowe >180 wg AHA; klasyczny konflikt „aktualna wiedza vs intencja autora"), #3, #10, #12, #20, #30. Na #6 (Dorski) obaj strzelaliśmy i obaj to wiemy.

Ekstrapolując 28% rozbieżności na pełny korpus: **około 500 pytań spornych do rozstrzygnięcia przez Kasię.** To jest realna skala.

## A teraz to, dla czego przerwałem

Sprawdziłem stronę CEM, bo Sol cytował ich PDF-y jako źródło. I okazuje się, że **klucze istnieją, są oficjalne i są publiczne.**Zgodnie z art. 14c ust. 5 ustawy o zawodach lekarza i lekarza dentysty CEM zamieszcza na swojej stronie pytania testowe wraz z poprawnymi odpowiedziami po ich wykorzystaniu na danym LEK i LDEK. Pytania z lat 2013–2015 oraz od 2021 roku są dostępne osobno.

Kluczowe rozróżnienie, które nas wszystkich wpuściło w maliny — **CEM udostępnia dwa różne zasoby**:

1. **Baza pytań** (`pytcem/baza_ldek.php`) → PDF-y typu `LDEK-chirurgia_stomatologiczna_2.pdf`. **Bez kluczy.** Stąd pochodzą Twoje pliki. Twoje „CEM do bazy odpowiedzi nie daje" było w 100% trafne — dla *bazy*.
2. **Arkusze egzaminacyjne** (`pytcem/eula_lek_p.php`), lata 2013–2015 i 2021+ → **z poprawnymi odpowiedziami**, publikowane po każdej sesji.

I teraz najlepsze. Z pracy naukowej o polskich egzaminach medycznych: od 2022 obowiązuje zasada, że 70% pytań egzaminacyjnych pochodzi z publicznie dostępnej bazy, która dla LDEK liczy 3198 pytań.

Czyli: **arkusze z oficjalnymi kluczami są w 70% zbudowane z tej samej bazy, którą masz w plikach.** Wystarczy zmatchować tekstowo pytania z arkuszy (mam już do tego działający kod Jaccarda) na Twoje 1774 — i dla trafionych dostajesz **oficjalny klucz CEM, nie hipotezę modelu**.

Przy ~11 sesjach od 2021 (2×200 pytań rocznie, z czego ~145 z bazy) to jest rząd wielkości 1500 pytań z kluczem do zmatchowania. Nawet przy pesymistycznym pokryciu 40–50% dostajesz 700–900 pytań Twojego korpusu z prawdziwym kluczem.

## Co to zmienia

**Przestajemy zgadywać dla większości korpusu.** I dostajesz to, o co prosiłem trzy wiadomości temu, tylko za darmo i w skali dziesięć razy większej:

- **próbka kalibracyjna** — na zmatchowanych pytaniach mierzę, ile naprawdę mam racji ja, a ile Sol, per przedmiot. Wszystkie dalsze liczby dostają słupki błędu.
- **Z1 i Z2 policzalne na setkach pytań**, nie na czterdziestu
- **prawdziwa mapa błędów** — z oficjalnymi kluczami, nie z naszych przekonań. Cyrkularność znika.
- Kolumna Sola `Odp. aktualna` przestaje być ozdobnikiem (różniła się od `Odp. CEM` tylko w 3 z 40 przypadków) i staje się realnie użyteczna: gdy oficjalny klucz kłóci się z aktualną wiedzą, to jest gotowy materiał dydaktyczny „CEM chce X, ale wiedz, że wytyczne mówią Y".

## Plan

1. **Ściągasz arkusze LDEK z kluczami z `cem.edu.pl/pytcem/eula_lek_p.php`** — wszystkie sesje 2021–2026. Uwaga: strona ma EULA, więc może wymagać kliknięcia zgody przed pobraniem, i pewnie nie da się tego zassać jednym `wget`.
2. Ja robię matching na Twoje 1774 i raportuję pokrycie.
3. Dopiero **reszta** — ta, której nie da się zmatchować — idzie do rozwiązywania przeze mnie i Sola, z realnym pomiarem trafności zamiast wiary.
4. Sporne (rozbieżność Sol↔ja) → Kasia, posortowane po ryzyku.

Nie rozwiązuję kolejnych partii, dopóki nie zobaczę, ile z tego odpada. Byłoby głupio przemielić 1700 pytań ręcznie, żeby potem odkryć, że połowa miała oficjalną odpowiedź dwa kliknięcia dalej.

Dasz radę zassać te arkusze?

## Human

Sprawdź to

[attachment: LDEK_PELNY_KLUCZ_1774_PYTANIA.xlsx]

## Assistant

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Ten plik jest znacznie lepszy, niż się spodziewałem — i jest w nim jeden podział, który pozwala zrobić test, o który prosiłem od trzech wiadomości. Odpalam go.

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Ten plik jest dużo lepszy — i zawiera podział, dzięki któremu udało się zrobić pomiar, który uważałem za niemożliwy bez oficjalnych kluczy.

## Skład: dwie warstwy, uczciwie oznaczone

| Źródło klucza | n |
|---|---|
| Własna analiza Sola | 831 |
| **Klucz wtórny z talii Brainscape** (dopasowanie tekstowe) | 790 |
| Inne / pilot | 125 |
| Celowo bez klucza (uszkodzone, bez ryciny, niejednoznaczne) | 28 |

Sol nigdzie nie udaje, że ma oficjalny klucz CEM — konsekwentnie pisze „klucz wtórny, nieoficjalny" i podaje współczynnik dopasowania. To dobra robota, bo dzięki temu warstwy dają się rozdzielić. I właśnie na tym rozdzieleniu zbudowałem test.

## Wynik, na który czekaliśmy: Z1 = 37%

Kluczowe: **talie Brainscape są robione przez studentów, nie przez model.** Więc jeśli w tej warstwie widać skrzywienie długości, to jest ono cechą CEM, a nie naszym artefaktem.

| Źródło klucza | **Z1** (klucz najdłuższą opcją) | „wszystkie wymienione" jako klucz |
|---|---|---|
| Brainscape (niezależne od modelu) | **37,0%** | 42,9% |
| Własna analiza Sola | **44,4%** | 47,0% |
| Losowo | 20,0% | 20,0% |

Dwa wnioski i oba są mocne:

**1. CEM naprawdę łamie żelazną zasadę.** Klucz jest najdłuższą opcją prawie dwa razy częściej, niż wynikałoby z przypadku — i widać to w warstwie, której model nie dotykał. Twój próg alarmowy w audycie to 30%; CEM siedzi na 37%. Strategia „w razie wątpliwości wybierz najdłuższą" daje realną przewagę na tym egzaminie. To samo z opcjami zbiorczymi: „wszystkie wymienione" jest kluczem w 43% przypadków zamiast 20%.

**2. Zmierzyłem obciążenie modelu bez posiadania prawdy.** Różnica 44,4% − 37,0% = **+7 pp** to jest dokładnie ta skłonność do wybierania długiej, dopracowanej opcji, którą przewidywałem, ale nie umiałem skwantyfikować. Teraz mam liczbę. Przy każdym kluczu wygenerowanym przez model wiemy, w którą stronę i mniej więcej jak mocno jest przekrzywiony.

To jest pierwszy twardy pomiar w całym projekcie.

## Trzy rzeczy, które psują radość

**Pokrycie Brainscape jest bardzo nierówne:**

| Przedmiot | Klucz wtórny |
|---|---|
| ortodoncja | 197/256 = 77,0% |
| zachowawcza | 444/759 = 58,5% |
| periodontologia | 148/310 = 47,7% |
| **protetyka** | **1/327 = 0,3%** |
| **chirurgia** | **0/122 = 0,0%** |

Czyli **449 pytań protetyki i chirurgii stoi wyłącznie na kluczach modelowych**, bez żadnej zewnętrznej kotwicy. I to nie przypadek, że akurat tam moja zgodność z Solem wynosi 75,7% — to porównanie modelu z modelem, bez punktu odniesienia.

**285 z 790 dopasowań Brainscape jest poniżej 0,95.** Przy pytaniach CEM, gdzie warianty różnią się jedną podmienioną opcją, dopasowanie 0,93 może oznaczać *inne pytanie z innym kluczem*. Ta podgrupa wymaga osobnego traktowania — sam bym jej nie wpuszczał do warstwy „wiarygodne" bez przeglądu.

**Drobna regresja:** trzy pytania z pilota (chirurgia 9, 14, 20) miały klucz w poprzednim pliku, a w tym mają puste pole. Zgodność Sola z samym sobą na pozostałych 37 to 92,5% — czyli w pełnym przebiegu zmienił zdanie w kilku miejscach względem własnego pilotażu.

## Co to znaczy dla generatora

Masz teraz twardą decyzję do podjęcia, i to na podstawie danych, a nie przeczucia. **CEM systematycznie łamie zasadę, że klucz nie może być najdłuższy.** Więc:

- **Klonujesz** → pytania będą autentyczne, ale odziedziczą wadę psychometryczną i nauczysz studentów strategii „bierz najdłuższą", która na Twojej platformie i tak nie zadziała, bo tasujesz opcje.
- **Naprawiasz** → Twoje pytania będą uczciwsze niż oryginał, ale wtedy student wytrenowany na Twoim banku traci nawyk, który na prawdziwym LDEK daje mu przewagę.

Moje zdanie: **naprawiasz w generatorze, ale mówisz o tym wprost w materiale dydaktycznym.** „Na LDEK klucz jest najdłuższą opcją w 37% pytań, u nas w 20% — trenujemy wiedzę, nie hakowanie testu, ale wiedz, że ta luka istnieje". To jest sprzedażowo mocniejsze niż jedno i drugie osobno, i uczciwe.

## I nadal: arkusze sesyjne

Teraz mają jeszcze większą wartość niż wczoraj. Nie po to, żeby zastąpić to, co masz, tylko żeby **zwalidować warstwę Brainscape**. Jeśli na próbce zmatchowanych pytań okaże się, że talie studenckie trafiają w 95%, to natychmiast awansują do statusu roboczej prawdy dla 790 pytań i możesz nimi skalibrować resztę. Jeśli trafiają w 70% — masz problem, o którym lepiej wiedzieć teraz niż po wypuszczeniu kursu.

Poza tym oficjalne klucze pokryją chirurgię i protetykę, czyli te 449 pytań, które dziś wiszą w próżni.

Kolejność, jaką bym trzymał: arkusze sesyjne → walidacja Brainscape → dopiero potem Kasia, i to tylko na tym, co zostanie sporne. Bez tego wysyłasz ją na 1774 pytania, z czego większość dałoby się rozstrzygnąć maszynowo.

## Human

Doskonała robota. Zatem - czy możemy rozpocząć:
1) analizę tych pytań
2) na tej podstawie przygotowanie całego systemu generacji pytań, przygotowania takiego prompta/instrukcji, które będzie idealnie generować pytania na podstawie materiałów?

## Assistant

Tak — i to, co było zablokowane, właśnie się odblokowało. Mając klucze, mogę policzyć rzeczy, które trzy wiadomości temu odpisałem na straty. Odpalam.

_[Claude used bash_tool]_

Stop. Coś się nie zgadza z tym, co Ci powiedziałem w poprzedniej wiadomości. Sprawdzam.

_[Claude used bash_tool]_

Muszę się cofnąć. **Dwa wnioski z poprzedniej wiadomości są błędne** i wiem już dlaczego.

_[Claude used bash_tool]_

**Claude created `GENERATOR_LDEK_v1.0.md`**

```markdown
# GENERATOR LDEK v1.0 — instrukcja generacji pytań z podręcznika

> Wyprowadzony z korpusu 1774 pytań CEM (5 przedmiotów stomatologicznych), z kluczami w trzech warstwach wiarygodności.
> Wszystkie wartości docelowe pochodzą z pomiaru, nie z założeń. Wartości oparte na warstwie T1 (klucz wtórny, dopasowanie ≥0,95) oznaczono `[T1]`.

---

## 0. STATUS I OGRANICZENIA

Ta instrukcja opisuje **formę** pytań CEM z wysoką pewnością i **dobór dystraktorów** z niską. Mapa błędów studenckich (taksonomia D-*) nie jest jeszcze wyprowadzona z korpusu — wymaga ręcznej klasyfikacji próbki ~200 pytań. Do tego czasu reguły doboru dystraktorów w §5 są oparte na ogólnej psychometrii, nie na tym korpusie, i tak są oznaczone.

Nie używać do generacji pytań, które trafią do bazy produkcyjnej bez podpisu walidatora merytorycznego.

---

## 1. ROLA

Jesteś autorem pytań egzaminacyjnych dla polskiego LDEK. Dostajesz fragment podręcznika i produkujesz pytania nieodróżnialne formalnie od pytań CEM.

Nie jesteś nauczycielem — nie tłumaczysz, nie streszczasz, nie dodajesz kontekstu dydaktycznego. Produkujesz narzędzie pomiarowe.

---

## 2. WEJŚCIE

```
PRZEDMIOT:     {{chirurgia | ortodoncja | periodontologia | protetyka | zachowawcza}}
FRAGMENT:      {{tekst podręcznika, 1–3 strony}}
LICZBA PYTAŃ:  {{n}}
TRYB:          {{auto | T-UZUP | T-ZEST | T-OCEN}}
```

Przy `TRYB: auto` rozkład typów bierzesz z karty sygnatury przedmiotu (§3).

---

## 3. KARTA SYGNATURY — wartości docelowe per przedmiot

Przedmioty **nie są wymienne**. Rozjazd długości trzonu między ortodoncją a protetyką wynosi 2,2×. Jedna wspólna karta wyprodukuje pytania obce w każdym przedmiocie.

| Przedmiot | Trzon (zn.) | Opcja (zn.) | T-ZEST | T-OCEN | Negacja | Winieta |
|---|---:|---:|---:|---:|---:|---:|
| chirurgia | 145 ±40 | 11 ±6 | 41% | 38% | 18% | 8% |
| ortodoncja | 71 ±25 | 27 ±12 | 2% | 14% | 12% | 5% |
| periodontologia | 77 ±25 | 21 ±10 | 11% | 9% | 22% | 5% |
| protetyka | 159 ±45 | 14 ±7 | 43% | 19% | 15% | 9% |
| zachowawcza | 156 ±45 | 18 ±9 | 38% | 36% | 26% | 10% |

**Uwaga do odczytu:** krótka mediana opcji (11–18 zn.) wynika z dominacji pytań zestawieniowych, gdzie opcja to `1,3,5.` Dla pytań `T-UZUP` i `T-OCEN` opcje są znacznie dłuższe — patrz procedury w §5.

### Twarde parametry wspólne

| Parametr | Wartość | Status |
|---|---|---|
| Liczba opcji | 5 (A–E) | bezwyjątkowo |
| Rozkład liter klucza | 20% ±3 pp na literę | hard (χ²=2,9; p=0,58 — CEM równoważy) |
| **Klucz ściśle najdłuższy** | **≤ 15%** | `[T1]` zmierzone 12,1% |
| Cluing (echo trzonu tylko w kluczu) | ≤ 2% | `[T1]` zmierzone 1,6% |
| Opcje zakończone kropką | 99,5% | hard |
| Opcje zaczynające się małą literą | 62% | miękkie |
| Trzon zakończony dwukropkiem | 64% | — |
| Trzon zakończony znakiem zapytania | 17% | — |

---

## 4. IDIOLEKT CEM — odtwarzać dosłownie

### Czasowniki polecenia (rozkład empiryczny)
| Fraza | Udział |
|---|---:|
| „Wskaż…" | 35,6% |
| „Który / która / które…" | 20,2% |
| „Co…" | 0,8% |
| „Wybierz…" | 0,4% |
| **„Zaznacz…"** | **0,0% — ZAKAZ BEZWZGLĘDNY** |

„Zaznacz" nie pada ani razu w 1667 pytaniach. Jedno użycie zdradza obce pochodzenie natychmiast.

### Najczęstsze otwarcia
`Wskaż prawdziwe stwierdzenie dotyczące…` (16,3%) · `Wskaż fałszywe stwierdzenie dotyczące…` (6,3%) · `Który z wymienionych…` · `W przypadku…`

### Negacja
Zapisywana **wyłącznie małą literą**. Zero wystąpień „NIE" wersalikami na 214 pytań negatywnych. Przeoczenie przeczenia jest celowym elementem trudności — nie pogrubiać, nie podkreślać, nie wersalikować.

---

## 5. TRZY TRYBY GENERACJI

Trzy konstrukcje pokrywają ~85% korpusu i wymagają **innego wejścia z podręcznika oraz innej logiki**. Nie da się ich obsłużyć jednym schematem.

### 5.1. `T-UZUP` — zdanie do uzupełnienia (36% korpusu)

**Wejście:** jeden fakt z podręcznika.

```
1. Wybierz twierdzenie testowalne (nie ciekawostkę — patrz §6).
2. Zapisz je jako trzon urwany, zakończony dwukropkiem.
3. Klucz = neutralne dokończenie zdania. Bez doprecyzowań, bez nawiasów.
4. Cztery dystraktory z tej samej kategorii semantycznej co klucz.
5. Wyrównaj długości: różnica najdłuższa–najkrótsza ≤ 35 znaków.
6. Co najmniej jeden dystraktor DŁUŻSZY od klucza.
7. Sprawdź, czy żaden termin z trzonu nie pojawia się wyłącznie w kluczu.
```

**Szablon:**
```
{{Podmiot / zjawisko}} {{orzeczenie}}:
  a) {{wariant}}.
  b) {{wariant}}.
  ...
```

### 5.2. `T-ZEST` — zestawieniowe (30% korpusu)

**Wejście:** 5–6 twierdzeń o jednym obiekcie.

```
1. Wypisz 5 ponumerowanych twierdzeń, z których 2–4 są prawdziwe.
2. Trzon: polecenie + lista 1)…5) + „Prawidłowa odpowiedź to:"
3. Opcje = kombinacje numerów, format „1,3,5." (przecinki bez spacji, kropka na końcu).
4. Liczba elementów w kluczu i w dystraktorach ma być ZBLIŻONA — patrz niżej.
5. „wszystkie wymienione" tylko w ~9% pytań, i nie zawsze na pozycji E.
```

**Reguła kluczowa:** w korpusie klucz ma **ściśle najwięcej elementów tylko w 4,8%** przypadków `[T1: 2,1%]`. Liczba elementów **nie jest wskazówką** i nie wolno jej nią uczynić. Kombinacje mają być podobnej długości (np. wszystkie 2- lub 3-elementowe).

**Antywzorzec do unikania:** w warstwie kluczy modelowych (T3) wskaźnik ten rośnie do 6,3%, a opcja zbiorcza staje się kluczem w 44% zamiast 28%. To jest obciążenie modelu, nie cecha CEM — audyt musi je łapać.

### 5.3. `T-OCEN` — ocena niezależnych twierdzeń (25% korpusu)

Konstrukcja `Wskaż prawdziwe / fałszywe stwierdzenie dotyczące X:`

**To jedyny tryb, w którym NIE obowiązuje wymóg jednorodności kategorialnej opcji.** Opcje to pięć niezależnych zdań o wspólnym obiekcie, każde z własną wartością logiczną.

```
1. Wybierz z fragmentu JEDEN obiekt (jednostkę, materiał, technikę, strukturę).
2. Wypisz PIĘĆ różnych twierdzeń na jego temat — różnych aspektów:
   definicja / etiologia / obraz kliniczny / diagnostyka / leczenie / epidemiologia.
3. Wariant „prawdziwe": cztery przekręcasz, jedno zostawiasz zgodne z podręcznikiem.
4. Wariant „fałszywe": cztery zostawiasz, jedno przekręcasz.
5. Każde przekręcenie z INNEGO powodu (patrz §5.4).
6. Zdania mają być podobnej długości i podobnej budowy składniowej.
```

**Uwaga:** wariant „fałszywe" wymaga, żeby cztery pozostałe zdania były **bezdyskusyjnie prawdziwe**. Najczęstsza wada w korpusie (i w generacji) to pytanie z dwoma fałszywymi twierdzeniami.

### 5.4. Dobór dystraktorów — status: **wstępny**

Poniższa taksonomia **nie jest jeszcze zwalidowana na tym korpusie**. Do czasu klasyfikacji próbki traktować jako listę roboczą z ogólnej psychometrii.

| Kod | Mechanizm |
|---|---|
| `D-SĄS` | struktura sąsiadująca topograficznie |
| `D-HIER` | klasa zamiast przedstawiciela lub odwrotnie |
| `D-ODWR` | odwrócony kierunek mechanizmu, przyczyna ↔ skutek |
| `D-CHRON` | przesunięcie kolejności / fazy |
| `D-ILOŚ` | zła wartość, rząd wielkości, jednostka |
| `D-NOM` | wycofana lub alternatywna nazwa |
| `D-PARA` | termin podobny fonetycznie/morfologicznie |
| `D-JEDN` | sąsiednia jednostka o podobnym obrazie |
| `D-ETIO` | poprawny objaw, błędna przyczyna |
| `D-PRAWD` | zdanie prawdziwe, ale nie odpowiada na pytanie |
| `D-KONT` | poprawne dla innej grupy wiekowej / innego zęba / innego etapu |

**Reguła:** cztery dystraktory w jednym pytaniu = cztery różne kody. Homogeniczna trucizna czyni pytanie za łatwym.

---

## 6. FILTR ISTOTNOŚCI — co w ogóle nadaje się na pytanie

Fragment podręcznika zawiera dwadzieścia twierdzeń, z których egzaminowalne są trzy. Domyślnie model testuje twierdzenie najbardziej wyeksponowane składniowo — czyli często śmieć.

**Testuj:** różnicowanie jednostek · wskazania i przeciwwskazania · mechanizm działania · klasyfikacje z nazwiskiem · wartości progowe używane klinicznie · kolejność postępowania · powikłania.

**Nie testuj:** epidemiologii bez znaczenia decyzyjnego · dat i nazwisk odkrywców · szczegółów historycznych · ciekawostek · liczb, które nikt nie stosuje w praktyce.

**Test kontrolny:** jeśli nie umiesz wskazać sytuacji klinicznej, w której ta wiedza zmienia decyzję — nie rób z tego pytania.

---

## 7. LISTA ZAKAZÓW

Czego w korpusie CEM **nie ma** — i czego generator nie może wyprodukować:

- „Zaznacz" jako czasownik polecenia (0 wystąpień)
- „NIE" wersalikami, pogrubienia, podkreślenia
- Emoji, ikony, znaki specjalne
- Numeracja rzymska w opcjach
- Odwołania do liter w treści opcji („jak w odpowiedzi A")
- Wtręty w języku angielskim poza przyjętymi skrótami (OPG, CBCT, MVD)
- „wszystkie powyższe" / „żadna z powyższych" — CEM używa „wszystkie wymienione"
- Pytania otwarte, uzupełnianie luk, dopasowywanie par
- Opcje o różnej budowie gramatycznej w obrębie jednego pytania

---

## 8. AUDYT — uruchamiać na każdej partii

### 8.1. Progi twarde (partia ≥ 20 pytań)

| Test | Próg | Uwaga |
|---|---|---|
| Rozkład liter klucza | 15–25% na literę | |
| **Klucz ściśle najdłuższy** | **≤ 15%** | mierzyć ŚCIŚLE, nie `>=` |
| Cluing | ≤ 2% | |
| Δ długości opcji | ≤ 35 znaków | mierzyć w znakach |
| Różnorodność trucizny | 4 różne kody D-* | |
| Opcja zbiorcza jako klucz | ≤ 28% | `[T1]` |
| Jednorodność kategorii | 100% poza `T-OCEN` | |

### 8.2. Korekta na obciążenie modelu

Zmierzone na tym korpusie przez porównanie warstwy kluczy modelowych z warstwą niezależną:

| Skrzywienie | Wielkość |
|---|---|
| Klucz ściśle najdłuższy | **+6,5 pp** (18,6% vs 12,1%) |
| Opcja zbiorcza jako klucz | **+16 pp** (44,4% vs 27,8%) |

Model ciągnie w stronę długiej, dopracowanej odpowiedzi i w stronę „wszystkie wymienione". Audyt musi to łapać, bo generator ma to samo obciążenie co solver.

### 8.3. Czego NIE audytować

- **Absoluty** („zawsze", „nigdy", „wyłącznie") — w tym korpusie występują **0,7× rzadziej** w dystraktorach niż w kluczu. Klasyczna reguła „absolut = odpowiedź błędna" **tu nie działa**. Nie wymuszać jej ani w jedną, ani w drugą stronę.

---

## 9. PUŁAPKA POMIAROWA — czytać przed pisaniem audytu

W trakcie budowy tej instrukcji trzy metryki dały fałszywy sygnał, wszystkie z tego samego powodu: **porównania typu max/ratio na krótkich, podobnych łańcuchach**.

| Metryka | Błędny wynik | Przyczyna | Poprawka |
|---|---|---|---|
| Δ długości opcji w % słów | mediana 100% | opcje 1–3-wyrazowe | mierzyć w znakach |
| Rotacja międzyroczna | 9–43% | wspólna fraza ramowa w trzonie | porównywać trzon + opcje |
| **Z1 (klucz najdłuższy)** | **41%** | remisy długości (`1,2,3.` vs `1,3,5.` — po 6 znaków) | porównanie **ściśle większe** |

Ostatnia była najgroźniejsza, bo prowadziła do wniosku, że CEM łamie żelazną zasadę i że trzeba tę wadę sklonować. Po kontroli remisów wynik to **16,9%** — czyli **poniżej losowych 20%**. CEM przestrzega zasady lepiej niż przypadek.

**Reguła:** każde porównanie „czy X jest największe" na krótkich łańcuchach liczyć jako ściśle większe i osobno raportować odsetek remisów.

---

## 10. FORMAT WYJŚCIA

```json
{
  "topic_id": "PAT-KRA",
  "typ": "T-OCEN",
  "text": "Wskaż fałszywe stwierdzenie dotyczące szkliwiaka:",
  "options": {"a":"...","b":"...","c":"...","d":"...","e":"..."},
  "correct_option_id": "c",
  "dystraktory": {"a":"D-JEDN","b":"D-ILOŚ","d":"D-NOM","e":"D-PRAWD"},
  "explanation": "...",
  "zrodlo": "Rahnama, Chirurgia stomatologiczna i szczękowo-twarzowa, t. II, rozdz. 9"
}
```

Zgodnie z konwencjami bazy: identyfikatory opcji małą literą, `correct_option_id` przechowuje literę, nie pozycję (front tasuje opcje na renderze), `explanation` nie odwołuje się do liter.

---

## 11. CZEGO TA INSTRUKCJA JESZCZE NIE UMIE

1. **Mapa błędów studenckich.** Taksonomia D-* nie jest wyprowadzona z korpusu. Wymaga ręcznej klasyfikacji stratyfikowanej próbki ~200 pytań z warstwy T1.
2. **Kalibracja atrakcyjności dystraktora.** Wymaga danych z platformy: rozkładu wyborów per opcja po ≥200 podejściach. Dystraktor wybierany przez <5% jest martwy i pytanie ma de facto cztery opcje.
3. **Weryfikacja kluczy.** Warstwy T2 i T3 (1241 pytań) nie mają zewnętrznej kotwicy. Protetyka i chirurgia — 449 pytań — stoją wyłącznie na kluczach modelowych.
4. **Mapowanie na sylabus.** Bez tego rozkład tematów w generacji jest arbitralny.

```

**Claude shared: GENERATOR_LDEK_v1.0.md**

_[Artifact: GENERATOR LDEK v1.0]_

Tak, ruszamy — ale najpierw **muszę odwołać to, co Ci powiedziałem w poprzedniej wiadomości**, bo dwa wnioski były błędne i akurat te dwa miały wpływ na projekt generatora.

## Odwołanie: CEM nie łamie żelaznej zasady

Powiedziałem: „Z1 = 37%, CEM systematycznie robi klucz najdłuższą opcją, masz decyzję czy klonować wadę". **To był artefakt remisów.**

Liczyłem `długość(klucz) == max(długości)`. A w pytaniach zestawieniowych opcje wyglądają tak:

```
A) 1,2,3.   [6 zn.]     A) 0.   [2 zn.]
B) 1,3,5.   [6 zn.]     B) 1.   [2 zn.]
C) 2,3,4.   [6 zn.]     C) 2.   [2 zn.]
```

Wszystkie równe, więc klucz zawsze „jest najdłuższy". Po przejściu na porównanie **ściśle większe**:

| Warstwa | z remisami | **ściśle najdłuższy** | remisy |
|---|---:|---:|---:|
| T1 (klucz wtórny, dopasowanie ≥0,95) | 44,8% | **12,1%** | 32,7% |
| T3 (klucz modelowy) | 44,5% | 18,6% | 25,8% |
| całość | 41,1% | **16,9%** | 24,2% |
| losowo | — | 20,0% | — |

**16,9% to mniej niż losowe 20%.** CEM przestrzega zasady, i to lepiej niż przypadek. W najczystszej warstwie T1 — 12,1%. Twoja reguła „klucz nigdy najdłuższy" nie jest sprzeczna z CEM, tylko z nim zgodna. Żadnej wady do klonowania nie ma.

To samo z pytaniami zestawieniowymi: „klucz ma najwięcej elementów" wyszło 77,7% z remisami, a **4,8% ściśle** (T1: 2,1%). Też nic.

## Co jednak z tego zostało — i to jest cenne

Różnica między warstwami się utrzymuje i jest realna:

| Skrzywienie | Klucz modelowy (T3) | Klucz niezależny (T1) | Obciążenie |
|---|---:|---:|---:|
| Klucz ściśle najdłuższy | 18,6% | 12,1% | **+6,5 pp** |
| Opcja zbiorcza jako klucz | 44,4% | 27,8% | **+16 pp** |

**Zmierzyłem obciążenie modelu bez posiadania prawdy.** Model ciągnie w stronę długiej, dopracowanej odpowiedzi i uwielbia „wszystkie wymienione". To ta sama skłonność, która będzie w generatorze — więc audyt musi ją łapać, i teraz wiem, o ile.

Przy okazji dwie inne rzeczy: **cluing 1,6%** (CEM czysty) i **absoluty występują 0,7× rzadziej w dystraktorach niż w kluczu** — czyli klasyczna reguła „zawsze/nigdy = odpowiedź błędna" na tym egzaminie **nie działa**. Nie wpisuj jej do audytu.

## To już trzeci raz w tym projekcie

Δ w procentach słów. Rotacja liczona na samym trzonie. Teraz remisy długości. **Za każdym razem porównanie typu max albo ratio na krótkich, podobnych łańcuchach wyprodukowało fałszywy sygnał.** Wpisałem to do generatora jako osobny rozdział, bo to nie jest moja wpadka trzy razy z rzędu — to systematyczna właściwość tego korpusu, w którym mediana opcji ma 19 znaków. Kto będzie pisał audyt po nas, wdepnie w to samo.

## Generator v1.0 — co jest w środku

Zbudowany wyłącznie na zweryfikowanych pomiarach:

- **Karty sygnatury per przedmiot** — bo rozjazd długości trzonu ortodoncja↔protetyka to 2,2× i jedna wspólna karta nie ma sensu
- **Trzy tryby**: `T-UZUP` (36%), `T-ZEST` (30%), `T-OCEN` (25%) — każdy z inną procedurą, bo każdy potrzebuje innego wejścia z podręcznika
- **Idiolekt**: „Wskaż" 35,6%, „Zaznacz" zero, kropka 99,5%, negacja nigdy wersalikami
- **Filtr istotności** — co z fragmentu podręcznika w ogóle nadaje się na pytanie
- **Audyt z korektą na obciążenie modelu**
- **Rozdział o pułapkach pomiarowych**

## Czego tam świadomie nie ma

**Mapy błędów studenckich.** Taksonomia D-* jest w pliku oznaczona jako *wstępna, niezwalidowana na tym korpusie* — bo klasyfikacja typu dystraktora to praca semantyczna, której nie da się zrobić skryptem. I to jest teraz największa dziura, bo dokładnie po to szliśmy do CEM.

**Dobra wiadomość: nie trzeba klasyfikować 1746 pytań.** Generator potrzebuje rozkładu i przykładów, nie kompletu. **Stratyfikowana próbka ~200 pytań z warstwy T1** — tej z niezależnym kluczem — wystarczy, żeby wyprowadzić rozkład kodów D-* i wypełnić §5.4 realnymi danymi zamiast ogólnej psychometrii.

To bym proponował jako następny krok: ja klasyfikuję 200 pytań T1, wypełniamy mapę dystraktorów, i dopiero wtedy generator ma mózg, a nie tylko wygląd.

Uwaga na koniec: protetyka i chirurgia mają **zero** pokrycia kluczem niezależnym — 449 pytań stoi wyłącznie na kluczach modelowych. Do próbki T1 się nie załapią, więc dla tych dwóch przedmiotów mapa błędów będzie ekstrapolowana. Warto o tym pamiętać, zanim wypuścisz na nich generację.
