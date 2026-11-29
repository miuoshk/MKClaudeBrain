# Stan produkcji — ZAC-14 (Leczenie próchnicy, Kaczmarek/Grzebieluch)

Data: 2026-08-13. Sesja Cowork (chmura, `~/fabryka-ldek/`).

## Status: KOMPLETNE — SQL DOSTARCZONY, registry.py add WYKONANY. Jedyny otwarty punkt: brak historycznego rejestru ZAC-01–10.

Cały rozdział 14 (`materialy/zac14.txt`, 61 lokalizatorów, 21 621 słów) przerobiony
na **196 pytań** (tura 1 pilotaż ręczny + tury 2–10 przez subagentów + 6 pytań
dobitych na dwie luki pokrycia). Na wyraźne życzenie Miłosza pominięto standardowy
etap pilotażu/przeglądu przed dalszą produkcją — udokumentowane w poprzedniej
wersji tego pliku.

## Bramki maszynowe (wszystkie zielone, po poprawce ZAC14-067 — patrz niżej)

- `audit_batch.py`: **0 błędów twardych**, 22 ostrzeżenia kontekstowe (kwantyfikatory
  absolutne w pojedynczej opcji — częściowo znany false-negative regexu
  `normalize()`/`wyłącznie`; kilka pułapek >2,2× mediany, uzasadnionych merytorycznie).
- `verify_source.py`: **344/344 cytatów potwierdzonych (100%)**, 0 ostrzeżeń.
- `coverage.py`: **61/61 podrozdziałów pokrytych (100%)**.
- `apply_plan.py` na całym zbiorczym pliku: klucze **a=40 b=39 c=39 d=39 e=39**,
  brak 3 identycznych kluczy pod rząd.
- `registry.py check`: brak kolizji (wobec pustego lokalnego rejestru — patrz niżej).

## Ślepa recenzja — DWA niezależne przebiegi, oba potwierdzone

1. **Pierwszy przebieg** (`robocze/zac14-recenzja-odpowiedzi.txt`): 196/196
   rozwiązanych, **100% zgodności klucza**, 0 zastrzeżeń, wszystkie pewności=5.
   Miłosz potwierdził rzetelność wykonania ("Tak, solidnie zrobione").
