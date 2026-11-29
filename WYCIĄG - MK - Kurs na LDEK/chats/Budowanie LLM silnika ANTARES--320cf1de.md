# Budowanie LLM silnika ANTARES

## Human

Czego potrzebujemy, żeby stworzyć LLM będący silnikiem ANTARES opartym na tobie?

## Assistant

_[Claude used conversation_search]_

Miłosz, mega pytanie — i mega temat. Rozpiszę Ci to na czynniki pierwsze, bo budowa LLM-a jako silnika ANTARES to wielowarstwowa sprawa. Zacznijmy od fundamentalnego rozróżnienia, bo tu jest pułapka myślowa:

---

## Nie budujesz LLM-a od zera — budujesz **silnik oparty na LLM-ie**

To kluczowa różnica. Wytrenowanie LLM-a od zera (jak Claude, GPT, Gemini) to koszt rzędu **dziesiątek do setek milionów dolarów**, wymaga tysięcy GPU, petabajtów danych i zespołu 50-200+ badaczy ML. To jest droga Anthropica, OpenAI, Google'a.

Ty potrzebujesz czegoś innego — **silnika domenowego**, który wykorzystuje gotowy LLM jako "mózg bazowy" i obudowuje go wiedzą, logiką i kontekstem specyficznym dla LDEK/medycyny. To jest realne, osiągalne i sensowne finansowo.

Pomyśl o tym tak: Claude to mózg ogólny — jak absolwent medycyny, który jest inteligentny, ale nie zna jeszcze konkretnego egzaminu LDEK, nie wie jakie pytania padają, nie zna polskich realiów dydaktycznych. ANTARES to ten sam mózg, ale **po rezydencji** — wyspecjalizowany, z kontekstem, ze zrozumieniem co student potrzebuje i jak to podać.

---

## Architektura ANTARES — co potrzebujesz warstwa po warstwie

### 1. Fundament: API Claude'a (lub innego LLM-a)

To jest Twój "surowy mózg". Korzystasz z Claude'a przez API — wysyłasz pytanie, dostajesz odpowiedź. Ale surowe API to jak student, który dopiero otworzył podręcznik. Potrzebujesz warstw nad nim.

**Co konkretnie potrzebujesz:**
- Konto na Anthropic API (masz dostęp, bo rozmawiamy)
- Klucz API i dostęp do modelu `claude-sonnet-4-6` (optymalny stosunek jakości do kosztu do zastosowań produkcyjnych) lub `claude-opus-4-6` (najlepsza jakość, wyższy koszt)
- Budżet na tokeny — średnio jedno wyjaśnienie pytania LDEK to ~1000-2000 tokenów wyjściowych + ~500-1000 tokenów wejściowych (prompt + kontekst)

**Szacunek kosztowy na token:** najlepiej sprawdzić aktualny cennik API, ale rzędowo mówisz o groszach za jedno wyjaśnienie. Przy 2500 pytań w bazie, wygenerowanie pełnych wyjaśnień to jednorazowy koszt kilkuset złotych. Real-time queries od studentów to osobny, powtarzalny koszt.

---

### 2. Warstwa wiedzy: RAG (Retrieval-Augmented Generation)

To jest **serce ANTARES**. RAG to mechanizm, który sprawia, że LLM nie odpowiada "z głowy" (co prowadzi do halucynacji), tylko **najpierw przeszukuje Twoją bazę wiedzy, a potem na jej podstawie generuje odpowiedź**.

Jak to działa krok po kroku (tłumaczenie jak dla 6-latka z fachowym językiem):

1. **Student zadaje pytanie** albo system chce wygenerować wyjaśnienie do pytania LDEK
2. **Retriever** (moduł wyszukujący) przeszukuje Twoją bazę wiedzy — podręczniki, wytyczne, materiały dydaktyczne — i wyciąga **top 5-10 najbardziej relevantnych fragmentów** (tzw. *chunks*)
3. Te fragmenty lądują w **prompcie** (instrukcji) do Claude'a jako kontekst: *"Na podstawie poniższych materiałów źródłowych, wygeneruj wyjaśnienie..."*
4. Claude generuje odpowiedź **ugruntowaną w Twoich materiałach** — nie zmyśla, bo ma źródło

