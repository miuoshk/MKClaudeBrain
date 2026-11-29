# CHEAT SHEET Q&A — do druku i trzymania koło laptopa

> **Format:** pytanie → 3-4 bullety z kluczowymi punktami odpowiedzi. **NIE czytaj literalnie** — używaj jako kotwicy kierunku myślenia. Jeśli pytanie cię zaskoczy, **poświęć 2 sekundy na pauzę** zanim odpowiesz. Milczenie przez 2 sek brzmi jak przemyślana odpowiedź. Kamień w wodę na 0.5 sek brzmi jak panika.

> **Kluczowa zasada:** jeśli nie wiesz odpowiedzi — powiedz **"To jest pytanie, na które chcę odpowiedzieć precyzyjnie — wrócę z konkretem w follow-upie mailowym dziś wieczorem."** Lepiej niż zmyślać.

---

## 🧠 OD MARTYNY WIĄCEK (technical / ML)

### Q1: "Co dokładnie robi ANTARES inaczej niż ChatGPT z custom promptem?"

- Nie jesteśmy runtime LLM inference system. Warstwa A = statyczny content bank, pre-computed, faculty-validated, zapisany w Supabase
- Warstwa B = rule-based delivery (FSRS + Pareto + thresholds)
- Warstwa C (do budowy z Aigorithmics) = ML personalization
- **Trzy strategiczne przewagi nad runtime generation: spójność contentu (medical wymaga exact terminology), auditability (AI Act compliance), unit economics (92% net margin)**

### Q2: "Jakie features z 790k datapoints planujecie do ML modelu?"

- Per-question: accuracy, response time, retry count, session time, position in session, correctness streak
- Per-user: accuracy trajectory, learning velocity, topic-specific performance, retention curve parameters, session frequency
- Per-question-static: topic, subtopic, IRT-calibrated difficulty, concept type
- **Kluczowe: sample efficiency jest wysoka bo nie uczymy modelu generatywnego — kalibrujemy parametry delivery layer**

### Q3: "444 userów to za mało na serious ML. Jak walidujecie modele?"

- Zgoda, to jest limitacja — dlatego kolaboracja
- Podejście: (1) leave-one-out cross-validation, (2) pretrained embeddings dla question text, (3) gradient boosting zamiast deep learning (niższa sample complexity), (4) main training-validation na wrześniowej LDEK kohorcie (~500+ osób target)
- Baseline: default FSRS + accuracy-threshold heuristic
- **Target: +15% accuracy w weak-point prediction, +10% retention po 14 dniach**

### Q4: "Dlaczego nie używacie IRT, która jest standardowa w psychometrii?"

- IRT jest w naszym roadmap na Phase 1 — kalibracja trudności pytań
- Ale IRT nie pokrywa temporal dynamics uczenia jednostki
- Dla personalized scheduling potrzebujemy modelu uchwycającego individual forgetting curve — tam wchodzi ML (LSTM lub simpler temporal model na początek)
- **Dwa komplementarne problemy: IRT dla item calibration, ML dla user dynamics**

### Q5: "Jak poradzicie sobie z cold start dla nowych studentów?"

- Diagnostic onboarding session — 10-15 pytań kalibrujących
- Default priors z populacji studentów podobnego etapu studiów
- Rapid adaptation przez pierwsze 50 pytań (Thompson sampling)
- **Fallback na rule-based scheduling dopóki model nie ma wystarczająco signal**

### Q6: "RODO i AI Act — jak to adresujecie?"

- Nie przetwarzamy danych zdrowotnych — behawioralne dane edukacyjne studentów (accuracy, response time)
- RODO base: consent + legitimate interest. Supabase z Row Level Security
- AI training: pseudonimizacja, żadnych PII w feature set
- AI Act: system "limited risk" — żadnych consequential decisions, tylko content recommendation
- **Full framework (risk assessment, model card, human oversight) budujemy w IPA Phase 1 — Aigorithmics ma ekspertyzę przez AI Law Tech Foundation**

---

## 🎓 OD DR MICHAŁA BAŃKI (business / academic)

### Q7: "Jaka jest obecnie wasza forma prawna?"

- Zenit Labs jest przed rejestracją sp. z o.o.
- **Declaration of Intent złożony formalnie 27 marca do Accelpoint** (referuj konkretną datę — to buduje credibility)
- Struktura: 90% Miłosz Krysiak, 10% Romuald Krysiak (minority, pasywny)
- Core team (Darek, Kasia, Laura) w ESOP post-rejestracyjnym, vesting 4 lata z 1-year cliff
- Rejestracja S24 uruchamia się z momentem podpisania Umowy Grantowej, timeline 5-7 dni roboczych
- **Wszystkie kryteria §3 regulaminu AccelBoost adresowane imiennie w Declaration**

