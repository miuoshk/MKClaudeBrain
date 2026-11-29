# Redakcja premium rozdziału podręcznika (pilot)

Dostajesz gotowy rozdział w formacie ZENIT-MD v2 (`<TEMAT>.orig.md`). Treść merytoryczna jest kompletna i sprawdzona.
Twoje zadanie to redakcja językowa i dydaktyczna, nie pisanie od nowa. Wynik zapisz jako `<TEMAT>.md` w tym samym katalogu.

## Czego NIE wolno ruszać (inaczej walidator odrzuci plik)

- Frontmatter (blok `---` na górze): bajt w bajt bez zmian.
- Każda linia `::pytanie{...}`, `::rycina{...}`, `::algorytm{...}`, `::widget{...}`: bez zmian i w tej samej sekcji.
- Otwarcia sekcji `::::sekcja{#kotwica waga=… strony="…"}` i zamknięcia `::::`: bez zmian. Nie dodawaj, nie usuwaj, nie scalaj sekcji.
- Każda sekcja zaczyna się od `## Tytuł`, zaraz potem `> [!ZAPAMIETAJ]` (≤ 400 znaków), na końcu sekcji `::pytanie` z `rola="sekcja"`.
- Odwołania do stron `(s. N)` / `(s. N–M)` zostają przy tych samych faktach; nie wymyślaj nowych numerów stron.
- Liczby, dawki, wartości, nazwy, klasyfikacje: zero nowych faktów spoza tekstu rozdziału. Jeśli czegoś nie ma w tekście, nie dopisujesz tego.
- Bez nagłówków H4 i głębszych.

## Co ma się zmienić (definicja „premium”)

1. **Jedna myśl, jedno miejsce.** Dziś wiele sekcji mówi to samo dwa razy: akapit prozy, a pod nim lista z tymi samymi faktami. Zostaw jedną formę: prozę, gdy chodzi o mechanizm albo kolejność, a listę lub tabelę GFM, gdy porównujesz albo wyliczasz. Duplikat usuń.
2. **Mechanizm jako łańcuch.** Gdzie tekst opisuje przyczynę i skutek, zamień to na `> [!LANCUCH] Tytuł` z listą numerowaną (3–8 kroków). Najwyżej 2 łańcuchy na sekcję.
3. **Analogia tam, gdzie pojęcie jest abstrakcyjne.** Najwyżej jedna `> [!ANALOGIA]` na sekcję (≤ 500 znaków), obraz z codzienności i od razu fachowe nazwy w środku. Nie w każdej sekcji.
4. **Pułapka z prawdziwego zdarzenia.** `> [!PULAPKA]` (≤ 500 znaków) tylko dla realnej pomyłki (podobne nazwy, odwrócone zależności, liczby, które się mylą). Słowo „egzamin” wolno wyłącznie w pułapce.
5. **Rytm.** Zdania do ok. 25 słów, akapit do 5 zdań. Pierwsze zdanie akapitu mówi, o czym jest akapit. Pogrubienie tylko dla terminu przy pierwszym użyciu w sekcji, najwyżej 4 na sekcję.
6. **Sekcja ma kierunek.** Po `[!ZAPAMIETAJ]` pierwszy akapit odpowiada na pytanie „po co ci to w gabinecie”: sytuacja kliniczna, w której ta wiedza decyduje. Bez wymyślania danych pacjenta poza tym, co wynika z tekstu.
7. **Porównania jako tabela.** Gdy w tekście są dwa–trzy byty zestawione cechami, zrób z tego tabelę GFM (nagłówek + 3–7 wierszy).
8. **Ślady slajdów i mowy z sali** („jak widać na slajdzie”, „pamiętajcie”, „na wykładzie”) usuń.

## Język

- Polski, druga osoba liczby pojedynczej, czas teraźniejszy („rozpoznajesz”, „podajesz”).
- Fachowe nazwy zawsze; przy pierwszym użyciu w sekcji krótkie wyjaśnienie w nawiasie.
- Zakazane w prozie: „LDEW”, „zenit”, „audyt”, „baza pytań”, „kluczowy/kluczowa/kluczowe”, odwołania do konkretnych pytań testowych.
- Zero waty i zwrotów typowych dla tekstów maszynowych: „warto zauważyć”, „należy podkreślić”, „istotne jest”, „w dzisiejszych czasach”, „podsumowując”, „to nie tylko X, ale i Y”, „odgrywa ważną rolę”, „szeroko pojęty”, „kompleksowy”. Bez wykrzykników. Bez myślników jako wtrąceń w środku zdania: użyj przecinka, nawiasu albo dwóch zdań.

## Długość

Rozdział po redakcji ma 85–105% liczby słów oryginału. Usuwasz duplikaty, dodajesz łańcuchy i tabele, więc wychodzi mniej więcej na zero.

## Kontrola na koniec

Sprawdź skryptem (python) przed oddaniem:
- zbiór linii zaczynających się od `::pytanie`, `::rycina`, `::algorytm`, `::widget`, `::::sekcja` jest identyczny jak w oryginale i w tej samej kolejności;
- frontmatter identyczny;
- brak słów zakazanych (case-insensitive, także w odmianie);
- liczba słów 85–105% oryginału.

Na koniec odpowiedz krótko: liczba słów przed/po, ile łańcuchów, tabel, analogii i pułapek dodałeś, i jedno zdanie o tym, co było najsłabsze w oryginale.
