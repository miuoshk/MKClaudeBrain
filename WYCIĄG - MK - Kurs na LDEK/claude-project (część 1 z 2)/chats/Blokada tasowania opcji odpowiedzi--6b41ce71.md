# Blokada tasowania opcji odpowiedzi

## Human

mamy zgłoszenie z dyskusją - odnosnie tasowania pytan tam gdzie jest prawidlowe a i b czy cos tsakiego - tam powinna wchodzic blokada. sprawdz i popraw

## Assistant

Sprawdzam zgłoszenie w bazie i logikę tasowania odpowiedzi, potem wrzucam blokadę.

_[Claude used ToolSearch]_

_[Claude used mcp__memory__memory_read]_

_[Claude used mcp__Supabase__list_projects]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Zgłoszenie dotyczy `bch-07-020`. Patrzę na pytanie.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Flaga `disable_option_shuffle` dla tego pytania = false. Sprawdzam, jak frontend decyduje o tasowaniu.

_[Claude used mcp__claude-code-remote__add_repo]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used mcp__claude-code-remote__register_repo_root]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Mam pełny obraz. Poza `bch-07-020` ten sam błąd dotyczy kilku innych pytań, w których meta-opcje są pisane małymi literami albo w nietypowej formie. Poprawiam detektor.

_[Claude used Bash]_

Dokładnie 7 pytań przechodzi na blokadę, zero fałszywych trafień. Dodaję test i sprawdzam typy.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Testy zielone (630/630), typy i lint czyste. Wypycham branch z PR, a dla tych 7 pytań od razu włączam flagę blokady w bazie, żeby poprawka działała jeszcze przed deployem.

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

Naprawione. Blokada tasowania działa już na produkcji, a poprawka w kodzie czeka w PR do zmerge'owania.

**Co było nie tak:** zgłoszenie dotyczyło pytania `bch-07-020` (reaktywne formy tlenu) z opcjami „Prawidłowe a i b” i „Prawidłowe a, b i c”. Po przetasowaniu te litery wskazywały na inne odpowiedzi, więc pytanie traciło sens. Blokada istniała, ale rozpoznawała odwołania do liter tylko pisane WIELKIMI (A–E). Przy małych literach („a i b”) uznawała, że to zwykła opcja, i tasowała.

