# Endodoncja — pytania autorskie: wyjaśnienia UFO 3.0.2 (raport końcowy)

Data: 2026-10-26 · Supabase `unfcpipxraiyacyzqanh` · tematy END-01…END-24, `source='own'`
Źródło: Arabska-Przedpełska, Pawlicka (red.), *Współczesna endodoncja w praktyce*, Bestom 2011 (24 rozdziały TXT, znaczniki stron; END-NN = rozdział NN). Pytania CEM (105) nie były ruszane.

## 1. Liczby

| | |
|---|---|
| Pytania own aktywne | 644 |
| Z blokami UFO v3 w bazie | **__V3__ / 644** |
| Weryfikacja z plikami (hash trzonu, opcji, klucz, temat, wersja, md5 takeaway i correctReason) | **__ROZJAZDY__ rozjazdów** (agregat md5 po wszystkich pytaniach = oczekiwany); `question_edits`: __EDITS__ wpisów (źródło `end-own-ufo3-2026-10-26`); `topics.question_count` zgodne z liczbą aktywnych w 24/24; CEM (105) nietknięte; 0 wyłączonych |
| Wsad przez MCP | 55 plików (544 pytania) |
| Zablokowane przez klasyfikator → `WSZYSTKO_JEDNYM_RUCHEM.sql` (wgrał użytkownik) | 10 plików, 100 pytań: end-04-007…016, end-06-019…028, end-08-013…032, end-09-001…007 + end-10-001…013, end-12-011…017 + end-13-001…013, end-18-011 + end-19-001…009, end-21-011…012 + end-22-001…008 |
| Typy | 431 SBA, 213 `statement_set` |
| Zmieniona treść (trzon/opcje/klucz) | **151** pytań; stara wersja w `question_edits` |
| Zmienione klucze | **6** (lista niżej) |
| Wiersze `wiedza-ogólna` | 182 pytania |
| Do recenzji klinicznej | 37 pytań |
| `blocks_status` | `draft`, `blocks_source = writer` |

Zmienione treści per partia: p01 10 · p02 12 · p03 8 · p04 8 · p05 10 · p06 7 · p07 14 · p08 16 · p09 8 · p10 10 · p11 16 · p12 15 · p13 17.

Główne przyczyny zmian treści: **W4** (klucz zestawu = stwierdzenia obecne w ≥ 3 opcjach, trafialny bez wiedzy; ok. 60 pytań, naprawa jednym zestawem-dystraktorem, klucz i stwierdzenia bez zmian), **druga obronna odpowiedź wg dzisiejszej wiedzy** (dystraktor, który był fałszywy tylko wg książki z 2011 r.), **prawdziwe stwierdzenie/klucz stojący na nieaktualnej tezie** (zastąpione faktem prawdziwym dziś), błędy zapisu. Reguły formy (K1 klucz najdłuższy, K3, W2, W5) tylko raportowane w `uwaga:` — bez przebudowy.

### Zmienione klucze
- **end-13-044** b → a — płukanie kanału zęba z niedojrzałym wierzchołkiem: dziś niskie stężenie NaOCl (ok. 1,5%) pod małym ciśnieniem (AAE/ESE); książka: 3% H₂O₂. Opcja A przeredagowana, trzon „Według współczesnych zaleceń…”.
- **end-17-010** b → d — perforacja korzenia: zamknięcie MTA/bioceramiką i kontynuacja leczenia; książka: hemisekcja lub ekstrakcja. Trzon doprecyzowany (niewielka perforacja w 1/3 środkowej).
- **end-20-003** b → d — ząb > 60 min na sucho przed replantacją: mechaniczne usunięcie martwej ozębnej gazikiem (IADT 2020); książka: kwas cytrynowy + fluorek. Trzon z dopiskiem „zgodnie z aktualnymi zaleceniami (IADT 2020)”.
- **end-20-006** d → c — złamanie korzenia w 1/3 środkowej: szyna 4 tyg. (IADT 2020); książka: 6–12 tyg.
- **end-23-016** d → a — wkładka Ca(OH)₂ po replantacji do ok. 1 mies., potem wypełnienie ostateczne (IADT 2020); książka: „długoczasowe wypełnienie” do 10 mies. Trzon zmieniony.
- **end-24-013** a → b — zmiana niewygojona > 1 rok po prawidłowym leczeniu: resekcja z kiretażem jako postępowanie z wyboru; samodzielny kiretaż to w książce opinia „niektórych autorów”. Trzon bez warunków z s.406.

