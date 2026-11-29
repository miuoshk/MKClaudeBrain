# ANTARES — Checklista weryfikacyjna
## Prompt audytowy do Cursora

---

Poniżej jest jeden wielki prompt. Wklej go do Cursor Composer (Opus), dodaj referencje do WSZYSTKICH plików ANTARES:

```
@features/session/lib/antares/index.ts
@features/session/lib/antares/retrievability.ts
@features/session/lib/antares/leechDetector.ts
@features/session/lib/antares/confidenceCalibration.ts
@features/session/lib/antares/urgencyScore.ts
@features/session/lib/antares/newQuestionPriority.ts
@features/session/lib/antares/sessionComposer.ts
@features/session/lib/antares/examReadiness.ts
@features/session/lib/antares/sessionInsights.ts
@features/session/lib/antares/midSessionAdapter.ts
@features/session/lib/antares/recalculateTopicMastery.ts
```

Plus pliki integracyjne:
```
@startSession (lub jak się nazywa)
@submitAnswer (lub jak się nazywa)
@completeSession (lub jak się nazywa)
@useSessionStudyFlow (lub hook sesji)
```

---

## PROMPT DO WKLEJENIA:

```
Przeprowadź PEŁNY AUDYT implementacji silnika ANTARES. Dla KAŻDEGO punktu poniżej:
- Sprawdź czy kod istnieje i jest poprawny
- Jeśli jest OK → napisz ✅ i krótko co znalazłeś
- Jeśli jest BUG lub BRAK → napisz ❌, opisz problem, i NAPRAW GO od razu
- Jeśli jest częściowo → napisz ⚠️, opisz co brakuje, i NAPRAW

NIE pytaj mnie o nic — sam znajdź pliki, sam napraw. Po audycie pokaż podsumowanie: ile ✅, ile ❌, ile ⚠️.

---

### L1: DATA LAYER

1. TABELA user_question_progress — czy ma kolumny:
   - correct_streak (INT DEFAULT 0)
   - wrong_streak (INT DEFAULT 0)
   - is_leech (BOOLEAN DEFAULT false)
   - leech_count (INT DEFAULT 0)
   - avg_time_seconds (FLOAT)
   - last_rating (TEXT)
   Sprawdź: czy gdziekolwiek w kodzie te kolumny są ODCZYTYWANE i ZAPISYWANE (nie tylko zdefiniowane)

2. TABELA topic_mastery_cache — czy istnieje typ/interface odpowiadający jej kolumnom:
   - user_id, topic_id
   - total_questions, seen_questions, coverage_ratio
   - total_answers, correct_answers, accuracy
   - avg_retrievability, mastery_score, weakness_rank
   - questions_last_7d, accuracy_last_7d, trend
   - leech_count, calculated_at
   Sprawdź: czy jest UPSERT do tej tabeli i czy jest SELECT z niej

3. TABELA learning_events — czy jest INSERT do niej z event_type:
   - "answer" (po każdej odpowiedzi)
   - "session_end" (po zakończeniu sesji)
   - "leech_hit" (gdy pytanie staje się leechem)
   Sprawdź: czy payload zawiera wymagane pola (question_id, is_correct, confidence, time_seconds, retrievability dla "answer")

4. TABELA profiles — czy ma i UŻYWA kolumny:
   - exam_date (DATE)
   - exam_readiness_score (FLOAT)
   - preferred_session_length (INT)
   - avg_session_hour (FLOAT)
   - learning_velocity (FLOAT)

---

### L2: FSRS CORE

5. retrievability.ts:
   - Czy importuje z "ts-fsrs" poprawnie?
   - Czy getRetrievability zwraca 0 dla state "new" lub brak last_answered_at?
   - Czy mapuje state string → State enum poprawnie? (learning, review, relearning, new)
   - Czy tworzy obiekt Card z WSZYSTKIMI wymaganymi polami ts-fsrs?
   - Czy scheduler ma request_retention: 0.9?

6. confidenceCalibration.ts:
   - Czy calibrationScore zwraca zakres -1..1?
   - Czy formula to: underconf - overconf?
   - Czy overconf = 1 - (na_pewno_correct / na_pewno_total)?
   - Czy obsługuje dzielenie przez 0 (total === 0)?

---

### L3: KNOWLEDGE STATE MODEL

7. leechDetector.ts:
   - LEECH_THRESHOLD === 3?
   - LEECH_RESET_STREAK === 2?
   - Czy updateLeechStatus:
     a) Oznacza leech gdy wrongStreak >= 3 I NIE jest jeszcze leechem?
     b) Resetuje leech gdy correctStreak >= 2 I JEST leechem?
     c) Inkrementuje leechCount TYLKO przy nowym oznaczeniu (nie przy każdym wrongStreak)?
     d) NIE dekrementuje leechCount przy resecie?

---

### L4: PRIORITY ENGINE

8. urgencyScore.ts:
   - Czy calculateDueUrgency zwraca zakres 0..1 (clamp)?
   - Czy retrievabilityUrgency = 1 - retrievability? (im niższy R, tym pilniejsze)
   - Czy weaknessBoost = (1 - topicMasteryScore) * 0.3?
   - Czy leechFactor = 0.7 dla leechów (depriorytetyzacja, NIE boost)?
   - Czy overdueFactor jest capped na 1.5?

9. newQuestionPriority.ts:
   - Czy coverageUrgency = 1 - topicCoverageRatio?
   - Czy difficultyFit używa mapy { latwe: 0.3, srednie: 0.6, trudne: 0.9 }?
   - Czy wagi to: coverage 0.4, difficultyFit 0.3, weakness 0.3?

---

### L5: SESSION COMPOSER

10. sessionComposer.ts — composeSession:
    - Czy dynamiczna proporcja due/new jest obliczana (NIE hardcoded 60/40)?
    - Czy exam pressure modyfikuje dueRatio? (<14 dni → +0.2, <30 dni → +0.1)
    - Czy dueRatio jest clampowany do [0.1, 0.95]?
    - Czy max 3 leechy per sesja?
    - Czy leechy zabierają sloty z due (nie dodają nowych)?

11. interleaveByTopic:
    - Czy zapobiega 2 pytaniom z tego samego topiku pod rząd?
    - Czy ma fallback gdy uniknięcie powtórki jest niemożliwe?
    - Czy SHUFFLUJE pytania gdy jest tylko 1 topic? (żeby nie szły po kolei)

12. applyDifficultyCurve:
    - Czy warmup = 20% (łatwe na początek)?
    - Czy core = 60% (nacisk na trudne)?
    - Czy cooldown = 20% (łatwe na koniec)?
    - Czy pomija krzywą dla <= 5 pytań?

---

### L5b: MID-SESSION ADAPTATION

13. midSessionAdapter.ts — adaptRemainingQuestions:
    - Czy wymaga minimum 5 odpowiedzi zanim zacznie adaptować?
    - Czy flow zone (70-85%) → brak zmian?
    - Czy < 50% → flaguje trudne do zamiany na łatwiejsze?
    - Czy > 90% → flaguje łatwe do zamiany na trudniejsze?

14. detectFatigue:
    - Czy wymaga minimum 15 odpowiedzi?
    - Czy porównuje first 10 vs last 10?
    - Czy accuracy drop > 0.2 LUB time increase > 1.5 → fatigued?
    - Czy suggestion jest po POLSKU?

---

### L6: FEEDBACK LAYER

15. examReadiness.ts:
    - Czy score = round(avgMastery * coveragePenalty * 100)?
    - Czy avgMastery jest WAŻONA liczbą pytań per topic (nie prosta średnia)?
    - Czy coveragePenalty = avgCoverage / 0.5 gdy coverage < 50%?
    - Czy verdict ma 4 progi: >=85 / >=70 / >=50 / <50?
    - Czy dailyRecommendation jest clampowane do [10, 100]?
    - Czy weakestTopics to top 3 najsłabsze?

16. sessionInsights.ts:
    - Czy generuje:
      a) accuracy, avgTimeSeconds?
      b) fastest/slowest question?
      c) topicAccuracy breakdown?
      d) leechesHit lista?
      e) retrievabilityGain?
      f) masteryDelta per topic?
      g) nextSessionFocus (topic z accuracy < 60%)?
      h) calibrationTip (overconfident/underconfident)?

---

### INTEGRACJA: submitAnswer

17. Czy submitAnswer po odpowiedzi:
    a) Aktualizuje correct_streak / wrong_streak w user_question_progress?
    b) Wywołuje updateLeechStatus i zapisuje is_leech, leech_count?
    c) Oblicza avg_time_seconds (running average: old * 0.7 + new * 0.3)?
    d) Zapisuje last_rating (FSRS rating)?
    e) Insertuje learning_event typu "answer" z payloadem?
    f) Insertuje learning_event "leech_hit" gdy pytanie WŁAŚNIE stało się leechem?
    g) Cały blok ANTARES jest w try-catch i NIE blokuje głównego flow?

---

### INTEGRACJA: startSession (tryb inteligentna)

18. Czy tryb "inteligentna" / "nauka":
    a) Pobiera due questions (next_review <= NOW)?
    b) Oblicza retrievability per pytanie?
    c) Pobiera topic mastery z topic_mastery_cache?
    d) Oblicza urgency score per due question?
    e) Pobiera unseen questions (brak wpisu w user_question_progress)?
    f) Oblicza priority score per unseen question?
    g) Pobiera leechy osobno (is_leech = true)?
    h) Oblicza accuracyLast20 (z session_answers, ostatnie 20)?
    i) Wywołuje composeSession z tymi danymi?
    j) Ma fallback na starą logikę jeśli composeSession zwróci pustą sesję?

19. Czy pytania są LOSOWE (nie po kolei katalogowej)?
    - Sprawdź: czy gdziekolwiek jest .order("id") lub brak shuffle
    - Musi być: random noise na score LUB Fisher-Yates shuffle w ramach grup LUB .order('random()') w query

---

### INTEGRACJA: completeSession

20. Czy completeSession:
    a) Zbiera affected topicIds z sesji?
    b) Wywołuje recalculateTopicMastery?
    c) Generuje SessionInsights?
    d) Oblicza ExamReadiness i updatuje profiles.exam_readiness_score?
    e) Oblicza avg_session_hour (EMA 0.8/0.2)?
    f) Oblicza learning_velocity (ratio thisWeek/lastWeek, NIE raw count)?
    g) Insertuje learning_event "session_end"?

21. Czy completeSession jest SZYBKI?
    a) Czy response do klienta wychodzi PRZED ciężkimi obliczeniami (topic mastery, insights, readiness)?
    b) Czy ciężkie obliczenia są w fire-and-forget Promise (nie await)?
    c) Jeśli NIE → NAPRAW: podziel na fast path (basic stats + XP) + background (ANTARES)

---

### INTEGRACJA: mid-session (useSessionStudyFlow lub equivalent)

22. Czy po każdej odpowiedzi w trakcie sesji:
    a) Wywołuje adaptRemainingQuestions?
    b) Realizuje zamiany trudności (_needsEasierSwap / _needsHarderSwap)?
    c) Wywołuje detectFatigue?
    d) Pokazuje jednorazowy baner fatigue (nie na każde pytanie)?

---

### INTEGRACJA: UI podsumowania

23. Czy podsumowanie sesji:
    a) Renderuje się NATYCHMIAST z danych klienckich (nie czeka na server response)?
    b) NIE ma ekranu "Generowanie podsumowania" / loading spinnera?
    c) Wyświetla: accuracy, total/correct, duration?
    d) Wyświetla topic breakdown?
    e) Ma przycisk "Powtórz błędne" który DZIAŁA (nie daje error)?
    f) Przycisk "Powtórz błędne" jest disabled gdy brak błędnych?

---

### recalculateTopicMastery

24. Czy recalculateTopicMastery:
    a) Dla każdego topicId oblicza: coverage, accuracy, avgRetrievability?
    b) masteryScore = coverage * 0.3 + accuracy * 0.3 + avgRetrievability * 0.4?
    c) Trend: improving (acc7d > accuracy + 0.05), declining (acc7d < accuracy - 0.05), stable?
    d) Upsert do topic_mastery_cache (onConflict: user_id, topic_id)?
    e) Przelicza weakness_rank (1 = najsłabszy)?
    f) Jest w try-catch (nie blokuje flow)?

---

### BARREL EXPORT

25. index.ts:
    - Czy re-exportuje WSZYSTKIE moduły ANTARES?
    - Czy żaden import w projekcie nie importuje bezpośrednio z pliku (np. from "./retrievability") zamiast z index?
    - (opcjonalne — jeśli bezpośrednie importy istnieją, to OK, ale zanotuj)

---

### EDGE CASES

26. Czy system obsługuje:
    a) Studenta z 0 odpowiedziami (nowy user) → composeSession powinien dać same unseen
    b) Studenta z 100% accuracy → powinien dostawać trudniejsze pytania
    c) Topic z 0 pytaniami → nie powinien crashować mastery calc
    d) Sesję z 1 pytaniem → nie powinien crashować difficulty curve ani fatigue
    e) Brak exam_date (null) → exam readiness powinien działać bez exam pressure
    f) Wszystkie pytania seen (brak unseen) → sesja powinna składać się z samych due
    g) Brak due pytań (wszystko fresh) → sesja powinna składać się z samych unseen

---

## FORMAT ODPOWIEDZI:

Po sprawdzeniu wszystkich 26 punktów (z podpunktami), pokaż:

### PODSUMOWANIE
- ✅ OK: X punktów
- ⚠️ Częściowe: Y punktów  
- ❌ Brak/Bug: Z punktów

### NAPRAWIONE W TYM AUDYCIE:
- Lista zmian które zrobiłeś

### WYMAGA RĘCZNEJ INTERWENCJI:
- Lista rzeczy które wymagają SQL migracji lub decyzji produktowej
```

---

Koniec promptu do wklejenia.
