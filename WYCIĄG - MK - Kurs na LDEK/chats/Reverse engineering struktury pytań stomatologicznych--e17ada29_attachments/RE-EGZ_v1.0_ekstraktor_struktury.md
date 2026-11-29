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
