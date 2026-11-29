# Raport: baza CEM ortodoncja (2026-10-22)

Źródło: oficjalna baza CEM LDEK „Ortodoncja” — cz. 1 (zmod. 01.06.2026, 246 pyt., numeracja 1–247 bez nr 2 — luka w źródle) i cz. 2 (zmod. 18.12.2023, 10 pyt.). Razem **256 pytań** w Supabase, `source='cem'`, `source_exam='Baza pytań LDEK (CEM) — ortodoncja'`, `batch_label='cem_ort_ldek_2026/1'`, `source_code` CEM-ORT1-NNN / CEM-ORT2-NNN, wszystkie aktywne, `blocks_status='reviewed'` (UFO 3.0).

## Co zrobiono
- Parsowanie PDF → konwencja bazy CEM (zestawy „1, 2 i 3” w trzonie, opcje a–e bez kropek, bez „Prawidłowa odpowiedź to:”). **Treść pytań i opcji bez zmian merytorycznych** (decyzja: baza CEM wchodzi w oryginale).
- Klucze rozwiązane (CEM ich nie podaje): 7 pisarzy z podręcznikiem (Karłowska, rozdz. 2–13 TXT) + 3 ślepych recenzentów bez wglądu w klucze. Zgodność w 1. rundzie **249/256**; 7 rozbieżności rozstrzygniętych źródłowo (niżej).
- Wyjaśnienia UFO 3.0 (186 SBA, 70 statement_set); bramki: kontrakt 0 FAIL; drugi etap recenzji (bloki vs książka) — 0 błędów krytycznych, 30 poprawek (siła twierdzeń, komentarze dystraktorów).
- Cytaty: 293 z rozdz. 2, 4, 7, 9, 11 sprawdzone skryptem — wszystkie dosłowne; 145 z rozdz. 3, 5, 6, 8, 10, 12, 13 sprawdzone wzrokowo przez recenzentów.
- Kontrola po wgraniu: md5 treści, opcji, klucza, bloków, tematu i flagi tasowania zgodne 256/256 (hash zbiorczy identyczny); `explanation` wyrenderowane w 256/256; `question_count` = liczba aktywnych (trigger).
- Wyłączone tasowanie opcji (opcje z „prawdziwe są odpowiedzi…” albo „wszystkie wymienione”): CEM-ORT1-009, CEM-ORT1-014, CEM-ORT1-016, CEM-ORT1-019, CEM-ORT1-023, CEM-ORT1-025, CEM-ORT1-037, CEM-ORT1-041, CEM-ORT1-046, CEM-ORT1-047, CEM-ORT1-050, CEM-ORT1-055, CEM-ORT1-062, CEM-ORT1-065, CEM-ORT1-066, CEM-ORT1-084, CEM-ORT1-097, CEM-ORT1-098, CEM-ORT1-109, CEM-ORT1-113, CEM-ORT1-114, CEM-ORT1-123, CEM-ORT1-129, CEM-ORT1-142, CEM-ORT1-151, CEM-ORT1-160, CEM-ORT1-171, CEM-ORT1-199, CEM-ORT1-200, CEM-ORT1-207, CEM-ORT1-211, CEM-ORT1-230.

## ⚠️ Do zrobienia ręcznie
- **CEM-ORT1-056 → `ort-03-217`**: rycina (schemat profilu Izard/Schwarz) — wgrać przez panel admina (`question-images`). Plik: `ortocem/CEM-ORT1-056_rycina.png`. Pytanie jest aktywne; klucz c (profil transfrontalny, szczękowy skośny do tyłu) ustalony z ryciny przez pisarza i recenzenta niezależnie.

## Rozstrzygnięcia rozbieżności (pisarz vs ślepy recenzent)
- CEM-ORT1-213 → c (było e): rezerwa boczna 1,5 mm szczęka / 2,5 mm żuchwa na stronę (Proffit).
- CEM-ORT1-055 → b (było c) i CEM-ORT1-126 → e (było c): gipsy ortodontyczne = modelowy, odlewowy, syntetyczny; spójność obu pytań, opcja 126c zawiera nieistniejący typ gipsu.
- CEM-ORT1-109 = d: wskaźnik Popovicha opisany w rozdz. 9 jako prognoza miejsca dla kłów i przedtrzonowców.
- CEM-ORT1-220 = b: „szansa przewidzenia etapu rozwojowego na podstawie wieku kalendarzowego wynosi 2/3” (materiały Zakładu Ortodoncji WUM).
- CEM-ORT1-048 = b (tyłozgryz rzekomy: zwiększony kąt F/SNA, SNB w normie — rozdz. 6.2); CEM-ORT1-199 = a (rozdz. 6: zgryz przewieszony „najczęściej” z poszerzenia górnego łuku lub zwężenia dolnego — zdanie kategoryczne fałszywe).

