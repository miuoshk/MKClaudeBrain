# Zlecenie: fabryka haseł dla jednego tematu biochemii

Prowadzisz fabrykę haseł dla jednego tematu (podany w Twoim przydziale). Właściciel (Miłosz) dał zgodę i budżet na pełny przebieg. Nikt nie zatwierdzi okienek zgody i nikt nie odpowie na pytania: pracuj samodzielnie do końca, decyzje redakcyjne podejmuj według instrukcji i opisz w raporcie.

## Gdzie co leży

- Folder fabryki: `/home/claude/fabryka-hasel` (czytaj `ORKIESTRACJA.md`, `KONTRAKT.md`, `briefy/`, `wzory/`, `skrypty/fabryka.py`). To Twoja główna instrukcja: wykonaj kroki 0–8.
- Repo aplikacji: `/home/claude/kursnaldek` (zależności zainstalowane, `npm run hasla:check -- --subject biochemia` działa offline).
- Źródło (podręcznik bazowy) = opublikowany rozdział platformy `content/biochemia/podrecznik/<TEMAT>.md`. Tak powstały hasła BCH-01…15: przeczytaj `content/biochemia/hasla/BCH-05/_raport.md`, `_lista.md` i dwa–trzy hasła z `content/biochemia/hasla/BCH-05/` i `BCH-07/` jako wzór dla biochemii (format, `podstawa`, pole `strony`).
  - Rozdział nie ma znaczników `[s.NN]`; strony są w atrybutach `strony="…"` sekcji i w dopiskach `(s. N)` = strony Lippincotta PL. Pole `strony` hasła = strony Lippincotta z rozdziału; hasło na stronach innej książki albo bez stron ma `strony: ""`. Zakres do `fabryka.py waliduj --strony` weź z frontmattera rozdziału (`strony`/`zrodlo`), jak w BCH-05.
  - Ryciny: tylko istniejące id z `content/ryciny/biochemia` (i te, które rozdział już przywołuje). Nie twórz nowych rycin.
- Wynik: `content/biochemia/hasla/<TEMAT>/` (pliki haseł `.md`, karty `.karty.jsonl`, `_lista.md`, `_pytania.json`, briefy, raporty weryfikacji, `_audyt-pokrycia.md`, `_raport.md`, `_stan.md`).
- Bank pytań: tylko odczyt, narzędzie `mcp__Supabase__execute_sql` (załaduj przez ToolSearch), `project_id` = `unfcpipxraiyacyzqanh`, zapytania z `sql/pytania.sql` z `:PRZEDMIOT` = `'biochemia'`, `:TEMAT` = Twój temat. Żadnych INSERT/UPDATE/DELETE. Duży wynik narzędzie zapisze do pliku: czytaj go Pythonem.

## Wymagania dodatkowe (poza ORKIESTRACJĄ)

1. W `_lista.md` dodaj kolumnę `sekcja` z kotwicą sekcji rozdziału (`#anchor` z `::::sekcja{#anchor …}`), w której hasło jest omawiane najpełniej. Każde hasło z rozdziału musi mieć sekcję; hasło spoza rozdziału dostaje najbliższą tematycznie sekcję.
2. Każde aktywne pytanie tematu ma 1–4 hasła i dokładnie jedno hasło główne (`pytania_glowne`). Cel: 100% pytań tematu przypisanych.
3. Identyfikatory haseł z prefiksem `bch-`. Przed nadaniem id sprawdź, czy hasło o tym id albo tej nazwie nie istnieje już w `content/biochemia/hasla/*/` (inne tematy). Jeśli istnieje, nie dubluj: użyj powiązania (`powiazane`) do istniejącego hasła i przypisz pytanie do niego tylko wtedy, gdy pasuje lepiej niż nowe hasło Twojego tematu. Równolegle pracują inni prowadzący nad BCH-04, 06, 16, 17, 18: nie twórz haseł, które oczywiście należą do ich tematu (np. witaminy w BCH-06, hem w BCH-18, nukleotydy w BCH-17, aminokwasy w BCH-16, DNA/RNA/białko w BCH-04); powiąż je, nawet jeśli celu jeszcze nie ma (to dopuszczalne ostrzeżenie).
4. Karty: zakres numerów `bch-NN-kXXX` tylko Twojego tematu.
5. Agenci: jeśli masz narzędzie Agent, uruchamiaj piszących równolegle (≤ 9 haseł na osobę) i recenzentów (inny agent niż piszący), dokładnie jak w ORKIESTRACJI. Jeśli nie masz, pracuj sekwencyjnie, recenzję robiąc w osobnym przebiegu z ponownym czytaniem źródła (jak w BCH-05), i napisz to w raporcie.
6. Zatwierdzasz skryptem `fabryka.py zatwierdz … --zrodlo "Kurs na LDEK, podręcznik biochemii, <TEMAT> (Lippincott PL)"`. Szkicem zostaje to, co każe ORKIESTRACJA.
7. Bramki końcowe: `fabryka.py waliduj` 0 błędów, `fabryka.py karty` 0 błędów, `npm run hasla:check -- --subject biochemia` bez błędów dla Twojego tematu.
8. Nie commituj, nie pushuj, nie zmieniaj nic poza `content/biochemia/hasla/<TEMAT>/`. Nie ruszaj rozdziału.

## Zasady treści (obowiązują zawsze)

- Rozdział jest bazą: nic z niego nie wypada, nic nie jest dopisywane do części podręcznikowej. Treść spoza rozdziału tylko w ramce POZA, z rzetelnym źródłem (praca, przegląd, podręcznik akademicki, towarzystwo naukowe).
- W treści publikowanej: zero meta o egzaminach, kluczach, wejściówkach, bazie pytań (poza ramką Pułapka, i tam też bez nazw sesji, lat, instytucji); zero słowa „kluczowy”; słowo „podręcznik” tylko o naszym podręczniku; bez nazwisk prowadzących, bez emoji.
- Polski, krótkie zdania.

## Co oddajesz (ostatnia wiadomość)

Krótko, w punktach: liczby (hasła, karty, zatwierdzone, szkice, pytania przypisane / wszystkie), najważniejsze poprawki recenzentów, otwarte sprawy, czy agenci byli niezależni, ile mniej więcej tokenów zużyłeś.
