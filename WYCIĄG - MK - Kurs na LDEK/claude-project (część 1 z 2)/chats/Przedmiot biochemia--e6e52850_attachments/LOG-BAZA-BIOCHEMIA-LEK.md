# Biochemia – kierunek lekarski: log bazy pytań (dla przyszłych botów)

Stan na 2026-11-21. Projekt Supabase `unfcpipxraiyacyzqanh`, tabela `public.questions`.

## Co jest w bazie

| | |
|---|---|
| Prefiks id | `bchl-NNNN` (numer = kolejność po deduplikacji wspomnień; luki w numeracji to duplikaty/konflikty, nie błąd) |
| Wstawiono | 1344 pytania, wszystkie z `explanation_blocks` v3 (UFO 3.0), `blocks_source='converter'`, `blocks_status='draft'` |
| Aktywne | 1322; 22 ma `is_active=false` + `duplicate_of=bch-…` (identyczne z pytaniem banku stoma; patrz niżej) |
| `tracks` | `['lekarski']` dla każdego – stomatologia ich nie widzi |
| `source` | `'uczelnia'` |
| `source_exam` | lista arkuszy rozdzielona `; `, np. `BIOCHEM SUM lek egzamin 2024 t1; BIOCHEM SUM lek stara baza` |
| `batch_label` | `BIOCHEM-LEK-2026-11` |
| Typy | ~70% single_best_answer, ~30% statement_set (zestawy „1, 2 i 4”) |

Bank stomatologiczny to osobne `bch-XX-NNN` (688 pytań, `tracks NULL` = widoczne na obu kierunkach w tematach wspólnych).

## Widoczność – konwencja (WAŻNE)

Widoczność decyduje para: `topics.tracks` (czy temat widać na kierunku) × `questions.tracks` (czy pytanie widać).

| Temat | `topics.tracks` | Aktywne bchl | Widać na lek? |
|---|---|---|---|
| BCH-01 Roztwory | lekarski | 28 | tak |
| BCH-02 Aminokwasy, białka | NULL (oba) | 27 | tak |
| BCH-03 Białka osocza, Hb, kolagen | NULL | 77 | tak |
| BCH-05 Enzymy | NULL | 99 | tak |
| BCH-07 Bioenergetyka | NULL | 74 | tak |
| BCH-08 Cykl Krebsa | NULL | 59 | tak |
| BCH-09 Glikoliza/glukoneogeneza/glikogen | NULL | 111 | tak |
| BCH-10 PPP, fruktoza, galaktoza | NULL | 46 | tak |
| BCH-11 Alkohole | lekarski | 6 | tak |
| BCH-12 Lipidy, lipoproteiny | NULL | 44 | tak |
| BCH-13 Kwasy tłuszczowe | NULL | 111 | tak |
| BCH-14 Cholesterol, steroidy | NULL | 39 | tak |
| BCH-15 Błony, transport | lekarski | 20 | tak |
| BCH-04 Kwasy nukleinowe | stomatologia | 51 | **ukryte** |
| BCH-06 Witaminy i elektrolity | stomatologia | 157 | **ukryte** |
| BCH-16 Aminokwasy, cykl mocznikowy | stomatologia | 161 | **ukryte** |
| BCH-17 Nukleotydy | stomatologia | 73 | **ukryte** |
| BCH-18 Hem, bilirubina | stomatologia | 71 | **ukryte** |
| BCH-19 GAG, proteoglikany | lekarski-lato | 5 | **ukryte** |
| BCH-20 Sfingolipidy | lekarski-lato | 11 | **ukryte** |
| BCH-21 Integracja metabolizmu, hormony | lekarski-lato | 39 | **ukryte** |
| BCH-22 Biochemia narządów | lekarski-lato | 13 | **ukryte** |

Razem: widoczne na lek ~741 bchl (+ wspólne bch-* w tematach NULL), ukryte 581 – czekają na sylabus semestru letniego.

`'lekarski-lato'` to sztuczna wartość: temat z nią nie pasuje do żadnego kierunku, więc jest niewidoczny wszędzie.

