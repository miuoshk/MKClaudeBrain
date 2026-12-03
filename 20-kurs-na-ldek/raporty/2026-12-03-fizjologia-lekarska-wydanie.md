# Fizjologia lekarska: wydanie (03.12.2026)

## Wynik na produkcji
- Kafel `lek-fizjologia` odkryty. Rycina przedmiotu: serce (Köhler, domena publiczna), na obu kierunkach (karta przedmiotu, fiszki, okładka Podręcznika).
- Pytania: 4141 FIZLEK-* aktywnych (2635 jednokrotnego wyboru z UFO 3.0, 1506 prawda/fałsz). 9 zakresów kolosa `fizjologia-lek-k1…k9` (kolejność z zeszłego roku: krew, pobudliwość, receptory, nerwowy, krążenie, oddechowy, wydalniczy, hormony z rozrodczym, pokarmowy). Każde P/F ma odpowiednik ABCDE `-m1` w temacie egzaminacyjnym.
- Klucze: według Konturka; zmienione w ok. 70 pytaniach (kategoria A: sprzeczne także z Konturkiem / w banku, dwie albo zero dobrych odpowiedzi; rażące błędy; C: tylko wyjaśnienie). Lista: KursNaLDEK `docs/fizjologia/FIZLEK-KLUCZE-DO-DECYZJI.md`.
- 193 stare pytania `cx_fizlek_*` w stomatologicznym PHYS-CX wyłączone (duplikaty FIZLEK-CX), poza 7 osadzonymi w rozdziale PHYS-CX (przywrócone).
- Podręcznik: 10 rozdziałów FIZLEK-S1…S10 (Konturek wyd. 3), 133 sekcje; redakcja → niezależna recenzja merytoryczna z kontrolą spójności z pytaniami → ryciny → recenzja rycin → dopasowanie do kluczy; solver 1,0 (10/10). Miejsca, gdzie Konturek jest nieaktualny: wersja Konturka główna + „Nowsze ujęcie: …”.
- Ryciny: 121 wycinków z Konturka (`lit-phys-fizlek-*`, quote) + 52 schematy zsvg v2 (`phys-fizlek-*`) + algorytm odczytu gazometrii (S2). 18 wycinków wycofanych (`ordered`) za błędy druku widoczne na obrazie (osie, wzory, terminy) albo sprzeczność z rozdziałem.
- Hasła: 787 opublikowanych `phys-lek-*` (+2 szkice: choroba lokomocyjna, hormony tkankowe), 1167 kart `fizlek-sN-kNNN`; każde pytanie ma hasło; niezależna recenzja we wszystkich 10 tematach. Hasła podpięte do sekcji: „Doczytaj w podręczniku” działa przy 3535/4141 pytań (85%).

## Kod (KursNaLDEK)
- #363: podręcznik, atlas i fiszki filtrowane po kierunku tematu (`lib/content/topicTrackVisibility.ts`, `features/shared/server/topicTrackScope.ts`); odkrycie kafla; rycina serca; Konturek w `quoteSources`, wycinarka i `strona.py`; solver `--include-inactive`.
- #365: kody tematów FIZLEK (prefiks 2–6 liter, S/SEM-S z 1–2 cyframi) w `topicCode`, `offlineUrls`, `sw.js`, `entrySchema`, `subjectCards`; rejestr haseł PHYS|FIZLEK.
- #368: karta przedmiotu bez tematów z puli kolokwium.
- #371: hasła, domknięcie rozdziałów, importer bierze kolejność FIZLEK z `topics.display_order`, plik migracji `study_blocks`.
- Migracja prod `study_blocks_code_fizlek` (zgoda Miłosza): wzór kodu bloku rozluźniony, 10 bloków FIZLEK.
- Osobna sesja: #372 (błąd React #441 na /osiagniecia, który psuł audyt ekranów) — nie zmergowane.

## Jak (dla następnych przedmiotów)
- Rozdziały: wycinek książki ze znacznikami `[s.N]` (pypdf, offset stron) + zrzut pytań tematu z kluczem jako baza spójności; redaktor zapisuje konflikty rozdział–klucz zamiast naginać tekst.
- Agenci prowadzący nie mogą orkiestrować własnych agentów (wyniki trafiają do sesji głównej, prowadzący kończy turę) — fabryka haseł działa sekwencyjnie w prowadzącym + osobny niezależny recenzent; limit 64 agentów w sesji.
- Ładowanie bez `psql`: parser SQL → JSON → PostgREST z kluczem serwisowym (`.env.local`), zmiany kluczy patchami per pytanie.
- Pułapki: import rycin nie patrzy na `status` (filtr `--tylko`), import rozdziałów wymaga aktywnych pytań, kart haseł nie da się importować per temat.

## Otwarte
- 606 pytań z hasłem bez sekcji (głównie S10: hasła w 7 z 12 sekcji).
- FIZLEK-CX (194 pytania, małe teorie): bez rozdziału — kanon Jochem „Skrypt do ćwiczeń” (nie ma go na Macu Miłosza).
- Nakładanie haseł między tematami (S1↔S3, S2↔S7↔S9) — linki `zob`, bez scalania.
- Ramki POZA sprawdzone głównie po abstraktach.