**Co zrobiłem:**
- **Poprawka w kodzie** (PR #273, plik `combinatorialOptions.ts`). Blokada łapie teraz też:
  - małe litery, gdy obok jest słowo typu „prawidłowe/poprawne/prawdziwe” („Prawidłowe a i b”, „a, b i c są prawidłowe”, „poprawne a, c”),
  - listy liter z dopiskiem w nawiasie („b, c (Clostridium perfringens, …)”),
  - „A, B i C jednocześnie/razem” (wcześniej tylko „łącznie”).
- **Sprawdzenie na bazie:** puściłem starą i nową wersję na ~1000 pytaniach, w których opcje mają litery. Nowa blokada obejmuje dokładnie 7 pytań: `bch-07-020`, `bch-13-023`, `FARM-09-018`, `FARM-13-030`, `FARM-14-022`, `FARM-17-034`, `micro-exam-267`. Żadna dotychczasowa blokada nie wypadła i nie ma fałszywych trafień. Na przykład opcja „cytochromy a i a₃” dalej jest tasowana, bo to treść, a nie odwołanie do liter.
- **Działa od razu:** tym 7 pytaniom ustawiłem w bazie `disable_option_shuffle = true`, więc kolejność jest stała już teraz, przed deployem. Po merge'u kod będzie też sam łapał takie przypadki w nowych pytaniach.
- **Testy:** dodałem testy, które pilnują, żeby ten błąd nie wrócił. Wszystkie 630 testów przechodzi, sprawdzanie typów i lint też.

Do decyzji: pytania CEM typu „pierwsze zdanie prawdziwe, drugie fałszywe / oba zdania…” są dalej tasowane. Nie ma w nich odwołań do liter, więc nic się nie psuje, ale na egzaminie CEM ich kolejność jest zawsze taka sama. Jeśli chcesz, mogę je też zablokować.

Wpisu w dyskusji nie oznaczyłem jako obsłużonego, bo to zostawiam Tobie.

## Human

tak tak. dotyczy tylko sytuacji, gdy opcje wielokrotne nawiazuja do odpiwiedzi, a nie do integralnej czesci pytania

## Assistant

Czyli blokada tylko wtedy, gdy litery w opcji wskazują inne odpowiedzi. Gdy litery odnoszą się do listy w treści pytania, tasowanie jest w porządku, a pytania CEM „pierwsze zdanie / drugie zdanie” zostają bez blokady. Sprawdzam, które z moich 7 pytań to drugi przypadek.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Typy się zgadzają. Teraz sprawdzam na całej bazie, które pytania zmieniają zachowanie.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

Lint wyrzuca błędy w całym katalogu. Sprawdzam, czy któryś z nich pochodzi z moich zmian.

_[Claude used Bash]_

Te błędy lintu były już przed moimi zmianami (tyle samo przed i po), więc ich nie ruszam. Dopisuję commit do PR.

_[Claude used Bash]_

Blokada działa teraz według Twojej zasady: tasowanie jest blokowane tylko wtedy, gdy opcja wskazuje inne odpowiedzi. Gdy litery w opcjach odnoszą się do listy w treści pytania, opcje dalej się tasują. Dopisałem to do PR #273, więc zacznie działać po merge'u.

**Jak to teraz rozróżnia:**
- Detektor dostaje treść pytania. Jeśli w treści jest wyliczanka (np. „a - Moraxella…, b - Neisseria…” albo „A. sartany; B. metylodopa…”), to opcje typu „a, b, d” czy „A, C, E” są traktowane jako pozycje tej listy i mogą się tasować.
- Bez takiej listy te same zapisy („a i c”, „Prawidłowe a i b”) oznaczają odwołanie do odpowiedzi i blokują tasowanie.
- „Wszystkie wymienione” i ręczna flaga admina blokują tak jak wcześniej.
- Pytania CEM „pierwsze zdanie / drugie zdanie” zostają bez blokady.

**Zmiany w bazie pytań:**
- **Blokada:** 6 pytań z odwołaniami do odpowiedzi, w tym `bch-07-020` ze zgłoszenia. W bazie mają już ustawioną flagę blokady, więc dla nich działa to od teraz.
- **Odblokowane do tasowania:** 18 pytań z listą w treści (m.in. mikrobiologia micro-exam-408/515/551, mju-zal, FARM-03-099, FARM-06-078). Przejrzałem je wszystkie i w każdym litery wskazują pozycje listy z treści. Kod wcześniej blokował je niepotrzebnie.
- **Cofnięte:** `micro-exam-267`. Litery „b, c (Clostridium…)” zostały tam po liście, której w treści nie ma, i nie wskazują innych odpowiedzi, więc zdjąłem z tego pytania flagę.

Wszystkie 633 testy w tych modułach przechodzą, a sprawdzanie typów jest czyste. Lint pokazuje 2 błędy, ale były w tych plikach już przed moimi zmianami.

## Human

### ZGŁOSZENIE · Kurs na LDEK · v1 · pytanie

## Zgłoszenie
report_id: 4fc29458-e3c1-4c2a-9ba4-4490dc0ddde3
data: 2026-11-27 · zgłasza: Orzech
kategoria: Błąd w treści pytania
opis: Pytanie jest nie zrozumiałe, nie ma czasowników pomagających określić funkcje

## Pytanie
question_id: BIOCHEMLEK-k_weglowodany-STARE-1-475
przedmiot: Biochemia (biochemia)
temat: Metabolizm alkoholi (BCH-11)
typ: single_choice · aktywne: tak
źródło: BIOCHEM SUM lek kolokwium zbiorcze (węglowodany i enzymy) starsze bazy · kod: —

treść:
Które stwierdzenia dotyczące skutków działania etanolu są prawdziwe?

1) Przekształcenie mleczanu w pirogronian.
2) Kwasica ketonowa z powodu zahamowania lipogenezy i skierowania acetylo-CoA na szlak utleniania w procesie ketogenezy.
3) Stłuszczenie wątroby na skutek nadmiernej syntezy triacylogliceroli i VLDL.

warianty (* = klucz):
  a) tylko 1
  b) tylko 2
* c) tylko 3
  d) wszystkie wymienione
  e) 2 i 3
correct_option_id: c

wyjaśnienie (ma też explanation_blocks):
**Poprawna odpowiedź:** tylko 3

**Zasada:** Etanol → wysoki NADH/NAD⁺ → pirogronian w mleczan, mniej szczawiooctanu, więcej triacylogliceroli i ciał ketonowych.

