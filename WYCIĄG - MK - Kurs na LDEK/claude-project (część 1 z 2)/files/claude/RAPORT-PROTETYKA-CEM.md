# CEM protetyka → Kurs na LDEK — raport wsadu

Data: 2026-10-08 · źródło: baza pytań LDEK (CEM), protetyka, pyt. 1–253 + klucz s. 418–419 · uzasadnienia: UFO 3.0, dowody z Majewskiego (wyd. 2, 2024)

## Status (2026-10-09, 01:30)

**Wgrane na prod** z pełnymi blokami UFO 3.0 (v3, kontrakt z 2026-10-08). 252 pytania, 238 aktywnych, 14 wstrzymanych (`is_active=false`). Sumy kontrolne md5 treści, opcji i bloków zgodne 1:1 z plikami źródłowymi. Tagi sesji: 14 wpisów w `cem_question_occurrences`, dodana sesja `ldek-2021-s2`. `batch_label = cem_pro_ldek_2026/1`, `source_code = CEM-PRO-NNN`. Plik `01-…insert.sql` (wariant v2) i `03-…po-U1.sql` są już nieaktualne — nie odpalać.

Wstrzymane (nr CEM → id): 1→pro-15-060, 5→pro-05-054, 7→pro-14-067, 26→pro-25-020, 37→pro-12-037, 39→pro-12-038, 63→pro-05-058, 67→pro-13-029, 83→pro-11-066, 130→pro-20-036, 159→pro-15-069, 186→pro-11-078, 215→pro-05-076, 253→pro-03-056

## Liczby

- Pytań w wsadzie: **252** (pyt. 79 ma w kluczu X = anulowane, pominięte).
- Aktywne od razu: **238**; wstrzymane (`is_active=false`, do Twojej decyzji): **14**.
- Typy: 116 SBA (w tym 5 pytań o kolejność), 136 zestawów stwierdzeń.
- Audyt `ufo3_audit.py`: 252/252 — 0 FAIL, 0 WARN. Ślepa recenzja: 100% pytań (10 niezależnych recenzentów), potem runda poprawek.
- Tagi sesji: pyt. 240–247 → `ldek-2021-s1` (wiosna 2021), 248–253 → `ldek-2021-s2` (jesień 2021; SQL dodaje tę sesję do `cem_sessions`). Innych oznaczeń sesji autor nie podał.

## Pliki

- `01-protetyka-cem-insert.sql` — wsad do odpalenia w SQL Editorze (transakcja, idempotentny — strażnik po `source_code` `CEM-PRO-NNN`, self-numbering ID w tematach PRO-xx, tagi sesji, odświeżenie liczników). Przetestowany na prodzie w transakcji z ROLLBACK (3 pytania).
- `03-ufo3-v3-po-U1.sql` + `ufo3-v3.apply.jsonl` — pełne bloki v3 (z `pivot`, `statements`, `label`). Odpalić dopiero po wdrożeniu U1.
- `partie/p01–p10.txt` — źródło w formacie fabryki z PROJEKT: dowody [Rxx s.N], spory klucza, decyzje z recenzji.
- `slepa/` — arkusze i raporty ślepej recenzji.

## Jak to wchodzi do bazy dziś (przed U1)

- **SBA (116)**: `explanation_blocks` v2 (takeaway, correctReason, distractors dla wszystkich opcji z pivotem na początku, trap, contrast). Walidator v2 je przyjmuje, trigger renderuje `explanation`, UI pokazuje bloki.
- **Zestawy stwierdzeń (136)**: v2 nie ma pola na stwierdzenia, a werdykty nie mieszczą się w 900 znakach `correctReason`, więc `explanation_blocks = NULL`, `explanation` = render tekstowy UFO 3.0 (Zasada na górze, werdykt każdego stwierdzenia z uzasadnieniem i korektą, Pułapka, Kontrast, Pozostałe odpowiedzi „Zawiera fałsz / Pomija”). Po U1 plik 03 podmienia to na pełne v3.
- **Do U1 trzeba dorzucić**: `statementsMax` 8 → 12 (Zod, SQL, `ufo3_contract.py`). W CEM jest 15 pytań z 9–12 stwierdzeniami.

