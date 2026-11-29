# Zlecenie: lista haseł atlasu dla jednego rozdziału anatomii (Kurs na LDEK)

Robisz **listę** haseł (bez pisania treści haseł) dla rozdziału `{ROZDZIAL}`. Pracujesz tylko na plikach w `/home/claude/hasla/`. Niczego nie zapisujesz do bazy ani poza swoimi plikami wynikowymi.

## Wejście
- `{ROZDZIAL}.json`: `sekcje` (plan rozdziału: kotwica, tytuł, waga, podtematy) i `pytania` (id, temat, `st` = stara etykieta podtematu, treść, opcje, klucz `k`, `z` = zasada z wyjaśnienia).
- `repetytorium.txt`: *Anatomia człowieka. Repetytorium* (PZWL 2014), znaczniki stron `[s.N]` (strona PDF). To źródło główne. Szukaj w nim grepem.
- `hasla_innych.json`: istniejące hasła z przedmiotów klinicznych (`p` przedmiot, `s` slug, `n` nazwa) – kandydaci na odsyłacze.

## Czym jest hasło
Jedno pojęcie, które student wyszukuje i które da się opisać na jednej karcie: struktura (nerw, tętnica, otwór, dół, mięsień, kość), grupa struktur, jeśli występują jako całość (zwoje przywspółczulne głowy, trójkąty szyi), albo pojęcie (podział czynnościowy nerwów czaszkowych). Nie robimy haseł-faset („Nerw twarzowy — przebieg w pniu”): faseta to część hasła głównego. Nie robimy haseł za szerokich („Serce”, „Głowa”).

Skala orientacyjna: ok. 1 hasło na 3 pytania tematu, ale decyduje treść: struktura, o którą pytają 5 razy, to jedno hasło; ważna struktura bez pytań, bez której rozdział jest dziurawy, też dostaje hasło (oznacz `bez_pytan`). Dla rozdziałów: NER 40–55, CZA 35–45, NAC 25–32, SZY 25–35, TWJ 20–28.

## Zasady
- `id`: `ana-<slug>`, małe litery, `a-z0-9-`, bez polskich znaków, ≤ 60 znaków, nie w postaci id pytania. Przykłady: `ana-nerw-trojdzielny`, `ana-zwoj-skrzydlowo-podniebienny`, `ana-otwor-owalny`.
- `nazwa`: pełna polska nazwa anatomiczna (mianownictwo repetytorium), skrót rzymski dla nerwów czaszkowych w nawiasie („Nerw trójdzielny (V)”).
- `aliasy`: nazwy łacińskie z repetytorium, skróty, dawne nazwy (np. „n. V”, „nervus trigeminus”), eponimy jako aliasy.
- `typ`: jedna z: `struktura`, `pojecie`, `klasyfikacja`, `objaw`, `eponim`. Prawie wszystko to `struktura`.
- `sekcja`: kotwica sekcji z planu, w której hasło ma dom (omówione najpełniej). Każde hasło ma dokładnie jeden dom.
- **Dom w innym rozdziale anatomii**: jeśli struktura należy merytorycznie do innego rozdziału (np. n. językowy jako gałąź V3 → NER, nie TWJ; t. językowa → NAC), wpisz ją tylko do listy `odsylacze_wewnetrzne` z rozdziałem docelowym, nie jako hasło. Rozdziały: NER nerwy czaszkowe i zwoje; CZA czaszka, oczodół, ucho, nos; NAC tętnice i żyły głowy, szyi, mózgowia; SZY topografia szyi, krtań, gardło, tarczyca, mięśnie szyi; TWJ mięśnie twarzy i żucia, SSŻ, doły skroniowy/podskroniowy/zażuchwowy, jama ustna, język, ślinianki, zęby.
- **Odsyłacz do przedmiotu klinicznego**: gdy w `hasla_innych.json` jest hasło o tej samej strukturze, hasło anatomiczne jest kanoniczne (anatomia = budowa), a tamto jest kliniczne. Wpisz w `zob` slug i przedmiot.
- `pytania`: wszystkie id pytań, które dotykają hasła. `pytania_glowne`: pytania, dla których to hasło jest pojęciem głównym. **Każde pytanie rozdziału musi mieć dokładnie jedno hasło główne** (w tym rozdziale albo w `odsylacze_wewnetrzne`, jeśli jego pojęcie ma dom gdzie indziej).
- `czesto_pytane`: true, jeśli hasło jest główne dla ≥ 3 pytań.
- `strony_rep`: strony repetytorium, gdzie leży materiał (tylko dla piszących, nie trafia do studenta).
- `waga`: 3, 2 albo 1 według liczby pytań i znaczenia (3 = pytają regularnie).

## Wynik (dwa pliki)
1. `{ROZDZIAL}.lista.json`:
```json
{"rozdzial":"NER",
 "hasla":[{"id":"ana-...","nazwa":"...","aliasy":["..."],"typ":"struktura","sekcja":"trojdzielny","waga":3,
           "pytania":["ana-ner-001"],"pytania_glowne":["ana-ner-001"],"czesto_pytane":false,
           "strony_rep":"654-656","zob":[{"slug":"chs-...","przedmiot":"ldew-..."}],"bez_pytan":false}],
 "odsylacze_wewnetrzne":[{"pojecie":"...","rozdzial_docelowy":"NAC","pytania_glowne":["ana-..."]}],
 "uwagi":["..."]}
```
2. `{ROZDZIAL}.lista.md`: czytelna tabela dla człowieka (sekcja → hasła: id, nazwa, pytań głównych, waga, zob) i krótka lista uwag (np. pytania niejasne, podtematy, które scaliłeś, braki w repetytorium).

Na koniec uruchom kontrolę skryptem python: każde pytanie z `{ROZDZIAL}.json` ma dokładnie jedno hasło główne (w `hasla` albo `odsylacze_wewnetrzne`), id unikalne i zgodne ze wzorem, każda `sekcja` istnieje w planie, każda sekcja planu ma co najmniej jedno hasło. Popraw, aż przejdzie.

Odpowiedz krótko: liczba haseł, ile `bez_pytan`, ile odsyłaczy wewnętrznych i do klinicznych, wynik kontroli.
