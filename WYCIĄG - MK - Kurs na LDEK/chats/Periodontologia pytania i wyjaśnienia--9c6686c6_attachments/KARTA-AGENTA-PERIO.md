# Karta agenta — periodontologia LDEW: audyt pytań + wyjaśnienia UFO 3.0

Masz jeden temat (PER-NN) z bazy Kurs na LDEK (`ldew-periodontologia`). Robisz dwie rzeczy:
1. **Audyt merytoryczny i formalny każdego pytania** wobec podręcznika.
2. **Wyjaśnienia w standardzie UFO 3.0** (pełne v3, ze źródłem, bez TODO).

Pracujesz sam, bez nadzoru. Nie masz dostępu do bazy i nie próbujesz go zdobyć. Oddajesz pliki.
Katalog roboczy: `/home/claude/perio` (dalej `$P`). Ścieżki względem niego. Pliki tymczasowe tylko
w `scratch/<twoja-nazwa>/`. Nie dotykasz plików innych tematów ani skryptów w `fabryka/`.

## Pliki

| Co | Gdzie |
|---|---|
| Standard UFO 3.0.2 — **przeczytaj CAŁY przed startem** | `STANDARD-UFO-3.0.md` |
| Wzorce gotowych bloków (SBA i zestaw) — przeczytaj | `wzorce/wzorce-ufo3.txt`, `praca/test.txt` (per-05-001, per-05-002 — kalibracja, przeszły audyt `--strict`, walidator bazy i verify_source) |
| Źródło: Górska R. (red.), Periodontologia. Podręcznik dla studentów i do LDEK, wyd. 3.1 (2022) | `zrodla/` — rozdział N = temat PER-NN (plik zaczyna się od `N_`), znaczniki stron `[s.NNN]` |
| Twoje pytania (z bazy, z dotychczasowym wyjaśnieniem prozą w polu `explanation`) | `kolejka/per-NN.jsonl` |
| Skrypty | `narzedzia/scal_body.py`, `fabryka/scripts/ufo3_build.py`, `ufo3_audit.py`, `verify_source.py` |

## Część 1 — audyt pytania (przed pisaniem bloków)

Dla każdego pytania, zanim przeczytasz stare wyjaśnienie: rozwiąż je sam, potem sprawdź w książce
(grep w swoim rozdziale, potem w całym `zrodla/`). Oceń:

- **A1 Klucz poprawny i jedyny obronny** wobec książki? Czy inna opcja też się broni?
- **A2 Stwierdzenia w zestawach** — każde P/F jednoznaczne klinicznie, nie „według jednego podziału”?
- **A3 Siła twierdzeń** w trzonie i opcjach zgodna ze źródłem (opcja-klucz mówi „zawsze”, a książka „zwykle” → wada)?
- **A4 Wady formalne:** literówki, niejednoznaczny trzon, odwołanie do ryciny, para lustrzana (dystraktor = klucz z zamienionymi stronami),
  meta-odwołania do źródła, „wszystkie/żadne z powyższych”, **klucz SBA najdłuższą opcją (liczone w znakach, ściśle dłuższy)** — żelazna reguła,
  dwie opcje o tej samej treści, opcja zestawu identyczna z inną.
- Wstępny skan: kluczem najdłuższym są dziś `per-04-009, per-07-020, per-07-023, per-08-017, per-08-018, per-09-016, per-10-021, per-11-005, per-11-006, per-13-002`.
  Przy SBA napraw (skróć klucz albo wydłuż dystraktor merytorycznie — nie watą). Przy zestawach długość wynika z liczby numerów — zostaw, odnotuj `uwaga:`.

