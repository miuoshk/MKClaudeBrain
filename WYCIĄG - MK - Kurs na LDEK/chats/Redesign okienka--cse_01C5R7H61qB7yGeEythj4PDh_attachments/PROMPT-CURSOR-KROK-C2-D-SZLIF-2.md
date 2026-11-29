# KROK C2 + D — szlif podsumowania po redesignie

Redesign z KROKU C wszedł i wygląda dobrze. Zostały: jedna sprawa do
DIAGNOZY zanim ją naprawimy (delta gotowości), paczka poprawek UI
i kontrola końcowa. Kolejność: C2a (bramka) → C2b → D.

---

## KROK C2a — delta gotowości: najpierw diagnoza [BRAMKA]

```
Zadanie: zdiagnozuj, skąd wzięło się "Gotowość: 20% (−11% po tej sesji)".
NIE zmieniaj jeszcze kodu. Jedna 34-sekundowa sesja na 50% skuteczności
poruszyła globalną metrykę o 11% — to jest albo bug, albo metryka zbyt
rozedrgana, żeby pokazywać ją per sesja. Muszę wiedzieć które.

1. Pokaż, jak liczona jest delta: skąd bierzemy wartość PRZED
   (readiness z cache'u? z którego momentu? czy to nie jest stary wiersz
   sprzed naprawy regionu, gdy after() mógł się nie dokańczać?)
   i wartość PO (świeży calculateExamReadiness).

2. Jednostki: −11% to punkty procentowe czy zmiana względna?
   Na screenie poziom to 20%, a poprzednio widzieliśmy 22% —
   czyli −2 p.p. = −9% względnie. Skąd −11? Pokaż surowe liczby
   obu przebiegów dla tej konkretnej sesji.

3. Zmienność: policz readiness dla testowego usera po 5 kolejnych
   sesjach (mogą być historyczne) i wypisz wartości. Jeśli metryka
   skacze o kilka p.p. między sesjami przy podobnej skuteczności —
   jest za nerwowa na deltę per sesja i to jest wniosek, nie bug.

4. Sprawdź składowe: czy readiness zawiera człony typu velocity /
   daysActive / pokrycie, które MALEJĄ mechanicznie po każdej sesji
   albo po prostu z upływem dnia? Jeśli tak — delta per sesja miesza
   "nauczyłeś się mniej" z "minął kolejny dzień" i kłamie z definicji.

Wklej: definicję delty, surowe liczby, wyniki z pkt 3. Czekaj na decyzję.

DECYZJA DOMYŚLNA (jeśli potwierdzi się nerwowość metryki, a nie bug):
- delta pokazywana TYLKO gdy dodatnia, w punktach procentowych:
  "Gotowość: 22% (+0,8 p.p.)"
- przy delcie ujemnej lub zerowej chip pokazuje sam poziom: "Gotowość: 22%"
- pasek na dole to PASEK POZYTYWÓW — ujemna liczba nie ma tam wstępu,
  student, który właśnie wzmocnił 10 kart, nie może przeczytać,
  że jego gotowość SPADŁA
Jeśli to bug (stare "przed" z cache'u) — napraw źródło, zasada
"tylko dodatnia delta" i tak zostaje.
```

---

## KROK C2b — poprawki UI