## Wstrzymane — do Twojej decyzji (is_active=false)

- **1** (PRO-15): według Majewskiego [R15 s.225–226] poprawny zestaw to 1, 3, 4, 6 i 8; klucz E wymaga uznania przesłanki Gysiego za fałsz i założenia teorii statycznych za cechę artykulacyjnej.
- **5** (PRO-05): trzon łączy artykulator przeciętny ze zwierakiem zawiasowym: dla przeciętnego prawdziwa jest też opcja A [R11 s.169], dla zwieraka opcja C traci sens (brak drogi stawowej).
- **7** (PRO-14): Majewski [R12 s.186] wymienia przerzut przedni i tylny jako łączniki górne, łącznik płytowy opisuje przy protezie dolnej, a siatki retencyjnej nie zalicza do łączników; klucz C nie ma uczciwej obrony, bliżej źródła jest B.
- **26** (PRO-25): klucz rozdziela synonimy: „spiekanie” (8, fałsz) i „synteryzacja” (10, prawda) to ten sam proces [R25 s.362] „w procesie synteryzacji (spiekania)”
- **37** (PRO-12): stwierdzenie 5 (prostolinijne, zwężone przęsło z obniżonymi guzkami) jest zaleceniem prawdziwym także dla przęsła typu zmodyfikowanej nakładki [R12 s.182], [R23 s.349], a klucz „tylko 3” uznaje je za fałsz; obronne jest co najmniej „3 i 5”
- **39** (PRO-12): merytorycznie prawdziwy zestaw to 2, 3, 4 i 6 (znaczna redukcja to realna wada korony MC), a takiej opcji nie ma; klucz wymaga ponadto uznania absolutnego „brak biozgodności” (5) za prawdę, choć dotyczy on tylko stopów nieszlachetnych [R25 s.364]
- **63** (PRO-05): klucz broni się tylko synonimem terminu, a klinicznie badanie zwarcia statycznego obejmuje dotylne położenie kontaktowe i maksymalne zaguzkowanie, czyli treść opcji E [R09 s.106]
- **67** (PRO-13): żadna opcja nie odpowiada zestawowi obronnemu: podcienie (5) nie są czynnikiem retencji, a adhezja cementu (6) jest nim przy cementowaniu adhezyjnym [R13 s.192], przy czym jedyna opcja z 6 bez 5 pomija prawdziwe 2
- **83** (PRO-11): według R11 s.165 przy podścielaniu wykonuje się ruchy jak w testach Herbsta, więc obronny jest też zestaw 2, 3 i 5, a stwierdzenie 1 (próba protez) nie ma pokrycia w źródle
- **130** (PRO-20): Majewski podaje dwa kryteria leczenia jednoetapowego (≤ 2 mm, brak dysfunkcji); chęć pacjenta nie jest kryterium wskazania, więc obronne jest „1 i 2”, a klucz wymaga stw. 4
- **159** (PRO-15): stwierdzenie 5 przypisuje uszczelnianie na modelu roboczym uszczelnieniu „pierwotnemu”, a R28 s.404 nazywa je wtórnym; poprawny zestaw wg Majewskiego to 1, 2 i 4 (B), klucz E nie do uczciwej obrony
- **186** (PRO-11): oznaczenia punktów A–E zależą od ryciny, której nie ma w treści pytania, więc bez niej klucz jest nierozstrzygalny
- **215** (PRO-05): odwodzenie żuchwy przebiega w płaszczyźnie strzałkowej, więc s3 („w płaszczyźnie poziomej”) nie jest uczciwie obronne jako prawda, a bez niego żadna opcja nie jest poprawna (prawdziwe są tylko 4 i 5).
- **253** (PRO-03): klucz „tylko 1” uznaje podatność okolicy zatrzonowcowej za strefę Lunda i odrzuca podatność podniebienia, a żadna opcja nie zawiera „tylko 4”, więc brak poprawnej odpowiedzi