### Q8: "Co Aigorithmics konkretnie dostaje oprócz walidacji technologii?"

- Dokumentowane wejście w edtech vertical ($20B+ globalnie do 2027)
- Publishable case study z measurable outcomes (pass rate delta vs control group)
- Access do best-in-class behavioral dataset w polskim medical education
- Pozycja partnera referencyjnego dla LEK rozszerzenia (20k+ users, 5x większy rynek)
- **Potencjalna przyszła kolaboracja przy ich innych ścieżkach — women's health data infrastructure ma bliźniaczą architekturę**

### Q9: "Exit strategy? Co z IP?"

- IP całkowicie w Zenit Labs (regulamin AccelBoost na to pozwala, equity-free grant)
- Roadmap: 2027 Series A post-LDEK launch + LEK content development start
- 2029+ potencjalny strategic acquirer: PWN Group, Nowa Era, lub niszowy zagraniczny medical ed player (AMBOSS, Osmosis/Elsevier)
- **Nie sprzedajemy się teraz — dental to wedge, real value zaczyna się przy LEK scale**

### Q10: "Dlaczego AccelBoost a nie VC?"

- Timing i equity retention
- VC domknęłoby runway do LDEK launch września 2026, ale chciałby 15-20% equity przy obecnej wycenie (too early)
- AccelBoost daje non-dilutive capital + ML ekspertyzę którą inaczej musielibyśmy kupić na rynku
- **Logika: grant teraz, VC w 2027 post-LDEK validation — po udokumentowanej trakcji wycena 3-5x wyższa**

### Q11: "Co jeśli 'Więcej niż LEK' zrobi dentistry-first tier?"

- Nie zrobili przez 5 lat mimo że rynek istniał — strukturalny disincentive, unit economics LDEK są za małe vs ich LEK backlog
- Gdy zrobią: content-first product (LEK DNA), my mamy methodology-first product — różny DNA
- **Okno UD384 jest wąskie.** My już deployuje, oni musieliby budować od zera
- Moat: 790k+ behavioral data + faculty endorsement + ambassador network
- **Nawet jeśli wejdą, my będziemy mieli 6-12 miesięcy product lead**

---

## 🔧 OD MACIEJA MAJEWSKIEGO (operator)

### Q12: "Budżet 400k — rozbij na milestones."

- **125k Product/Tech:** developer/DevOps FTE (czerwiec-grudzień 2026), Supabase scaling infrastructure, ML pipeline integration tools
- **95k Content/Validation:** 10,000+ LDEK explanations production, faculty review (24 professors × ~40 questions each), mechanism chain validation
- **50k Team/Operations:** sp. z o.o. registration, accounting setup, legal compliance, office/tools
- **69k Growth/Expansion:** ambassador network expansion (15 → 40 uczelni), social media content production, university partnership development
- **61k Buffer + team compensation:** core team stipends podczas intensywnego period czerwiec-wrzesień 2026

### Q13: "Timeline — kwiecień teraz, wrzesień launch. 5 miesięcy. Co konkretnie robicie?"

- **Maj 2026:** rejestracja sp. z o.o., developer/DevOps hire, kick-off z Aigorithmics
- **Czerwiec-Lipiec:** 10,000+ explanations production, faculty review parallel track, ML infrastructure integration (Phase 1 start)
- **Sierpień:** soft launch beta z 50-osobowym cohort ambasadorów
- **1 Wrzesień:** public launch Kurs na LDEK + start Phase 2 IPA (ML deployment)
- **Październik-Grudzień:** Phase 2 monitoring na live cohort, prep grudniowa sesja egzaminacyjna
- **Styczeń-Marzec 2027:** final analysis, case study z Aigorithmics, Series A prep

### Q14: "Jak mierzy się sukces IPA?"

- **Phase 1 deliverable:** working ML models w staging, unit tests passed, dokumentacja techniczna
- **Phase 2 deliverable:** production deployment, A/B test setup, measured prediction accuracy
- **Business KPIs:** 14% LDEK penetration (break-even), 500+ paid subscriptions wrzesień-grudzień 2026
- **Validation KPIs:** prediction accuracy >70% na LDEK outcomes, +10% retention delta vs control
- **Output:** published case study, production-ready ML integration, Series A readiness

---

## 🎯 ZASKAKUJĄCE / TRUDNE