```
Zadanie: paczka poprawek ekranu podsumowania. Zmiany tylko w komponentach
podsumowania. Definicji metryk nie dotykasz.

=== 1. PROCENT WRACA DO RINGU ===

Środek ringu: procent, dużą czcionką (np. "50%"), jak w pierwotnym
designie. Pod ringiem: "5 z 10 poprawnych". Obie liczby, obie widoczne —
procent do szybkiego skanu, surowe liczby do uczciwości przy małym n.
W wariancie micro procent zostaje (spójność), od tonowania jest nagłówek.

=== 2. WERDYKT: WIĘKSZA TYPOGRAFIA + ROTACJA NAGŁÓWKÓW ===

Typografia: nagłówek werdyktu idzie w górę — serif jak dotąd,
~30px desktop / ~24px mobile (dopasuj do skali reszty; ma być
najważniejszym tekstem na ekranie, teraz ginie). Podtekst ~15–16px,
przygaszony. Linia kontekstu (przedmiot · tryb · N pytań · czas)
bez zmian.

Rotacja: pula tekstów PONIŻEJ, po wariantach. Wybór deterministyczny:
index = hash(sessionId) % długość_puli wariantu — ten sam nagłówek przy
każdym renderze tej samej sesji (żadnego migotania przy refetchu),
inny między sesjami. Nie losuj Math.random() na renderze.

Teksty wklej DOKŁADNIE te (para: nagłówek / podtekst). Progi wariantów:
micro: n < 5 (niezależnie od wyniku); weak: < 50%; good: 50–79%;
great: 80–99%; perfect: 100%. Progi w jednym miejscu, jako stałe.

--- MICRO (n < 5) ---
1. "Szybki strzał" / "Za krótko na wnioski — dokończ do pełnej dziesiątki."
2. "Rozgrzewka zaliczona" / "Kilka pytań to rozbieg. Wskocz w pełną sesję."
3. "Mikrodawka wiedzy" / "Nawet 3 pytania budują nawyk. Ale apetyt rośnie — dokończ sesję."
4. "Krótko i na temat" / "Za mało danych, żeby oceniać formę. I za mało, żeby przestać."
5. "Pierwsze koty za płoty" / "Rozpędziłeś się? To nie hamuj — pełna sesja czeka."

--- WEAK (< 50%) ---
1. "Trudny teren" / "Ten materiał gryzie — ale każde błędne pytanie właśnie trafiło do powtórek."
2. "Budujesz fundamenty" / "Błędy na nowym materiale to nie porażka, tylko mapa tego, co powtórzyć."
3. "Mapa błędów gotowa" / "Wiesz już dokładnie, czego nie wiesz. To więcej, niż miałeś przed sesją."
4. "Ciężka runda" / "Zdarza się. Utrwal błędne teraz — drugie podejście zawsze idzie lepiej."
5. "Materiał stawia opór" / "Dobrze — to znaczy, że uczysz się rzeczy, których jeszcze nie umiesz."
6. "Zbieranie danych" / "Mózg właśnie oznaczył słabe punkty. Powtórka je domknie."
7. "Nie dziś, ale już blisko" / "Każde z tych pytań wróci — i przy trzecim spotkaniu będzie Twoje."
8. "Trening pod ciśnieniem" / "Błąd w sesji kosztuje kliknięcie. Błąd na egzaminie — punkt. Lepiej tu."
9. "Pierwsze starcie" / "Nowy dział zawsze wygrywa pierwszą rundę. Rzadko drugą."

--- GOOD (50–79%) ---
1. "Dobra robota" / "Solidna podstawa — utrwal błędne i idź dalej."
2. "Stabilne tempo" / "Ponad połowa w punkt. Domknij resztę powtórką."
3. "Jest progres" / "Trzon materiału siedzi. Błędne pytania to lista na teraz."
4. "Rzemiosło rośnie" / "Dobry wynik. Utrwal potknięcia, zanim wystygną."
5. "Więcej trafień niż pudeł" / "To już nie zgadywanie. Dokręć śrubę powtórką."
6. "Kierunek: dobry" / "Połowa drogi za Tobą. Błędne pytania znają drogę powrotną — Ty też."
7. "Solidna runda" / "Wynik w porządku, pamięć wzmocniona. Zostało posprzątać błędy."
8. "Do przodu" / "Każda taka sesja to cegła w murze. Dołóż powtórkę błędnych."
9. "Ponad kreską" / "Dobra skuteczność. Teraz zamień 'prawie' na 'pewne'."

--- GREAT (80–99%) ---
1. "Wysoki poziom" / "Prawie komplet. Te ostatnie błędne? Zjedz je na deser."
2. "Forma jest" / "Tak wygląda materiał, który zaczyna być Twój."
3. "Mocna sesja" / "Kilka potknięć od pełni. Utrwal je, póki świeże."
4. "Blisko perfekcji" / "Ten wynik na egzaminie? Bierzesz w ciemno."
5. "Grubo" / "Materiał opanowany prawie w całości. Domknij resztę."
6. "Ekspercko" / "Taka skuteczność to nie przypadek. To powtórki robią robotę."

--- PERFECT (100%) ---
1. "Komplet" / "Zero błędów. Karty wracają do harmonogramu z długim terminem."
2. "Czysta robota" / "Nic do poprawy. Następny dział czeka."
3. "Bezbłędnie" / "Tak wygląda opanowany materiał. Podnieś poprzeczkę."
4. "Full house" / "Wszystko w punkt. Czas na nowe pytania."
5. "Mistrzowska runda" / "Ani jednego potknięcia. Algorytm to zapamięta."

Nie redaguj, nie "ulepszaj", nie dopisuj wykrzykników. Jeśli któryś
tekst techniczne nie pasuje (np. za długi na mobile) — zgłoś, nie skracaj
po swojemu.

=== 3. DALTONIZM: STATUS = KOLOR + KSZTAŁT ===

Kropki zielona/czerwona na liście przebiegu różnią się TYLKO barwą —
dla ~8% mężczyzn z zaburzeniem widzenia czerwień–zieleń lista jest
jednolita. Dodaj ikonę do koloru: ✓ przy poprawnej, ✗ przy błędnej
(w kropce albo zamiast niej). To samo w legendzie i w sekcjach pojęć,
jeśli tam też status niesie sam kolor.

=== 4. REDUNDANCJA PRZY POPRAWNEJ ODPOWIEDZI ===

W rozwinięciu pytania POPRAWNEGO "Twoja odpowiedź" i "Poprawna" to ta
sama treść dwa razy. Przy poprawnej pokaż jedną linię:
"Twoja odpowiedź ✓: <treść>". Dwie linie zostają tylko przy błędnej.

=== 5. EDGE CASE: SESJA BEZ BŁĘDÓW ===

Przy 0 błędnych: CTA "Utrwal 0 błędnych pytań" NIE MOŻE się wyrenderować —
zamiast niego "Kolejna sesja →". Sekcja "Do powtórki" znika (nie pokazuje
się pusta). Analogicznie przy 0 opanowanych znika "Opanowane w tej sesji".
Sprawdź też checkbox "Pokaż tylko błędne" przy 0 błędnych — ukryj.

=== 6. DOLNY BLOK CTA: TRZY POZIOMY, DYNAMICZNA HIERARCHIA ===

Blok "Rekomendowana następna akcja" na dole ekranu dostaje trzy elementy
w trzech wagach wizualnych: przycisk primary (złoty, wypełniony),
przycisk secondary (ghost/outline), link tekstowy. KTÓRA akcja jest
primary, zależy od wariantu — napis "rekomendowana" nie może kłamać:

  weak / good:
    1. [primary]   "Utrwal X błędnych pytań"
    2. [secondary] "Następna sesja"
    3. [tekst]     "Wróć do przedmiotu"

  great / perfect:
    1. [primary]   "Następna sesja"
    2. [secondary] "Utrwal X błędnych pytań"  ← znika przy 0 błędnych
    3. [tekst]     "Wróć do przedmiotu"

  micro:
    1. [primary]   "Dokończ do pełnej sesji"
    2. [secondary] "Utrwal X błędnych pytań"  ← znika przy 0 błędnych
    3. [tekst]     "Wróć do przedmiotu"

Powód kolejności: po słabej sesji pierwszy świecący przycisk nie może
zapraszać do budowania na pękniętym fundamencie — rekomendacją jest
domknięcie błędów. Po mocnej sesji odwrotnie. "Wróć do przedmiotu"
zawsze trzecie, zawsze tekstem — to wyjście, nie akcja.

"Następna sesja" = start NOWEJ sesji z tymi samymi parametrami
(zakres tematów, tryb, liczba pytań, filtr źródła jeśli aktywny) przez
normalną ścieżkę startSession — ANTARES dobiera świeże pytania. To NIE
jest replay tych samych dziesięciu. Parametry bierz z danych bieżącej
sesji, nie z globalnego stanu, który mógł się zmienić.

Górne CTA w karcie hero zostaje bez zmian (tam nadal jedna,
rekomendowana akcja wariantu); dolny blok to pełna przesiadka.

=== 7. MOBILE PASS ===

Ekran jest teraz dłuższy. Przejdź podsumowanie na szerokości 375px:
ring + metryki (zawijają się sensownie?), nagłówek po powiększeniu
(nie łamie się w sieczkę?), karty pojęć (jedna kolumna?), rozwinięte
wyjaśnienie (padding, nie od krawędzi do krawędzi?). Screeny.
```