## Najsłabsze klucze (spór-klucza, siła średnia/wysoka) — do ewentualnej recenzji klinicznej
- CEM-ORT1-001 → `ort-07-022` (klucz a): stwierdzenie o eliminacji nawyku samą zmianą diety (c) też jest nietypowe; klucz oparty na wprost negatywnej ocenie uspokajaczy w rozdz. 8
- CEM-ORT1-019 → `ort-03-213` (klucz c): stłoczenie wtórne jest następstwem mezjalizacji zębów bocznych (rozdz. 6), więc zestaw „B i C” bywa broniony; rozdz. 4 wymienia ten objaw wyłącznie jako symptom obustronnej mezjalizacji zębów bocznych.
- CEM-ORT1-026 → `ort-06-190` (klucz a): w technice językowej (Scuzzo i Takemoto) fazę niwelacji prowadzi się m.in. łukiem 0,016 TMA, co wspiera stwierdzenie 2; w technice wargowej niwelację drobnych stłoczeń i derotację przypisuje się NiTi, stąd zestaw 1, 3 i 5.
- CEM-ORT1-055 → `ort-03-216` (klucz b): stw. 4 opisuje typ 4 wg ISO, więc pełny zestaw 2, 3, 4 i 5 byłby obronny, ale go nie ma; klucz wg zestawu gipsów ortodontycznych.
- CEM-ORT1-062 → `ort-05-056` (klucz b): zgryz krzyżowy całkowity też daje uwypuklenie wargi dolnej i zapadnięcie górnej, więc połączenie z dewiacją ma częściowe pokrycie; pełny opis (fałd, bródka) dotyczy tylko bocznego czynnościowego przesunięcia żuchwy
- CEM-ORT1-070 → `ort-02-026` (klucz d): stwierdzenia 2–4 to niemal dosłowny opis przetrwałego połykania trzewnego powyżej 4. r.ż. z rozdz. 3; jeśli „somatyczne” w trzonie jest omyłką zamiast „trzewne”, kluczem byłby zestaw 2, 3 i 4. Klucz wg dosłownej treści trzonu.
- CEM-ORT1-079 → `ort-05-057` (klucz a): zestaw 2 i 5 (kły i drugie przedtrzonowce) bywa podawany dla zatrzymań z braku miejsca; wybrano 1 i 5 na podstawie triady siekaczy i zasady wprowadzania do łuku siekaczy przyśrodkowych i kłów
- CEM-ORT1-120 → `ort-05-069` (klucz a): część źródeł opisuje dystopię jako ustawienie zęba poza łukiem; wybrano definicję zgodną z dystraktorem w CEM-ORT1-011
- CEM-ORT1-123 → `ort-02-028` (klucz e): stwierdzenie 5 słabo udokumentowane; stwierdzenia 1–4 są prawdziwe wg rozdz. 3 i 8, a jedyny zestaw obejmujący je wszystkie to „wszystkie wymienione”
- CEM-ORT1-138 → `ort-05-071` (klucz b): cofnięcie lub wywinięcie wargi dolnej występuje „zawsze” w całej grupie wad dotylnych, więc formalnie też cechuje tyłozgryz rzekomy; wysunięta okolica wargi górnej to cecha swoista
- CEM-ORT1-180 → `ort-06-244` (klucz d): trzon nie podaje głębokości odwrotnego nagryzu (płytki → równia nakładkowa, głębszy → skrzydełkowa); część literatury wymienia częściową tarczę przedsionkową Krausa w przednim zgryzie krzyżowym u małych dzieci — klucz wg książki
- CEM-ORT1-231 → `ort-06-263` (klucz b): w praktyce łańcuszki bywają używane do zamykania luk poekstrakcyjnych; klucz opiera się na zaniku siły przy długim ruchu.
- CEM-ORT2-009 → `ort-03-253` (klucz b): jeśli „nadzgryz poziomy” odczytać jako nagryz poziomy, zdanie o tyłozgryzie rzekomym bywa uznawane za prawdziwe (rozdz. 6: cechą wspólną wad dotylnych jest powiększenie nagryzu poziomego); kluczem pozostaje zdanie o polu biometrycznym, dosłownie zgodne z rozdz

