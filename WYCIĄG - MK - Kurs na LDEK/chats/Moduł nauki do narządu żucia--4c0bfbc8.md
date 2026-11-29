# Moduł nauki do narządu żucia

## Human

Zbudujemy moduł do nauki XD W sensie, niekoniecznie egzaminacyjy ale taki, które tymi naszymi metodami ma nas czegoś nauczyc.

Przedmiot to: Anatomia i Fizjologia Narządu Żucia, można skrócić jako Narząd Żucia - AiF.

Wrzucam rozpiskę tematów, więc prośba o przygotowanie:
1) Odpowiednich rekordów do Supabase pod dane tematy 
2) Odpowiednich promptów do Cursora

Potwierdź zrozumienie, wtedy zaczniemy drugi krok

[attachment: II rok Fizjologia_lato.docx]

## Assistant

_[Claude used view]_

_[Claude used view]_

_[Claude used bash_tool]_

_[Claude used view]_

Now let me also check how existing subjects/topics are seeded so I match the exact format:

_[Claude used project_knowledge_search]_

Okej Miłosz, przeczytałem plik, architekturę i istniejące seedy. Potwierdzam zrozumienie — oto co mam:

---

**Przedmiot do dodania:** Anatomia i Fizjologia Narządu Żucia (`stoma-narzad-zucia`), rok 2, stomatologia, KNNP.

**7 tematów** — skonsolidowałem ćwiczenia i seminaria w logiczne bloki (bo się mocno pokrywają):

| ID | Temat | Źródło w rozpisce |
|---|---|---|
| `NZ-01` | Budowa i funkcja narządu żucia — układ kostny i mięśniowy głowy, szyi, obręczy barkowej | Ćw. 1, Sem. 1 |
| `NZ-02` | Staw skroniowo-żuchwowy — budowa, biomechanika, metody badania | Ćw. 2, Sem. 1+6 |
| `NZ-03` | Rozwój zgryzu i wyrzynanie zębów — zęby mleczne, stałe, fenomen Godona | Ćw. 3, Sem. 2 |
| `NZ-04` | Okluzja i artykulacja — normy fizjologiczne, diagram Poselta | Ćw. 4, Sem. 5+6 |
| `NZ-05` | Fizjologia przyzębia i błony śluzowej — reakcja miazgi na bodźce | Ćw. 5, Sem. 3 |
| `NZ-06` | Neurofizjologia głowy i szyi — łuk odruchu, cykl odruchowy, receptory | Ćw. 6, Sem. 4 |
| `NZ-07` | Funkcje układu stomatognatycznego — żucie, oddychanie, połykanie | Ćw. 7, Sem. 3 |

**Mechanika mięśni** (Sem. 5) wchłonięta do NZ-01, bo to bezpośrednio ta sama materia co „budowa i funkcja układu ruchowego". **Ruchy wolne żuchwy** (Sem. 6) wchłonięte do NZ-02 (biomechanika stawu) + NZ-04 (diagram Poselta). **Zmiany rozwojowe** (Ćw. 2) do NZ-02+NZ-03.

**Co dostarczę:**
1. SQL seed — `INSERT INTO subjects` + `INSERT INTO topics` (ON CONFLICT idempotentnie), `question_count = 0` na start (pytania dopiszemy osobno)
2. Cursor prompty — atomic, jeden komponent/krok na prompt, feature-folder pattern

**Podręczniki referencyjne** (dla kontekstu w promptach):
- Majewski: *Gnatofizjologia Stomatologiczna* (PZWL)
- Okeson: *Leczenie dysfunkcji narządu żucia i zaburzeń zwarcia* (Czelej)

**Ikona:** `scan-face` (Lucide, pasuje do tematyki twarzowej/oralnej)

---

Zgadza się taki podział? Mogę też rozbić NZ-01 na osobno „układ kostny" i „mechanika mięśni" jeśli wolisz drobniejszą granulację. Daj znać i lecę z krokiem 2.

## Human

spoko jest, dzida

## Assistant