---

## KROK D — kontrola końcowa

```
Zadanie kontrolne. Wyniki, nie opisy.

1. Warianty: odpal sesję 3-pytaniową (micro — zero trendów i porównań),
   <50% (weak), 50–79% (good), 80–99% (great), 10/10 (perfect — CTA
   "Kolejna sesja", brak sekcji "Do powtórki"). Screen każdego.
2. Rotacja: ta sama sesja odświeżona 3× — TEN SAM nagłówek za każdym
   razem. Dwie różne sesje w tym samym wariancie — różne nagłówki.
3. Rozwinięcie pytania na liście: network tab — zero dodatkowych
   zapytań per klik. Wyjaśnienia przychodzą w jednym zapytaniu.
4. "Powtórz →" przy pojęciu faktycznie startuje sesję zawężoną do
   pojęcia. Jeśli to jeszcze atrapa — powiedz wprost, zdecydujemy
   czy wchodzi teraz czy w osobnym PR.
5. Delta gotowości: po decyzji z C2a — ujemna wartość nigdy nie
   renderuje się w pasku pozytywów. Pokaż warunek w kodzie.
6. Daltonizm: screen listy w symulacji deuteranopii (DevTools →
   Rendering → Emulate vision deficiencies) — statusy rozróżnialne.
7. Mobile 375px: screeny z C2b pkt 7.
7b. Dolny blok CTA: screen dla weak (Utrwal primary), great (Następna
   primary), perfect z 0 błędnych (Utrwal nieobecne), micro (Dokończ).
   Klik "Następna sesja" → nowa sesja, te same parametry, INNE pytania
   (pokaż id sesji i porównaj zestawy pytań). Klik przy zmienionym
   globalnym filtrze w innym oknie → parametry wzięte z TEJ sesji.
8. mastery_score / readiness / XP / streak: wartości identyczne jak
   przed całym szlifem przy tej samej historii. Zapytaniem.
9. KNNP i OSCE: podsumowania bez zmian poza nowym układem — żadnych
   elementów z równoległej roboty CEM.

Przypominajka poza tym PR-em: B1b (polling z sufitem 8 s → backoff do
30 s + przycisk odświeżenia) i B1c (wcześniejszy zapis wskazówek
sesyjnych, gotowość dopisywana drugim UPDATE-em) czekają w
PROMPT-CURSOR-KROK-B-PO-REKONESANSIE.md. Region je dziś maskuje;
pierwszy wolniejszy dzień bazy je odsłoni.
```
