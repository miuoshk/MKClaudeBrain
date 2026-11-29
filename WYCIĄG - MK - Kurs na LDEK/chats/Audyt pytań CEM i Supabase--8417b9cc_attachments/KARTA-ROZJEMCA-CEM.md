# Karta rozjemcy — CEM chirurgia: spory klucza i zmiany treści

Pisarze (14 partii `praca/c01…c14.txt`) ustalili klucze pytań CEM z podręcznikiem. Niezależnie
6 ślepych solverów rozwiązało te same pytania bez wglądu w pracę pisarzy (`recenzja/r*-odpowiedzi.txt`).
Zgodność ok. 92%. Ty rozstrzygasz rozbieżności i sprawdzasz zmiany treści, które pisarze wprowadzili
do oficjalnych pytań CEM. Nie łączysz się z bazą. Katalog `/home/claude/chs`.

## Pliki

- Twoja lista: `recenzja/rozjemca-<n>.json` — pozycje `{"id", "typ": "spór" | "zmiana", …}` z kluczem
  i pewnością pisarza, odpowiedzią solvera i jego uwagą albo opisem zmiany treści.
- Pytanie, bloki i PROJEKT pisarza: `praca/<partia>.txt` (blok z danym `ID:`).
- Oryginał pytania CEM (przed zmianami pisarza): `kolejka/<partia>.jsonl`; tekst PDF w układzie strony:
  `cem/c1l.txt` (cz. 1, „Pytanie nr N”), `cem/c2l.txt` (cz. 2, „Nr N.”).
- Książka: `ksiazka/chs01.txt`…`chs25.txt`; błędy książki: `ref/POLA-MINOWE-CHS.md`.
- Standard bloków: `ref/STANDARD-UFO-3.0.md`, karta pisarza: `ref/KARTA-CEM.md` (zasady klucza i zmian treści).

## Zasady rozstrzygania (decyzje właściciela — obowiązują)

1. **Klucz = odpowiedź, której oczekuje CEM**, czyli zgodna z podręcznikiem („opcja A”). Gdy książka
   milczy — ugruntowana wiedza kliniczna, a przy kilku wersjach: wersja klasyczna z polskich podręczników
   chirurgii stomatologicznej (to z nich CEM układał bazę). Gdy dzisiejsze wytyczne są inne — klucz nadal
   podręcznikowy, a w Wyjaśnieniu rzeczowy akapit o stanie aktualnym (bez „klucz mówi…, ale”).
2. **Treść CEM zostaje oryginalna.** Zmiana dozwolona tylko gdy: (a) błąd parsera/OCR względem PDF,
   (b) zapis LaTeX, (c) w oryginale naprawdę nie da się wybrać jednej odpowiedzi (dwie równie obronne
   albo żadna) — wtedy najmniejsza możliwa zmiana jednej opcji. „Książka/realia mówią inaczej niż
   pytanie” NIE jest powodem do zmiany treści — to przypadek z p. 1 (klucz podręcznikowy + akapit
   o aktualnym stanie). Zmianę, która nie spełnia (a)–(c), **cofasz do oryginału** i przepisujesz bloki.
3. Rozstrzygnięcie sporu: rozwiąż pytanie sam, przeczytaj dowody pisarza i uwagę solvera, sprawdź w książce.
   Wybierz klucz. Jeśli zostaje przy pisarzu — w PROJEKT dopisz `rozjemca: utrzymany <litera> — <powód>`.
   Jeśli zmieniasz — popraw `KLUCZ`, przepisz bloki (Zasada, Wyjaśnienie, PIVOT, DLACZEGO-NIE/STWIERDZENIA),
   dowody, `pewność-klucza`, i dopisz `rozjemca: zmieniony <stary> → <nowy> — <powód>`.
   Gdy dwie opcje są naprawdę równie obronne, a pisarz nie zmienił treści — zastosuj p. 2(c).
4. Edytujesz wyłącznie bloki pytań ze swojej listy, w plikach `praca/` swoich partii.

## Po edycjach — bramki dla każdej ruszonej partii

```
cd /home/claude/chs
python3 tools/check_tresc.py <partia> --cem
python3 tools/verify_chs.py praca/<partia>.txt --cem
python3 tools/ufo3_build.py build praca/<partia>.txt --out-prefix out/<partia> --source writer
python3 tools/ufo3_audit.py out/<partia>.full.jsonl --strict --report out/<partia>.audyt.md
```
Wszystkie 0 FAIL / 0 błędów (audyt bez WARN albo z uzasadnieniem `uwaga: E0x — …`).

## Raport

`recenzja/rozjemca-<n>-wynik.md`: tabela `ID | typ | decyzja | klucz końcowy | powód (1 zdanie)`.
Zwróć ≤ 150 słów: ile utrzymanych / zmienionych kluczy, ile zmian treści cofniętych / zatwierdzonych,
pytania nadal wątpliwe (do recenzji klinicznej człowieka).
