# Redesign okienka

## Human

jaki zrobiłbyś redesign tego okienka?

[attachment: Zrzut ekranu 20260826 o 03.21.57.png]

## Assistant

Dobra, patrzę na to okiem człowieka, który robił projekty produktowe i widzi, że ten ekran ma jeden fundamentalny problem: **kłamie użytkownikowi i karze go zamiast prowadzić**. Rozbiorę to na części, a potem złożę z powrotem.

## Co tu zgrzyta najbardziej

**1. Logika przeczy sama sobie — i to zabija zaufanie do całej apki.** Masz 0% poprawnych odpowiedzi, a ekran mówi "Siła zapamiętania w sesji: +100%" i "Wzmocnione pojęcia"… po czym pod "wzmocnionymi pojęciami" pokazuje *0 poprawnych z 2 prób*. To nie jest wzmocnione pojęcie, to jest pojęcie leżące na deskach. Użytkownik, który to zauważy (a zauważy), przestaje wierzyć wszystkim metrykom na tym ekranie, włącznie z "Gotowością egzaminacyjną". Pierwsza rzecz do naprawy — nie wizualna, tylko semantyczna: sekcja powinna nazywać się np. "Pojęcia do powtórki", a "siła zapamiętania" musi być liczona tak, żeby 3 błędne odpowiedzi nie dawały +100%.

**2. Ekran dramatyzuje na próbce n=3.** Sesja trwała 10 sekund, 3 pytania, średnio 3 s na pytanie — to nie jest "Trudniejszy materiał, spadek skuteczności −20%, wróć do podstaw działu". To jest szum statystyczny, prawdopodobnie ktoś klikał w tramwaju. Podsumowanie powinno być **adaptacyjne**: przy mikro-sesji (< ~10 pytań) ton typu "Krótka rozgrzewka — za mało danych, żeby oceniać trend. Dokończ do 10 pytań?", a pełną analizę trendów pokazywać dopiero, gdy próbka coś znaczy. Wyciąganie wniosków o "spadku skuteczności" z 3 pytań to jak diagnoza próchnicy z odległości 10 metrów.

**3. Odwrócona hierarchia: wyrok na górze, ratunek na dole.** Wielkie "0%" jest hero ekranu, a jedyna rzecz, którą użytkownik może *zrobić* — "Utrwal 3 błędne pytania" — siedzi na samym dole, w stopce, obok linku "Wróć do przedmiotu". Psychologicznie serwujesz komuś porażkę na talerzu i chowasz widelec. Po słabej sesji CTA naprawcze powinno być **pierwszą interaktywną rzeczą**, dużą, złotą, od razu pod nagłówkiem.

**4. Parada zer.** "Seria bez błędu: 0", "Powtórki: 0", "+0 XP za tę sesję" — trzy razy wcierasz użytkownikowi w twarz, że nic nie osiągnął. Zerowe metryki po prostu chowamy albo reframe'ujemy. Jedyny prawdziwy sukces tej sesji — **streak 4 dni, który przetrwał** — jest zakopany na dole w tej samej ramce co "+0 XP". To powinno być odwrotnie: "🔥 Streak uratowany: 4 dni" jako jeden z niewielu pozytywów, wyeksponowany.

**5. Pomieszane skale: sesja vs. całość.** "Gotowość egzaminacyjna 22%" to metryka *globalna* wciśnięta w środek podsumowania *sesji*. Użytkownik nie wie, czy 22% to wynik tej sesji, działu, czy całego kursu. Do tego rekomendacja "100 pytań dziennie" wisi bez kontekstu i bez przycisku. Ja bym to wyniósł do dashboardu przedmiotu, a tutaj zostawił co najwyżej małą pigułkę z deltą: "Gotowość: 22% (−0.4% po tej sesji)" — bo delta jest informacją sesyjną, poziom nie.

**6. "Przebieg sesji" to zmarnowana okazja.** Trzy czerwone kwadraciki z numerkami nic nie mówią i nie wyglądają na klikalne. Zamiast tego: **lista faktycznych pytań** — skrót treści ("Przyczepy m. dwubrzuścowego…"), status kolorem, twoja odpowiedź vs. poprawna, tap → pełne wyjaśnienie. Checkbox "Pokaż tylko błędne" przy 3 pytaniach (wszystkich błędnych) to UI-szum — pokazuj go dopiero od ~10+ pytań. I legenda z 4 stanami, z których 2 nie występują w sesji — też do wycięcia, pokazuj tylko stany obecne.

## Jak bym to poskładał (od góry do dołu)

Nagłówek z jednym zdaniem werdyktu, dopasowanym do kontekstu, a nie z szablonu: "Szybka rozgrzewka z anatomii — 3 nowe pytania, wszystkie do powtórki." Pod spodem od razu wielkie złote CTA "Utrwal 3 błędne pytania →" plus drugorzędny ghost button "Kontynuuj sesję (+7 pytań do pełnej dziesiątki)". Dopiero potem wynik — mniejszy ring 0/3 (surowa liczba zamiast procentu; "0 z 3" boli mniej i jest uczciwsze niż "0%" przy takiej próbce), obok jeden kompaktowy wiersz metryk: czas, śr./pytanie, nowe pytania — bez zer. Dalej lista pytań z tej sesji (klikalna, z wyjaśnieniami), potem "Pojęcia do powtórki" z per-pojęciem mini-akcją "Powtórz teraz". Na końcu pasek pozytywów: streak 4 dni + ewentualnie delta gotowości. Całość zwarta — teraz ekran ma ogromne przebiegi pustej przestrzeni i każda sekcja żyje w osobnym pudełku, przez co 3-pytaniowa sesja generuje podsumowanie długości rozprawy doktorskiej.

I meta-zasada, która spina wszystko: ten ekran powinien mieć **dwa albo trzy warianty emocjonalne** (dobra sesja / słaba sesja / mikro-sesja) różniące się kopią i hierarchią, bo obecnie jeden szablon próbuje obsłużyć wszystko i przy 0% wychodzi z tego ekran-prokurator. Estetycznie zresztą apka się broni — ciemna zieleń + złoto + serif w nagłówkach wygląda premium — problem jest w logice, hierarchii i tonie, nie w palecie.

Chcesz, żebym zrobił z tego klikalny mockup HTML (wariant "słaba sesja" vs. "dobra sesja" obok siebie), żebyś mógł go pokazać albo wrzucić do Cursora jako referencję?

## Human

tu już trochę lepiej rozwiązałem xD

[attachment: Zrzut ekranu 20260826 o 03.26.06.png]

## Assistant

O, i to jest różnica jak między pantomogramem a CBCT — od razu widać więcej i sensowniej. xD Ale przejdźmy przez to uczciwie: co naprawiłeś, a co jeszcze zostało z mojej poprzedniej listy.

## Co zagrało

Kontekst zamiast wyroku — "Pierwsza sesja z tego przedmiotu" to dokładnie ten ruch, o który chodziło. Zamiast fałszywego trendu "−20% vs poprzednia sesja" masz uczciwą informację, która tłumaczy wynik: pierwsza styczność z materiałem, 20% to baseline, nie porażka. Do tego kopia "Każda runda przybliża Cię do mistrzostwa" — trener, nie prokurator.

Parada zer zniknęła naturalnie: "Seria bez błędu: 1", "Powtórki: 7", "+30 XP" — wszystko ma teraz niezerową wartość, więc ekran przestał wcierać sól w ranę. "Siła zapamiętania +64%" przy 20% poprawnych też jest już obronialne — bo jeśli liczysz to jako efekt zaplanowania powtórek (błędne pytanie → wraca w SRS → wzrost przyszłej retencji), to ma sens pedagogiczny. Ale uwaga niżej, bo tu wciąż czai się problem komunikacyjny.

Przebieg sesji nabrał życia — 10 kwadracików z mieszanką zieleni i czerwieni faktycznie coś opowiada (widać np. że 6 i 8 to były powtórki albo strzały, które siadły). Przy n=10 checkbox "Pokaż tylko błędne" też przestaje być absurdem.

## Co wciąż wisi z poprzedniej listy

**"Wzmocnione pojęcia" nadal kłamie.** "Promieniowanie niejonizujące — 0 poprawnych z 3 prób" jako *wzmocnione* pojęcie to wciąż ten sam zgrzyt semantyczny. Masz teraz w danych naturalny podział: pojęcia 1/1 (prędkość krytyczna, USG) vs pojęcia 0/x. Rozbiłbym to na dwie grupy wizualnie: "Opanowane w tej sesji" i "Do powtórki" — albo jedna sekcja "Pojęcia z tej sesji" z kolorowym wskaźnikiem przy każdym. Bonus: pojęcie 0/3 powinno mieć przy sobie mini-CTA "Powtórz →", bo to jest najbardziej actionable dana na całym ekranie.

**CTA dalej mieszka w piwnicy.** "Utrwal 8 błędnych pytań" to najważniejszy przycisk tego ekranu, a nadal jest ostatnią rzeczą, do której user doscrolluje — pod XP, pod pojęciami, pod wszystkim. Przy 20% skuteczności ja bym go dublował: raz wysoko (w karcie hero albo tuż pod nią), raz na dole jako sticky/końcowy. Zasada kciuka: użytkownik nie powinien musieć scrollować, żeby zobaczyć, co ma zrobić dalej.

**"Siła zapamiętania +64%" potrzebuje jednego zdania wyjaśnienia.** Nawet jeśli matematyka pod spodem jest zdrowa, zestawienie "20% poprawnych" + "+64% zapamiętania" wygląda na pierwszy rzut oka jak bug. Wystarczy tooltip albo podpis: "7 pytań trafiło do harmonogramu powtórek — to buduje przyszłą retencję". Wtedy metryka z podejrzanej robi się motywująca, bo komunikuje sedno SRS-a: *błąd dziś = pamięć jutro*.