**Co potrzebujesz do RAG-a:**

- **Baza wiedzy (Knowledge Base)** — to Twoje materiały: podręczniki stomatologiczne, wytyczne CEM, stare arkusze LDEK z wyjaśnieniami, notatki, schematy. Im lepsza baza, tym lepszy ANTARES. Format: PDF, DOCX, TXT, Markdown — trzeba to przetworzyć na tekst.

- **Chunking pipeline** — skrypt, który dzieli Twoje materiały na "kawałki" (chunks) po ~500-1000 tokenów. Nie byle jak — z zachowaniem kontekstu semantycznego (nie tniesz w połowie zdania, nie oddzielasz tabeli od jej nagłówka).

- **Embedding model** — model, który zamienia każdy chunk tekstu na wektor liczbowy (embedding). Dzięki temu możesz wyszukiwać "semantycznie" — nie po słowach kluczowych, ale po **znaczeniu**. Np. pytanie o "fluoryzację" znajdzie chunk o "profilaktyce fluorkowej" mimo braku dokładnego dopasowania słownego. Opcje: OpenAI `text-embedding-3-small`, Cohere `embed-multilingual-v3.0` (ten lepiej ogarnia polski!), albo open-source `multilingual-e5-large`.

- **Vector database** — baza danych przechowująca embeddingi i pozwalająca na szybkie wyszukiwanie podobieństwa. Opcje: **Pinecone** (managed, najłatwiejszy start), **Weaviate** (open-source, bardziej elastyczny), **ChromaDB** (lekki, świetny do prototypowania), **Supabase pgvector** (jeśli już masz Supabase — dodajesz moduł do istniejącej bazy).

---

### 3. Warstwa instrukcji: System Prompt / Prompt Engineering

To jest **osobowość i metodologia ANTARES**. System prompt to instrukcja, którą Claude dostaje przy każdym zapytaniu — definiuje **kim jest, jak ma odpowiadać, jaki format stosować, czego unikać**.

Dla ANTARES potrzebujesz system promptu, który zawiera:

- **Tożsamość:** "Jesteś ANTARES — silnik AI platformy Kurs na LDEK. Twoim zadaniem jest generowanie wyjaśnień do pytań egzaminacyjnych dla polskich studentów stomatologii."
- **Styl dydaktyczny:** "Wyjaśniaj mechanizmy przyczynowo-skutkowo. Używaj skojarzeń i mnemoników. Używaj fachowej terminologii polskiej i łacińskiej, ale tłumacz ją przystępnie."
- **Format:** "Struktura wyjaśnienia: 1) Prawidłowa odpowiedź, 2) Mechanizm/uzasadnienie, 3) Dlaczego pozostałe opcje są błędne, 4) Kliniczna perełka (ciekawostka/skojarzenie), 5) Powiązane zagadnienia"
- **Guardrails:** "Nie zmyślaj. Jeśli nie masz pewności, zaznacz to. Odwołuj się do źródeł z bazy wiedzy. Nie odpowiadaj na pytania niezwiązane z medycyną/stomatologią."
- **Kontekst studenta:** (opcjonalnie, per-user) "Student ma słabe wyniki z biochemii, preferuje skojarzenia wizualne" — personalizacja!

---

### 4. Warstwa adaptacyjna: Logika biznesowa ANTARES

Tu wchodzi to, co odróżnia ANTARES od "ChatGPT ze skórką". To logika, która **nie siedzi w LLM-ie, tylko w Twoim backendzie** (Firebase/Node.js):

