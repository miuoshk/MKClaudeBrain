# HANDOVER — Stomatologia zachowawcza (LDEW)

Stan konkretnego tematu. Kto przejmuje produkcję zachowawczej, czyta ten plik
po `MANUAL-DLA-BOTA.md`.

---

## 1. Podręcznik źródłowy

Materiał pochodzi z podręcznika stomatologii zachowawczej (rozdziały jako
osobne pliki `.txt` z OCR). W pakiecie: `materialy/zac01.txt` … `zac04.txt`,
**wszystkie z już wstawionymi lokalizatorami** — gotowe do użycia, nie trzeba
powtarzać przygotowania.

| Plik | Rozdział | Słów | Status |
|---|---|---|---|
| `zac01.txt` | Postępowanie lekarsko-stomatologiczne | 3 065 | ✅ wyczerpany |
| `zac02.txt` | Zasady ergonomii pracy | 4 552 | ✅ wyczerpany |
| `zac03.txt` | Komputer i internet w ergonomii | 3 293 | ✅ wyczerpany |
| `zac04.txt` | Materiały stosowane w leczeniu zachowawczym | 14 060 | ✅ wyczerpany (5 tur) |

Autorzy rozdziału 4: Urszula Kaczmarek, Mariusz Lipski.

---

## 2. Wyprodukowane batche

| Plik | Pytań | Klucze | Audyt | Cytaty | Ślepa recenzja | Rejestr |
|---|---|---|---|---|---|---|
| `zac01-batch01.txt` | 12 | 3/3/2/2/2 | 0 błędów | 0 niepotw. | 12/12 (100%) | ✅ |
| `zac02-batch01.txt` | 12 | 3/3/2/2/2 | 0 błędów | 0 niepotw. | 12/12 (100%) | ✅ |
| `zac03-batch01.txt` | 12 | 3/3/2/2/2 | 0 błędów | 0 niepotw. | 12/12 (100%) | ✅ |
| `zac04-batch01.txt` | 30 | 6/6/6/6/6 | 0 błędów | 0 niepotw. | 30/30 (100%) | ✅ |
| `zac04-batch02.txt` | 16 | 4/3/3/3/3 | 0 błędów | 0 niepotw. | 16/16 (100%) | ✅ |
| **`zac04-batch03.txt`** | **32** | 7/7/6/6/6 | 0 błędów | 0 niepotw. | ❌ **BRAK** | ❌ |
| `zac04-batch04.txt` | 30 | 6/6/6/6/6 | 0 błędów | 0 niepotw. | 30/30 (100%) | ✅ |
| `zac04-batch05.txt` | 19 | 4/4/4/4/3 | 0 błędów | 0 niepotw. | 19/19 (100%) | ✅ |

**Rejestr: 131 pozycji** (ZAC-01: 12, ZAC-02: 12, ZAC-03: 12, ZAC-04: 95).
Po domknięciu tury 3: **163 pozycje**, ZAC-04 = 127 pytań.

---

## 3. ⚠️ ZADANIE OTWARTE #1 — tura 3 czeka na recenzję

`zac04-batch03.txt` (32 pytania o kompozytach, ID `ZAC04B3-001` … `-032`)
przeszedł wszystkie bramki automatyczne, ale **ślepa recenzja nigdy nie
wróciła** — sesja przeskoczyła do naprawy innego problemu i to się zgubiło.

**Do zrobienia:**
```bash
python3 scripts/blind_review.py sheet batche/zac04-batch03.txt --output arkusz-b3.md
# → osobne okno czatu + materialy/zac04.txt
# → wynik w formacie: ZAC04B3-001 | c | 5 |
python3 scripts/blind_review.py compare batche/zac04-batch03.txt --answers odpowiedzi-b3.txt
python3 scripts/registry.py add batche/zac04-batch03.txt --registry rejestr/rejestr-zachowawcza.json --temat ZAC-04
```

SQL (`zac04-batch03.sql`) jest wygenerowany i sprawdzony składniowo — do
wgrania po pozytywnej recenzji.

---

## 4. ⚠️ ZADANIE OTWARTE #2 — stara treść w bazie

ZAC-01, ZAC-02, ZAC-03 oraz ZAC-04 tura 1 wgrano do Supabase **przed** wykryciem
problemu z odwołaniami do materiału źródłowego. W bazie siedzą pytania
zawierające frazy typu „zgodnie z materiałem", „materiał wymienia".

Pliki naprawcze w `batche/`:
- `NAPRAWA-zac01.sql` (12 pytań)
- `NAPRAWA-zac02.sql` (12 pytań)
- `NAPRAWA-zac03.sql` (12 pytań)
- `NAPRAWA-zac04-batch01.sql` (30 pytań)

Robią **prawdziwy UPDATE** (dopasowanie po pozycji porządkowej w temacie),
w transakcji. Zwykły `to_sql.py` stworzyłby duplikaty — patrz
`MANUAL-OPERATORA.md` sekcja 5.

