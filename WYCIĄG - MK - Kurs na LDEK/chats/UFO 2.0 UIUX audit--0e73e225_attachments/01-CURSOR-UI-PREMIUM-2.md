# 01 — Cursor: fixy + premium UI/UX sesji i podsumowania (Mac · iPhone · iPad)

Prompty do wklejania po kolei. Każdy krok = jeden PR. Sprawdzone na kodzie
`main` (commit `60c86ad`, 27.09) i na screenach z 06.10.

Ten plik dotyczy **wyglądu i zachowania**. Unifikacja komponentów wyjaśnień
(`ExplanationView`, kontrakt v3, „zawiera/pomija”) jest w `03-UNIFIKACJA-SZABLONY.md`.
Kolejność całości: **K0 → K1 → K2 → K3** (szybkie bugi i typografia, mogą iść
dziś) → **U0–U5** z pliku 03 → **K4–K11** tutaj → **U6–U7** → P1… z pliku 05.
K4 stoi po U5, bo opiera się na `ExplanationView` i linii statusu pewności.

Macierz urządzeń, na której każdy krok ma screenshoty w PR (Safari, nie tylko
Chrome DevTools — WebKit renderuje fonty, `position: sticky` i safe area inaczej):

| Urządzenie | Viewport CSS | Uwagi |
|---|---|---|
| iPhone 15/16 | 390 × 844 | notch, home indicator, pasek Safari na dole |
| iPhone SE | 375 × 667 | najciaśniejszy realny ekran |
| iPhone poziomo | 844 × 390 | safe area po bokach (wycięcie) |
| iPad 10/Air pionowo | 820 × 1180 | najczęstszy tablet studentów |
| iPad poziomo | 1180 × 820 | często z klawiaturą Magic Keyboard |
| iPad Split View 1/3 i 1/2 | 375 × 1180, 590 × 820 | aplikacja obok PDF-a — realny scenariusz nauki |
| MacBook Air | 1440 × 900 i 1280 × 800 | Safari + Chrome, trackpad, skróty klawiszowe |

---

## K0 — otwarcie (wklej raz)

```
Robimy pass jakości UI w sesji nauki i podsumowaniu Kurs na LDEK. Cel: wygląd
premium i bezbłędne działanie na iPhonie, iPadzie i Macu.

Zasady na całą serię:
- Jeden krok = jeden PR, atomowe commity, feature-folder, zero importów między
  feature'ami poza features/shared/.
- Max 150 linii dotyczy plików NOWYCH i plików, które rozbijamy (03/U2, U3, U6,
  U7). Pliki legacy, które tylko poprawiasz w K1–K3 (FeedbackPanel 502,
  SummaryHero 333, SummaryAnswerStrip 176…), mogą zostać dłuższe do czasu
  ich rozbicia — NIE refaktoryzuj ich przy okazji poprawki błędu.
- Kolory tylko z tokenów (tailwind.config.ts + app/globals.css), fonty: DM Serif
  Display (nagłówki), DM Sans (reszta). Lucide z strokeWidth={1.5}. Zero emoji.
  Teksty tylko przez messages/pl.json.
- Nie ruszasz logiki sesji, FSRS, mastery, wariantów feedbacku, telemetrii.
- Każdy PR: screenshoty z macierzy urządzeń (wkleję tabelę) z iOS Safari
  (Simulator albo urządzenie) i macOS Safari, nie tylko z Chrome DevTools.
- Każdy PR: npm test, lint, build, lista plików z liczbą linii.
- Jak czegoś nie wiesz — pytasz, nie zgadujesz.

Potwierdź jednym akapitem i czekaj na K1.
```

---

## K1 — szybkie bugi widoczne na screenach