- **Spaced Repetition Engine** — algorytm (np. SM-2 lub jego modyfikacja) decydujący kiedy powtórzyć pytanie. To czysty kod, nie LLM.
- **Difficulty scoring** — analiza odpowiedzi studentów: jeśli 80% odpowiada źle na pytanie X, to pytanie X ma wysoki difficulty score. LLM nie jest do tego potrzebny — to statystyka.
- **Weak spot detection** — identyfikacja słabych stron studenta na podstawie historii odpowiedzi. Kategoryzujesz pytania po tagach (biochemia → aminokwasy → cykl mocznikowy) i jeśli student sypa w danej gałęzi — system serwuje więcej pytań z tej gałęzi.
- **Priority scoring** — analiza częstotliwości tematów na realnych egzaminach LDEK (zasada Pareto). To dane, nie AI.

**Kluczowy insight:** ANTARES to **nie jest jeden monolityczny AI**. To orkiestra, w której LLM (Claude) gra pierwszoplanową rolę (generowanie wyjaśnień, rozumienie pytań, personalizacja), ale dyrygent (logika biznesowa) i reszta instrumentów (algorytmy, statystyka, baza danych) są równie ważne.

---

### 5. Warstwa danych: Pipeline i infrastruktura

**Co potrzebujesz zbudować:**

- **Question Ingestion Pipeline** — skrypt/system do dodawania nowych pytań do bazy. Każde pytanie musi mieć: treść, opcje odpowiedzi, prawidłowa odpowiedź, tagi (przedmiot, temat, podtemat), źródło, difficulty score, i — generowane przez ANTARES — wyjaśnienie.

- **Explanation Generation Pipeline** — batch process, który bierze pytanie, wyszukuje kontekst w bazie wiedzy (RAG), generuje wyjaśnienie przez Claude'a, a potem **przechodzi human review** (Ty lub merytorycy weryfikujecie jakość). To jest krytyczne — nie puścisz niesprawdzonego wyjaśnienia do studentów medycyny.

- **Feedback loop** — studenci mogą raportować błędy w wyjaśnieniach, oceniać je (thumbs up/down), a te dane wracają do Ciebie jako sygnał co trzeba poprawić.

- **Analytics pipeline** — zbieranie danych o interakcjach (790k+ odpowiedzi i rośnie). Te dane są złotem — pozwalają Ci ciągle ulepszać algorytmy adaptacyjne.

---

### 6. Opcjonalnie w przyszłości: Fine-tuning

Fine-tuning to **dotrenowanie** istniejącego modelu na Twoich danych, żeby sam z siebie (bez RAG-a) lepiej odpowiadał na pytania LDEK. To jak różnica między konsultantem, który za każdym razem sięga do notatek (RAG), a ekspertem, który już to wszystko zinternalizował (fine-tuning).

**Kiedy to ma sens:**
- Gdy masz **tysiące** par pytanie-wyjaśnienie, które przeszły weryfikację merytoryczną
- Gdy chcesz obniżyć koszt per query (fine-tuned model potrzebuje mniejszego promptu)
- Gdy chcesz spójności stylu bez ciągłego powtarzania instrukcji w system prompcie

**Kiedy NIE ma sensu (czyli teraz):**
- Za mało zweryfikowanych danych treningowych
- RAG + dobry system prompt daje wystarczająco dobrą jakość
- Fine-tuning jest droższy i trudniejszy do iterowania — zmiana promptu to minuty, zmiana fine-tuningu to godziny/dni

Anthropic oferuje fine-tuning przez API, ale na dzień dzisiejszy lepiej sprawdzić aktualną dostępność i cennik.

---

## Konkretny Stack Technologiczny — moja rekomendacja dla ANTARES v1

