# Fizjologia (2. rok, stoma + lekarski)

- Od 27.11.2026 zakładana od nowa. Tracki mają zupełnie różny zakres; wspólne tylko nazwa i ilustracja (`anat-mozg-przekroj.svg`, rytowy przekrój mózgu z anatomii).
- Na lekarskim (lek-fizjologia) ukryta od 22.11.2026, dopóki nie zostanie przerobiona.
- Źródła: `~/Desktop/physio/` (pliki Valkyrii + Traczyk i Górski; równorzędne, kolokwia biorą zdania dosłownie raz z jednego, raz z drugiego). Ryciny wycinane z Traczyka/Górskiego bez zmian.
- Spory i niejednoznaczne pytania: rozstrzygamy wg wiedzy medycznej (nie podręcznika ani klucza katedry); duplikaty wyłączamy (`is_active = false`, nigdy `DELETE`), tylko identyczne co do joty, zgodnie z regułą dedupu (28.11.2026).
- Tematy stoma z Valkyrii: S-1…S-9 + CX.

## Systemy oceniania

- **Kolokwia (seminaria):** pytanie = 5 zdań, student zaznacza prawdziwe; każde zdanie punktowane osobno (pominięte prawdziwe albo zaznaczone fałszywe = 0 za to zdanie), nic nie może zostać puste. UX: zaznacz/odznacz, zatwierdź przyciskiem na dole. Banki 2023 i 2024 z przetasowaniem i odwróconymi zdaniami (`Kolosy zbiorcze/`). Układ oddechowy = osobny blok.
- **Egzamin:** klasyczny jednokrotnego wyboru. Pytania egzaminacyjne "tłumaczymy", żeby nie mieszały się z seminaryjnymi.
- **Zaliczenie ćwiczeń (CX):** osobna rzecz dla obu tracków; odpowiedzi z instrukcji do ćwiczeń stoma (`instrukcje do cw stoma/`).

## Plan

1. UFO dla pytań egzaminacyjnych + równolegle kompilacja pytań kolokwialnych (to samo UFO + oznaczenie prawdziwych zdań).
2. Podręcznik.
3. Biblioteka haseł.

## Podręcznik (29.11.2026)

- Bez odwołań do Traczyka i Górskiego w prozie (decyzja w `90-decyzje/DECISIONS.md`). Spory: aktualna fizjologia, „Starsze ujęcie: …” najwyżej jednym zdaniem.
- Audyt 29.11.2026 (5 recenzentów): ok. 10 błędów krytycznych i ok. 40 ważnych, poprawiane na branchu `fizjologia/bez-odwolan-zrodel` w KursNaLDEK. Rozdziały były `published` bez ręcznej recenzji (`recenzja: auto`), a solver sprawdza tylko 20 pytań na rozdział.
- Klucze w bazie poprawione pod nowy podręcznik (29.11.2026, 50 pytań, m.in. kolby Krausego/Ruffini i 4 smaki jako nieaktualne → fałsz). Hasła atlasu fizjologii mają jeszcze stare błędy i odwołania do książek.

- **Nazewnictwo w UI (03.12.2026):** pula P/F to „Tryb prawda/fałsz”, zakresy „Blok N: …”, tematy „… (prawda/fałsz)”. Słowa „kolokwium” nie używamy w tekstach dla studenta. Karta zestawu ma wybór liczby pytań.

## Lekarski (stan 03.12.2026, wieczór: NA PRODUKCJI)