```
Zadanie: sześć bugów, każdy osobny commit.

1. Przycięte kółka nawigacji (SessionProgressSquares.tsx:47-53 +
   lib/sessionProgressSquare.ts). Aktualne kółko ma ring-1 + ring-offset-2
   (3 px na zewnątrz), a kontener ma overflow-x-auto + overflow-y-hidden
   i py-0.5 → ring jest obcinany z góry i z dołu. Fix: py-1.5 (6 px) wewnątrz
   kontenera ze scrollem ORAZ zmiana ringu na wewnętrzny obrys bez offsetu
   (ring-2 ring-inset ring-brand-gold) — wtedy nic nie wystaje. Sprawdź
   z overflows=true i false, w SessionTopBar na 375 px i 1440 px.

2. Złoty łuk na ringu wyniku w podsumowaniu nie rysuje się w ogóle
   (SummaryHero.tsx:249 stroke="var(--brand-gold)"). Zmienna --brand-gold NIE
   ISTNIEJE w globals.css (w @theme jest --color-brand-gold), więc stroke jest
   niepoprawny i łuk znika — na screenie 40% widać sam szary okrąg. Ta sama
   zmienna w 25 klasach focus-visible:outline-[color:var(--brand-gold)]
   w 12 plikach: tam kolor spada do currentColor, a globalny :focus-visible
   (globals.css:147) i tak daje złoto — obrys jest, ale niespójny. Fix:
   w app/globals.css w :root alias --brand-gold: var(--color-brand-gold);
   klasy zostają. Dowód: screenshot ringu 40% i fokusu Tab na „Dalej”.

3. Pusta pigułka obok „+10 XP za tę sesję” (SummaryPositivesBar.tsx:53-58,
   showReadinessSkeleton). Skeleton gotowości zostaje na zawsze, gdy
   insightsLoading=true, a examReadiness nie przyjdzie. Fix: skeleton
   maksymalnie 4 s (timeout w hooku ładowania insightów), potem znika; gdy
   insighty przyjdą bez examReadiness — nie renderuj nic. Test: insighty
   bez readiness → zero pustych elementów.

4. Odmiana liczebników. „Utrwal 3 błędnych pytań”, „Streak: 1 dni”, „1 dni
   temu” (klucz daysAgo używa {days}, nie {count}), „Powiadomienia, 1
   nieprzeczytanych”. next-intl obsługuje ICU plural. Przepisz WSZYSTKIE
   komunikaty z liczbą przed rzeczownikiem ({count}, {days}, {answered},
   {total}… — każdy placeholder liczbowy) w messages/pl.json na
   {count, plural, one {...} few {...} many {...} other {...}} (polski:
   one = 1, few = 2–4/22–24…, many = 5–21…, other = ułamki). Przykład:
   "summaryRecommendedRetry": "Utrwal {count, plural, one {# błędne pytanie}
   few {# błędne pytania} many {# błędnych pytań} other {# błędnego pytania}}".
   streakFormat już używa plural — wzoruj się na nim. Skrypt
   scripts/i18n-lint.mjs (do CI): FAIL, jeśli placeholder liczbowy stoi przed
   rzeczownikiem bez plural. Test: 1, 2, 5, 12, 22, 25.

5. Formy rodzajowe. rg -n "łeś|łaś|pewny" messages/pl.json — 11 trafień,
   z tego 8 prawdziwych (3 to „Właśnie” i „właściwym”). M.in. „To więcej, niż
   miałeś przed sesją”, „Jak pewny jesteś tej odpowiedzi?”, „Rozpędziłeś
   się?”, „Nic jeszcze nie zapisałeś”, „Wykorzystałeś dzisiejszy budżet”,
   „Odpowiedziałeś na {answered} z {total}”. Przepisz na formy neutralne
   (bezosobowe, rzeczownikowe, tryb rozkazujący): „To więcej niż przed
   sesją.”, „Pewność odpowiedzi”, „Dobre tempo. Pełna sesja czeka.”, „Nic tu
   jeszcze nie ma — w sesji lub katalogu kliknij ikonę zakładki.”, „Dzisiejszy
   budżet wykorzystany.”, „Odpowiedzi: {answered} z {total}.”.
   Reguła do i18n-lint.mjs — UWAGA, w JS \w i \b są ASCII, polskie litery
   nie przejdą: /\p{L}+(łeś|łaś)(?!\p{L})/u = FAIL. Test reguły: „miałeś”,
   „Rozpędziłeś się?” → FAIL; „Właśnie”, „właściwym” → OK.
   Wypisz w PR tabelę przed/po dla każdego klucza.

6. „Skup się na: {temat} (40%)” i „Wyniki według tematów” przy sesji z jednym
   tematem powtarzają ring wyniku. Ukryj oba, gdy liczba tematów w sesji = 1
   (SummaryHero focus + SummaryTopicBreakdown).
```