**Gotowość egzaminacyjna wciąż miesza skale.** 22% globalne w środku podsumowania sesyjnego — ten problem przeniósł się bez zmian. Nadal uważam: delta zostaje ("22%, +0.8% po tej sesji"), poziom i rekomendacja "100 pytań dziennie" idą do dashboardu przedmiotu.

**Drobnica:** legenda ma 4 stany, sesja używa 2 — renderuj tylko obecne. Kwadraciki wciąż nie wyglądają na klikalne (a powinny otwierać pytanie z wyjaśnieniem — jeśli już to robią, dodaj im affordance: cień, chevron, cokolwiek). I "1 poprawnych z 1 prób" — odmiana woła o pomstę: "1/1", "0/3" załatwia sprawę krócej i bez gramatycznej stłuczki.

Podsumowując: z listy poprzednich grzechów naprawiłeś ton, kontekst i zera — czyli warstwę emocjonalną, która była najgorsza. Zostały trzy strukturalne: semantyka "wzmocnionych pojęć", pozycja CTA i wymieszane skale sesja/całość. Jak je domkniesz, ten ekran będzie robił dokładnie to, co powinien: zamieniał słaby wynik w konkretny następny krok. Chcesz, żebym rozpisał ten ekran jako gotowy prompt dla Cursora z hierarchią sekcji i warunkami (kiedy co się pokazuje)?

## Human

nic nie naprawialem, po prostu rozwiazalem lepiej. daj prompt do cursora na redesign tego. i dodaj mu, zeby ogarnal pomysl, bo w chuj dlkugo liczy wskazowki. trzeba czekac po sesji parenascie sekund

## Assistant

Haha, czyli druga wersja to nie był hotfix tylko po prostu... nauka działa. Klasyk. 😄 Dobra, robię prompt — najpierw zerknę na Twoje wcześniejsze prompty do Cursora, żeby trzymać się konwencji projektu i stacku.

_[Claude used Projects]_

**Claude created `PROMPT-CURSOR-REDESIGN-PODSUMOWANIA.md`**

```markdown
# Prompt do Cursora — redesign podsumowania sesji + naprawa wydajności

Dwa problemy, trzy kroki, każdy z bramką. Kolejność jest celowa: najpierw
mierzymy i naprawiamy wydajność (użytkownik czeka kilkanaście sekund na ekran
podsumowania), dopiero potem przebudowujemy UI. Redesign na wolnym ekranie
to malowanie płonącego domu.

Zasady jak zawsze: jeden krok = jeden PR, dowody zamiast opisów,
kroki **[BRAMKA]** czekają na moją decyzję.

---

## KROK A — rekonesans wydajności [BRAMKA]

```
Zadanie: rekonesans wydajności ekranu podsumowania sesji. NIE zmieniaj kodu.
Chcę wiedzieć, gdzie dokładnie giną te ~15 sekund między ostatnią odpowiedzią
a wyrenderowanym podsumowaniem.

1. Zmapuj całą ścieżkę od "użytkownik odpowiada na ostatnie pytanie" do
   "podsumowanie widoczne". Wypisz po kolei każdy await w tej ścieżce:
   plik:linia, co robi, czy blokuje odpowiedź HTTP. Zacznij od:
   - features/session/server/completeSessionPostAntares.ts
   - features/session/server/sessionSummaryBuilder.ts
   - features/statistics/server/recalculateTopicMastery.ts
   - examReadiness.ts
   i wszystkiego, co one wołają (FSRS, mastery cache, gotowość egzaminacyjna,
   "siła zapamiętania", "wzmocnione pojęcia", XP, streak).

2. Zmierz, nie zgaduj. Obłóż każdy etap console.time / performance.now,
   odpal sesję 10-pytaniową na danych zbliżonych do produkcji i wklej mi
   tabelę: etap | ms | % całości. Jeśli nie masz jak odpalić na realnych
   danych — powiedz, a nie podawaj liczb z sufitu.

3. Odpowiedz wprost na pytania:
   a) Czy summary jest liczone w request/response ZANIM klient dostanie
      cokolwiek, czy klient dostaje szybko a potem doładowuje?
   b) Które z liczonych rzeczy zależą WYŁĄCZNIE od danych tej sesji
      (odpowiedzi, czasy, poprawność), które klient i tak już ma u siebie?
   c) Które wymagają bazy (mastery, readiness, streak, XP), a które z nich
      to pełne przeliczenie zamiast przyrostowego update'u?
   d) Czy coś w tej ścieżce woła zewnętrzne API (np. LLM do generowania
      wskazówek)? Jeśli tak — to jest główny podejrzany, pokaż timing osobno.
   e) Czy recalculateTopicMastery przelicza wszystkie tematy użytkownika,
      czy tylko te dotknięte sesją?

4. Sprawdź N+1: czy budowanie "wzmocnionych pojęć" i listy pytań robi
   jedno zapytanie z JOIN-em, czy pętlę zapytań po pytaniach.

Wklej tabelę timingów i odpowiedzi a-e. NIC nie naprawiaj — od tego jest
KROK B, a naprawa bez pomiaru to zgadywanie.
```

> **[BRAMKA]** Wklejasz mi tabelę, ja decyduję, co wchodzi do KROKU B.
> Poniższy KROK B zakłada najbardziej prawdopodobny scenariusz
> (wszystko liczone synchronicznie w jednej odpowiedzi). Jeśli rekonesans
> pokaże coś innego — KROK B dostosujemy, nie odpalaj go na ślepo.

---

## KROK B — podsumowanie w < 1 s

```
Zadanie: ekran podsumowania renderuje się natychmiast po ostatniej odpowiedzi.
Budżet: pierwszy paint podsumowania < 1 s, komplet danych < 3 s.
Kilkanaście sekund spinnera po sesji to koniec — student po 10 pytaniach
ma dostać wynik szybciej, niż zdąży sięgnąć po telefon.

Architektura docelowa — trzy warstwy, wg tego co skąd pochodzi:

WARSTWA 1 — natychmiast, zero czekania na serwer.
Wszystko, co klient JUŻ MA po ostatniej odpowiedzi: wynik X/N, czasy,
przebieg sesji (które pytanie poprawne/błędne), seria bez błędu, podział
nowe/powtórki. Renderuj podsumowanie Z TYCH danych od razu, bez czekania
na jakikolwiek response. Jeśli dziś klient tego nie trzyma w stanie sesji —
to jest właściwa naprawa, a nie przyspieszanie serwera.

WARSTWA 2 — doładowanie async, skeleton w miejscu.
Rzeczy wymagające bazy, ale lekkie: siła zapamiętania, wzmocnione pojęcia,
XP, streak, delta gotowości. Jeden endpoint/action, wołany PO wyrenderowaniu
warstwy 1, wynik wjeżdża w skeletony. Skeleton ma mieć zarezerwowaną
wysokość — layout nie może skakać, gdy dane dojadą.

WARSTWA 3 — ciężkie przeliczenia całkiem poza ścieżką renderowania.
Pełny recalculate mastery, readiness, FSRS scheduling — fire-and-forget
po wysłaniu odpowiedzi (na Vercelu: waitUntil z @vercel/functions, nie goły
Promise bez awaita, bo runtime może ubić proces po odpowiedzi).
Podsumowanie NIE czeka na te wyniki. Jeśli delta gotowości nie jest gotowa
w budżecie warstwy 2 — pokaż sam poziom z cache'u albo nic; sekcja opcjonalna
nie może blokować ekranu.

Dodatkowo, jeśli rekonesans potwierdził takie problemy:

1. Przeliczenia przyrostowe zamiast pełnych. recalculateTopicMastery po sesji
   ma dotykać WYŁĄCZNIE tematów, z których były pytania w tej sesji.
   Pełny przelicz wszystkiego zostaje tam, gdzie jest dziś potrzebny
   (backfill, admin) — nie w ścieżce po każdej sesji.

