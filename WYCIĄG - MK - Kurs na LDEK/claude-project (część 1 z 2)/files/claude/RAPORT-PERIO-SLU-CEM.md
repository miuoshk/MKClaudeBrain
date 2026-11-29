# Raport: baza CEM periodontologia + choroby błony śluzowej (2026-10-22)

Źródło: oficjalna baza CEM LDEK „Periodontologia” — 2 pliki (cz. 1: 194 pyt., cz. 2: 116 pyt.). Razem **310 pytań** w Supabase, `source='cem'`, `batch_label='cem_per_ldek_2026/1'`, `source_code` CEM-PER1-NNN / CEM-PER2-NNN, wszystkie `blocks_status='reviewed'` (UFO 3.0).

## Co zrobiono
- Parsowanie PDF → normalizacja (zestawy 1–N w trzonie, opcje a–e).
- Rozwiązanie kluczy (CEM ich nie podaje) przez pisarzy + **ślepą recenzję** (zgodność 303/305 w 1. rundzie; 26 pytań w 2. rundzie, 2 recenzentów: 25/26 i 26/26).
- Przydział do tematów: PER-01…16 (Górska, Periodontologia) i SLU-01…14 (Górska, Choroby błony śluzowej 2023).
- Wyjaśnienia UFO 3.0 z cytatami [s.N] z obu książek; bramki: 0 FAIL / 0 WARN / 0 niepotwierdzonych cytatów.
- 114 pytań ma poprawioną treść względem CEM (doprecyzowany trzon lub opcje, aktualna nomenklatura, literówki) — tak, by pytanie było poprawne dziś i klucz był jedyny.
- Wyłączone tasowanie opcji (opcje odwołują się do liter): CEM-PER1-047, -110, -209; CEM-PER2-020, -028, -031, -040, -094.
- Kontrola po wgraniu: hash treści/opcji/klucza/bloków zgodny 310/310.

## Rozkład na tematy
- PER-01: 9
- PER-02: 21
- PER-03: 8
- PER-04: 31
- PER-05: 13
- PER-06: 2
- PER-07: 2
- PER-08: 26
- PER-09: 9
- PER-10: 6
- PER-11: 3
- PER-12: 2
- PER-15: 1
- PER-16: 7
- SLU-01: 3
- SLU-02: 7
- SLU-03: 6
- SLU-04: 32
- SLU-05: 6
- SLU-06: 7
- SLU-07: 4
- SLU-08: 60
- SLU-09: 28
- SLU-10: 2
- SLU-11: 6
- SLU-12: 2
- SLU-13: 2
- SLU-14: 5

## ⚠️ Skażone źródła na Drive
W PDF-ach rozdziałów perio na Drive (właściciel dadik942) są **podrzucone fałszywe zdania** — w samych PDF (strony przebudowane z pasków obrazu), nie tylko w txt:
- PER-7 s.76, PER-8 s.108/116/120, PER-11 s.176, PER-12 s.195 (m.in. „żółcian papajowy” zamiast błękitu toluidyny, „zieleń indometacyny” zamiast zieleni indocyjaninowej).
- Poprawione tylko lokalnie w txt użytych do wyjaśnień; **pliki na Drive trzeba podmienić na czyste**.
- Przy okazji poprawiono 6 starych pytań perio w bazie (per-01-016, per-01-023, per-04-028, per-09-003, per-09-011, per-09-026).
- Ograniczenia: PER-13–15 sprawdzone tylko angielskim OCR; SLU-4 s.43 ma pomieszane sekcje w txt.

## Klucze z adnotacją sporu (spór-klucza)
Grupa Gwieździńskiego (stany przednowotworowe) opiera się na słabszych źródłach (notatki + książka s.77, s.83).