---

## K2.0 — skala typografii nie działa (Tailwind v4)

```
Zadanie: przywrócić skalę rozmiarów tekstu. To jest bug systemowy.

Repo jest na Tailwind v4 (@tailwindcss/postcss, @theme w app/globals.css,
brak @config). tailwind.config.ts NIE jest ładowany. Skala fontSize
zdefiniowana tylko tam (body-xs/sm/md/lg, heading-sm/md/lg/xl) nie generuje
klas: text-body-sm, text-heading-sm itd. to no-op w 893 miejscach. Wszystko
dziedziczy html { font-size: 15px }. Sprawdziłem kompilacją CSS: generują się
.rounded-card i .text-primary, nie generują się .text-body-sm ani
.text-heading-sm.

1. Potwierdź: npm run build, w wynikowym CSS rg "text-body-sm" — brak.
2. Przenieś skalę do @theme w globals.css (składnia v4):
   --text-body-xs: 12px; --text-body-xs--line-height: 1.45;
   --text-body-sm: 14px; --text-body-sm--line-height: 1.5;
   --text-body-md: 15px; --text-body-md--line-height: 1.55;
   --text-body-lg: 17px; --text-body-lg--line-height: 1.55;
   --text-heading-sm: 18px; …md 20px, …lg 24px, …xl 28px (line-height jak
   w tailwind.config.ts). UWAGA: body-xs = 12 px (w configu było 11) i body-sm
   = 14 px (było 13) — dziś wszystko renderuje się w 15 px, więc 11/13 px
   nagle zmniejszyłoby teksty w całej aplikacji poniżej czytelności na iPhonie.
3. Kolory z tailwind.config.ts, których brakuje w @theme (np. card-hover jako
   card.hover, brand.card-2) — porównaj obie listy i dopisz brakujące do
   @theme. Potem usuń tailwind.config.ts albo dodaj @config — wybierz jedno
   i uzasadnij (rekomendacja: wszystko w @theme, config usunąć).
4. To zmienia wygląd całej aplikacji. Screenshoty PRZED/PO dla: pulpit,
   sesja (pytanie, panel), podsumowanie, katalog, ustawienia, admin lista —
   390 i 1440 px. Wypisz miejsca, gdzie po zmianie coś się łamie.
```

---

## K2 — typografia wyjaśnień = typografia pytania

