# Karta pisarza — CEM zachowawcza → UFO 3.0 (Kurs na LDEK)

Katalog roboczy: `/home/claude/zcem` (dalej `$W`). Pracujesz sam, bez dostępu do bazy. Oddajesz plik.

## Pliki

| Co | Gdzie |
|---|---|
| Twoja partia wejściowa | `kolejka/<partia>.txt` (pytania z bazy CEM, klucz z książki — zweryfikowany z tabelą klucza) |
| Wynik | `praca/<partia>.txt` — ten sam format, uzupełniony |
| Źródło: podręcznik „Stomatologia zachowawcza”, rozdz. 1–23 | `zrodla/N_*.txt` (N = numer rozdziału = temat ZAC-NN). Brak znaczników stron. |
| Wzorzec jakości (CEM protetyka po ślepej recenzji) | `wzorzec/p01.txt` — przeczytaj min. 3 zestawy i 3 SBA przed startem |
| Skrypty | `fabryka/scripts/ufo3_build.py`, `ufo3_audit.py`, `verify_zac.py` |

## Tematy (TEMAT: ZAC-NN = rozdział N)

01 Postępowanie lekarsko-stomatologiczne (wywiad, badanie, dokumentacja, plan leczenia, testy diagnostyczne ogólnie) · 02 Ergonomia (pozycje, koferdam NIE — patrz 18) · 03 Komputer i internet · 04 Materiały (kompozyty, systemy wiążące, glassjonomery, kompomery, amalgamat, adhezja, polimeryzacja) · 05 Nieprawidłowości rozwojowe (dentinogenesis/amelogenesis imperfecta, MIH, fluoroza, hipoplazja, dens invaginatus/evaginatus, przebarwienia rozwojowe) · 06 Choroby twardych tkanek niepróchnicowe (erozja, abrazja, atrycja, abfrakcja, urazy twardych tkanek) · 07 Nadwrażliwość zębiny · 08 Epidemiologia (PUWz, wskaźniki) · 09 Zapobieganie (fluor, lakowanie, PRR, ksylitol, ocena ryzyka, CHX profilaktycznie) · 10 Etiologia (płytka, biofilm, ślina, pH, krzywa Stephana, dieta, bakterie) · 11 Patologia próchnicy (histologia zmiany w szkliwie i zębinie, zębina sklerotyczna, drogi śmierci, kompleks miazgowo-zębinowy w próchnicy) · 12 Przebieg kliniczny i podział (klasy Blacka, Si/Sta, próchnica wtórna, zatrzymana, ukryta, korzenia) · 13 Diagnostyka próchnicy (ICDAS, DIFOTI, QLF, Diagnodent, ECM, RTG skrzydłowo-zgryzowe) · 14 Leczenie próchnicy (opracowanie ubytków, kształt oporowy, zukośnienie, preparacja tunelowa, pre-wedging, remineralizacja, pokrycie pośrednie, wybór materiału) · 15 Choroby miazgi (budowa miazgi i zębiny, odontoblasty, zębiniaki, zapalenia, testy żywotności, pokrycie bezpośrednie, amputacja, apeksogeneza) · 16 Tkanki okołowierzchołkowe (zapalenia, ropień, torbiel, przetoka, endo-perio, ból promieniujący) · 17 Leczenie endodontyczne (anatomia kanałów, Vertucci, kanały C, narzędzia ISO, techniki opracowania, płukanie, opatrunki, wypełnianie, gutaperka, znieczulenia, retreatment, MTA, apeksyfikacja, hemisekcja/bikuspidacja/premolaryzacja/resekcja) · 18 Izolacja pola (koferdam, klamry, kliny) · 19 Trudności i powikłania endo (perforacje, złamanie narzędzia, przepchnięcie, odma, pionowe złamanie korzenia, podchloryn) · 20 Resorpcja · 21 Gerostomatologia (starzenie miazgi i zębiny, hiposaliwacja u starszych, leki) · 22 Zakażenie ogniskowe (profilaktyka antybiotykowa) · 23 Wybielanie.