Klucze, w których litera została, a zmieniła się treść opcji-klucza, by była dziś prawdziwa: end-13-008 (pilniki 08–10 jednorazowe), end-13-015 (GG nr 2/3 ≈ pilnik 70/90 — książka sama sobie przeczy), end-09-001, end-09-003, end-16-023 (pulpotomia częściowa zamiast całkowitej, IADT 2020).

## 2. Ślepa recenzja i eskalacje

Próbka = wszystkie `do-recenzji` + losowe 10% (min. 3). Etap 1 bez klucza, etap 2 bloki z książką; plik z blokami recenzent dostawał dopiero po oddaniu odpowiedzi. Krytyczne = Z1–Z4 zawsze + Z5/Z6 oznaczone przez recenzenta jako krytyczne. Progi: klucze > 5% → ślepa recenzja całej partii; krytyczne > 15% pytań → korekta całej partii (świeży korektor, nie pisarz).

| Partia | Tematy | Próbka | Klucz ≠ | Kryt. | Eskalacja |
|---|---|---|---|---|---|
| p01 | END-01/02 | 6 | 0 | 1 (17%) | korekta całości — 18 poprawek w 12 pyt. |
| p02 | END-03/04/05 | 6 | 0 | 0 | — |
| p03 | END-05/06 | 5 | 0 | 2 (40%) | korekta całości — 28 poprawek w 19 pyt. |
| p04 | END-07/08 | 8 | 0 | 2 (25%) | korekta całości — 11 poprawek w 8 pyt. |
| p05 | END-08/09/10 | 7 | 0 | 1 (14%) | — |
| p06 | END-10/11 | 6 | 0 | 1 (17%) | korekta całości — 18 poprawek w 16 pyt. |
| p07 | END-12/13 | 8 | 0 | 2 (25%) | korekta całości — 30 poprawek w 23 pyt. |
| p08 | END-13 | 10 | 0 | 1 (10%) | — |
| p09 | END-13/14 | 7 | 0 | 3 (43%) | korekta całości — 27 poprawek w 17 pyt. |
| p10 | END-14/15 | 11 | 0 | 2 (18%) | korekta całości — 27 poprawek w 14 pyt. |
| p11 | END-16/17 | 11 | 0 | 3 (27%) | korekta całości — 23 poprawki w 18 pyt. |
| p12 | END-18/19/20 | 7 | 0 | 4 (57%) | korekta całości — 36 poprawek w 27 pyt. |
| p13 | END-21…24 | 10 | 0 | 2 (20%) | korekta całości — 29 poprawek w 20 pyt. |

- Rozbieżność etapu 1 z kluczem: **0 na 102** pytania w próbkach (żadna partia nie przekroczyła progu kluczy).
- **Druga runda ślepa** (koordynator, ponad wymóg): 40 pytań ze zmienionym kluczem/treścią po pierwszej recenzji albo z listy do recenzji klinicznej — **40/40 zgodne z kluczem**; 3 z pewnością średnią (end-13-013, end-13-015, end-20-020 — dopisane do recenzji klinicznej).
- Wszystkie zarzuty z próbek rozpatrzone: wiersze `recenzja: … przyjęty/odrzucony — powód` w PROJEKT. Odrzucone z dowodem m.in.: end-07-003 (liczba 25% jest w książce, s.114), end-20-010 ×2 (oba związki podane wprost, s.365/368).
- Typowe zarzuty krytyczne: **Z1** — opinia „niektórych autorów” albo przypuszczenie z książki podane jako reguła (p09, p10, p13); **Z5** — postępowanie z 2011 r. jako dzisiejszy standard (urazy, metody biologiczne, stany nagłe, wybielanie); **Z2** — liczba/porównanie bez pokrycia (p04); **Z4** — trzon odtwarzający warunki książki, w których broni się stara odpowiedź (end-17-010, end-24-013).

## 3. Do recenzji klinicznej (człowiek) — 37

