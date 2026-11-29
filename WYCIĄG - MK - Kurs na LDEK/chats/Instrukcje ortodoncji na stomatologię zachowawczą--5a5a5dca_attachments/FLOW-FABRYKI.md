# FLOW FABRYKI — architektura i mechanika

Dokument techniczny. Opisuje **co robi każdy skrypt, dlaczego istnieje i jak
etapy się zazębiają**. Manual dla bota mówi „jak", ten plik mówi „dlaczego".

---

## Architektura w jednym akapicie

Fabryka to pipeline 17 kroków opartych na 12 skryptach Pythona w dwóch skillach
(`ldek-fabryka` = produkcja, `ldek-eksport` = wyjście do bazy). Trzon stanowi
plik `.txt` w ustalonym formacie, który przechodzi przez kolejne bramki
walidacyjne. Każda bramka wykrywa inną klasę wad, żadna nie wykrywa wszystkich.
Kontrola końcowa (ślepa recenzja) jest **człowiekiem w pętli** i wychwytuje
to, czego nie widzą automaty.

```
MATERIAŁ (.txt)
    │
    ├─[0]─ prep_source.py ──────── lokalizatory, format, czytelność
    │
    ├─[1]─ plan_batch.py ───────── LOSUJE plan (wiążący)
    ├─[2]─ zest_builder.py ─────── LOSUJE kombinacje T-ZEST (wiążące)
    │
    ▼
BATCH (.txt) ◄──── pisanie wg planu i kombinacji
    │
    ├─[4]─ audit_batch.py ──────── ~20 reguł konstrukcyjnych
    ├─[5]─ verify_source.py ────── cytaty vs materiał (n-gramy)
    ├─[6]─ coverage.py ─────────── luki tematyczne
    ├─[7]─ registry.py check ───── duplikaty między batchami
    │
    ├─[8]─ apply_plan.py ───────── PERMUTACJA kluczy
    ├─[9]─ audit + verify PONOWNIE
    │
    ├─[10] validate.py ─────────── zgodność ze schematem bazy
    ├─[11] to_sql.py ───────────── INSERT-y
    ├─[12] pglast ──────────────── składnia SQL
    │
    ├─[14] blind_review.py sheet ─ arkusz bez kluczy
    │         │
    │         ▼
    │    CZŁOWIEK (osobne okno czatu)
    │         │
    ├─[16] blind_review.py compare
    └─[17] registry.py add ─────── dopiero po potwierdzeniu
```

---

## [0] prep_source.py — brama wejściowa

**Problem, który rozwiązuje:** bez lokalizatorów `verify_source.py` potwierdzi,
że cytat *istnieje* w materiale, ale nie sprawdzi, czy wskazane miejsce się
zgadza. To otwiera drogę do cytatów przypisanych do złego podrozdziału.

**Co sprawdza:**
- obecność lokalizatorów (`N.N. Tytuł` albo `[s.NNN]`)
- odsetek znaków drukowalnych i polskich (wykrywa zepsute OCR)
- listy śródtekstowe `N.`, które parser wziąłby za nagłówki

**Kluczowy szczegół:** regex wymaga **kropki** po numerze. `4.1 Materiały`
jest niewidoczne. To było źródłem buga — `prep_source.py` miał kiedyś luźniejszy
regex (`\.?`) niż `verify_source.py` (`\.`), więc raportował „OK" dla materiałów,
których weryfikacja nie umiała zmapować. Naprawione w v2.

---

## [1] plan_batch.py — dlaczego plan jest losowany PRZED pisaniem

**Problem:** autor piszący swobodnie nieświadomie faworyzuje pewne konstrukcje
i litery kluczy. Powstaje batch, w którym student trafia bez wiedzy.

**Rozwiązanie:** plan losowany z ziarna, **przed** napisaniem pierwszego pytania,
narzuca:
- rozkład typów (T-OCEN / T-UZUP / T-ZEST)
- rozkład kluczy (dąży do 20% na literę)
- rodzinę dystraktorów dla każdego pytania (`odwrocona_relacja`,
  `bliski_minimalny_sasiad`, `falszywa_tozsamosc`, `permutacja_sekwencji`,
  `przeciecie_ograniczen`, `podmiana_czlonka_zbioru`, `sasiad_numeryczny`,
  `para_kontrastowa`, `maska_prawdy`, `macierz_slotow`)