```
Zadanie: wyjaśnienie ma być pisane tym samym krojem, rozmiarem i kolorem co
trzon pytania, a pogrubienia mają być wyraźnie widoczne.

Stan dziś:
- trzon: QuestionTextContent → font-body 16/17 px, leading 1.6, text-primary
  (#E8E0D0) — dobrze;
- markdownBlock.tsx:77 baza: text-body-md (do K2.0 no-op → 15 px z html) leading-relaxed
  text-secondary; UFO_PROSE nadpisuje tylko <p> → listy (<li>), komórki
  tabeli i blockquote zostają 15 px w kolorze secondary (#8B9E8B);
- [&_strong]:text-primary = ten sam kolor co tekst → bold różni się tylko
  grubością, na ciemnym tle to za mało;
- podsumowanie woła markdownBlock(a.explanation) bez klasy → całe
  wyjaśnienie 15 px secondary, stąd wrażenie innej czcionki.

1. Tokeny w globals.css w bloku @theme (Tailwind v4 — tylko stamtąd powstaje
   klasa text-ink):
   --color-ink: #F7F2E7   (pogrubienia, nagłówki w treści; 14,7:1 na #0a2322)
   Zostaw --color-primary #E8E0D0 dla tekstu (12,5:1).
2. features/shared/lib/ufo/typography.ts (jedna stała, usuń duplikaty
   z FeedbackPanel.tsx:34 i StatementSetFeedback.tsx:17):
   UFO_PROSE = font-body text-[16px] md:text-[17px] leading-[1.6] text-primary
   dla p, li, td, blockquote; [&_strong]:font-semibold [&_strong]:text-ink;
   [&_em]:italic tylko dla łaciny; [&_p+p]:mt-2; [&_li+li]:mt-1.5;
   text-wrap: pretty na p i li (unika sierot w polskim tekście).
   Waga 600 zamiast 700: DM Sans 700 na ciemnym tle w Safari „rozlewa się”,
   600 + jaśniejszy kolor daje lepszą czytelność różnicy.
3. app/globals.css: body { font-synthesis: none; } — przeglądarka nie
   może podrabiać pogrubień i kursywy, jeśli jakiejś wagi zabraknie
   (DM Sans ma załadowane 300–700, kursywy nie — sprawdź, czy kursywa
   w łacinie wygląda poprawnie; jeśli Safari ją podrabia, dodaj
   style: ["normal", "italic"] w next/font i podaj wagę pliku w PR).
4. markdownBlock używany do wyjaśnień ZAWSZE z UFO_PROSE (także w
   SummaryAnswerStrip, CatalogView, adminie). Inne użycia markdownBlock
   (dyskusje, karty wiedzy) — zostaw, wypisz listę.
5. Etykiety sekcji (Zasada, Twój wybór, Wyjaśnienie…): 13 px, font-semibold,
   text-secondary, bez uppercase i letter-spacing (już tak jest w sesji,
   w podsumowaniu jest uppercase tracking-widest — usuń).

Dowód: screenshot tego samego pytania (chs-10-009 z boldem „1–2 mm”)
w sesji i w podsumowaniu, 390 px i 1440 px, obok siebie. Zmierz w DevTools:
font-family, font-size, color, font-weight dla trzonu, akapitu wyjaśnienia
i <strong> — tabela w PR.
```

---

## K3 — opcje po odpowiedzi bez skoków i bez ucinania

```
Zadanie: po zatwierdzeniu odpowiedzi kafle opcji nie skaczą, a żaden tekst
nie jest ucinany wielokropkiem bez możliwości przeczytania.

Dziś (AnswerOption.tsx:74-76, KROK 11.8 protokołu): niewybrane opcje zwijają
się do jednej linii z truncate, wybrana i poprawna rosną (dochodzi wiersz
„Twoja odpowiedź” / „Poprawna”). Efekt: layout shift i ucięte dystraktory.

Decyzja (zmienia 11.8):
1. ≥ 768 px (iPad, Mac): NIC się nie zwija. Wszystkie opcje pełne. Niewybrane
   i niepoprawne: opacity 0.6 na treści (nie na kaflu, kontrast tekstu
   ≥ 4,5:1 — zmierz i wpisz).
2. < 768 px: zwijanie zostaje (cel 11.8: werdykt + Zasada + Twój wybór bez
   scrolla), ale line-clamp-2 zamiast truncate, chevron po prawej jako
   afordancja, tap rozwija w miejscu. Wysokość zmienia się płynnie
   (grid-template-rows 0fr → 1fr, 180 ms, ease-out; prefers-reduced-motion
   → bez animacji).
3. Etykiety „Twoja odpowiedź” / „Poprawna” nie dodają wiersza pod tekstem —
   idą jako mała pigułka po prawej stronie kafla (w jednej linii z literą na
   ≥ 640 px; pod tekstem tylko na < 640 px). Ikony Check/X jak dziś.
4. Wybrany kafel i kafel klucza zachowują ten sam padding co przed
   odpowiedzią — zmienia się tylko obrys i tło (border 1 px → 1,5 px
   success/error, tło /10). Zero zmiany wysokości tych dwóch kafli na
   ≥ 640 px.
5. CLS: nagraj w Performance panelu Safari sekwencję wybór → werdykt;
   layout shift opcji = 0 na iPadzie i Macu.

Gif 390 px i 820 px: pytanie z długimi opcjami (chs-10-004), błędna
odpowiedź, rozwinięcie zwiniętej opcji na telefonie.
```

