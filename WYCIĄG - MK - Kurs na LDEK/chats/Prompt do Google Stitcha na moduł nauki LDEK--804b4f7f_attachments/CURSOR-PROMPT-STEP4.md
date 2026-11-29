# CURSOR PROMPT — Krok 4: Tematy, przykładowe pytania i sesja nauki

Dodaj do kontekstu: .cursorrules, app/globals.css, lib/supabase/server.ts, features/subjects/, app/(dashboard)/przedmioty/[subjectId]/page.tsx

---

## CZĘŚĆ A: Seed tematów i przykładowych pytań

Stwórz plik `scripts/seed-content.sql` z danymi do wklejenia w Supabase SQL Editor.

### Tematy dla Biochemii (subject_id = 'biochemia'):

```sql
INSERT INTO topics (id, subject_id, name, display_order, question_count) VALUES
  ('BIO-AA', 'biochemia', 'Aminokwasy i białka', 1, 5),
  ('BIO-ENZ', 'biochemia', 'Enzymy i kinetyka enzymatyczna', 2, 5),
  ('BIO-MET', 'biochemia', 'Metabolizm węglowodanów', 3, 5),
  ('BIO-LIP', 'biochemia', 'Metabolizm lipidów', 4, 5),
  ('BIO-ETC', 'biochemia', 'Łańcuch oddechowy i fosforylacja oksydacyjna', 5, 5),
  ('BIO-NK', 'biochemia', 'Kwasy nukleinowe i replikacja DNA', 6, 5);
```

### Tematy dla Anatomii (subject_id = 'anatomia'):

```sql
INSERT INTO topics (id, subject_id, name, display_order, question_count) VALUES
  ('ANA-CZA', 'anatomia', 'Czaszka i kości twarzoczaszki', 1, 5),
  ('ANA-MIE', 'anatomia', 'Mięśnie żucia i mimiczne', 2, 5),
  ('ANA-NAC', 'anatomia', 'Naczynia głowy i szyi', 3, 5),
  ('ANA-NER', 'anatomia', 'Nerwy czaszkowe', 4, 5),
  ('ANA-JAM', 'anatomia', 'Jama ustna i jej struktury', 5, 5);
```

### Przykładowe pytania (5 dla BIO-ETC, 5 dla BIO-AA):