2. Prefetch w trakcie sesji. Dane, które da się znać przed końcem
   (streak, XP-stan, poziom gotowości z cache'u), pobierz w trakcie
   ostatnich pytań, nie po ostatnim.

3. Jeśli w ścieżce siedzi wywołanie LLM generujące wskazówkę/komunikat —
   wywal je z requestu. Komunikaty motywacyjne to szablon po stanie sesji
   (patrz KROK C, warianty), nie generacja w locie. Jeśli chcecie kiedyś
   LLM-owe wskazówki — liczone w tle, pokazywane przy NASTĘPNYM wejściu.

CZEGO NIE ROBISZ:
- NIE zmieniasz definicji mastery_score, readiness ani niczego w FSRS.
  Przesuwasz KIEDY i JAK się liczy, nie CO się liczy. Wartości po zmianie
  muszą być identyczne jak przed — patrz test niżej.
- NIE dotykasz buildAntaresInteligentnaSession ani doboru pytań.
- NIE wprowadzasz kolejki/workera/nowej infrastruktury. waitUntil wystarczy.
- NIE cachujesz per-user danych w niczym globalnym.

DOWODY:
1. Nagranie albo timestampy: ostatnia odpowiedź → pierwszy paint podsumowania.
   Przed i po, na tej samej sesji 10-pytaniowej. Chcę widzieć obie liczby.
2. Test zgodności: mastery_score i readiness dla testowego usera po sesji
   liczone starą i nową ścieżką — identyczne co do wartości. Zapytaniem,
   nie deklaracją.
3. Test odporności: ubij warstwę 3 w połowie (rzuć wyjątek) — podsumowanie
   dalej się renderuje, a przeliczenie nadrabia przy następnej sesji
   (albo pokaż mechanizm, który je ponowi). Ekran użytkownika nigdy nie
   zależy od powodzenia tła.
```

---

## KROK C — redesign ekranu podsumowania

```
Zadanie: przebudowa ekranu podsumowania sesji. Wymaga KROKU B — nowy układ
zakłada warstwy natychmiast/async z KROKU B.

Zmiany TYLKO w komponentach podsumowania i sessionSummaryBuilder.
Nie dotykasz: doboru pytań, FSRS, definicji metryk, ekranów sesji.
Paleta i typografia zostają (ciemna zieleń, złoto, serif w nagłówkach) —
zmieniamy strukturę i logikę, nie skórkę.

=== 1. TRZY WARIANTY EMOCJONALNE, nie jeden szablon ===

Ekran dobiera wariant po stanie sesji. Jedna funkcja
getSummaryVariant(session) → 'micro' | 'weak' | 'good', używana wszędzie —
nie rozsypuj tych warunków po komponentach.

  micro: totalQuestions < 5
    Nagłówek typu "Krótka rozgrzewka" + CTA "Dokończ do pełnej sesji".
    ZERO analiz trendów, zero porównań z poprzednią sesją, zero
    "spadku skuteczności" — n=3 to szum, nie trend. Sekcje trendowe
    w tym wariancie w ogóle się nie renderują.

  weak: accuracy < 50%
    Ton trenera, nie prokuratora. Hierarchia: werdykt → CTA naprawcze
    DUŻE I WYSOKO → reszta. Kontekst obowiązkowy: jeśli to pierwsza sesja
    z przedmiotu, napisz to wprost ("pierwsza styczność — to jest baseline,
    nie wyrok"); porównanie do poprzedniej sesji pokazuj TYLKO gdy obie
    sesje mają >= 5 pytań.

  good: accuracy >= 50%
    Świętowanie + normalne sekcje + CTA "Utrwal błędne" jeśli są błędne,
    inaczej "Kolejna sesja".

  Progi trzymaj w jednym miejscu (stałe z komentarzem), będę je stroił.

=== 2. HIERARCHIA — kolejność sekcji od góry ===

  a) Werdykt: jedno zdanie dopasowane do wariantu + kontekst
     (przedmiot · tryb · N pytań · czas).
  b) GŁÓWNE CTA — "Utrwal N błędnych pytań". Przy wariancie weak/micro
     to jest pierwszy interaktywny element na ekranie, nad wynikiem.
     Obecne miejsce (stopka pod wszystkim) przestaje być jedyne — na dole
     zostaje duplikat, żeby po doscrollowaniu też był pod ręką.
  c) Wynik: ring "X/N" (surowe liczby, nie procent — "0%" boli bardziej
     niż "0 z 3" i przy małym n kłamie skalą) + JEDEN rząd metryk.
     Metryki o wartości zero NIE renderują się w ogóle (seria 0, powtórki 0,
     +0 XP — nic z tego nie pokazujemy; parada zer to wcieranie soli).
  d) Przebieg sesji (patrz pkt 4).
  e) Pojęcia z sesji (patrz pkt 3).
  f) Pasek pozytywów: streak (jeśli > 0 — "Streak: N dni" ZAWSZE tu jest,
     to często jedyny sukces słabej sesji), XP jeśli > 0, delta gotowości
     jeśli dostępna (patrz pkt 5).

=== 3. "WZMOCNIONE POJĘCIA" — nazwa kłamie, dzielimy ===

Pojęcie z wynikiem 0/3 nie jest "wzmocnione" i użytkownik to widzi —
to podważa zaufanie do wszystkich metryk na ekranie. Podział na dwie grupy:

  "Opanowane w tej sesji"  — pojęcia z accuracy 100% w sesji
  "Do powtórki"            — reszta, sortowana od najgorszych

Format wyniku: "0/3", "1/1" — nie "0 poprawnych z 3 prób" (przy okazji
znika kaleka odmiana "1 poprawnych"). Każde pojęcie w "Do powtórki"
ma mini-akcję "Powtórz →" startującą sesję zawężoną do tego pojęcia —
jeśli istniejący startSession na to pozwala. Jeśli nie pozwala, NIE buduj
nowego trybu sesji — mini-akcja odpada, napisz to w PR i tyle.

=== 4. PRZEBIEG SESJI — z kwadracików w listę ===

Zamiast rzędu numerowanych kwadratów: lista pytań, każdy wiersz =
skrót treści (pierwsze ~80 znaków) + wskaźnik statusu + rozwinięcie
(tap/klik) z pełną treścią, Twoją odpowiedzią, poprawną i wyjaśnieniem.
Dane bierz z tego, co sesja już ma załadowane — ta lista NIE MOŻE dodać
nowego zapytania na pytanie (N+1). Jeśli treści nie ma w stanie klienta,
dociągnij JEDNYM zapytaniem w warstwie 2.

  - Legenda: renderuj wyłącznie statusy występujące w tej sesji.
  - "Pokaż tylko błędne": widoczne dopiero od >= 10 pytań.
  - Wiersze mają wyglądać na klikalne (chevron/hover) — obecne kwadraciki
    nie mają żadnego affordance.

=== 5. GOTOWOŚĆ EGZAMINACYJNA — delta zostaje, poziom wraca do dashboardu ===

Obecna karta (22% + "Na początku drogi" + "100 pytań dziennie") to metryka
globalna wciśnięta w ekran sesyjny — miesza skale. Na podsumowaniu zostaje
JEDNA linijka w pasku pozytywów: "Gotowość: 22% (+0.8% po tej sesji)".
Pełna karta z rekomendacją dzienną żyje na dashboardzie przedmiotu —
jeśli jej tam nie ma, przenieś; jeśli jest, po prostu usuń stąd duplikat.
Delta liczona w warstwie 2/3 — jeśli niedostępna w budżecie czasu,
linijka się nie renderuje. Nie blokuje niczego.

=== 6. SIŁA ZAPAMIĘTANIA — jedno zdanie kontekstu ===

"+64%" obok "20% poprawnych" wygląda jak bug, nawet jeśli matematyka
(SRS: błąd dziś → powtórka → retencja jutro) jest zdrowa. Pod metryką
stały podpis: "N pytań trafiło do harmonogramu powtórek — błędy dziś
budują pamięć na jutro" (N = liczba zaplanowanych powtórek z tej sesji).
Jeśli wartość liczy się z czegoś innego — pokaż mi wzór, ZANIM napiszesz
podpis; podpis ma opisywać prawdę, nie brzmieć dobrze.

=== DOWODY ===

Screeny wszystkich trzech wariantów (micro / weak / good) na realnych
danych + wariant weak dodatkowo w wersji "pierwsza sesja z przedmiotu".
Przy każdym screenie: który wariant, dlaczego się wybrał (wartości progów).
Plus screen stanu ładowania (warstwa 1 widoczna, skeletony warstwy 2).
```

---

## KROK D — kontrola

```
Zadanie kontrolne. Wyniki, nie opisy.

1. Timing end-to-end: ostatnia odpowiedź → paint podsumowania, 3 pomiary,
   sesja 10-pytaniowa. Wszystkie < 1 s?
2. Sesja 3-pytaniowa → wariant micro, bez trendów i porównań. Screen.
3. Sesja 10 pytań / 20% → wariant weak, CTA nad wynikiem, zera ukryte,
   streak widoczny. Screen.
4. Sesja 10 pytań / 90% → wariant good. Screen.
5. Pojęcie 0/3 NIE występuje pod żadnym nagłówkiem sugerującym sukces.
6. Rozwinięcie pytania na liście przebiegu nie strzela osobnym zapytaniem —
   pokaż network tab.
7. mastery_score i readiness testowego usera: identyczne wartości co przed
   całą zmianą, przy tych samych odpowiedziach. Zapytaniem.
8. Wyjątek rzucony w warstwie 3 → podsumowanie renderuje się normalnie.
9. KNNP i OSCE: podsumowania wyglądają i działają jak dotąd, jedyna różnica
   to szybkość i nowy układ — żadnych elementów CEM-owych, które mogłyby
   wyciec z równoległej roboty nad źródłami.
```

---

## Prompt awaryjny — Cursor "zoptymalizował" wyniki

```
Stop. Porównaj mastery_score, readiness i stan FSRS testowego użytkownika
przed i po Twojej zmianie, przy identycznej historii odpowiedzi. Jeśli
którakolwiek wartość się różni — zmieniłeś definicję, nie wydajność.
Wypisz co i cofnij. Optymalizacja ma prawo zmieniać wyłącznie CZAS,
nigdy WYNIK.
```

```

**Claude shared: PROMPT-CURSOR-REDESIGN-PODSUMOWANIA.md**

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

Gotowe — plik masz w konwersacji, a kopia siedzi w projekcie obok pozostałych promptów CEM.

Konstrukcja jest w Twoim sprawdzonym stylu i ma jedną decyzję projektową, którą warto żebyś świadomie kupił: **wydajność idzie PRZED redesignem**, i to z bramką. KROK A to czysty pomiar — Cursor ma obłożyć ścieżkę `completeSessionPostAntares` → `sessionSummaryBuilder` timingami i wkleić tabelę, gdzie giną te 15 sekund, zero naprawiania. Bo podejrzanych jest kilku (pełny recalculate mastery zamiast przyrostowego, readiness w ścieżce odpowiedzi, N+1 na pojęciach, albo — jeśli gdzieś siedzi LLM generujący wskazówki — to on) i naprawa bez pomiaru skończy się "zoptymalizowałem trzy rzeczy, nie wiem która pomogła".