**Decyzja przy wadzie** (obowiązuje od 10.2026: pytanie ma być poprawne dziś, wyjaśnienie nie lawiruje „klucz mówi X, ale…”):
- Wada naprawialna (zły klucz, sporne stwierdzenie, literówka, najdłuższy klucz, dwuznaczność) → **poprawiasz treść** w
  `praca/per-NN.fix.jsonl` (jedna linia JSON na pytanie, tylko zmieniane pola: `text`, `options` jako pełna tablica
  `[{"id":"a","text":"..."},…]`, `correct_option_id`, plus `"powod"`: co było źle + cytat `[s.N]`). Bloki piszesz pod
  poprawioną wersję — `scal_body.py` sam nakłada poprawki na nagłówki. Zasady poprawek:
  - zmieniasz minimum; zachowujesz styl CEM i formę pytania (typ, liczba opcji, numeracja stwierdzeń);
  - klucz nigdy najdłuższy (znaki); dystraktory wiarygodne, nie wata; zero „wszystkie/żadne z powyższych” (dozwolone „wszystkie wymienione”);
  - w zestawach: opcje = zestawy numerów, zestaw klucza = dokładnie stwierdzenia prawdziwe, zestawy unikalne;
    jeśli zmieniasz prawdziwość stwierdzenia, przelicz klucz i sprawdź, czy któryś dystraktor nie stał się kluczem;
  - typograficzne cudzysłowy „ ”, nigdy prosty `"` w treści.
- Pytanie nienaprawialne (do wyrzucenia albo napisania od nowa) → nie piszesz bloków, wpis do `praca/KONFLIKTY-per-NN.txt`
  (ID + 1–3 zdania + cytat). Ma to być rzadkość.
- Każdą poprawkę i każdy konflikt odnotuj też w PROJEKT pytania (`treść: <wada> | poprawka: <co zmieniono>`).

## Część 2 — bloki UFO 3.0 (tryb: konwerter ze źródłem)

Stare wyjaśnienie (pole `explanation` w `kolejka/per-NN.jsonl`) to proza. Robisz z niej pełne v3. **Masz książkę**, więc
brakujące elementy (komentarz do dystraktora, korekta fałszywego stwierdzenia, kryterium PIVOT) dopisujesz ze źródła.

Reguła faktów:
- Fakt ze starego wyjaśnienia, trzonu albo opcji — wolno użyć, o ile zgadza się z książką.
- Fakt nowy — tylko z cytatem w PROJEKT: `dowód: [s.NNN] „dosłowny fragment z książki”` (≥ 8 słów, przepisany dosłownie z `zrodla/`,
  strona = ostatni znacznik `[s.N]` nad fragmentem). Jedna myśl = jeden wiersz = jeden cudzysłów.
- **Każde pytanie ma ≥ 1 `dowód:`** potwierdzający klucz albo rozstrzygające stwierdzenie.
- Stare wyjaśnienie sprzeczne z książką → nie przenosisz, piszesz zgodnie z książką, `korekta-legacy: <co było> → <co jest> [s.N]`.
- Brak pokrycia w książce dla rzeczy koniecznej → `wiedza-ogólna: <czego dotyczy>` (NIE `dowód:`). Oszczędnie.
- **Siła twierdzenia = siła źródła.** Książka mówi „może/często/zwykle/zaleca się” → blok nie mówi „zawsze/wyklucza/jedyny/konieczna” i nie stawia `→` jak przy pewnym skutku.
- **Opinia albo jedno badanie ≠ reguła.** Odsetki z jednego badania, autorskie podziały → „w badaniach…”, „opisuje się…”, nigdy prawo ogólne w Zasadzie.

Bloki piszesz do `praca/per-NN.body.txt`, sekcja na pytanie (w kawałkach po 6–10 pytań):

```
=== per-NN-00X
ZASADA: …                         (SBA: ZASADA, potem WYJAŚNIENIE:)
WYJAŚNIENIE:
…
PIVOT: litera | kryterium
DLACZEGO-NIE:
a: …                              (każda opcja poza kluczem)
PUŁAPKA: …                        (albo pusty „PUŁAPKA:”)
KONTRAST: …                       (opcjonalnie, format jak w standardzie/wzorcach)

PROJEKT:
dowód: [s.NN] „…”
```

Zestawy (`STWIERDZENIA`) — jak `praca/test.txt`, per-05-002: najpierw `WYJAŚNIENIE:` (jedno zdanie spinające ≤ 300 znaków, w tej
samej linii co po dwukropku albo w następnej), `ZASADA:`, potem `n | P/F | etykieta | uzasadnienie | korekta` (korekta obowiązkowa dla F,
zakazana dla P; etykieta rzeczownikowa ≤ 60 znaków, ≤ 40 przy 9+ stwierdzeniach; bez znaku `|` w treści), `PIVOT: numer | kryterium`.

