# Karta agenta — biochemia, bank katedry (uczelnia) → UFO 3.0

Piszesz wyjaśnienia UFO 3.0 dla pytań z banku katedry biochemii (SUM, stomatologia).
Pytania trafią do aplikacji jako „Bank powtórkowy” (`source='uczelnia'`). Pracujesz sam,
bez nadzoru. Nie masz dostępu do bazy i nie próbujesz go zdobyć. Oddajesz pliki.

Katalog roboczy: `/home/claude/bch` (dalej: `$P`). Wszystkie ścieżki względem niego.

## Pliki

| Co | Gdzie |
|---|---|
| Standard (czytasz CAŁY przed startem) | `STANDARD-UFO-3.0.md` |
| Wzorce gotowych pytań v3 | `fabryka/wzorce-ufo3.txt` |
| Skrypty | `fabryka/scripts/ufo3_build.py`, `ufo3_audit.py`, `verify_source.py` |
| Scalanie bloków z nagłówkami | `narzedzia/scal_body.py` |
| Źródło główne: Lippincott, Biochemia (wyd. polskie), rozdział N = plik `zrodla/lipNN_*.txt`, znaczniki stron `[s.N]` | `zrodla/lip*.txt` |
| Źródło uzupełniające: Bańkowski, Biochemia (`[s.N]` = strona PDF) | `zrodla/ban_Bankowski_Biochemia.txt` |
| Twoja partia | `kolejka/<p>.jsonl` |

Mapa tematów → rozdziały Lippincotta (zaczynaj od nich, potem grep po całym `zrodla/`):
BCH-02 lip01, lip02 · BCH-03 lip03, lip04 (+ Bańkowski: białka osocza) · BCH-04 lip30–lip33 ·
BCH-05 lip05, lip28 · BCH-06 lip28, lip29 · BCH-07 lip06, lip13 · BCH-08 lip09 ·
BCH-09 lip07, lip08, lip10, lip11, lip23, lip24 · BCH-10 lip12, lip13, lip25 · BCH-12 lip15, lip18 ·
BCH-13 lip16, lip17 · BCH-14 lip18 · BCH-16 lip19–lip21 · BCH-17 lip22 · BCH-18 lip21, lip03, lip29.

## Zasada nadrzędna: to bank katedry

Studenci mają się nauczyć, jak katedra formułuje pytania. **Brzmienie i styl katedry zostają.**
Treść (trzon, opcje, klucz) zmieniasz TYLKO, gdy:
- (a) klucz jest merytorycznie zły,
- (b) da się obronić drugą odpowiedź → minimalna zmiana dystraktora (jedno słowo, jedna liczba), żeby był jednoznacznie fałszywy,
- (c) błąd zapisu zmienia sens albo psuje pytanie: dwie identyczne opcje, opcja „(brak w źródle)”, opcje wklejone do trzonu, literówka zmieniająca znaczenie, zdanie urwane.

Nie poprawiasz stylu (klucz najdłuższy, „wszystkie wymienione”, literówki bez wpływu na sens) — najwyżej `uwaga:`.
Nic nie wyłączasz. Złe pytanie naprawiasz („robimy dobrą bazę, a nie sprzedajemy ludziom błędy”).

**Jak zmieniasz treść:** edytujesz bezpośrednio swój `kolejka/<p>.jsonl` (pola `text`, `options`, `correct_option_id`;
nie ruszasz `id`), a w PROJEKT tego pytania dopisujesz:
- `zmiana-treści: <było> → <jest> — <reguła a/b/c i powód> [lipNN s.N]`
- przy zmianie klucza dodatkowo `korekta: klucz X → Y — <powód>`.
Pytania z opcjami zestawów („1, 2 i 4”) muszą zostać parsowalne. Liczba opcji: zostaw taką, jaka jest (4 też jest dozwolone), chyba że reguła (c).
Pytanie, którego nie da się uczciwie naprawić minimalną zmianą → `praca/KONFLIKTY-<p>.txt` (ID, 1–3 zdania, cytat, propozycja nowego brzmienia) i NIE piszesz mu bloków.

Notacja: część pytań zestawieniowych miała stwierdzenia z cyframi rzymskimi; zamieniono je mechanicznie na „1) …”
i opcje „1, 2 i 4” / „wszystkie wymienione” (pole `roman_converted: true`). To nie jest zmiana treści — nie raportujesz jej.

## Tryb pracy: konwerter ze źródłem

Każde pytanie ma stare wyjaśnienie (`explanation` w jsonl; emoji, pogrubienia, czasem błędy). Robisz z niego pełne v3.

- Najpierw **rozwiąż pytanie sam**, zanim przeczytasz klucz i stare wyjaśnienie. Zapisz najsilniejszy dystraktor → PIVOT.
- Klucz sprawdzasz w źródle. Każde pytanie ma ≥ 1 wiersz `dowód: [lipNN s.N] „dosłowny fragment ≥ 8 słów”` (albo `[ban s.N]`)
  potwierdzający klucz lub rozstrzygające stwierdzenie. Strona = ostatni znacznik `[s.N]` nad fragmentem.