**Przed każdym uruchomieniem:**
```sql
SELECT count(*) FROM public.questions WHERE topic_id = 'ZAC-01';
```
Musi zwrócić dokładnie tyle, ile pytań w batchu. Jeśli nie — nie uruchamiaj.

---

## 5. Podział ZAC-04 na tury (dla odniesienia)

Rozdział 4 miał 14 060 słów — za dużo na jeden batch. Podział wg naturalnych
granic tematycznych:

| Tura | Zakres | Sekcje | Słowa | Pytań | ID |
|---|---|---|---|---|---|
| 1 | Wypełnienia czasowe + podkładowe | 4.1.1–4.1.2 | 3 312 | 30 | `ZAC04-*` |
| 2 | Amalgamat | 4.1.3.1 | 1 716 | 16 | `ZAC04B2-*` |
| 3 | Kompozyty | 4.1.3.2 | 3 489 | 32 | `ZAC04B3-*` |
| 4 | Kompomery, giomery, ormocery, uszczelnianie, adhezja | 4.1.3.3–4.1.5 | 3 316 | 30 | `ZAC04B4-*` |
| 5 | Materiały endodontyczne | 4.2–4.4 | 2 096 | 19 | `ZAC04B5-*` |

Reguła doboru granicy: policz słowa w sekcjach, dobierz podział tak, żeby
wyszło ~30 pytań przy 110 słowach na pytanie, **nie tnąc w połowie zagadnienia**.

---

## 6. Specyfika tego materiału — na co uważać

### Artefakty OCR
Podręcznik ma sporo sklejeń i rozjechanych spacji:
- „pr eparaty", „Pr zykłady pr eparatów"
- „glassjonomerowe" (bez myślnika, obok „glass-jonomerowe")
- „tlenkowocynkowo-eugenolowy" (bez części myślników)
- tabele ze sklejonymi kolumnami (tabela zalet/wad kompozytów w 4.1.3.2 —
  dwie kolumny przeplecione w jednej linii)

**Cytaty muszą reprodukować te artefakty dosłownie**, inaczej `verify_source.py`
odrzuci. W treści pytania piszesz oczywiście poprawnie.

### Lokalizatory 4-poziomowe
Rozdział 4 ma sekcje typu `4.1.3.2.1`. `coverage.py` obsługuje 3 poziomy,
więc pokaże zaniżone pokrycie — **to kosmetyczne**, `verify_source.py` mapuje
poprawnie. Nie panikuj przy „1/31 podrozdziałów pokrytych".

### Wartości liczbowe blisko siebie
Materiał jest gęsty w liczby, które łatwo pomylić — i to jest dobry surowiec
na dystraktory typu `sasiad_numeryczny`, ale wymaga uwagi:

| Wartość | Czego dotyczy |
|---|---|
| 90–220 MPa | wytrzymałość glass-jonomeru na ściskanie |
| 20–30 MPa | siła wiązania kompozytu do wytrawionych tkanek |
| 17–25 MPa | siła wiązania systemu adhezyjnego IV generacji |
| 13 MPa | napięcie skurczowe kompozytu |
| 10–14 MPa | wiązanie systemu adhezyjnego z amalgamatem |
| 4,5 MPa | wytrzymałość glass-jonomeru na rozciąganie |
| 3–7 MPa | wiązanie glass-jonomeru do szkliwa/zębiny |
| 80 MPa | minimalna wytrzymałość amalgamatu wg ADA |
| 30–40 N | siła kondensacji amalgamatu |

**Uwaga na progi nierównościowe** (patrz reguła 3 w manualu bota) — w tym
materiale są np. „kąt kontaktu poniżej 90°", „pH < 1 / pH < 2". Dystraktor
z węższym zakresem po tej samej stronie progu = druga poprawna odpowiedź.
Ten błąd wystąpił realnie w turze 4 (pytanie o zwilżanie) i wychwyciła go
dopiero ślepa recenzja.

---

## 7. Co dalej w zachowawczej

Rozdziały 1–4 wyczerpane. Kolejne tematy do produkcji (jeśli są w podręczniku):
próchnica, leczenie endodontyczne, choroby miazgi, znieczulenie, izolacja pola
zabiegowego, wybielanie.

**Procedura startu nowego tematu:**
1. Materiał `.txt` do `src/`
2. Wstawienie lokalizatorów (`N.N. Tytuł`, kropka obowiązkowa) + zamiana list
   śródtekstowych `1.` → `1)`
3. `prep_source.py` na zielono
4. Policzenie słów → decyzja o turach
5. Dalej wg `MANUAL-DLA-BOTA.md` sekcja 4

Rejestr jest **wspólny dla całej zachowawczej** — nowe tematy dopisują się do
`rejestr-zachowawcza.json`.

---

## 8. Schemat eksportu dla tego projektu

```bash
python3 ../ldek-eksport/scripts/to_sql.py batch-final.txt \
  --topic-id ZAC-0X \
  --id-prefix zac \
  --schema ldew \
  --batch-label "e_zac_2026/1" \
  --output batch.sql
```

Uruchamiać w Supabase **bez RLS** (Run without RLS).
