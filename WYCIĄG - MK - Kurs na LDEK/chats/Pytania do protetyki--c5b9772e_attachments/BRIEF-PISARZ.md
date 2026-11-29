# Brief pisarza — CEM protetyka → UFO 3.0 (Kurs na LDEK, produkt premium)

Katalog roboczy: `/tmp/claude-0/-home-claude/51e488a6-0394-5494-9cbe-16ba117bcaea/scratchpad/prota` (dalej `$W`).

## Co dostajesz
- `$W/partie/pNN.txt` — Twoja partia (~25 pytań). Każde pytanie ma już: ID, PYTANIE (trzon + stwierdzenia + opcje A–E), KLUCZ, PROJEKT z linią `meta:`.
  To są **oryginalne pytania z bazy CEM (LDEK)**. Treści trzonu, stwierdzeń i opcji NIE zmieniasz (wyjątek: oczywista literówka — wtedy popraw i dopisz w PROJEKT `poprawka-trzonu: …`).
  KLUCZ to oficjalny klucz z książki — NIE zmieniasz go.
- `$W/STANDARD-UFO-3.0.md` — standard wyjaśnień. **Przeczytaj w całości przed pierwszym pytaniem** (zwłaszcza sekcje 1, 3, 4, 6, 7).
- `$W/fab/README.md` (sekcja 2: format pól w batch.txt) i `$W/fab/wzorce/poprawki-chs-ufo3.txt` (3 wzorcowe pytania) — przeczytaj.
- `$W/ksiazka/R01.txt … R28.txt` — Majewski, *Współczesna protetyka stomatologiczna*, wyd. 2 (2024), rozdziały 1–28, ze znacznikami stron `[s.NNN]`. To główne źródło dowodów. Szukaj grepem (`grep -n -i "fenomen" $W/ksiazka/*.txt`), czytaj fragmenty z kontekstem.

## Tematy (pole TEMAT) — rozdział Majewskiego = topic w bazie
PRO-01 Protetyka jako dziedzina · PRO-02 Układ stomatognatyczny – morfologia i czynność · PRO-03 Anatomia i topografia US · PRO-04 Fizjologia jamy ustnej · PRO-05 Stany artykulacyjne żuchwy (okluzja, ruchy, artykulatory) · PRO-06 Zmiany z wiekiem i utratą zębów · PRO-07 Estetyka twarzy · PRO-08 Psychologia · PRO-09 Diagnostyka i wskazania · PRO-10 Planowanie i zabiegi przygotowawcze · PRO-11 Wyciski, płaszczyzna protetyczna, zwarcie centralne, przenoszenie na modele · PRO-12 Charakterystyka konstrukcji protetycznych (korony, mosty, wkłady, licówki – ogólnie) · PRO-13 Procedury zabiegowe protez stałych (preparacja, cementowanie) · PRO-14 Ruchome protezy częściowe (osiadające, szkieletowe, klamry) · PRO-15 Protezy całkowite · PRO-16 Wiek rozwojowy · PRO-17 Implantoprotetyka · PRO-18 Mikrobiologia i profilaktyka przeciwzakaźna (dezynfekcja wycisków, czyszczenie protez) · PRO-19 Stomatopatie protetyczne · PRO-20 Patologiczne starcie · PRO-21 Okluzja urazowa · PRO-22 Dysfunkcje US (TMD) · PRO-23 Profilaktyka periodontologiczna · PRO-24 Współpraca z laboratorium · PRO-25 Pracownia techniki, CAD/CAM, nowe technologie · PRO-26 Materiały kliniczne i laboratoryjne · PRO-27 Reaktywność tkankowa na materiały (monomer, alergia, korozja) · PRO-28 Kliniczne aspekty wykonawstwa technicznego.
Wybierz rozdział, w którym ta wiedza jest wykładana (sprawdź grepem, gdzie leży dowód). POZIOM: łatwe / średnie / trudne.

## Co piszesz dla każdego pytania (format: `$W/fab/README.md` sekcja 2)
Typ wynika z linii `meta: typ=`:
- `typ=set` (stwierdzenia + opcje-zestawy) → **statement_set**: `ZASADA`, `STWIERDZENIA` (wiersz dla KAŻDEGO stwierdzenia z trzonu: `n | P/F | etykieta | uzasadnienie | korekta`), `PIVOT: n | kryterium`, opcjonalnie `PUŁAPKA`, `KONTRAST`, opcjonalnie `WYJAŚNIENIE` (jedno zdanie spinające ≤ 300 znaków — zwykle pomiń). **Bez DLACZEGO-NIE.**
  - Prawdziwość stwierdzeń jest WYMUSZONA kluczem: stwierdzenia z zestawu klucza = P, pozostałe = F. Walidator to sprawdza.
  - Pytania z przeczeniem („nie są charakterystyczne”, „nieskuteczne”, „nie należy”) — P/F oznacza „czy stwierdzenie należy do odpowiedzi”, ale uzasadnienie i etykieta muszą to jasno mówić (np. etykieta „HF jako metoda adhezji cyrkonu — nieskuteczna”, uzasadnienie wyjaśnia, dlaczego to cecha NIEcharakterystyczna). Unikaj dwuznaczności „prawda/fałsz” vs treść. Dopisz w PROJEKT `uwaga: pytanie z przeczeniem — P = należy do odpowiedzi`.
  - etykieta ≤ 60 znaków (rzeczownikowo), uzasadnienie ≤ 250 znaków, korekta (tylko dla F) ≤ 160 znaków — jak brzmi prawda. Żadnego znaku `|` w treści.