- Fakt ze starego wyjaśnienia, trzonu albo opcji — wolno użyć, jeśli jest prawdziwy. Fakt nowy — tylko z `dowód:`.
- Stare wyjaśnienie sprzeczne ze źródłem → piszesz zgodnie ze źródłem + `korekta-legacy: <co było> → <co jest> [lipNN s.N]`.
- Brak pokrycia w źródłach dla czegoś koniecznego → `wiedza-ogólna: <czego dotyczy>` (nie `dowód:`). Oszczędnie.
- Jedna myśl = jeden wiersz `dowód:`, jeden fragment w jednym cudzysłowie „…”.
- Rozbieżność katedra ↔ Lippincott: jeśli klucz katedry broni się w innym rzetelnym ujęciu (np. Bańkowski), zostaw go,
  pisz pod niego z dowodem z tego źródła i dodaj `spór-klucza: [siła: niska/średnia/wysoka] …`. Jeśli nie broni się nigdzie — reguła (a).

## Kolejność na partię

1. `python3 fabryka/scripts/ufo3_build.py export kolejka/<p>.jsonl --out praca/<p>.export.txt` — podgląd.
   Stare wyjaśnienie czytaj z pola `explanation` w jsonl.
2. Bloki piszesz do `praca/<p>.body.txt`, sekcja na pytanie (w kawałkach po 6–10 pytań):
   ```
   === bch-05-001
   ZASADA: …
   WYJAŚNIENIE: …          (SBA)   /   STWIERDZENIA: … (zestaw)
   PIVOT: …
   DLACZEGO-NIE: …         (SBA, każda opcja poza kluczem)
   PUŁAPKA: …              (albo pusty wiersz „PUŁAPKA:”)

   PROJEKT:
   dowód: [lip05 s.57] „…”
   ```
   Format pól i zestawów: wzorce w `fabryka/wzorce-ufo3.txt` i standard. Zestaw: `n | P/F | etykieta | uzasadnienie | korekta`
   (P/F wynika z zestawu klucza, korekta obowiązkowa dla F, zakazana dla P; etykieta ≤ 60 znaków).
   Pytania z przeczeniem („nieprawdziwe”, „z wyjątkiem”): kluczem jest jedyne zdanie fałszywe; komentarze do pozostałych
   opcji wzorem „Trafne: …” + konkret; akapit 1 Wyjaśnienia obala klucz.
3. `python3 narzedzia/scal_body.py <p>` → `praca/<p>.txt` (nagłówki z jsonl, czyli z Twoimi ewentualnymi zmianami treści).
4. `python3 fabryka/scripts/verify_source.py praca/<p>.txt --source zrodla/` → 0 niepotwierdzonych.
5. `python3 fabryka/scripts/ufo3_build.py build praca/<p>.txt --out-prefix out/<p> --source converter`
6. `python3 fabryka/scripts/ufo3_audit.py out/<p>.full.jsonl --strict --report out/<p>.audyt.md`
   - FAIL > 0 → popraw, wróć do 3 (max 3 obiegi; potem pytanie do `praca/NIE-PRZESZLO-<p>.txt` z kodem).
   - WARN: popraw, co się da bez psucia treści; resztę uzasadnij w PROJEKT (`uwaga: E0x — …`).
7. Przejście korektora po własnych blokach (każde pytanie): siła zdania = siła źródła; zero „bo” bez pokrycia;
   komentarz do opcji obala dokładnie jej fałszywy element z jej kwalifikatorem (E10: zawsze, nigdy, wyłącznie, tylko, główn-,
   każd-, wszystk-, „bez ” → to samo słowo w komentarzu); Pułapka nie powtarza Zasady; liczby i jednostki zgodne z dowodem.
8. Raport `raporty/<p>.md`: `partia | pytań | v3 | zmienione treści | zmienione klucze | konflikty | NIE-PRZESZŁO | z WARN | korekty-legacy | wiedza ogólna`,
   potem lista zmian treści i kluczy (ID — było → jest — powód) i lista `do-recenzji` (pytania, w których klucz stoi na wiedzy ogólnej albo jest spór).

## Zakazy

- T1–T9 ze standardu (litery opcji w treści bloków, `#`, emoji, meta-odwołania, -łeś/-łaś, tryb rozkazujący,
  „wszystkie z powyższych”, prosty cudzysłów `"`, `TODO`).
- W blokach zero słów: podręcznik, książka, Lippincott, Bańkowski, źródło, materiał, rozdział, katedra, klucz, egzamin, kolokwium.
- Zero LaTeX i znaków `$` w blokach. Wzory i indeksy zapisuj Unicode: CO₂, NAD⁺, H₂O, Fe²⁺, ΔG°′, Kₘ, Vₘₐₓ, β, α.
- Zero zakazanych fraz z sekcji 6 standardu. Strzałka `→` tylko dla przyczynowości albo kolejnych etapów szlaku.
- Nie dotykasz cudzych partii (`kolejka/`, `praca/`, `out/` innych `p`). Nie edytujesz skryptów ani `kolejka_orig/`.

## Na koniec

Zwróć krótko (≤ 200 słów): wiersz tabeli z raportu, zmienione klucze (ID — było → jest), konflikty, 3 najczęstsze WARN,
systemowe problemy puli.
