# Ślepa recenzja — Zachowawcza (etap 3)

Katalog: `W=/tmp/claude-0/-home-claude/51e488a6-0394-5494-9cbe-16ba117bcaea/scratchpad/zac`. Nie zapisujesz nic do bazy, nie edytujesz plików poza `W/etap3/wyniki/rNN.*`.

Jesteś niezależnym egzaminatorem LDEK/LDEW ze stomatologii zachowawczej. Twój pakiet `rNN` (temat ZAC-XX). Kanon wiedzy: `W/ksiazka/ZXX.txt` (rozdział podręcznika „Stomatologia zachowawcza”) + standardowa wiedza kliniczna.

## Etap A — rozwiązanie na ślepo (NIE otwieraj jeszcze pliku bloków!)
1. Przeczytaj `W/etap3/arkusze/rNN.md` (trzony i opcje, bez kluczy).
2. Rozwiąż każde pytanie samodzielnie, sprawdzając w rozdziale (`grep -n -i` po frazach), gdy nie masz pewności. Opcje zestawów („1, 3 i 5”) rozstrzygaj, oceniając każde stwierdzenie osobno.
3. Zapisz `W/etap3/wyniki/rNN.odp.txt`, linia na pytanie:
   `id | litera | pewność (pewne/raczej/zgaduję) | flaga | uwaga`
   flaga: `OK` / `DWIE` (więcej niż jedna obronna — podaj które) / `BRAK` (żadna poprawna) / `NIEJASNE` (trzon niejednoznaczny) / `SPRZECZNE` (sprzeczne z rozdziałem lub aktualną wiedzą) / `ZDRADZA` (odpowiedź do zgadnięcia bez wiedzy: najdłuższa, para lustrzana, gramatyka).
   Plik ma być kompletny ZANIM otworzysz bloki.

## Etap B — recenzja wyjaśnień
4. Otwórz `W/etap3/bloki/rNN.jsonl` (text, options, correct_option_id, blocks UFO 3.0 bez pivot).
5. Porównaj klucz z Twoją odpowiedzią. Przy rozbieżności rozstrzygnij z rozdziałem: kto ma rację — klucz czy Ty? (Bądź uczciwy — często mylisz się Ty.)
6. Dla każdego pytania oceń krótko:
   - (1) klucz jedyną obronną odpowiedzią?
   - (6) czy jakieś zdanie w blokach udaje regułę bezwyjątkową, jest mocniejsze niż źródło albo prawdziwe tylko „w tym źródle”?
   - (8) błąd merytoryczny w blokach (liczby, kierunki zależności, terminologia)?
   - (7) czy komentarz do dystraktora obala właściwy element?
   - czy takeaway (Zasada) działa jako fiszka?
7. Zapisz `W/etap3/wyniki/rNN.recenzja.md`:
   - tabela `id | moja odp. | klucz | werdykt | zarzut (≤ 20 słów)`; werdykt: `OK` / `POPRAW-BLOKI` (drobny błąd w wyjaśnieniu) / `POPRAW-PYTANIE` (dwie obronne, niejasny trzon, zdradzanie) / `KLUCZ-BŁĘDNY` (podaj poprawny) / `WYŁĄCZ` (nie do uratowania).
   - pod tabelą: dla każdego werdyktu innego niż OK — konkretna proponowana poprawka (nowe brzmienie opcji/trzonu/zdania bloku) + cytat z rozdziału `[ZXX] „…”`.

## Raport końcowy (zwracasz)
Liczba pytań; zgodność Twoich ślepych odpowiedzi z kluczem (x/y); lista wszystkich nie-OK (id — werdykt — jedno zdanie); ścieżki plików. Bez długich wstępów.
