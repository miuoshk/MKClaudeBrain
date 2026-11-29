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
