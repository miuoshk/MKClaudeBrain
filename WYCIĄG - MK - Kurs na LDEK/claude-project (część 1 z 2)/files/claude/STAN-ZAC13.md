# STAN-ZAC13.md — Temat 13: Diagnostyka próchnicy (Urszula Kaczmarek)

Data: 2026-08-13. Dokument opisuje pełną historię produkcji rozdziału ZAC-13,
analogicznie do `claude/STAN-ZAC10.md`. Przeczytaj go przed rozpoczęciem
kolejnego rozdziału — część pułapek jest uniwersalna.

## Status na koniec sesji

**UKOŃCZONE. 58 pytań, 3 tury, wszystkie 12 kroków z `CLAUDE.md` wykonane.
Ślepa recenzja potwierdzona (100% zgodności klucza), 2 poprawki treściowe
naniesione i zweryfikowane, `registry.py add` wykonany. Rejestr:
270 → 328 pytań.**

- Tura 1: ZAC13-001–019 (19 pytań, lokalizatory 13.1–13.7)
- Tura 2: ZAC13-020–042 (23 pytania, lokalizatory 13.8–13.13)
- Tura 3: ZAC13-043–058 (16 pytań, lokalizatory 13.14–13.20)
- Plik zbiorczy: `wyniki/zac13-CALY-ROZDZIAL-final.txt` (58 pytań, w rejestrze)
- SQL zbiorczy (finalny, po poprawkach): `wyniki/zac13-CALY-ROZDZIAL-final.sql`
- Arkusz ślepej recenzji (finalny, po poprawkach): `wyniki/zac13-CALY-ROZDZIAL-arkusz.md`
- Rozkład kluczy: a=13 b=12 c=12 d=11 e=10
- Audit (batch zbiorczy, po poprawkach): 0 błędów twardych, 33 ostrzeżenia —
  wszystkie kontekstowe (długie dystraktory merytoryczne "długa-pułapka",
  kwantyfikatory absolutne nieodłączne od kombinacji T-ZEST typu "wszystkie
  wymienione", 4 powtórzone maski prawdy T-ZEST — zaakceptowane).
- verify_source (batch zbiorczy, po poprawkach): 100 cytatów potwierdzonych,
  0 niepotwierdzonych, 2 ostrzeżenia kosmetyczne (limit 16 słów w regexie
  nagłówków dla 13.6/13.7 — znany limit narzędzia, nie błąd treści).
- registry.py check (przed add): brak kolizji z 270 wcześniej wydanymi
  pytaniami.
- ID sprawdzone: 58 unikalnych, sekwencja 001–058 bez dziur i duplikatów.
- SQL: 116 bloków `$S$` (58×2), 58 bloków `$E$`, 21 trzonów z wewnętrznym
  newline (19 pytań T-ZEST z 3 tur + 2 pytania T-UZUP typu
  permutacja_sekwencji), 0 wyjaśnień z newline, 58 wierszy VALUES z
  sekwencyjnym `ord` 1–58, transakcja BEGIN/COMMIT kompletna.

## Ślepa recenzja — wynik

`blind_review.py compare` przeciw odpowiedziom recenzenta (58 wierszy,
`robocze/zac13-recenzja-odpowiedzi.txt`): **56/58 odpowiedzianych, 56/56
(100%) zgodności klucza.** 2 pytania oflagowane przez recenzenta jako
niejednoznaczne — obie flagi okazały się zasadne (nie fałszywe alarmy) po
ponownym sprawdzeniu dokładnego tekstu źródłowego:

1. **ZAC13-005 (NIEJASNE)** — pytanie opisywało tylko wygląd zmiany *po*
   osuszeniu, nie podając, czy zmiana była widoczna już na mokrym zębie. To
   właśnie ta cecha jest kluczowym rozróżnikiem kodu 1 od kodu 2 ICDAS II wg
   `materialy/zac13.txt` (lokalizator 13.5). **Poprawka**: dopisano do trzonu
   pytania jednoznaczną informację "już przy ocenie na mokro, przed
   osuszeniem, widoczna jest wyraźna, biała nieprzezierność wyraźnie szersza
   niż naturalna bruzda"; zaktualizowano uzasadnienie opcji D, WYJAŚNIENIE
   oraz `encja`/`granica` w PROJEKT. KLUCZ pozostał `d`.
2. **ZAC13-022 (DWIE)** — opcja E (fałszywa z założenia jako część zestawu
   "prawdziwe wprost") zawierała dopisany fragment "niezależnie od jej
   umiejscowienia względem brzegu dziąsłowego", który recenzent słusznie
   odczytał jako potencjalnie sprzeczny z faktem, że źródło wiąże aktywną
   zmianę także z umiejscowieniem przydziąsłowym — co czyniłoby opcję E
   również fałszywą (dwie poprawne odpowiedzi na pytanie "które stwierdzenie
   jest błędne"). **Poprawka**: uproszczono opcję E, usuwając klauzulę o
   niezależności od umiejscowienia, zastępując ją bezpośrednim,
   jednoznacznym kontrastem tekstury ("w przeciwieństwie do twardej i
   gładkiej tekstury zmiany zatrzymanej"). KLUCZ pozostał `a`.

Obie poprawki naniesiono w odpowiednich plikach tur (`zac13-tura1-final.txt`,
`zac13-tura2-final.txt`) oraz w pliku zbiorczym, po czym **ponownie
uruchomiono pełen krok 8** (audit + verify + registry check) na wszystkich
trzech plikach — 0 błędów twardych, 0 niepotwierdzonych cytatów, brak kolizji
rejestru — zanim zregenerowano SQL i arkusz oraz wykonano `registry.py add`.

## Materiał źródłowy i lokalizatory

Plik `materialy/zac13-raw-src.txt` — surowy tekst (112 linii, 6427 słów).
Plik `materialy/zac13.txt` — z wstawionymi 20 lokalizatorami `13.1.`–`13.20.`
(flat, jeden poziom numeracji — jak w ZAC-10, niezależnie od zagnieżdżenia
w oryginale książki). Finalna liczba słów 6448 (orig 6427 + 21 nowych słów).

**Decyzja redakcyjna do odnotowania**: lokalizator `13.1. Wprowadzenie` NIE
istniał w oryginalnym tekście jako nagłówek — akapit wstępny rozdziału nie miał
żadnego tytułu. W przeciwieństwie do ZAC-10 (gdzie "Wprowadzenie" istniało
dosłownie w źródle), tutaj tytuł "Wprowadzenie" został dopisany dla spójności
z konwencją rozdziałową. Weryfikowane przez `prep_source.py` i ręczny `grep`
na każdej granicy nagłówka — brak sklejeń, brak zjedzonych fragmentów zdań.

Podział na 3 tury (zamiast 2, mimo że reguła 1q/110 słów dla ~6450 słów daje
~30q — czyli teoretycznie 2 tury po ≤30 pytań): żadna granica lokalizatora nie
dzieliła materiału blisko 50/50 przy zachowaniu limitu 30 pytań/turę, więc
wybrano 3 tury o granicach dopasowanych tematycznie:
- Tura 1 = 13.1–13.7 (warunki diagnozowania, klasyfikacja metod, metoda
  wizualna, pierwsza partia kryteriów ICDAS II)
- Tura 2 = 13.8–13.13 (pozostałe kryteria ICDAS II, metody radiologiczne,
  elektryczne, powierzchnie styczne i żujące)
- Tura 3 = 13.14–13.20 (diagnostyka korzenia, ocena ryzyka próchnicy —
  CAMBRA/Bratthall/RCI, związek diagnostyki z leczeniem, próchnica wtórna)

## Nowo odkryta niuansa narzędziowa: limit tytułu nagłówka w `verify_source.py`

Regex rozpoznający znaczniki nagłówków (`\s*(\d+(?:\.\d+){0,3})\.\s+(\S.*)`)
wymaga, by tytuł miał **≤16 słów**, inaczej nie jest rozpoznany jako granica
strony/sekcji (choć globalne dopasowanie cytatu n-gramowego nadal działa
poprawnie). Lokalizatory `13.6` i `13.7` mają długie dwujęzyczne tytuły ICDAS
II (polski + angielski w nawiasie), przez co przekraczają 16 słów i generują
kosmetyczne ostrzeżenie `"w źródle nie ma znacznika [s.13.N]"` — mimo 100%
pokrycia cytatu. **Nie modyfikowano oryginalnego, nietykalnego tekstu
nagłówka**, żeby to obejść — potraktowano to jako zaakceptowane ograniczenie
narzędzia, analogiczne do już udokumentowanego w `MANUAL-DLA-BOTA.md` limitu
3-poziomowych lokalizatorów w `coverage.py`. **To ograniczenie warto dopisać
do `MANUAL-DLA-BOTA.md` jako nową, uniwersalną notatkę** — dotyczy każdego
rozdziału z długimi dwujęzycznymi nagłówkami klasyfikacji (ICDAS, WHO itp.).

## Kluczowa lekcja z Tury 2: `zest_builder.py` może wygenerować gotowe opisy mutacji — użyj ich

W Turze 1 i na początku Tury 2 opisy `mutacja=` w PROJEKT dla pytań T-ZEST
były pisane ręcznie na podstawie kombinacji wygenerowanych przez
`zest_builder.py`. To doprowadziło do serii błędów wykrywanych przez
`audit_batch.py` (`check_mutation_reality`):

1. **ZAC13-028 użył złej kombinacji** — skopiowano opcje z kombinacji nr 6
   (przeznaczonej dla innego pytania, docelowo ZAC13-038) zamiast kombinacji
   nr 2 przypisanej temu pytaniu przez `plan_batch.py`. Dokładnie ten sam typ
   błędu co ZAC13-017 z Tury 1 (opisany w poprzedniej sesji) — **kombinacje
   trzeba mapować 1:1 przez indeks wiersza planu, nigdy z pamięci**.
2. **Błędna składnia pola `mutacja=`** — `audit_batch.py` rozpoznaje TYLKO
   trzy dokładne wzorce: `podmiana pozycji X na Y`, `usunięcie pozycji X`,
   `dodanie pozycji X`, każdy jako pojedyncza fraza. Łączenie ich w jednym
   polu (np. „usunięcie pozycji 1, 3 i dodanie pozycji 5") **nie jest
   rozpoznawane przez regex i pole zostaje pominięte bez błędu** — czyli
   audyt milczy, ale opis może być merytorycznie błędny i nikt tego nie
   złapie automatycznie. Poprawna forma łącząca usunięcie i dodanie to
   `podmiana pozycji 1, 3 na 5` (obie strony mogą być listami).
3. **Rozwiązanie zastosowane od połowy Tury 2 i w całej Turze 3**: nowsza
   wersja (lub inny tryb wywołania) `zest_builder.py` potrafi od razu
   wypisać gotowe, poprawne stringi `mutacja=` w sekcji
   "PROJEKT (opisy wyliczone z różnicy zbiorów — nie przepisuj ręcznie)".
   **Skopiowanie ich dosłownie i uzupełnienie tylko `kotwica=`/`granica=`
   całkowicie wyeliminowało tę klasę błędów w Turze 3** (0 błędów
   `check_mutation_reality` przy pierwszym audycie). **Rekomendacja na
   przyszłość: zawsze używać tego trybu, nigdy nie liczyć różnic zbiorów
   ręcznie.**

## Inne błędy napotkane i naprawione (skrót)

- Klucz jako najdłuższa opcja (ZAC13-002, 015, 019, 048, 050, 056 i inne) —
  standardowa naprawa: skracanie klucza lub wydłużanie dystraktora, zgodnie
  z regułą z `CLAUDE.md` (nigdy nie okrajać nazw jednostek/terminów).
- Więcej niż jeden "bardzo długi" dystraktor w pytaniu (ZAC13-008) — naprawione
  skróceniem drugiego z nich, zostawiając jeden zamierzony "długa-pułapka".
- WYJAŚNIENIE odwołujące się do liter opcji (np. "w opcjach C i D", "(B)",
  "opcje A, C, E") — **hard error tylko dla części wzorców** (`opcje X`,
  `opcjach X`, `C)`); wzorce typu `(A, D)` czy `(B)` **nie są wykrywane przez
  audit_batch.py automatycznie**, ale złamałyby sens po przetasowaniu opcji
  przez `apply_plan.py`, więc naprawiono je ręcznie mimo braku błędu
  narzędzia. **Warto to zgłosić jako lukę w regule audytu.**
- WYJAŚNIENIE odwołujące się do materiału źródłowego ("w rozdziale") —
  złamanie Reguły Zera, naprawione przeformułowaniem na wiedzę ogólną.
- Systematyczne braki pogrubień (`**termin**`) i 2-zdaniowe WYJAŚNIENIA —
  jak w Turze 1, uzupełniane iteracyjnie do 3+ zdań z pogrubieniami kluczowych
  terminów.
- 3 błędy `verify_source.py` w Turze 1 (już opisane w poprzedniej sesji):
  komentarz po cudzysłowie w cytacie `fałsz:`, elipsa w cytacie, błędna
  lokalizacja (`[13.2]` zamiast `[13.4]`) — w Turach 2 i 3 **unikano tych
  pułapek od początku**: żadnych komentarzy po cudzysłowie, żadnych elips,
  każdy cytat zweryfikowany `grep`-em względem `materialy/zac13.txt` PRZED
  wpisaniem do batcha, z jawnym sprawdzeniem numeru linii i przypisaniem do
  właściwego zakresu lokalizatora (nagłówki sprawdzane przez
  `grep -n "^13\.N\."` na pliku źródłowym).
- 2 błędy treściowe wyłapane dopiero przez ślepą recenzję z osobnej sesji
  (ZAC13-005, ZAC13-022) — opisane wyżej w sekcji "Ślepa recenzja — wynik".
  Oba dowodzą, że automatyczny audyt/weryfikacja nie łapią wieloznaczności
  merytorycznej wynikającej z niekompletnego opisu klinicznego w trzonie
  pytania ani z niezamierzonej sprzeczności logicznej wprowadzonej przy
  "rozbudowywaniu" dystraktora dla długości — to właśnie zadanie ślepej
  recenzji człowieka, nie narzędzi.

## Krzyżowe odwołania między lokalizatorami z różnych sekcji rozdziału

W Turze 3 kilka dystraktorów świadomie przywołuje prawdziwy fakt z **innej**
sekcji tego samego rozdziału (np. wskaźnik Grondahla z 13.10 jako "fałszywa
tożsamość" dla pytań o RCI czy program Bratthalla w 13.15) — to wzmacnia
trudność (rozróżnianie podobnych narzędzi), a jednocześnie wymaga cytowania
`granica=[LOKALIZATOR_INNEJ_SEKCJI]` w PROJEKT, co jest poprawne i
zweryfikowane przez `verify_source.py` (cytat i lokalizator muszą się zgadzać
z tym, gdzie fakt faktycznie występuje w źródle, niezależnie od tego, w której
sekcji jest samo pytanie).

## Co dalej

Temat 13 jest **zamknięty i w produkcji** (58 pytań w rejestrze,
`registry.py add` wykonany). Przy kolejnym rozdziale rozważ dopisanie do
`dokumentacja/MANUAL-DLA-BOTA.md`:
1. limitu 16 słów w regexie nagłówków `verify_source.py`,
2. luki w wykrywaniu odwołań do liter opcji w WYJAŚNIENIU (wzorce spoza
   `opcje X`/`opcjach X`/`C)`),
3. zalecenia, by zawsze korzystać z gotowych opisów `mutacja=` z
   `zest_builder.py` zamiast liczyć różnice zbiorów ręcznie,
4. obserwacji z tej sesji: ślepa recenzja wyłapała 2 realne wieloznaczności
   treściowe (niepełny opis kliniczny w trzonie; niezamierzona sprzeczność
   logiczna w "rozbudowanym" dystraktorze) — żadna z nich nie była wykrywalna
   automatycznie. Krok 11 (STOP przed ślepą recenzją) pozostaje niezbędny,
   nie tylko formalny.