KROK B to architektura trzech warstw: to, co klient już ma po ostatniej odpowiedzi (wynik, przebieg, czasy), renderuje się **natychmiast, bez czekania na serwer**; lekkie rzeczy z bazy (streak, XP, pojęcia) wjeżdżają async w skeletony; a ciężkie przeliczenia (mastery, readiness, FSRS) lecą przez `waitUntil` całkiem poza ekranem — z testem, że wyjątek w tle nie ubija podsumowania i że wartości metryk są co do jednej identyczne jak przed zmianą. KROK C to cały nasz redesign z rozmowy — trzy warianty emocjonalne (micro/weak/good), CTA nad wynikiem, podział "wzmocnionych pojęć", lista pytań zamiast kwadracików, delta gotowości zamiast pełnej karty. KROK D klika i żąda screenów, a na końcu jest prompt awaryjny na klasyka: "zoptymalizowałem" = zmienił definicję metryki zamiast czasu.

[attachment: PROMPT-CURSOR-REDESIGN-PODSUMOWANIA.md]

## Human

krok a:
**15 sekund nie giną w SQL podsumowania.** Zmierzone odczyty PostgREST od ostatniej odpowiedzi do zapisanych insightów to **2,4–3,1 s** (Mac w EU → Supabase `eu-central-1`). Pierwszy ekran w ogóle nie czeka na serwer: klient liczy summary w pamięci i od razu je pokazuje.
Pełna tabela i wykresy są w canvasie obok czatu: [rekonesans latency podsumowania](/Users/miuoshk/.cursor/projects/Users-miuoshk-Documents-Cursor-kursnaldek/canvases/session-summary-latency.canvas.tsx) (to osobny widok z danymi, nie plik w repo).
Nie zmieniałem kodu aplikacji. Nie odpalałem żywej sesji 10 pytań w przeglądarce ani na Vercelu — poniżej są **zmierzone round-tripy tych samych SELECT-ów**, które woła produkcja, na dwóch realnych sesjach z dzisiaj. Zapisy FSRS, `revalidatePath`, `getUser` i `next-intl` są poza tym pomiarem i oznaczone jako niemierzone.
---
## 1. Ścieżka awaitów
Kolejność w runtime:
**A. Klient — pierwszy ekran (0 awaitów HTTP)**
1. `useSessionStudyFlow.ts:206` — `submitAnswerWithRetry` startuje w tle, **nie awaitowane** przed UI.
2. `useSessionStudyFlow.ts:263` → `finishSession` → `buildClientSessionSummary.ts:44` — sync, CPU.
3. `useSessionStudyFlow.ts:100` — `persistSessionSummaryToStorage`.
4. `useSessionStudyFlow.ts:101` → `SessionStudyView.ts:112` — `setInstantSummary` + `router.replace`.
5. `useSessionStudyFlow.ts:106` — **dopiero teraz** `await Promise.allSettled(pendingSaves)` (ostatni `submitAnswer`). Nie blokuje paintu.
6. `scheduleServerSessionComplete.ts:17` — `completeSession(...)` fire-and-forget.
**B. Ostatni `submitAnswer` — blokuje start `completeSession`, nie pierwszy paint**
| plik:linia | co | blokuje HTTP tej akcji |
|---|---|---|
| `submitAnswer.ts:103` | `getTranslations` | tak |
| `submitAnswer.ts:103–107` | `createClient` + `getUser` | tak |
| `submitAnswer.ts:113–119` | `study_sessions.select` | tak |
| `submitAnswer.ts:125–128` | `requireLearningAccessForSubject` (subjects + profiles) | tak |
| `submitAnswer.ts:133–137` | `questions.select` correct/topic | tak |
| `submitAnswer.ts:165–172` | poprzedni `session_answers` | tak |
| `submitAnswer.ts:207–214` | `user_question_progress` | tak |
| `submitAnswer.ts:242–246` | INSERT odpowiedzi | tak |
| `submitAnswer.ts:273` | `persistUserProgressFsrs` → RPC `apply_user_question_review` | tak |
| `submitAnswer.ts:298–325` | `loadMemoryParameterSetById` + `persistShadowMemoryV2` (SELECT v2 + RPC `apply_memory_v2_review`) | tak |
| `submitAnswer.ts:421` | RPC `finalize_learning_answer` (w środku `record_concept_attempt`) | tak |
| `submitAnswer.ts:437–440` | agregat wszystkich odpowiedzi sesji | tak |
| `submitAnswer.ts:452` | UPDATE `study_sessions` | tak |
FSRS karty jest tu, **nie** na complete. `examReadiness.ts` nie ma żadnego await — czysta funkcja.
**C. `completeSession` — blokuje odpowiedź server action, klient już ma ekran**
| plik:linia | co | blokuje HTTP |
|---|---|---|
| `completeSession.ts:31` | `getTranslations` | tak |
| `completeSession.ts:38–42` | `createClient` + `getUser` | tak |
| `completeSession.ts:48–55` | `study_sessions.select` | tak |
| `completeSession.ts:61–64` | access (subjects + profile) | tak |
| `completeSession.ts:81–104` | Promise.all: count ukończonych + `session_answers` + profiles (xp/streak) | tak |
| `completeSession.ts:120–123` | `computeSessionXp` | nie (sync) |
| `completeSession.ts:152–155` | `nextStreakValues` | nie (sync) |
| `completeSession.ts:159–182` | Promise.all UPDATE session + UPDATE profile (XP, streak) | tak |
| `completeSession.ts:214–221` | Promise.all `buildSessionSummary` + profiles xp/streak | tak |
| `sessionSummaryBuilder.ts:49–56` | `study_sessions.select` | tak |
| `sessionSummaryBuilder.ts:62–90` | Promise.all: subject, profile, previousAccuracy, answers | tak |
| `sessionSummaryBuilder.ts:100–106` | **jedno** `questions` + `topics!inner` + `question_concepts(concepts)` | tak |
| `completeSession.ts:238–239` | `revalidatePath("/przedmioty")` + `revalidatePath("/pulpit")` | tak (sync, koszt niezmierzony) |
| `completeSession.ts:252` | `after(...)` | **nie** (spec Next 16) |
| `completeSession.ts:377` | `return { ok, summary }` | — tu klient dostaje XP/pojęcia |
**D. `after()` — nie blokuje HTTP, blokuje footer insightów**
| plik:linia | co | blokuje HTTP |
|---|---|---|
| `completeSession.ts:260–263` | `session_answers ⋈ questions.topic_id` | nie |
| `completeSessionPostAntares.ts:165–169` | mastery BEFORE (tylko affected topics) | nie |
| `completeSessionPostAntares.ts:171` | `getProfileByUserId` (`profiles.*`) | nie |
| `completeSessionPostAntares.ts:173–176` | `loadMemoryParameterSetById` tylko gdy `engine=treatment` | nie |
| `completeSessionPostAntares.ts:177` | `recalculateTopicMastery` | nie |
| `recalculateTopicMastery.ts:85–88` | **wszystkie** `study_sessions.id` usera | nie |
| `recalculateTopicMastery.ts:97–100` | topics ⋈ subjects.product | nie |
| `recalculateTopicMastery.ts:114–121` | per temat: `fetchActiveQuestionsForTopics` (paginacja 1000) | nie |
| `recalculateTopicMastery.ts:136–142` | per temat: UQP `.in(question_id, cały pool tematu)` | nie |
| `recalculateTopicMastery.ts:149–156` | per temat: memory v2, tylko treatment | nie |
| `recalculateTopicMastery.ts:205–209` | `getRetrievability` po wszystkich kartach tematu | nie (CPU) |
| `recalculateTopicMastery.ts:223–228` | per temat: `session_answers` 7 dni `.in(session_id, WSZYSTKIE sesje)` | nie |
| `recalculateTopicMastery.ts:253–275` | upsert `topic_mastery_cache` | nie |
| `recalculateTopicMastery.ts:286–289` | RPC `recompute_topic_mastery_weakness_rank` (**cały** cache usera) | nie |
| `completeSessionPostAntares.ts:182–186` | mastery AFTER | nie |
| `completeSessionPostAntares.ts:190–207` | Promise.all: questions + UQP sesji + leech events | nie |
| `completeSessionPostAntares.ts:273–277` | nazwy tematów sesji | nie |
| `completeSessionPostAntares.ts:285–292` | `generateSessionInsights` | nie (CPU, **bez LLM**) |
| `completeSessionPostAntares.ts:299–302` | `topic_mastery_cache` **cały user** | nie |
| `completeSessionPostAntares.ts:307–311` | topics meta dla całego cache | nie |
| `completeSessionPostAntares.ts:353–357` | `exam_date`, `questions_answered_total` | nie |
| `completeSessionPostAntares.ts:359–363` | **wszystkie** `completed_at` (daysActive) | nie |
| `completeSessionPostAntares.ts:377` | `calculateExamReadiness` | nie (CPU) |
| `completeSessionPostAntares.ts:395–404` | UPDATE `session_insights` | nie |
| `completeSessionPostAntares.ts:417–423` | UPDATE `exam_readiness_score` | nie |
| `completeSession.ts:304` | `refreshReadinessPercentileCache` (po insightach; percentyl kohorty) | nie |
| `completeSession.ts:317–370` | avg_session_hour, velocity, event `session_end` | nie |
**E. Polling UI** — `SessionSummaryClient.ts:115`, `loadSessionAntaresInsights.ts:33–48`: `getTranslations` + `getUser` + `session_insights`. Co 400 ms, max 20 prób (~8 s timeout footera).
---
## 2. Tabela timingów (zmierzone)
Replay na produkcji, 26.08.2026 ~03:40 CEST. Warm-up TLS zrobiony. Zapisy = 0 ms w tabeli, bo ich nie wołałem.
**Sesja A** — inteligentna, 10 pytań, 6 tematów, 101 sesji usera, 922 UQP (`ac12fcb4`, dzisiaj).  
**Sesja B** — inteligentna, 10 pytań, 5 tematów, 446 sesji, 3252 UQP (`538c1b8a`).  
% = udział w stacked sumie odczytów do insightów (A = 3065 ms, B = 2444 ms).
| etap | A ms | A % | B ms | B % |
|---|---:|---:|---:|---:|
| submitAnswer last (6 SELECT-ów) | 340 | 11 | 302 | 12 |
| completeSession: session + access + answers | 510 | 17 | 505 | 21 |
| buildSessionSummary (w tym JOIN pojęć) | 557 | 18 | 263 | 11 |
| profiles xp/streak after | 44 | 1 | 43 | 2 |
| postAntares + mastery w `after()` | 1614 | 53 | 1330 | 54 |
| **suma zmierzonych odczytów do insightów** | **3065** | **100** | **2444** | **100** |
| FSRS RPC / upsert / `revalidatePath` / `getUser` | nie mierzone | — | nie mierzone | — |
| pierwszy paint klienta | &lt;16 ms CPU | 0 | &lt;16 ms CPU | 0 |
Najcięższy pojedynczy etap w `after()`: `recalculateTopicMastery` wall **544 ms (A) / 631 ms (B)**. W B temat BIOF-S2 (207 pytań, IN 446 sesji) = **537 ms**, z czego `session_answers` 7 dni = **396 ms**. SQL `EXPLAIN ANALYZE` tego samego 7-dniowego wariantu: **136 ms** w Postgresie — reszta to PostgREST + `.in()` z setkami UUID.
RPC `recompute_topic_mastery_weakness_rank` na userze B: **6 ms** w bazie.
**Nie odtworzyłem 15 s.** Jeśli to realne na Vercelu, giną poza tym pomiarem: zapisy ostatniej odpowiedzi, `getUser`/`getTranslations` na każdej akcji, `revalidatePath`, cold start, RTT US→EU, polling. To hipotezy na KROK B, nie liczby.
---
## 3. Odpowiedzi a–e
**a)** Klient dostaje ekran **od razu** z pamięci. Server action `completeSession` liczy XP/streak/listę/pojęcia **zanim** odda JSON, ale klient tego nie awaituje do pierwszego paintu. Gotowość, retrievability i insighty są w `after()` i klient je **doładowuje** pollingiem. Jeśli `after()` na Vercelu jednak trzyma response, HTTP completeSession puchnie o te 1,3–1,6 s (+ zapisy) — tego nie zmierzyłem na platformie.
**b)** Tylko z tej sesji, klient już ma: poprawność, czasy, teksty pytań/opcji, accuracy, duration, XP sesji, breakdown tematów, najdłuższa seria, daily plan. Z bazy, klient nie ma: `previousAccuracy`, `is_first_exposure` / liczba nowych vs powtórek, **wzmocnione pojęcia**, `examReadiness`, `retrievabilityGain`, `masteryDelta`, leeche, kalibracja, prawdziwy streak/XP po zapisie.
**c)** Wymagają bazy: XP (przyrostowy `xp + xpEarned`), streak (przyrostowy z `last_active_date`), mastery (**pełne** przeliczenie puli każdego dotkniętego tematu, nie delta), readiness (**pełne** z całego cache + wszystkie `completed_at`), siła zapamiętania (średnia R z kart tematu po pełnym UQP). FSRS per pytanie jest przyrostowe na `submitAnswer`, nie na complete.
**d)** **Nie.** Żadnego LLM. `calibrationTip` / `nextSessionFocus` to stringi z `generateSessionInsights` (sync). Główny podejrzany na 15 s **nie jest** zewnętrznym API.
**e)** **Tylko tematy sesji**, równolegle. A: 6 z 45 w cache. B: 5 z 48. Potem ranking RPC nad **całym** cache usera. `calculateExamReadiness` czyta **wszystkie** wiersze `topic_mastery_cache` usera, nie tylko sesję.
**N+1:** wzmocnione pojęcia i lista pytań = **jedno** zapytanie z embedem (`questions` + `topics!inner` + `question_concepts(concepts)`), nie pętla po pytaniach. Mastery = pętla po **tematach** (3–4 query na temat). To nie N+1 pytań.
Nic nie naprawiałem.

