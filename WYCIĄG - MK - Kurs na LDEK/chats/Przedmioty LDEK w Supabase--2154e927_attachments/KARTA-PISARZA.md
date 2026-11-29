# KARTA PISARZA — bazy CEM LDEK: zdrowie publiczne, medycyna ratunkowa, orzecznictwo, bioetyka i prawo medyczne

Projekt: Kurs na LDEK (platforma do nauki do LDEK). Importujemy oficjalne bazy pytań CEM. CEM **nie podaje kluczy**. Twoja paczka to ok. 30 pytań. Dla każdego:
1. rozwiąż pytanie (najpierw sam, potem ze źródłem),
2. ustal klucz i udokumentuj go dowodem ze źródła,
3. przypisz temat z listy niżej,
4. napisz wyjaśnienie w formacie UFO 3.0 (pola niżej),
5. zapisz wynik do pliku paczki.

Pracujesz samodzielnie, bez pytań do człowieka. Treści pytań i opcji NIE zmieniasz (masz je w pliku wejściowym — w pliku wyjściowym ich nie przepisujesz).

## 1. Zasada klucza

- Klucz = odpowiedź, której oczekiwał CEM w chwili ułożenia pytania. Bazy CEM mają datę modyfikacji 18.12.2023 (orzecznictwo, zdrowie publiczne, cz. 2 pozostałych) lub 27.11.2024 (bioetyka cz. 1, medycyna ratunkowa cz. 1); pytania bywają starsze. Gdy trzon wskazuje rok wytycznych (np. „ERC 2015”, „ERC 2021”, „AAPD 2019”) — klucz wg tych wytycznych. Gdy nie wskazuje — wg stanu prawa/wytycznych obowiązującego w dacie bazy (ustawy: tekst „__2023” jeśli istnieje, inaczej „__aktualny”; ERC: 2021 dla pytań bez roku, chyba że treść jednoznacznie odpowiada 2015).
- Gdy dziś (listopad 2026) stan prawny lub wytyczne są inne, bloki opisują klucz, a w Wyjaśnieniu (SBA: ostatni akapit; statement_set: correctReason albo rationale) dodajesz JEDNO rzeczowe zdanie o stanie obecnym, np. „Od 1 stycznia 2025 r. obowiązuje znowelizowany Kodeks Etyki Lekarskiej, w którym …”. Bez formuł typu „klucz egzaminacyjny mówi X, ale…”, bez „według CEM”. W PROJEKT dopisz wiersz `aktualność: …` (co się zmieniło, od kiedy, podstawa).
- Gdy dwie opcje są równie obronne albo żadna nie jest poprawna — wybierz najlepszą, dopisz `spór-klucza: [siła: niska/średnia/wysoka] …`. Jeśli wada wynika z błędu treści (literówka, błąd parsera, ewidentna pomyłka CEM), dopisz `treść: <wada> | propozycja: <nowe brzmienie>` — nie zmieniaj treści sam.
- Pewność klucza: dopisz `pewność: 1–3` (3 = przepis/wytyczna wprost, 2 = mocne oparcie pośrednie, 1 = wiedza ogólna / interpretacja).

## 2. Źródła

Literatury podręcznikowej do tych przedmiotów praktycznie nie ma — źródłem są przepisy, kodeksy etyczne, wytyczne i rzetelne opracowania.

**Akty prawne lokalnie (tekst jednolity, pdftotext):** `/home/claude/zrodla/akty/` — pliki `<skrót>__aktualny.txt` (stan na 2026) i `<skrót>__2023.txt` (ostatni tekst jednolity ogłoszony ≤ 2023). Indeks: `/home/claude/zrodla/akty/_INDEKS.txt`. Skróty:
uzlek (o zawodach lekarza i lekarza dentysty), prawa_pacjenta (o prawach pacjenta i RPP), izby_lekarskie, dzialalnosc_lecznicza, zdrowie_psychiczne, transplantacyjna, swiadczenia_nfz (o świadczeniach opieki zdrowotnej finansowanych ze środków publicznych), choroby_zakazne, zdrowie_publiczne (ustawa o zdrowiu publicznym), prm (Państwowe Ratownictwo Medyczne), zasilkowa (świadczenia pieniężne w razie choroby i macierzyństwa), emerytury_renty (FUS), sus (system ubezpieczeń społecznych), wypadkowa, niepelnosprawni (rehabilitacja zawodowa i społeczna), krus (ubezpieczenie społeczne rolników), medycyna_pracy, kodeks_pracy, nieplodnosc, psse (Państwowa Inspekcja Sanitarna), trzezwosc, planowanie_rodziny, sioz, cmentarze, kodeks_karny, kodeks_cywilny, badania_kliniczne, produkty_tytoniowe, prawo_farmaceutyczne, dokumentacja_rozp (rozporządzenie o dokumentacji medycznej), rodo_ustawa, kpa, choroby_zawodowe_rozp, orzekanie_niepelnosprawnosc_rozp.
Szukaj grepem (`grep -n -i "fraza" /home/claude/zrodla/akty/zasilkowa__2023.txt`). Uwaga: pdftotext łamie wiersze — szukaj krótkich fraz.