---

## K4 — panel feedbacku: hierarchia premium

```
Zadanie: panel wyjaśnienia wygląda jak jeden, spokojny dokument z wyraźnym
punktem wejścia. Układ slotów i treść bez zmian (to robi 03/U5) — tu forma.

1. Werdykt: ikona 22 px (CheckCircle2/XCircle, stroke 1.5) + „Poprawnie /
   Niepoprawnie” 17 px font-semibold w kolorze success/error. Pod spodem
   linia statusu pewności (03/U5), 14 px text-primary z ikoną.
2. Linia „Poprawna odpowiedź” TYLKO gdy trzon i opcje są zwinięte („Pytanie
   i odpowiedzi” zamknięte). Gdy opcje są widoczne, klucz już świeci na
   zielono — dziś jest pokazany dwa razy. Jeśli 03/U3.3 już to zrobił —
   sprawdź i pomiń.
3. Zasada = punkt wejścia: etykieta „Zasada” 13 px złota, treść DM Serif
   Display 19 px (md: 20 px), leading 1.35, kolor ink. Jedyny serif i jedyne
   złoto w panelu (poza kreską Pułapki). Padding sekcji 20 px (md: 24 px).
4. Karta: jedna, rounded-card, bg-card, obrys 1 px border/60, sekcje
   rozdzielone 1 px linią border/60, sekcje: px-5 py-4 (md: px-6 py-5).
   Max szerokość tekstu 68ch (dziś 72ch — za długie wiersze przy 17 px).
5. „Twój wybór”: pigułka z literą ekranową w kolorze error, tekst opcji
   text-primary, komentarz pod spodem UFO_PROSE. Lewa krawędź sekcji:
   2 px error/50 (jedyny czerwony akcent w karcie).
6. „Co łatwo pomylić”: kreska 2 px brand-gold, bez tła, pl-4.
7. „Kontrast”: tabela z zaokrąglonym kontenerem, nagłówek bg-white/[0.04],
   komórki 15 px; na < 640 px karty (każda jednostka jako karta z listą
   cech) — bez poziomego scrolla w środku tekstu.
8. „Pozostałe odpowiedzi”: summary jako cały wiersz klikalny min 44 px,
   chevron po lewej, rotacja 180 ms. Zawartość: lista z pigułką litery
   (neutralną), tekst opcji text-secondary 15 px, komentarz text-primary.
9. Rytm pionowy: 8-punktowa siatka (4/8/12/16/24/32). Wypisz w PR każdą
   wartość odstępu w panelu i sprawdź, że jest z siatki.
10. Animacja wejścia panelu: opacity 0→1 + translateY 8→0, 200 ms ease-out,
    sekcje bez staggeru (stagger rozprasza przy czytaniu). Reduced motion →
    bez animacji.

Screenshoty: błąd (chs-10-014), poprawna pewna (chs-10-009), zestaw z błędem
(chs-11-027) — 390, 820, 1440 px.
```

---

## K5 — dolna belka, akcje i skróty