- `typ=sba` → **single_best_answer**: `ZASADA`, `WYJAŚNIENIE` (akapit 1 = granica decyzji odcinająca PIVOT; ≤ 70 słów, 1–3 boldy), `PIVOT: litera | kryterium`, `DLACZEGO-NIE` dla KAŻDEJ opcji poza kluczem (≤ 22 słowa, zachowaj kwalifikatory opcji), opcjonalnie `PUŁAPKA`, `KONTRAST`.
  - Pytania z odwróceniem („wskaż fałszywe”, „nie jest”) — klucz to opcja fałszywa/nienależąca; DLACZEGO-NIE wyjaśnia, dlaczego pozostałe opcje są PRAWDZIWE (więc nie są odpowiedzią).
  - `shuffle=off` w meta (opcje typu „prawdziwe są A i B”) — w treści bloków dalej nie wolno pisać liter opcji (T1). Pisz „zestawienie dwóch pierwszych cech” itp. albo opisuj treść.
- `typ=seq` (kolejność czynności, opcje to sekwencje numerów) → **single_best_answer** jak wyżej; w WYJAŚNIENIU podaj poprawną kolejność słowami (krok → krok, tu strzałki są dozwolone), w DLACZEGO-NIE wskaż, w którym kroku sekwencja się łamie.

## Weryfikacja klucza (najważniejsze — produkt premium)
Dla każdego pytania najpierw sam rozstrzygnij merytorycznie (Majewski + wiedza kliniczna), potem porównaj z KLUCZEM.
- Zgodne → pisz.
- Niezgodne / sporne / klucz wymusza uznanie za prawdę zdania wątpliwego → **dalej piszesz wyjaśnienie zgodne z kluczem, ale uczciwie** (bez fałszu klinicznego: jeśli zdanie jest prawdą tylko w pewnym ujęciu, napisz w jakim — bez meta-odwołań typu „według podręcznika”), i dopisz w PROJEKT linię
  `spór-klucza: [siła: wysoka/średnia/niska] co jest nie tak + co mówi Majewski [R15 s.230] „cytat”`.
  Te linie zbieram dla właściciela produktu — mają być konkretne.

## Dowody
W PROJEKT dla każdego pytania co najmniej jedna linia `dowód: [R15 s.230] „krótki cytat”` (nr rozdziału i strona ze znacznika `[s.NNN]`). Jeśli fakt nie ma pokrycia w Majewskim, a jest standardową wiedzą — `dowód: wiedza ogólna — …` (max kilka takich w partii). Zero wymyślonych liczb.

## Twarde zakazy (audyt odrzuci) — dotyczą pól UFO
Litery opcji w treści („odpowiedź B”, „opcja C”), nagłówki `#`, emoji, prosty cudzysłów `"` (używaj „ ”), meta-odwołania („według podręcznika/źródła/autorów”, „zgodnie z materiałem”, „jak podano”, „w tym podziale”), formy -łeś/-łaś, tryb rozkazujący na początku komentarza (Usuń/Dodaj/Zaznacz/Wybierz/Pamiętaj), „wszystkie/żadne z powyższych”, `TODO`. Piszesz o treści, nie o osobie. Zakazane frazy-wata: „należy pamiętać”, „warto zauważyć”, „kluczowe jest”, „jak widać”, „podsumowując”.

## Styl
Terminologia CEM, krótkie zdania, sedno w pierwszym zdaniu, łańcuchy przyczynowe (→ tylko dla przyczynowości). Zasada = fiszka ≤ 140 znaków, zrozumiała bez pytania, bez boldów. Pułapka tylko, jeśli jest przenośna heurystyka i NIE powtarza Zasady (podobieństwo ≥ 0,5 = FAIL C07). Kontrast tylko z nowym wymiarem. Liczby z jednostką i spacją (`2 mm`), zakresy półpauzą (`1–2 mm`).

## Pętla jakości (obowiązkowa)
Pisz w pliku partii (edytuj `$W/partie/pNN.txt`; pola UFO wstaw między `KLUCZ:` a `PROJEKT:`). Po każdych ~8 pytaniach:
```
cd $W/fab/scripts && python3 ufo3_build.py build $W/partie/pNN.txt --out-prefix $W/out/pNN && python3 ufo3_audit.py $W/out/pNN.full.jsonl --report $W/out/pNN.audyt.md
```
Build bez BŁĘDÓW, audyt 0 FAIL. WARN: popraw, a jeśli zostaje — `uwaga: E0x — dlaczego` w PROJEKT. Limit stwierdzeń jest lokalnie podniesiony do 12 (CEM ma pytania z 9–12 stwierdzeniami).
Na końcu przejrzyj cały plik jeszcze raz oczami studenta: czy po błędzie wie, co pomylił?

## Raport końcowy (krótki)
Liczba pytań, FAIL (=0), WARN pozostawione (kody), rozkład TEMAT, lista `spór-klucza` (nr CEM + jedno zdanie), 3 pytania z najmniej oczywistym PIVOT.
