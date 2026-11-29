# Killer Features — Braindump

Zbiór pomysłów na features, które mogą wyróżnić Kurs na LDEK od konkurencji.
Pogrupowane od "najbardziej wartościowe i wykonalne" do "kiedyś w przyszłości".

---

## 🧠 ALGORYTM INTELIGENTNEJ NAUKI

### A) Dynamiczny mix due/unseen (Faza 1 — łatwe)
Obecny hardcoded 60/40 → dynamiczna proporcja.
Formuła: `dueRatio = min(0.9, dueCount / (dueCount + unseenCount + 1))`
- 100 zaległych, 50 nowych → 67% powtórek
- 5 zaległych, 200 nowych → 2% powtórek
- Efekt: student nigdy nie ma sytuacji "zasypany powtórkami"

### B) Retrievability-based priority (Faza 2 — średnie)
ts-fsrs ma `forgettingCurve()` — oblicza P(zapamiętanie) w danym momencie.
Zamiast sortować due reviews po `next_review ASC` (chronologicznie),
sortuj po **najniższym retrievability** → student najpierw powtarza to,
co ma największe ryzyko zapomnienia.
Efekt: optymalne wykorzystanie czasu nauki.

### C) Topic weakness detection (Faza 3 — średnie)
Analizuj `times_correct / times_answered` per topic.
Jeśli student ma topic z accuracy < 50% → doważaj sesje w jego stronę.
Wizualizacja: radar chart na pulpicie z mocnymi/słabymi obszarami.
Efekt: student widzi gdzie ma braki i system sam to adresuje.

### D) "Leeches" detection
Pytanie, które student odpowiada źle > 3 razy pod rząd → leech.
Leeches dostają specjalne traktowanie: wyświetl osobną kartę z wyjaśnieniem
PRZED ponownym zadaniem pytania. Albo zmień format (np. flashcard zamiast MCQ).
Efekt: przełamanie "twardych" pytań, które blokują postęp.

### E) Adaptive difficulty
System śledzi accuracy w ostatnich N pytaniach.
Jeśli > 90% → podnoś trudność (więcej "trudne").
Jeśli < 60% → obniżaj (więcej "łatwe"/"średnie").
Efekt: student jest w strefie optymalnego wyzwania (flow state).

---

## 📊 GAMIFICATION & MOTYWACJA

### F) Daily streak + freeze
Masz already streak. Dodaj:
- "Freeze" — student może "zamrozić" 1 dzień w tygodniu bez utraty streaka
- Streak milestones: 7 dni, 30 dni, 100 dni → achievement badge
- Efekt: utrzymanie codziennego nawyku bez paniki o jeden dzień

### G) XP decay / "świeżość wiedzy"
XP za pytanie maleje z czasem jeśli nie powtarzasz.
Pasek "świeżości wiedzy" per przedmiot — opada jak nie wchodzisz.
Efekt: motywacja do regularnych powtórek, nie jednorazowego przerobienia

### H) Leaderboard z klasami
Globalny ranking + ranking w obrębie uczelni/roku.
Anonimowe nicki. Tygodniowy reset (nie kumulatywny).
Efekt: rywalizacja, social proof, viral growth
UWAGA: wymaga privacy-by-design (nicki, nie imiona)

### I) Achievements/Badges z klinicznym flavorem
Obecne achievementy → rozbuduj o klinicznie brzmiące:
- "Mikrobiolog" — 100% accuracy w mikrobiologii
- "Histopatolog" — przejrzał 500 preparatów
- "Iron Streak" — 30 dni pod rząd
- "Night Owl" — sesja po 23:00
- "Speed Demon" — < 5s average na pytanie
Efekt: dopaminowy feedback loop, shareable

---

## 🔬 CONTENT & LEARNING MODES

### J) Tryb egzaminowy z timerem
Symulacja prawdziwego LDEK: 100 pytań / 150 min.
Timer globalny. Brak wyjaśnień w trakcie.
Podsumowanie na końcu z pełną analizą.
Efekt: oswajanie z presją czasu, benchmark postępu

### K) Flashcard mode
Pytanie → user decyduje "wiem/nie wiem" → flip na odpowiedź.
Szybszy niż MCQ, dobry do powtórek.
Już masz to w HTML quizie (tryb flash) — przenieś do platformy.
Efekt: szybkie powtórki, inna modalność uczenia