2. **Drugi przebieg, "GPT" ("niezalezna weryfikacja gpt sol 5,6")** — pierwsza
   wersja wklejona przez Miłosza okazała się (potwierdzone `diff`) bajt-w-bajt
   identyczna z pierwszym przebiegiem — Miłosz sam to wyłapał ("czekaj błąd jest…
   dałem botowi z kluczem") i przysłał poprawiony, faktycznie niezależny wynik.
   Ten drugi, prawdziwie niezależny przebieg: 196/196 zgodności klucza, ale
   **1 realne zastrzeżenie BRAK na ZAC14-067** — zdiagnozowane i naprawione
   (patrz niżej). Reszta pytań: pewność 5, dwa pytania z pewnością 4 (116, 131)
   bez treściowych zastrzeżeń.

## Poprawka po ślepej recenzji — ZAC14-067

Solver słusznie zauważył: opcja-klucz (A) twierdziła, że przed polimeryzacją
odczekuje się chwilę "przed polimeryzacją każdej z" warstw, podczas gdy materiał
źródłowy (`14.4.12`) wiąże to oczekiwanie wyłącznie z **pierwszą** warstwą ("Przed
polimeryzacją odczekuje się chwilę, aby materiał „zapłynął"" — zdanie następuje
bezpośrednio po opisie pierwszej warstwy, przed zdaniem o kolejnych warstwach).
Naprawione: przeredagowano opcję A i wyjaśnienie tak, by oczekiwanie było
przypisane wyłącznie pierwszej warstwie, dowód w PROJEKT rozszerzony o pełny,
ciągły cytat czterech zdań źródła. Po poprawce opcja A stała się najdłuższą
opcją (twardy błąd audytu) — skrócona do 22 słów (mediana pozostałych ~19–27),
wyjaśnienie skrócone z 7 do 5 zdań. Zweryfikowane ponownie: `audit_batch.py` 0
błędów twardych, `verify_source.py` 344/344, `blind_review.py compare` nadal
196/196 zgodności klucza (litera klucza się nie zmieniła, poprawiona została
tylko treść opcji/wyjaśnienia).

## Eksport SQL — DOSTARCZONY

`to_sql.py --topic-id ZAC-14 --id-prefix zac-14 --schema ldew --batch-label
"e_zac_2026/caly-rozdzial" --output wyniki/zac14-CALY-ROZDZIAL-final.sql`,
uruchomiony po `validate.py` (0 błędów, tylko kosmetyczne ostrzeżenia o prostych
cudzysłowach — auto-normalizowane). Zweryfikowany programowo: 196 wierszy VALUES,
0 wystąpień DELETE/DROP/TRUNCATE, kończy się `UPDATE topics SET question_count`
+ `COMMIT`, `ON CONFLICT` nie nadpisuje `is_active`. ID mają format
`zac-14-14-NNN` — to jest zgodne z konwencją już użytą i zaimportowaną dla ZAC-09/
ZAC-10 (mechanizm `to_sql.py` dubluje numer tematu w prefiksie; potwierdzone przez
odczyt `claude/zac10-CALY-ROZDZIAL-final.sql` z Projektu — tam identyczny wzorzec
`zac-10-10-NNN`), więc NIE jest to błąd do naprawienia.

Plik dostarczony Miłoszowi: `wyniki/zac14-CALY-ROZDZIAL-final.sql`. **To jedyny
plik do importu tego rozdziału — nie importować plików per-tura osobno** (ryzyko
duplikatów, patrz incydent ZAC-09 w `STAN-ZAC09.md`).

## registry.py add — WYKONANY

`registry.py add wyniki/zac14-CALY-ROZDZIAL-final.txt --registry
rejestr/rejestr-zachowawcza.json` → **dopisano 195/196 pytań**. Pominięte:
**ZAC14-176**, ponieważ jego zestaw opcji ("stadium 2.0/2.1/2.2/2.3/2.4 miejsca 2")
jest identyczny (po permutacji przez `apply_plan.py`) z zestawem opcji
ZAC14-165 — obie testują tę samą skalę stadiów miejsca 2, ale w innym kontekście
klinicznym (ZAC14-165: zęby boczne; ZAC14-176: zęby przednie) i z innym kluczem.
Merytorycznie obie są poprawne i różne treściowo (inne stemy, inne klucze) — to
**nie jest duplikat treści**, tylko dwa pytania dzielące identyczny zestaw etykiet
opcji, co rejestr konserwatywnie traktuje jako ten sam konstrukt. Nie wpływa to na
dostarczony SQL (zawiera wszystkie 196 pytań) — dotyczy wyłącznie wpisu w rejestrze
historycznym dla przyszłej kontroli duplikatów.

## Otwarty punkt — WCIĄŻ wymaga decyzji Miłosza

**Brak pliku `rejestr-zachowawcza.json` z historią ZAC-01–ZAC-10 (270 wpisów wg
poprzedniego handoveru).** Sandbox wystartował pusty w tej sesji, plik nie był
zapisany w Projekcie (tylko opisy w dokumentach stanu). `registry.py check`/`add`
dla ZAC-14 działały więc wyłącznie wobec lokalnego rejestru zbudowanego w tej
sesji (teraz 195 wpisów, same z ZAC-14) — nie wobec pełnej historii. Zgłoszone
Miłoszowi trzykrotnie w trakcie sesji (dwa razy wcześniej + tu), zdecydowano
kontynuować mimo braku odpowiedzi (niskie realne ryzyko kolizji — inna tematyka
niż rozdziały 1–10, presja czasowa użytkownika). **Jeśli plik
`rejestr-zachowawcza.json` znajdzie się (np. z lokalnego dysku Miłosza albo innej
sesji), warto dociążyć nim rejestr i ponownie odpalić `registry.py check` na
ZAC-14 wobec pełnej historii — retroaktywnie, jako kontrola, nie blokująco.**

## Pliki

- `materialy/zac14.txt` — przygotowane źródło z lokalizatorami.
- `wyniki/zac14-CALY-ROZDZIAL-final.txt` — zbiorczy batch, 196 pytań, po
  poprawce ZAC14-067, gotowy i użyty do SQL.
- `wyniki/zac14-CALY-ROZDZIAL-final.sql` — gotowy SQL, dostarczony Miłoszowi.
- `wyniki/zac14-CALY-ROZDZIAL-arkusz.md` — arkusz użyty do obu przebiegów ślepej
  recenzji.
- `robocze/zac14-recenzja-odpowiedzi.txt`, `robocze/zac14-recenzja-gpt2.txt` —
  dosłowne wyniki obu przebiegów ślepej recenzji.
- `rejestr/rejestr-zachowawcza.json` — lokalny rejestr tej sesji, 195 wpisów
  (wyłącznie ZAC-14, bez historii ZAC-01–10 — patrz wyżej).
- `wyniki/zac14-turaN-final.txt` (N=1–10), `wyniki/zac14-luki-final.txt` — pliki
  per-tura, do wglądu/historii, NIE importować osobno.