```sql
INSERT INTO questions (id, topic_id, text, options, correct_option_id, explanation, difficulty, source_exam, source_code) VALUES

-- Łańcuch oddechowy (BIO-ETC)
('bio-etc-001', 'BIO-ETC',
 'Który kompleks łańcucha oddechowego NIE pompuje protonów przez wewnętrzną błonę mitochondrialną?',
 '[{"id":"a","text":"Kompleks I (dehydrogenaza NADH)"},{"id":"b","text":"Kompleks II (dehydrogenaza bursztynianowa)"},{"id":"c","text":"Kompleks III (cytochrom bc₁)"},{"id":"d","text":"Kompleks IV (oksydaza cytochromowa)"},{"id":"e","text":"Syntaza ATP (kompleks V)"}]',
 'b',
 'Kompleks II (dehydrogenaza bursztynianowa) jest jedynym kompleksem łańcucha oddechowego, który NIE pompuje protonów (H⁺) przez wewnętrzną błonę mitochondrialną. Dlatego FADH₂, który oddaje elektrony do kompleksu II, daje mniej ATP (~1,5) niż NADH (~2,5), który oddaje elektrony do kompleksu I. Kompleks II przyjmuje elektrony z FADH₂ i przekazuje je na ubichinon (CoQ), ale nie generuje gradientu protonowego.',
 'srednie', NULL, NULL),

('bio-etc-002', 'BIO-ETC',
 'Ile cząsteczek ATP (netto) powstaje z pełnego utlenienia jednej cząsteczki glukozy w warunkach tlenowych?',
 '[{"id":"a","text":"2 ATP"},{"id":"b","text":"4 ATP"},{"id":"c","text":"30-32 ATP"},{"id":"d","text":"36-38 ATP"},{"id":"e","text":"24 ATP"}]',
 'c',
 'Współczesne obliczenia uwzględniające stosunek P/O i koszt transportu wskazują na ~30-32 ATP netto z jednej cząsteczki glukozy. Dawniej podawano 36-38, ale ta wartość nie uwzględnia kosztu transportu NADH z cytoplazmy do mitochondrium (wahadło malat-asparaginian lub glicerolo-3-fosforanowe) oraz dokładnego stosunku H⁺/ATP w syntazie ATP.',
 'srednie', NULL, NULL),

('bio-etc-003', 'BIO-ETC',
 'Cyjanek hamuje łańcuch oddechowy poprzez blokowanie:',
 '[{"id":"a","text":"Kompleksu I"},{"id":"b","text":"Kompleksu II"},{"id":"c","text":"Kompleksu III"},{"id":"d","text":"Kompleksu IV (oksydazy cytochromowej)"},{"id":"e","text":"Syntazy ATP"}]',
 'd',
 'Cyjanek (CN⁻) jest klasycznym inhibitorem kompleksu IV (oksydazy cytochromowej). Wiąże się z jonem żelaza (Fe³⁺) w centrum aktywnym, uniemożliwiając transfer elektronów na tlen. Efekt: całkowite zatrzymanie łańcucha oddechowego, brak produkcji ATP, śmierć komórki. Inne inhibitory kompleksu IV to: tlenek węgla (CO) i siarkowodór (H₂S).',
 'latwe', NULL, NULL),

('bio-etc-004', 'BIO-ETC',
 'Oligomycyna jest inhibitorem:',
 '[{"id":"a","text":"Kompleksu I"},{"id":"b","text":"Kompleksu III"},{"id":"c","text":"Kompleksu IV"},{"id":"d","text":"Syntazy ATP (kompleksu V)"},{"id":"e","text":"Translokazy ADP/ATP"}]',
 'd',
 'Oligomycyna blokuje podjednostkę F₀ syntazy ATP, zamykając kanał protonowy. Protony nie mogą przepływać z powrotem do matrix mitochondrialnej, więc ATP nie jest syntetyzowane. Co ważne, oligomycyna hamuje również łańcuch oddechowy (pośrednio), ponieważ nagromadzenie protonów w przestrzeni międzybłonowej hamuje dalsze pompowanie przez kompleksy I, III i IV.',
 'latwe', NULL, NULL),

('bio-etc-005', 'BIO-ETC',
 'Rozkurczyciele (uncouplers) łańcucha oddechowego, takie jak 2,4-dinitrofenol (DNP), powodują:',
 '[{"id":"a","text":"Zahamowanie transportu elektronów"},{"id":"b","text":"Zwiększenie syntezy ATP"},{"id":"c","text":"Rozproszenie gradientu protonowego jako ciepło"},{"id":"d","text":"Zahamowanie syntazy ATP"},{"id":"e","text":"Odwrócenie kierunku transportu elektronów"}]',
 'c',
 'DNP i inne rozkurczyciele (np. termogenina/UCP1 w brunatnej tkance tłuszczowej) są lipofilowymi słabymi kwasami, które przenoszą protony przez wewnętrzną błonę mitochondrialną z pominięciem syntazy ATP. Gradient protonowy jest rozpraszany jako ciepło zamiast być wykorzystywany do syntezy ATP. Transport elektronów jest przyspieszony (brak hamowania zwrotnego), ale ATP nie powstaje — energia jest uwalniana jako ciepło.',
 'trudne', NULL, NULL),

-- Aminokwasy i białka (BIO-AA)
('bio-aa-001', 'BIO-AA',
 'Który aminokwas jest jedynym iminokwasem wśród standardowych aminokwasów białkowych?',
 '[{"id":"a","text":"Glicyna"},{"id":"b","text":"Prolina"},{"id":"c","text":"Histydyna"},{"id":"d","text":"Tryptofan"},{"id":"e","text":"Cysteina"}]',
 'b',
 'Prolina jest jedynym iminokwasem — jej grupa aminowa jest częścią pierścienia pirolidynowego (cykliczna struktura, w której łańcuch boczny jest połączony zarówno z atomem azotu, jak i z węglem α). To sprawia, że prolina wprowadza sztywne zagięcia w łańcuchu polipeptydowym i jest częstym „łamaczem" struktur α-helisy.',
 'latwe', NULL, NULL),

('bio-aa-002', 'BIO-AA',
 'Które aminokwasy są uważane za całkowicie ketogenne (wyłącznie ketogenne)?',
 '[{"id":"a","text":"Leucyna i alanina"},{"id":"b","text":"Leucyna i lizyna"},{"id":"c","text":"Izoleucyna i walina"},{"id":"d","text":"Fenyloalanina i tyrozyna"},{"id":"e","text":"Treonina i metionina"}]',
 'b',
 'Leucyna i lizyna to jedyne dwa aminokwasy całkowicie ketogenne — ich szkielet węglowy jest przekształcany wyłącznie w acetylo-CoA lub acetoacetylo-CoA, nigdy w pirogronian ani pośredniki cyklu Krebsa. Nie mogą więc być źródłem glukozy (brak glukoneogenezy z acetylo-CoA). Mnemonik: „LL = Leucyna + Lizyna = Lipidy (ketony)".',
 'srednie', NULL, NULL),

('bio-aa-003', 'BIO-AA',
 'Wiązanie peptydowe ma charakter:',
 '[{"id":"a","text":"Pojedynczego wiązania z pełną swobodą rotacji"},{"id":"b","text":"Podwójnego wiązania"},{"id":"c","text":"Częściowo podwójnego wiązania (rezonansowego) — płaskie i sztywne"},{"id":"d","text":"Wiązania jonowego"},{"id":"e","text":"Wiązania kowalencyjnego bez ograniczeń konformacyjnych"}]',
 'c',
 'Wiązanie peptydowe (-CO-NH-) ma charakter częściowo podwójny dzięki rezonansowi — wolna para elektronów azotu jest zdelokalizowana na grupę karbonylową. Konsekwencje: wiązanie jest płaskie (6 atomów w jednej płaszczyźnie), sztywne (brak swobodnej rotacji), a konfiguracja jest zwykle trans (łańcuchy boczne po przeciwnych stronach).',
 'latwe', NULL, NULL),

('bio-aa-004', 'BIO-AA',
 'Który aminokwas zawiera grupę tiolową (-SH) zdolną do tworzenia mostków disiarczkowych?',
 '[{"id":"a","text":"Metionina"},{"id":"b","text":"Seryna"},{"id":"c","text":"Cysteina"},{"id":"d","text":"Treonina"},{"id":"e","text":"Tyrozyna"}]',
 'c',
 'Cysteina posiada grupę sulfhydrylową (-SH) w łańcuchu bocznym. Dwie reszty cysteinowe mogą tworzyć mostek disiarczkowy (-S-S-) przez utlenianie, tworząc cystynę. Mostki disiarczkowe stabilizują strukturę trzeciorzędową i czwartorzędową białek, szczególnie białek wydzielniczych (np. insulina, immunoglobuliny). Metionina też zawiera siarkę, ale w formie tioeterowej (-S-CH₃), niezdolnej do tworzenia mostków.',
 'latwe', NULL, NULL),

('bio-aa-005', 'BIO-AA',
 'Punkt izoelektryczny (pI) aminokwasu z kwaśnym łańcuchem bocznym (np. kwas asparaginowy) wynosi:',
 '[{"id":"a","text":"Powyżej 7 (zasadowy)"},{"id":"b","text":"Dokładnie 7 (obojętny)"},{"id":"c","text":"Poniżej 7 (kwaśny)"},{"id":"d","text":"Zależy od temperatury"},{"id":"e","text":"Zawsze równy pKa grupy α-aminowej"}]',
 'c',
 'Punkt izoelektryczny aminokwasu z dodatkową grupą kwaśną w łańcuchu bocznym (Asp: pI ≈ 2,77; Glu: pI ≈ 3,22) jest średnią z dwóch najniższych wartości pKa (pKa₁ grupy α-karboksylowej i pKa łańcucha bocznego), więc jest poniżej 7. Przy pH = pI aminokwas jest w formie obojnaczej (zwitterjonowej) i nie migruje w polu elektrycznym.',
 'srednie', NULL, NULL);
```

