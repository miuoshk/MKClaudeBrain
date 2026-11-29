# Karta naprawy: pytania CEM ze złym kluczem, niejednoznaczne, wadliwe i do recenzji

Katalog: `/home/claude/ufo-cem`. Twoja partia to `<p>` (n-01…n-07).

Zasada nadrzędna od właściciela: **robimy dobrą bazę, nie sprzedajemy ludziom błędów.** Każde pytanie z partii ma
wyjść jako pytanie poprawne merytorycznie, z dokładnie jedną obronioną odpowiedzią i pełnym UFO. Jeśli tego się nie da
zrobić uczciwie, pytanie zostaje wyłączone (patrz pkt 6).

## Wejście
- `kolejka/<p>.jsonl`: oryginalna treść CEM i klucz CEM.
- `kolejka/<p>.info.txt`: statystyki i komentarze CEM.
- `naprawa/<p>.notatki.txt`: kategoria, werdykt rozjemcy z proponowaną odpowiedzią i dowodem, notatki pisarzy i korektorów,
  ścieżka do obecnych bloków (pytania aktywne).
  To są OPINIE innych modeli. Weryfikujesz je w źródłach.
- Źródła: `ksiazki/` (podręczniki) i `zrodla/` (akty prawne, wytyczne). Szukasz grepem i czytasz okolice.
  Nowe teksty prawne i wytyczne pobierasz WYŁĄCZNIE curl-em do `zrodla/<p>/` (zasady jak w KARTA-CEM-ARKUSZE.md).
- Standard bloków i format pliku: przeczytaj raz `ref/STANDARD-SKROT.md`, `KARTA-CEM-ARKUSZE.md` i `KARTA-KOREKTOR.md`.
  Jakość ma być na poziomie korektora.

## Co robisz w zależności od kategorii
1. **ZŁY** (klucz CEM jest błędny):
   - Ustal poprawną odpowiedź i potwierdź ją dosłownym cytatem.
   - Wpisz ją jako `KLUCZ`. W PROJEKT dodaj `klucz-poprawiony: <litera> — <dlaczego, 1 zdanie>` oraz `dowód:`.
   - Bloki piszesz pod poprawną odpowiedź.
   - W WYJAŚNIENIU umieść na końcu dokładnie jedno rzeczowe zdanie, np. „Oficjalny klucz CEM uznawał za poprawne
     »<krótka treść tej opcji>«, co jest sprzeczne z <czym>.” Bez liter opcji.
2. **NIEJEDNOZNACZNE** (dwie poprawne odpowiedzi, żaden zestaw nie pasuje albo pytanie unieważnione bez jednej odpowiedzi):
   - Wprowadź **minimalną** zmianę treści, po której dokładnie jedna opcja jest poprawna.
   - Kolejność preferencji:
     - (a) popraw jedno słowo lub liczbę w opcji lub stwierdzeniu, które jest źródłem dwuznaczności;
     - (b) zawęź trzon, np. „według wytycznych ESC 2015” albo „w uzębieniu mlecznym”;
     - (c) podmień jeden dystraktor.
   - Jeśli to możliwe, zachowaj klucz zamierzony przez CEM. Jeśli nie, poprawny klucz i `klucz-poprawiony:`.
   - Treść zmieniasz w polu PYTANIE (trzon + opcje). W PROJEKT dodaj `treść-poprawiona: <co zmieniono> — <dlaczego>`.
   - Gdy obowiązujące prawo lub wytyczne zmieniły się po egzaminie, aktualizujesz pytanie do stanu obecnego.
3. **TREŚĆ / TREŚĆ-AKTYWNE** (literówka, brak stwierdzenia, urwana opcja, identyczne opcje, sklejone kolumny,
   nierozwinięty skrót):
   - Napraw treść.
   - Brakujące stwierdzenie odtwórz tylko wtedy, gdy wynika jednoznacznie z opcji, klucza i źródła. Inaczej przebuduj pytanie
     minimalnie (np. usuń zestaw odwołujący się do brakującego numeru i dostosuj opcje).
   - W PROJEKT: `treść-poprawiona:`.
4. **RECENZJA** (pytanie aktywne, korektor miał wątpliwość):
   - Zweryfikuj klucz w źródłach.
   - Klucz dobry: przepisz bloki z praca/<partia źródłowa>.txt, wzmocnij je dowodami z ksiazki/ zamiast `wiedza-ogólna`,
     gdzie się da, i popraw słabe zdania.
   - Klucz zły lub pytanie dwuznaczne: postępuj jak w pkt 1 lub 2.
5. **RYCINA** (trzon odwołuje się do ryciny lub zdjęcia, którego nie ma):
   - Gdy pytanie da się rozstrzygnąć bez obrazka, zostaw treść albo minimalnie zamień odwołanie na opis słowny.
     Przykład: „Przedstawiony na rycinie model…” → „Model systemu kanałowego, w którym…”.
     Opis bierzesz z opcji i klucza, potwierdzony źródłem. W PROJEKT: `treść-poprawiona:`.
   - Gdy bez obrazka nie da się jednoznacznie odtworzyć sytuacji: pkt 6.
6. **Nie da się uczciwie naprawić**: nie piszesz bloków. Dodaj wiersz do `praca/KONFLIKTY-<p>.txt`:
   `ID | NIE-DO-NAPRAWY | powód (1 zdanie)`.
   Pytanie zostanie wyłączone. Używaj tego wyjątkowo: celem jest naprawa.

## Twarde zasady
- Każda zmiana treści lub klucza ma dowód w PROJEKT (`dowód: [plik] „cytat ≥ 8 słów”`). `wiedza-ogólna:` tylko wtedy,
  gdy źródła naprawdę nie pokrywają tematu.
- Żadne prawdziwe stwierdzenie nie może być oznaczone F. W SBA dokładnie jedna opcja poprawna, sprawdź każdą.
- Nie zmieniaj więcej, niż trzeba. Treść ma brzmieć jak pytanie CEM (styl, długość).
- ID zostaje bez zmian. Pole TEMAT: kod z ref/tematy.md.
- Pliki tymczasowe tylko w `scratch/<p>/`.

## Bramki (po całości, wszystkie muszą przejść)
```
python3 tools/check_cem.py <p>
python3 tools/verify_source.py praca/<p>.txt --source zrodla_all/ksiazki/   # cytaty z zrodla/: dodatkowo --source zrodla_all/zrodla/
python3 tools/ufo3_build.py build praca/<p>.txt --out-prefix out/<p> --source writer
python3 tools/ufo3_audit.py out/<p>.full.jsonl --strict --report out/<p>.audyt.md
```
(verify_source na całym `zrodla_all/` kończy się brakiem pamięci, więc uruchamiaj go na podkatalogach.)

Na koniec dopisz:
`printf '<p>\t<naprawione>\t<klucz-zmieniony>\t<treść-zmieniona>\t<recenzja-bez-zmian-klucza>\t<nie-do-naprawy>\n' >> raporty/NAPRAWA.tsv`

Zwróć najwyżej 80 słów: liczby i 3 najciekawsze przypadki.