Opcje dla każdego: zostawić nieaktywne / aktywować z kluczem CEM (wyjaśnienia są napisane pod klucz, bez fałszu klinicznego) / przerobić na własne pytanie z poprawionym kluczem.

## Spory klucza (aktywne, klucz broni się, ale słabo)

Pełna treść z cytatami jest w `partie/*.txt` (linie `spór-klucza:`). Wysoka/średnia siła:

- **10**: [siła: średnia] Stw. 4 (P w kluczu) jest wątpliwe: Majewski wiąże podstawę nosa z szerokością sześciu zębów przednich [R07 s.80], a nie z widocznością siekaczy; odsłonięcie siekaczy zależy od długości i ruchomości wargi górnej. Wyjaśnienie broni klucza tylko p
- **33**: [siła: średnia] wariant „zanurzenie na 10 minut, spłukanie wodą i osuszenie” opisuje pełniejszy i również poprawny protokół (spłukanie resztek środka po dezynfekcji jest standardem przed odlaniem modelu); klucz broni się tylko przy węższym odczytaniu „procedur
- **54**: [siła: średnia] stwierdzenie 5 „zęby martwe” jako wskazanie — ząb martwy bywa raczej względnym przeciwwskazaniem (osłabiona korona, ciemne przebarwienie trudne do zamaskowania cienką licówką); Majewski [R12 s.182] wiąże wskazania z „nieznacznym stopniem uszkod
- **58**: [siła: średnia] stwierdzenie 2 — klucz uznaje licówki ceramiczne za skuteczne przy „zniszczonych” siekaczach po leczeniu kanałowym, a Majewski [R12 s.182] wskazuje licówki „przy nieznacznym stopniu uszkodzenia naturalnych koron klinicznych”; przy znacznym znis
- **60**: [siła: średnia] Majewski podaje inny zasięg łyżki górnej [R11 s.161] „brzeg przedsionkowy łyżki powinien omijać wędzidełko wargi górnej oraz fałdy policzkowe i przekraczać strefę neutralną średnio w granicach 1,0–2,0 mm”, a na tej samej stronie, że łyżka stref
- **77**: [siła: wysoka] stwierdzenie 5 jest niemal dosłowną definicją relacji centralnej, a dotylne położenie kontaktowe to pozycja żuchwy w relacji centralnej, więc ściśle biorąc prawdziwy zestaw to 2, 5 i 6 — brak go w opcjach; klucz broni się jako jedyna opcja bez s
- **97**: [siła: średnia] stwierdzenie 4 (dyskluzja przednich w zaguzkowaniu) klucz uznaje za fałsz, a norma Kleinrok przyjmuje brak kontaktu przednich w zaguzkowaniu bez ucisku, przy definicji dyskluzji jako każdej utraty kontaktu; za kluczem przemawia lekki kontakt pr
- **112**: [siła: średnia] terminologia: spiekany Al2O3 i ZrO2 to ceramiki polikrystaliczne, monokrystaliczny jest jedynie szafir (monokryształ Al2O3); Majewski nie stosuje podziału na mono-/polikrystaliczne (R25 s.362 opisuje tylko ceramikę infiltrowaną, tłoczoną i…
- **114**: [siła: średnia] Majewski opisuje ekstensję językową poza linię żuchwowo-gnykową [R11 s.163] „Poza linią żuchwowo-gnykową na powierzchni przygardłowej trzonu żuchwy znajduje się pole, w którym proteza całkowita dolna może znaleźć korzystne warunki do…
- **146**: [siła: średnia] stw. 2 i 4 uznane za fałsz, choć kontrola parafunkcji i płaszczyznowe kontakty w protezach ruchomych ograniczają uraz i przesuwanie płyty, czyli główną przyczynę stomatopatii; Majewski zaleca dla protez kontakty wielopunktowe przechodzące w…
- **156**: [siła: średnia] Majewski podaje inną wartość: [R15 s.228] „najkorzystniejsze dla wymowy i estetyki jest takie ustawienie zębów siecznych górnych, aby odległość ich powierzchni wargowej od środka brodawki przysiecznej wynosiła 7,0 mm” — 7 mm nie mieści się w…
- **164**: [siła: średnia] stwierdzenia 6/7 — klucz uznaje ogólny zakaz retrakcji bezpośrednio po preparacji, a Majewski opisuje wycisk zwykle na tej samej wizycie co szlifowanie i odroczenie tylko przy urazie: [R13 s.195] „Wyciski wykonuje się zazwyczaj w trakcie tej…
- **172**: [siła: średnia] stwierdzenie 1 (dyskluzja przednich w maksymalnym zaguzkowaniu) uznane za fałsz, a Majewski (za Kleinrokiem) pisze: [R05 s.62] „Przy lekkim zwarciu zębów w maksymalnym zaguzkowaniu zęby przednie nie kontaktują się ze sobą”. Klucz opiera się na…
- **183**: [siła: średnia] stwierdzenie 4 (płaszczyznowe kontakty) wymuszone jako fałsz, choć Majewski zaleca w protezach ruchomych kontakty wielopunktowe przechodzące w płaszczyznowe dla stabilizacji [R05 s.61] „kontakt trójpunktowy powinien być traktowany jako…
- **184**: [siła: średnia] stwierdzenie 6 (braki międzyzębowe) wymuszone jako fałsz, a Majewski dopuszcza podparcie dalekie także w brakach międzyzębowych [R14 s.213] „W przypadkach braków międzyzębowych bardziej rozległych i w brakach obustronnych stosuje się protezę…
- **203**: [siła: średnia] Stwierdzenie 1 nie jest bezwzględnie fałszywe — Majewski dopuszcza wzornik przy zachowanych strefach podparcia: [R11 s.165] „W przypadkach nierozległych braków zębowych, zachowanych stref podparcia zwarciowego i braku zaburzeń okluzyjnych…
- **244**: [siła: średnia] Stwierdzenie 3 opisuje obiektywny błąd projektu (zakotwiczenia niezgodne z torem wprowadzenia), a klucz go pomija; rozstrzyga wyłącznie słowo „często” w trzonie, czego student nie ma jak zweryfikować. Majewski [R14 s.217] wymaga analizy…
- **252**: [siła: średnia] Bloczki ceramiki skaleniowej do CAD/CAM (np. typu Mark II) są uznanym materiałem wkładów i nakładów, a wkłady cyrkonowe są wskazane rzadko; klucz wyklucza pierwszą i włącza drugą. Majewski podaje tylko ogólnie [R12 s.180] „Wkłady najczęściej…

## Inne uwagi

- **Poprawki literówek w treści (OCR/druk):** szczelnośc i → szczelności (35), 99,990/0 → 99,99% (44), się się wpuszce → się w puszce (132), Al O → Al₂O₃ (145), zebinowa → zębinowa (149), ko rona → korona (104), wszystki → wszystkie wymienione (223), protezę → protezą (107). Opcje zestawów w formacie bazy („1, 3, 5 i 8”, „wszystkie wymienione”).
- **Tasowanie opcji wyłączone** (opcje odwołują się do liter): 4, 136, 166, 170, 171, 186.
- **186** wymaga ryciny z literami punktów — bez niej pytanie jest nierozstrzygalne.
- Majewski nie omawia części tematów (schemat Niesłuchowskiej, naprawy protez, IDS, klasyfikacje Kennedy’ego/Applegate’a, ceramika cyrkonowa w szczegółach). Tam dowód to wiedza ogólna, oznaczona w PROJEKT — warto, żeby walidator kliniczny rzucił okiem na liczby z tych pytań.

## Rozkład tematów

| Temat | Pytań |
|---|---|
| PRO-02 Układ stomatognatyczny | 3 |
| PRO-03 Anatomia i topografia US | 8 |
| PRO-05 Stany artykulacyjne żuchwy | 26 |
| PRO-06 Zmiany z wiekiem | 1 |
| PRO-07 Estetyka twarzy | 2 |
| PRO-09 Diagnostyka i wskazania | 5 |
| PRO-10 Planowanie i przygotowanie | 5 |
| PRO-11 Wyciski, płaszczyzna, zwarcie | 31 |
| PRO-12 Konstrukcje protetyczne | 18 |
| PRO-13 Procedury protez stałych | 24 |
| PRO-14 Protezy częściowe ruchome | 32 |
| PRO-15 Protezy całkowite | 11 |
| PRO-16 Wiek rozwojowy | 1 |
| PRO-17 Implantoprotetyka | 1 |
| PRO-18 Mikrobiologia, dezynfekcja | 3 |
| PRO-19 Stomatopatie protetyczne | 7 |
| PRO-20 Patologiczne starcie | 3 |
| PRO-21 Okluzja urazowa | 2 |
| PRO-22 Dysfunkcje US | 7 |
| PRO-23 Profilaktyka periodontologiczna | 3 |
| PRO-24 Współpraca z laboratorium | 3 |
| PRO-25 Pracownia, CAD/CAM | 10 |
| PRO-26 Materiały | 37 |
| PRO-27 Reaktywność tkankowa | 1 |
| PRO-28 Wykonawstwo techniczne | 8 |

## Mapowanie nr CEM → id w bazie

| Nr | id | Aktywne |
|---|---|---|
| 1 | pro-15-060 | NIE (wstrzymane) |
| 2 | pro-11-060 | tak |
| 3 | pro-26-072 | tak |
| 4 | pro-26-073 | tak |
| 5 | pro-05-054 | NIE (wstrzymane) |
| 6 | pro-22-059 | tak |
| 7 | pro-14-067 | NIE (wstrzymane) |
| 8 | pro-15-061 | tak |
| 9 | pro-11-061 | tak |
| 10 | pro-07-017 | tak |
| 11 | pro-05-055 | tak |
| 12 | pro-25-017 | tak |
| 13 | pro-13-025 | tak |
| 14 | pro-11-062 | tak |
| 15 | pro-25-018 | tak |
| 16 | pro-25-019 | tak |
| 17 | pro-10-037 | tak |
| 18 | pro-28-042 | tak |
| 19 | pro-26-074 | tak |
| 20 | pro-13-026 | tak |
| 21 | pro-12-036 | tak |
| 22 | pro-14-068 | tak |
| 23 | pro-26-075 | tak |
| 24 | pro-14-069 | tak |
| 25 | pro-26-076 | tak |
| 26 | pro-25-020 | NIE (wstrzymane) |
| 27 | pro-11-063 | tak |
| 28 | pro-05-056 | tak |
| 29 | pro-13-027 | tak |
| 30 | pro-03-049 | tak |
| 31 | pro-11-064 | tak |
| 32 | pro-22-060 | tak |
| 33 | pro-18-021 | tak |
| 34 | pro-26-077 | tak |
| 35 | pro-15-062 | tak |
| 36 | pro-18-022 | tak |
| 37 | pro-12-037 | NIE (wstrzymane) |
| 38 | pro-10-038 | tak |
| 39 | pro-12-038 | NIE (wstrzymane) |
| 40 | pro-12-039 | tak |
| 41 | pro-03-050 | tak |
| 42 | pro-05-057 | tak |
| 43 | pro-13-028 | tak |
| 44 | pro-25-021 | tak |
| 45 | pro-26-078 | tak |
| 46 | pro-27-037 | tak |
| 47 | pro-14-070 | tak |
| 48 | pro-26-079 | tak |
| 49 | pro-22-061 | tak |
| 50 | pro-26-080 | tak |
| 51 | pro-25-022 | tak |
| 52 | pro-02-025 | tak |
| 53 | pro-15-063 | tak |
| 54 | pro-12-040 | tak |
| 55 | pro-14-071 | tak |
| 56 | pro-14-072 | tak |
| 57 | pro-26-081 | tak |
| 58 | pro-12-041 | tak |
| 59 | pro-14-073 | tak |
| 60 | pro-11-065 | tak |
| 61 | pro-26-082 | tak |
| 62 | pro-25-023 | tak |
| 63 | pro-05-058 | NIE (wstrzymane) |
| 64 | pro-26-083 | tak |
| 65 | pro-23-027 | tak |
| 66 | pro-26-084 | tak |
| 67 | pro-13-029 | NIE (wstrzymane) |
| 68 | pro-22-062 | tak |
| 69 | pro-13-030 | tak |
| 70 | pro-26-085 | tak |
| 71 | pro-19-031 | tak |
| 72 | pro-22-063 | tak |
| 73 | pro-14-074 | tak |
| 74 | pro-12-042 | tak |
| 75 | pro-28-043 | tak |
| 76 | pro-13-031 | tak |
| 77 | pro-05-059 | tak |
| 78 | pro-15-064 | tak |
| 80 | pro-12-043 | tak |
| 81 | pro-15-065 | tak |
| 82 | pro-14-075 | tak |
| 83 | pro-11-066 | NIE (wstrzymane) |
| 84 | pro-13-032 | tak |
| 85 | pro-16-014 | tak |
| 86 | pro-24-008 | tak |
| 87 | pro-28-044 | tak |
| 88 | pro-11-067 | tak |
| 89 | pro-26-086 | tak |
| 90 | pro-06-024 | tak |
| 91 | pro-26-087 | tak |
| 92 | pro-24-009 | tak |
| 93 | pro-07-018 | tak |
| 94 | pro-24-010 | tak |
| 95 | pro-17-098 | tak |
| 96 | pro-11-068 | tak |
| 97 | pro-05-060 | tak |
| 98 | pro-26-088 | tak |
| 99 | pro-12-044 | tak |
| 100 | pro-28-045 | tak |
| 101 | pro-26-089 | tak |
| 102 | pro-11-069 | tak |
| 103 | pro-21-017 | tak |
| 104 | pro-12-045 | tak |
| 105 | pro-23-028 | tak |
| 106 | pro-05-061 | tak |
| 107 | pro-12-046 | tak |
| 108 | pro-14-076 | tak |
| 109 | pro-03-051 | tak |
| 110 | pro-09-074 | tak |
| 111 | pro-13-033 | tak |
| 112 | pro-26-090 | tak |
| 113 | pro-26-091 | tak |
| 114 | pro-15-066 | tak |
| 115 | pro-13-034 | tak |
| 116 | pro-13-035 | tak |
| 117 | pro-14-077 | tak |
| 118 | pro-14-078 | tak |
| 119 | pro-02-026 | tak |
| 120 | pro-09-075 | tak |
| 121 | pro-10-039 | tak |
| 122 | pro-03-052 | tak |
| 123 | pro-28-046 | tak |
| 124 | pro-14-079 | tak |
| 125 | pro-12-047 | tak |
| 126 | pro-10-040 | tak |
| 127 | pro-26-092 | tak |
| 128 | pro-13-036 | tak |
| 129 | pro-12-048 | tak |
| 130 | pro-20-036 | NIE (wstrzymane) |
| 131 | pro-28-047 | tak |
| 132 | pro-26-093 | tak |
| 133 | pro-09-076 | tak |
| 134 | pro-23-029 | tak |
| 135 | pro-15-067 | tak |
| 136 | pro-05-062 | tak |
| 137 | pro-19-032 | tak |
| 138 | pro-21-018 | tak |
| 139 | pro-11-070 | tak |
| 140 | pro-19-033 | tak |
| 141 | pro-13-037 | tak |
| 142 | pro-11-071 | tak |
| 143 | pro-26-094 | tak |
| 144 | pro-13-038 | tak |
| 145 | pro-13-039 | tak |
| 146 | pro-19-034 | tak |
| 147 | pro-12-049 | tak |
| 148 | pro-11-072 | tak |
| 149 | pro-26-095 | tak |
| 150 | pro-14-080 | tak |
| 151 | pro-25-024 | tak |
| 152 | pro-14-081 | tak |
| 153 | pro-14-082 | tak |
| 154 | pro-18-023 | tak |
| 155 | pro-26-096 | tak |
| 156 | pro-15-068 | tak |
| 157 | pro-26-097 | tak |
| 158 | pro-14-083 | tak |
| 159 | pro-15-069 | NIE (wstrzymane) |
| 160 | pro-02-027 | tak |
| 161 | pro-26-098 | tak |
| 162 | pro-09-077 | tak |
| 163 | pro-05-063 | tak |
| 164 | pro-11-073 | tak |
| 165 | pro-13-040 | tak |
| 166 | pro-05-064 | tak |
| 167 | pro-28-048 | tak |
| 168 | pro-13-041 | tak |
| 169 | pro-11-074 | tak |
| 170 | pro-11-075 | tak |
| 171 | pro-05-065 | tak |
| 172 | pro-05-066 | tak |
| 173 | pro-11-076 | tak |
| 174 | pro-12-050 | tak |
| 175 | pro-26-099 | tak |
| 176 | pro-13-042 | tak |
| 177 | pro-13-043 | tak |
| 178 | pro-14-084 | tak |
| 179 | pro-26-100 | tak |
| 180 | pro-05-067 | tak |
| 181 | pro-05-068 | tak |
| 182 | pro-11-077 | tak |
| 183 | pro-19-035 | tak |
| 184 | pro-14-085 | tak |
| 185 | pro-05-069 | tak |
| 186 | pro-11-078 | NIE (wstrzymane) |
| 187 | pro-11-079 | tak |
| 188 | pro-05-070 | tak |
| 189 | pro-14-086 | tak |
| 190 | pro-10-041 | tak |
| 191 | pro-12-051 | tak |
| 192 | pro-25-025 | tak |
| 193 | pro-09-078 | tak |
| 194 | pro-14-087 | tak |
| 195 | pro-14-088 | tak |
| 196 | pro-25-026 | tak |
| 197 | pro-13-044 | tak |
| 198 | pro-11-080 | tak |
| 199 | pro-05-071 | tak |
| 200 | pro-15-070 | tak |
| 201 | pro-14-089 | tak |
| 202 | pro-26-101 | tak |
| 203 | pro-11-081 | tak |
| 204 | pro-05-072 | tak |
| 205 | pro-05-073 | tak |
| 206 | pro-13-045 | tak |
| 207 | pro-11-082 | tak |
| 208 | pro-05-074 | tak |
| 209 | pro-13-046 | tak |
| 210 | pro-05-075 | tak |
| 211 | pro-11-083 | tak |
| 212 | pro-14-090 | tak |
| 213 | pro-14-091 | tak |
| 214 | pro-14-092 | tak |
| 215 | pro-05-076 | NIE (wstrzymane) |
| 216 | pro-05-077 | tak |
| 217 | pro-03-053 | tak |
| 218 | pro-26-102 | tak |
| 219 | pro-14-093 | tak |
| 220 | pro-19-036 | tak |
| 221 | pro-26-103 | tak |
| 222 | pro-11-084 | tak |
| 223 | pro-26-104 | tak |
| 224 | pro-11-085 | tak |
| 225 | pro-26-105 | tak |
| 226 | pro-03-054 | tak |
| 227 | pro-05-078 | tak |
| 228 | pro-11-086 | tak |
| 229 | pro-11-087 | tak |
| 230 | pro-12-052 | tak |
| 231 | pro-13-047 | tak |
| 232 | pro-03-055 | tak |
| 233 | pro-26-106 | tak |
| 234 | pro-11-088 | tak |
| 235 | pro-14-094 | tak |
| 236 | pro-11-089 | tak |
| 237 | pro-11-090 | tak |
| 238 | pro-19-037 | tak |
| 239 | pro-05-079 | tak |
| 240 | pro-20-037 | tak |
| 241 | pro-20-038 | tak |
| 242 | pro-22-064 | tak |
| 243 | pro-22-065 | tak |
| 244 | pro-14-095 | tak |
| 245 | pro-14-096 | tak |
| 246 | pro-14-097 | tak |
| 247 | pro-14-098 | tak |
| 248 | pro-12-053 | tak |
| 249 | pro-13-048 | tak |
| 250 | pro-28-049 | tak |
| 251 | pro-26-107 | tak |
| 252 | pro-26-108 | tak |
| 253 | pro-03-056 | NIE (wstrzymane) |
