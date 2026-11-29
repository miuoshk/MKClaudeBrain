# STAN ZAC-16 — Choroby tkanek okołowierzchołkowych zęba (Danuta Piątowska)

Data: 2026-08-14 (sesja z 13/14.08). Sandbox Cowork, `~/fabryka-ldek/`.

## Status: KOMPLETNE — 97 pytań, ślepa recenzja 100%, SQL dostarczony, `registry.py add` wykonany

Rozdział zamknięty w całości: 97 pytań, 6 tur przez subagentów + dobitka luk,
pełna bramka maszynowa zielona, ślepa recenzja **97/97 (100% zgodności klucza,
zero flag DWIE/BRAK/NIEJASNE/SPRZECZNE, wszystkie pewności = 5)**, SQL
wygenerowany i zweryfikowany programowo, rejestr dopisany (377 → 474).

**Żadna poprawka merytoryczna nie była potrzebna** — pierwszy raz w tej serii
rozdziałów, gdzie ślepa recenzja nie zgłosiła ani jednej rozbieżności
(dla porównania: ZAC-13 dwie realne wieloznaczności, ZAC-14 jedna, ZAC-17
siedem rozbieżności, wszystkie okazały się błędami solvera).

## Odtworzenie środowiska (sandbox wystartował pusty — po raz kolejny)

`~/fabryka-ldek/` nie istniał. Odtworzone od zera: `materialy/ robocze/ wyniki/
rejestr/ bin/ dokumentacja/`. `bin/` to dowiązania do skryptów obu skilli
(`ldek-fabryka` 9 skryptów + `ldek-eksport` 3), które BYŁY zsynchronizowane
w `/root/.claude/skills/synced/`. Rejestr (377 wpisów, ZAC-14 + ZAC-17)
ściągnięty z Projektu (`claude/rejestr-zachowawcza.json`) — potwierdza się, że
zapisywanie rejestru w Projekcie było dobrą decyzją.

**Nie znaleziono:** `narzedzia/bramka_progi.py` (lokalne narzędzie z wcześniejszej
sesji, nie jest częścią żadnego skilla — przepadło razem z sandboxem). Krok
„bramka_progi" z KARTA-TURY.md wykonano więc ręcznie: sprawdzono, czy żaden
dystraktor nie zawiera się w kluczu przy progach liczbowych (progi 8 mm / 16 mm
średnicy torbieli w ZAC16-056/059/060, trzykrotne poszerzenie cementu w
ZAC16-002, stopnie rozchwiania). **Warto ten skrypt odtworzyć albo wciągnąć do
skilla `ldek-fabryka` — inaczej znika przy każdej nowej sesji.**

## Przygotowanie materiału

`materialy/zac16-raw.txt` — 9251 słów, 488 linii, czysty tekst bez numeracji
sekcji. `materialy/zac16.txt` — **50 lokalizatorów `16.1.`–`16.50.`**, płaskich
(jeden poziom, jak w ZAC-13), średnio ~185 słów na sekcję.