**Zmienione klucze:** end-13-044, end-17-010, end-20-003, end-20-006, end-23-016, end-24-013.
**Urazy (IADT 2020 vs książka):** end-05-007 (przykrycie bezpośrednie vs pulpotomia częściowa — brak opcji z pulpotomią), end-20-004 (płyn Hanksa „do 4 dni”), end-20-020 (stw. 5: ankyloza vs resorpcja zamienna), end-23-004 (rozróżnienie ankyloza/resorpcja zastępcza), end-16-023 (brzmienie nowej opcji-klucza).
**Metody biologiczne / leczenie (ESE 2019):** end-16-002 (TCE w przykryciu pośrednim), end-16-019, end-16-031 (pierwsza kontrola 3 vs 6 mies.), end-16-026 (adrenalina do hemostazy), end-01-018 (lokalizacja zębiny — korektor zostawił stw. 1).
**Płukanie i medykacja:** end-13-049 (PCA w osadzie — sporne), end-13-050 (EDTA przed CHX — też osad), end-13-053 (HOCl vs OCl⁻, sprzeczność s.233/s.242), end-13-080 (ozon u dzieci i ciężarnych), end-13-087 (pasty kortykosteroidowo-antybiotykowe, „ESE 1994”), end-14-028 („bywa przyczyną” wbrew dosłownej książce).
**Stany nagłe, farmakologia:** end-08-004 (komparator mepiwakainy — prawdopodobny błąd książki), end-08-009 (flumazenil 5–10 µg/kg — ChPL), end-15-005 (udrożnienie otworu zamiast poszerzenia do 25 ISO), end-15-022, end-15-027 (czas antybiotyku po poprawie), end-15-026 (teza słabo potwierdzona — rozważyć utrzymanie pytania).
**Instrumentarium, długość robocza:** end-07-003 (endometr a rozrusznik — brzmienie trzonu), end-10-002, end-10-003 (daty ANSI/ISO — tylko książka), end-10-034 (skład pokrycia RaCe), end-10-039 (limity Mtwo vs jednorazowe użycie), end-13-013 (1 vs 2 mm), end-13-015 (średnice GG), end-13-016 (prędkości LightSpeed).
**Morfologia:** end-01-022 (kamienie miazgi vs zębiniaki — tradycja polskiego podręcznika).

Pełne powody: `praca/p??.txt` (wiersze `do-recenzji:`), zestawienie `raporty/dorec-all.txt` + `raporty/dorec-koordynator.txt` w paczce roboczej.

## 4. Nowe błędy książki i rozbieżności z aktualną wiedzą (ok. 140 wpisów; pełna lista: `claude/end/BLEDY-KSIAZKI-END.md`)

**Błędy zapisu / wewnętrzne sprzeczności:** Gates-Glidden nr 2 = pilnik 60, nr 3 = 80 (s.223) vs średnice 0,50–1,50 mm (s.164); limity użyć narzędzi s.218 vs s.225; gutaperka płynna > 65 °C (s.265) vs 160 °C (s.267); wymiana Ca(OH)₂ co 4–6 tyg. i co 3 mies. w jednym akapicie (s.364); „prostsze związki odbijają mniej światła” (s.353, odwrotnie); 3,6% H₂O₂ bez stężenia wyjściowego nadtlenku mocznika (s.353); szkło-jonomer odradzany jako bariera (s.353) vs zalecany (s.356); działanie NaOCl s.233 vs s.242; przepchnięcie „błędem w sztuce” (s.334) vs opracowanie do otworu anatomicznego z „puff” (s.207); komparator 3% mepiwakainy (s.134); „Prevotella nigresceus” (s.37); „błona” Emdogain (s.388); EndoActivator 3000–8000 Hz (s.241); „tomosynteza lub isodensity” (s.113); „chlorek toluenu” (rozdz. 13, znany).