```
Zadanie: belka „Dalej” i akcje pomocnicze premium na wszystkich urządzeniach.

1. SessionBottomBar: padding-bottom: max(12px, env(safe-area-inset-bottom));
   padding-inline: max(16px, env(safe-area-inset-left/right)) — iPhone
   poziomo nie może mieć przycisku pod wycięciem. Tło bg-background/85 +
   backdrop-blur-md + obrys górny 1 px border/60 (na Safari sprawdź, czy
   blur nie migocze przy scrollu; jeśli tak — pełne tło).
2. „Dalej”: wysokość 52 px, rounded-btn, złote wypełnienie, ciemny tekst
   17 px font-semibold, pełna szerokość kolumny czytania (nie okna) na
   ≥ 768 px. Stan :active scale(0.98) 80 ms. Na Macu podpowiedź skrótu
   po prawej w przycisku: „Enter” w małej pigułce text-[11px] opacity-70
   (tylko gdy (hover: hover) and (pointer: fine)).
3. Rząd akcji (Zgłoś błąd / Zapisz / Dyskusja): na ≥ 640 px ikona + podpis
   (14 px text-secondary), na < 640 px same ikony z aria-label i tooltipem.
   „Zgłoś błąd” zawsze pierwszy — to nasz najtańszy kanał QA treści.
   Każdy przycisk min 44 × 44 px.
4. Hover tylko na urządzeniach z hoverem: wszystkie hover: w sesji
   i podsumowaniu owinięte w @media (hover: hover) (Tailwind: dodaj wariant
   `hover-hover` w configu albo użyj [@media(hover:hover)]:hover:...). Na iOS
   „przyklejony hover” po tapnięciu to dziś częsty efekt na kaflach opcji.
5. Skróty (lib/sessionKeyboardShortcut.ts + hooks/useSessionKeyboardShortcuts.ts;
   dziś: 1–9, strzałki, Enter/Spacja). Sprawdź na iPadzie z Magic Keyboard
   i na Macu, że działają bez fokusu w polu. Dodaj: R = rozwiń/zwiń
   „Pozostałe odpowiedzi”, ? = mała karta ze skrótami (tylko pointer: fine
   albo podłączona klawiatura). Nie dodawaj liter A–E (konflikt z R i z
   przyszłymi skrótami) bez mojej decyzji.
```

---

## K6 — podsumowanie sesji premium

```
Zadanie: ekran podsumowania jako spokojny raport, nie zbiór kafli.

1. Hero: tytuł DM Serif Display 28 px (md: 34 px), podtytuł 16 px
   text-secondary → po K1.5 bez form rodzajowych. Meta-linia (przedmiot ·
   tryb · liczba pytań · czas) text-secondary zamiast text-muted (muted
   #5a7a6a ma 3,5:1 na karcie — poniżej AA dla 13 px).
2. Ring wyniku: po K1.2 łuk złoty rysuje się; dodaj liczbę w środku DM Serif
   Display 36 px, podpis „2 z 5 poprawnych” 14 px. Animacja łuku 900 ms
   ease-out, reduced motion → od razu wartość końcowa.
3. Statystyki (czas, średnio na pytanie, seria, nowe): siatka 2 × 2 na
   < 640 px, rząd na ≥ 640 px, ikony Lucide 16 px stroke 1.5, wartości
   tabular-nums.
4. CTA: jeden primary („Utrwal N błędne pytania” z poprawną odmianą) na
   górze hero i jeden na dole strony obok secondary „Następna sesja” —
   zostaw oba, ale na ≥ 1024 px dolny pasek CTA przyklejony (sticky bottom)
   tylko po przewinięciu poniżej hero.
5. „Przebieg sesji”: wiersze min 52 px, status jako ikona w kółku 20 px
   (Check / X / CircleHelp dla trafienia bez pewności — kształt niesie
   znaczenie, nie tylko kolor), tekst pytania 15 px line-clamp-1 na
   telefonie, line-clamp-2 na ≥ 768 px. Rozwinięcie → ExplanationView
   (03/U3) w trybie summary.
6. Legenda statusów pod listą: te same ikony co w wierszach.
7. Tło hero: rycina mózgu (corpus callosum) nie pasuje do LDEK. Podmień na
   rycinę żuchwy/czaszki w tym samym stylu linii (zamówienie grafiki
   osobno — GRAFIKI_ZAMOWIENIE_SVG.md, dopisz pozycję). Do czasu grafiki:
   opacity ryciny 0.04 zamiast obecnej i maska gradientowa, żeby nie
   konkurowała z ringiem.
```