Lecę! Przygotowuję oba deliverables.

**Claude created `seed-narzad-zucia.sql`**

```sql
-- ============================================
-- SEED: Anatomia i Fizjologia Narządu Żucia
-- Przedmiot: rok 2, stomatologia, KNNP
-- Uruchom w Supabase SQL Editor (idempotentnie)
-- ============================================

-- 1. Przedmiot
INSERT INTO subjects (id, name, short_name, icon_name, year, track, product, display_order)
VALUES (
  'stoma-narzad-zucia',
  'Anatomia i Fizjologia Narządu Żucia',
  'Narząd Żucia',
  'scan-face',
  2,
  'stomatologia',
  'knnp',
  13
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  short_name = EXCLUDED.short_name,
  icon_name = EXCLUDED.icon_name,
  year = EXCLUDED.year,
  track = EXCLUDED.track,
  product = EXCLUDED.product,
  display_order = EXCLUDED.display_order;

-- 2. Tematy (7 bloków tematycznych)
INSERT INTO topics (id, subject_id, name, display_order, question_count) VALUES
  ('NZ-01', 'stoma-narzad-zucia', 'Budowa i funkcja narządu żucia — układ kostny i mięśniowy głowy, szyi, obręczy barkowej', 1, 0),
  ('NZ-02', 'stoma-narzad-zucia', 'Staw skroniowo-żuchwowy — budowa, biomechanika, metody badania',                         2, 0),
  ('NZ-03', 'stoma-narzad-zucia', 'Rozwój zgryzu i wyrzynanie zębów — zęby mleczne, stałe, fenomen Godona',                 3, 0),
  ('NZ-04', 'stoma-narzad-zucia', 'Okluzja i artykulacja — normy fizjologiczne, diagram Poselta',                            4, 0),
  ('NZ-05', 'stoma-narzad-zucia', 'Fizjologia przyzębia i błony śluzowej — reakcja miazgi na bodźce',                        5, 0),
  ('NZ-06', 'stoma-narzad-zucia', 'Neurofizjologia głowy i szyi — łuk odruchu, cykl odruchowy, receptory',                   6, 0),
  ('NZ-07', 'stoma-narzad-zucia', 'Funkcje układu stomatognatycznego — żucie, oddychanie, połykanie',                        7, 0)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  display_order = EXCLUDED.display_order,
  question_count = EXCLUDED.question_count;

-- 3. Weryfikacja
SELECT s.short_name, t.id, t.name, t.display_order
FROM topics t
JOIN subjects s ON s.id = t.subject_id
WHERE s.id = 'stoma-narzad-zucia'
ORDER BY t.display_order;

```

**Claude created `cursor-prompts-narzad-zucia.md`**

```markdown
# Cursor Prompts — Anatomia i Fizjologia Narządu Żucia

> **Instrukcja**: Każdy prompt poniżej to osobny, atomowy prompt do wklejenia w Cursor Composer.
> Uruchamiaj je sekwencyjnie — jeden prompt = jeden temat = jeden plik SQL z pytaniami.
> Po każdym prompcie: sprawdź output, popraw jeśli trzeba, wklej SQL do Supabase.
> Na końcu odpal prompt "Sync question_count" żeby zaktualizować liczniki.

---

## Konwencje wspólne (wklej jako kontekst do każdego prompta)

```
KONTEKST PROJEKTU:
- Baza: Supabase PostgreSQL
- Tabela: questions
- Kolumny: id (text, PK), topic_id (text, FK→topics), text (text), options (jsonb), correct_option_id (text), explanation (text), difficulty (int 1-3), source_exam (text, nullable), source_code (text, nullable)
- Format options: [{"id":"a","text":"..."},{"id":"b","text":"..."},{"id":"c","text":"..."},{"id":"d","text":"..."}]
- correct_option_id: jedna z wartości "a","b","c","d"
- ID pattern: nz{topic_nr}-{sequential_nr}, np. nz01-001, nz01-002...
- difficulty: 1 = podstawowe, 2 = średnie, 3 = zaawansowane
- source_exam: NULL (to moduł do nauki, nie baza egzaminacyjna)
- source_code: NULL
- Język: polski, fachowa terminologia medyczna
- Explanation: DOKŁADNE, edukacyjne — wyjaśnij DLACZEGO poprawna odpowiedź jest poprawna i DLACZEGO pozostałe są błędne. Używaj ciągów przyczynowo-skutkowych, odniesień anatomicznych/fizjologicznych, i mnemoników gdzie pasują.
- Podręczniki referencyjne: Majewski "Gnatofizjologia Stomatologiczna" (PZWL), Okeson "Leczenie dysfunkcji narządu żucia i zaburzeń zwarcia" (Czelej)
- Format output: plik SQL z INSERT ... ON CONFLICT DO UPDATE
```

---

## PROMPT 1 — NZ-01: Budowa i funkcja narządu żucia

```
Wygeneruj plik SQL: scripts/seed-nz01-budowa.sql

