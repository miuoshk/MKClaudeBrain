# Audyt pokrycia: rozdział 5 (Górska, wyd. 3.1, s. 53–65) a hasła `per-*.md`

Data: 13.11.2026. Tylko odczyt; żadnego hasła nie zmieniłem.

Źródła:

- tekst rozdziału: plik Dysku Google `1nx3cfM2DUeg-PHRqdADF9SzMrz7yTdYl` (`5_Kliniczne_badanie_periodontologiczne_CZYSTY_TEKST.txt`), odczytany w całości,
- hasła: 58 plików `per-*.md` z `/mnt/user-data/outputs/koncept/hasla/`.

Metoda: każdy plik rozciąłem na część publikowaną (przed „## Uwagi redakcyjne") i uwagi redakcyjne. Szukałem słowami kluczowymi i liczbami osobno w obu częściach. Informacja znaleziona tylko w uwagach redakcyjnych jest liczona jako brak. Plików `.karty.jsonl` i indeksu `PER-05-lista-hasel.md` nie audytowałem (nie pasują do wzorca `per-*.md`).

## 1. Zakres i wynik ogólny

Sprawdzone jednostki tekstu: 67 (64 akapity i tabela 5.1 liczona jako akapit, plus 3 wzory: PCR, API, BoP) oraz 15 podpisów usuniętych rycin (5.1–5.13, 5.14A, 5.14B).

Wynik dla 67 jednostek tekstu:

- 62 pokryte w całości w części publikowanej,
- 2 niepokryte w całości (zdanie o składzie biofilmu, s. 56; odsyłacz do rozdziału 10, s. 57),
- 3 pokryte częściowo (akapit otwierający „Ruchomość zęba", s. 57; definicja PPD, s. 56; akapit o karcie online, s. 58).

Wynik dla 15 podpisów rycin:

- 12 odnotowanych w części publikowanej (5.4–5.10 w `per-karta-perio`, 5.11–5.14A/B w `per-algorytmy-efp`),
- 3 odnotowane wyłącznie w uwagach redakcyjnych (5.1, 5.2, 5.3).

Długie wyliczenia, o które było pytanie, są kompletne:

- badanie zewnątrzustne: 9 z 9 pozycji (`per-badanie-struktura`),
- ocena powiększonych węzłów chłonnych: 7 z 7 (`per-wezly-chlonne`),
- badanie wewnątrzustne: wszystkie pozycje, łącznie z 13 strukturami oglądanymi po odwiedzeniu żuchwy (`per-badanie-struktura`),
- badanie ogólnostomatologiczne: wszystkie pozycje, łącznie z listą „odnotować należy również" (`per-badanie-struktura`, `per-czynniki-retencyjne`),
- czynniki ryzyka: 4 niemodyfikowalne i 9 modyfikowalnych, z powtórzeniami podręcznika (`per-czynniki-ryzyka`),
- objawy destrukcji: 7 z 7 (`per-objawy-destrukcji`),
- możliwości sondy WHO: 6 z 6 (`per-sonda-who`),
- przyczyny miejscowe utraty CAL w algorytmie 2: 4 z 4 plus klauzula o zębach niesąsiadujących (`per-algorytmy-efp`; skrócona lista także w `per-cal`),
- złożoność w algorytmie 3: 7 z 7 (`per-algorytmy-efp`),
- parametry stopnia progresji: 5 z 5 (`per-algorytmy-efp`, `per-bl-wiek`),
- tabela 5.1: wszystkie 6 wierszy i 5 kolumn, znak po znaku (`per-algorytmy-efp`).

Rozbieżności liczbowych między hasłami w informacjach z podręcznika nie znalazłem (sprawdzone m.in.: 0,25 N; kulka 0,5 mm i pola 3 + 2 mm; kody 3,5–5,5 i 6 mm; 10–15 s; progi BoP 10/30%; PCR 30/20%; API 15%; PD 3/4/5 mm; ruchomość 0,2 / 1 / 1–2 mm; 250 µm; furkacja 1/3, 2/3, 3-6-9 mm; Tarnow 0–3, 4–6, 7; AC–CEJ 2 mm i 1,0–3,0 mm; OPG co 2–3 lata; status 10–14 zdjęć; BL 15% i 1/3; BL/wiek 0,25 i 1,0; zasięg 30% zębów).

## 2. Tabela braków

| Strona | Informacja z podręcznika | Najbliższe hasło do dopisania |
|---|---|---|
| 56 | „Skład nad- i poddziąsłowego biofilmu bakteryjnego w przebiegu zapalenia dziąseł i przyzębia zależy od dynamicznych interakcji w obrębie samej struktury biofilmu." Zdanie otwiera podrozdział „Higiena jamy ustnej". Nie ma go w żadnym haśle, także w uwagach redakcyjnych. | `per-pi` (hasło obejmuje wstęp tego podrozdziału); alternatywnie `per-objawy-destrukcji`, sekcja „Higiena jako warunek zdrowia" |
| 57 | „Zęby charakteryzują się pewnym stopniem ruchomości fizjologicznej dzięki siatce włókien kolagenowych ozębnej." Hasła podają próg 0,2 mm, ale nie podają, skąd bierze się ruchomość fizjologiczna. Słowa „kolagen" nie ma w żadnym haśle. W tym samym akapicie pominięte jest też zdanie, że pomiar ruchomości to „często wykonywane badanie oceniające status zęba" (mniejsza waga). | `per-ruchomosc` (status: zatwierdzone) |
| 57 | „Recesje szczegółowo omówiono w rozdziale 10." Odsyłacz jest tylko w uwagach redakcyjnych `per-recesja`, `per-recesje-cairo` i `per-fenotyp-dziasla`. | `per-recesja` (status: zatwierdzone) |
| 55 | Rycina 5.1 „Sondy periodontologiczne zakończone tępo lub kuleczką" (przywołana na s. 54 jako ryc. 5.1 i 5.1B). Treść podpisu jest w haśle („tępo zakończona", „kulka"), ale sama rycina jest odnotowana tylko w uwagach redakcyjnych `per-sonda-who`. | `per-sonda-who`; wariant 5.1B w `per-sonda-kalibrowana` |
| 55 | Rycina 5.2 „Badanie wskaźnika CPITN lub PSR sondą WHO" (przywołana jako ryc. 5.2A i B). Odnotowana tylko w uwagach redakcyjnych `per-cpitn-psr`. | `per-cpitn-psr` |
| 56 | Rycina 5.3 „Miejsca pomiarowe w 4 lub w 6 punktach wokół zęba". Odnotowana tylko w uwagach redakcyjnych `per-miejsca-pomiarowe`. | `per-miejsca-pomiarowe` |
| 53 | Autorzy rozdziału: Maciej Nowak, Elżbieta Dembowska. Sekcje „Źródła" wszystkich haseł cytują tylko redaktora tomu (Górska R.). Brak bibliograficzny, bez znaczenia egzaminacyjnego. | zapis bibliograficzny w „Źródłach" (wszystkie hasła podręcznikowe) albo w jednym haśle zbiorczym, np. `per-badanie-struktura` |

Wzór dla rycin już istnieje: `per-karta-perio` ma w części publikowanej tabelę podpisów rycin 5.4–5.10, a `per-algorytmy-efp` tabelę podpisów 5.11–5.14.

## 3. Informacje pokryte częściowo

- **s. 56, definicja PPD.** Podręcznik: „największa wartość od dna kieszonki do brzegu dziąsła, mierzona w 6 punktach każdego zęba". `per-ppd` (zatwierdzone) podaje definicję pojedynczego pomiaru i 6 punktów, bez słów „największa wartość". Uproszczenie jest opisane tylko w uwagach redakcyjnych tego hasła. Dla porównania: przy BL hasło `per-bl` zachowuje analogiczne „dla każdego zęba przyjmuje się wartość maksymalną".
- **s. 58, autor karty online.** Podręcznik podaje pełną afiliację: Christoph A. Ramseier, MAS PD Dr. med. dent., Periodontist SSO, EFP Master of Advanced Studies (MAS) in Periodontology, School of Dental Medicine (ZMK), University of Bern, Department of Periodontology, Freiburgstrasse 7, CH-3010 Bern. `per-karta-perio` podaje nazwisko i ośrodek, bez tytułów, jednostki ZMK i adresu.
- **s. 59, podpis ryciny 5.5.** Podręcznik: „…do wydrukowania ze strony https://www.periodontalchart-online.com/pl/". W tabeli rycin w `per-karta-perio` podpis kończy się na słowach „ze strony", bez adresu. Adres jest w innym miejscu tego hasła.
- **s. 57, akapit otwierający „Ruchomość zęba".** Z czterech zdań `per-ruchomosc` oddaje dwa (siła przykładana do korony; ruchomość fizjologiczna do 0,2 mm). Dwa pozostałe są w tabeli braków.
- **s. 55, miejsca pomiarowe.** Podręcznik pisze o wariancie 4 miejsc: „jedno podniebienne". `per-miejsca-pomiarowe` (zatwierdzone) podaje „jedno, pośrodku" od strony jamy ustnej właściwej. Słowo „pośrodku" nie pada w tekście dla tego wariantu, a słowo „podniebienne" zostało uogólnione (uogólnienie opisane w uwagach redakcyjnych, dopisek „pośrodku" nie).
- **s. 54, sonda.** Zdanie „Wyskalowanie może być różne" nie jest przytoczone wprost. Treść jest pokryta pośrednio, bo `per-sonda-who` i `per-sonda-kalibrowana` opisują obie podziałki. Drobiazg.

## 4. Rozbieżności między hasłami

Informacje z podręcznika:

- **Przeznaczenie sondy WHO (s. 54).** Podręcznik: „stworzono do badań epidemiologicznych, zwłaszcza do badania wskaźnika CPITN oraz PSR". `per-cpitn-psr`: „do badań epidemiologicznych". `per-sonda-who` (ramka ZAPAMIETAJ): „Powstała do badań przesiewowych CPITN i PSR"; słowo „epidemiologiczna" jest tam tylko w aliasach.
- **Pole `strony` a lista stron w „Źródłach" tego samego hasła.** Sześć haseł podaje dwa różne zakresy:
  - `per-cal`: strony „57, 62"; Źródła „s. 57, 62, 64",
  - `per-ppd`: strony „56, 62–64"; Źródła „s. 56–58, 62–64",
  - `per-recesja`: strony „57"; Źródła „s. 54, 57",
  - `per-palpacja-dna`: strony „54"; Źródła „s. 54, 58",
  - `per-karta-perio`: strony „58–62"; Źródła „s. 58–62 i 64",
  - `per-wykwity-opis`: strony „54"; Źródła „s. 53–54".
- Innych rozbieżności w numerach stron przy tej samej informacji nie znalazłem. Przejrzałem wszystkie 177 odwołań „(s. NN)" w częściach publikowanych i porównałem je ze znacznikami `[s.NN]` transkrypcji.

Informacje spoza podręcznika (znalezione przy okazji):

- **Stopień I wg Hampa.** `per-furkacja` (ramka POZA): „I do 3 mm poziomo". `per-furkacja-hamp-glickman`: „pozioma utrata poniżej 3 mm". Wartość równa 3 mm trafia więc raz do stopnia I, raz nie.
- **Inicjały współautora przeglądu Wei i Lang.** `per-gbi`, `per-pbi`, `per-sbi` cytują część I (1981) jako „Wei S.H.Y., Lang K.P.". `per-pli` cytuje część II–III (1982) jako „Wei S.H.Y., Lang N.P.". Nie sprawdzałem, który zapis jest poprawny.

## 5. Uwagi poza zakresem audytu

- Indeks `PER-05-lista-hasel.md` wymienia 61 haseł, plików `per-*.md` jest 58. Brakujące id:
  - `per-badanie-wewnatrzustne`: zastąpione przez `per-badanie-struktura` (pole `zastepuje`),
  - `per-profilaktyka-onko`: zastąpione przez `per-palpacja-dna` (pole `zastepuje`),
  - `per-tab-5-1`: brak pliku i brak wpisu `zastepuje`; treść tabeli jest w `per-algorytmy-efp` (alias „tabela 5.1").
- Martwe powiązanie: `per-gi` i `per-kieszonka-rzekoma` wskazują w `powiazane` na `per-zapalenie-dziasel`, którego w katalogu nie ma.
- Cztery z haseł wskazanych w tabeli braków i w sekcji 3 mają status „zatwierdzone" w wersji 1.0: `per-ruchomosc`, `per-recesja`, `per-ppd`, `per-miejsca-pomiarowe` (oraz `per-sonda-who`, `per-sonda-kalibrowana` i `per-cpitn-psr` w sprawie rycin).