- Opublikowane: kafel `lek-fizjologia`, 4141 pytań FIZLEK-* (egzamin S1…S10, prawda/fałsz SEM-S1…S10, ćwiczenia CX), 9 bloków P/F (`fizjologia-lek-k1…k9`), podręcznik 10 rozdziałów z Konturka (wyd. 3) z rycinami, 787 haseł `phys-lek-*` z kartami `fizlek-sN-kNNN`. Raport: `raporty/2026-12-03-fizjologia-lekarska-wydanie.md`.
- Źródło LEK: wyłącznie Konturek (egzamin, kolokwia), Jochem (małe teorie). Klucze wg Konturka, zmiana tylko przy sprzeczności także z Konturkiem / w banku, dwóch albo żadnej dobrej odpowiedzi, rażącym błędzie. Rozdział nie przeczy kluczowi: wersja Konturka główna + „Nowsze ujęcie: …”.
- Tematy: FIZLEK-S9 „Hormony”, FIZLEK-S10 „Układ rozrodczy” osobno (blok 8 P/F obejmuje oba). Kolejność działów: krew i homeostaza, pobudliwość, receptory i zmysły, nerwowy, krążenie, oddechowy, wydalniczy, hormony, rozrodczy, pokarmowy.
- Karta przedmiotu nie pokazuje tematów z puli kolokwium (P/F) — są w trybie prawda/fałsz; każde P/F ma odpowiednik ABCDE `-m1` w egzaminie.
- Ryciny LEK: wycinki z Konturka (`scripts/ryciny/fizjologia/wytnij.py`, `strona.py`), schematy zsvg v2 w `scripts/ryciny/fizjologia/fizlek-sN.py`.
- Otwarte: rozdział FIZLEK-CX (brak Jochema na Macu), 606 pytań z hasłem bez sekcji (głównie S10).
- Ganong W.F., „Fizjologia”, PZWL 2017 (`~/Downloads/Fizjologia_William_F_Ganong_2017.pdf`, skan bez warstwy tekstu; strona książki N = strona PDF N//2 + 9, rozkładówki): źródło uzupełniające dla LEK — dopisujemy z niego to, czego brak w rozdziale, nigdy wbrew kluczom/Konturkowi. OCR: Vision macOS (tesseract nie ma polskiego). Użyty 03.12.2026 dla FIZLEK-S4.
- FIZLEK-S4 (receptory i zmysły): od 03.12.2026 źródło wiodące Ganong — rozdział, klucze i hasła według Ganonga; Konturek tylko jako „Według innych źródeł”, gdy Ganong nie rozstrzyga.

## Stomatologia: wsad z folderu Darka (05.12.2026)

- Kanon stomy: Traczyk i Górski (równorzędne, klucz wg książki, z której pochodzi zdanie; spory w PROJEKT). Nie Konturek.
- Nowe ID: SBA `physio-exam-608+`, CX `physio-cx-366+`, P/F `physio-kol-387+`, MCQ `physio-kol-NNN-m1` (każdy zestaw P/F stomy ma `-m1` w PHYS-Sx). Batche `FIZSTO-2026-12`, `FIZSTO-KOL-2026-12`, `FIZSTO-M1-2026-12`.
- Wystąpienia: batch_label = nazwa pliku z folderu `Fizjologia (STO)` (`FIZSTO-e2025-1`, `FIZSTO-k6-uklad_krazenia-2025-1`), serie `FIZSTO-k<n>-<slug>`, `FIZSTO-egzamin`, `FIZSTO-rozboje`, `FIZSTO-male_teorie`.
- Bloki P/F stomy: 9 osobnych `fizjologia-sto-k1…k9` (jak kolokwia), stare 5 łączonych wyłączone.
- Raport: `raporty/2026-12-05-fizjologia-sto-audyt-i-wsad.md`, decyzje: `raporty/2026-12-05-fizjologia-sto-decyzje.md`.

## Stomatologia: klucze i Doczytaj (05.12.2026, wieczór)

- Klucze: Górski + Traczyk, jawnie przestarzałe → wiedza aktualna; ciśnienie tętnicze tylko wg ESC 2024. Poprawione 34 pytania (lista i log `question_edits` w raporcie `raporty/2026-12-05-fizjologia-sto-klucze-i-doczytaj.md`).
- Doczytaj w podręczniku działa dla wszystkich pytań PHYS-* (2788). Sekcje PHYS mają `concept_ids`, nowe pytania mają 1–4 hasła (transfer 0.15). Lustro w repo: PR KursNaLDEK#384 (do merge).
- Do zrobienia fabryką haseł: 23 brakujące hasła (serotonina, cytokiny, immunoglobuliny, istota szara i biała i in.; lista w raporcie). Do poprawy: sedno `phys-uklady-buforowe-krwi` / `phys-bufor-wodoroweglanowy` (największa pojemność = hemoglobinowy wg Górskiego).

- **Klucz prowadzących (13.12.2026):** zestawy P/F z kolokwiów z kartkami prowadzących mają ich klucz; rozbieżność z nauką opisana w wyjaśnieniu („Na zajęciach przyjmuje się…” / „Według aktualnej fizjologii…”, akapit „Uwaga do klucza”); `-m1` tylko ze zdań bezspornych. Blok 1 (pobudliwość): 2027-1 (20) + 2027-2 (40).
- **Filtr lat w trybie P/F (13.12.2026):** `kolos_scopes.year_filters` daje na karcie przełącznik „Wszystkie lata / Tylko N-1/N” (rok akademicki; w bazie rok sesji); włączony dla `fizjologia-lek-k1` = {2027}.