Temat: "Budowa i funkcja narządu żucia — układ kostny i mięśniowy głowy, szyi, obręczy barkowej"
topic_id: 'NZ-01'
ID pattern: nz01-001, nz01-002, ...

Wygeneruj 15 pytań jednokrotnego wyboru (4 opcje każde) pokrywających:
- Kości twarzoczaszki tworzące narząd żucia (szczęka, żuchwa, kość skroniowa, gnykowa)
- Mięśnie żucia: m. skroniowy, m. żwacz, m. skrzydłowy przyśrodkowy i boczny — przyczepy, unerwienie, funkcja
- Mięśnie mimiczne w kontekście narządu żucia (m. okrężny ust, m. policzkowy)
- Mięśnie nadgnykowe i podgnykowe — rola w ruchach żuchwy
- Mięśnie szyi i obręczy barkowej — powiązania biomechaniczne z narządem żucia
- Specyfika układu mięśniowego „górnej ćwiartki" — dlaczego mięśnie żucia różnią się od mięśni kończyn
- Mechanika mięśni: typy włókien, siła skurczu, stosunek siła/droga w mięśniach żucia

Rozkład trudności: 5 łatwych (1), 6 średnich (2), 4 trudne (3).

Format SQL:
INSERT INTO questions (id, topic_id, text, options, correct_option_id, explanation, difficulty) VALUES
(...)
ON CONFLICT (id) DO UPDATE SET
  text = EXCLUDED.text,
  options = EXCLUDED.options,
  correct_option_id = EXCLUDED.correct_option_id,
  explanation = EXCLUDED.explanation,
  difficulty = EXCLUDED.difficulty;
```

---

## PROMPT 2 — NZ-02: Staw skroniowo-żuchwowy

```
Wygeneruj plik SQL: scripts/seed-nz02-ssz.sql

Temat: "Staw skroniowo-żuchwowy — budowa, biomechanika, metody badania"
topic_id: 'NZ-02'
ID pattern: nz02-001, nz02-002, ...

Wygeneruj 15 pytań jednokrotnego wyboru (4 opcje każde) pokrywających:
- Anatomia SSŻ: powierzchnie stawowe (guzek stawowy, dołek żuchwowy), krążek stawowy, torebka stawowa, więzadła (boczne, klinowo-żuchwowe, rylcowo-żuchwowe)
- Krążek stawowy: budowa, strefy (przednia, pośrednia, tylna), bilamina, przyczepy
- Biomechanika SSŻ: ruchy rotacyjne vs translacyjne, oś rotacji, ruch opuszczania/unoszenia żuchwy
- Ruchy propulsji, retropulsji, laterotrusji — fazy i udział poszczególnych struktur
- Metody badania SSŻ: palpacja, osłuchiwanie, obrazowanie (RTG, MRI, tomografia), analiza ruchów żuchwy
- Zmiany w SSŻ warunkowane rozwojem osobniczym — od noworodka do osoby dorosłej
- Dysfunkcje SSŻ — objawy kliniczne (trzaski, krepitacje, ograniczenie ruchomości)