Trzy tryby wstawiania lokalizatorów (skrypt `robocze/prep16.py`, zachowany):
- `PREFIX` — linia jest samodzielnym nagłówkiem, dopisany tylko numer (16 sekcji)
- `SPLIT` — **nagłówek wbiegowy** (tytuł wklejony w początek akapitu, np.
  „Ropień podokostnowy ( abscessus subperiostalis ) Powstaje wówczas, gdy…"):
  linia rozdzielona na wiersz nagłówka + wiersz treści, zero zmian w słowach
  (25 sekcji)
- `INSERT` — dopisany nowy tytuł tam, gdzie w oryginale nagłówka nie było
  (9 sekcji: Wprowadzenie, Przebieg kliniczny i leczenie zmian ziarninowych,
  Uwagi końcowe…, Zmiany postępowe w przebiegu gojenia, Nawarstwianie cementu…,
  Zmiany wsteczne w cemencie…, Martwaki kostne, Torbiele korzeniowe w
  diagnostyce różnicowej, Różnicowanie z nowotworami kości szczęk)

Listy numerowane `N.` → `N)` w 12 liniach (funkcje ozębnej, podział chorób,
klasyfikacja WHO), żeby parser nie mylił ich z nagłówkami.

**Round-trip zweryfikowany programowo: 9277 słów oryginału = 9277 słów po
rekonstrukcji, sekwencja słowo w słowo identyczna.** `prep_source.py` zielony.

## Produkcja — 6 tur przez subagentów + dobitka luk

| tura | lokalizatory | pytań | ID |
|---|---|---|---|
| 1 | 16.1–16.11 (morfologia, etiologia zakaźna, urazy, czynniki chemiczne) | 17 | ZAC16-001–017 |
| 2 | 16.12–16.19 (termiczne, autoalergiczne, zapalenia miazgi, patogeneza, przekrwienie, zapalenia ogólnie, ostre) | 15 | ZAC16-018–032 |
| 3 | 16.20–16.26 (ostre surowicze, ostre ropne, trzy ropnie, przewlekłe wstęp, włókniste) | 16 | ZAC16-033–048 |
| 4 | 16.27–16.33 (ziarninowe, trzy typy ziarniny, ziarniniaki, torbiel, leczenie, przewlekłe ropne) | 18 | ZAC16-049–066 |
| 5 | 16.34–16.42 (zaostrzone, zmiany postępowe, zmiany wsteczne ozębnej) | 13 | ZAC16-067–079 |
| 6 | 16.43–16.50 (cement/kość, martwaki, diagnostyka różnicowa, nowotwory WHO) | 10 | ZAC16-080–089 |
| dobitka | 16.8, 16.33, 16.43 | 8 | ZAC16-090–097 |

Każda tura: własny `plan_batch.py --seed ZAC16-turaN-2026` (wiążący) + własne
kombinacje `zest_builder.py`, własny slice materiału, pętla audyt/verify do zera
błędów twardych po stronie subagenta.

**Dobitka była konieczna:** pierwsze `coverage.py` na 89 pytaniach pokazało
43/50 sekcji i 1260 słów (14%) niedoreprezentowanych, w tym dwie duże dziury —
16.8 Przyczyny zakaźne (526 słów, 1 pytanie) i 16.33 Zapalenie przewlekłe ropne
(497 słów, 2 pytania). Co gorsza, **wszystkie dotychczasowe pytania na tych
lokalizatorach były T-ZEST** — czyli sekcje były „dotknięte" cytatem w zestawie,
ale nikt nie zadał o nie osobnego pytania. Dobitka (8 pytań, 4× 16.8, 3× 16.33,
1× 16.43) domknęła to do 44/50 i 149 słów (2%).

**Lekcja do zapamiętania:** `coverage.py` liczy dotknięcia lokalizatora, nie
głębokość. Sekcja z jednym cytatem w zestawie T-ZEST liczy się jako pokryta.
Warto po każdym rozdziale sprawdzać nie tylko liczbę pytań na lokalizator, ale
i to, czy któryś duży podrozdział ma wyłącznie pytania zestawieniowe.

## Napotkany błąd narzędziowy — `apply_plan.py` a brakująca linia `X: KLUCZ`

Po pierwszym uruchomieniu `apply_plan.py` na scalonym pliku audyt zgłosił
5 nowych ostrzeżeń „PROJEKT: brak wpisu dla D/E/B/C", których wcześniej nie było.

**Mechanizm:** `apply_plan.py` permutuje opcje A–E i **przenosi razem z nimi
odpowiadające linie `X: mutacja=…` w bloku PROJEKT**, używając linii `X: KLUCZ`
jako kotwicy. Jeśli autor pominął linię `X: KLUCZ` (subagent zrobił to
w 8 pytaniach), skrypt nie ma czego przenosić — **opcje zostają przestawione,
a opisy dystraktorów w PROJEKT zostają na starych literach**. Audyt tego nie
zgłasza jako błędu twardego, bo formalnie „brakuje wpisu", a nie „wpis jest
sprzeczny". Realnie blok PROJEKT przestaje opisywać to pytanie.

**Naprawa:** przywrócono kopię sprzed permutacji (`robocze/zac16-przed-applyplan.bak`),
skryptowo dopisano brakujące linie `X: KLUCZ` we właściwej kolejności
alfabetycznej w 8 pytaniach (ZAC16-019, 030, 055, 063, 083, 084, 085, 089),
po czym `apply_plan.py` uruchomiono ponownie od zera. Po naprawie ostrzeżenia
„brak wpisu" zniknęły.

**Do dopisania w MANUAL-DLA-BOTA / KARTA-TURY:** linia `X: KLUCZ` w bloku
PROJEKT nie jest ozdobnikiem — jest kotwicą permutacji. Warto dodać do
`audit_batch.py` twardy błąd „brak linii KLUCZ w PROJEKT", uruchamiany PRZED
`apply_plan.py`, zamiast miękkiego ostrzeżenia po fakcie.

## Bramki maszynowe — stan końcowy (po apply_plan)

- `audit_batch.py`: **0 błędów twardych**, 5 ostrzeżeń (wszystkie kontekstowe):
  - 8 powtórzonych masek prawdy między 31 pytaniami T-ZEST — nieuniknione przy
    tej liczbie zestawów, maski pochodzą z generatora
  - 4× „kwantyfikator absolutny tylko w jednej opcji" (ZAC16-022, 041, 080, 095) —
    to opcja „wszystkie wymienione" narzucona przez `zest_builder.py` dla masek
    5/5; pozostałe opcje w tych pytaniach to czyste kombinacje numerów, więc
    kwantyfikatora nie da się zrównoważyć bez łamania wiążącego zestawu
- `verify_source.py`: **241/241 cytatów potwierdzonych (100%)**, 0 ostrzeżeń
- `coverage.py`: **44/50 podrozdziałów (88%)**, 149 słów (2%) niepokrytych
- `registry.py check` wobec 377 wpisów: **brak kolizji**
- `apply_plan.py`: a=20 b=20 c=19 d=19 e=19 (z a=22 b=21 c=20 d=17 e=17),
  przestawiono opcje w 50 pytaniach
- `batch_parser.parse_txt`: 97 pytań, 0 błędów parsera, 97 unikalnych ID
- `validate.py --topic-id ZAC-16`: **0 błędów, batch technicznie gotowy do eksportu**

## Skład batcha

97 pytań, ZAC16-001–097, sekwencja bez dziur.
Typy: T-UZUP 38, T-ZEST 31, T-OCEN 28.
Poziomy: trudne 47, średnie 40, łatwe 10.

## Świadomie pominięte luki (6 sekcji, 149 słów, 2%)

16.1 Wprowadzenie (80 sł. — ogólnik bez granicy decyzyjnej), 16.39 Zmiany
wsteczne (26 sł. — wstęp definicyjny), 16.16 Podział chorób (19 sł. — lista
czteroelementowa, weszła jako stwierdzenie w ZAC16-027), 16.7 Etiologia —
nagłówek (16 sł.), 16.41 Zwyrodnienie ozębnej (8 sł.), 16.2 Morfologia —
nagłówek-kontener (0 sł.). Decyzja: nie dobijać, malejące zwroty.

## Zamiany formy względem planu (3, wszystkie odnotowane)

- ZAC16-025 (tura 2): `sasiad_numeryczny` → `bliski_minimalny_sasiad` — brak
  serii liczbowej w materiale tury
- ZAC16-047 (tura 3): `sasiad_numeryczny` → `podmiana_czlonka_zbioru` — jw.
- ZAC16-085, ZAC16-086 (tura 6): `bliski_minimalny_sasiad` →
  `podmiana_czlonka_zbioru` oraz `macierz_slotow` → `bliski_minimalny_sasiad`
  (klasyfikacja WHO daje sąsiada przez przeniesienie jednostki między grupami)

Typy, klucze i otwarcia trzonów bez zmian we wszystkich przypadkach.
Pełna lista w `robocze/zac16-zamiany-planu.txt`.

## Ślepa recenzja — JEDEN przebieg, czysty

`robocze/zac16-recenzja1.txt`: **97/97 rozwiązanych, 97/97 (100%) zgodności
klucza**, 0 flag, wszystkie pewności = 5. `blind_review.py compare`:
„Solver zgodny z kluczem, bez zastrzeżeń. Batch przechodzi ślepą recenzję."

Zero rozbieżności do rozstrzygania, zero poprawek treściowych, więc nie było
potrzeby ponownego uruchamiania kroku 8 (audyt/verify po poprawkach) — plik
oddany do eksportu jest bit w bit tym samym plikiem, który przeszedł bramki
i recenzję.

## Eksport SQL — DOSTARCZONY

`validate.py --topic-id ZAC-16`: 0 błędów.

```
to_sql.py wyniki/zac16-CALY-ROZDZIAL-final.txt --topic-id ZAC-16 \
  --id-prefix zac-16 --schema ldew \
  --batch-label "e_zac_2026/caly-rozdzial" \
  --output wyniki/zac16-CALY-ROZDZIAL-final.sql
```

Weryfikacja programowa pliku SQL:
- 97 krotek VALUES, `ord` 1–97 bez dziur i duplikatów
- **0 wystąpień DELETE / DROP / TRUNCATE / ALTER**
- kompletna transakcja `BEGIN` … `COMMIT`
- `ON CONFLICT (id) DO UPDATE` obejmuje wyłącznie `text`, `options`,
  `correct_option_id`, `explanation` — **`is_active` nie jest nadpisywane**
- kończy się obowiązkowym `UPDATE public.topics SET question_count`
- ID w formacie `zac-16-16-NNN` (self-numbering `MAX(id)+ROW_NUMBER()`) — ta sama
  potwierdzona konwencja dublowania numeru tematu co w ZAC-09/10/14/17, nie błąd

Plik dostarczony Miłoszowi: `wyniki/zac16-CALY-ROZDZIAL-final.sql`. **To jedyny
plik do importu tego rozdziału — nie importować plików per-tura osobno**, i nie
uruchamiać go dwa razy w oderwaniu od `ON CONFLICT` (numeracja liczy się
w momencie wykonania w Supabase, nie generowania — incydent ZAC-09).

## registry.py add — WYKONANY (97/97, bez wyjątków)

`registry.py add wyniki/zac16-CALY-ROZDZIAL-final.txt --registry
rejestr/rejestr-zachowawcza.json --temat ZAC-16` → dopisano **97/97 pytań**,
zero pominięć z powodu kolizji odcisku opcji (w przeciwieństwie do ZAC-14,
gdzie ominięto 1 pytanie). Rejestr zawiera teraz **474 wpisy**: ZAC-14 195,
ZAC-17 182, ZAC-16 97. Zaktualizowany rejestr zapisany w Projekcie jako
`claude/rejestr-zachowawcza.json`.

## Pliki (w Projekcie, bo sandbox nie przeżyje sesji)

- `claude/zac16-CALY-ROZDZIAL-final.txt` — batch 97 pytań po apply_plan
- `claude/zac16-material-przygotowany.txt` — `materialy/zac16.txt` z 50 lokalizatorami
- `claude/zac16-arkusz-slepy.md` — arkusz ślepej recenzji
- `claude/zac16-CALY-ROZDZIAL-final.sql` — gotowy SQL, dostarczony Miłoszowi
- `claude/rejestr-zachowawcza.json` — rejestr, 474 wpisy
- `claude/STAN-ZAC16.md` — ten dokument

Lokalnie w sandboxie dodatkowo: `wyniki/zac16-tura{1..6}-final.txt`,
`wyniki/zac16-luki-final.txt` (pliki per-tura, **NIE importować osobno**),
`robocze/zac16-tura*-plan.txt`, `robocze/zac16-tura*-zest.txt`,
`robocze/prep16.py`, `robocze/zac16-przed-applyplan.bak`,
`robocze/zac16-recenzja1.txt` (dosłowny wynik ślepej recenzji).

## Wciąż otwarty punkt — historia ZAC-01–ZAC-13

Rejestr nadal zawiera wyłącznie ZAC-14 i ZAC-17 (377 wpisów). Historyczny
rejestr z ZAC-01–ZAC-13 (328 wpisów wg `STAN-ZAC13.md`) nadal nieodnaleziony —
flagowane po raz kolejny. Kontrola duplikatów dla ZAC-16 działała więc wobec
niepełnej historii. Realne ryzyko kolizji jest niskie (rozdziały 1–13 to
próchnica i diagnostyka, nie tkanki okołowierzchołkowe), ale ZAC-13
(diagnostyka różnicowa) i ZAC-17 (endodoncja) mają styk tematyczny — warto
retroaktywnie sprawdzić, jeśli plik się odnajdzie.
