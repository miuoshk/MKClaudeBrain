# Fabryka haseł: instrukcja dla prowadzącego (orkiestratora)

Jesteś prowadzącym. Twoim zadaniem jest przeprowadzić jeden temat (jeden rozdział podręcznika) od tekstu źródłowego do zatwierdzonych haseł z kartami. Piszą i sprawdzają agenci; Ty przygotowujesz zlecenia, pilnujesz bramek i zatwierdzasz. Ta instrukcja powstała po przejściu tematu PER-05 (58 haseł, 73 karty) i zawiera to, co tam zadziałało i co się wyłożyło.

Oznaczenia: `{{FABRYKA}}` to ścieżka do tego folderu, `{{KATALOG}}` to folder tematu z hasłami.

## 0. Warunki wstępne

Sprawdź przed startem. Jeśli któregoś brakuje, powiedz to właścicielowi i nie zaczynaj.

- **Tekst źródłowy rozdziału ze znacznikami stron** (`[s.NN]`), czytelny w całości. Sam PDF nie wystarcza: fabryka wymaga transkrypcji txt. Wykaz gotowych transkrypcji: `zrodla.md`.
- **Odczyt banku pytań** (Supabase, tylko SELECT) albo gotowy plik `_pytania.json` i wyciąg wyjaśnień.
- **Wyszukiwarka** (do treści spoza podręcznika).
- **Narzędzie do uruchamiania agentów.** Bez niego pracuj sekwencyjnie, ale recenzję każdej partii rób w osobnym przebiegu, w którym czytasz źródło od nowa i nie polegasz na tym, co pamiętasz z pisania.
- **Python 3.** Repo aplikacji nie jest potrzebne: `skrypty/fabryka.py` ma wierny port sprawdzarki odpowiedzi (zgodność z `matchAnswer.ts` sprawdzona na 730 przypadkach). Jeśli repo jest pod ręką, użyj dodatkowo `skrypty/sprawdz_karty.ts`.

## 1. Przygotowanie

1. Załóż `{{KATALOG}}` (np. `content/periodontologia/hasla/PER-08/`).
2. Przeczytaj `KONTRAKT.md` i cztery wzory w `wzory/`.
3. Przeczytaj rozdział w całości. Zanotuj, które ryciny są w txt usunięte.
4. Pobierz pytania tematu zapytaniami z `sql/pytania.sql`:
   - pierwsze zapytanie zapisz jako `{{KATALOG}}/_pytania.json`,
   - z drugiego zrób wyciąg „Pytania z banku" do briefu piszących: po 1–3 zdania na pytanie (sedno i pułapka), bez kopiowania całych wyjaśnień.

## 2. Lista haseł (`_lista.md`)

Robisz ją sam albo zlecasz agentowi z `briefy/1-lista.md`. To najważniejszy krok: czego nie ma na liście, tego nie będzie w atlasie.

- Idź akapit po akapicie. Każde pojęcie, wskaźnik, klasyfikacja, objaw, narzędzie, badanie i eponim dostaje wiersz: `id`, nazwa, aliasy, typ, strony, uwaga.
- Osobna tabela na **hasła spoza podręcznika**: pojęcia, które padają w pytaniach (także jako błędne odpowiedzi) albo są standardem przedmiotu, a rozdział ich nie opisuje.
- Przypisz każde pytanie do 1–4 haseł i wskaż **jedno hasło główne**.
- `B: true` dostaje hasło, którego pojęcie występuje w pytaniu pochodzenia egzaminacyjnego (`cem: true`).
- Ziarnistość: wskaźniki, pomiary, klasyfikacje i eponimy zawsze osobno. Sąsiednie akapity czysto opisowe wolno scalić w jedno hasło; wchłonięty identyfikator zapisz w polu `zastepuje`.
- Tabela z błędami w podręczniku nie dostaje własnego hasła. Przytacza ją dosłownie hasło nadrzędne, a błędy opisuje ramka POZA.
- Podziel hasła na grupy dla piszących: najwyżej 9 haseł na osobę, sąsiednie strony razem, hasła spoza podręcznika w osobnej grupie. Każda grupa dostaje własny zakres 10 numerów kart (`k030–k039`, `k040–k049`…).

## 3. Pisanie

- Wypełnij `briefy/2-pisanie.md` (źródło, wzory, wyciąg pytań, pełna lista identyfikatorów tematu) i zapisz jako `{{KATALOG}}/_brief-pisanie.md`.
- Uruchom piszących **równolegle**, każdego ze zleceniem według wzoru:

```
Przeczytaj w całości brief <ścieżka> i wykonaj go dla poniższego przydziału. Brief jest wiążący.
PRZYDZIAŁ: grupa N, <liczba> haseł ze stron <zakres>. Zakres identyfikatorów kart: <od> do <do>.
1. `<id>` – „<nazwa>", typ <typ>, s. <strony>. B: <true|false>. pytania [<...>], pytania_glowne [<...>]. <co ma zawierać, pułapki z listy>
...
Na końcu uruchom sprawdzarkę kart i oddaj raport według briefu.
```

- Jeśli właściciela nie ma przy komputerze, dopisz: „Nikt nie zatwierdzi okienek zgody. Gdy pobranie strony utknie, użyj wyszukiwarki albo innego źródła. Nie zadawaj pytań."
- Piszący zapisują hasła ze `status: szkic`. Nie zatwierdzają.

## 4. Weryfikacja