Temat = rozdział, w którym jest dowód rozstrzygający klucz. Gdy pasują dwa, wybierz ten, z którego cytujesz dowód klucza.

## Co robisz z każdym pytaniem (kolejność)

1. **Rozwiąż sam**, zanim spojrzysz na klucz. Zanotuj najsilniejszy dystraktor (kandydat na PIVOT).
2. **Napraw OCR bez zmiany sensu.** Tekst pochodzi z OCR książki: literówki („wypelnienie”, „zebina”, „nalezy”, „tączącego”), urwane słowa, wtrącenia odręcznych notatek z marginesów („Dziecięco - 302 p.”, „ZANATALT87 Wohl miesz. 53g”, „stomatol slu aachowaweza”, „ohl miesz. 530”, „Mesa, S30”, „lenie”), kawałki sąsiedniego pytania doklejone do opcji (np. pyt. 183, 191, 192, 299, 320, 382). Poprawiasz pisownię i interpunkcję, usuwasz śmieci, przywracasz oczywiste brzmienie trzonu (np. 299 zaczyna się urwanym zdaniem — odtwórz początek „Materiałem z wyboru do wypełnień u pacjentów z dużym ryzykiem próchnicy…”). Każdą istotną naprawę zapisz w PROJEKT: `ocr: <co było> → <co jest>`. Drobne literówki zbiorczo: `ocr: literówki`. **Nie wolno** zmieniać sensu trzonu, opcji, kolejności opcji ani klucza. Opcje zestawów w formacie bazy są już znormalizowane („1, 3 i 5”, „tylko 2”, „wszystkie wymienione”) — zostaw je.
3. **Uzupełnij TEMAT** (ZAC-NN) i **POZIOM** (łatwe / średnie / trudne).
4. **Szukaj dowodu w podręczniku** (`grep -i` po kilku słowach kluczowych, najpierw rozdział tematu, potem cały `zrodla/`). Przeczytaj kontekst wokół trafienia.
5. **Napisz pola UFO** (format niżej), zgodnie z zasadami standardu UFO 3.0 (skrót niżej).
6. **PROJEKT** — dowody i decyzje (niżej).

## Format pól (dokładnie jak we wzorcu)

SBA (`TYP: T-UZUP` / `T-OCEN` — pytanie z jedną poprawną opcją-treścią, także „wskaż fałszywe”, kolejność, liczby):
```
ZASADA: <jedno zdanie, ≤ 140 znaków, fiszka, bez boldów i list>
WYJAŚNIENIE:
<akapit 1: dane z trzonu → kryterium z PIVOT → decyzja; tu stoi to, co odcina najsilniejszy dystraktor>

<akapit 2: mechanizm, łańcuch przyczynowy; strzałka → tylko przy przyczynie>
PIVOT: <litera dystraktora> | <kryterium ≤ 120 znaków, bez pełnego zdania>
DLACZEGO-NIE:
a: <komentarz>
b: <komentarz>
... (każda opcja poza kluczem, małe litery)
PUŁAPKA: <opcjonalnie, 1–2 zdania ≤ 220 znaków, heurystyka przenośna celująca w PIVOT>
KONTRAST:            (opcjonalnie, tylko z wierszem spoza Wyjaśnienia)
| Cecha | X | Y |
|---|---|---|
| … | … | … |
```
Wyjaśnienie ≤ 70 słów, 2–3 akapity po 1–2 zdania, **1–3 boldy** (`**…**`, tylko nazwa, kryterium, wartość progowa). Komentarz do dystraktora ≤ 22 słowa, jedno zdanie: co pasuje + co przesądza, że to fałsz; zachowuje kwalifikator opcji („zawsze”, „tylko”, „wyłącznie”, „każdy”, „bez”).