Zapisz ten plik jako `scripts/seed-content.sql`. Powiedz użytkownikowi żeby wkleił go w Supabase SQL Editor i kliknął Run.

---

## CZĘŚĆ B: Sesja nauki — widok pytania i odpowiedzi

### Pliki do stworzenia:

```
app/(dashboard)/sesja/[sessionId]/page.tsx                    — Strona aktywnej sesji (client component)
features/session/components/QuestionCard.tsx                   — Karta z pytaniem
features/session/components/AnswerOption.tsx                    — Pojedyncza opcja odpowiedzi (A/B/C/D/E)
features/session/components/SessionTopBar.tsx                  — Pasek sesji (postęp, timer, zakończ)
features/session/components/FeedbackPanel.tsx                  — Panel po odpowiedzi (wyjaśnienie + pewność)
features/session/components/ConfidenceRating.tsx               — Trzy przyciski pewności
features/session/hooks/useSession.ts                           — Hook zarządzający stanem sesji
features/session/hooks/useTimer.ts                             — Hook z timerem
features/session/types.ts                                      — Typy
features/session/api/startSession.ts                           — Server action: rozpocznij sesję
features/session/api/submitAnswer.ts                           — Server action: zapisz odpowiedź
```

### Typy (features/session/types.ts):

```typescript
export type SessionMode = 'nauka' | 'egzamin' | 'powtorka'

export type Confidence = 'nie_wiedzialem' | 'troche' | 'na_pewno'

export interface SessionQuestion {
  id: string
  text: string
  options: { id: string; text: string }[]
  correctOptionId: string
  explanation: string
  difficulty: string
  sourceCode: string | null
  topicName: string
}

export interface SessionState {
  sessionId: string
  questions: SessionQuestion[]
  currentIndex: number
  answers: SessionAnswer[]
  mode: SessionMode
  isShowingFeedback: boolean
  selectedOptionId: string | null
}

export interface SessionAnswer {
  questionId: string
  selectedOptionId: string
  isCorrect: boolean
  confidence: Confidence | null
  timeSpentSeconds: number
}
```

