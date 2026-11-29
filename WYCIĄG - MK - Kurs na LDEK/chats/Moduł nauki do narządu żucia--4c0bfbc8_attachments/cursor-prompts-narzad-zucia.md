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