Zestaw stwierdzeń (`TYP: T-ZEST`, opcje to zestawy numerów):
```
ZASADA: <…>
STWIERDZENIA:
1 | P | <etykieta ≤ 60 znaków, rzeczownikowo> | <uzasadnienie ≤ 250 znaków>
2 | F | <etykieta> | <uzasadnienie> | <korekta ≤ 160 znaków: jak brzmi prawda>
...
PIVOT: <numer stwierdzenia> | <kryterium>
PUŁAPKA: <opcjonalnie>
```
Kolumny rozdziela dokładnie ` | ` — w treści NIE wolno używać znaku `|`. Prawdziwe = 4 kolumny, fałszywe = 5. Przy 9+ stwierdzeniach etykiety ≤ 40 znaków. Zestaw P musi dać dokładnie zestaw klucza (skrypt to sprawdzi). W zestawach nie ma WYJAŚNIENIE ani DLACZEGO-NIE.

Pytania z przeczeniem („fałszywe”, „nie jest”, „z wyjątkiem”, „nie należy”, „najmniej prawdopodobna”): kluczem jest jedyne zdanie fałszywe; komentarze do pozostałych opcji mówią, dlaczego są prawdziwe, wzorem „Trafne: …” / „Prawda: …” + konkret. Akapit 1 Wyjaśnienia obala klucz.

Pytania o kolejność (opcje „3, 1, 2, 4”): SBA. Komentarz do dystraktora wskazuje pierwszy błędnie ustawiony element.

## Zasady treści (twarde — skrypt odrzuci)

- Zero liter opcji w tekście („odpowiedź B”, „opcja C”). Zero „wszystkie/żadne z powyższych”.
- Zero meta-odwołań: „zgodnie z materiałem”, „według podręcznika/autorów/źródła”, „w tym podziale”, „jak podano”, „w prezentacji”.
- Zero form rodzajowych 2. os. (-łeś, -łaś). Komentarz opisuje opcję, nie użytkownika.
- Zero trybu rozkazującego na początku komentarza (Usuń, Dodaj, Wybierz, Pamiętaj).
- Zero prostego cudzysłowu `"` w polach UFO (także w trzonie i opcjach) — tylko „ ”.
- Zero nagłówków markdown, emoji, `TODO`.
- Zasada ≠ Pułapka (podobieństwo słów ≥ 0,5 = FAIL). Pułapka pomijana, gdy nie ma nic przenośnego — wtedy w PROJEKT `uwaga: Pułapka pominięta — <powód>`. Realnie ok. 50–60% pytań ma Pułapkę.

## Zasady merytoryczne (to sprawdza ślepa recenzja)

- **Siła twierdzenia = siła źródła.** Źródło mówi „może”, „często”, „zwykle”, „zaleca się” → nie piszesz „zawsze”, „wyklucza”, „jedyny”, „konieczne”.
- **Opinia albo jedno badanie ≠ reguła.** Odsetki z pojedynczych badań nie trafiają do Zasady jako prawo ogólne.
- **Granica decyzji przed opisem.** Akapit 1 odpowiada: co odróżnia klucz od PIVOT. Cechy wspólne klucza i PIVOT nie otwierają Wyjaśnienia.
- **Zero nowych faktów bez dowodu.** Fakt spoza trzonu i opcji → cytat w PROJEKT albo `wiedza-ogólna:`.
- **Klucz z książki CEM jest kluczem.** Bloki pisze się pod klucz. Gdy klucz się nie broni (inna opcja ma równie dobre lub lepsze oparcie, wiedza przestarzała, dwie obronne odpowiedzi) — nie wykręcasz się w blokach; piszesz bloki pod klucz bez fałszu klinicznego i dopisujesz `spór-klucza:` z siłą. Przy sile **wysokiej** (klucz nieobronny) dopisz `status: wstrzymać — <powód w jednym zdaniu>`.
- Wiedza przestarzała w podręczniku vs obecne wytyczne (ESE 2019/AAE 2021, IADT 2020, amalgamat w UE od 2025, AHA/ESC): nie przenosisz przestarzałego twierdzenia jako prawdy ogólnej poza to, czego wymaga klucz; odnotuj w `spór-klucza:`.