Prawdziwe jest tylko stłuszczenie z nadmiernej syntezy triacylogliceroli; nadmiar NADH przesuwa pirogronian w mleczan, a ketoza alkoholowa wynika z braku szczawiooctanu, nie z zahamowania lipogenezy.

**1) mleczan → pirogronian — fałsz.** Wysoki iloraz NADH/NAD⁺ przesuwa reakcję dehydrogenazy mleczanowej w stronę mleczanu, więc rośnie iloraz mleczan/pirogronian. Etanol sprzyja redukcji pirogronianu do mleczanu.

**2) ketoza z zahamowania lipogenezy — fałsz.** Ketoza alkoholowa wynika z braku szczawiooctanu dla cyklu Krebsa, a lipogeneza pod wpływem etanolu rośnie, a nie słabnie. Acetylo-CoA idzie do ketogenezy, bo brakuje szczawiooctanu.

**3) stłuszczenie z nadmiernej syntezy triacylogliceroli — prawda.** Zahamowana β-oksydacja i nadmiar glicerolo-3-fosforanu sprzyjają estryfikacji kwasów tłuszczowych, a VLDL nie nadążają z wywozem tłuszczu.

> **Co łatwo pomylić:** W zdaniu o skutku etanolu oceniaj osobno skutek i mechanizm; prawdziwa ketoza z fałszywą przyczyną czyni całe zdanie fałszywym.

**Pozostałe odpowiedzi**

- *tylko 1* — Zawiera fałsz: 1) mleczan → pirogronian. Pomija: 3) stłuszczenie z nadmiernej syntezy triacylogliceroli.
- *tylko 2* — Zawiera fałsz: 2) ketoza z zahamowania lipogenezy. Pomija: 3) stłuszczenie z nadmiernej syntezy triacylogliceroli.
- *wszystkie wymienione* — Zawiera fałsz: 1) mleczan → pirogronian; 2) ketoza z zahamowania lipogenezy.
- *2 i 3* — Zawiera fałsz: 2) ketoza z zahamowania lipogenezy.

## Inne otwarte zgłoszenia tego pytania
brak

Zadanie: oceń zgłoszenie (zasadne / częściowo / niezasadne) na podstawie źródeł, zaproponuj poprawkę i przygotuj SQL zgodny z konwencjami projektu oraz krótką odpowiedź dla studenta.

## Assistant

