# Stan produkcji — ZAC-09 (Zapobieganie próchnicy zębów)

Data: 2026-08-13. Sesja Cowork (chmura, `~/fabryka-ldek/`).

## Status: TREŚĆ ZAMKNIĘTA ✅ — import do bazy WYMAGA CZYSZCZENIA ⚠️

Cały rozdział 9 (`materialy/zac09.txt`, 9 podrozdziałów, 9350 słów)
przerobiony na **89 pytań**, ślepa recenzja zaliczona, dopisane do
rejestru. **W Supabase powstały duplikaty przez wielokrotny import —
patrz sekcja "Incydent: duplikaty w bazie" niżej, zanim cokolwiek
importujesz ponownie.**

## Podsumowanie produkcji

| Tura | ID | n | Zakres |
|---|---|---|---|
| 1 | ZAC09-001–028 | 28 | 9.1–9.4 (część), higiena |
| 2 | ZAC09-029–049 | 21 | 9.4 (koniec)–9.5 |
| 3 | ZAC09-050–073 | 24 | 9.6–9.7, fluor endo/egzo |
| 4 | ZAC09-074–086 | 13 | 9.8–9.9, lakowanie + grupy ryzyka |
| 5 | ZAC09-087–089 | 3 | domykająca — luka 9.1/9.3 z `coverage.py` |

Typy: T-UZUP 35, T-OCEN 25, T-ZEST 29. Klucze: a=20 b=19 c=19 d=16 e=15.
`coverage.py`: 9/9 podrozdziałów. `registry.py check`: brak kolizji.
Ślepa recenzja: 89/89 zgodność klucza, 3 realne zastrzeżenia naprawione
(ZAC09-029, 045, 069), ZAC09-001 sprawdzone i uznane za pozorną
sprzeczność źródła. `registry.py add` wykonany — rejestr ma 270 pozycji.

## Dwie rundy poprawek formatowania (po recenzji)

1. **Twarde entery w prozie.** `PYTANIE:`/`WYJAŚNIENIE:` miały ręcznie
   zawijane wiersze — `batch_parser.py` nie scala tych dwóch pól
   automatycznie (w przeciwieństwie do opcji A–E), więc trafiały jako
   dosłowne złamania linii do bazy. Naprawione we wszystkich 89 pytaniach
   (dewrap do jednej ciągłej linii).
2. **Brak pustej linii przed listą w T-ZEST.** Wiersz wprowadzający
   („Oceń poprawność stwierdzeń…:") i pierwsze stwierdzenie `1)` stykały
   się bez odstępu — w aplikacji zlewały się wizualnie. Naprawione we
   wszystkich 29 pytaniach T-ZEST: pusta linia między dwukropkiem a `1)`,
   pojedyncze entery między kolejnymi punktami.

Obie zasady dopisane do `KARTA-TURY.md` — trzon/wyjaśnienie w prozie: bez
enterów; lista w T-ZEST: pusta linia przed `1)`, potem enter na punkt.

## Finalny plik do importu

`wyniki/zac09-CALY-ROZDZIAL-final.sql` — jeden plik, 89 pytań, topic-id
`ZAC-09`, schema `ldew`, batch-label `e_zac_2026/caly-rozdzial`, z obiema
poprawkami formatowania. To jest JEDYNY plik, który powinien wjechać do
produkcji dla tego tematu.

## Incydent: duplikaty w bazie (2026-08-13)

**Przyczyna:** `to_sql.py` liczy nowe ID jako `MAX(id istniejących dla
topic_id) + kolejne numery`, a to liczenie wykonuje się **w momencie
odpalenia SQL-a w Supabase**, nie w momencie generowania pliku. W tej
sesji SQL dla ZAC-09 był generowany i wysyłany wielokrotnie (tura po
turze → poprawki po recenzji → wielki zbiorczy plik → 2 rundy poprawek
formatowania). Każde osobne uruchomienie w bazie widziało już podbity MAX
i doklejało nową porcję ID z tą samą treścią pytań — `ON CONFLICT (id)`
nie złapał tego, bo ID za każdym razem wychodziły inne. Efekt: ta sama
treść pod wieloma ID w `public.questions`.

**Naprawa:** `wyniki/zac09-CZYSZCZENIE.sql` — skrypt z diagnostycznym
SELECT-em, transakcyjnym DELETE `WHERE topic_id = 'ZAC-09'`, zerowaniem
`topics.question_count` i kontrolnym COUNT przed COMMIT/ROLLBACK. Wysłany
Miłoszowi na czacie. Procedura: 1) diagnostyka, 2) czyszczenie
(COMMIT/ROLLBACK świadomie), 3) **jednorazowy** import najnowszego
`zac09-CALY-ROZDZIAL-final.sql` (ten z obiema poprawkami formatowania —
sprawdź timestamp/rozmiar pliku, jeśli w wątku jest więcej niż jedna
wersja), 4) nic więcej z tego tematu nie odpalać bez uprzedniego
czyszczenia.

**Wniosek na przyszłość (do rozważenia przy zmianie `to_sql.py`):**
generowanie SQL-a dla tematu, który być może już częściowo trafił do
bazy, jest ryzykowne przy samodoliczającym się ID. Bezpieczniej: albo
generować ID lokalnie (bez zależności od stanu bazy w momencie
uruchomienia), albo jasno ostrzegać w nagłówku wygenerowanego pliku,
że powtórne odpalenie tego samego batcha bez wcześniejszego DELETE
zduplikuje treść.

## Otwarte pytanie na przyszłość

Rozdział 9 zamknięty merytorycznie i formatowo. Import do bazy — patrz
wyżej, wymaga ręcznej interwencji Miłosza (czyszczenie + jednorazowy
import ostatecznej wersji pliku). Kolejny materiał do fabryki: wg
`STAN-SRODOWISKA-FABRYKA.md`.
