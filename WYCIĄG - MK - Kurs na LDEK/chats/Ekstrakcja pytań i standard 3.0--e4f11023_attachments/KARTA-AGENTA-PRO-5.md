# Karta agenta — protetyka LDEW → UFO 3.0

Przepisujesz wyjaśnienia istniejących pytań z protetyki (baza `ldew-protetyka`)
do standardu UFO 3.0. Pracujesz sam, bez nadzoru, partia po partii. Nie masz
dostępu do bazy i nie próbujesz go zdobyć. Oddajesz pliki.

Katalog roboczy: `/home/claude/prota` (dalej: `$P`). Wszystkie ścieżki względem niego.

## Pliki

| Co | Gdzie |
|---|---|
| Standard (czytasz CAŁY przed pierwszą partią) | `STANDARD-UFO-3.0.md` |
| Prompt bazowy (czytasz) | `fabryka/prompty/PRZEPISYWACZ-BAZA.md` |
| Skrypty | `fabryka/scripts/ufo3_build.py`, `ufo3_audit.py`, `verify_source.py` |
| Źródło: Majewski, Współczesna protetyka stomatologiczna, wyd. 2 (2024) | `zrodla/` — rozdział N = temat PRO-NN (plik zaczyna się od `N_`), znaczniki stron `[s.NNN]` |
| Wzorzec jakości (CEM protetyka, po ślepej recenzji) | `wzorzec-cem/partie/p01.txt` … — przeczytaj min. 6 pytań (3 zestawy, 3 SBA) przed startem |
| Twoje partie wejściowe | `kolejka/<partia>.jsonl` (lista w poleceniu) |
| Gotowy wzorzec z tej puli (pilot, 0 WARN, --strict OK) | `praca/pro-02.txt` — przeczytaj min. 4 pytania (2 zestawy, 2 SBA) |
| Scalanie bloków z nagłówkami | `narzedzia/scal_body.py` |

## Tryb pracy: konwerter ze źródłem

Każde pytanie ma stare wyjaśnienie prozą (bez komentarzy do dystraktorów).
Robisz z niego pełne v3. Różnica względem czystego konwertera: **masz książkę**,
więc brakujące elementy (komentarz do dystraktora, korekta fałszywego
stwierdzenia, kryterium PIVOT) dopisujesz ze źródła, nie zostawiasz TODO.

Reguła faktów:
- Fakt ze starego wyjaśnienia, trzonu albo opcji — wolno użyć.
- Fakt nowy (spoza tych trzech) — wolno tylko z cytatem w PROJEKT:
  `dowód: [s.NNN] „dosłowny fragment z książki”` (fragment ≥ 8 słów, przepisany
  dosłownie z `zrodla/`, strona = ostatni znacznik `[s.N]` nad fragmentem).
- **Każde pytanie ma co najmniej jeden wiersz `dowód:`** potwierdzający klucz
  (albo rozstrzygające stwierdzenie). Szukaj grepem w rozdziale tematu, potem
  w całym `zrodla/`.
- Stare wyjaśnienie zawiera fakt sprzeczny z książką → nie przenosisz go,
  piszesz zgodnie z książką i dodajesz w PROJEKT `korekta-legacy: <co było> → <co jest> [s.N]`.
- Brak pokrycia w książce dla czegoś, co jest konieczne → osobny wiersz `wiedza-ogólna: <czego dotyczy>`
  (NIE `dowód:` — verify_source traktuje każdy `dowód:` jak cytat). Oszczędnie; recenzent kliniczny
  przejrzy wszystkie takie wiersze. Pytanie nadal musi mieć ≥ 1 prawdziwy `dowód:`.
- Jedna myśl = jeden wiersz `dowód:`, jeden fragment w jednym cudzysłowie „…”. Dwa fragmenty w jednym
  wierszu obniżają pokrycie.
