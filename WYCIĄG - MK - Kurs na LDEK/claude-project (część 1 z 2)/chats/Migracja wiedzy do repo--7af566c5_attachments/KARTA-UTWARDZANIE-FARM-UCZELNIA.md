# Karta: utwardzanie wyjaśnień — farmakologia, bank uczelniany (zaplanowane na 16.10.2026, 21:00)

Cel: przeczytać każde z 1738 wyjaśnień UFO 3.0 (FARM-01…19, `source='uczelnia'`) z podręcznikiem obok i
poprawić tylko to, co jest wadą. **Treści pytań, opcji i kluczy NIE ruszamy** (to bank katedry — decyzja
właściciela 10.10). Zmieniają się wyłącznie bloki (`explanation_blocks`).

## Odtworzenie środowiska (kontener mógł zostać wyczyszczony)
1. Komputer Miłosza: `~/Downloads/Książki/Farmakologia Olszanecki - rozdziały/Claude outputs/ufo-uczelnia/farm-ufo-uczelnia-robocze.tar.gz`
   (cały katalog `farm/`: kolejka, praca, out, skrypty, karty) + `…/Farmakologia Olszanecki - rozdziały/txt/*.txt` (53 rozdziały → `farm/zrodla/`).
   Stage → rozpakować do `/home/claude/` → skopiować txt do `farm/zrodla/`.
2. **Stan prawdy = baza**, nie pliki. Przed pracą wyeksportować aktualne bloki z bazy (98 pytań poprawionych
   10.10 po południu ma bloki z grup `p1…p8`, reszta z partii `f*`). Pliki `praca/f*.txt` zawierają dla tych 98
   pytań STARE bloki — pomijać je, brać `praca/p*.txt`.
3. Kopia sprzed wszystkiego: `private.questions_backup_farm_uczelnia_20261010`.

## Checklista korektora (na każde pytanie, zdanie po zdaniu, z `dowód:` obok)
Jak `claude/ufo3/KARTA-KOREKTORA-UTWARDZANIE.md` (protetyka), w skrócie:
1. Siła twierdzenia = siła źródła („często” ≠ „zawsze”, `→` tylko przy przyczynie).
2. Opinia / jedno badanie ≠ reguła ogólna.
3. Zdanie bez pokrycia (podręcznik, trzon, opcje) → usuń albo daj prawdziwy `dowód:`.
4. Liczby, dawki, kierunki zależności zgodne z dowodem.
5. Komentarz do opcji obala dokładnie jej fałszywy element.
6. Wiersze `wiedza-ogólna:` — sprawdzić z aktualnymi wytycznymi (ESC/ESCMID/FSRH/ASH/CDC/WHO); niepewne → zdanie wypada.
7. Zero „klucz / egzamin / katedra / obecnie:” i meta-gadania. Pytanie z nieaktualnym kluczem: wyjaśnienie mówi
   rzeczowo, czemu odpowiedź jest taka, i jednym zdaniem, jak jest dziś (np. „…; zalecenia ESC 2023 odchodzą od…”).
8. Nie poprawiać na siłę — dobre pytanie zostaje bez zmian.

## Przebieg
- Partie jak 10.10 (44 × ≤ 50 pytań), 1 agent = 1 partia, max 20 równolegle (limit), dwie fale.
- Każda partia: body → `scal_body.py` → `verify_source` (0 niepotwierdzonych) → build `--source converter` →
  `ufo3_audit --strict` (0 FAIL, 0 WARN) → raport `raporty/utw-<p>.md` (ile poprawionych, typy poprawek).
- Wsad tylko dla zmienionych pytań: `apply_explanation_blocks` w kawałkach ≤ 10 pytań (duże wywołania blokuje
  filtr), DO-blok z kontrolą, potem kontrola md5 bloków wiersz po wierszu. `blocks_status` zostaje `reviewed`
  (apply ustawia `draft` → na końcu jeden UPDATE z powrotem na `reviewed` dla FARM uczelnia).
- Na koniec: raport do projektu (`claude/RAPORT-FARM-UCZELNIA-UFO3.md`, sekcja „Utwardzanie”) i kopia na komputer.

## Kontekst limitu
Weekly limit Max 20× resetuje się w piątek 20:00 (Europe/Warsaw). Start godzinę później, żeby mieć pełny tydzień.
Szacunek kosztu: ~44 agentów × ~250–350k tokenów.
