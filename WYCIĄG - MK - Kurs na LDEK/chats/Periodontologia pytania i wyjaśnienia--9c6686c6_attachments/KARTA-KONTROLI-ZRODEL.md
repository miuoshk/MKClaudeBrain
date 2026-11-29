# Karta: kontrola integralności transkrypcji podręczników (txt vs PDF)

W plikach txt rozdziałów podręczników (z nich cytujemy w wyjaśnieniach pytań) znaleziono **podrzucone fałszywe zdania**:
- jawne absurdy („wielki krok dla karła”, „czeczeńscy naukowcy”, metamfetamina, „Donos 1960”, „w lesie”),
- **subtelne podmiany faktów**, np. w rozdz. 12 perio: „żółcian papajowy (papayan bile)” zamiast błękitu toluidyny, „zieleń indometacyny” zamiast zieleni indocyjaninowej.
Subtelne podmiany są groźne: wyglądają wiarygodnie. Twoje zadanie: znaleźć **każdą** rozbieżność merytoryczną między txt a oryginalnym PDF rozdziału.

Katalog: `/home/claude/cem`. Lista PDF-ów (Google Drive fileId): `PDF-ROZDZIALY.tsv` (kolumny: książka, nr rozdziału, fileId).
Pliki txt: perio `zrodla-per/N_*.txt`, śluzówki `zrodla-slu/N_*.txt` (to linki — **nie edytuj ich**).

## Metoda (dla każdego Twojego rozdziału)

1. Pobierz PDF: ToolSearch „select:mcp__Google_Drive__download_file_content”, wywołaj z fileId. Wynik to JSON `{content: base64,…}`; duży wynik narzędzie zapisze do pliku w katalogu tool-results (ścieżka w odpowiedzi) — czytaj JSON z pliku pythonem. Mały wynik przychodzi inline — wtedy wyciągnij go programowo z transkryptu sesji (python: rekurencyjnie przeszukaj pliki *.jsonl / *.output w `/root/.claude/projects/-home-claude/` i `/tmp/claude-0/-home-claude/` szukając stringu JSON z polem `id` = fileId). **Nigdy nie przepisuj base64 ręcznie.** Zapisz do `pdf/<KSIĄŻKA>-<N>.pdf`.
2. `pdftotext -layout` → jeśli warstwa tekstowa jest czytelna, porównaj ją z txt **zdanie po zdaniu** (python: normalizacja białych znaków, łączenie dzielenia wyrazów, difflib na zdaniach; ignoruj różnice tylko w łamaniu linii, myślnikach, cudzysłowach, numerach stron, podpisach rycin usuniętych w txt).
   Jeśli warstwa tekstowa jest uszkodzona/pusta: wyrenderuj strony (`pdftoppm -r 110 -png`) i porównuj wzrokowo (narzędzie Read na PNG) — co najmniej każdy akapit, w którym txt zawiera konkretne fakty (nazwy, liczby, wartości, klasyfikacje), a w pierwszej kolejności zdania, które merytorycznie budzą Twoją wątpliwość.
3. Każdą rozbieżność merytoryczną (inna liczba, nazwa, zaprzeczenie, dopisane zdanie, zmienione słowo zmieniające sens) zapisz.

## Wynik

Dla każdego rozdziału:
- `zrodla-kontrola/<KSIĄŻKA>-<N>.json`: lista obiektów `{"strona": "s.NNN", "txt": "<dokładny fragment z txt>", "pdf": "<poprawne brzmienie z PDF>", "typ": "absurd|podmiana|dopisek|usunięcie", "pewnosc": 1-3}` (pusta lista, gdy rozdział czysty);
- `zrodla-kontrola/<KSIĄŻKA>-<N>.metoda.txt`: jedna linia — „tekst” (porównanie z warstwą tekstową, % zdań dopasowanych) albo „obraz” (ile stron obejrzanych).
Fragment `txt` musi być dosłowny (da się go znaleźć `grep -F`), żeby można go było automatycznie podmienić.

Zwróć (≤ 120 słów): rozdziały, metoda, liczba rozbieżności na rozdział, 3 najgroźniejsze przykłady.