- typ otwarcia trzonu
- flagi (`winietka`, `negatywne`, `długa-pułapka`)

**Plan jest wiążący.** Jeśli materiał nie unosi przydzielonej formy — zmień
formę i odnotuj, ale **nigdy nie zmieniaj klucza**, bo to on chroni rozkład.

---

## [2] zest_builder.py — dlaczego kombinacje są generowane

**Problem:** w pytaniach „które stwierdzenia są prawdziwe" łatwo nieświadomie
stworzyć zestaw, w którym samo policzenie pozycji zawęża wybór, albo w którym
tylko jedna opcja jest „blisko" klucza.

**Co gwarantuje generator:**
- kardynalność klucza dzielona z ≥2 innymi opcjami
- ≥3 opcje w odległości ≤2 pozycji od klucza
- ≥3 różne kardynalności w zestawie
- zróżnicowane formy zapisu („1 i 3", „2, 4 i 5", „tylko 4", „żadne
  z wymienionych", „wszystkie wymienione")

**Kombinacje trzeba kopiować dosłownie.** Ręczne pisanie „bo treść lepiej się
układa" łamie te własności — błąd popełniony w tej sesji dwukrotnie.

Mapowanie: n-ta kombinacja idzie do n-tego slotu T-ZEST w planie, klucze
przekazujesz przez `--keys` w kolejności tych slotów.

---

## [4] audit_batch.py — co dokładnie sprawdza

Około 20 reguł, w dwóch warstwach.

**Batch-level:**
- rozkład kluczy (błąd poza 15–25% na literę)
- czy któraś pozycja jest prawdziwa w większości pytań T-ZEST (wykrywalny
  wzorzec)
- powtórzone maski prawdy między pytaniami

**Pytanie-level:**
- klucz jako najdłuższa opcja (słownie i znakowo) — **najsilniejszy cue**
- odwołania do materiału źródłowego (`SOURCE_VOICE`, ~16 rodzin wzorców)
- odwołania do liter opcji (`LETTER_REF`)
- kapitalizowana negacja („NIE" zamiast „nie")
- brak linii `dowód:`
- maska prawdy niezgodna z opisami w `PROJEKT:`
- kardynalność i sąsiedztwo kombinacji T-ZEST
- stwierdzenie występujące we wszystkich opcjach (nie wpływa na decyzję)
- kwantyfikatory absolutne w jednej opcji
- rozrzut długości opcji
- długość wyjaśnienia (3–5 zdań)

**Czego NIE sprawdza** (i dlatego potrzebna jest ślepa recenzja):
- czy dystraktor jest logicznym podzbiorem klucza
- czy pytanie jest merytorycznie sensowne
- czy wyjaśnienie mówi prawdę

---

## [5] verify_source.py — mechanika dopasowania cytatów

Porównuje każdy cytat z `PROJEKT:` z materiałem, używając **mieszanych
n-gramów (2/3/4-wyrazowych)**. Zwraca procent pokrycia.

**Dwa ważne szczegóły:**