Rozkład trudności: 5 łatwych (1), 6 średnich (2), 4 trudne (3).

[ten sam format SQL co w Prompt 1]
```

---

## PROMPT 3 — NZ-03: Rozwój zgryzu i wyrzynanie zębów

```
Wygeneruj plik SQL: scripts/seed-nz03-zgryz.sql

Temat: "Rozwój zgryzu i wyrzynanie zębów — zęby mleczne, stałe, fenomen Godona"
topic_id: 'NZ-03'
ID pattern: nz03-001, nz03-002, ...

Wygeneruj 15 pytań jednokrotnego wyboru (4 opcje każde) pokrywających:
- Odontogeneza: stadia rozwoju zęba (stadium pączka, czapeczki, dzwonu, dojrzewania)
- Chronologia wyrzynania zębów mlecznych — kolejność, czasy, zmienność
- Chronologia wyrzynania zębów stałych — kolejność, czasy, różnice między szczęką a żuchwą
- Fazy rozwoju zgryzu: okres bezzbny, uzębienie mleczne, wymiana zębów, uzębienie stałe
- Zgryz mleczny: cechy normatywne (przestrzenie prymatyczne, stopień sieczny, płaszczyzna końcowa)
- Zgryz stały: klasy Angle'a, nagryz poziomy i pionowy, linia pośrodkowa
- Fenomen Godona — definicja, mechanizm, konsekwencje kliniczne utraty zębów
- Zgryz a stosunki w stawie skroniowo-żuchwowym — wzajemne zależności

Rozkład trudności: 5 łatwych (1), 6 średnich (2), 4 trudne (3).

[ten sam format SQL co w Prompt 1]
```

---

## PROMPT 4 — NZ-04: Okluzja i artykulacja

```
Wygeneruj plik SQL: scripts/seed-nz04-okluzja.sql

Temat: "Okluzja i artykulacja — normy fizjologiczne, diagram Poselta"
topic_id: 'NZ-04'
ID pattern: nz04-001, nz04-002, ...

