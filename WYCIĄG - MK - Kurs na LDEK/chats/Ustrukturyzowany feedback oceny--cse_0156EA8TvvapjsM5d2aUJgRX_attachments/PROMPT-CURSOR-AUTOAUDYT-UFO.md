# Prompt do Cursora — autoaudyt UFO (ustrukturyzowany feedback)

**Cel:** raport, na podstawie którego powstanie protokół przebudowy backendu
wyjaśnień. Cursor NIC nie zmienia. Zbiera fakty, liczy, pokazuje plik:linia
i wyniki zapytań. Decyzje zapadają po raporcie, nie w nim.

Dlaczego audyt, a nie od razu przebudowa: dziś mamy dwa równoległe światy —
`explanation` (17,5 k wierszy, katalog, fallback) i `explanation_blocks`
(0 wierszy, tylko sesja, flaga off). Zanim wlejemy do bloków treść dla
wszystkich pytań, musimy wiedzieć, kto czyta każde z tych pól, jak wygląda
istniejąca proza od strony formatu, gdzie zbierana jest samoocena, co loguje
telemetria i czy eksport SQL nie nadpisze bloków NULL-em. Każde z tych pytań
zmienia kształt protokołu. Zgadywanie tutaj kosztuje potem tygodnie.

Zasady jak zawsze: jeden krok = jeden PR (tu: zero PR-ów, tylko raport),
dowody zamiast opisów, krok **[BRAMKA]** czeka na moją decyzję.

Kolejność: 0 → 1 → 1K → **[BRAMKA]**.

---

## KROK 0 — otwarcie (wklej raz)

```
Pracujemy nad warstwą wyjaśnień w Kurs na LDEK. Cel na najbliższe tygodnie:
KAŻDE pytanie w aplikacji ma wypełniony ustrukturyzowany feedback
(explanation_blocks), a feedback po odpowiedzi jest dawkowany zależnie
od tego, czy student umiał, czy wpadł. Zanim cokolwiek przebudujemy,
robisz audyt obecnego stanu. Tylko czytanie.

Zasady na całą tę robotę:

1. W tym kroku nie zmieniasz ANI JEDNEGO pliku w repo. Żadnych „drobnych
   poprawek przy okazji". Jeśli coś Cię świerzbi — zapisz w sekcji OPINIE
   raportu.
2. Każdy fakt ma dowód: plik:linia (z rg, nie z pamięci) albo zapytanie SQL
   z wklejonym wynikiem. Fakt bez dowodu nie jest faktem — oznaczasz go
   „NIEZWERYFIKOWANE" i mówisz, czego brakuje, żeby zweryfikować.
3. Jak nie masz dostępu do bazy produkcyjnej — powiedz to wprost i użyj
   stagingu/lokalnej, ZAZNACZAJĄC przy każdej liczbie, skąd pochodzi.
   Liczby z sufitu są gorsze niż brak liczb.
4. Rozdzielasz FAKTY od OPINII. Fakty idą do sekcji A–H. Opinie, ryzyka,
   pomysły — wyłącznie do sekcji I. Nie mieszasz.
5. Nie proponujesz architektury docelowej. To będzie osobny dokument
   ode mnie, oparty na Twoim raporcie.
6. Odpowiedź „nie wiem" jest dozwolona. Odpowiedź wymyślona nie.

Potwierdź jednym akapitem, co zrozumiałeś, i czekaj na zadanie.
```

---

## KROK 1 — autoaudyt (tylko czytanie) [BRAMKA]