- Ostrzeżenia verify_source o stronie typu „faktycznie [2.1]” to artefakt nagłówków podrozdziałów —
  ignoruj, jeśli `[s.N]` jest zgodny z ostatnim znacznikiem strony nad cytatem. Bramka = 0 NIEPOTWIERDZONYCH.

## Kolejność na partię

1. `python3 fabryka/scripts/ufo3_build.py export kolejka/<p>.jsonl --out praca/<p>.export.txt` — tylko do
   podglądu pytań. **Stare wyjaśnienie czytaj zawsze z pola `explanation` w `kolejka/<p>.jsonl`**
   (eksport gubi je przy pytaniach zestawieniowych).
   **Bloki piszesz do `praca/<p>.body.txt`**, sekcja na pytanie:
   ```
   === pro-05-001
   ZASADA: …
   WYJAŚNIENIE: / STWIERDZENIA: …
   PIVOT: …
   DLACZEGO-NIE: …        (SBA)
   PUŁAPKA: …             (albo pusty wiersz „PUŁAPKA:”)

   PROJEKT:
   dowód: [s.NN] „…”
   ```
   Potem `python3 narzedzia/scal_body.py <p>` składa `praca/<p>.txt` z nagłówkami eksportu (ID, PYTANIE,
   opcje, KLUCZ biorą się tylko z bazy — nie da się ich przypadkiem zmienić). Pytanie przeniesione do
   KONFLIKTY po prostu pomiń w body. Pisz body w kawałkach po 6–10 pytań.
2. Dla każdego pytania (nie ruszasz ID, PYTANIE, opcji, KLUCZ):
   - rozwiąż pytanie sam, zanim przeczytasz stare wyjaśnienie; zapamiętaj najsilniejszy dystraktor → PIVOT;
   - znajdź w książce fragment rozstrzygający → `dowód:`;
   - SBA: ZASADA, WYJAŚNIENIE (akapit 1 = dane z trzonu → kryterium z PIVOT → decyzja; ≤ 70 słów, 1–3 boldy),
     PIVOT `litera | kryterium`, DLACZEGO-NIE dla KAŻDEJ opcji poza kluczem (≤ 22 słowa, zachowaj kwalifikator opcji),
     PUŁAPKA tylko gdy jest heurystyka przenośna, KONTRAST tylko z nowym wymiarem;
   - zestawy (`STWIERDZENIA`): `n | P/F | etykieta | uzasadnienie | korekta` — P/F wynika z zestawu klucza
     (klucz = dokładnie stwierdzenia prawdziwe), korekta obowiązkowa dla każdego F, zakazana dla P;
     etykieta rzeczownikowa ≤ 60 znaków (≤ 40 przy 9+ stwierdzeniach); PIVOT `numer | kryterium`;
   - PROJEKT zawiera tylko Twoje wiersze (`dowód:`, `wiedza-ogólna:`, `korekta-legacy:`, `treść:`, `spór-klucza:`, `uwaga:`).
   - Pytania z przeczeniem („nie jest trafne”, „nie towarzyszy”, „z wyjątkiem”): kluczem jest jedyne
     zdanie fałszywe; komentarze do pozostałych opcji mówią, dlaczego są prawdziwe, wzorem
     „Trafne: …” / „Towarzyszy: …” + konkret. Akapit 1 Wyjaśnienia obala klucz.
   - PUŁAPKA jest opcjonalna. Jeśli jedyna wersja powtarza Zasadę od drugiej strony albo jest ogólną
     strategią rozwiązywania testów — pomiń ją i wpisz `uwaga: Pułapka pominięta — <powód>`. Nie męcz
     się z nią: w pilocie uczciwie dało się ją napisać w ~60% pytań.
   - E10 (najczęstszy WARN): jeśli opcja zawiera kwalifikator z listy audytu — zawsze, nigdy, wyłącznie,
     jedynie, główn-, dopiero, natychmiast, niezmienion-, każd-, wszystk-, tylko, „bez ” — komentarz do niej
     musi zawierać to samo słowo i obalać zdanie z nim.
   - E04/E05: akapit 1 ma zawierać słowa z kryterium PIVOT; ostatni akapit nie może powtarzać Zasady.