### Server action: rozpocznij sesję (features/session/api/startSession.ts):

```typescript
"use server"
// 1. Pobierz pytania z Supabase dla danego przedmiotu/tematu
// 2. Stwórz rekord w study_sessions
// 3. Zwróć sessionId i pytania
// Dla trybu 'nauka': losowe pytania z przedmiotu (na razie, FSRS później)
// Dla trybu 'egzamin': losowe pytania, bez feedbacku po każdym
// Dla trybu 'powtorka': pytania z next_review < NOW() (na razie fallback na losowe)
```

### Server action: zapisz odpowiedź (features/session/api/submitAnswer.ts):

```typescript
"use server"
// 1. Zapisz odpowiedź w session_answers
// 2. Zaktualizuj user_question_progress (upsert)
// 3. Na razie bez FSRS — po prostu zapisz times_answered++, times_correct++ jeśli poprawna
```

### Strona sesji (app/(dashboard)/sesja/[sessionId]/page.tsx):

To musi być client component ("use client") bo zarządza stanem w czasie rzeczywistym.

Parametr [sessionId] na razie może być "new" — sesja tworzy się po wejściu.
Redirect z Subject Dashboard: przycisk "Rozpocznij sesję" kieruje na `/sesja/new?subject=biochemia&mode=nauka&count=10`

### SessionTopBar (góra strony, zastępuje normalny TopBar):

- Lewa strona: pill z nazwą przedmiotu (np. "Biochemia") — bg-brand-card-1 rounded-pill px-4 py-1.5 text-body-sm font-medium
- Środek: "PYTANIE 1 / 10" w font-mono text-body-sm + cienki pasek postępu poniżej (gold fill, 3px, pełna szerokość)
- Prawa strona (w trybie egzaminu): timer w font-mono text-body-md (np. "14:32")
- Prawa strona: przycisk "Zakończ sesję ✕" w text-body-sm text-muted hover:text-error

### QuestionCard (środek, max-w-3xl mx-auto):

- Badge trudności: pill obok kodu pytania (jeśli jest)
  - "Łatwe" — bg-success/10 text-success
  - "Średnie" — bg-brand-gold/10 text-brand-gold  
  - "Trudne" — bg-error/10 text-error
- Tekst pytania: font-body text-body-lg leading-relaxed text-white
- Opcjonalne miejsce na obrazek (na razie puste)

### AnswerOption (pod pytaniem, lista pionowa, gap-3):

Każda opcja to klikalny card:
- Lewa strona: literka (A/B/C/D/E) w kółku 32px
  - Domyślny stan: bg-brand-card-1 border border-[rgba(255,255,255,0.08)] text-secondary
  - Hover: border-brand-sage/50
  - Wybrany: border-brand-gold bg-brand-gold/10 — literka: bg-brand-gold text-brand-bg
  - Po sprawdzeniu — poprawna: border-success bg-success/10
  - Po sprawdzeniu — błędna (wybrana): border-error bg-error/10
  - Po sprawdzeniu — poprawna (nie wybrana): border-success/50
- Prawa strona: tekst odpowiedzi w font-body text-body-md
- transition-all duration-200
- Tylko jedna opcja do wybrania naraz

### Przycisk "Sprawdź odpowiedź":