## Assistant

Świetny rekonesans — dokładnie po to była bramka, bo mój KROK B celował w zły cel. Pierwszy paint jest natychmiastowy, LLM-a nie ma, N+1 nie ma. Czyli to, na co czekasz "kilkanaście sekund", to **footer z wskazówkami/gotowością**, a jego opóźnienie składa się z łańcucha: ostatni `submitAnswer` (13 sekwencyjnych awaitów!) → `completeSession` (kolejne ~15 sekwencyjnych) → cały `after()` (mastery + readiness + zapisy) → dopiero na KOŃCU tego łańcucha INSERT do `session_insights` → polling co 400 ms go łapie. I teraz kluczowa dziura w pomiarze: Cursor mierzył **Mac EU → Supabase EU**, a produkcja to **funkcja Vercela → Supabase**. Jeśli funkcje siedzą w domyślnym `iad1` (Wirginia), to każdy z tych ~40 sekwencyjnych round-tripów kosztuje ~100 ms zamiast ~5 ms — i masz swoje 15 sekund jak w banku, z geografii, nie z SQL-a. Do tego polling ma timeout 20×400 ms = 8 s, więc jeśli `after()` na Vercelu trwa dłużej, footer *zawsze* wisi do limitu.

Piszę KROK B v2 pod te fakty.

**Claude created `PROMPT-CURSOR-KROK-B-PO-REKONESANSIE.md`**

```markdown
# KROK B po rekonesansie — wersja 2

**Ten plik zastępuje KROK B z `PROMPT-CURSOR-REDESIGN-PODSUMOWANIA.md`.**
Rekonesans (KROK A) unieważnił jego założenia: pierwszy paint jest
natychmiastowy, LLM-a nie ma, N+1 pytań nie ma, warstwy klient/async/tło
w dużej mierze JUŻ istnieją. Problem to nie architektura ekranu, tylko
**czas do footera z wskazówkami** — i ten czas nie został jeszcze zmierzony
tam, gdzie powstaje: na platformie.

Nowa definicja celu: **footer insightów widoczny < 3 s (p50) / < 5 s (p95)
od ostatniej odpowiedzi, mierzone na produkcji.** Pierwszego paintu nie
ruszamy — jest dobry.

Kolejność: B0 (pomiar na platformie) → B1 (konfiguracja i polling) →
B2 (łańcuchy awaitów i RPC) → B3 (kontrola). B0 ma bramkę.

---

## KROK B0 — pomiar tam, gdzie boli [BRAMKA]

```
Zadanie: zmierz na PLATFORMIE to, czego replay z Maca nie mógł pokazać.
Rekonesans zmierzył odczyty Mac(EU) → Supabase(eu-central-1) = 2,4–3,1 s.
Użytkownik czeka ~15 s. Różnica siedzi w jednym z czterech miejsc i chcę
wiedzieć w którym, zanim cokolwiek przebudujemy.

1. TOPOLOGIA — sprawdź konfigurację, zero kodu:
   a) W jakim regionie wykonują się funkcje/server actions na Vercelu?
      (vercel.json / ustawienia projektu / nagłówek x-vercel-id z realnego
      requestu — on zawiera kod regionu). Supabase jest w eu-central-1.
      Jeśli funkcje są w iad1 (domyślny), KAŻDY z ~40 sekwencyjnych
      round-tripów do bazy kosztuje ~90–110 ms zamiast ~2–5 ms.
      Sama ta różnica wyjaśnia całe 15 sekund. To jest hipoteza nr 1.
   b) Runtime: node czy edge? Fluid compute włączony?
   c) Czy `after()` na obecnym planie/konfiguracji na pewno wykonuje się
      PO odpowiedzi, czy degraduje do wykonania w request-scope?
      Nie odpowiadaj spec-em Next 16 — pokaż w logach produkcyjnych
      timestamp zakończenia HTTP completeSession vs timestamp pierwszego
      zapytania z after(). Rekonesans sam to oflagował jako niezmierzone.

2. INSTRUMENTACJA — dodaj logi czasu (console.time albo jeden helper
   logSpan(nazwa, ms)), commit osobny, do zdjęcia po pomiarze:
   - submitAnswer (ostatni): total + suma awaitów
   - completeSession: total HTTP (od wejścia do return)
   - after(): od startu do UPDATE session_insights
   - polling: timestamp setInstantSummary → timestamp otrzymania insightów
   Loguj też liczbę prób pollingu i czy trafił timeout (20 × 400 ms = 8 s).

3. Odpal 3 realne sesje 10-pytaniowe przez przeglądarkę na deploymencie
   (preview z produkcyjną bazą albo produkcja — powiedz, którego użyłeś)
   i wklej tabelę: sesja | region | submitAnswer ms | completeSession ms |
   after() ms | polling: próby/timeout | czas do footera łącznie.
   Jedna z sesji ma być pierwszą po >15 min ciszy — chcę zobaczyć cold start
   osobno, nie uśredniony.

NIC nie optymalizuj. Jeden commit z logami, tabela, koniec.
```

> **[BRAMKA]** Po tabeli decyduję, co z B1/B2 wchodzi. Jeśli pomiar pokaże
> region mismatch — B1a robimy NATYCHMIAST i mierzymy jeszcze raz, zanim
> w ogóle dotkniemy kodu z B2. Możliwe, że po samym B1 problem znika
> i B2 robimy w wersji minimalnej albo wcale.

---

## KROK B1 — konfiguracja i polling (tanie, odwracalne)

```
Zadanie: trzy poprawki, które nie dotykają logiki domenowej.

