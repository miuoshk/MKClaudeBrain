# CEM zachowawcza → Kurs na LDEK — raport wsadu

Data: 2026-10-11 · źródło: baza pytań LDEK (CEM), stomatologia zachowawcza, pyt. 1–476 (txt) + klucz s. 411–413 · uzasadnienia: UFO 3.0, dowody z podręcznika „Stomatologia zachowawcza” (rozdz. 1–23)

## Status

**Wgrane na prod (2026-10-11, SQL Editor).** 475 wierszy, 463 aktywne, 12 wstrzymanych (ryciny). Sprawdzenie po wsadzie: treść, opcje, klucz, bloki v3 i temat każdego wiersza zgodne 1:1 z `ALL.full.jsonl` (md5 per pole, 0 rozbieżności), 0 zduplikowanych ID, każde pytanie ma wyrenderowane `explanation`, `topics.question_count` = liczba aktywnych we wszystkich ZAC-01…23.

## Liczby

- Pytań: **475** (pyt. 19 ma w kluczu X = unieważnione przez CEM, pominięte).
- Klucz z txt porównany z tabelą klucza w książce: **475/475 zgodny**.
- Aktywne: **463**; wstrzymane (`is_active=false`): **12** — wszystkie z powodu ryciny.
- Typy: 356 SBA (w tym pytania o kolejność i 4 pytania „wskaż fałszywe” z opcjami-zestawami zapisane jako SBA: 289, 346, 433, 469), 119 zestawów stwierdzeń.
- Bramki na całości: build 0 błędów, `ufo3_audit.py --strict` 0 FAIL / 0 WARN, `verify_zac.py` — każdy cytat w PROJEKT znaleziony dosłownie w podanym rozdziale, każde pytanie ma ≥ 1 potwierdzony dowód.
- Ślepa recenzja: **100%** (10 recenzentów rozwiązywało bez klucza, potem oceniało bloki), runda poprawek, **druga ślepa recenzja** 26 pytań ze zmienioną treścią/kluczem, druga runda poprawek.
- Pułapka w 432 pytaniach; wiersz `wiedza-ogólna` (książka nie pokrywa wprost części faktu) w 205 — warto, żeby klinicysta przejrzał zwłaszcza: Vertucci, balanced force, technika antykrzywiznowa, bikuspidacja/premolaryzacja, Gow-Gates, symbole ISO.

## Pliki (Downloads/zacho-cem/)

- `sql/chunk01.sql … chunk12.sql` — wsad w 12 kawałkach (po ~40 pytań). Każdy jest jednym INSERT-em, idempotentny (strażnik po `source_code` CEM-ZAC-NNN), self-numbering ID w tematach ZAC (prefiksy jak w bazie, np. `zac-17-17-NNN`), `source='cem'`, `batch_label='cem_zac_ldek_2026/1'`, bloki v3 (trigger renderuje `explanation`).
- `sql/01-zachowawcza-cem-insert.sql` — to samo w jednym pliku z `BEGIN/COMMIT` i `refresh_topic_counts` (1 MB — SQL Editor może się przy nim dławić, bezpieczniej chunki).
- `partie/z01–z10.txt` — źródło w formacie fabryki z PROJEKT: dowody [ZNN] „cytat”, naprawy OCR, spory klucza, decyzje recenzji.
- `slepa/` — arkusze, odpowiedzi recenzentów (etap 1) i recenzje.
- `ALL.full.jsonl` — finalne bloki.

**Jak wgrać:** SQL Editor → wklej i uruchom `chunk01.sql`, potem kolejne do `chunk12.sql` → na koniec `select refresh_topic_counts(array(select distinct topic_id from questions where source_code like 'CEM-ZAC-%'));`. Kontrola: `select count(*), count(*) filter (where is_active) from questions where source_code like 'CEM-ZAC-%';` → 475 / 463. Ponowne uruchomienie chunka nic nie zdubluje.

## Wstrzymane — wymagają ryciny (is_active=false)

58, 80, 102, 112, 136, 164, 188, 202, 226, 266, 286, 319. Ryciny są na zdjęciach w `Downloads/zacho` (np. 58 → IMG_6193, 80 → IMG_6196, 266 → IMG_6215, 319 → IMG_6220). Po wgraniu ryciny w adminie (`question-images`) wystarczy `is_active=true`. Bloki są napisane wprost pod rycinę zgodną z kluczem (recenzenci sprawdzili 80, 266, 319 na zdjęciach — zgodne).