---

## K7 — platformy Apple: pass techniczny

```
Zadanie: wszystko, co odróżnia „działa w Chrome” od „wygląda jak natywne na
iPhonie, iPadzie i Macu”.

1. Zoom: app/layout.tsx:25-30 ma maximumScale: 1, userScalable: false. To
   łamie WCAG 1.4.4 i blokuje powiększanie ryciny/tabeli. Usuń oba.
   Przyczynę, dla której to dodano (iOS przybliża przy fokusie w polu < 16 px),
   usuń u źródła: wszystkie input/textarea/select min 16 px.
2. Wysokości: każde h-screen / min-h-screen w sesji i podsumowaniu →
   100dvh (globals.css już ma 100dvh w 2 miejscach — ujednolić). Sprawdź
   chowający się pasek Safari na iPhonie: belka nie podskakuje.
3. -webkit-tap-highlight-color: transparent na body + własny stan :active
   dla kafli, przycisków, chipów (scale 0.98 albo bg-white/[0.04]).
4. touch-action: manipulation i -webkit-text-size-adjust: 100% są już na
   html (globals.css:109-111) — sprawdź tylko, że nic ich nie nadpisuje
   w sesji (rg touch-action).
5. Overscroll: overscroll-behavior-y: contain na kontenerze sesji (nie
   ciągnie całej strony przy scrollu panelu), overscroll-x: contain na
   poziomych scrollerach (już jest na kółkach).
6. Split View na iPadzie (375 i 590 px szerokości przy wysokości 1180/820):
   layout ma się zachowywać jak telefon przy 375 i jak „mały tablet” przy
   590 — sprawdź breakpointy sm/md, kolumna czytania nie może mieć
   poziomego scrolla.
7. iPad poziomo 1180 px: kolumna czytania wycentrowana 68ch, sidebar
   (jeśli jest) nie zjada szerokości tekstu poniżej 600 px.
8. Mac: -webkit-font-smoothing: antialiased już jest; dodaj
   text-rendering: optimizeLegibility tylko na nagłówkach serif (na prozie
   kosztuje wydajność). Scrollbary: na Macu z myszą (nie trackpadem)
   cienkie, w kolorze border — scrollbar-width: thin; scrollbar-color.
9. Fokus z klawiatury: po K1.2 obrys widoczny; dodatkowo :focus-visible
    na kaflach opcji (ring-2 ring-brand-gold ring-offset-2
    ring-offset-background) — ale tylko tam, gdzie kontener nie ma
    overflow-hidden (lekcja z K1.1).
10. PWA / dodanie do ekranu początkowego (jeśli jest manifest): theme-color
    #002A27, apple-mobile-web-app-status-bar-style black-translucent,
    ikona 180 × 180. Jeśli manifestu nie ma — wypisz, czego brakuje, nie
    dodawaj.

Checklist w PR: każdy punkt z wynikiem na iPhone 390, iPad 820, iPad Split
375, Mac Safari 1440. Wartości, nie „ok”.
```

---

## K8 — dostępność i kontrast (pomiary)