=== B1a. REGION ===
Jeśli B0 potwierdził mismatch: przypnij funkcje do regionu Supabase
(fra1 — Frankfurt, tam gdzie eu-central-1). W Next: export const
preferredRegion na odpowiednich route'ach/actions albo globalnie
w vercel.json. Pokaż diff konfiguracji i wynik ponownego pomiaru B0.3
po deployu. UWAGA: jeśli macie użytkowników poza EU, napisz mi to
w PR — decyzja o regionie to trade-off, chcę go podjąć świadomie,
ale baza i tak jest w EU, więc funkcje przy bazie to prawie na pewno
poprawny kierunek.

=== B1b. POLLING → coś, co nie strzela w sufit ===
Dziś: 400 ms × 20 prób = twardy sufit 8 s. Jeśli after() trwa 9 s,
użytkownik ZAWSZE dostaje timeout, choć dane pojawiają się sekundę później.
Zmień na: pierwsze próby co 300 ms przez 3 s, potem co 1000 ms, łącznie
do 30 s. Po wyczerpaniu — nie pusty footer, tylko przycisk "Odśwież
wskazówki" robiący jeszcze jedną próbę. Rozważ też (jedno zdanie w PR,
czy się da bez przebudowy): Supabase Realtime na session_insights zamiast
pollingu — subskrypcja na UPDATE tego jednego wiersza. Jeśli tak,
polling zostaje jako fallback.

=== B1c. WCZEŚNIEJSZY ZAPIS INSIGHTÓW ===
UPDATE session_insights jest dziś na SAMYM KOŃCU łańcucha after() —
polling czeka na mastery + readiness + percentyl, choć część wskazówek
(generateSessionInsights to czysty CPU na danych sesji) jest gotowa
dużo wcześniej. Podziel zapis na dwa:
  1) natychmiast po generateSessionInsights: zapisz wskazówki sesyjne
     (kalibracja, focus, leeche) — footer ma co pokazać po ~1 RT,
  2) po readiness: dopisz gotowość/deltę/percentyl UPDATE-em tego samego
     wiersza.
Footer renderuje to, co już jest, i doładowuje resztę — skeleton tylko
na brakujących polach, layout nie skacze. Jeśli klient dziś traktuje
insighty jako wszystko-albo-nic, popraw typ na pola opcjonalne.

CZEGO NIE ROBISZ: nie zmieniasz treści wskazówek, definicji readiness
ani niczego w mastery. Przesuwamy zapisy w czasie, nie wyniki.
```

---

## KROK B2 — łańcuchy awaitów i tłuste zapytania

```
Zadanie: skróć łańcuch sekwencyjnych round-tripów. Wchodzi w grę TYLKO to,
co B0 pokazał jako istotne — nie rób wszystkiego "bo było w promptcie".
Kolejność wg zmierzonego kosztu.

=== B2a. completeSession przed odpowiedzią: ~10 RT → 1–2 RT ===
Blok completeSession.ts:38–221 to sekwencja: session → access → Promise.all
(count/answers/profile) → UPDATE-y → buildSessionSummary (który CZYTA
study_sessions DRUGI RAZ i robi własne Promise.all). Zbij odczyty w jedną
funkcję SQL (RPC complete_session_reads albo widok) zwracającą jednym
strzałem: sesję, dostęp, odpowiedzi, profil, previousAccuracy, pytania
z pojęciami. UPDATE-y (session, profile XP/streak) — drugi strzał,
też może być jeden RPC. buildSessionSummary przestaje czytać bazę
samodzielnie — dostaje dane w argumencie. Sygnatury publiczne bez zmian.

=== B2b. recalculateTopicMastery: dwie znane szpile ===
1) session_answers 7 dni z .in(session_id, [446 UUID]) = 396 ms przez
   PostgREST vs 136 ms w Postgresie. Przenieś do RPC z JOIN-em:
   session_answers ⋈ study_sessions WHERE user_id = $1
   AND completed_at > now() - interval '7 days' — bez tablicy UUID
   w URL-u. Sprawdź przy okazji (jedno zdanie w PR), czy session_answers
   ma user_id — jeśli ma, JOIN w ogóle zbędny.
2) Pobieranie WSZYSTKICH study_sessions.id usera (rekonesans: 101/446 id)
   tylko po to, żeby budować te IN-y — po przejściu na RPC z JOIN-em
   ten SELECT znika. Usuń go.
Definicje mastery zostają co do bita — patrz test w B3.

=== B2c. readiness: wszystkie completed_at → jeden agregat ===
completeSessionPostAntares.ts:359–363 ściąga wszystkie completed_at
usera, żeby policzyć daysActive. Zamień na SELECT count(DISTINCT
date_trunc('day', completed_at)) — jedna liczba zamiast tysięcy wierszy
rosnących z każdym dniem używania apki. To samo sprawdź dla
questions_answered_total.

=== B2d. submitAnswer: 13 sekwencyjnych awaitów ===
Ścieżka z rekonesansu ma wyraźne grupy niezależnych odczytów
(study_sessions / access / questions / poprzednie odpowiedzi / UQP) —
zrównoleglij w Promise.all to, co od siebie nie zależy. Zapisy (INSERT
odpowiedzi → FSRS RPC → finalize) zostają sekwencyjne, jeśli kolejność
ma znaczenie — ustal to i napisz w PR, nie zgaduj. To dotyczy KAŻDEGO
pytania w sesji, nie tylko ostatniego — zysk × 10.

=== B2e. getTranslations/getUser na każdej akcji ===
Zmierz (jest w logach z B0), ile kosztują. Jeśli >50 ms na akcję —
sprawdź, czy createClient+getUser da się wywołać raz i przekazywać;
jeśli to architektura server actions wymusza per-call, odpuść i napisz
dlaczego. Nie przebudowuj auth dla 20 ms.

CZEGO NIE RUSZASZ: definicje mastery_score, readiness, FSRS, ANTARES,
treści wskazówek, revalidatePath (zmierzony koszt najpierw — jeśli drogi,
zgłoś, zdecydujemy osobno).
```

---

## KROK B3 — kontrola

```
Zadanie kontrolne. Wyniki, nie opisy.

1. Powtórz pomiar B0.3 (3 sesje, w tym jedna po cold starcie) na wersji
   po zmianach. Tabela przed/po obok siebie. Cel: footer < 3 s p50,
   < 5 s p95, cold start < 8 s.
2. Test zgodności co do bita: dla testowego usera z realną historią —
   mastery_score, avg_retrievability, weakness_rank wszystkich tematów
   oraz exam_readiness_score liczone starą i nową ścieżką na TYCH SAMYCH
   danych. Zero różnic. Zapytaniem, nie deklaracją.
3. XP i streak po sesji: identyczne wartości przed/po zmianie.
4. Wyjątek rzucony w after() → podsumowanie i footer degradują się
   z wdziękiem: wskazówki sesyjne z B1c są (zapisane przed wyjątkiem?
   pokaż), przycisk "Odśwież" działa, ekran się nie wywala.
5. Polling: zasymuluj after() trwający 12 s (sleep w dev) — footer
   dostaje dane po ~12 s zamiast wiecznego timeoutu po 8 s.
6. Logi czasu z B0: zdjęte albo za flagą DEBUG — nie zostawiamy
   console.time na produkcji.
7. Sesja KNNP i OSCE: przechodzi, wyniki bez zmian.
```

---

## Prompt awaryjny — "szybciej, ale inaczej"

```
Stop. Porównaj mastery_score, weakness_rank, exam_readiness_score, XP
i streak testowego użytkownika przed i po Twojej zmianie, przy identycznej
historii. Jakakolwiek różnica = zmieniłeś definicję, nie wydajność.
Wypisz którą i cofnij. Optymalizacja zmienia wyłącznie CZAS, nigdy WYNIK.
```

---

## Notatka do KROKU C (redesign)

KROK C z pierwotnego pliku zostaje w mocy z jedną korektą: sekcja
o "warstwach" jest już w dużej mierze zaimplementowana (instant summary
z pamięci klienta + polling insightów), więc KROK C buduje na istniejącym
mechanizmie — wariant micro/weak/good, hierarchia CTA, podział pojęć,
lista pytań, delta gotowości. Do tego dochodzi jedno: footer wskazówek
po B1c renderuje się progresywnie (najpierw wskazówki sesyjne, potem
gotowość) — zaprojektuj skeleton tych dwóch pól tak, żeby layout nie
skakał.

```

**Claude shared: PROMPT-CURSOR-KROK-B-PO-REKONESANSIE.md**

_[Claude used Projects]_

Masz plik — wklej Cursorowi KROK B0 i czekaj na tabelę, reszta jest zbramkowana.

Mój werdykt po tym rekonesansie, w jednym ciągu przyczynowo-skutkowym: raport jest solidny, ale zmierzył **nie tę trasę**. Replay szedł Mac(EU) → Supabase(EU), a produkcyjne 15 sekund powstaje na trasie funkcja Vercela → Supabase. W ścieżce od ostatniej odpowiedzi do zapisu insightów jest ~40 *sekwencyjnych* round-tripów do bazy (13 w submitAnswer, ~15 w completeSession, reszta w after()). Przy funkcjach obok bazy to grosze; przy domyślnym regionie Vercela (iad1, Wirginia) każdy kosztuje ~100 ms — 40 × 100 ms = 4 s samego pingowania przez Atlantyk, a z zapisami, cold startem i pollingiem masz komplet do 15 s. Dlatego B0 każe najpierw sprawdzić region (to potencjalnie fix jednolinijkowy w vercel.json) i zweryfikować w logach, czy `after()` naprawdę odpala się po odpowiedzi, bo to Cursor sam oflagował jako niezmierzone.