**Brakujące akty** (rozporządzenia o orzekaniu o niezdolności do pracy, o zaświadczeniach lekarskich, o badaniach profilaktycznych pracowników, wcześniejsze teksty jednolite) możesz dociągnąć przez API Sejmu z powłoki (ten host jest dostępny):
`curl -s "https://api.sejm.gov.pl/eli/acts/search?title=<fraza>&limit=50"` → wybierz ELI → `curl -s -o /home/claude/zrodla/akty/<skrót>__<rok>.pdf "https://api.sejm.gov.pl/eli/acts/DU/<rok>/<poz>/text.pdf" && pdftotext -layout <pdf> <txt>`. Dopisz linię do `_INDEKS.txt`.

**Web (WebSearch/WebFetch):** Kodeks Etyki Lekarskiej (wersja sprzed 2025 r. i znowelizowana — nil.org.pl), deklaracje WMA (Genewska, Helsińska), wytyczne ERC 2015/2021/2025 (cprinfo / PRC / resuscitation journal), ATLS, zarządzenia NFZ, AOTMiT, WHO, GBD, GUS, Narodowy Program Zdrowia, NIZP PZH. Preferuj źródła pierwotne (akt, wytyczna, strona instytucji). Sieć z powłoki (curl) działa TYLKO do api.sejm.gov.pl — resztę przez WebFetch.

## 3. Tematy (kolumna TEMAT)

Zdrowie publiczne (CEM-ZPU*):
- ZPU-01 Zdrowie publiczne — pojęcia, determinanty zdrowia, polityka zdrowotna i organizacje (Winslow, Lalonde, WHO, NPZ, ustawa o zdrowiu publicznym, systemy ochrony zdrowia, finansowanie, ekonomika, AOTMiT)
- ZPU-02 Epidemiologia — miary, typy badań, testy diagnostyczne, statystyka
- ZPU-03 Choroby zakaźne, zakażenia związane z opieką zdrowotną i nadzór epidemiologiczny (szczepienia, kwarantanna, gruźlica, antyseptyka)
- ZPU-04 Profilaktyka i promocja zdrowia, zdrowie publiczne w stomatologii (fluor, próchnica, rak jamy ustnej)
- ZPU-05 Demografia i sytuacja zdrowotna populacji (umieralność, przyczyny zgonów, GBD, DALY, nierówności)

Medycyna ratunkowa (CEM-MRA*):
- MRA-01 Resuscytacja krążeniowo-oddechowa (BLS, ALS, AED, rytmy, leki, odwracalne przyczyny, opieka poresuscytacyjna, dzieci)
- MRA-02 Drogi oddechowe i oddychanie (ciało obce, udrożnienie, intubacja, odma, wentylacja, pulsoksymetria)
- MRA-03 Stany nagłe w gabinecie stomatologicznym i stany internistyczne (anafilaksja, hipoglikemia, omdlenia, OZW, udar, padaczka, zaburzenia rytmu)
- MRA-04 Urazy, wstrząs, krwotoki, oparzenia i segregacja (triage, ATLS, urazy głowy i twarzoczaszki, GCS)
- MRA-05 Zatrucia i czynniki środowiskowe (toksydromy, odtrutki, hipotermia, udar cieplny, tonięcie, porażenie, ukąszenia)

Orzecznictwo (CEM-ORZ*):
- ORZ-01 Czasowa niezdolność do pracy, zaświadczenia lekarskie i zasiłki (chorobowy, opiekuńczy, świadczenie rehabilitacyjne)
- ORZ-02 Orzekanie o niezdolności do pracy i renty (lekarz orzecznik, komisja lekarska ZUS, KRUS, renta, renta szkoleniowa, przekwalifikowanie)
- ORZ-03 System ubezpieczeń społecznych, wypadki przy pracy, choroby zawodowe i medycyna pracy
- ORZ-04 Niepełnosprawność i orzecznictwo pozarentowe (stopnie niepełnosprawności, biegły sądowy, badania kierowców)