| Warstwa | Technologia | Dlaczego |
|---|---|---|
| LLM | Claude API (Sonnet 4.6) | Najlepszy stosunek jakości do ceny, świetny polski, doskonałe rozumienie kontekstu medycznego |
| Embeddingi | Cohere `embed-multilingual-v3.0` | Najlepszy multilingual embedding, świetnie ogarnia polski |
| Vector DB | Pinecone (Starter/Standard) | Managed, zero DevOps, skaluje się sam |
| Backend | Firebase Functions (Node.js) | Już to masz, bez migracji |
| Baza danych | Firestore (istniejący) | Pytania, wyniki studentów, metadata |
| Chunking | LangChain lub LlamaIndex | Gotowe narzędzia do dzielenia dokumentów i budowania pipeline'u RAG |
| Orchestration | LangChain.js lub Vercel AI SDK | Łączy RAG + prompt + LLM w jeden flow |
| Human Review | Prosty panel admina | Ty/merytorycy zatwierdzają wyjaśnienia przed publikacją |

---

## Roadmapa budowy — co robić po kolei

**Faza 1: Proof of Concept (2-4 tygodnie)**
- Podłączenie Claude API do backendu
- Napisanie system promptu ANTARES v1
- Wygenerowanie wyjaśnień do 50 pytań testowych (bez RAG-a, tylko prompt engineering)
- Weryfikacja merytoryczna przez Ciebie
- Testowanie na 2-3 studentach

**Faza 2: RAG Integration (4-6 tygodni)**
- Zebranie i przetworzenie materiałów źródłowych (podręczniki, wytyczne)
- Setup Pinecone + Cohere embeddings
- Budowa pipeline: pytanie → retrieval → augmented prompt → Claude → odpowiedź
- A/B test: wyjaśnienia z RAG vs bez RAG — porównanie jakości

**Faza 3: Adaptive Layer (6-8 tygodni)**
- Integracja z istniejącym spaced repetition engine
- Budowa weak spot detection na podstawie historii odpowiedzi
- Personalizacja promptów na podstawie profilu studenta
- Dashboard analytics dla studentów

**Faza 4: Scale & Polish (ongoing)**
- Batch generation wyjaśnień dla pełnej bazy 2500+ pytań
- Human review pipeline
- Feedback loop od studentów
- Optymalizacja kosztów (caching, pre-generation)
- Ewentualny fine-tuning gdy będzie wystarczająca ilość danych

---

## Koszty szacunkowe (miesięczne, przy 500 aktywnych studentach)

- **Claude API:** ~200-600 PLN/mies (zależy od ilości real-time queries vs pre-generated explanations)
- **Pinecone:** darmowy tier na start, potem ~80-150 PLN/mies
- **Cohere Embeddings:** darmowy tier na start (1000 calls/min), potem pay-as-you-go
- **Firebase:** już masz
- **Łącznie infrastruktura ANTARES:** ~300-800 PLN/mies na start

Przy cenie 249 PLN/student/mies i 500 studentach to **0.3-0.6% przychodów**. Kosmicznie dobra marża.

---

## Jedno kluczowe ostrzeżenie

W kontekście AccelBoost i Orłów Innowacji — **bądź precyzyjny w tym, czym ANTARES jest i czym nie jest**. To nie jest "nasz własny LLM". To jest **silnik domenowy oparty na state-of-the-art LLM z warstwą RAG i logiką adaptacyjną**. Brzmi to równie impresyjnie (a dla technicznego jury nawet bardziej, bo to jest pragmatyczne i realistyczne podejście), ale nie naraża Cię na pytania w stylu "jaki jest Wasz training pipeline, ile GPU używacie" — na które nie masz odpowiedzi, bo nie trenujesz modelu od zera.

Jak to sprzedać inwestorowi/jury: *"ANTARES to nasz proprietary AI engine, który łączy zaawansowane modele językowe z dedykowaną bazą wiedzy medycznej i algorytmami adaptacyjnego uczenia. To nie jest wrapper na ChatGPT — to orkiestracja kilku systemów AI z naszą unikalną logiką dydaktyczną, zwalidowaną na 790 000 interakcji studenckich."*

---

Pytaj dalej — mogę rozwinąć dowolną z tych warstw, pomóc napisać system prompt, albo zaprojektować konkretny RAG pipeline. Co Cię najbardziej interesuje na start?
