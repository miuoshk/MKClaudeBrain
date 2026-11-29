# Brief: lista haseł tematu {{TEMAT}} ({{TYTUL_TEMATU}})

Zadanie: przeczytaj rozdział i zbuduj listę wszystkich haseł, które z niego powstaną. Haseł jeszcze nie piszesz. Wynik zapisz jako `{{KATALOG}}/_lista.md`. Nie zadawaj pytań.

## Źródła

1. Tekst rozdziału: {{JAK_ODCZYTAC_ZRODLO}} ({{ZRODLO_OPIS}}, s. {{STRONY}}). Jeśli nie możesz go odczytać, przerwij.
2. `{{KATALOG}}/_pytania.json` i wyciąg pytań tematu: {{WYCIAG_PYTAN_SCIEZKA}}.
3. `{{FABRYKA}}/KONTRAKT.md` (identyfikatory, typy) i przykład `{{FABRYKA}}/wzory/PER-05-lista-hasel.md`.

## Jak budować listę

- Idź akapit po akapicie. Każde pojęcie, wskaźnik, klasyfikacja, objaw, narzędzie, badanie, zabieg, materiał i eponim dostaje wiersz. Rozdział jest pokryty, gdy każdy akapit ma co najmniej jedno hasło.
- Identyfikator: `{{PREFIKS}}-<slug>`, małe litery, cyfry i łączniki, do 60 znaków, bez polskich znaków. Nie może wyglądać jak identyfikator pytania ani karty.
- Typ z listy zamkniętej w KONTRAKCIE.
- Aliasy: skróty, nazwy angielskie, eponimy z tekstu.
- Wskaźniki, pomiary, klasyfikacje i eponimy zawsze osobno. Sąsiednie akapity czysto opisowe wolno scalić; zaznacz to w uwadze.
- Kolumna „Uwaga": miejsca, gdzie podręcznik jest niejasny, sprzeczny albo odsyła do ryciny, której w tekście nie ma.

## Hasła spoza podręcznika

Osobna tabela. Trafiają tu pojęcia, których rozdział nie opisuje, a które:
- padają w pytaniach tematu, także jako błędne odpowiedzi,
- są standardowymi klasyfikacjami albo wskaźnikami tego działu, o które student będzie pytał wyszukiwarkę.
Przy każdym podaj, skąd o nim wiesz (pytanie, piśmiennictwo). Nie wymyślaj haseł na zapas.

## Pytania

- Przypisz każde pytanie tematu do 1–4 haseł. Jedno z nich oznacz jako główne.
- `B: tak` dla hasła, którego pojęcie występuje w pytaniu z `cem: true`.
- Wypisz pytania, których nie da się przypisać do żadnego hasła.

## Podział na grupy

- Najwyżej 9 haseł w grupie, sąsiednie strony razem, hasła spoza podręcznika w osobnej grupie.
- Każda grupa dostaje zakres 10 numerów kart: grupa 1 `k010–k019`, grupa 2 `k020–k029` i tak dalej.

## Układ pliku `_lista.md`

1. Nagłówek ze źródłem i stronami.
2. Tabela A „Hasła z podręcznika": nr | id | hasło | aliasy | typ | s. | B | pytania (główne pogrubione) | grupa | uwaga.
3. Tabela B „Hasła spoza podręcznika": te same kolumny plus źródło wiedzy o haśle.
4. Lista usuniętych rycin z podpisami i hasłem, którego dotyczą.
5. Pytania bez hasła.
6. Decyzje do podjęcia przez prowadzącego (scalenia, tabele z błędami).