_[Claude used mcp__memory__memory_read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

## Ocena: zgłoszenie częściowo zasadne

**Klucz c (tylko 3) jest poprawny.** Zgadza się z naszym podręcznikiem BCH-11, opartym na Lippincotcie, Bańkowskim i Harperze:
- **Zdanie 1 jest fałszywe.** Etanol podnosi iloraz NADH/NAD⁺, a wtedy pirogronian przechodzi w mleczan, a nie odwrotnie.
- **Zdanie 2 jest fałszywe.** Kwasica ketonowa rzeczywiście występuje, ale przyczyna jest inna: brakuje szczawiooctanu, a lipogeneza pod wpływem etanolu rośnie, a nie słabnie.
- **Zdanie 3 jest prawdziwe.** Etanol zwiększa syntezę triacylogliceroli. Bańkowski podaje też wzrost VLDL w osoczu, więc „nadmierna synteza VLDL” też jest prawdą.

**Student ma rację co do formy pytania.** Zdania to same rzeczowniki, bez czasownika. Najbardziej mylące jest zdanie 1. „Przekształcenie mleczanu w pirogronian” jako „skutek działania etanolu” można zrozumieć na dwa sposoby: że etanol ten proces nasila albo że na niego wpływa (np. go hamuje). Od tego zależy, czy zdanie jest prawdziwe.

**Poprawka:** do każdego zdania dodaję podmiot „Etanol” i czasownik. Treść, układ zestawów i klucz zostają bez zmian, bo to pytanie z banku katedry, a zasada jest taka, żeby jego merytoryki nie przerabiać.

Dodatkowo poprawiam uzasadnienie zdania 3. Dotąd mówiło, że „VLDL nie nadążają z wywozem tłuszczu”, co na pierwszy rzut oka kłóci się z „nadmierną syntezą VLDL” w zdaniu. Nowe brzmienie tłumaczy, że synteza VLDL rośnie, ale wydzielanie nie nadąża.

Puściłem poprawkę na próbę w transakcji z ROLLBACK. Wyjaśnienie generuje się z niej poprawnie, a w bazie nic się nie zmieniło.

## SQL

```sql
-- Zgłoszenie 4fc29458: doprecyzowanie zdań (podmiot + czasownik), klucz bez zmian.
-- explanation renderuje się z explanation_blocks automatycznie (trigger).
UPDATE questions SET
  text = $T$Które stwierdzenia dotyczące skutków działania etanolu są prawdziwe?

1) Etanol nasila przekształcanie mleczanu w pirogronian.
2) Etanol wywołuje kwasicę ketonową, ponieważ hamuje lipogenezę i kieruje acetylo-CoA na szlak utleniania w procesie ketogenezy.
3) Etanol wywołuje stłuszczenie wątroby na skutek nadmiernej syntezy triacylogliceroli i VLDL.$T$,
  explanation_blocks = jsonb_set(jsonb_set(jsonb_set(jsonb_set(explanation_blocks,
    '{statements,0,text}', to_jsonb('Etanol nasila przekształcanie mleczanu w pirogronian.'::text)),
    '{statements,1,text}', to_jsonb('Etanol wywołuje kwasicę ketonową, ponieważ hamuje lipogenezę i kieruje acetylo-CoA na szlak utleniania w procesie ketogenezy.'::text)),
    '{statements,2,text}', to_jsonb('Etanol wywołuje stłuszczenie wątroby na skutek nadmiernej syntezy triacylogliceroli i VLDL.'::text)),
    '{statements,2,rationale}', to_jsonb('Zahamowana β-oksydacja i nadmiar glicerolo-3-fosforanu nasilają estryfikację kwasów tłuszczowych do triacylogliceroli. Wątroba zwiększa syntezę VLDL, ale ich wydzielanie nie nadąża, więc tłuszcz gromadzi się w hepatocytach.'::text))
WHERE id = 'BIOCHEMLEK-k_weglowodany-STARE-1-475'
  AND explanation_blocks->'statements'->0->>'id' = 's1'
  AND explanation_blocks->'statements'->2->>'id' = 's3';
```

`question_count` nie trzeba aktualizować, bo to zwykły UPDATE, bez dodawania pytań.

## Odpowiedź dla studenta

> Dzięki, masz rację, że zdania były zapisane zbyt skrótowo. Zwłaszcza w pierwszym nie było jasne, czy chodzi o to, że etanol ten proces nasila, czy tylko na niego wpływa. Dopisaliśmy do każdego zdania podmiot i czasownik („Etanol nasila…”, „Etanol wywołuje…”). Klucz się nie zmienia, prawdziwe jest tylko zdanie 3. Etanol podnosi iloraz NADH/NAD⁺, więc pirogronian przechodzi w mleczan, a nie odwrotnie. Kwasica ketonowa wynika z braku szczawiooctanu, a nie z zahamowania lipogenezy, która pod wpływem etanolu rośnie. Przy okazji doprecyzowaliśmy też wyjaśnienie do zdania o VLDL.

Mogę puścić ten SQL od razu na bazę i oznaczyć zgłoszenie jako rozwiązane, jeśli dasz znać.

## Human

super. zmien i wyslij mu odpowiedz. zamknij ticket

## Assistant

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Pytanie poprawione. Sprawdzam, jak aplikacja wysyła odpowiedź do studenta, żeby zamknięcie ticketu bezpośrednio w bazie niczego nie pominęło.

_[Claude used Bash]_

_[Claude used Bash]_

Aplikacja przy rozwiązywaniu też tylko aktualizuje wiersz zgłoszenia, a student dostaje powiadomienie w aplikacji na podstawie tego wpisu. Zamknięcie ticketu w bazie działa więc tak samo.

_[Claude used mcp__Supabase__execute_sql]_

Pytanie jest poprawione na produkcji, ticket zamknięty, a odpowiedź poszła do studenta:

- **Pytanie `BIOCHEMLEK-k_weglowodany-STARE-1-475`:** wszystkie trzy zdania zaczynają się teraz od „Etanol nasila…” albo „Etanol wywołuje…”. Klucz c zostaje. Wyjaśnienie zaktualizowało się automatycznie, łącznie z nowym uzasadnieniem do zdania o VLDL.
- **Zgłoszenie `4fc29458`:** ma status `resolved` i odpowiedź dla studenta, w takim brzmieniu, jakie proponowałem wcześniej. Orzech zobaczy ją w powiadomieniach w aplikacji, tak samo jak przy zamknięciu z panelu admina.