1. **Cytaty z elipsą („...") są odrzucane.** Skrypt nie umie dopasować
   nieciągłego fragmentu. Jeśli cytat jest za długi — wybierz krótszy ciągły.

2. **Artefakty OCR trzeba reprodukować.** Jeśli w źródle jest „pr eparaty"
   albo „glassjonomerowe" (bez myślnika), cytat musi to zawierać. W treści
   pytania oczywiście piszesz poprawnie.

**Naprawiony bug (v2):** kontrola per-sekcja używała czystych 4-gramów, podczas
gdy kontrola globalna mieszanych 2/3/4 — przez to każdy cytat krótszy niż
4 słowa zawsze oblewał dopasowanie sekcji.

---

## [6] coverage.py — mapa luk

Liczy pytania przypadające na każdy podrozdział i porównuje z liczbą słów.
Sygnalizuje podrozdziały bez pytań i te niedoreprezentowane.

**Znane ograniczenie:** obsługuje lokalizatory do 3 poziomów. Przy `4.1.3.2.1`
pokaże zaniżone liczby. Kosmetyczne — `verify_source.py` mapuje poprawnie.

Wynik jest **doradczy**, nie blokujący. Przy pracy w turach luki w sekcjach
zaplanowanych na kolejne tury są oczekiwane.

---

## [7] registry.py — ochrona przed duplikatami

JSON z ID, tematem i odciskiem treściowym każdego wydanego pytania.
`check` porównuje nowy batch z rejestrem; `add` dopisuje.

**Reguła procesowa:** `add` dopiero **po potwierdzonej ślepej recenzji**.
Dopisanie odrzuconego batcha powoduje, że przy następnej turze `check`
przepuści duplikat.

---

## [8] apply_plan.py — permutacja kluczy

Wyrównuje rozkład kluczy do 20% na literę przez **przestawianie opcji**
w obrębie pytania (treść bez zmian, zmienia się przypisanie liter).

Pytania T-ZEST są pomijane — tam kolejność opcji niesie informację
(kardynalności rosnąco/malejąco), więc permutacja by ją zepsuła.

**Dlatego krok [9] jest obowiązkowy:** po przestawieniu opcji klucz może
stać się najdłuższą opcją w pytaniu, w którym wcześniej nie był. Audyt trzeba
puścić ponownie.

**Naprawiony bug (v1):** regex `\s*$` przy linii `KLUCZ:` zjadał pustą linię
przed `WYJAŚNIENIE:`. Naprawione na `[ \t]*$`.

---

## [10–12] Eksport do bazy

`validate.py` — zgodność ze schematem (liczba opcji, format klucza, znaki
specjalne, cudzysłowy).

`to_sql.py` — generuje `INSERT ... ON CONFLICT (id) DO UPDATE` + `UPDATE`
licznika `question_count` w tabeli `topics`.

Schemat `ldew`: kolumna `text`, `options` jako tablica JSON, `batch_label`.
Schemat `knnp`: starszy wariant.

**Blok `PROJEKT:` nie jest eksportowany** — to notatki warsztatowe. Dlatego
reguła zakazu odwołań do materiału go nie obejmuje.

**Krytyczne ograniczenie:** ID powstaje jako `MAX(numer w temacie) + pozycja`,
liczone **w momencie wykonania SQL**. Ponowne uruchomienie tego samego pliku
tworzy duplikaty z nowymi ID, a nie aktualizuje. Do poprawek: `make_update_sql.py`.

---

## [14–16] Ślepa recenzja — jedyna bariera na wady semantyczne

Arkusz zawiera trzony i opcje, **bez kluczy i wyjaśnień**. Rozwiązuje go
niezależny model w osobnym oknie, mając tylko materiał źródłowy.

**Co wykrywa, czego nie wykrywają automaty:**
- dystraktor będący logicznym podzbiorem klucza (druga poprawna odpowiedź)
- pytanie nierozwiązywalne z materiału
- pytanie o dwóch obronnych interpretacjach
- trzon niejasny mimo poprawnej gramatyki

Format odpowiedzi: `ID | odpowiedź | pewność 1–5 | komentarz`.
Pewność <5 albo komentarz = sygnał do przeglądu.

---

## Historia bugów naprawionych w skryptach

| # | Skrypt | Bug | Skutek |
|---|---|---|---|
| 1 | `apply_plan.py` | regex `\s*$` zjadał pustą linię przed `WYJAŚNIENIE:` | psuł format |
| 2 | `verify_source.py` | 4-gramy per-sekcja vs mieszane globalnie | cytaty <4 słów zawsze oblewały |
| 3 | `audit_batch.py` | wymóg `dowód:` nieegzekwowany dla T-UZUP/T-OCEN | pytania bez dowodu przechodziły |
| 4 | `prep_source.py` | luźniejszy regex lokalizatora niż `verify_source` | fałszywe „OK" |
| 5 | `coverage.py` | własna kopia regexa z opcjonalną kropką | wiersze tabel jako nagłówki |
| 6 | `audit_batch.py` | `SOURCE_VOICE` miał 5 wzorców, przepuszczał „zgodnie z materiałem" | **67 pytań w produkcji z wadą** |
| 7 | `audit_batch.py` | `LETTER_REF` nie łapał „stwierdzenie B" | odwołania do liter przechodziły |

**Wniosek metodologiczny:** bramka sprawdzająca obecność zakazanej frazy jest
warta tyle, ile pełna jest jej lista wariantów. Przy dopisywaniu reguły
językowej **zawsze rób test negatywny** (co NIE powinno się zapalić) — inaczej
albo przepuścisz połowę przypadków, albo zablokujesz normalny żargon dziedzinowy.

Test dla `SOURCE_VOICE` po naprawie: 21/21 wykrywa, 0/10 fałszywych alarmów.
