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

## Lekarski (stan 03.12.2026)

- Na prod (ukryte): tematy FIZLEK-S1…S9 (egzamin), FIZLEK-SEM-S1…S9 (kolokwium P/F), FIZLEK-CX (małe teorie); 4141 pytań, źródła Konturek i Jochem (ustalenia Darka w `projekt-darek/dokumenty/claude/FIZJOLOGIA-LEK-*.md`).
- Kolokwia lekarskie: 9 osobnych (pobudliwość, krew, nerwowy, receptory, oddechowy, krążenie, wydalniczy, pokarmowy z metabolizmem i termoregulacją, hormony z rozrodczym), format jak stoma (5 zdań, zaznacz prawdziwe). Zakresy `kolos_scopes` `fizjologia-lek-k1…k9`, `is_active = false`.
- Publikacja = `is_active = true` dla pytań FIZLEK-* i zakresów + zdjęcie `lek-fizjologia` z `HIDDEN_CATALOG_SUBJECT_IDS` (PR). Przedtem: listy w `FIZJOLOGIA-LEK-DECYZJE.md` (340 zmian klucza, 775 sporów, 106 do weryfikacji, 136 norm) i decyzja o 193 pytaniach `cx_fizlek_*` w PHYS-CX (duplikaty FIZLEK-CX).
- Hormony i układ rozrodczy (LEK) to osobne tematy: FIZLEK-S9/SEM-S9 „Hormony”, FIZLEK-S10/SEM-S10 „Układ rozrodczy” (03.12.2026). Regulacja prolaktyny i oksytocyny = hormony; laktacja, poród, ciąża = rozrodczy. Kolokwium 9 (jedna seria w źródle) obejmuje oba.
