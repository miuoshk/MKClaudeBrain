# Karta poprawek — pytania sporne i nieaktualne (farmakologia, uczelnia)

Decyzja właściciela (10.10): pytanie ma być **poprawne merytorycznie dziś**, a wyjaśnienie czyste.
Zero zdań typu „X, ale klucz/katedra/egzamin podaje Y”, zero „Klucz egzaminacyjny: …; obecnie: …”,
zero „tradycyjnie / w ujęciu tradycyjnym”, zero meta-gadania o kluczu („kluczem jest…”, „zestaw
w kluczu”, „lustro klucza”). Jeśli pytanie jest nieaktualne albo sporne — **poprawiamy pytanie**
(treść opcji, trzon albo klucz), a potem piszemy bloki do poprawionej wersji.

Katalog `/home/claude/farm`. Do bazy NIE piszesz (tylko SELECT, jeśli w ogóle potrzebny). Oddajesz pliki.

## Materiały
- Standard UFO 3.0: Projects → `project_read` `claude/UFO-3.0-STANDARD.md`.
- Karta konwersji (zasady bloków, dowody, zakazy T1–T9, lekcje z pilota): `KARTA-AGENTA-FARM.md` — obowiązuje
  w całości poza sekcją „Klucz — NIE ZMIENIASZ” (tu klucz i treść wolno zmienić).
- Reguły jakości opcji (z fabryki): klucz nigdy nie jest najdłuższą opcją; ≥ 2 dystraktory w odległości jednej
  cechy; wszystkie opcje w tej samej przestrzeni odpowiedzi; zakaz par lustrzanych; „wszystkie wymienione”
  zamiast „wszystkie powyższe”; nie wolno używać liter w treści opcji („A i C”) — jeśli opcje są literowe,
  przepisz je na treść albo na zestaw numerów stwierdzeń z trzonu (wtedy stwierdzenia w trzonie jako osobne
  linie `1) …` i bloki jako `STWIERDZENIA:`); negacja małą literą; zero „Zaznacz”.
- Podręcznik: `zrodla/*.txt` (Olszanecki 2023, `[s.N]`). Aktualne wytyczne — wolno, jako `wiedza-ogólna:` z nazwą
  wytycznej i rokiem.
- Stan obecny pytania: `kolejka/f*.jsonl` (treść + stare wyjaśnienie), `praca/f*.txt` (obecne bloki + PROJEKT),
  `scratch/konflikty-all.txt` (opis konfliktu), `scratch/kn.txt` (klucze nieaktualne), `scratch/spor.txt`.
- Duplikaty: `scratch/duplikaty-identyczne.txt` + sprawdź `grep` po fragmencie trzonu w `kolejka/` (ten sam
  temat). **Duplikat poprawianego pytania poprawiasz tak samo** (ta sama decyzja), dopisując go do swojej grupy.

## Zasady poprawki treści
- Minimalna zmiana, która czyni pytanie jednoznacznym i aktualnym. Kolejność preferencji:
  1) zmiana klucza na opcję, która dziś jest jedynie poprawna (gdy taka jest i reszta opcji jest dobra);
  2) przeredagowanie jednej opcji (dystraktora albo klucza), żeby była jednoznacznie fałszywa/prawdziwa;
  3) doprecyzowanie trzonu (np. „lekiem pierwszego wyboru według aktualnych wytycznych jest…”);
  4) przepisanie pytania od zera na tym samym konstrukcie — tylko gdy 1–3 nie wystarczą.
- Liczba opcji bez zmian (5, id a–e). Język i styl CEM. Nazwy leków w formie podręcznika (Olszanecki).
- Pytanie z nowym kluczem: rozwiąż je jeszcze raz „na zimno” — czy klucz jest JEDYNĄ obronną odpowiedzią?
- Każda zmiana ma uzasadnienie z cytatem `[s.N]` albo nazwą wytycznej.

## Wyjście (nazwa grupy `<g>` w poleceniu)
1. `kolejka/<g>.jsonl` — po jednej linii na pytanie w grupie: `{"id","topic_id","text","options","correct_option_id","explanation"}`
   z **nową** treścią (dla pytań bez zmiany treści — obecna treść; `explanation` = stare wyjaśnienie z
   `kolejka/f*.jsonl`). Opcje jako lista `{"id":"a","text":"…"}`. Bez pola `_md5`.
2. `praca/<g>.body.txt` — bloki do nowej treści (format jak w karcie konwersji), potem
   `python3 narzedzia/scal_body.py <g>`, `verify_source.py praca/<g>.txt --source zrodla/` (0 niepotwierdzonych),
   build `--source converter`, `ufo3_audit.py out/<g>.full.jsonl --strict` → 0 FAIL, 0 WARN (WARN tylko uzasadniony).
3. `poprawki/<g>.jsonl` — linia na pytanie: `{"id","typ":"klucz|tresc|tresc+klucz|bloki","stary_klucz","nowy_klucz",
   "zmiana":"co zmieniono w treści, dosłownie stare → nowe","uzasadnienie":"1–2 zdania + [s.N]/wytyczna"}`.
4. Skan czystości: w blokach grupy nie może wystąpić `\bklucz`, `egzamin`, `tradycyjn`, `katedr`, `obecnie:`.
   `grep -niE '\bklucz|egzamin|tradycyjn|katedr|obecnie:' out/<g>.full.jsonl` → pusto.

Na koniec zwróć tabelę: `ID | typ | stary → nowy klucz | zmiana w 1 zdaniu` + dopisane duplikaty.