### Gdy przyjdzie sylabus lata (lek)
1. Tematy 19–22: `update topics set tracks = array['lekarski'] where id in (...)` (albo NULL, jeśli stoma też ma je mieć).
2. Tematy 04, 06, 16, 17, 18 są dziś stoma-only. Jeśli lato lek je obejmuje: `tracks = NULL` (wspólne). Wtedy pytania `bch-*` z tych tematów (tracks NULL) też staną się widoczne dla lek – 22 identyczne duplikaty już wyłączono, ale mogą zostać bliskie warianty; przejrzeć `stem_hash_v3`.
3. Ewentualnie przenieść pytania między tematami, jeśli sylabus tnie inaczej (topic_id ustawili agenci wg listy tematów, „more or less”).
4. Sprawdzić `active_question_count_by_topic(ids, 'lekarski')` i hub.

## Skąd pytania

Folder `~/Desktop/Biochemia/Egzaminy` (Mac): `BIOCHEMLEK-e2022-1 … e2026-2` (docx; e2023-1 pdf) + `BIOCHEMLEK-stara_baza.docx` (8 części; w tym sekcje „Stoma 2012/2013” i „katedra chemii”). To wspomnienia studentów – zaznaczenia kolorami (zielony = wskazana odp., inne kolory bywają niepewne), komentarze, ryciny.

Pipeline (katalog roboczy kontenera `/home/claude/bchlek`, nie jest trwały – kopia na Macu):
1. `dump_marked.py` – docx → tekst ze znacznikami kolorów/rycin.
2. Ekstrakcja (agenci) → `ekstrakcja/wyj/*.jsonl` (1860 rekordów; schemat w `ekstrakcja/KARTA-EKSTRAKCJI.md`).
3. `tools/dedup_lek.py` → 1563 unikalne; 92 pominięte jako identyczne z bankiem stoma; scalanie częściowych wspomnień.
4. 33 partie `kolejka/q01..q33` → agenci UFO wg `KARTA-AGENTA-BCHLEK.md` + `STANDARD-UFO-3.0.md`: przypisanie tematu, weryfikacja klucza, odbudowa do 5 opcji, bloki v3, `verify_source` (cytaty), `ufo3_audit --strict` (0 FAIL/0 WARN w każdej partii).
5. `r01` – druga runda konfliktów ze skryptem katedry (uratowane 4).
6. `tools/xdedup.py` – duplikaty między partiami (16 usuniętych, lista `raporty/pomin.txt`).
7. `tools/rebalance.py` – wyrównanie liter klucza (było a=31%; zamiana miejscami opcji w 153 SBA, bloki przemapowane; potem a–e po ~20%).
8. `tools/rest_insert_lek.py` (PostgREST, klucz service-role tylko w zmiennej środowiskowej) – wstawka; potem 22 duplikaty z bankiem stoma wyłączone (`content_hash_v3`).

## Źródła i hierarchia (twarda)
1. **Lippincott, Biochemia (wyd. polskie)** – rozstrzyga.
2. **Skrypt z biochemii ŚUM (2024, korekta 2025)** – gdy Lippincott milczy (równowaga kwasowo-zasadowa, elektrolity, płyny ustrojowe, białka diagnostyczne, hormony, metody lab.). Znane błędy skryptu: tabela klas enzymów s.19 (karboksylaza pirogronianowa = ligaza, aldolaza = liaza), lizozym „proteolityczny”, 5 vs 4 kompleksy łańcucha, allopurynol kompetycyjny vs Lippincott.
3. Bańkowski, Harper – uzupełnienie.
Przy sprzeczności: blok pod Lippincotta + `spór-klucza` w PROJEKT (nie trafia do bloków widocznych dla studenta).

## Co zostało poza bazą
- Konflikty (~60): puste fragmenty, tematy bez pokrycia w źródłach, sprzeczne klucze – lista w `DO-RECENZJI-BCHLEK.md`.
- `bchl-0499` wstrzymany (sprzeczny klucz z `bchl-1287`, te same zdania).
- Duplikaty wewnątrz partii (`praca/DUPLIKATY-qNN.txt`) i między partiami (`raporty/pomin.txt`).

## Zasady dla kolejnych wsadów lek
- Pytania lek → `tracks ['lekarski']`; nigdy NULL, chyba że użytkownik każe dzielić ze stoma.
- Przed wstawką: porównaj `content_hash_v3` z bankiem `bch-*`; identyczne nie wchodzą (albo `is_active=false, duplicate_of`).
- Dedup tylko przy identycznych opcjach; warianty z innymi dystraktorami zostają.
- Zawsze 5 opcji a–e; opcja „żadna z powyższych” nie parsuje się w zestawach – zamieniać na inny zestaw.
- Sprawdź rozkład liter klucza przed wstawką.
- `reserve_bucket`, `content_hash*`, `stem_hash_v3` są GENERATED – nie wstawiać.