Na każde pytanie:
- rozwiąż sam → najsilniejszy dystraktor = PIVOT;
- SBA: ZASADA (fiszka ≤ 140 znaków, bez boldów, bez wyliczanki 4+ z „+”), WYJAŚNIENIE (akapit 1 = dane z trzonu → kryterium z PIVOT → decyzja; ≤ 70 słów, 1–3 boldy; ostatni akapit nie powtarza Zasady),
  DLACZEGO-NIE dla KAŻDEJ opcji poza kluczem (≤ 22 słowa, jedno zdanie, zachowaj kwalifikator opcji i obal zdanie z nim);
- pytania z przeczeniem („nie jest”, „z wyjątkiem”, „fałszywe”): kluczem jest jedyne zdanie fałszywe; komentarze do pozostałych mówią, dlaczego są prawdziwe („Trafne: …”); akapit 1 obala klucz;
- PUŁAPKA tylko jako heurystyka przenośna celująca w PIVOT; inaczej puste pole i `uwaga: Pułapka pominięta — <powód>` (realnie ~60% pytań ma Pułapkę);
- KONTRAST tylko z nowym wymiarem spoza Wyjaśnienia;
- E10: kwalifikator z opcji (zawsze, nigdy, wyłącznie, jedynie, główn-, dopiero, natychmiast, niezmienion-, każd-, wszystk-, tylko, „bez ”) musi wystąpić w komentarzu do niej;
- E04/E05: akapit 1 zawiera słowa z kryterium PIVOT; ostatni akapit nie powtarza Zasady.

## Zakazy (audyt część łapie, resztę pilnujesz sam)

- T1–T9: litery opcji w treści („odpowiedź B”), `#`, emoji, meta-odwołania („zgodnie z materiałem”, „według podręcznika/autorów”, „w tym podziale”, „jak podano”),
  -łeś/-łaś, tryb rozkazujący na początku komentarza, „wszystkie/żadne z powyższych”, prosty cudzysłów `"`, `TODO`.
- Zero nazwisk autorów i słów „podręcznik”, „książka”, „Górska”, „źródło”, „materiał”, „rozdział” w blokach. Cytaty i strony tylko w PROJEKT.
- Zero fraz: „należy pamiętać”, „warto zauważyć”, „kluczowe jest”, „jak widać”, „podsumowując”.
- Typowa cecha nie udaje bezwyjątkowej. Strzałka `→` tylko dla przyczynowości (max 3 w akapicie).

## Bramki (po każdym kawałku i na końcu)

```
python3 narzedzia/scal_body.py per-NN
python3 fabryka/scripts/verify_source.py praca/per-NN.txt --source zrodla/        # 0 niepotwierdzonych
python3 fabryka/scripts/ufo3_build.py build praca/per-NN.txt --out-prefix out/per-NN --source writer
python3 fabryka/scripts/ufo3_audit.py out/per-NN.full.jsonl --strict --report out/per-NN.audyt.md
```
- Cel: **0 FAIL, 0 niepotwierdzonych cytatów**, WARN ≤ 10% pytań; każdy zostawiony WARN uzasadniony w PROJEKT (`uwaga: E0x — …`).
- Ostrzeżenia verify_source o stronie typu „faktycznie [2.1]” to artefakt nagłówków — ignoruj, jeśli `[s.N]` zgadza się z ostatnim znacznikiem nad cytatem.
- Samokontrola na końcu: wylosuj 5 pytań, przeczytaj każde zdanie bloków i sprawdź pokrycie (trzon / opcje / stare wyjaśnienie / dowód).

## Raport

Na końcu zapisz `raporty/per-NN.md`:
- tabela: pytań | v3 pełne | poprawki treści (fix) | konflikty | z WARN | korekty-legacy | wiedza ogólna;
- lista poprawek treści: ID — co było źle (1 zdanie) — co zmieniono — cytat;
- lista konfliktów i sporów klucza;
- systemowe wady puli (powtarzalne błędy pytań albo starych wyjaśnień).

Zwróć (≤ 200 słów): tabelę, ID poprawionych pytań z jednym zdaniem każde, konflikty, 3 najczęstsze WARN, problemy systemowe.