```
Zadanie: zmierz i popraw, bez deklaracji „powinno być ok”.

1. Kontrast na tle karty #0a2322 (policzone): primary 12,5 · secondary 5,8 ·
   muted 3,5 (FAIL dla tekstu < 18 px) · sage #367368 3,0 (FAIL jako tekst) ·
   gold 7,2 · error 6,0 · success 9,4. Do poprawy:
   - text-muted używany do treści (meta-linie, czasy, legendy) → secondary;
     muted tylko dla dekoracji i nieaktywnych elementów;
   - text-brand-sage w FeedbackPanel (transfer, :491) i SubscriptionSection,
     AchievementsBadgesPreview → nowy token w @theme --color-sage-text: #6FA89C
     (6,1:1 na karcie).
2. Kółka nawigacji: stan niesiony kształtem, nie tylko kolorem (8% mężczyzn
   ma zaburzenia widzenia barw): poprawna — wypełnienie + mały Check
   w prawym dolnym rogu (10 px), błędna — wypełnienie + mały X, aktualna —
   ring. Obszar klikalny 44 × 44 przy wizualnym 28 px (pseudo-element
   ::before z inset -8px).
3. VoiceOver na iPhonie: przejdź całą sekwencję pytanie → wybór → pewność →
   werdykt → Zasada → Dalej. Nagraj i wypisz każdy element, który czyta się
   źle (np. „X circle” zamiast „Niepoprawnie”).
4. Powiększenie tekstu 130% (Safari ⌘+ / ustawienia iOS): nic nie wychodzi
   poza kafel, belka nie zasłania treści.
5. axe DevTools: 0 błędów krytycznych i poważnych na ekranie sesji
   (wszystkie stany) i podsumowania.
```

---

## K9 — mikrointerakcje

```
Zadanie: ruch, który porządkuje uwagę, nie zabawia.

1. Wybór opcji: obrys + tło 120 ms; po werdykcie zmiana koloru 180 ms.
2. Werdykt: scrollIntoView block:'start' z offsetem sticky top baru
   (już jest w 8b) — sprawdź na iOS, że smooth scroll nie „przeskakuje”
   przy chowającym się pasku Safari; jeśli tak — scroll po
   requestAnimationFrame ×2.
3. Ring wyniku i liczba: liczba odlicza od 0 do wyniku w czasie animacji łuku
   (900 ms), tabular-nums, bez skakania szerokości.
4. Rozwijanie sekcji: grid-rows 0fr→1fr 180 ms; chevron rotate 180 ms.
5. Przejście między pytaniami: crossfade 150 ms + scroll do góry karty;
   bez slide w bok (na iPadzie konkuruje z gestem wstecz Safari).
6. Wszystko pod prefers-reduced-motion: reduce → natychmiast.
7. Wydajność: animacje tylko transform/opacity; sprawdź w Safari Timeline
   brak layoutu podczas animacji panelu.
```

---

## K10 — dark-only, ale porządnie

```
Zadanie: aplikacja jest tylko ciemna — niech system to wie.

1. <meta name="color-scheme" content="dark"> i :root { color-scheme: dark; }
   → natywne kontrolki (checkbox „Pokaż tylko błędne”, scrollbary,
   autouzupełnianie) w ciemnym wariancie na Safari.
2. theme-color w metadanych: #002A27 (pasek Safari na iPhonie i karta na
   iPadzie w kolorze aplikacji).
3. Checkbox „Pokaż tylko błędne” (SummaryAnswerStrip) → komponent Toggle
   (features/shared/components/Toggle.tsx) zamiast natywnego input.
4. ::selection już jest (globals.css:127). Sprawdź tylko, czy w panelu
   wyjaśnienia nie wygrywa z nim user-select: none z ContentCopyGuard —
   jeśli tak, zostaw jak jest (ochrona treści ważniejsza).
```

---

## K11 — przegląd końcowy i bramka

```
Zadanie: dowód, że całość jest spójna.

1. Storybook albo strona /dev/ufo-gallery (tylko dev, za flagą admina):
   wszystkie stany panelu × 3 fixture'y × {390, 820, 1440} w jednym widoku.
   (Jest UfoAcceptanceSessionClient i fixtures/ufoAcceptance.ts — rozbuduj,
   nie twórz od zera.)
2. Lighthouse (mobile) dla sesji i podsumowania: Accessibility ≥ 95, CLS
   < 0,05, brak ostrzeżeń o tap targets.
3. Tabela w PR: każdy punkt K1–K10 → plik:linia → screenshot.
4. Lista rzeczy znalezionych po drodze, NIE poprawionych (na osobne PR).
```