## Uwagi o źródle
- Rozdz. 7.6 nazywa miniimplant zakotwieniem „zewnątrzustnym pozazębowym”, a 7.7 „wewnątrzustnym” — klucz 155 wg 7.7.
- Rozdz. 13 pisze o sekwencji Pierre’a Robina „pod wpływem czynników wewnętrznych (małowodzie…)”, rozdz. 3 — zewnątrzpochodnych.
- Rozdz. 6: w 6.3 zdublowany akapit z 6.4 (zgryzy otwarte); rozdz. 2: „II klasa szkieletowa” przy RPE/protrakcji zamiast III. Żaden klucz na tym nie stoi.
- Pytania wyłącznie z wiedzy ogólnej (książka milczy): gipsy (045, 055, 126, 195), klucze Andrewsa (014, 102, 103), materiałoznawstwo (236, 237), wymowa (066, 229) i in. — wiersze `wiedza-ogólna` w 72 pytaniach.

## Rozkład na tematy
- ORT-01 Rozwój i wzrost twarzy: 30
- ORT-02 Etiologia wad zgryzu: 13
- ORT-03 Badanie kliniczne i badania pomocnicze: 42
- ORT-04 Klasyfikacja: 4
- ORT-05 Diagnostyka wad zgryzu: 43
- ORT-06 Aparaty profilaktyczne i lecznicze: 90
- ORT-07 Profilaktyka: 6
- ORT-08 Różne metody leczenia: 10
- ORT-09 Powikłania: 3
- ORT-10 Współpraca interdyscyplinarna: 1
- ORT-11 Rozszczepy: 3
- ORT-12 Wady genetyczne: 11

## Mapowanie CEM → ID

