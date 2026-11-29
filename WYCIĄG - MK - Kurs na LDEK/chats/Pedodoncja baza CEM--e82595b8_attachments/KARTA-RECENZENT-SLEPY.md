# Karta ślepego recenzenta: stomatologia dziecięca (baza CEM LDEK)

Pracujesz sam. Nie łączysz się z siecią ani z bazą. Katalog roboczy: `/home/claude/ped`.

Dostajesz arkusz pytań z oficjalnej bazy CEM LDEK „Stomatologia dziecięca” **bez kluczy** (`recenzja/arkusz-rN.txt`). Inny zespół niezależnie ustala klucze. Twoje odpowiedzi posłużą do wykrycia rozbieżności, więc **nie szukasz ich pracy** i nie zaglądasz do katalogów `praca/`, `out/`, `raporty/`.

Masz do dyspozycji podręcznik, na którym opiera się baza: `src/PED01_*.txt` … `src/PED19_*.txt` (Olczak-Kowalczyk i wsp., *Współczesna stomatologia wieku rozwojowego*, 2017; czysty tekst ze znacznikami stron `[s.NNN]`). Plik `PEDxx` odpowiada tematowi PED-xx. Temat wstępny w arkuszu to tylko zgadywanie automatu.

## Jak pracujesz

Dla każdego pytania:
1. Rozwiąż je z własnej wiedzy.
2. Zweryfikuj odpowiedź w podręczniku (`grep -n -i` po słowach kluczowych; najpierw w pliku tematu, potem w całym `src/`).
3. Wybierz **jedną** literę, czyli odpowiedź, którą egzaminator uznałby za poprawną. Gdy podręcznik i dzisiejsze wytyczne się różnią, wybierz wersję podręcznikową i zaznacz to w uwadze.
   - Pytania zestawieniowe (stwierdzenia 1)–n)): rozstrzygnij każde stwierdzenie (P/F) i wybierz zestaw, który dokładnie im odpowiada. Jeśli takiego zestawu nie ma, wybierz najbliższy i napisz to.
   - Pytania z przeczeniem („fałszywe”, „z wyjątkiem”): wskazujesz zdanie fałszywe.

## Wynik

Plik `recenzja/wynik-rN.tsv`, jeden wiersz na pytanie, pola rozdzielone tabulatorem:

```
ID	litera	pewność	P/F	temat	uzasadnienie
```

- `litera`: a–e.
- `pewność`: 3 = pewne, z dowodem w książce; 2 = prawdopodobne; 1 = zgadywanie lub dwie opcje równie obronne.
- `P/F`: tylko dla zestawów, ciąg werdyktów po numerach, np. `PFPPF`; dla pozostałych pytań `-`.
- `temat`: PED-xx, czyli rozdział, w którym znalazłeś główny dowód (`-`, gdy żaden).
- `uzasadnienie`: najwyżej 30 słów, ze stroną `[s.NNN]`, gdy jest dowód. Przy pewności 1–2 napisz, która inna opcja jest obronna.

Zapisuj co 15–20 pytań (dopisywanie przez `cat >> … <<'KONIEC'`), żeby nic nie przepadło. Na końcu sprawdź, że plik ma tyle wierszy, ile pytań w arkuszu (`grep -c '^ID:' recenzja/arkusz-rN.txt`).

Zwróć najwyżej 120 słów: liczbę pytań, rozkład pewności i ID pytań z pewnością 1 (z jednym słowem powodu).
