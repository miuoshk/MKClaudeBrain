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