Wygeneruj 15 pytań jednokrotnego wyboru (4 opcje każde) pokrywających:
- Definicje: okluzja vs artykulacja — różnice pojęciowe
- Maksymalne zaguzkowienie (MIC — maximum intercuspation) vs pozycja centralna relacji (CR)
- Kontakty okluzyjne: kontakty podtrzymujące (centric stops), kontakty prowadzące
- Krzywa Spee i krzywa Wilsona — definicja, znaczenie kliniczne
- Prowadzenie kłowe vs prowadzenie grupowe — cechy, znaczenie okluzyjne
- Pozycja spoczynkowa żuchwy i przestrzeń wolna międzyzębowa
- Diagram Poselta (Posselt's envelope) — płaszczyzna strzałkowa, czołowa, znaczenie kliniczne
- Fizjologiczne normy okluzji — co jest „normą" a co patologią
- Determinanty okluzji: prowadzenie przednie, prowadzenie kłowe, nachylenie guzka stawowego

Rozkład trudności: 5 łatwych (1), 6 średnich (2), 4 trudne (3).

[ten sam format SQL co w Prompt 1]
```

---

## PROMPT 5 — NZ-05: Fizjologia przyzębia i błony śluzowej

```
Wygeneruj plik SQL: scripts/seed-nz05-przyzebie.sql

Temat: "Fizjologia przyzębia i błony śluzowej — reakcja miazgi na bodźce"
topic_id: 'NZ-05'
ID pattern: nz05-001, nz05-002, ...

Wygeneruj 15 pytań jednokrotnego wyboru (4 opcje każde) pokrywających:
- Przyzębie: składowe (dziąsło, ozębna/periodontium, cement korzeniowy, kość wyrostka zębodołowego)
- Ozębna (więzadło przyzębne): budowa, grupy włókien, funkcje (amortyzacja, propriocepcja, trofika)
- Mechanoreceptory ozębnej — typy, progi pobudliwości, rola w kontroli siły żucia
- Dziąsło: typy (wolne, przyczepione, brodawki), nabłonek szczelinowy, nabłonek łączący
- Błona śluzowa jamy ustnej: typy (wyścielająca, żucia, wyspecjalizowana), budowa histologiczna
- Unaczynienie i unerwienie przyzębia — splot Rasczkowa, splot naczyniowy ozębnej
- Miazga zęba: budowa, odontoblasty, włókna nerwowe (Aδ, C) — teoria hydrodynamiczna Brännströma
- Reakcja miazgi na bodźce fizyczne (temperatura, ciśnienie) i chemiczne (kwasy, materiały stomatologiczne)
- Odruch zwarciowy (jaw-opening reflex) — rola mechanoreceptorów ozębnej

Rozkład trudności: 5 łatwych (1), 6 średnich (2), 4 trudne (3).

[ten sam format SQL co w Prompt 1]
```

---

## PROMPT 6 — NZ-06: Neurofizjologia głowy i szyi

```
Wygeneruj plik SQL: scripts/seed-nz06-neuro.sql

Temat: "Neurofizjologia głowy i szyi — łuk odruchu, cykl odruchowy, receptory"
topic_id: 'NZ-06'
ID pattern: nz06-001, nz06-002, ...

Wygeneruj 15 pytań jednokrotnego wyboru (4 opcje każde) pokrywających:
- Nerw trójdzielny (V) — podział na gałęzie (V1, V2, V3), strefy unerwienia, jądra
- Nerw twarzowy (VII) — składowa ruchowa (mięśnie mimiczne), czuciowa (smak 2/3 przednie języka), przywspółczulna
- Nerw językowo-gardłowy (IX) i błędny (X) — rola w połykaniu i odruchu wymiotnym
- Nerw podjęzykowy (XII) — unerwienie ruchowe języka
- Łuk odruchowy: receptor → droga aferentna → ośrodek → droga eferentna → efektor
- Odruchy w obrębie narządu żucia: odruch żuchwowy (jaw-jerk reflex), odruch zwarciowy, odruch otwarcia
- Generatory wzorców ruchowych (CPG) — centralne sterowanie żuciem
- Receptory narządu żucia: mechanoreceptory ozębnej, wrzeciona mięśniowe, receptory SSŻ, nocyceptory miazgi
- Drogi czuciowe twarzy: szlak rdzeniowo-wzgórzowy, jądro rdzeniowe nerwu V
- Przewodzenie bólu w obszarze głowy — teoria bramki kontrolnej, ból odniesiony w stomatologii

Rozkład trudności: 5 łatwych (1), 6 średnich (2), 4 trudne (3).

[ten sam format SQL co w Prompt 1]
```

---

## PROMPT 7 — NZ-07: Funkcje układu stomatognatycznego

```
Wygeneruj plik SQL: scripts/seed-nz07-funkcje.sql

Temat: "Funkcje układu stomatognatycznego — żucie, oddychanie, połykanie"
topic_id: 'NZ-07'
ID pattern: nz07-001, nz07-002, ...

Wygeneruj 15 pytań jednokrotnego wyboru (4 opcje każde) pokrywających:
- Żucie: fazy cyklu żucia (otwarcie, zamknięcie, faza okluzyjno-kontaktowa), krzywa Wilsona jako tor ruchowy
- Strona pracująca vs strona balansująca podczas żucia — kontakty zębowe
- Efektywność żucia — czynniki wpływające (liczba zębów, jakość okluzji, siła mięśni)
- Siły żucia: wartości fizjologiczne, rozkład sił w łuku zębowym, siła maksymalna vs funkcjonalna
- Połykanie: fazy (ustna/dowolna, gardłowa/odruchowa, przełykowa) — koordynacja nerwowo-mięśniowa
- Połykanie somatyczne (dojrzałe) vs trzewne (niemowlęce) — różnice, konsekwencje przetrwałego wzorca
- Oddychanie: tor nosowy vs ustny, wpływ oddychania na rozwój narządu żucia (facies adenoidea)
- Mowa: rola narządu żucia w artykulacji głosek (labialne, dentalne, alweolarne, palatalne)
- Parafunkcje: bruksizm (zaciskanie, zgrzytanie), nawyki (obgryzanie paznokci, trzymanie przedmiotów) — konsekwencje biomechaniczne
- Koordynacja funkcji: jak żucie, połykanie i oddychanie są zsynchronizowane — rola OUN

Rozkład trudności: 5 łatwych (1), 6 średnich (2), 4 trudne (3).

[ten sam format SQL co w Prompt 1]
```

---

## PROMPT KOŃCOWY — Sync question_count

```
Wygeneruj plik SQL: scripts/sync-nz-question-counts.sql

Zaktualizuj question_count w tabeli topics dla wszystkich tematów przedmiotu 'stoma-narzad-zucia',
licząc rzeczywistą liczbę aktywnych pytań w tabeli questions.

UPDATE topics
SET question_count = (
  SELECT COUNT(*) FROM questions WHERE questions.topic_id = topics.id
)
WHERE subject_id = 'stoma-narzad-zucia';

-- Weryfikacja
SELECT id, name, question_count FROM topics WHERE subject_id = 'stoma-narzad-zucia' ORDER BY display_order;
```

---

## UWAGI

1. **Kolejność uruchamiania**: najpierw `seed-narzad-zucia.sql` (subject + topics), potem NZ-01 do NZ-07, na końcu sync.
2. **Jakość pytań**: po wygenerowaniu przez Cursor — review każdego pliku. Cursor potrafi halucynować fakty medyczne. Weryfikuj z Majewskim/Okesonem.
3. **Rozbudowa**: jak będziesz chciał dodać więcej pytań do tematu, po prostu kontynuuj numerację (nz01-016, nz01-017...) i odpal sync ponownie.
4. **Knowledge cards**: tematy mają kolumnę `knowledge_card` (text, nullable) — możesz dodać markdown z podsumowaniem teorii per temat. Osobny prompt na to.

```

_[Claude used bash_tool]_

**Claude shared: seed-narzad-zucia.sql, cursor-prompts-narzad-zucia.md**

_[Artifact: seed-narzad-zucia, cursor-prompts-narzad-zucia]_

Gotowe, dwa pliki:

**`seed-narzad-zucia.sql`** — wrzuć do Supabase SQL Editor i odpal. Doda subject `stoma-narzad-zucia` + 7 tematów NZ-01 do NZ-07. Idempotentny (ON CONFLICT), możesz uruchamiać wielokrotnie.

**`cursor-prompts-narzad-zucia.md`** — 7 atomowych promptów do Cursora (jeden per temat), każdy generuje 15 pytań z wyjaśnieniami w formacie SQL. Plus prompt końcowy na sync `question_count`. Na górze jest blok „kontekst projektu" do wklejenia przed każdym promptem, żeby Cursor znał schemat tabeli.

Workflow:
1. Odpal SQL seed w Supabase → subject + topics wskoczą do bazy
2. W Cursorze: wklej kontekst + prompt NZ-01 → review output → wklej SQL do Supabase
3. Powtórz dla NZ-02 do NZ-07
4. Na koniec odpal sync prompt

Jedno heads-up: Cursor potrafi halucynować fakty anatomiczne, więc warto przejrzeć wygenerowane pytania z Majewskim/Okesonem pod ręką, szczególnie NZ-02 (SSŻ) i NZ-06 (neuro) — tam jest sporo detali do popsucia.

## Human

krótko - czy my możemy pytania wygenerować tutaj, w sensie ogarnąć silnik nauki, a pozniej te pytania wjebać do supabase czy potrzebujemy cursora do czegokolwiek?

## Assistant

Możemy wszystko ogarnąć tutaj. Pytania to czysty SQL — `INSERT INTO questions (...)` — zero kodu frontendowego. Cursor nie jest potrzebny do niczego w tym kroku.

UI do wyświetlania pytań już istnieje (session flow, `startSession`, `submitAnswer` — cały ANTARES pipeline). Jak wrzucisz subject + topics + questions do Supabase, przedmiot po prostu pojawi się w siatce i będzie działać.

Więc plan: ja generuję pytania temat po temacie, Ty reviewujesz merytorycznie, wklejasz do Supabase. Lecę z NZ-01?

## Human

Halto XD Najpierw podyskutujmy. Mi zależy na tym, żeby korzystając z własnej metody - błyskawicznie i szybko zapamiętywać te tematy. Chat GPT przepisuje Okesona w formacie Markdown, żeby była tzw. Karta wiedzy. Jak to będziemy mieli, będziemy mogli wygenerować pytania i dodać im labele, nie? XD

## Assistant

Dokładnie tak, i to jest dużo lepszy flow niż generowanie pytań z powietrza.

Schemat: **Karta Wiedzy → Pytania z labelami** — pytania są pochodną karty, nie odwrotnie. Dzięki temu każde pytanie testuje konkretny koncept, który student wcześniej mógł przeczytać, a nie losowy fakt wyciągnięty z dupy.

W bazie to już jest przygotowane — `topics` ma kolumnę `knowledge_card` (text, nullable). Więc:

1. **ChatGPT robi Karty Wiedzy** z Okesona/Majewskiego → markdown per temat
2. **Wrzucasz mi kartę** → ja na jej podstawie generuję pytania, gdzie każde pytanie ma jasne powiązanie z konkretnym fragmentem karty
3. **Labele** — możemy tagować pytania po koncepcie (np. `"concept": "krążek_stawowy_strefy"`) w JSONB, żeby ANTARES wiedział co dokładnie student ogarnia, a co nie

Pytanie do Ciebie: jak wygląda struktura tych Kart Wiedzy z GPT? Wrzuć mi przykład jednej gotowej (albo kawałek), to dopasujemy format pytań i labelowania pod to co faktycznie dostaję.

## Human

Karta wiedzy to będzie podręcznik w markdownie do wjebania na stronę. Czy system będzie nam wrzucał pytania w randomowej kolejności i losował kolejnosc odpowiedzi?

## Assistant

Tak i tak — ale sprawdźmy czy to już działa w kodzie czy trzeba coś dodać.

_[Claude used project_knowledge_search]_

_[Claude used project_knowledge_search]_

Tak i tak — oba już działają w kodzie:

**Kolejność pytań** — ANTARES robi pełny shuffle: interleave po tematach (żeby nie było 5 pytań z rzędu z tego samego tematu), krzywa trudności (rozgrzewka → rdzeń → schłodzenie), plus losowanie wewnątrz grup trudności.

**Kolejność odpowiedzi** — `QuestionCard.tsx` ma `shuffleOptions()` w `useMemo`, losuje kolejność opcji A/B/C/D przy każdym wyświetleniu pytania. Więc nawet jak w bazie poprawna to zawsze `"a"`, user zobaczy ją za każdym razem w innym miejscu.

Więc plan jest prosty: robisz Karty Wiedzy w GPT z Okesona/Majewskiego, wrzucasz mi kartę, ja na jej podstawie generuję pytania + SQL, Ty reviewujesz i wklejasz do Supabase. System robi resztę. Lecimy?

## Human

Error: Failed to run sql query: ERROR: 22P02: invalid input syntax for type json LINE 2: SET knowledge_card = $$ ^ DETAIL: Token "#" is invalid. CONTEXT: JSON data, line 2: #...

## Assistant

`knowledge_card` jest typu `json`/`jsonb` w bazie, nie `text` — dlatego markdown z `#` się wysypuje. Trzeba albo zmienić typ kolumny na `text`, albo wrzucać markdown jako JSON string.

Sensowniej zmienić na `text`, bo karta wiedzy to czysty markdown, nie ma sensu go pakować w JSON:

```sql
ALTER TABLE topics
ALTER COLUMN knowledge_card TYPE text
USING knowledge_card::text;
```

Odpal to w Supabase SQL Editor, potem INSERT z markdownem zadziała normalnie.
