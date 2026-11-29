# Bazy CEM LDEK: zdrowie publiczne, medycyna ratunkowa, orzecznictwo, bioetyka i prawo medyczne — raport (2026-11-05)

Supabase `unfcpipxraiyacyzqanh`, przedmioty `ldek-zdrowie-publiczne`, `ldek-medycyna-ratunkowa`, `ldek-orzecznictwo`, `ldek-bioetyka-prawo-medyczne`. `source='cem'`, UFO 3.0 (`blocks_status='reviewed'`, `blocks_source='writer'`).

## 1. Stan w bazie

| Przedmiot | batch_label | source_code | Pytań | Aktywnych |
|---|---|---|---|---|
| Zdrowie publiczne | cem_zpu_ldek_2026/1 | CEM-ZPU1-001…083 (bez 080 — luka w źródle), CEM-ZPU2-001…031 | 113 | 113 |
| Medycyna ratunkowa | cem_mra_ldek_2026/1 | CEM-MRA1-001…119, CEM-MRA2-001…030 | 149 | 146 |
| Orzecznictwo | cem_orz_ldek_2026/1 | CEM-ORZ1-001…063, CEM-ORZ2-001…015 | 78 | 78 |
| Bioetyka i prawo medyczne | cem_bip_ldek_2026/1 | CEM-BIO1-001…115, CEM-BIO2-001…022 | 137 | 137 |
| **Razem** | | | **477** | **474** |

- **Nowe tematy:**
  - ZPU-01 … ZPU-05
  - MRA-01 … MRA-05
  - ORZ-01 … ORZ-04
  - BIP-01 … BIP-05 (prefiks BIO jest zajęty przez biochemię)
- **Liczniki:** `question_count` zsynchronizowany i równy liczbie aktywnych pytań.
- **Kontrola po wsadzie:** dla każdego z 477 wierszy porównałem w Postgresie md5 z:
  - tematu, trzonu, opcji, klucza,
  - zasady, wyjaśnienia, pułapki,
  - komentarzy do dystraktorów i stwierdzeń (uzasadnienie, etykieta, korekta),
  - flag tasowania i aktywności.

  Wynik: **0 rozjazdów** względem plików lokalnych. Wyjaśnienia wyrenderował trigger, żadne pytanie nie zostało bez `explanation`.
- **Typy pytań:** 435 SBA, 42 statement_set.
- **Rozkład kluczy:** a 94, b 101, c 99, d 97, e 86.

## 2. Jak powstały klucze

CEM nie podaje kluczy. Literatury podręcznikowej do tych przedmiotów praktycznie nie ma, więc źródłem były przepisy i wytyczne:

- **Akty prawne** (ok. 70 tekstów jednolitych z API Sejmu, wersje ≤ 2023 i aktualne): ustawa o zawodach lekarza, ustawa o prawach pacjenta, ustawa o izbach lekarskich, ustawa o działalności leczniczej, ustawa zasiłkowa, ustawa o emeryturach i rentach z FUS, ustawa o systemie ubezpieczeń społecznych, ustawa wypadkowa, ustawa o KRUS, ustawa o rehabilitacji osób niepełnosprawnych, ustawa o PRM, ustawa o zdrowiu publicznym, ustawa o chorobach zakaźnych, Kodeks karny, Kodeks cywilny, Kodeks pracy oraz rozporządzenia (dokumentacja medyczna, choroby zawodowe, orzekanie, e-ZLA, biegli, kierowcy, DPK, KPP).
- **KEL:** tekst obowiązujący od 1.01.2025 i zestawienie NRL 3/24/IX z brzmieniem KEL 2003.
- **Wytyczne ERC 2015/2021:** głównie polskie tłumaczenia PRC.
- **Inne:** WHO, NFZ, AOTMiT, NIZP PZH, ZUS.

Proces:

- **17 pisarzy:** klucz, temat i bloki UFO 3.0 z dowodem w PROJEKT. Cytaty z aktów i z KEL (ok. 600) narzędzie potwierdziło dosłownie.
- **8 ślepych rozwiązujących:** pracowali bez dostępu do kluczy pisarzy.
- **Zgodność w 1. rundzie:** **465/477 (97,5%)**.
- **12 rozbieżności rozstrzygnął rozjemca ze źródłem:** 11 kluczy pisarza utrzymał, 1 zmienił: **CEM-MRA1-118 → a** (tłumaczenie PRC ERC 2021 podaje dosłownie brzmienie opcji B, więc fałszywa jest opcja A, 0,5°C/min).