### Q15: "Jesteście studentami. Jak to pociągniecie?"

- Jestem PM'em z 9 latami IT industry — BMW/Audi cloud projects, Capgemini, kierowałem 20-osobowymi zespołami
- **Nie udaję że napiszę stack sam — developer/DevOps FTE jest w budżecie od czerwca**
- Darek jako CFO, Kasia jako content QA, Laura jako UX — każdy w swoim lane
- **Studenci jesteśmy jeszcze 3-4 lata, produkt musi żyć dłużej — stąd solid foundation teraz, hiring post-grant, faculty buy-in dla content**

### Q16 (jeśli padnie): "4,707 PLN total revenue — mało."

- Pilotaż, nie GTM. 236 studentów medycyny (znanej skąpej grupy) zapłaciło z własnej kieszeni
- Cena intencjonalnie niska (49.99 PLN/45 dni) — eksperyment product-market fit, nie maksymalizacja revenue
- Kurs na LDEK ma 5x wyższy price point i 6x dłuższy subscription cycle
- **Proof of conversion mamy — scale przychodzi wrzesień 2026**

### Q17 (jeśli padnie): "Jak skalujecie content? 10,000 explanations to gigantyczna praca."

- Dwustopniowy pipeline: AI-assisted generation + human review
- Faculty review — 24 wykładowców × ~40 pytań każdy + quality audit
- Mechanism schema jest znormalizowana — każda eksplanacja follow tę samą strukturę (mechanism → context → conclusion)
- **Realistyczny timeline: 3 miesiące dla pierwszej pełnej iteracji LDEK content, refinement ciągły**

---

## 🟢 UNIWERSALNE ANSWERS DO PYTAŃ-BUŁEK

**"Jakie są największe ryzyka projektu?"**
- Techniczne: ML models mogą wymagać więcej danych niż mamy — mitygacja przez pretrained embeddings i simpler models baseline
- Rynkowe: UD384 może nie wejść w planowanym timeline — mitygacja: produkt działa niezależnie od regulacji (active recall bije passive study też przy starym modelu egzaminu)
- Zespołowe: jestem studentem na dwóch kierunkach medycznych + zarządzanie Koźmiński — mitygacja: dedicated developer hire, Darek jako operations partner, delegacja

**"Co was najbardziej ekscytuje w tym projekcie?"**
- Fakt że budujemy produkt, którego sami potrzebowaliśmy. Biochemii prawie nie zdałem. Platforma którą tworzę teraz jest dokładnie tym, co chciałem mieć 2 lata temu.
- Możliwość zmierzenia rzeczywistej różnicy w wynikach egzaminu — nie metryki vanity, ale czy ludzie zdają.

**"Jesteśmy między wyborem dwóch startupów. Dlaczego wy?"** 
- Founder-market fit nieosiągalny z zewnątrz — codziennie jestem użytkownikiem swojego produktu
- Timing — UD384 gra na naszą korzyść, kolejne 18 miesięcy jest unpowtarzalne
- Dataset 790k+ datapoints już istnieje, nie jest projekcją — ML można wystartować od dnia jeden IPA
- Najważniejsze — **nie pytamy was o uczenie nas od zera. Mamy działający produkt, płacących użytkowników, faculty buy-in. Prosimy o warstwę C.**

---

## 📌 ZŁOTE ZASADY NA CAŁY CALL

1. **Nie tłumacz się defensywnie.** Każde pytanie — bez względu na ton — traktuj jako szansę pokazania konkretu. Pytanie "a co z konkurencją" NIE jest atakiem, to jest prośba o differentiation.

2. **Pauzy są twoim przyjacielem.** 1-2 sekundy ciszy przed odpowiedzią brzmią profesjonalnie. Natychmiastowa odpowiedź brzmi wyuczona.

3. **Jeśli czegoś nie wiesz: "Precyzyjną odpowiedź na to prześlę w follow-upie dziś wieczorem."** Better than BS.

4. **Darek wchodzi tylko gdy konkretnie pytanie finansowe lub operacyjne jest na jego temat.** Nie dzielcie pitchu na dwa głosy niepotrzebnie.

5. **Nie przerywaj pytającemu.** Dosłownie policz do dwóch po ostatnim słowie pytania zanim zaczniesz mówić.

6. **Ostatnie słowo należy do Ciebie.** Jeśli Q&A się kończy, **sam powiedz**: *"Jakie jest dla Państwa najbliższe czerwone światło? Co musimy dopracować, żeby pójść dalej?"* To wymusza explicit feedback + buduje impresję operatora.