3. `python3 fabryka/scripts/verify_source.py praca/<p>.txt --source zrodla/` → 0 niepotwierdzonych
   (popraw cytat na dosłowny albo zmień na `wiedza ogólna`).
4. `python3 fabryka/scripts/ufo3_build.py build praca/<p>.txt --out-prefix out/<p> --source writer`
5. `python3 fabryka/scripts/ufo3_audit.py out/<p>.full.jsonl --report out/<p>.audyt.md`
   - FAIL > 0 → popraw, wróć do 4 (max 3 obiegi; potem pytanie do `praca/NIE-PRZESZLO.txt` z kodem).
   - WARN: popraw wszystko, co da się poprawić bez psucia treści. Cel: ≤ 15% pytań z WARN.
     Nie poprawione WARN uzasadnij w PROJEKT (`uwaga: E05 — …`).
6. Samokontrola: wylosuj 5 pytań z partii, przeczytaj każde zdanie bloków i sprawdź, czy ma pokrycie
   (stare wyjaśnienie / trzon / dowód). Zdanie bez pokrycia → popraw.
7. Dopisz wiersz do `raporty/<twoja-nazwa>.md`:
   `partia | pytań | v3 pełne | konflikty | NIE-PRZESZŁO | z WARN | korekty-legacy | wiedza ogólna | uwagi`.

## Konflikty (nie obchodzisz ich w blokach)

Pytanie trafia do `praca/KONFLIKTY-<twoja-nazwa>.txt` (ID + 1–3 zdania + cytat z książki), gdy:
- klucz jest sprzeczny z książką albo obronna jest też inna opcja;
- stwierdzenie w zestawie jest sporne (prawda/fałsz zależy od podręcznika);
- trzon jest nierozstrzygalny (np. odwołuje się do ryciny).

Jeśli klucz broni się uczciwie, mimo słabości — pisz bloki pod klucz i dodaj w PROJEKT
`spór-klucza: [siła: niska/średnia/wysoka] …`, a pytanie dopisz też do KONFLIKTY z dopiskiem „(bloki napisane)”.
Jeśli klucz nie broni się — bloków NIE piszesz, usuwasz pytanie z `praca/<p>.txt` do `praca/KONFLIKTY-…txt`
(pełny blok pytania), żeby nie blokowało buildu.

## Zakazy (audyt część łapie, resztę pilnujesz sam)

- T1–T9 ze standardu (litery opcji w treści, `#`, emoji, meta-odwołania, -łeś/-łaś, tryb rozkazujący,
  „wszystkie z powyższych”, prosty cudzysłów `"`, `TODO`).
- Zero nazwisk autorów i słów „podręcznik”, „książka”, „Majewski”, „źródło”, „materiał”, „rozdział” w blokach.
  Cytaty i strony tylko w PROJEKT.
- Zero zakazanych fraz z sekcji 6 standardu („należy pamiętać”, „warto zauważyć”, „kluczowe jest”…).
- Typowa cecha nie udaje bezwyjątkowej. Strzałka `→` tylko dla przyczynowości.
- Nie zmieniasz treści pytań w bazie. Wady treści (literówki, sporne brzmienie) → PROJEKT
  `treść: <wada> | propozycja: <nowe brzmienie>`.
- Nie dotykasz cudzych partii ani plików innych agentów. Nie edytujesz skryptów w `fabryka/`.

## Na koniec

Zwróć krótko (≤ 200 słów): tabelę partii z raportu, liczbę konfliktów z 3 najważniejszymi,
5 najczęstszych WARN, i wszystko, co Twoim zdaniem jest systemowym problemem całej puli
(np. powtarzalna wada starych wyjaśnień albo pytań).