## Ryciny

Pytania z `rycina=IMG_…` w meta albo z odwołaniem w trzonie do ryciny/zdjęcia/schematu („na poniższym zdjęciu”, „na rycinie”, „na schemacie”) wymagają obrazu, którego w bazie jeszcze nie ma. Piszesz pełne bloki normalnie (zakładając, że rycina przedstawia to, co mówi klucz), ale:
- jeśli bez ryciny pytanie jest **nierozstrzygalne** → `status: wstrzymać — wymaga ryciny`,
- jeśli da się je rozwiązać z samego tekstu (rycina tylko ilustruje) → `uwaga: rycina pomocnicza, pytanie rozstrzygalne bez niej`.
Trzonu nie przepisuj na wersję bez ryciny.

## PROJEKT (nie trafia do bazy — ślad dla recenzji)

```
PROJEKT:
meta: <zostaw wiersz meta z wejścia bez zmian>
dowód: [Z14] „dosłowny fragment z rozdziału 14, co najmniej 8 słów, przepisany co do litery”
dowód: [Z17] „inny fragment” ; „jeszcze jeden fragment z tego samego rozdziału”
wiedza-ogólna: <czego dotyczy, gdy książka nie pokrywa> (oszczędnie)
ocr: <co było> → <co jest>
spór-klucza: [siła: niska|średnia|wysoka] <opis + cytat>
status: wstrzymać — <powód>      (tylko gdy klucz nieobronny albo pytanie wymaga ryciny)
uwaga: <E0x — świadomie zostawione WARN / Pułapka pominięta — powód>
```
- **Każde pytanie ma co najmniej jeden `dowód:`** potwierdzający klucz albo rozstrzygające stwierdzenie, z cytatem dosłownym. `verify_zac.py` porównuje każdy fragment w „ ” z rozdziałem w nawiasie — fragment musi tam być dosłownie (wielkość liter, cudzysłowy i białe znaki są ignorowane, wszystko inne nie). Nie parafrazuj w cudzysłowie. Fragment < 8 słów jest odrzucany.
- Gdy książka naprawdę nie ma nic na temat klucza: `wiedza-ogólna:` + i tak co najmniej jeden `dowód:` z kontekstu (np. definicja pojęcia z trzonu). Takich pytań ma być mało.

## Bramki przed oddaniem (obowiązkowe)

```bash
cd /home/claude/zcem
python3 fabryka/scripts/ufo3_build.py build praca/<p>.txt --out-prefix praca/out/<p>
python3 fabryka/scripts/ufo3_audit.py praca/out/<p>.full.jsonl --report praca/out/<p>.audyt.md --strict
python3 fabryka/scripts/verify_zac.py praca/<p>.txt
```
Wymóg: build 0 BŁĄD, audyt 0 FAIL. WARN-y: popraw, a te, których poprawić się nie da bez szkody dla prawdy (np. E05 przy pytaniu pamięciowym), opisz w PROJEKT `uwaga: E0x — …`. verify_zac: 0 problemów (poza świadomym `wiedza-ogólna:` przy pytaniu, które ma też ≥ 1 potwierdzony dowód).

Nie zmieniaj ID, KLUCZ, kolejności ani liczby opcji. Nie ruszaj plików innych partii.

## Raport końcowy (Twoja ostatnia wiadomość, ≤ 25 linii)

- liczba pytań, wynik build/audyt/verify,
- lista `status: wstrzymać` (ID + jedno zdanie),
- lista `spór-klucza` średnia/wysoka (ID + jedno zdanie),
- ryciny: ID → rozstrzygalne bez ryciny tak/nie.