```
Zadanie: audyt warstwy wyjaśnień. Wynik: plik docs/AUDYT-UFO.md w repo
(jeden commit, tylko ten plik) + wklejony tutaj w całości. Sekcje A–I,
numeracja pytań zachowana, żebym mógł się odwoływać „B.4".

=== A. MODEL DANYCH ===

A.1 Wklej definicję kolumn questions.explanation, questions.explanation_blocks
    i constraintu questions_explanation_blocks_chk — z supabase-schema.sql
    i z najnowszej migracji, która ich dotyka. Jeśli schema i migracje się
    różnią, pokaż oba i powiedz, który stan jest na prod.
A.2 Czy istnieje kolumna explanation_legacy albo jakikolwiek mechanizm
    wersjonowania/historii wyjaśnień? Jeśli nie — czy jest tabela audytu
    zmian w questions (kto, kiedy, co)?
A.3 Wypisz wszystkie kolumny tabeli questions z typem i nullability.
    Osobno zaznacz: options (format JSON? id opcji a–e? gdzie klucz?),
    source/source_exam, subject_id, topic_id, concept_id (istnieje?),
    wszystko, co dotyczy statusu/publikacji.
A.4 Wklej definicję topics.knowledge_card i policz, ile tematów ma
    niepustą kartę (per subject).
A.5 Wklej model StructuredExplanation z structuredExplanation.ts
    w całości (typ + normalizacja) i schemat Zod
    structuredExplanationSchema z adminActions.ts. Czy te dwa źródła
    prawdy o kształcie bloków są identyczne? Jeśli nie — wypisz różnice.

=== B. STATYSTYKA ISTNIEJĄCEJ PROZY (do planowania migracji) ===

Odpal poniższe zapytania (read-only) i wklej wyniki jako tabele.
Zaznacz źródło (prod / staging / lokalna).

B.1 Pokrycie:
    SELECT
      count(*) AS total,
      count(*) FILTER (WHERE explanation = '') AS empty_explanation,
      count(*) FILTER (WHERE explanation_blocks IS NOT NULL) AS with_blocks
    FROM questions;
    To samo z GROUP BY subject_id oraz GROUP BY source (CEM vs autorskie).

B.2 Długość prozy (znaki i słowa):
    SELECT
      percentile_cont(0.5)  WITHIN GROUP (ORDER BY length(explanation)) AS p50,
      percentile_cont(0.9)  WITHIN GROUP (ORDER BY length(explanation)) AS p90,
      percentile_cont(0.99) WITHIN GROUP (ORDER BY length(explanation)) AS p99,
      max(length(explanation)) AS max
    FROM questions WHERE explanation <> '';
    Plus histogram w koszach: <200, 200–500, 500–1000, 1000–2000, >2000 znaków.

B.3 Ile wyjaśnień łamie zasady, które i tak chcemy wymusić:
    - litery opcji w treści:
      count(*) FILTER (WHERE explanation ~* '(odpowied[źz]|opcj[aięe]|wariant)\s*[A-E]\b')
    - nagłówki markdown: explanation ~ '(^|\n)#{1,6}\s'
    - tabele: explanation ~ '\n\|'
    - blockquote: explanation ~ '(^|\n)>'
    - listy: explanation ~ '(^|\n)\s*[-*]\s'
    - emoji (dowolne w zakresie U+1F300–U+1FAFF oraz ✅⚠️💡)
    - KaTeX: explanation ~ '\$'
    - zwroty „według skryptu/w materiale/zgodnie z podręcznikiem"
    Każda liczba osobno, z GROUP BY subject_id dla dwóch pierwszych.

B.4 Czy w explanation da się MECHANICZNIE rozpoznać obecny format
    STANDARD-WYJAŚNIEŃ 1.0? Policz wiersze pasujące do
    '^\*\*✅ Poprawna odpowiedź:\*\*'. Jeśli >0 — to są kandydaci
    do parsowania regexem, nie do LLM-a.

B.5 Ile pytań ma więcej niż 5 opcji, mniej niż 4, albo klucz spoza a–e?
    (Wpływa na to, czy distractors[id] zawsze ma sens.)

=== C. KTO CZYTA WYJAŚNIENIA ===

C.1 rg -n "explanation" po całym repo (bez node_modules, bez testów —
    testy osobno w H). Dla KAŻDEGO trafienia, które czyta pole z bazy
    albo z obiektu pytania, tabela:
    plik:linia | które pole (explanation / explanation_blocks / oba) |
    kontekst (sesja nauki / przegląd / katalog / egzamin CEM na czas /
    admin / eksport / e-mail / API / seed / inne) |
    renderuje markdown? (tak/nie/plaintext) |
    respektuje subjectExplanationPolicy? (tak/nie)
C.2 Osobno potwierdź lub zaprzecz z plik:linia:
    a) CatalogView czyta wyłącznie explanation — tak?
    b) Tryb egzaminu CEM (arkusz na czas) — pokazuje wyjaśnienia po
       zakończeniu? Które pole?
    c) Tryb przeglądu sesji (review) — FeedbackPanel czy inny komponent?
    d) Czy jest jakikolwiek eksport pytań poza aplikację (PDF, CSV,
       e-mail z pytaniem dnia, share link), który zawiera explanation?
    e) Czy explanation jest indeksowane do wyszukiwarki (pg_trgm, FTS,
       zewnętrzny indeks)?
C.3 subjectExplanationPolicy: wklej definicję i listę przedmiotów
    z ukrytymi wyjaśnieniami. Gdzie jest sprawdzana (plik:linia), a gdzie
    NIE jest, choć wyjaśnienie tam wychodzi?

=== D. KTO PISZE WYJAŚNIENIA ===

D.1 Wszystkie ścieżki zapisu do questions.explanation i
    questions.explanation_blocks: admin (server action), skrypty
    importu, migracje z UPDATE, seedy, RPC. Tabela: ścieżka | plik:linia |
    zapisuje explanation? | zapisuje explanation_blocks? |
    co robi z polem, którego nie dostał (zostawia / nadpisuje NULL-em /
    pustym stringiem)?
D.2 KRYTYCZNE: konwencja eksportu SQL z fabryki używa INSERT ... ON CONFLICT
    (id) DO UPDATE. Wklej dokładny SET tej klauzuli z ostatniego
    wygenerowanego pliku SQL albo z to_sql.py. Czy ponowny import pytania
    NADPISZE explanation_blocks NULL-em? Odpowiedź tak/nie z cytatem.
D.3 Czy w bazie istnieją już funkcje plpgsql / triggery na questions?
    Wypisz nazwy i co robią. (Pytam, bo rozważamy render(blocks) →
    explanation po stronie bazy albo po stronie server action — chcę
    wiedzieć, gdzie już mieszka podobna logika.)
D.4 Admin: AdminStructuredExplanationFields — czy zapis bloków i zapis
    explanation to jedna transakcja czy dwa osobne save'y? Czy admin
    pokazuje podgląd renderowanego markdownu?

=== E. RENDERER ===

E.1 Jaki komponent/biblioteka renderuje markdown wyjaśnień (react-markdown?
    remark/rehype pluginy? KaTeX jak?). plik:linia + lista pluginów.
E.2 Które elementy są obsługiwane, a które wyświetlają się literalnie:
    bold, kursywa, lista, lista numerowana, blockquote, tabela, nagłówki,
    kod inline, KaTeX inline/blok, link. Odpowiedz na podstawie kodu
    (allowedElements / sanitize / components), nie z pamięci.
E.3 Platformy: aplikacja to wyłącznie web (PWA?) czy jest też natywna
    (Expo / RN / Capacitor)? Jeśli więcej niż jedna — czy renderer jest
    wspólny, czy każda platforma ma swój? To decyduje, ile razy trzeba
    testować format.
E.4 Zrób screenshoty (viewport 390×844, tryb jasny i ciemny) jednego
    wyjaśnienia testowego zawierającego WSZYSTKIE elementy z E.2
    (możesz je wpisać lokalnie w adminie na dev — to nie jest zmiana
    w repo). Załącz obrazy w PR z raportem. Chcę zobaczyć, co się łamie
    na telefonie, zanim to zaprojektuję.
E.5 FeedbackPanel: wklej listę warunków renderowania każdego elementu
    (werdykt, karta, takeaway, accordion, box dystraktora, karta tematu,
    komunikat transferu, samoocena) w formie: element | warunek | plik:linia.

=== F. SILNIK FEEDBACKU I SAMOOCENA ===

F.1 selectFeedbackVariant: wklej sygnaturę i pełną listę wejść. Dla
    każdego wejścia: skąd pochodzi (tabela.kolumna / obliczenie /
    stała), kiedy jest liczone (przed odpowiedzią / po), plik:linia.
    Stałe progowe (0.8, 0.75, 0.85×avgTime, 10 s) — gdzie zdefiniowane,
    czy konfigurowalne bez deployu?
F.2 Eksperymenty: tabela/tabele, sposób przypisania użytkownika do
    treatment, czy przypisanie jest trwałe per user, jak włączyć
    adaptive-feedback-v1 na X% bez deployu. Jakie eventy eksperymentu
    są logowane dziś i gdzie.
F.3 Samoocena „Jak dobrze znałeś odpowiedź?":
    a) komponent i server action (plik:linia),
    b) co dokładnie zapisuje (tabela.kolumna, wartości),
    c) jak mapuje się na ocenę FSRS — wklej tabelę mapowania z kodu:
       poprawność × samoocena → rating. W szczególności: poprawna +
       „nie wiedziałem" → co? Błędna + „na pewno" → co?
    d) czy FSRS jest liczony PRZED zebraniem samooceny (przy submit
       odpowiedzi), a samoocena tylko koryguje, czy dopiero po samoocenie?
    e) co się dzieje, gdy student nie kliknie samooceny (domyślna wartość?
       blokada przejścia dalej?) — i jaki odsetek odpowiedzi ma samoocenę
       NULL (zapytanie).
    f) Nie implementuj, tylko oceń w 3 zdaniach: co trzeba by zmienić,
       żeby samoocena była zbierana PRZED pokazaniem werdyktu (odpowiedź →
       pewność → werdykt+feedback). Które miejsca w kodzie to dotyka.
F.4 Leech: definicja w kodzie (plik:linia), gdzie liczony, czy resetuje się
    tak, jak opisuje dokumentacja (3 błędy / reset po 2 poprawnych).
F.5 Komunikat „Wkrótce powtórzymy pokrewne pojęcie": skąd bierze pokrewne
    pojęcie, co znaczy „zaplanowany transfer", czy to działa na prod.

=== G. TELEMETRIA — CZY WIEMY, W CO STUDENT KLIKA ===

G.1 session_answers (i pokrewne): wklej kolumny. Czy zapisujemy ID
    WYBRANEJ opcji (stabilne id, nie literę ekranową)? Czy zapisujemy
    czas odpowiedzi? Czy zapisujemy, który wariant feedbacku pokazano?
G.2 Jeśli id wybranej opcji jest zapisane — odpal na 30 dniach:
    top 20 pytań wg liczby odpowiedzi + dla każdego rozkład wybieranych
    opcji w %. Chcę zobaczyć, czy „klikalność dystraktorów" jest do
    policzenia DZIŚ, czy trzeba dopiero zacząć zbierać.
G.3 Czy logujemy interakcje z feedbackiem: otwarcie accordionu „Pokaż
    pełne wyjaśnienie", czas spędzony na panelu, scroll? Jeśli nic —
    napisz „nic".
G.4 Ile odpowiedzi dziennie (p50 z ostatnich 30 dni) i ile unikalnych
    pytań dziennie dostaje ≥1 odpowiedź. Potrzebne do priorytetyzacji
    migracji „najpierw pytania, które ludzie realnie widzą".
G.5 Rozkład odpowiedzi per pytanie na 90 dniach: ile pytań ma 0 odpowiedzi,
    1–10, 11–100, >100. (To jest kolejka migracji w surowej postaci.)

=== H. FABRYKA, EKSPORT, TESTY ===

H.1 batch_parser.py / to_sql.py (albo ich odpowiedniki w repo): jak
    parsują blok WYJAŚNIENIE: — do pierwszej pustej linii, do następnego
    nagłówka sekcji, wieloliniowo? Czy wieloliniowe wyjaśnienie z pustymi
    liniami w środku przejdzie 1:1? plik:linia.
H.2 Czy w repo jest jakikolwiek kod znający explanation_blocks poza
    features/session i features/admin? (rg po nazwie kolumny i po
    „takeaway|correctReason|distractors".)
H.3 Testy: wypisz istniejące testy dla structuredExplanation,
    adaptiveFeedback, FeedbackPanel, adminActions (schemat bloków).
    Co pokrywają, czego nie. Czy CI je odpala.
H.4 Czy jest środowisko staging z kopią prod, na którym można odpalić
    migrację batcha 50 pytań i obejrzeć wynik w UI bez dotykania prod?
    Jeśli nie — co trzeba, żeby było.

=== I. OPINIE, RYZYKA, PYTANIA (jedyna sekcja na Twoje zdanie) ===

I.1 Trzy rzeczy, które Twoim zdaniem pękną pierwsze przy wlaniu bloków
    do 17 tysięcy pytań. Każda z uzasadnieniem w 2 zdaniach.
I.2 Co w obecnym kodzie bloków jest według Ciebie do wyrzucenia, a co do
    zostawienia — z powodem.
I.3 Pytania do mnie, bez których nie da się zaprojektować przebudowy.

FORMAT RAPORTU: markdown, sekcje A–I, numeracja jak wyżej. Tabele tam,
gdzie prosiłem o tabele. Wyniki SQL wklejone jako tabele z nagłówkiem
„źródło: prod|staging|lokalna, data". Zero kodu produkcyjnego w tym PR —
tylko docs/AUDYT-UFO.md i screenshoty z E.4.
```