- Każdą grupę sprawdza **inny agent niż ten, który ją pisał**, z `briefy/3-weryfikacja.md`.
- Do zlecenia dołącz: listę plików z oczekiwanymi wartościami `strony`, `B`, `pytania`, `pytania_glowne` oraz **słabe miejsca, które piszący sam zgłosił w raporcie** (źródła z Wikipedii, slajdów, czasopism branżowych, fakty z jednego źródła, zdania niejednoznaczne w podręczniku). Recenzent ma je potraktować surowo.
- Recenzent poprawia bezpośrednio w plikach i zapisuje raport `{{KATALOG}}/_weryfikacja-GN.md`.
- Recenzent startuje, gdy tylko jego grupa jest gotowa; nie czekaj na wszystkich piszących.

## 5. Audyt pokrycia

- Jeden agent z `briefy/4-audyt-pokrycia.md`, uruchomiony po zakończeniu pisania. Niczego nie poprawia, zapisuje `{{KATALOG}}/_audyt-pokrycia.md`.
- Braki z audytu dopisujesz sam albo odsyłasz do recenzenta. Informacja obecna tylko w „Uwagach redakcyjnych" liczy się jako brak.

## 6. Bramki

```
python3 {{FABRYKA}}/skrypty/fabryka.py waliduj {{KATALOG}} --strony <od>-<do>
python3 {{FABRYKA}}/skrypty/fabryka.py karty   {{KATALOG}}
```

- Zero błędów jest warunkiem dalszej pracy.
- Każde ostrzeżenie rozstrzygnij świadomie. Typowe: znacznik `B` niezgodny z pytaniami (popraw), powiązanie do hasła z innego tematu (zostaw, jeśli cel powstanie), zdublowany alias (zostaw tylko przy prawdziwej kolizji skrótu).

## 7. Zatwierdzenie

Zatwierdzasz Ty, na podstawie podręcznika. Zanim uruchomisz skrypt:

- przeczytaj raporty recenzentów, zwłaszcza sekcje „do decyzji",
- przeczytaj w całości co najmniej dwa hasła z każdej grupy i porównaj liczby z tekstem rozdziału,
- ustal, które hasła zostają szkicem.

Szkicem zostaje hasło, które:
- opiera się na rycinie, której nie ma w txt,
- ma w części publikowanej fakt spoza podręcznika bez rzetelnego źródła,
- ma nierozstrzygniętą uwagę recenzenta dotyczącą treści.

```
python3 {{FABRYKA}}/skrypty/fabryka.py zatwierdz {{KATALOG}} --strony <od>-<do> --zrodlo "<podręcznik, rozdz. N>" --pomin <id,id>
python3 {{FABRYKA}}/skrypty/fabryka.py stan {{KATALOG}}
```

Zatwierdzenie znaczy: „zgodne z podręcznikiem i ze sprawdzonym piśmiennictwem". Nie jest opinią klinicysty i tak to opisuj.

## 8. Raport i oddanie

- Napisz `{{KATALOG}}/_raport.md`: wynik w liczbach, jak powstało, co wykryły recenzje, kontrola końcowa, otwarte sprawy, co dalej.
- Pliki zapisz tam, gdzie wskazał właściciel. Niczego nie kasuj. Jeśli powłoka na jego komputerze nie pozwala nadpisywać plików, użyj `fabryka.py paczka` i `fabryka.py rozpakuj` (nadpisuje w miejscu i sprawdza zgodność).
- W odpowiedzi do właściciela: liczby, najważniejsze poprawki recenzentów, otwarte sprawy, lista plików. Bez opisu kroków.

## Zasady, których pilnujesz przez cały czas

- **Podręcznik jest bazą.** Nic z rozdziału nie wypada i nic nie jest dopisywane „od siebie" do części podręcznikowej.
- **Treść spoza podręcznika** stoi w ramce POZA i ma rzetelne źródło: pracę naukową, przegląd, podręcznik akademicki, dokument towarzystwa naukowego albo producenta. Wikipedia, slajdy i czasopisma branżowe nie wystarczają jako jedyne źródło. W hasłach w całości spoza podręcznika każda skala ma co najmniej dwa niezależne źródła.
- **Konflikt podręcznika z piśmiennictwem:** treść główna jest podręcznikowa, bo tak pyta egzamin. Rozbieżność opisuje ramka POZA.
- **Łańcuch i analogia** to warstwa redakcyjna. Nie wprowadzają liczb ani faktów spoza źródła i są oznaczone w „Uwagach redakcyjnych".
- **W treści publikowanej** nie ma nazwisk prowadzących, nazw sesji ani lat egzaminów, skrótu instytucji egzaminującej, emoji. Słowo „egzamin" jest w porządku.
- **Pole `strony`** wskazuje strony fragmentu, o którym jest hasło. Odsyłacze do innych stron stoją w treści jako `(s. N)`.
- **Aliasy** zawierające przecinek zapisuj w cudzysłowie. Nie dawaj hasłu aliasu, który nazywa inne pojęcie.
- **Sieć:** nie obchodź blokad wydawców (podmiana nagłówków przeglądarki, omijanie captcha). Szukaj otwartych kopii: repozytoria uczelni, Europe PMC, strony towarzystw.
- **Baza i Dysk** tylko do odczytu. Niczego nie usuwasz.
- **Uczciwość raportu:** piszesz, czego nie sprawdzono i czego nikt nie widział w pełnym tekście.

## Koszt i czas (pomiar z PER-05)

- 37 haseł napisanych i sprawdzonych przez agentów: ok. 3,0 mln tokenów (pisanie 1,2 mln, recenzje 1,5 mln, audyt 0,3 mln), czyli ok. 80 tys. tokenów na hasło.
- Piszący pracował 10–15 minut, recenzent 10–28 minut; przy pracy równoległej cały temat zamyka się w mniej więcej 1,5 godziny.
- Recenzje nie są formalnością: w PER-05 poprawki dostało 35 z 37 haseł, w tym błędy merytoryczne (zadanie z niepełną triadą objawów, błędny stopień skali, treść z Wikipedii).