## Zmiany klucza (5)

Zgodnie z zasadą „pytanie ma być poprawne dziś” — tam, gdzie klucz CEM przeczył podręcznikowi i nie dało się tego naprawić jedną zmianą treści:

- **14**: c → d — małe obnażenie próchnicowe jest wskazaniem do pokrycia bezpośredniego [Z17]; stw. 5 fałszywe.
- **69**: d → e — igłę Lentulo na głębokość DR − 0,5–1 mm wprowadza się już na wolnych obrotach [Z17].
- **99**: a → b — ubytek do połączenia szkliwno-zębinowego to Si/Sta 3.1, a 3.2 sięga połączenia szkliwno-cementowego [Z14].
- **119**: b → c — „3 rozmiary ponad pilnik początkowy” to reguła step back, nie definicja MAF [Z17].
- **470**: c → e — 0,01–0,1 µm to zakres mikrofili, mikrohybrydy to mikrofile + minifile (tab. 4.3) [Z4].

## Zmiany treści przy zachowanym kluczu CEM (21 pytań)

8, 9, 16, 22, 25, 30, 81, 104, 134, 197, 229, 251, 255, 264, 265, 289, 305, 318, 398, 416, 471. Każda zmiana: jedna opcja albo jedno stwierdzenie, tak żeby klucz CEM był jedyną obronną odpowiedzią. Szczegóły z cytatami: linie `treść-zmieniona:` w `partie/*.txt`. Najważniejsze: 81 (NiTi maszynowe pracują obrotem), 104 (perhydrol → nadboran sodu), 197 (opcja D: 15% kwas cytrynowy jest w zakresie), 264 (antyseptyczne leczenie → martwa miazga), 265 (cukrzyca/endoprotezy → IZW / immunosupresja, AHA/ESC), 471 (OptiDam → OpalDam).

## Spory klucza średnie (aktywne, klucz broni się słabo)

7 (kieł prawy/lewy vs „kieł szczęki”), 63, 66 (każdy wymieniony cukier jest fermentowany), 72 (cukrzyca a osłona antybiotykowa — podręcznik vs AHA/ESC), 89, 121 (resekcja vs reendo wg ESE), 161, 209, 241 (pokrycie bezpośrednie przy obnażeniu próchnicowym — niespójność rozdz. 15 i 17). Opis w liniach `spór-klucza:`.

## Inne uwagi

- **Naprawy OCR**: tekst z txt miał literówki, dopiski z marginesów (np. „Dziecięco - 302 p.”, „ZANATALT87 Wohl miesz. 53g”) i kawałki sąsiednich pytań w opcjach (183, 191, 192, 299, 320, 382). Poprawione bez zmiany sensu, każda większa naprawa w `ocr:`. Pyt. 457: stw. 3 było nieczytelne, odtworzone.
- **Dublety treści w CEM** (różne dystraktory, zostawione): 013/046, 035/048, 040/043, 114/128, 386/433, 413/420, 140/177/200/259 (pH płytki 30–60 min).
- **Błędy w podręczniku** ważne przy reklamacjach: rozdz. 9 „1,1%, czyli 5000 ppm” (1,1% NaF ≈ 5000 ppm F⁻, nie 1,1% F); rozdz. 10 wodorowęglany w μmol zamiast mmol/l.

## Mapowanie nr CEM → id w bazie