> **[BRAMKA]** Po raporcie piszę protokół przebudowy (schema v2, render,
> ścieżki zapisu, kolejność samooceny, telemetria, rollout). Cursor nie
> zaczyna żadnej przebudowy przed protokołem.

---

## KROK 1K — kontrola raportu (wklej po otrzymaniu raportu)

```
Zadanie kontrolne na docs/AUDYT-UFO.md. Wyniki, nie opisy.

1. Przejdź po każdym punkcie A.1–H.4 i wypisz te, które NIE mają
   plik:linia ani wklejonego wyniku SQL. Dla każdego: uzupełnij albo
   oznacz NIEZWERYFIKOWANE z powodem.
2. D.2 (ON CONFLICT a explanation_blocks) — potwierdź cytatem z kodu,
   nie parafrazą. To jest pytanie, na którym można stracić całą
   migrację jednym importem.
3. F.3c (mapowanie samoocena → FSRS) — wklej tabelę z kodu, nie z opisu.
4. G.2 — jeśli odpowiedziałeś „da się policzyć", pokaż wynik dla
   choćby 5 pytań. Jeśli „nie da się" — pokaż kolumnę, której brakuje.
5. Sprawdź, czy w sekcjach A–H nie ma zdań zaczynających się od
   „proponuję", „warto", „należałoby", „lepiej". Przenieś je do I.
6. Liczby: każda ma źródło (prod/staging/lokalna) i datę? Wypisz te bez.
```

---

## Prompt awaryjny — „zacząłem już poprawiać"

```
Stop. To jest audyt, nie przebudowa. Wypisz każdy plik, który zmieniłeś
poza docs/AUDYT-UFO.md, cofnij te zmiany (git checkout -- <plik>) i pokaż
git status. Pomysły na poprawki zapisz w sekcji I raportu. Przebudowa
zacznie się po protokole, nie przed.
```

---

## Notatka — co zrobię z raportem

Z sekcji A, D i H powstaje kontrakt danych (schema v2 z `trap`, limity,
`explanation` jako projekcja z bloków, `explanation_legacy`, bezpieczny
ON CONFLICT). Z sekcji B i G powstaje kolejka migracji (priorytet po ruchu,
podział na parsowalne regexem / do konwertera / do napisania od zera).
Z sekcji C i E powstaje spec renderera i lista miejsc do podpięcia bloków
(katalog, przegląd, egzamin). Z sekcji F powstaje decyzja o samoocenie przed
werdyktem i mapowaniu FSRS. Z sekcji I — lista ryzyk do protokołu.