| kod CEM | id | temat | klucz |
|---|---|---|---|
| CEM-ORT1-001 | ort-07-022 | ORT-07 | a |
| CEM-ORT1-003 | ort-01-031 | ORT-01 | c |
| CEM-ORT1-004 | ort-07-023 | ORT-07 | c |
| CEM-ORT1-005 | ort-06-180 | ORT-06 | d |
| CEM-ORT1-006 | ort-06-181 | ORT-06 | e |
| CEM-ORT1-007 | ort-03-212 | ORT-03 | e |
| CEM-ORT1-008 | ort-06-182 | ORT-06 | c |
| CEM-ORT1-009 | ort-06-183 | ORT-06 | e |
| CEM-ORT1-010 | ort-06-184 | ORT-06 | c |
| CEM-ORT1-011 | ort-05-048 | ORT-05 | b |
| CEM-ORT1-012 | ort-11-024 | ORT-11 | b |
| CEM-ORT1-013 | ort-06-185 | ORT-06 | d |
| CEM-ORT1-014 | ort-04-014 | ORT-04 | b |
| CEM-ORT1-015 | ort-06-186 | ORT-06 | e |
| CEM-ORT1-016 | ort-06-187 | ORT-06 | d |
| CEM-ORT1-017 | ort-01-032 | ORT-01 | a |
| CEM-ORT1-018 | ort-07-024 | ORT-07 | b |
| CEM-ORT1-019 | ort-03-213 | ORT-03 | c |
| CEM-ORT1-020 | ort-07-025 | ORT-07 | b |
| CEM-ORT1-021 | ort-01-033 | ORT-01 | a |
| CEM-ORT1-022 | ort-12-025 | ORT-12 | a |
| CEM-ORT1-023 | ort-06-188 | ORT-06 | a |
| CEM-ORT1-024 | ort-12-026 | ORT-12 | e |
| CEM-ORT1-025 | ort-06-189 | ORT-06 | e |
| CEM-ORT1-026 | ort-06-190 | ORT-06 | a |
| CEM-ORT1-027 | ort-06-191 | ORT-06 | b |
| CEM-ORT1-028 | ort-06-192 | ORT-06 | a |
| CEM-ORT1-029 | ort-06-193 | ORT-06 | b |
| CEM-ORT1-030 | ort-06-194 | ORT-06 | c |
| CEM-ORT1-031 | ort-01-034 | ORT-01 | c |
| CEM-ORT1-032 | ort-06-195 | ORT-06 | b |
| CEM-ORT1-033 | ort-06-196 | ORT-06 | d |
| CEM-ORT1-034 | ort-01-035 | ORT-01 | d |
| CEM-ORT1-035 | ort-11-025 | ORT-11 | b |
| CEM-ORT1-036 | ort-01-036 | ORT-01 | b |
| CEM-ORT1-037 | ort-05-049 | ORT-05 | d |
| CEM-ORT1-038 | ort-06-197 | ORT-06 | b |
| CEM-ORT1-039 | ort-05-050 | ORT-05 | e |
| CEM-ORT1-040 | ort-05-051 | ORT-05 | a |
| CEM-ORT1-041 | ort-05-052 | ORT-05 | c |
| CEM-ORT1-042 | ort-06-198 | ORT-06 | a |
| CEM-ORT1-043 | ort-08-098 | ORT-08 | a |
| CEM-ORT1-044 | ort-12-027 | ORT-12 | d |
| CEM-ORT1-045 | ort-03-214 | ORT-03 | b |
| CEM-ORT1-046 | ort-06-199 | ORT-06 | d |
| CEM-ORT1-047 | ort-06-200 | ORT-06 | c |
| CEM-ORT1-048 | ort-05-053 | ORT-05 | b |
| CEM-ORT1-049 | ort-12-028 | ORT-12 | c |
| CEM-ORT1-050 | ort-03-215 | ORT-03 | d |
| CEM-ORT1-051 | ort-01-037 | ORT-01 | c |
| CEM-ORT1-052 | ort-01-038 | ORT-01 | b |
| CEM-ORT1-053 | ort-05-054 | ORT-05 | a |
| CEM-ORT1-054 | ort-06-201 | ORT-06 | b |
| CEM-ORT1-055 | ort-03-216 | ORT-03 | b |
| CEM-ORT1-056 | ort-03-217 | ORT-03 | c |
| CEM-ORT1-057 | ort-01-039 | ORT-01 | b |
| CEM-ORT1-058 | ort-01-040 | ORT-01 | c |
| CEM-ORT1-059 | ort-06-202 | ORT-06 | b |
| CEM-ORT1-060 | ort-05-055 | ORT-05 | d |
| CEM-ORT1-061 | ort-03-218 | ORT-03 | c |
| CEM-ORT1-062 | ort-05-056 | ORT-05 | b |
| CEM-ORT1-063 | ort-01-041 | ORT-01 | c |
| CEM-ORT1-064 | ort-12-029 | ORT-12 | a |
| CEM-ORT1-065 | ort-03-219 | ORT-03 | d |
| CEM-ORT1-066 | ort-07-026 | ORT-07 | d |
| CEM-ORT1-067 | ort-01-042 | ORT-01 | b |
| CEM-ORT1-068 | ort-03-220 | ORT-03 | c |
| CEM-ORT1-069 | ort-06-203 | ORT-06 | d |
| CEM-ORT1-070 | ort-02-026 | ORT-02 | d |
| CEM-ORT1-071 | ort-02-027 | ORT-02 | c |
| CEM-ORT1-072 | ort-03-221 | ORT-03 | a |
| CEM-ORT1-073 | ort-01-043 | ORT-01 | e |
| CEM-ORT1-074 | ort-01-044 | ORT-01 | a |
| CEM-ORT1-075 | ort-03-222 | ORT-03 | e |
| CEM-ORT1-076 | ort-01-045 | ORT-01 | b |
| CEM-ORT1-077 | ort-01-046 | ORT-01 | d |
| CEM-ORT1-078 | ort-03-223 | ORT-03 | a |
| CEM-ORT1-079 | ort-05-057 | ORT-05 | a |
| CEM-ORT1-080 | ort-03-224 | ORT-03 | c |
| CEM-ORT1-081 | ort-06-204 | ORT-06 | e |
| CEM-ORT1-082 | ort-03-225 | ORT-03 | a |
| CEM-ORT1-083 | ort-01-047 | ORT-01 | d |
| CEM-ORT1-084 | ort-05-058 | ORT-05 | c |
| CEM-ORT1-085 | ort-05-059 | ORT-05 | b |
| CEM-ORT1-086 | ort-05-060 | ORT-05 | e |
| CEM-ORT1-087 | ort-12-030 | ORT-12 | c |
| CEM-ORT1-088 | ort-06-205 | ORT-06 | e |
| CEM-ORT1-089 | ort-06-206 | ORT-06 | d |
| CEM-ORT1-090 | ort-06-207 | ORT-06 | c |
| CEM-ORT1-091 | ort-05-061 | ORT-05 | b |
| CEM-ORT1-092 | ort-05-062 | ORT-05 | e |
| CEM-ORT1-093 | ort-05-063 | ORT-05 | c |
| CEM-ORT1-094 | ort-01-048 | ORT-01 | b |
| CEM-ORT1-095 | ort-06-208 | ORT-06 | c |
| CEM-ORT1-096 | ort-01-049 | ORT-01 | e |
| CEM-ORT1-097 | ort-05-064 | ORT-05 | b |
| CEM-ORT1-098 | ort-03-226 | ORT-03 | d |
| CEM-ORT1-099 | ort-01-050 | ORT-01 | b |
| CEM-ORT1-100 | ort-03-227 | ORT-03 | d |
| CEM-ORT1-101 | ort-06-209 | ORT-06 | a |
| CEM-ORT1-102 | ort-04-015 | ORT-04 | a |
| CEM-ORT1-103 | ort-04-016 | ORT-04 | e |
| CEM-ORT1-104 | ort-05-065 | ORT-05 | e |
| CEM-ORT1-105 | ort-06-210 | ORT-06 | c |
| CEM-ORT1-106 | ort-06-211 | ORT-06 | a |
| CEM-ORT1-107 | ort-01-051 | ORT-01 | a |
| CEM-ORT1-108 | ort-05-066 | ORT-05 | b |
| CEM-ORT1-109 | ort-03-228 | ORT-03 | d |
| CEM-ORT1-110 | ort-03-229 | ORT-03 | d |
| CEM-ORT1-111 | ort-11-026 | ORT-11 | b |
| CEM-ORT1-112 | ort-05-067 | ORT-05 | c |
| CEM-ORT1-113 | ort-05-068 | ORT-05 | c |
| CEM-ORT1-114 | ort-04-017 | ORT-04 | c |
| CEM-ORT1-115 | ort-06-212 | ORT-06 | a |
| CEM-ORT1-116 | ort-06-213 | ORT-06 | b |
| CEM-ORT1-117 | ort-08-099 | ORT-08 | c |
| CEM-ORT1-118 | ort-03-230 | ORT-03 | e |
| CEM-ORT1-119 | ort-03-231 | ORT-03 | b |
| CEM-ORT1-120 | ort-05-069 | ORT-05 | a |
| CEM-ORT1-121 | ort-06-214 | ORT-06 | c |
| CEM-ORT1-122 | ort-06-215 | ORT-06 | e |
| CEM-ORT1-123 | ort-02-028 | ORT-02 | e |
| CEM-ORT1-124 | ort-06-216 | ORT-06 | b |
| CEM-ORT1-125 | ort-03-232 | ORT-03 | d |
| CEM-ORT1-126 | ort-03-233 | ORT-03 | e |
| CEM-ORT1-127 | ort-06-217 | ORT-06 | c |
| CEM-ORT1-128 | ort-01-052 | ORT-01 | e |
| CEM-ORT1-129 | ort-02-029 | ORT-02 | c |
| CEM-ORT1-130 | ort-09-040 | ORT-09 | d |
| CEM-ORT1-131 | ort-06-218 | ORT-06 | c |
| CEM-ORT1-132 | ort-06-219 | ORT-06 | a |
| CEM-ORT1-133 | ort-06-220 | ORT-06 | e |
| CEM-ORT1-134 | ort-06-221 | ORT-06 | e |
| CEM-ORT1-135 | ort-02-030 | ORT-02 | b |
| CEM-ORT1-136 | ort-05-070 | ORT-05 | d |
| CEM-ORT1-137 | ort-06-222 | ORT-06 | c |
| CEM-ORT1-138 | ort-05-071 | ORT-05 | b |
| CEM-ORT1-139 | ort-06-223 | ORT-06 | d |
| CEM-ORT1-140 | ort-06-224 | ORT-06 | c |
| CEM-ORT1-141 | ort-03-234 | ORT-03 | d |
| CEM-ORT1-142 | ort-02-031 | ORT-02 | a |
| CEM-ORT1-143 | ort-06-225 | ORT-06 | c |
| CEM-ORT1-144 | ort-05-072 | ORT-05 | a |
| CEM-ORT1-145 | ort-06-226 | ORT-06 | e |
| CEM-ORT1-146 | ort-05-073 | ORT-05 | a |
| CEM-ORT1-147 | ort-06-227 | ORT-06 | b |
| CEM-ORT1-148 | ort-06-228 | ORT-06 | d |
| CEM-ORT1-149 | ort-03-235 | ORT-03 | d |
| CEM-ORT1-150 | ort-03-236 | ORT-03 | d |
| CEM-ORT1-151 | ort-06-229 | ORT-06 | b |
| CEM-ORT1-152 | ort-06-230 | ORT-06 | b |
| CEM-ORT1-153 | ort-06-231 | ORT-06 | a |
| CEM-ORT1-154 | ort-06-232 | ORT-06 | d |
| CEM-ORT1-155 | ort-06-233 | ORT-06 | a |
| CEM-ORT1-156 | ort-12-031 | ORT-12 | b |
| CEM-ORT1-157 | ort-01-053 | ORT-01 | b |
| CEM-ORT1-158 | ort-06-234 | ORT-06 | e |
| CEM-ORT1-159 | ort-06-235 | ORT-06 | a |
| CEM-ORT1-160 | ort-05-074 | ORT-05 | e |
| CEM-ORT1-161 | ort-03-237 | ORT-03 | d |
| CEM-ORT1-162 | ort-03-238 | ORT-03 | c |
| CEM-ORT1-163 | ort-06-236 | ORT-06 | d |
| CEM-ORT1-164 | ort-06-237 | ORT-06 | a |
| CEM-ORT1-165 | ort-05-075 | ORT-05 | d |
| CEM-ORT1-166 | ort-03-239 | ORT-03 | b |
| CEM-ORT1-167 | ort-06-238 | ORT-06 | b |
| CEM-ORT1-168 | ort-08-100 | ORT-08 | c |
| CEM-ORT1-169 | ort-03-240 | ORT-03 | e |
| CEM-ORT1-170 | ort-06-239 | ORT-06 | a |
| CEM-ORT1-171 | ort-06-240 | ORT-06 | c |
| CEM-ORT1-172 | ort-03-241 | ORT-03 | e |
| CEM-ORT1-173 | ort-06-241 | ORT-06 | c |
| CEM-ORT1-174 | ort-06-242 | ORT-06 | a |
| CEM-ORT1-175 | ort-06-243 | ORT-06 | c |
| CEM-ORT1-176 | ort-08-101 | ORT-08 | e |
| CEM-ORT1-177 | ort-03-242 | ORT-03 | a |
| CEM-ORT1-178 | ort-02-032 | ORT-02 | a |
| CEM-ORT1-179 | ort-03-243 | ORT-03 | a |
| CEM-ORT1-180 | ort-06-244 | ORT-06 | d |
| CEM-ORT1-181 | ort-01-054 | ORT-01 | d |
| CEM-ORT1-182 | ort-06-245 | ORT-06 | a |
| CEM-ORT1-183 | ort-12-032 | ORT-12 | d |
| CEM-ORT1-184 | ort-06-246 | ORT-06 | e |
| CEM-ORT1-185 | ort-06-247 | ORT-06 | b |
| CEM-ORT1-186 | ort-03-244 | ORT-03 | d |
| CEM-ORT1-187 | ort-08-102 | ORT-08 | d |
| CEM-ORT1-188 | ort-03-245 | ORT-03 | e |
| CEM-ORT1-189 | ort-05-076 | ORT-05 | c |
| CEM-ORT1-190 | ort-02-033 | ORT-02 | c |
| CEM-ORT1-191 | ort-05-077 | ORT-05 | d |
| CEM-ORT1-192 | ort-12-033 | ORT-12 | d |
| CEM-ORT1-193 | ort-12-034 | ORT-12 | a |
| CEM-ORT1-194 | ort-07-027 | ORT-07 | e |
| CEM-ORT1-195 | ort-03-246 | ORT-03 | d |
| CEM-ORT1-196 | ort-06-248 | ORT-06 | c |
| CEM-ORT1-197 | ort-06-249 | ORT-06 | a |
| CEM-ORT1-198 | ort-06-250 | ORT-06 | c |
| CEM-ORT1-199 | ort-05-078 | ORT-05 | a |
| CEM-ORT1-200 | ort-05-079 | ORT-05 | a |
| CEM-ORT1-201 | ort-08-103 | ORT-08 | b |
| CEM-ORT1-202 | ort-06-251 | ORT-06 | c |
| CEM-ORT1-203 | ort-06-252 | ORT-06 | b |
| CEM-ORT1-204 | ort-02-034 | ORT-02 | a |
| CEM-ORT1-205 | ort-06-253 | ORT-06 | b |
| CEM-ORT1-206 | ort-03-247 | ORT-03 | e |
| CEM-ORT1-207 | ort-02-035 | ORT-02 | e |
| CEM-ORT1-208 | ort-06-254 | ORT-06 | d |
| CEM-ORT1-209 | ort-06-255 | ORT-06 | c |
| CEM-ORT1-210 | ort-06-256 | ORT-06 | c |
| CEM-ORT1-211 | ort-05-080 | ORT-05 | b |
| CEM-ORT1-212 | ort-01-055 | ORT-01 | e |
| CEM-ORT1-213 | ort-08-104 | ORT-08 | c |
| CEM-ORT1-214 | ort-06-257 | ORT-06 | d |
| CEM-ORT1-215 | ort-06-258 | ORT-06 | b |
| CEM-ORT1-216 | ort-06-259 | ORT-06 | d |
| CEM-ORT1-217 | ort-06-260 | ORT-06 | b |
| CEM-ORT1-218 | ort-06-261 | ORT-06 | d |
| CEM-ORT1-219 | ort-05-081 | ORT-05 | e |
| CEM-ORT1-220 | ort-01-056 | ORT-01 | b |
| CEM-ORT1-221 | ort-03-248 | ORT-03 | b |
| CEM-ORT1-222 | ort-05-082 | ORT-05 | b |
| CEM-ORT1-223 | ort-02-036 | ORT-02 | c |
| CEM-ORT1-224 | ort-05-083 | ORT-05 | e |
| CEM-ORT1-225 | ort-08-105 | ORT-08 | b |
| CEM-ORT1-226 | ort-06-262 | ORT-06 | a |
| CEM-ORT1-227 | ort-08-106 | ORT-08 | d |
| CEM-ORT1-228 | ort-01-057 | ORT-01 | c |
| CEM-ORT1-229 | ort-03-249 | ORT-03 | d |
| CEM-ORT1-230 | ort-03-250 | ORT-03 | a |
| CEM-ORT1-231 | ort-06-263 | ORT-06 | b |
| CEM-ORT1-232 | ort-06-264 | ORT-06 | c |
| CEM-ORT1-233 | ort-01-058 | ORT-01 | d |
| CEM-ORT1-234 | ort-05-084 | ORT-05 | e |
| CEM-ORT1-235 | ort-06-265 | ORT-06 | e |
| CEM-ORT1-236 | ort-09-041 | ORT-09 | b |
| CEM-ORT1-237 | ort-09-042 | ORT-09 | c |
| CEM-ORT1-238 | ort-10-051 | ORT-10 | b |
| CEM-ORT1-239 | ort-02-037 | ORT-02 | a |
| CEM-ORT1-240 | ort-06-266 | ORT-06 | e |
| CEM-ORT1-241 | ort-12-035 | ORT-12 | c |
| CEM-ORT1-242 | ort-05-085 | ORT-05 | e |
| CEM-ORT1-243 | ort-05-086 | ORT-05 | d |
| CEM-ORT1-244 | ort-01-059 | ORT-01 | c |
| CEM-ORT1-245 | ort-03-251 | ORT-03 | a |
| CEM-ORT1-246 | ort-05-087 | ORT-05 | d |
| CEM-ORT1-247 | ort-05-088 | ORT-05 | b |
| CEM-ORT2-001 | ort-06-267 | ORT-06 | d |
| CEM-ORT2-002 | ort-05-089 | ORT-05 | e |
| CEM-ORT2-003 | ort-03-252 | ORT-03 | c |
| CEM-ORT2-004 | ort-06-268 | ORT-06 | e |
| CEM-ORT2-005 | ort-01-060 | ORT-01 | b |
| CEM-ORT2-006 | ort-06-269 | ORT-06 | c |
| CEM-ORT2-007 | ort-05-090 | ORT-05 | d |
| CEM-ORT2-008 | ort-02-038 | ORT-02 | b |
| CEM-ORT2-009 | ort-03-253 | ORT-03 | b |
| CEM-ORT2-010 | ort-08-107 | ORT-08 | d |