| Nr | id | Aktywne |
|---|---|---|
| 1 | zac-04-189 | tak |
| 2 | zac-05-084 | tak |
| 3 | zac-04-190 | tak |
| 4 | zac-04-191 | tak |
| 5 | zac-20-040 | tak |
| 6 | zac-17-17-198 | tak |
| 7 | zac-17-17-199 | tak |
| 8 | zac-10-10-095 | tak |
| 9 | zac-15-15-125 | tak |
| 10 | zac-15-15-126 | tak |
| 11 | zac-17-17-200 | tak |
| 12 | zac-17-17-201 | tak |
| 13 | zac-19-039 | tak |
| 14 | zac-17-17-202 | tak |
| 15 | zac-19-040 | tak |
| 16 | zac-05-085 | tak |
| 17 | zac-18-035 | tak |
| 18 | zac-17-17-203 | tak |
| 20 | zac-10-10-096 | tak |
| 21 | zac-12-040 | tak |
| 22 | zac-17-17-204 | tak |
| 23 | zac-08-037 | tak |
| 24 | zac-04-192 | tak |
| 25 | zac-19-041 | tak |
| 26 | zac-17-17-205 | tak |
| 27 | zac-12-041 | tak |
| 28 | zac-15-15-127 | tak |
| 29 | zac-17-17-206 | tak |
| 30 | zac-13-13-069 | tak |
| 31 | zac-04-193 | tak |
| 32 | zac-17-17-207 | tak |
| 33 | zac-17-17-208 | tak |
| 34 | zac-23-039 | tak |
| 35 | zac-17-17-209 | tak |
| 36 | zac-18-036 | tak |
| 37 | zac-13-13-070 | tak |
| 38 | zac-04-194 | tak |
| 39 | zac-17-17-210 | tak |
| 40 | zac-17-17-211 | tak |
| 41 | zac-17-17-212 | tak |
| 42 | zac-14-14-214 | tak |
| 43 | zac-17-17-213 | tak |
| 44 | zac-17-17-214 | tak |
| 45 | zac-04-195 | tak |
| 46 | zac-17-17-215 | tak |
| 47 | zac-17-17-216 | tak |
| 48 | zac-17-17-217 | tak |
| 49 | zac-09-101 | tak |
| 50 | zac-23-040 | tak |
| 51 | zac-13-13-071 | tak |
| 52 | zac-15-15-128 | tak |
| 53 | zac-17-17-218 | tak |
| 54 | zac-16-16-110 | tak |
| 55 | zac-14-14-215 | tak |
| 56 | zac-14-14-216 | tak |
| 57 | zac-09-102 | tak |
| 58 | zac-19-042 | NIE (rycina) |
| 59 | zac-15-15-129 | tak |
| 60 | zac-17-17-219 | tak |
| 61 | zac-11-045 | tak |
| 62 | zac-06-047 | tak |
| 63 | zac-04-196 | tak |
| 64 | zac-17-17-220 | tak |
| 65 | zac-04-197 | tak |
| 66 | zac-10-10-097 | tak |
| 67 | zac-19-043 | tak |
| 68 | zac-17-17-221 | tak |
| 69 | zac-17-17-222 | tak |
| 70 | zac-04-198 | tak |
| 71 | zac-04-199 | tak |
| 72 | zac-22-039 | tak |
| 73 | zac-11-046 | tak |
| 74 | zac-20-041 | tak |
| 75 | zac-07-053 | tak |
| 76 | zac-17-17-223 | tak |
| 77 | zac-15-15-130 | tak |
| 78 | zac-23-041 | tak |
| 79 | zac-10-10-098 | tak |
| 80 | zac-17-17-224 | NIE (rycina) |
| 81 | zac-17-17-225 | tak |
| 82 | zac-17-17-226 | tak |
| 83 | zac-11-047 | tak |
| 84 | zac-20-042 | tak |
| 85 | zac-23-042 | tak |
| 86 | zac-12-042 | tak |
| 87 | zac-15-15-131 | tak |
| 88 | zac-04-200 | tak |
| 89 | zac-17-17-227 | tak |
| 90 | zac-13-13-072 | tak |
| 91 | zac-18-037 | tak |
| 92 | zac-04-201 | tak |
| 93 | zac-17-17-228 | tak |
| 94 | zac-13-13-073 | tak |
| 95 | zac-17-17-229 | tak |
| 96 | zac-19-044 | tak |
| 97 | zac-19-045 | tak |
| 98 | zac-14-14-217 | tak |
| 99 | zac-14-14-218 | tak |
| 100 | zac-16-16-111 | tak |
| 101 | zac-15-15-132 | tak |
| 102 | zac-19-046 | NIE (rycina) |
| 103 | zac-07-054 | tak |
| 104 | zac-23-043 | tak |
| 105 | zac-23-044 | tak |
| 106 | zac-17-17-230 | tak |
| 107 | zac-19-047 | tak |
| 108 | zac-18-038 | tak |
| 109 | zac-19-048 | tak |
| 110 | zac-20-043 | tak |
| 111 | zac-15-15-133 | tak |
| 112 | zac-19-049 | NIE (rycina) |
| 113 | zac-19-050 | tak |
| 114 | zac-23-045 | tak |
| 115 | zac-21-039 | tak |
| 116 | zac-12-043 | tak |
| 117 | zac-16-16-112 | tak |
| 118 | zac-17-17-231 | tak |
| 119 | zac-17-17-232 | tak |
| 120 | zac-05-086 | tak |
| 121 | zac-16-16-113 | tak |
| 122 | zac-09-103 | tak |
| 123 | zac-15-15-134 | tak |
| 124 | zac-04-202 | tak |
| 125 | zac-17-17-233 | tak |
| 126 | zac-07-055 | tak |
| 127 | zac-04-203 | tak |
| 128 | zac-23-046 | tak |
| 129 | zac-13-13-074 | tak |
| 130 | zac-17-17-234 | tak |
| 131 | zac-18-039 | tak |
| 132 | zac-15-15-135 | tak |
| 133 | zac-17-17-235 | tak |
| 134 | zac-04-204 | tak |
| 135 | zac-06-048 | tak |
| 136 | zac-14-14-219 | NIE (rycina) |
| 137 | zac-11-048 | tak |
| 138 | zac-05-087 | tak |
| 139 | zac-04-205 | tak |
| 140 | zac-10-10-099 | tak |
| 141 | zac-17-17-236 | tak |
| 142 | zac-17-17-237 | tak |
| 143 | zac-17-17-238 | tak |
| 144 | zac-17-17-239 | tak |
| 145 | zac-17-17-240 | tak |
| 146 | zac-14-14-220 | tak |
| 147 | zac-19-051 | tak |
| 148 | zac-15-15-136 | tak |
| 149 | zac-17-17-241 | tak |
| 150 | zac-17-17-242 | tak |
| 151 | zac-14-14-221 | tak |
| 152 | zac-23-047 | tak |
| 153 | zac-10-10-100 | tak |
| 154 | zac-08-038 | tak |
| 155 | zac-18-040 | tak |
| 156 | zac-19-052 | tak |
| 157 | zac-17-17-243 | tak |
| 158 | zac-17-17-244 | tak |
| 159 | zac-17-17-245 | tak |
| 160 | zac-18-041 | tak |
| 161 | zac-12-044 | tak |
| 162 | zac-04-206 | tak |
| 163 | zac-10-10-101 | tak |
| 164 | zac-17-17-246 | NIE (rycina) |
| 165 | zac-17-17-247 | tak |
| 166 | zac-17-17-248 | tak |
| 167 | zac-20-044 | tak |
| 168 | zac-15-15-137 | tak |
| 169 | zac-17-17-249 | tak |
| 170 | zac-14-14-222 | tak |
| 171 | zac-04-207 | tak |
| 172 | zac-09-104 | tak |
| 173 | zac-17-17-250 | tak |
| 174 | zac-19-053 | tak |
| 175 | zac-06-049 | tak |
| 176 | zac-17-17-251 | tak |
| 177 | zac-10-10-102 | tak |
| 178 | zac-17-17-252 | tak |
| 179 | zac-10-10-103 | tak |
| 180 | zac-14-14-223 | tak |
| 181 | zac-04-208 | tak |
| 182 | zac-04-209 | tak |
| 183 | zac-17-17-253 | tak |
| 184 | zac-15-15-138 | tak |
| 185 | zac-09-105 | tak |
| 186 | zac-15-15-139 | tak |
| 187 | zac-17-17-254 | tak |
| 188 | zac-14-14-224 | NIE (rycina) |
| 189 | zac-17-17-255 | tak |
| 190 | zac-04-210 | tak |
| 191 | zac-17-17-256 | tak |
| 192 | zac-21-040 | tak |
| 193 | zac-12-045 | tak |
| 194 | zac-14-14-225 | tak |
| 195 | zac-04-211 | tak |
| 196 | zac-09-106 | tak |
| 197 | zac-17-17-257 | tak |
| 198 | zac-17-17-258 | tak |
| 199 | zac-10-10-104 | tak |
| 200 | zac-10-10-105 | tak |
| 201 | zac-14-14-226 | tak |
| 202 | zac-17-17-259 | NIE (rycina) |
| 203 | zac-23-048 | tak |
| 204 | zac-07-056 | tak |
| 205 | zac-06-050 | tak |
| 206 | zac-04-212 | tak |
| 207 | zac-12-046 | tak |
| 208 | zac-17-17-260 | tak |
| 209 | zac-17-17-261 | tak |
| 210 | zac-15-15-140 | tak |
| 211 | zac-17-17-262 | tak |
| 212 | zac-23-049 | tak |
| 213 | zac-06-051 | tak |
| 214 | zac-16-16-114 | tak |
| 215 | zac-17-17-263 | tak |
| 216 | zac-23-050 | tak |
| 217 | zac-14-14-227 | tak |
| 218 | zac-16-16-115 | tak |
| 219 | zac-04-213 | tak |
| 220 | zac-14-14-228 | tak |
| 221 | zac-17-17-264 | tak |
| 222 | zac-17-17-265 | tak |
| 223 | zac-17-17-266 | tak |
| 224 | zac-16-16-116 | tak |
| 225 | zac-20-045 | tak |
| 226 | zac-14-14-229 | NIE (rycina) |
| 227 | zac-14-14-230 | tak |
| 228 | zac-06-052 | tak |
| 229 | zac-17-17-267 | tak |
| 230 | zac-05-088 | tak |
| 231 | zac-10-10-106 | tak |
| 232 | zac-12-047 | tak |
| 233 | zac-16-16-117 | tak |
| 234 | zac-19-054 | tak |
| 235 | zac-04-214 | tak |
| 236 | zac-17-17-268 | tak |
| 237 | zac-17-17-269 | tak |
| 238 | zac-15-15-141 | tak |
| 239 | zac-15-15-142 | tak |
| 240 | zac-07-057 | tak |
| 241 | zac-17-17-270 | tak |
| 242 | zac-04-215 | tak |
| 243 | zac-17-17-271 | tak |
| 244 | zac-17-17-272 | tak |
| 245 | zac-14-14-231 | tak |
| 246 | zac-01-040 | tak |
| 247 | zac-14-14-232 | tak |
| 248 | zac-17-17-273 | tak |
| 249 | zac-15-15-143 | tak |
| 250 | zac-21-041 | tak |
| 251 | zac-19-055 | tak |
| 252 | zac-15-15-144 | tak |
| 253 | zac-15-15-145 | tak |
| 254 | zac-14-14-233 | tak |
| 255 | zac-17-17-274 | tak |
| 256 | zac-14-14-234 | tak |
| 257 | zac-17-17-275 | tak |
| 258 | zac-15-15-146 | tak |
| 259 | zac-10-10-107 | tak |
| 260 | zac-04-216 | tak |
| 261 | zac-06-053 | tak |
| 262 | zac-19-056 | tak |
| 263 | zac-17-17-276 | tak |
| 264 | zac-17-17-277 | tak |
| 265 | zac-22-040 | tak |
| 266 | zac-17-17-278 | NIE (rycina) |
| 267 | zac-17-17-279 | tak |
| 268 | zac-04-217 | tak |
| 269 | zac-19-057 | tak |
| 270 | zac-17-17-280 | tak |
| 271 | zac-04-218 | tak |
| 272 | zac-17-17-281 | tak |
| 273 | zac-17-17-282 | tak |
| 274 | zac-17-17-283 | tak |
| 275 | zac-17-17-284 | tak |
| 276 | zac-17-17-285 | tak |
| 277 | zac-04-219 | tak |
| 278 | zac-16-16-118 | tak |
| 279 | zac-16-16-119 | tak |
| 280 | zac-11-049 | tak |
| 281 | zac-09-107 | tak |
| 282 | zac-16-16-120 | tak |
| 283 | zac-18-042 | tak |
| 284 | zac-15-15-147 | tak |
| 285 | zac-19-058 | tak |
| 286 | zac-23-051 | NIE (rycina) |
| 287 | zac-23-052 | tak |
| 288 | zac-17-17-286 | tak |
| 289 | zac-17-17-287 | tak |
| 290 | zac-17-17-288 | tak |
| 291 | zac-11-050 | tak |
| 292 | zac-17-17-289 | tak |
| 293 | zac-11-051 | tak |
| 294 | zac-17-17-290 | tak |
| 295 | zac-19-059 | tak |
| 296 | zac-06-054 | tak |
| 297 | zac-15-15-148 | tak |
| 298 | zac-17-17-291 | tak |
| 299 | zac-04-220 | tak |
| 300 | zac-17-17-292 | tak |
| 301 | zac-10-10-108 | tak |
| 302 | zac-17-17-293 | tak |
| 303 | zac-16-16-121 | tak |
| 304 | zac-23-053 | tak |
| 305 | zac-06-055 | tak |
| 306 | zac-11-052 | tak |
| 307 | zac-17-17-294 | tak |
| 308 | zac-17-17-295 | tak |
| 309 | zac-20-046 | tak |
| 310 | zac-11-053 | tak |
| 311 | zac-11-054 | tak |
| 312 | zac-10-10-109 | tak |
| 313 | zac-10-10-110 | tak |
| 314 | zac-17-17-296 | tak |
| 315 | zac-17-17-297 | tak |
| 316 | zac-15-15-149 | tak |
| 317 | zac-05-089 | tak |
| 318 | zac-20-047 | tak |
| 319 | zac-17-17-298 | NIE (rycina) |
| 320 | zac-17-17-299 | tak |
| 321 | zac-15-15-150 | tak |
| 322 | zac-23-054 | tak |
| 323 | zac-17-17-300 | tak |
| 324 | zac-04-221 | tak |
| 325 | zac-16-16-122 | tak |
| 326 | zac-17-17-301 | tak |
| 327 | zac-14-14-235 | tak |
| 328 | zac-17-17-302 | tak |
| 329 | zac-15-15-151 | tak |
| 330 | zac-17-17-303 | tak |
| 331 | zac-15-15-152 | tak |
| 332 | zac-16-16-123 | tak |
| 333 | zac-02-038 | tak |
| 334 | zac-15-15-153 | tak |
| 335 | zac-17-17-304 | tak |
| 336 | zac-09-108 | tak |
| 337 | zac-10-10-111 | tak |
| 338 | zac-19-060 | tak |
| 339 | zac-05-090 | tak |
| 340 | zac-04-222 | tak |
| 341 | zac-10-10-112 | tak |
| 342 | zac-17-17-305 | tak |
| 343 | zac-17-17-306 | tak |
| 344 | zac-06-056 | tak |
| 345 | zac-20-048 | tak |
| 346 | zac-04-223 | tak |
| 347 | zac-06-057 | tak |
| 348 | zac-15-15-154 | tak |
| 349 | zac-15-15-155 | tak |
| 350 | zac-17-17-307 | tak |
| 351 | zac-17-17-308 | tak |
| 352 | zac-04-224 | tak |
| 353 | zac-11-055 | tak |
| 354 | zac-06-058 | tak |
| 355 | zac-16-16-124 | tak |
| 356 | zac-17-17-309 | tak |
| 357 | zac-17-17-310 | tak |
| 358 | zac-06-059 | tak |
| 359 | zac-11-056 | tak |
| 360 | zac-17-17-311 | tak |
| 361 | zac-21-042 | tak |
| 362 | zac-11-057 | tak |
| 363 | zac-17-17-312 | tak |
| 364 | zac-17-17-313 | tak |
| 365 | zac-11-058 | tak |
| 366 | zac-11-059 | tak |
| 367 | zac-10-10-113 | tak |
| 368 | zac-04-225 | tak |
| 369 | zac-15-15-156 | tak |
| 370 | zac-17-17-314 | tak |
| 371 | zac-10-10-114 | tak |
| 372 | zac-05-091 | tak |
| 373 | zac-17-17-315 | tak |
| 374 | zac-17-17-316 | tak |
| 375 | zac-17-17-317 | tak |
| 376 | zac-17-17-318 | tak |
| 377 | zac-13-13-075 | tak |
| 378 | zac-17-17-319 | tak |
| 379 | zac-16-16-125 | tak |
| 380 | zac-06-060 | tak |
| 381 | zac-17-17-320 | tak |
| 382 | zac-17-17-321 | tak |
| 383 | zac-16-16-126 | tak |
| 384 | zac-17-17-322 | tak |
| 385 | zac-14-14-236 | tak |
| 386 | zac-10-10-115 | tak |
| 387 | zac-04-226 | tak |
| 388 | zac-17-17-323 | tak |
| 389 | zac-17-17-324 | tak |
| 390 | zac-17-17-325 | tak |
| 391 | zac-20-049 | tak |
| 392 | zac-17-17-326 | tak |
| 393 | zac-14-14-237 | tak |
| 394 | zac-23-055 | tak |
| 395 | zac-13-13-076 | tak |
| 396 | zac-16-16-127 | tak |
| 397 | zac-05-092 | tak |
| 398 | zac-17-17-327 | tak |
| 399 | zac-17-17-328 | tak |
| 400 | zac-15-15-157 | tak |
| 401 | zac-16-16-128 | tak |
| 402 | zac-06-061 | tak |
| 403 | zac-04-227 | tak |
| 404 | zac-14-14-238 | tak |
| 405 | zac-04-228 | tak |
| 406 | zac-11-060 | tak |
| 407 | zac-20-050 | tak |
| 408 | zac-10-10-116 | tak |
| 409 | zac-04-229 | tak |
| 410 | zac-12-048 | tak |
| 411 | zac-17-17-329 | tak |
| 412 | zac-04-230 | tak |
| 413 | zac-17-17-330 | tak |
| 414 | zac-17-17-331 | tak |
| 415 | zac-12-049 | tak |
| 416 | zac-17-17-332 | tak |
| 417 | zac-04-231 | tak |
| 418 | zac-11-061 | tak |
| 419 | zac-15-15-158 | tak |
| 420 | zac-17-17-333 | tak |
| 421 | zac-17-17-334 | tak |
| 422 | zac-15-15-159 | tak |
| 423 | zac-05-093 | tak |
| 424 | zac-10-10-117 | tak |
| 425 | zac-17-17-335 | tak |
| 426 | zac-11-062 | tak |
| 427 | zac-17-17-336 | tak |
| 428 | zac-16-16-129 | tak |
| 429 | zac-16-16-130 | tak |
| 430 | zac-10-10-118 | tak |
| 431 | zac-10-10-119 | tak |
| 432 | zac-17-17-337 | tak |
| 433 | zac-10-10-120 | tak |
| 434 | zac-10-10-121 | tak |
| 435 | zac-16-16-131 | tak |
| 436 | zac-16-16-132 | tak |
| 437 | zac-20-051 | tak |
| 438 | zac-14-14-239 | tak |
| 439 | zac-11-063 | tak |
| 440 | zac-17-17-338 | tak |
| 441 | zac-15-15-160 | tak |
| 442 | zac-14-14-240 | tak |
| 443 | zac-10-10-122 | tak |
| 444 | zac-20-052 | tak |
| 445 | zac-21-043 | tak |
| 446 | zac-18-043 | tak |
| 447 | zac-06-062 | tak |
| 448 | zac-14-14-241 | tak |
| 449 | zac-07-058 | tak |
| 450 | zac-13-13-077 | tak |
| 451 | zac-17-17-339 | tak |
| 452 | zac-15-15-161 | tak |
| 453 | zac-17-17-340 | tak |
| 454 | zac-17-17-341 | tak |
| 455 | zac-15-15-162 | tak |
| 456 | zac-06-063 | tak |
| 457 | zac-14-14-242 | tak |
| 458 | zac-04-232 | tak |
| 459 | zac-15-15-163 | tak |
| 460 | zac-15-15-164 | tak |
| 461 | zac-17-17-342 | tak |
| 462 | zac-04-233 | tak |
| 463 | zac-17-17-343 | tak |
| 464 | zac-23-056 | tak |
| 465 | zac-06-064 | tak |
| 466 | zac-08-039 | tak |
| 467 | zac-20-053 | tak |
| 468 | zac-13-13-078 | tak |
| 469 | zac-17-17-344 | tak |
| 470 | zac-04-234 | tak |
| 471 | zac-18-044 | tak |
| 472 | zac-12-050 | tak |
| 473 | zac-07-059 | tak |
| 474 | zac-06-065 | tak |
| 475 | zac-10-10-123 | tak |
| 476 | zac-12-051 | tak |