Dwie rzeczy warte uwagi niezależnie od regionu: polling ma twardy sufit 8 s (20×400 ms), więc jeśli after() trwa 9 s, footer *zawsze* kończy timeoutem, mimo że dane są sekundę później — B1b to naprawia. I zapis `session_insights` jest na samym końcu łańcucha, choć wskazówki sesyjne (czysty CPU) są gotowe na starcie — B1c dzieli zapis na dwa, więc footer dostaje pierwszą treść po jednym round-tripie, a gotowość dojeżdża. Jest szansa, że po samym B1 problem zniknie i B2 (RPC, zrównoleglenie awaitów) zrobicie w wersji minimalnej.

[attachment: PROMPT-CURSOR-KROK-B-PO-REKONESANSIE.md]

## Human

B0 - Sprawdzenie CLI potwierdziło, czemu nie było tabeli z trzech sesji: `vercel whoami` padł na `fetch failed`, token `gh` w keyringu jest nieważny, a Playwright nie jest zainstalowany w projekcie.
Logi `[perf]` z preview nadal trzeba zebrać z dashboardu Vercela i konsoli przeglądarki po Twoim logowaniu (preview jest za SSO).

## Assistant

Klasyka — Cursor doszedł do ściany, za którą potrzebne jest zalogowane konto, nie agent w terminalu. Instrumentacja jest, brakuje tylko zebrania danych, a to jest robota na 5 minut z przeglądarką. Dobra wiadomość: **jedną rzecz możesz sprawdzić od razu, bez żadnych sesji** — wejdź na dashboard Vercela → projekt → Settings → Functions → "Function Region". Jeśli zobaczysz tam "Washington, D.C. (iad1)", to mamy głównego winnego czarno na białym, bo baza siedzi we Frankfurcie. Alternatywnie: otwórz apkę, DevTools → Network → dowolny request → nagłówek odpowiedzi `x-vercel-id` — kod regionu jest w nim zaszyty (np. `fra1::` vs `iad1::`).

Co do zebrania pełnych pomiarów — są dwie drogi i tu decyzja należy do Ciebie:

**Claude asked:** Jak zbieramy pomiary [perf] z preview?
- Ja, przez Twojego Chrome'a (Rekomendowane): Zalogujesz się do preview w Chrome, a ja przeklikam 3 sesje po 10 pytań, odczytam logi [perf] z konsoli i złożę tabelę. Wymaga zgody rozszerzenia Claude in Chrome na tę domenę.
- Sam ręcznie, daj mi checklistę: Dostaniesz krótką instrukcję krok po kroku: co kliknąć, skąd skopiować logi z konsoli i z dashboardu Vercela, co wkleić Cursorowi.
- Najpierw tylko region: Sprawdzasz sam Function Region w ustawieniach Vercela (30 sekund). Jeśli to iad1 — przepinamy na fra1 i mierzymy dopiero PO deployu, żeby nie mierzyć dwa razy.

_[Claude used Skill]_

_[Claude used ToolSearch]_

_[Claude used mcp__claude-in-chrome__tabs_context_mcp]_

Zatrzymuję się na starcie: rozszerzenie Claude in Chrome nie jest podłączone, więc nie widzę Twojej przeglądarki. Żebym mógł przeklikać te sesje, potrzebuję trzech rzeczy:

1. Rozszerzenie **Claude in Chrome** zainstalowane i włączone (https://claude.ai/chrome) — jeśli właśnie je instalujesz, zrestartuj Chrome'a po instalacji.
2. W Chrome zalogowany na **to samo konto claude.ai** co tutaj.
3. **Ty logujesz się do preview** (Vercel SSO) w Chrome i zostawiasz otwartą kartę — ja nie mogę i nie będę przechodzić przez logowanie, to Twoja sesja; ja tylko przejmę sterowanie już zalogowaną apką.

Jak będziesz gotowy, napisz "gotowe" i podaj URL preview (albo po prostu zostaw kartę z nim otwartą — znajdę ją). Plan na moją część: 3 sesje po 10 pytań (jedna po ~15 min przerwy na cold start), po każdej czytam z konsoli logi `[perf]` i timing pollingu, do tego złapię `x-vercel-id` z nagłówków, żeby od razu potwierdzić region — i składam tabelę dla Cursora.

W międzyczasie możesz sam rzucić okiem na Vercel → Settings → Functions → Function Region. Jeśli tam świeci `iad1`, wynik pomiaru znamy w 90% z góry — ale i tak go zrobimy, bo potrzebujemy liczb "przed", żeby po przepięciu na `fra1` pokazać różnicę.

## Human

<local-command-stdout>Set model to claude-opus-5</local-command-stdout>

## Human

czyli zmieniamy tu na europe?

[attachment: Zrzut ekranu 20260826 o 11.34.18.png]

## Assistant

Tak. **Frankfurt — `fra1` (eu-central-1)** — czyli dokładnie ten sam region, w którym siedzi Supabase. Rozwiń "Europe", zaznacz Frankfurt, **odznacz iad1**, Save, a potem redeploy (sam napis na górze mówi, że bez nowego deploymentu nic się nie zmieni).

Jedna rzecz, która jest tu kontrintuicyjna i warto ją zrozumieć, żeby nie zrobić gorzej: masz Pro, więc kusi, żeby zaznaczyć kilka regionów "bliżej użytkowników". **Nie rób tego.** Twoje funkcje to nie jest kod liczący coś lokalnie — to jest ~40 sekwencyjnych round-tripów do bazy. Więc decydujące jest nie to, jak daleko funkcja ma do studenta, tylko jak daleko ma do Postgresa. Student z Warszawy → funkcja we Frankfurcie (~20 ms) → baza obok (~2 ms). Ten sam student przy iad1: → funkcja w Wirginii (~100 ms) → baza z powrotem przez Atlantyk (~100 ms × 40 zapytań). Jeden hop na starcie jest tani, czterdzieści hopów w łańcuchu już nie. A gdybyś zaznaczył oba regiony, część ruchu wracałaby do Wirginii i miałbyś losowo raz szybko, raz 15 sekund — czyli najgorszy możliwy wariant do debugowania.

Po redeployu po prostu zrób jedną sesję 10-pytaniową i policz na oko, ile czekasz na wskazówki. Jeśli spadnie z ~15 s do ~2-3 s, to mamy potwierdzoną diagnozę i cały KROK B2 (przepisywanie zapytań na RPC, zrównoleglanie awaitów) możemy odłożyć albo zrobić w wersji minimalnej. Jeśli nadal wisi kilkanaście sekund — wracamy do pomiarów, bo wtedy winowajca jest gdzie indziej (najpewniej `after()` wykonywany w request-scope albo ten twardy sufit pollingu na 8 s).

Zostaw mi znać, co wyszło po deployu — i tak czy siak warto potem wejść w B1b i B1c, bo polling z sufitem 8 s to bomba z opóźnionym zapłonem niezależnie od regionu: jak baza kiedyś zwolni pod obciążeniem, footer znowu zacznie pokazywać timeout zamiast danych.

## Human

o kurwa. ale błyskawicznie przeszlo xD

## Assistant

Hahaha, no i masz — 15 sekund czekania kontra jeden checkbox. Każde zapytanie latało do Wirginii i z powrotem, a przy ~40 sekwencyjnych round-tripach w łańcuchu to się mnożyło w te kilkanaście sekund. Klasyk, na który nabija się pół internetu: Vercel domyślnie daje `iad1`, a bazę zakłada się we Frankfurcie, bo "jesteśmy w Europie" — i nikt tych dwóch faktów nie zestawia.

Dopiszę to do projektu, żeby nie zginęło.

_[Claude used Read]_

_[Claude used Edit]_

_[Claude used Projects]_

Zapisane w projekcie z inwariantem na przyszłość: **region funkcji = region bazy**, do sprawdzenia jako pierwsza rzecz przy każdym nowym projekcie Vercela (bo domyślnie zawsze wskoczy `iad1`).

Co to znaczy dla planu: KROK B0 i B2 możesz w zasadzie odpuścić — problemu nie ma, a przepisywanie zapytań na RPC to ryzyko dla definicji metryk bez realnego zysku. Zostawiłbym natomiast **B1b i B1c**, bo one nie są o szybkości tylko o odporności: polling ma sufit 8 s (20 × 400 ms), więc w dniu, w którym baza zwolni pod obciążeniem albo `after()` się wydłuży, footer znowu zacznie pokazywać timeout — mimo że dane byłyby sekundę później. Region naprawił dziś, nie zabezpieczył na jutro.

I teraz najciekawsze: skoro ekran ładuje się błyskawicznie, **KROK C (redesign) ma sens od zaraz** — trzy warianty micro/weak/good, CTA nad wynikiem, podział "wzmocnionych pojęć" na opanowane vs do powtórki, lista pytań zamiast kwadracików. Prompt na to masz w pierwszym pliku. Odpalamy?

## Human

<local-command-stdout>Set model to claude-fable-5</local-command-stdout>

## Human

tak wygląda po redesignie. co jeszcze zrobic nalezy?

[attachment: Zrzut ekranu 20260826 o 12.09.29.png]

[attachment: Zrzut ekranu 20260826 o 12.09.25.png]

[attachment: Zrzut ekranu 20260826 o 12.09.19.png]

## Assistant

No proszę — z ekranu-prokuratora zrobił się ekran-trener. Werdykt z kontekstem, CTA na górze i zdublowane na dole, "5 z 10" zamiast procentu, metryki w jednym rzędzie bez zer, lista pytań z rozwijanymi wyjaśnieniami zamiast kwadracików, legenda tylko z obecnymi stanami, pojęcia podzielone na "Opanowane" i "Do powtórki" z "Powtórz →", pasek pozytywów ze streakiem. A podpis pod siłą zapamiętania — "błąd też podnosi R, bo karta wraca do harmonogramu" — to dokładnie to zdanie, które zamienia podejrzaną metrykę w lekcję o SRS. Prawie cała lista odhaczona.

To, co zostało, ułożę od najważniejszego:

**1. Gotowość: 20% (−11% po tej sesji) — to jest nowy "0/3 wzmocnione".** Ten sam typ zgrzytu, który zabiliśmy na starcie: student robi sesję na 50%, wzmacnia 10 kart, a apka mówi mu, że jego gotowość *spadła o 11%*. Po pierwsze zaufanie — jak jedna 34-sekundowa sesja rusza globalną metrykę o 11%, to metryka jest albo przeliczana z nieświeżego "przed" (podejrzewam: cache sprzed naprawy regionu / stary wiersz), albo za bardzo rozedrgana, żeby pokazywać deltę per sesja. Po drugie psychologia — ujemna delta w **pasku pozytywów** to sabotaż własnego designu. Po trzecie matematyka — 22%→20% to −2 punkty procentowe, skąd −11%? Względne vs bezwzględne się miesza. Do zbadania u źródła, a do czasu wyjaśnienia: pokazuj deltę tylko, gdy dodatnia, w punktach procentowych; przy ujemnej — sam poziom.

**2. Kropki zielona/czerwona to za mało — daltonizm.** Robisz produkt dla medyków: ~8% mężczyzn ma zaburzenia widzenia czerwień–zieleń i Twoja lista przebiegu jest dla nich jednolita. Dodaj kształt/ikonę (✓/✗) obok koloru. Dwie minuty roboty, realna dostępność.

**3. Warianty micro i weak — screeny pokazują tylko "good".** Trzeba przeklikać sesję 3-pytaniową (czy trendy i porównania faktycznie znikają) i sesję <50% (czy CTA i ton się zmieniają). Plus edge case: sesja 10/10 — "Utrwal 0 błędnych pytań" nie ma prawa się wyrenderować, CTA musi przeskoczyć na "Kolejna sesja", a sekcja "Do powtórki" zniknąć, nie pokazać się pusta.

**4. Drobnica do szlifu:** przy pytaniu *poprawnym* rozwinięcie pokazuje "Twoja odpowiedź" i "Poprawna" z identyczną treścią — redundancja, wystarczy jedna linia z ✓; sprawdzić, czy rozwinięcie pytania nie strzela osobnym zapytaniem per klik (N+1 — wyjaśnienia powinny przyjść w jednym zapytaniu warstwy 2); i rzut oka na mobile, bo ekran jest teraz dłuższy, a studenci klikają sesje głównie na telefonie.

**5. Zaległe z wydajności: B1b + B1c.** Region naprawił dziś, ale polling wciąż ma sufit 8 s i insighty wciąż zapisują się na końcu łańcucha — to zostaje jako zabezpieczenie na dzień, w którym baza zwolni.

Chcesz, żebym złożył to w gotowy prompt kontrolno-poprawkowy dla Cursora (KROK C2 + D w jednym), w tej samej konwencji co poprzednie — z dowodami i bramką na punkt 1, bo tam trzeba najpierw diagnozy, a nie fixa?

## Human

tak, bo jednak wskaźnik procentowy by się przydał i większą czcionką podsumowanie - tu warto napisać z 30 różnych tekstów, którymi mozna rotować jako nagłówek

## Assistant

Jasne — dopisuję do tego procent w ringu, większą typografię werdyktu i pulę rotowanych nagłówków. Teksty napiszę sam, od razu do wklejenia — to robota na copywritera, nie na Cursora, bo on wygeneruje 30 wariantów "Świetnie Ci idzie!" i będzie po klimacie.

**Claude created `PROMPT-CURSOR-KROK-C2-D-SZLIF.md`**

```markdown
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

=== 6. MOBILE PASS ===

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
7. Mobile 375px: screeny z C2b pkt 6.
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

```

**Claude shared: PROMPT-CURSOR-KROK-C2-D-SZLIF.md**

_[Claude used Projects]_

Gotowe — plik w konwersacji i w projekcie. Kilka decyzji, które podjąłem w środku, żebyś wiedział, co kupujesz:

**Nagłówków jest 34, nie 30, i są podzielone na 5 wariantów** — micro (5), weak (9), good (9), great (6), perfect (5). Rozbiłem Twoje "good" na good/great/perfect, bo "Dobra robota" przy 50% i przy 95% to dwa różne światy — a pula weak jest największa celowo: to tam student najczęściej wraca i tam powtarzalność tekstu najbardziej by raziła. Każdy tekst trzyma linię "trener, nie prokurator": weak nie udaje, że jest super, tylko reframe'uje błąd jako mapę do powtórki ("Wiesz już dokładnie, czego nie wiesz. To więcej, niż miałeś przed sesją").

**Rotacja jest deterministyczna** — `hash(sessionId) % pula`, nie `Math.random()`. To ważny detal: losowanie na renderze sprawiłoby, że nagłówek zmienia się przy każdym odświeżeniu strony i refetchu, co wygląda jak glitch. Hash z ID sesji daje "losowość" między sesjami, ale kamienną stabilność w obrębie jednej — i jest w KROKU D punkt kontrolny, który to sprawdza (3× refresh = ten sam tekst).

**Procent wraca do środka ringu**, "5 z 10 poprawnych" schodzi pod spód — masz szybki skan i uczciwość małej próbki jednocześnie. I dopisałem Cursorowi wprost: "nie redaguj, nie ulepszaj, nie dopisuj wykrzykników" — bo bez tego zdania dostaniesz z powrotem 34 warianty "Świetnie Ci idzie! 🎉".

Bramka na deltę gotowości została na czele pliku — wklej C2a osobno i poczekaj na liczby, zanim puścisz resztę. Mam przeczucie, że "przed" bierze się ze starego wiersza cache'u (możliwe, że jeszcze z czasów, gdy `after()` umierał w drodze przez Atlantyk), a wtedy fix jest u źródła, nie w UI.

## Human

ja bym zrobił 3 CTA na dole. w kolejności: Następna sesja (i wrzuca te same parametry tetsu), Utrwal [X] błędnych 
i pod tym powrót do przedmiotu już bez buttona tylko tekstem jak teraz. co sadzisz?

## Assistant

Kierunek bardzo dobry — trzy poziomy wagi wizualnej (button, button, tekst) to klasyczna, zdrowa hierarchia i dokładnie tak powinien wyglądać "dworzec przesiadkowy" na końcu ekranu. Ale kolejność zrobiłbym **dynamiczną, nie sztywną** — i to nie jest czepialstwo estetyczne, tylko pedagogika:

Nad tym blokiem świeci napis "REKOMENDOWANA NASTĘPNA AKCJA". Jeśli po sesji na 20% pierwszym, najjaśniejszym przyciskiem jest "Następna sesja", to apka *rekomenduje* budowanie piętra na pękniętym fundamencie — a student (zwłaszcza taki z ADHD, znasz to lepiej niż ktokolwiek) zawsze kliknie pierwszą świecącą rzecz, bo "następna" daje dopaminę, a "utrwal błędne" pachnie obowiązkiem. Tymczasem po słabej sesji jedyną sensowną rekomendacją jest domknięcie błędów, póki świeże. Po sesji 90%+ jest odwrotnie — błędów mało albo zero i naturalnym krokiem jest jazda dalej.

Więc moja wersja Twojego pomysłu: **te same trzy elementy, ale primary (złoty, wypełniony) i secondary (ghost/outline) zamieniają się miejscami zależnie od wariantu.** Weak/good: "Utrwal X błędnych" złoty na górze, "Następna sesja" ghost pod nim. Great/perfect: "Następna sesja" złoty, "Utrwal" ghost (a przy zerze błędnych w ogóle znika). Micro: zamiast "Następnej sesji" — "Dokończ do pełnej sesji". "Wróć do przedmiotu" zawsze trzeci, zawsze tekstem — to jest wyjście awaryjne, nie akcja, i słusznie nie chcesz mu dawać przycisku. Dzięki temu napis "rekomendowana akcja" nigdy nie kłamie, a obie drogi są zawsze o jeden klik.

I jeden detal techniczny do przypilnowania: "Następna sesja z tymi samymi parametrami" musi przechodzić przez normalny start sesji (te same parametry = ten sam zakres, tryb i liczba pytań — ale ANTARES dobiera *nowe* pytania), a nie replay tych samych dziesięciu.

Dopisuję to do promptu:

_[Claude used Edit]_

_[Claude used Edit]_

Numeracja już się poprawiła w pierwszej edycji. Dokładam jeszcze punkt kontrolny do KROKU D:

_[Claude used Edit]_

**Claude shared: PROMPT-CURSOR-KROK-C2-D-SZLIF.md**

_[Claude used Projects]_

Zaktualizowany plik masz w konwersacji i w projekcie. W skrócie, co doszło: sekcja 6 z pełną specyfikacją trójpoziomowego bloku (z tabelkami per wariant, żeby Cursor nie musiał niczego interpretować), zastrzeżenie o parametrach branych z bieżącej sesji zamiast z globalnego stanu (klasyczna pułapka: user zmienia filtr w drugiej karcie i "Następna sesja" nagle startuje z czymś innym, niż obiecuje), oraz punkt 7b w kontroli, który każe udowodnić screenami wszystkie cztery układy przycisków i porównaniem id pytań, że "Następna sesja" losuje świeże, a nie odgrzewa te same.

Całość C2a→C2b→D jest teraz kompletna do wklejenia. Pamiętaj tylko o kolejności: najpierw sama bramka C2a (delta gotowości), bo jeśli tam siedzi bug ze starym cache'em, to lepiej go znaleźć, zanim Cursor zacznie malować chipy w pasku pozytywów.

[attachment: PROMPT-CURSOR-KROK-C2-D-SZLIF.md]