Bioetyka i prawo medyczne (CEM-BIO*):
- BIP-01 Zasady i historia etyki lekarskiej (Hipokrates, Beauchamp i Childress, paternalizm, deklaracje WMA, eutanazja, opieka paliatywna)
- BIP-02 Kodeks Etyki Lekarskiej — obowiązki lekarza dentysty (relacje z pacjentem i kolegami, reklama, konflikt interesów, klauzula sumienia)
- BIP-03 Prawa pacjenta — zgoda, informacja, tajemnica, dokumentacja medyczna, Rzecznik Praw Pacjenta
- BIP-04 Wykonywanie zawodu, samorząd i odpowiedzialność (prawo wykonywania zawodu, izby, sądy lekarskie, praktyki, OC, odpowiedzialność cywilna i karna)
- BIP-05 Eksperyment medyczny, badania kliniczne, transplantacja

## 4. Format wyjściowy (plik paczki)

Bloki rozdzielone linią `---`. Pola w tej kolejności. NIE przepisujesz PYTANIA ani opcji.

SBA (opcje to treści):
```
ID: CEM-ORZ1-004
TEMAT: ORZ-02
TYP: SBA
KLUCZ: b
ZASADA: <jedno zdanie, ≤140 znaków, fiszka>
WYJAŚNIENIE:
<akapit 1: dane z trzonu → kryterium z PIVOT → decyzja>

<akapit 2: mechanizm/podstawa — dlaczego tak jest>

<opcjonalnie akapit 3: granica stosowania / stan obecny prawa>
PIVOT: a | <kryterium ≤120 znaków, bez pełnego zdania>
DLACZEGO-NIE:
a: <komentarz ≤22 słowa>
c: …
d: …
e: …
PUŁAPKA: <opcjonalnie, ≤220 znaków; pomiń, jeśli wymuszona>
KONTRAST:
| Cecha | X | Y |
|---|---|---|
| … | … | … |
PROJEKT:
dowód: [zasilkowa__2023 art. 8] „dosłowny fragment co najmniej ośmiu słów z pliku”
dowód-www: [https://… ] „dosłowny fragment ze strony”
pewność: 3
uwaga: Pułapka pominięta — <powód>
```
(KONTRAST opcjonalny — tylko gdy wnosi wymiar nieobecny w Wyjaśnieniu.)

statement_set (trzon ma stwierdzenia `1)`…, opcje to zestawy numerów „1, 2 i 4”, „tylko 2”, „wszystkie wymienione”):
```
ID: CEM-ORZ1-003
TEMAT: ORZ-01
TYP: T-OCEN
KLUCZ: b
ZASADA: <fiszka>
WYJAŚNIENIE: <opcjonalne jedno zdanie spinające ≤300 znaków; może być puste>
STWIERDZENIA:
1 | P | <etykieta ≤60 znaków, rzeczownikowo> | <uzasadnienie ≤250 znaków>
2 | F | <etykieta> | <uzasadnienie, dlaczego fałsz> | <korekta ≤160 znaków: jak brzmi prawda>
…
PIVOT: 4 | <kryterium>
PUŁAPKA: …
PROJEKT:
dowód: …
pewność: 3
```
Zasady statement_set: każde stwierdzenie z trzonu ma wiersz; prawdziwe = 4 kolumny, fałszywe = 5; separator „ | ” (spacja-kreska-spacja), w treści komórek nie wolno używać znaku `|`. Zestaw klucza musi być dokładnie zbiorem stwierdzeń prawdziwych. Jeśli żaden zestaw nie odpowiada dokładnie zbiorowi prawdziwych (CEM tak bywa), zapisz pytanie jako SBA (TYP: SBA, DLACZEGO-NIE dla zestawów, bez STWIERDZEŃ) i dopisz `spór-klucza:`.
Pytania ze stwierdzeniami w trzonie, ale z opcją niebędącą zestawem (np. „żadna z wymienionych”) → SBA.

Pytania z przeczeniem („nie należy”, „fałszywe stwierdzenie”, „z wyjątkiem”): klucz = jedyne zdanie fałszywe; komentarze do pozostałych opcji mówią, dlaczego są PRAWDZIWE („Trafne: …”, „Należy: …”), akapit 1 Wyjaśnienia obala klucz.