- Pod opcjami, pełna szerokość (max-w-3xl)
- bg-brand-gold text-brand-bg font-body font-semibold rounded-btn py-3.5 text-body-md
- hover:brightness-110 transition
- disabled gdy nie ma wybranej odpowiedzi: opacity-50 cursor-not-allowed
- Po kliknięciu: pokaż FeedbackPanel

### FeedbackPanel (pojawia się pod pytaniem po sprawdzeniu):

Nagłówek:
- Poprawna: ikona CheckCircle + "Poprawna odpowiedź!" w text-success font-semibold text-body-lg
- Błędna: ikona XCircle + "Niepoprawna odpowiedź" w text-error font-semibold text-body-lg
- Pod nagłówkiem: "Twoja odpowiedź: A · Poprawna: B" w text-body-sm text-secondary

Karta wyjaśnienia:
- bg-brand-card-1 rounded-card p-5
- Nagłówek: "Wyjaśnienie" w font-heading text-heading-sm
- Treść: font-body text-body-md text-secondary leading-relaxed
- Wyjaśnienie renderowane z obsługą: **pogrubienie**, terminy w backtickach jako inline code

### ConfidenceRating (pod wyjaśnieniem):

Label: "Jak dobrze znałeś odpowiedź?" w font-body text-body-md font-medium

Trzy przyciski w rzędzie (grid-cols-3 gap-3):
- "Nie wiedziałem" — bg-error/[0.08] border border-error/20 hover:border-error/40 text-error
  - Mała kropka/ikona error po lewej
- "Trochę wiedziałem" — bg-brand-gold/[0.08] border border-brand-gold/20 hover:border-brand-gold/40 text-brand-gold
  - Mała kropka/ikona gold po lewej
- "Wiedziałem na pewno" — bg-success/[0.08] border border-success/20 hover:border-success/40 text-success
  - Mała kropka/ikona success po lewej

Po kliknięciu jednego z trzech: podświetl wybrany (border i bg intensywniejsze), potem pokaż przycisk "Następne pytanie →"

### Przycisk "Następne pytanie":

- Sticky na dole ekranu (fixed bottom bar, 64px, bg-brand-bg/95 backdrop-blur border-t border-[rgba(255,255,255,0.06)])
- Lewa strona: "PYTANIE 1 / 10" z mini progress barem
- Prawa strona: "Następne pytanie →" — bg-brand-gold text-brand-bg rounded-btn px-6 py-2.5 font-semibold
- Disabled dopóki nie wybrano pewności (confidence)

### useSession hook (features/session/hooks/useSession.ts):

Stan sesji zarządzany przez Zustand lub useState:
```typescript
- questions: SessionQuestion[]
- currentIndex: number
- selectedOptionId: string | null
- isShowingFeedback: boolean
- answers: SessionAnswer[]
- confidence: Confidence | null

- selectOption(optionId: string): void
- checkAnswer(): void  // → pokaż feedback
- setConfidence(c: Confidence): void
- nextQuestion(): void // → currentIndex++ lub zakończ sesję
```

### useTimer hook:
```typescript
- elapsed: number (sekundy)
- isRunning: boolean
- start(): void
- pause(): void
- reset(): void
```

Timer startuje po załadowaniu pytania, pauzuje po sprawdzeniu odpowiedzi, resetuje przy następnym pytaniu.

### SmartSessionCTA — update:

Przycisk "Rozpocznij sesję" na Subject Dashboard powinien teraz linkować do:
`/sesja/new?subject={subjectId}&mode=nauka&count=10`

Na razie count=10 (bo mamy 10 pytań w seedzie). Docelowo będzie konfigurowalny.

### Sidebar podczas sesji:

Sidebar powinien być automatycznie zwinięty (collapsed) gdy ścieżka zaczyna się od `/sesja/`. Dodaj ten warunek do sidebarStore lub do layout.

---

## WAŻNE ZASADY:
- Wszystkie teksty po polsku z pełnymi ogonkami (ą, ę, ć, ś, ź, ż, ó, ł, ń)
- Żadnych emoji — tylko ikony z lucide-react
- Maksymalnie 150 linii na plik — rozbijaj na komponenty
- Fonty: font-heading (DM Serif Display), font-body (DM Sans), font-mono (DM Mono)
- Kolory z design systemu: brand-bg, brand-card-1, brand-card-2, brand-sage, brand-gold, success, error, warning
- Animacje: transition-all duration-200 na hover states
- "use client" tylko tam gdzie potrzebne (sesja = client, bo real-time state)
