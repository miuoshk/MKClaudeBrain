# Brief: pisanie haseł tematu {{TEMAT}} ({{TYTUL_TEMATU}})

<!-- Prowadzący: wypełnij pola {{...}}, sekcje 5 i 6, i zapisz jako {{KATALOG}}/_brief-pisanie.md -->

Piszesz hasła encyklopedyczne dla studentów stomatologii uczących się do egzaminu. Każde hasło to jeden plik Markdown z frontmatterem plus opcjonalny plik kart. Źródłem jest podręcznik: {{ZRODLO_OPIS}} (s. {{STRONY}}). Zasada nadrzędna: nic z podręcznika nie pomijamy i niczego nie zmyślamy.

## 1. Co przeczytać najpierw (w tej kolejności)

1. `{{FABRYKA}}/KONTRAKT.md` (format, pola, relacje).
2. Wzory w `{{FABRYKA}}/wzory/`:
   - `per-bop.md` (pełne hasło), `per-sonda-who.md` (średnie), `per-szczelina-dziaslowa.md` (krótkie), `per-gi.md` (hasło spoza podręcznika),
   - `per-bop.karty.jsonl`, `per-sonda-who.karty.jsonl` (karty).
3. `{{KATALOG}}/_lista.md` (lista haseł tematu ze stronami i uwagami).
4. Tekst rozdziału: {{JAK_ODCZYTAC_ZRODLO}}. Znaczniki `[s.NN]` to numery stron. Ryciny są usunięte. Jeśli nie możesz odczytać tekstu, przerwij i zgłoś to w raporcie; nie pisz haseł z pamięci.

## 2. Zasady treści

- Język polski, 2. osoba tam, gdzie zwracasz się do czytelnika, krótkie zdania, fachowe nazewnictwo. Bez lania wody, bez zwrotów typu „warto zauważyć", bez konstrukcji „to nie X, to Y", bez myślników wtrąceń. Wyliczenia zawsze w punktach albo tabeli.
- Część podręcznikowa: każda liczba, próg, definicja i strona muszą dać się wskazać w tekście rozdziału. Przy sekcji albo tabeli podaj stronę w formie `(s. 54)`.
- Niczego nie dopowiadasz do części podręcznikowej: żadnych „czyli…", uogólnień ani przykładów, których w tekście nie ma. Jeśli zdanie podręcznika jest niejednoznaczne, oddaj je wiernie i opisz niejednoznaczność w „Uwagach redakcyjnych".
- Wszystko spoza rozdziału idzie do ramki `> [!POZA] Poza podręcznikiem` i musi mieć rzetelne źródło: pracę naukową, przegląd, podręcznik akademicki, dokument towarzystwa naukowego albo producenta. Wikipedia, slajdy i czasopisma branżowe nie wystarczają jako jedyne źródło. W „Uwagach redakcyjnych" napisz, co w jakim źródle sprawdziłeś. Czego nie potwierdzisz, tego nie piszesz.
- Gdy podręcznik rozmija się z piśmiennictwem, treść główna jest podręcznikowa, a rozbieżność opisujesz w ramce POZA.
- Ramki: `[!ZAPAMIETAJ]` obowiązkowa jako pierwsza (1–2 zdania, sedno), `[!PULAPKA]`, `[!SPRAWDZ]` i `[!ODPOWIEDZ]` obowiązkowe; `[!LANCUCH]` (przyczyna → skutek) i `[!ANALOGIA]` tylko tam, gdzie realnie pomagają. Łańcuch i analogia to warstwa redakcyjna: nie wprowadzają liczb ani faktów spoza źródła, a w „Uwagach redakcyjnych" zaznaczasz, że to Twoje objaśnienie.
- Pułapki bierz z wyjaśnień pytań (sekcja 5) i z miejsc, gdzie tekst łatwo pomylić.
- Długość dopasuj do materiału. Hasło z jednego akapitu podręcznika ma być krótkie. Nie dopisuj treści, żeby hasło wyglądało poważniej.
- Nie podawaj nazwisk prowadzących, nazw sesji egzaminacyjnych, lat egzaminów ani skrótu instytucji egzaminującej. Słowa „egzamin" i „pytanie egzaminacyjne" są w porządku.
- Bez emoji.

## 3. Frontmatter (dokładnie te pola, w tej kolejności)