### L) "Explain to me like..." — AI wyjaśnienia
Po odpowiedzi, button "Wyjaśnij prościej" → API call do Claude
z kontekstem pytania + odpowiedzi + poziomu studenta.
Generuje personalizowane wyjaśnienie (skojarzenia, analogie, mnemoniki).
Efekt: killer feature, której nikt inny nie ma. Personalizacja AI.
UWAGA: koszt API. Limit np. 10/dzień na darmowym, unlimited na premium.

### M) Knowledge Cards (Karty wiedzy)
Masz to w OSCE. Rozszerz na wszystkie przedmioty.
Przed sesją: "Karta wiedzy: Łańcuch oddechowy" — 2-minutowe streszczenie.
Po sesji: "Zwróć uwagę na..." z linkami do kart z tematów, gdzie miałeś błędy.
Efekt: nauka nie tylko przez pytania, ale też przez reading.

### N) Cross-reference pytań
Pytanie z biochemii o łańcuchu oddechowym → link do pytania z farmakologii
o cyjanku (inhibitor kompleksu IV).
Tag system: pytania mają tagi tematyczne, cross-ref automatyczny.
Efekt: budowanie siatki wiedzy, nie silosów

### O) Question annotations / notatki
Student może dodać własną notatkę do pytania.
Widoczna przy kolejnych powtórkach.
"Zapamiętaj: LL = Leucyna + Lizyna = Lipidy"
Efekt: personalizacja, aktywne uczenie

---

## 📱 UX & ENGAGEMENT

### P) Session summary z radar chartem
Już masz SummaryHero. Rozbuduj o:
- Radar chart: 6 osi = 6 tematów z sesji → widać mocne/słabe
- "Najszybciej" / "Najwolniej" odpowiedź
- Porównanie z poprzednią sesją (trend ↑↓)
Efekt: feedback po każdej sesji, poczucie postępu

### Q) Push notifications / email reminder
"Masz 15 pytań do powtórki — zajmie Ci to 5 minut"
Wysyłane o optymalnej porze (śledź kiedy student zwykle się uczy).
Efekt: retention, przypominanie o powtórkach

### R) Offline mode (PWA)
Service worker cache'uje pytania.
Student w pociągu/bez netu może się uczyć.
Sync odpowiedzi po powrocie online.
Efekt: zero wymówek, uczenie wszędzie

### S) Voice mode (future)
Odczytanie pytania na głos (Web Speech API).
Student odpowiada głosem lub tapnięciem.
Efekt: multimodal, uczenie w samochodzie/na spacerze

---

## 💰 MONETIZATION FEATURES

### T) Freemium gating
Darmowe: 1 przedmiot, 10 pytań/dzień, brak statystyk.
Premium (249 PLN/mies): wszystko, AI wyjaśnienia, leaderboard.
Efekt: konwersja, revenue

### U) Cohort-based challenges
"Wyzwanie tygodnia: Biochemia" — wszyscy studenci robią ten sam zestaw.
Ranking tygodniowy. Nagroda: badge + tydzień premium.
Efekt: viral loop, social, engagement spike

### V) University partnerships
Bulk licensing dla uczelni.
Dashboard dla dziekana: "Jak radzą sobie studenci 2. roku"
Anonimizowane dane → uczelnia widzi trendy.
Efekt: B2B revenue, institutional buy-in

---

## 🏆 TOP 5 KILLER FEATURES (moja rekomendacja co zrobić FIRST)

1. **L) AI wyjaśnienia** — nikt tego nie ma w polskim edtech. Jedno API call,
   ogromna wartość. Prototyp w 1 dzień.

2. **B+C) Retrievability sorting + weakness detection** — to sprawia, że
   algorytm jest NAPRAWDĘ inteligentny, nie tylko FSRS z defaultami.

3. **J) Tryb egzaminowy** — studenci chcą wiedzieć "czy zdam?". Timer +
   100 pytań = symulacja. Masz infrastrukturę.

4. **H) Leaderboard** — social competition = retention. Tygodniowy reset
   żeby nowi gracze mieli szansę.

5. **P) Session summary radar chart** — instant gratification po sesji.
   Masz Recharts. 2-3 godziny roboty.

---

## NIE RÓB TERAZ (ale zapisz na later)

- S) Voice mode — egzotyczne, dużo pracy
- R) Offline PWA — skomplikowane z Supabase sync
- V) University partnerships — potrzebujesz najpierw userów
- O) Annotations — nice to have, nie killer