**Zasada klucza:** obowiązuje odpowiedź oczekiwana przez CEM w dacie bazy (18.12.2023 / 27.11.2024). Rok wytycznych podany w trzonie jest wiążący. Jeśli prawo albo wytyczne zmieniły się później, wyjaśnienie zawiera rzeczowe zdanie o stanie obecnym (lista w sekcji 5).

## 3. Zmiany treści względem PDF CEM (tylko błędy techniczne)

| Kod | Zmiana |
|---|---|
| CEM-MRA1-012 | Opcje w PDF zepsute konwersją na format czasu („03:01”, „30:02:00”). Przywrócone proporcje: 3 : 1, 5 : 1, 5 : 2, 15 : 2, 30 : 2. |
| CEM-MRA1-016 | Opcja B: uszkodzony znak „10/`” zamieniony na „10/min”. |
| CEM-ZPU1-024 | Tabela-rycina przepisana na tekst (3 wiersze z liczebnościami). |
| CEM-MRA1-087 | Końcówka trzonu („są czynnikami ryzyka:”) przeniesiona pod listę stwierdzeń. |
| CEM-ORZ1-031 | Opcje to same litery kodów (A–E), więc tasowanie wyłączone. |

## 4. Do zrobienia ręcznie

- **Ryciny EKG** (pytania wgrane jako **nieaktywne**). Po dodaniu ryciny w adminie trzeba je aktywować. Pliki PNG leżą w `Downloads/Baza pozostale/ryciny_EKG/`.
  - CEM-MRA1-015 → **mra-03-006** (częstoskurcz komorowy z tętnem)
  - CEM-MRA1-028 → **mra-01-008** (migotanie komór)
  - CEM-MRA1-049 → **mra-01-015** (migotanie komór z łyżek)

## 5. Do recenzji (człowiek)

**Wady treści CEM, które klucz obchodzi najlepszą dostępną opcją** (treść zostawiona zgodnie z zasadą „CEM w oryginale”; decyzja o ewentualnej zmianie należy do właściciela):

- **CEM-ZPU2-013 (zpu-04-018):** wszystkie 4 stwierdzenia to kryteria skriningu, a opcje to same pary. Klucz e. Propozycja: dodać zestaw „1, 2, 3 i 4”.
- **CEM-BIO1-113 (bip-04-032):** dwie opcje „nie są” zadaniem OIL — rejestr techników dentystycznych i Centralny Rejestr Lekarzy (prowadzi go NRL). Klucz e.
- **CEM-BIO2-017 (bip-03-050):** żadna opcja nie oddaje kryterium z art. 43 ustawy o prawach pacjenta. Klucz a.
- **CEM-BIO2-015 (bip-03-048):** opcje B i C mają identyczne brzmienie (duplikat w źródle).
- **CEM-ZPU2-001 (zpu-04-017):** opis pasuje do profilaktyki III fazy, której nie ma wśród opcji. Klucz: „wtórna”.
- **CEM-MRA1-074 (mra-04-014):** brak zestawu z wszystkimi prawdziwymi stwierdzeniami (1, 3, 5). Zapisane jako SBA.
- **CEM-MRA1-045 (mra-01-013):** klucz zawiera drogę dotchawiczą. Od ERC 2010 leki w NZK podaje się tylko dożylnie lub doszpikowo.
- **Literówki i drobne wady zostawione w treści:**
  - BIO1-007 („obwieszczenie” zamiast komunikatu)
  - BIO1-063 (literówki w opcjach c i e)
  - BIO1-084 (stwierdzenie dłuższe niż 200 znaków, więc pytanie zapisane jako SBA)
  - MRA1-038 (kołnierz Schantza)
  - MRA1-079 (bolus 0,5 mg dożylnie w opcji klucza)
  - MRA1-116 („głęboka” temperatura 33°C)
  - ORZ1-015 (papierowe druki ZLA)
  - ORZ2-011 („wymiary”)
  - ZPU1-026 (SARS-CoV, lata 2019–2020)

**Klucz z pewnością 1 lub spór średni/wysoki:**

- BIO1-010 (bip-03-004): sprzeciw osoby bliskiej, klucz d — sąd (art. 40 ust. 3a–3b u.z.l.). Ślepy rozwiązujący wybrał ten sam klucz.
- BIO1-044 (bip-02-007), BIO1-101, BIO2-005
- MRA1-003 (mra-01-002): diureza „około” — 30 ml/h według ERC 2021, a według ERC 2015 ok. 70 ml/h
- MRA1-004: START, odroczona = zielony w polskiej nomenklaturze
- MRA1-051, MRA1-059: odma prężna; ATLS 10 zaleca IV–V międzyżebrze
- MRA1-062 (rękoczyn Esmarcha)
- MRA1-093
- MRA1-109
- MRA1-114
- MRA1-118 (niska po rozjemcy)
- MRA2-006
- MRA2-014 (mra-03-038): próg hipoglikemii 60 mg/dl, w części podręczników 50 mg/dl
- MRA2-030 (mra-01-040): „dziecko” według ERC 2021 = 0–18 lat
- ORZ2-014: biegły przy kilku sądach okręgowych
- ZPU1-005 (zpu-04-001): filary promocji zdrowia, brak pierwotnego źródła
- ZPU1-020: udział NFZ w wydatkach na stomatologię to szacunek

**Aktualność — klucz według daty bazy, wyjaśnienie opisuje stan obecny:**

- **Nowy KEL od 1.01.2025:**
  - BIO1-012, -030, -043, -044, -045, -052, -062, -086, -090, -094, -096, -107
  - BIO2-001, -005, -013
  - Zmiany merytoryczne: BIO1-055 (art. 19 bez zakazu sprzeciwu wobec konsultacji), BIO1-080 (brak przepisu o towarzystwach), BIO1-081 (art. 71 zamiast zakazu reklamy)
- **Deklaracja Helsińska 2024:** BIO1-061
- **e-ZLA od 1.12.2018:** ORZ1-049, ORZ1-050
- **Art. 17 ustawy zasiłkowej:** ORZ1-010 (zmiany 13.04.2026 i 1.01.2027)
- **Art. 283 Kodeksu pracy:** ORZ2-009 (grzywny od 8.07.2026)
- **Ustawa o badaniach klinicznych 2023:** ZPU2-024
- **Ustawa o zawodach lekarza:** BIO1-026 (próg 13 lat w art. 25)
- **ERC:** MRA1-045 (droga dotchawicza)

## 6. Ryzyka

- **Medycyna ratunkowa:** pełne teksty ERC 2021 są za paywallem.
  - Dowody to głównie fragmenty polskich tłumaczeń PRC i innych stron (WebFetch). Nie potwierdzono ich automatycznie znak w znak, w przeciwieństwie do cytatów z aktów i KEL.
  - Ślepe rozwiązania w MRA częściowo opierały się na wiedzy o wytycznych bez lektury źródła.
- **Zdrowie publiczne:** część pytań (epidemiologia, demografia, modele teoretyczne) stoi na wiedzy ogólnej (`wiedza-ogólna` w PROJEKT), bez jednego kanonicznego źródła.
- **Bloki UFO:** przeszły automatyczne bramki kontraktu (0 FAIL) i dowody. Ślepej recenzji redakcyjnej bloków nie robiono, ślepo sprawdzone są tylko klucze.

## 7. Mapowanie i pliki

`select source_code, id, topic_id, correct_option_id from questions where batch_label in ('cem_zpu_ldek_2026/1','cem_mra_ldek_2026/1','cem_orz_ldek_2026/1','cem_bip_ldek_2026/1') order by source_code;`

Pliki robocze sesji:

- `/home/claude/praca/*.txt` — bloki i PROJEKT z dowodami
- `final/final.jsonl` — wsad
- `slepe/*.tsv` — ślepe rozwiązania
- `rozjemca/werdykty.tsv`
- `zrodla/akty/` — teksty aktów