```
---
id: {{PREFIKS}}-...
nazwa: "..."
aliasy: [..., ...]
przedmiot: {{PRZEDMIOT}}
temat: {{TEMAT}}
typ: wskaznik | pomiar | klasyfikacja | objaw | struktura | pojecie | narzedzie | badanie | algorytm | jednostka | zabieg | material | lek | eponim
B: false
strony: "54"
poza_podrecznikiem: false
powiazane:
  - { id: {{PREFIKS}}-..., relacja: roznicuj | para | leczenie | powiklanie | klasyfikacja | czesc | zob, opis: "krótko, po co ten link" }
pytania: [id, id]
pytania_glowne: [id]
karty: [{{TEMAT_MALE}}-kNNN]
status: szkic
wersja: "0.1"
---
```

- `id` i nazwa pliku: dokładnie jak w przydziale. Nie zmieniaj identyfikatorów.
- `aliasy`: skróty, nazwy angielskie i eponimy, po których student będzie szukał. Alias z przecinkiem zapisz w cudzysłowie (`"0,25 N"`). Nie dawaj aliasu, który nazywa inne pojęcie.
- `B`, `pytania`, `pytania_glowne`: dokładnie według przydziału. Puste listy zapisuj jako `[]`.
- `strony`: tylko strony fragmentu, o którym jest hasło. Odsyłacze do innych stron stoją w treści.
- `powiazane`: wyłącznie identyfikatory z sekcji 6. Nie linkuj hasła do samego siebie.
- Hasło w całości spoza podręcznika: `poza_podrecznikiem: true`, `strony: ""`, zaraz po ramce ZAPAMIETAJ ramka POZA z jednym zdaniem, czego rozdział nie opisuje i skąd pochodzi treść. Każda skala i każde kryterium mają co najmniej dwa niezależne źródła; rozbieżne wersje opisz obie i wskaż oryginalną.
- `status: szkic`. Zatwierdza prowadzący.
- Po treści dwie sekcje: `## Źródła` (podręcznik ze stronami oraz prace, których dane bibliograficzne widziałeś) i `## Uwagi redakcyjne (nie do publikacji)` (co jest z tekstu, co jest Twoim objaśnieniem, czego nie było w rozdziale, jakie ryciny są usunięte, co w jakim źródle sprawdziłeś).

## 4. Karty

- Plik `<id>.karty.jsonl`, jedna karta w wierszu, pola: `id`, `blok` ("{{TEMAT}}"), `temat` ("{{TEMAT}}"), `typ` (formatka | wymien | lancuch | porownanie), `czestosc` ("B" albo ""), `przod`, `tyl` (lista krótkich punktów), `kluczowe` (lista grup; grupa to lista równoważnych fraz), `strony`.
- Identyfikatory kart tylko z Twojego zakresu.
- Co najmniej jedna karta na hasło, które ma coś do zapamiętania. Hasło czysto opisowe może nie mieć karty; wtedy `karty: []`.
- Frazy w `kluczowe` pisz małymi literami bez polskich znaków (rdzenie słów, np. `zbledni`). Liczby jako `0,25` albo `10-15`. Każda grupa musi trafiać w `tyl` i nie może występować w `przod`. Unikaj grup, które trafi dowolna odpowiedź.
- `czestosc: "B"` tylko dla kart hasła z `B: true`.
- Każdą kartę wpisz do pola `karty` swojego hasła. Kartę porównawczą może wskazać kilka haseł.
- Sprawdź karty i popraw, aż wynik będzie „z błędami 0":
  `python3 {{FABRYKA}}/skrypty/fabryka.py karty <pliki .karty.jsonl>`

## 5. Pytania z banku (do pułapek i do pola `pytania`)

{{WYCIAG_PYTAN}}

## 6. Wszystkie identyfikatory haseł tematu (tylko do nich wolno linkować)

{{LISTA_ID}}

## 7. Czego nie robisz

- Nie zmieniasz ani nie usuwasz istniejących plików. Tworzysz tylko pliki swoich haseł w `{{KATALOG}}`.
- Nie zapisujesz niczego do bazy danych ani na Dysk.
- Nie piszesz haseł spoza swojego przydziału.
- Nie obchodzisz blokad stron (podmiana nagłówków, captcha). Szukasz otwartej kopii albo innego źródła.

## 8. Raport końcowy (krótko)

- lista utworzonych plików,
- dla każdego hasła: strony, liczba kart, wynik sprawdzarki,
- **słabe miejsca**: fakty z jednego źródła, źródła słabszej jakości, prace, których nie widziałeś w pełnym tekście,
- miejsca, w których podręcznik jest niejasny albo sprzeczny,
- odstępstwa od przydziału.