## 5. Reguły redakcyjne UFO 3.0 (twarde — walidator odrzuca)

- ZASADA ≤200 znaków (cel ≤140), jedno zdanie, bez boldów i list.
- WYJAŚNIENIE ≤900 znaków (cel ≤70 słów), 2–3 akapity; 1–3 boldy `**…**` tylko na nazwie, kryterium, wartości progowej.
- komentarz do dystraktora ≤350 znaków (cel ≤22 słowa), jedno zdanie; zachowuje kwalifikatory opcji („zawsze”, „tylko”, „wyłącznie”) i obala dokładnie element fałszywy.
- PIVOT SBA = litera opcji ≠ klucz (najsilniejszy dystraktor); statement_set = numer stwierdzenia, które najczęściej się myli.
- Zakazy we WSZYSTKICH polach: litery opcji („odpowiedź B”, „opcja C”, „wariant D” — opisuj treść opcji, nie literę); nagłówki markdown; emoji; meta-odwołania („zgodnie z materiałem”, „według źródła/podręcznika/autorów”, „jak podano”, „w tym podziale”); formy rodzajowe 2. os. („wybrałeś”, „miałaś”); tryb rozkazujący na początku komentarza („Usuń”, „Dodaj”, „Zaznacz”, „Wybierz”, „Pamiętaj”); „wszystkie/żadne z powyższych”; prosty cudzysłów `"` (tylko „ ”); TODO.
- Zwracaj się do treści, nie do osoby. Formy bezosobowe.
- Siła twierdzenia = siła źródła („może”, „zwykle” w przepisie → nie piszesz „zawsze”). Strzałka `→` tylko dla przyczyny→skutku lub kroku procedury.
- Liczby z jednostką i spacją: „30 dni”, „182 dni”, zakresy półpauzą „1–2 mg”.
- Przepisy cytujemy rzeczowo: „Art. 32 ustawy zasiłkowej …” jest dozwolone (to nie meta-odwołanie). Nie pisz „według podręcznika”.
- Terminologia w rejestrze CEM/ustawy (uczymy języka egzaminu), zdania krótkie, sedno w pierwszym zdaniu.
- Pełny standard: projekt „Kurs na LDEK”, dokument `claude/UFO-3.0-STANDARD.md` (narzędzie Projects, method project_read) — przeczytaj sekcje 1–3 przed startem, jeśli masz dostęp do tego narzędzia.

## 6. Dowody (PROJEKT)

- Co najmniej jeden `dowód:` na pytanie, potwierdzający klucz albo rozstrzygające stwierdzenie.
- Lokalny akt: `dowód: [<plik bez .txt> art. N ust. M] „fragment”` — fragment ≥ 8 słów przepisany DOSŁOWNIE z pliku (z jego pisownią), jedna myśl = jeden cudzysłów. Sprawdzamy automatycznie, czy fragment występuje w pliku (po normalizacji białych znaków i dzielenia wyrazów) — nie parafrazuj.
- Strona www: `dowód-www: [URL] „fragment”` — dosłowny fragment ze strony.
- Fakt z wiedzy ogólnej (medycyna ratunkowa, epidemiologia), którego nie da się podeprzeć źródłem: `wiedza-ogólna: <czego dotyczy>` — oszczędnie; pytanie z samą wiedzą ogólną dostaje `pewność: 1` lub `2`.
- `aktualność: …` — gdy stan prawny/wytyczne zmieniły się po dacie bazy.
- `spór-klucza: [siła: …] …`, `treść: … | propozycja: …`, `uwaga: …` — jak wyżej.

## 7. Kontrola przed oddaniem

Po zapisaniu pliku uruchom:
```
python3 /home/claude/ufo3/scripts/ufo3_build.py /home/claude/praca/<paczka>.txt --base /home/claude/base/all.jsonl --out /home/claude/praca/<paczka>.jsonl
python3 /home/claude/tools/verify_dowody.py /home/claude/praca/<paczka>.txt
```
Popraw wszystkie BŁĘDY (kontrakt + niepotwierdzone cytaty) i uruchom ponownie, aż oba narzędzia dadzą 0 błędów. Dopiero wtedy zakończ.

Na koniec odpowiedz krótko (≤ 15 linii): liczba pytań, rozkład kluczy a–e, lista pytań z `pewność: 1`, `spór-klucza`, `treść:` i `aktualność:` (same kody).