**Nieaktualne względem wytycznych / współczesnej praktyki:**
- Diagnostyka: polskie podziały pulpopatii i zmian okołowierzchołkowych zamiast AAE; „martwica bardzo rzadka, bez odczynów” (s.70); „kostniwiak” zamiast okołowierzchołkowej dysplazji kostno-cementowej (WHO); rozrusznik jako przeciwwskazanie do testów elektrycznych i endometrów (s.51, s.115); CBCT „rutynowo” i z dużym FOV (s.116, s.124).
- Płukanie i medykacja: 3% H₂O₂ przy otwartym wierzchołku (s.235); zasięg płukania „kilka mm” poza igłę (s.240); PCA jako pewnik (s.243); „0,5% NaOCl nieszkodliwy” (s.234); 40% kwas cytrynowy (s.259); długotrwały Ca(OH)₂ w apeksyfikacji (s.249, s.364, s.399); pasty kortykosteroidowo-antybiotykowe, antyseptyki parujące, dewitalizacja (s.247, s.296–297); brak badań klinicznych ozonu (s.253); 5,25% NaOCl i wysokie stężenia antybiotyków w rewaskularyzacji (s.364–365).
- Wypełnianie: Endomethasone jako „najbardziej powszechny” (s.272); Resilon/Epiphany jako aktualne (s.268, s.274); wysięk jako główna przyczyna niepowodzeń (s.275); brak uszczelniaczy bioceramicznych.
- Instrumentarium: wielokrotne użycie pilników (s.164, s.172–173, s.218); brak NiTi z obróbką cieplną (CM, s.225); zdejmowanie sklepienia wiertłem walcowym wolnoobrotowym (s.216).
- Leczenie biologiczne (ESE 2019): obnażenie próchnicowe „zawsze zakażone” (s.65–66); MTA wymaga dwóch wizyt (s.311); podkłady światłoutwardzalne przeciwwskazane (s.311); płukanie rany solą zamiast NaOCl (s.315); adrenalina do hemostazy (s.318); amputacja ok. 40% powodzeń (s.318); amputacja całkowita po 5–7 dniach od urazu (s.317).
- Stany nagłe: leczenie otwarte do 24 h (s.74, s.298); antybiotyk wg objawów miejscowych (s.74); szeroka profilaktyka IZW, dawka po zabiegu, „dwukrotność dawki terapeutycznej” (s.300–301; AHA 2021/ESC 2023).
- Urazy (IADT 2012 → 2020): szyny 6–12 tyg. przy złamaniu korzenia, 3–6 tyg. przy nadwichnięciu, 6 tyg. po replantacji opóźnionej (s.366–370); kwas cytrynowy + fluorek przed replantacją (s.369); kontrola 6 lat (s.370); resorpcja „po 2–3 latach” w 80% (s.369); martwica po zwichnięciu jako reguła (s.31).
- Wybielanie: termokatalityczne i 30% H₂O₂ z nadboranem (s.354); zęby po urazie wyłączone z wybielania (s.356).
- Chirurgia, odbudowa, endo-perio: samodzielny kiretaż (s.406); torbiel i przepchnięty materiał jako samodzielne wskazanie do resekcji (s.406); immunosupresja bez stopniowania (s.407); 3 mm „usuwa całą deltę” (s.408); replantacja zamierzona „80% resorpcji” (s.410); korony metalowo-ceramiczne jako standard w trzonowcach, wkład jako „wzmocnienie”, amalgamat (UE 2025) (s.374–375); klasyfikacje Simona/Guldenera bez AAP/EFP 2017 (s.385).

## 5. Ryzyka

- Książka ma 15 lat; ok. 28% pytań (182) ma elementy wiedzy ogólnej (aktualne wytyczne zamiast książki) — sformułowane ostrożnie, ale nieweryfikowane z oryginałami wytycznych w sieci (praca offline). Najwięcej w END-13 (płukanie), END-15 (stany nagłe), END-16 (metody biologiczne), END-20 (urazy).
- Klucze stoją na aktualnej wiedzy, nie na książce — student uczący się wyłącznie z podręcznika 2011 może w pytaniach z listy błędów odpowiedzieć inaczej (zamierzone; w kilku trzonach dopisano kotwicę „wg współczesnych zaleceń / IADT 2020” albo „według klasycznego protokołu”).
- Partie bez eskalacji (p02, p05, p08; 151 pytań) — bloki spoza próbek przeszły bramki automatyczne, dowód z książki i przejście korektora pisarza, bez ślepej recenzji bloków. W pozostałych 10 partiach każdy blok przeczytał drugi korektor.
- Wysoki odsetek partii z eskalacją (10/13) wynika głównie z Z1/Z5: pisarze przenosili do Zasady/Pułapki opinie i protokoły z 2011 r. jako reguły. Po korekcie całości nie robiono trzeciej ślepej rundy bloków (tylko druga runda kluczy na 40 pytaniach).
- Kilka trzonów zawiera atrybucję „według części autorów” / „według klasycznego protokołu” (end-12-013 stw. 3, end-15-010, end-16-019, end-16-031) — to nie meta-odwołanie do materiału, ale styl odbiega od CEM; do decyzji.
- `blocks_status = draft` → `reviewed` po decyzji właściciela.

## 6. Pliki

Paczka robocza: `Endodoncja/_claude_praca/end_praca_kopia.tgz` — `praca/` (bloki + PROJEKT z dowodami, BLEDY-p??.txt), `kolejka/` (kopie z bazy, zweryfikowane hashami), `out/` (JSONL), `wsad/` (SQL, expected.jsonl, logi), `recenzja/` (próbki, odpowiedzi, zarzuty, runda 2), `raporty/` (raporty partii, korekty całości, listy do recenzji), `tools/` (kolejka, check_tresc, verify_end, audit_gate, bramki.sh, make_apply_sql, verify_load, verify_agg, probka, wynik_recenzji), `ref/` (karty pisarza, recenzenta, korektora, pola minowe).