- CEM-PER1-002 → `per-03-021`: [siła: średnia] nie da się ustalić, do jakiej grupy wiekowej odnosił się oryginał; po doprecyzowaniu trzonu klucz 1–6% jest jedyny
- CEM-PER1-185 → `per-03-026`: [siła: niska] w ocenie ryzyka nawrotu (model heksagonalny PRA) liczba kieszonek resztkowych jest czynnikiem ryzyka; po doprecyzowaniu trzonu do stopnia 2017 klucz jest jedyny
- CEM-PER1-056 → `per-04-037`: [siła: niska] nazwa „modyfikowane przez czynniki ogólne związane z układem hormonalnym” pochodzi z klasyfikacji AAP 1999; w klasyfikacji 2017 cukrzyca to hiperglikemia jako ogólny czynnik
- CEM-PER1-174 → `per-04-045`: [siła: niska] s.45 wymienia odsetek kieszonek z dodatnim BoP wśród parametrów badania poprzedzającego kwalifikację do stadium, ale tabela 4.4 i konsensus 2017/2018 nie używają BoP jako kr
- CEM-PER1-214 → `per-04-049`: [siła: niska] tabela chorób ogólnych (s.48) wymienia „Leki” w grupie czynników wpływających na powstawanie chorób przyzębia, ale dotyczy to modyfikacji zapalenia przyzębia, a nie martwicy
- CEM-PER1-045 → `per-11-029`: [siła: niska] w CIST wysięk ropny jest oznaczony jako „±” (nie warunek konieczny etapu C); jako objaw aktywnej infekcji uznany za uzasadniający; inne zestawy z 3) nie bronią się lepiej
- CEM-PER1-055 → `per-08-038`: [siła: niska] c — instrumentacja poddziąsłowa przy 26 też drenuje ropień; d jako jedyna opcja wprost nazywa drenaż, a pełne SRP kwadrantu nie jest leczeniem stanu ostrego
- CEM-PER1-007 → `per-09-031`: [siła: niska] próg wyprowadzono z porównania SRP z operacją płatową Widmana, którą książka zalicza do technik resekcyjnych; dlatego opcję „chirurgii resekcyjnej” zamieniono (patrz fix.jso
- CEM-PER1-218 → `per-09-035`: [siła: niska] wytyczne EFP S3 (2020) dopuszczają EMD w furkacjach II stopnia zębów trzonowych dolnych; największy zysk PD i CAL nadal dotyczy podtrzymujących ubytków śródkostnych
- CEM-PER1-171 → `per-16-034`: [siła: niska] okres okołomenopauzalny i miejscowe czynniki retencyjne bywają wymieniane jako czynniki ryzyka zapalenia dziąseł; najsilniej udokumentowanym stanem pozostaje niewyrównana cu
- CEM-PER1-222 → `per-16-037`: [siła: niska] metaanalizy sugerują spadek aktywności RZS (DAS28) po leczeniu periodontologicznym, przy niskiej jakości dowodów; klucz 5 i 6 zostaje
- CEM-PER1-125 → `slu-02-019`: [siła: niska] w piśmiennictwie anglojęzycznym afty małe opisuje się jako płytkie owrzodzenia (minor ulcers); w polskiej terminologii i w opisie klinicznym aft małych wykwitem jest nadżerk
- CEM-PER2-047 → `slu-04-056`: [siła: niska] rak płaskonabłonkowy jamy ustnej nie jest chorobą definiującą AIDS, ale jego ryzyko w HIV jest podwyższone, więc czerniak pozostaje jedyną opcją spoza nowotworów typowych
- CEM-PER2-027 → `slu-11-020`: [siła: niska] w kryteriach EULAR/ACR 2019 limfopenia nie jest osobnym kryterium (jest w SLICC 2012 i w opisie powikłań hematologicznych SLE), a wejściem jest ANA ≥ 1:80; zestaw „wszystkie
- CEM-PER1-051 → `slu-08-032`: [siła: średnia] dawna opcja e „samodzielnie nie powoduje zmian” sprzeczna z wyd. 2023 (alkohol jako czynnik drażniący) — opcję zmieniono; odsetki 80/70/50/10% bez pokrycia w źródle
- CEM-PER1-082 → `slu-08-033`: [siła: niska] skład grup Gwieździńskiego spoza książki (Bowen — wysokie; melanoza ograniczona, kiła III — niskie), potwierdzony w GWIEZDZINSKI.md; klucz bez zmian
- CEM-PER1-083 → `slu-08-034`: [siła: niska] skuteczność retinoidów w leukoplakii przejściowa, częste nawroty; „można zastosować” pozostaje prawdziwe
- CEM-PER1-090 → `slu-08-035`: [siła: średnia] skład grup Gwieździńskiego spoza książki (rogowacenie ciemne — średnie); klucz bez zmian, do weryfikacji w źródłach; przy negatywnej weryfikacji zamienić opcję c
- CEM-PER1-093 → `slu-08-036`: [siła: niska] skład grup Gwieździńskiego spoza książki (rogowacenie ciemne — średnie, kiła — niskie), potwierdzony w GWIEZDZINSKI.md; klucz bez zmian
- CEM-PER1-103 → `slu-08-037`: [siła: niska] skuteczność retinoidów w leukoplakii przejściowa; zastosowanie pozostaje prawdziwe; witamina A miejscowo bywa stosowana keratoplastycznie na nadżerki, ale nie jako leczenie
- CEM-PER2-040 → `slu-08-063`: [siła: średnia] klucz e wymaga zaliczenia 3 (rogowacenie ciemne) i 5 (skóra pergaminowa) do grupy średniego ryzyka — tego nie potwierdza książka (s.77 wymienia grupę z „m.in.”: leukoplaki
- CEM-PER2-094 → `slu-08-080`: [siła: niska] lokalizacja — erytroplakia najczęściej na podniebieniu miękkim, ale jej lokalizacje pokrywają się z leukoplakią (dno, język, policzek), więc nie jest cechą odróżniającą
- CEM-PER2-017 → `slu-08-060`: [siła: niska] klucz a z jednego polskiego źródła (Marciszyn 2015 za Górską 2011) i jednej serii (Kaugars 1993, warga dolna 33%); podręcznik milczy; ślepy recenzent A wybrał c

## Mapowanie CEM → ID
| kod CEM | id | temat | klucz |
|---|---|---|---|
| CEM-PER1-001 | per-04-031 | PER-04 | d |
| CEM-PER1-002 | per-03-021 | PER-03 | a |
| CEM-PER1-004 | slu-03-015 | SLU-03 | d |
| CEM-PER1-005 | slu-09-029 | SLU-09 | d |
| CEM-PER1-006 | slu-04-029 | SLU-04 | b |
| CEM-PER1-007 | per-09-031 | PER-09 | a |
| CEM-PER1-008 | slu-07-017 | SLU-07 | e |
| CEM-PER1-009 | slu-08-027 | SLU-08 | b |
| CEM-PER1-011 | per-16-031 | PER-16 | a |
| CEM-PER1-012 | per-05-026 | PER-05 | e |
| CEM-PER1-013 | per-02-031 | PER-02 | c |
| CEM-PER1-015 | per-10-023 | PER-10 | e |
| CEM-PER1-016 | slu-08-028 | SLU-08 | b |
| CEM-PER1-017 | per-16-032 | PER-16 | b |
| CEM-PER1-019 | slu-09-030 | SLU-09 | c |
| CEM-PER1-020 | per-02-032 | PER-02 | e |
| CEM-PER1-022 | per-04-032 | PER-04 | e |
| CEM-PER1-023 | slu-04-030 | SLU-04 | e |
| CEM-PER1-024 | slu-08-029 | SLU-08 | b |
| CEM-PER1-027 | per-08-033 | PER-08 | d |
| CEM-PER1-028 | per-08-034 | PER-08 | e |
| CEM-PER1-029 | per-04-033 | PER-04 | c |
| CEM-PER1-030 | per-04-034 | PER-04 | e |
| CEM-PER1-031 | slu-06-015 | SLU-06 | d |
| CEM-PER1-032 | per-03-022 | PER-03 | b |
| CEM-PER1-033 | slu-08-030 | SLU-08 | a |
| CEM-PER1-035 | per-03-023 | PER-03 | b |
| CEM-PER1-036 | slu-09-031 | SLU-09 | a |
| CEM-PER1-037 | per-02-033 | PER-02 | c |
| CEM-PER1-038 | slu-08-031 | SLU-08 | e |
| CEM-PER1-039 | slu-03-016 | SLU-03 | e |
| CEM-PER1-040 | per-08-035 | PER-08 | a |
| CEM-PER1-041 | per-04-035 | PER-04 | a |
| CEM-PER1-042 | slu-14-013 | SLU-14 | d |
| CEM-PER1-043 | per-08-036 | PER-08 | b |
| CEM-PER1-044 | slu-04-031 | SLU-04 | a |
| CEM-PER1-045 | per-11-029 | PER-11 | a |
| CEM-PER1-046 | per-04-036 | PER-04 | b |
| CEM-PER1-047 | per-09-032 | PER-09 | e |
| CEM-PER1-048 | per-16-033 | PER-16 | a |
| CEM-PER1-049 | per-08-037 | PER-08 | d |
| CEM-PER1-050 | per-02-034 | PER-02 | c |
| CEM-PER1-051 | slu-08-032 | SLU-08 | e |
| CEM-PER1-055 | per-08-038 | PER-08 | d |
| CEM-PER1-056 | per-04-037 | PER-04 | b |
| CEM-PER1-057 | slu-06-016 | SLU-06 | a |
| CEM-PER1-058 | slu-05-019 | SLU-05 | d |
| CEM-PER1-059 | slu-09-032 | SLU-09 | c |
| CEM-PER1-060 | per-02-035 | PER-02 | d |
| CEM-PER1-061 | per-09-033 | PER-09 | b |
| CEM-PER1-062 | per-01-031 | PER-01 | b |
| CEM-PER1-063 | per-04-038 | PER-04 | e |
| CEM-PER1-064 | slu-13-011 | SLU-13 | a |
| CEM-PER1-067 | slu-04-032 | SLU-04 | a |
| CEM-PER1-068 | slu-09-033 | SLU-09 | a |
| CEM-PER1-069 | per-01-032 | PER-01 | c |
| CEM-PER1-071 | slu-09-034 | SLU-09 | b |
| CEM-PER1-072 | slu-09-035 | SLU-09 | a |
| CEM-PER1-073 | per-08-039 | PER-08 | a |
| CEM-PER1-074 | per-08-040 | PER-08 | e |
| CEM-PER1-075 | slu-05-020 | SLU-05 | d |
| CEM-PER1-076 | slu-04-033 | SLU-04 | e |
| CEM-PER1-077 | slu-02-015 | SLU-02 | e |
| CEM-PER1-078 | per-08-041 | PER-08 | d |
| CEM-PER1-079 | slu-02-016 | SLU-02 | e |
| CEM-PER1-080 | per-02-036 | PER-02 | d |
| CEM-PER1-081 | slu-04-034 | SLU-04 | c |
| CEM-PER1-082 | slu-08-033 | SLU-08 | c |
| CEM-PER1-083 | slu-08-034 | SLU-08 | b |
| CEM-PER1-084 | per-08-042 | PER-08 | a |
| CEM-PER1-085 | slu-02-017 | SLU-02 | c |
| CEM-PER1-087 | per-03-024 | PER-03 | c |
| CEM-PER1-088 | slu-04-035 | SLU-04 | b |
| CEM-PER1-089 | per-15-013 | PER-15 | c |
| CEM-PER1-090 | slu-08-035 | SLU-08 | e |
| CEM-PER1-091 | per-08-043 | PER-08 | e |
| CEM-PER1-093 | slu-08-036 | SLU-08 | e |
| CEM-PER1-096 | slu-07-018 | SLU-07 | b |
| CEM-PER1-097 | per-02-037 | PER-02 | d |
| CEM-PER1-098 | slu-04-036 | SLU-04 | b |
| CEM-PER1-100 | slu-09-036 | SLU-09 | d |
| CEM-PER1-101 | slu-04-037 | SLU-04 | e |
| CEM-PER1-102 | slu-01-015 | SLU-01 | d |
| CEM-PER1-103 | slu-08-037 | SLU-08 | d |
| CEM-PER1-104 | per-04-039 | PER-04 | b |
| CEM-PER1-105 | slu-04-038 | SLU-04 | e |
| CEM-PER1-106 | slu-04-039 | SLU-04 | d |
| CEM-PER1-107 | slu-13-012 | SLU-13 | c |
| CEM-PER1-108 | slu-03-017 | SLU-03 | c |
| CEM-PER1-109 | slu-09-037 | SLU-09 | d |
| CEM-PER1-110 | slu-09-038 | SLU-09 | c |
| CEM-PER1-111 | per-04-040 | PER-04 | a |
| CEM-PER1-112 | slu-09-039 | SLU-09 | c |
| CEM-PER1-113 | per-02-038 | PER-02 | e |
| CEM-PER1-114 | per-08-044 | PER-08 | e |
| CEM-PER1-115 | slu-09-040 | SLU-09 | c |
| CEM-PER1-116 | slu-02-018 | SLU-02 | d |
| CEM-PER1-117 | slu-10-011 | SLU-10 | a |
| CEM-PER1-118 | slu-11-017 | SLU-11 | d |
| CEM-PER1-119 | slu-04-040 | SLU-04 | e |
| CEM-PER1-120 | slu-04-041 | SLU-04 | d |
| CEM-PER1-121 | slu-09-041 | SLU-09 | c |
| CEM-PER1-123 | per-02-039 | PER-02 | e |
| CEM-PER1-124 | per-08-045 | PER-08 | b |
| CEM-PER1-125 | slu-02-019 | SLU-02 | e |
| CEM-PER1-126 | per-04-041 | PER-04 | e |
| CEM-PER1-128 | slu-04-042 | SLU-04 | d |
| CEM-PER1-129 | slu-02-020 | SLU-02 | d |
| CEM-PER1-131 | slu-09-042 | SLU-09 | c |
| CEM-PER1-132 | per-05-027 | PER-05 | d |
| CEM-PER1-134 | slu-04-043 | SLU-04 | c |
| CEM-PER1-135 | slu-09-043 | SLU-09 | c |
| CEM-PER1-136 | slu-09-044 | SLU-09 | d |
| CEM-PER1-137 | slu-05-021 | SLU-05 | a |
| CEM-PER1-138 | slu-09-045 | SLU-09 | b |
| CEM-PER1-139 | slu-08-038 | SLU-08 | a |
| CEM-PER1-140 | slu-04-044 | SLU-04 | b |
| CEM-PER1-141 | per-04-042 | PER-04 | a |
| CEM-PER1-143 | slu-09-046 | SLU-09 | d |
| CEM-PER1-145 | slu-04-045 | SLU-04 | c |
| CEM-PER1-146 | per-06-017 | PER-06 | b |
| CEM-PER1-147 | per-08-046 | PER-08 | e |
| CEM-PER1-148 | per-05-028 | PER-05 | c |
| CEM-PER1-149 | slu-08-039 | SLU-08 | e |
| CEM-PER1-151 | slu-05-022 | SLU-05 | e |
| CEM-PER1-152 | slu-09-047 | SLU-09 | a |
| CEM-PER1-153 | per-04-043 | PER-04 | d |
| CEM-PER1-154 | slu-10-012 | SLU-10 | d |
| CEM-PER1-155 | per-04-044 | PER-04 | d |
| CEM-PER1-156 | slu-08-040 | SLU-08 | d |
| CEM-PER1-157 | per-05-029 | PER-05 | e |
| CEM-PER1-158 | slu-09-048 | SLU-09 | b |
| CEM-PER1-160 | slu-05-023 | SLU-05 | d |
| CEM-PER1-163 | per-01-033 | PER-01 | e |
| CEM-PER1-164 | per-02-040 | PER-02 | d |
| CEM-PER1-165 | slu-06-017 | SLU-06 | e |
| CEM-PER1-166 | slu-08-041 | SLU-08 | e |
| CEM-PER1-167 | per-07-029 | PER-07 | b |
| CEM-PER1-168 | slu-09-049 | SLU-09 | c |
| CEM-PER1-169 | per-03-025 | PER-03 | a |
| CEM-PER1-171 | per-16-034 | PER-16 | c |
| CEM-PER1-172 | slu-03-018 | SLU-03 | b |
| CEM-PER1-174 | per-04-045 | PER-04 | d |
| CEM-PER1-175 | per-08-047 | PER-08 | a |
| CEM-PER1-176 | slu-08-042 | SLU-08 | a |
| CEM-PER1-177 | slu-11-018 | SLU-11 | c |
| CEM-PER1-178 | slu-09-050 | SLU-09 | d |
| CEM-PER1-179 | slu-09-051 | SLU-09 | e |
| CEM-PER1-180 | per-02-041 | PER-02 | c |
| CEM-PER1-181 | slu-08-043 | SLU-08 | d |
| CEM-PER1-182 | per-08-048 | PER-08 | a |
| CEM-PER1-183 | per-04-046 | PER-04 | d |
| CEM-PER1-184 | slu-06-018 | SLU-06 | c |
| CEM-PER1-185 | per-03-026 | PER-03 | c |
| CEM-PER1-186 | slu-14-014 | SLU-14 | c |
| CEM-PER1-187 | slu-08-044 | SLU-08 | b |
| CEM-PER1-188 | slu-12-013 | SLU-12 | a |
| CEM-PER1-189 | slu-08-045 | SLU-08 | b |
| CEM-PER1-190 | slu-08-046 | SLU-08 | c |
| CEM-PER1-191 | slu-08-047 | SLU-08 | a |
| CEM-PER1-192 | slu-08-048 | SLU-08 | d |
| CEM-PER1-193 | slu-08-049 | SLU-08 | e |
| CEM-PER1-194 | slu-08-050 | SLU-08 | c |
| CEM-PER1-195 | slu-08-051 | SLU-08 | b |
| CEM-PER1-196 | slu-08-052 | SLU-08 | c |
| CEM-PER1-197 | slu-08-053 | SLU-08 | e |
| CEM-PER1-198 | per-04-047 | PER-04 | c |
| CEM-PER1-199 | slu-08-054 | SLU-08 | e |
| CEM-PER1-200 | slu-08-055 | SLU-08 | e |
| CEM-PER1-201 | slu-08-056 | SLU-08 | a |
| CEM-PER1-202 | slu-11-019 | SLU-11 | e |
| CEM-PER1-203 | per-02-042 | PER-02 | a |
| CEM-PER1-204 | per-16-035 | PER-16 | c |
| CEM-PER1-205 | per-16-036 | PER-16 | b |
| CEM-PER1-206 | per-08-049 | PER-08 | b |
| CEM-PER1-207 | per-10-024 | PER-10 | e |
| CEM-PER1-208 | per-04-048 | PER-04 | d |
| CEM-PER1-209 | slu-08-057 | SLU-08 | d |
| CEM-PER1-210 | slu-04-046 | SLU-04 | e |
| CEM-PER1-211 | slu-06-019 | SLU-06 | e |
| CEM-PER1-212 | slu-06-020 | SLU-06 | b |
| CEM-PER1-213 | per-09-034 | PER-09 | c |
| CEM-PER1-214 | per-04-049 | PER-04 | e |
| CEM-PER1-215 | slu-09-052 | SLU-09 | d |
| CEM-PER1-216 | slu-08-058 | SLU-08 | a |
| CEM-PER1-217 | slu-08-059 | SLU-08 | b |
| CEM-PER1-218 | per-09-035 | PER-09 | b |
| CEM-PER1-219 | per-08-050 | PER-08 | c |
| CEM-PER1-220 | per-02-043 | PER-02 | d |
| CEM-PER1-221 | per-02-044 | PER-02 | a |
| CEM-PER1-222 | per-16-037 | PER-16 | c |
| CEM-PER1-223 | per-08-051 | PER-08 | e |
| CEM-PER1-224 | per-08-052 | PER-08 | d |
| CEM-PER1-225 | per-09-036 | PER-09 | b |
| CEM-PER2-001 | per-04-050 | PER-04 | c |
| CEM-PER2-002 | per-01-034 | PER-01 | b |
| CEM-PER2-003 | per-01-035 | PER-01 | d |
| CEM-PER2-004 | per-09-037 | PER-09 | e |
| CEM-PER2-005 | per-10-025 | PER-10 | c |
| CEM-PER2-006 | per-06-018 | PER-06 | a |
| CEM-PER2-007 | per-09-038 | PER-09 | b |
| CEM-PER2-008 | per-08-053 | PER-08 | e |
| CEM-PER2-009 | per-08-054 | PER-08 | b |
| CEM-PER2-010 | per-08-055 | PER-08 | a |
| CEM-PER2-011 | per-04-051 | PER-04 | d |
| CEM-PER2-012 | per-05-030 | PER-05 | a |
| CEM-PER2-013 | per-03-027 | PER-03 | c |
| CEM-PER2-014 | per-05-031 | PER-05 | d |
| CEM-PER2-015 | per-10-026 | PER-10 | d |
| CEM-PER2-016 | slu-04-047 | SLU-04 | d |
| CEM-PER2-017 | slu-08-060 | SLU-08 | a |
| CEM-PER2-018 | slu-08-061 | SLU-08 | e |
| CEM-PER2-019 | slu-04-048 | SLU-04 | c |
| CEM-PER2-020 | slu-04-049 | SLU-04 | d |
| CEM-PER2-021 | slu-04-050 | SLU-04 | b |
| CEM-PER2-022 | slu-04-051 | SLU-04 | a |
| CEM-PER2-023 | slu-08-062 | SLU-08 | b |
| CEM-PER2-024 | slu-04-052 | SLU-04 | d |
| CEM-PER2-025 | slu-06-021 | SLU-06 | e |
| CEM-PER2-026 | slu-04-053 | SLU-04 | b |
| CEM-PER2-027 | slu-11-020 | SLU-11 | e |
| CEM-PER2-028 | per-02-045 | PER-02 | e |
| CEM-PER2-029 | per-04-052 | PER-04 | d |
| CEM-PER2-030 | per-12-017 | PER-12 | a |
| CEM-PER2-031 | slu-09-053 | SLU-09 | e |
| CEM-PER2-032 | slu-14-015 | SLU-14 | d |
| CEM-PER2-033 | slu-09-054 | SLU-09 | e |
| CEM-PER2-034 | per-04-053 | PER-04 | d |
| CEM-PER2-035 | slu-11-021 | SLU-11 | b |
| CEM-PER2-036 | slu-12-014 | SLU-12 | e |
| CEM-PER2-037 | slu-07-019 | SLU-07 | a |
| CEM-PER2-038 | slu-04-054 | SLU-04 | a |
| CEM-PER2-039 | slu-14-016 | SLU-14 | e |
| CEM-PER2-040 | slu-08-063 | SLU-08 | e |
| CEM-PER2-041 | per-04-054 | PER-04 | d |
| CEM-PER2-042 | per-04-055 | PER-04 | e |
| CEM-PER2-043 | per-10-027 | PER-10 | a |
| CEM-PER2-044 | per-02-046 | PER-02 | c |
| CEM-PER2-045 | slu-04-055 | SLU-04 | e |
| CEM-PER2-046 | per-08-056 | PER-08 | e |
| CEM-PER2-047 | slu-04-056 | SLU-04 | b |
| CEM-PER2-048 | slu-08-064 | SLU-08 | c |
| CEM-PER2-049 | slu-08-065 | SLU-08 | a |
| CEM-PER2-050 | slu-03-019 | SLU-03 | b |
| CEM-PER2-051 | slu-08-066 | SLU-08 | a |
| CEM-PER2-052 | per-04-056 | PER-04 | d |
| CEM-PER2-053 | per-10-028 | PER-10 | b |
| CEM-PER2-054 | slu-08-067 | SLU-08 | c |
| CEM-PER2-055 | slu-01-016 | SLU-01 | d |
| CEM-PER2-056 | slu-02-021 | SLU-02 | c |
| CEM-PER2-057 | slu-08-068 | SLU-08 | d |
| CEM-PER2-058 | per-01-036 | PER-01 | c |
| CEM-PER2-059 | per-11-030 | PER-11 | a |
| CEM-PER2-060 | per-01-037 | PER-01 | d |
| CEM-PER2-061 | per-02-047 | PER-02 | e |
| CEM-PER2-062 | per-02-048 | PER-02 | b |
| CEM-PER2-063 | per-02-049 | PER-02 | b |
| CEM-PER2-064 | per-03-028 | PER-03 | e |
| CEM-PER2-065 | per-04-057 | PER-04 | e |
| CEM-PER2-066 | per-05-032 | PER-05 | a |
| CEM-PER2-067 | per-05-033 | PER-05 | b |
| CEM-PER2-068 | slu-08-069 | SLU-08 | b |
| CEM-PER2-069 | slu-08-070 | SLU-08 | a |
| CEM-PER2-070 | per-11-031 | PER-11 | e |
| CEM-PER2-071 | per-04-058 | PER-04 | c |
| CEM-PER2-072 | per-04-059 | PER-04 | b |
| CEM-PER2-073 | slu-08-071 | SLU-08 | e |
| CEM-PER2-074 | slu-08-072 | SLU-08 | d |
| CEM-PER2-075 | slu-08-073 | SLU-08 | b |
| CEM-PER2-076 | slu-08-074 | SLU-08 | c |
| CEM-PER2-077 | per-02-050 | PER-02 | e |
| CEM-PER2-078 | slu-08-075 | SLU-08 | e |
| CEM-PER2-079 | slu-08-076 | SLU-08 | a |
| CEM-PER2-080 | slu-04-057 | SLU-04 | d |
| CEM-PER2-081 | slu-08-077 | SLU-08 | c |
| CEM-PER2-082 | slu-14-017 | SLU-14 | c |
| CEM-PER2-083 | per-05-034 | PER-05 | b |
| CEM-PER2-084 | per-04-060 | PER-04 | c |
| CEM-PER2-085 | per-05-035 | PER-05 | a |
| CEM-PER2-086 | per-08-057 | PER-08 | a |
| CEM-PER2-087 | per-05-036 | PER-05 | d |
| CEM-PER2-088 | slu-08-078 | SLU-08 | a |
| CEM-PER2-089 | slu-09-055 | SLU-09 | a |
| CEM-PER2-090 | per-01-038 | PER-01 | e |
| CEM-PER2-091 | per-05-037 | PER-05 | d |
| CEM-PER2-092 | slu-08-079 | SLU-08 | a |
| CEM-PER2-093 | slu-01-017 | SLU-01 | c |
| CEM-PER2-094 | slu-08-080 | SLU-08 | b |
| CEM-PER2-095 | slu-03-020 | SLU-03 | d |
| CEM-PER2-096 | per-02-051 | PER-02 | b |
| CEM-PER2-097 | slu-08-081 | SLU-08 | a |
| CEM-PER2-098 | slu-08-082 | SLU-08 | e |
| CEM-PER2-099 | slu-04-058 | SLU-04 | e |
| CEM-PER2-100 | per-09-039 | PER-09 | b |
| CEM-PER2-101 | per-04-061 | PER-04 | b |
| CEM-PER2-102 | slu-05-024 | SLU-05 | b |
| CEM-PER2-103 | slu-08-083 | SLU-08 | b |
| CEM-PER2-104 | per-07-030 | PER-07 | a |
| CEM-PER2-105 | per-01-039 | PER-01 | d |
| CEM-PER2-106 | slu-08-084 | SLU-08 | c |
| CEM-PER2-107 | slu-04-059 | SLU-04 | e |
| CEM-PER2-108 | slu-11-022 | SLU-11 | d |
| CEM-PER2-109 | slu-08-085 | SLU-08 | d |
| CEM-PER2-110 | slu-09-056 | SLU-09 | e |
| CEM-PER2-111 | per-08-058 | PER-08 | c |
| CEM-PER2-112 | slu-08-086 | SLU-08 | d |
| CEM-PER2-113 | per-12-018 | PER-12 | e |
| CEM-PER2-114 | slu-07-020 | SLU-07 | a |
| CEM-PER2-115 | per-05-038 | PER-05 | c |
| CEM-PER2-116 | slu-04-060 | SLU-04 | c |
