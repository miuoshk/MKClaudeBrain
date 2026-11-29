# Plan sprintu na 15 maja

## Human

Codex wygenerował z Cursora co mamy zrobione. Jest 2 maja. Musimy mieć pełen plan sprintu co zrobić, żeby 15 maja dostarczyć gotowy produkt, łącznie z bazami i działającym systemem.

Pomożesz?

## Assistant

Jasne, robimy to. Najpierw szybka diagnoza, potem plan dzień po dniu.

# Diagnoza stanu na 2 maja

To, co opisał Codex, to nie jest "MVP w połowie" — to jest produkt z **pełnym fundamentem produkcyjnym**. Auth, sesje nauki, FSRS, OSCE, gamifikacja, RLS, panel admina — wszystko stoi. Aplikacja jako *engine* jest gotowa.

Czego z tego wynika: **technologia nie jest wąskim gardłem**. Wąskie gardło to wszystko, co musi być wokół silnika, żeby produkt dało się sprzedać i używać 15 maja. To zupełnie inna lista zadań niż "dokończ funkcje".

# Krytyczne założenia, które przyjmuję (popraw mnie, gdzie błąd)

1. **15 maja = soft launch / publiczne udostępnienie** dla pierwszej grupy użytkowników (nie zamknięta beta dla 5 znajomych — bo wtedy plan jest banalny).
2. **Pracujesz sam lub z bardzo małym zespołem** (1–2 osoby max).
3. **Płatności są w scope** (jest strona `/cennik`, ale w opisie nie ma Stripe / billing webhooków — zakładam, że to jeszcze nie spięte).
4. **Treść (pytania KNNP/OSCE) — nie wiem, ile masz w bazie**. To absolutnie krytyczna niewiadoma. O tym pytam niżej.
5. **Domena, branding, polityka prywatności, regulamin, RODO** — nie zostały wymienione w "co zrobione", więc zakładam, że są w robocie albo nie istnieją.

# Filozofia tego sprintu (ADHD-friendly TL;DR)

> Na 15 maja **nie kończymy budowy**. Na 15 maja **zamykamy zakres**, bo każdy dzień bliżej terminu jest droższy w godzinach niż dzień teraz. Reszta to content, prawo, monitoring i deployment.

Trzy żelazne zasady na te 13 dni:

- **Feature freeze 12 maja, 23:59.** Po tej godzinie tylko bugi krytyczne. Jakikolwiek "tylko dorzucę szybko..." po freeze = automatyczne odroczenie do v1.1.
- **Każdy dzień ma jeden Critical Path Item.** Wszystko inne to bonus. Jak skończysz CPI — zamykasz dzień, nawet o 14:00.
- **Cotygodniowy buffer ~30%.** Jak nie ma buffera, sprint na 100% się rozjedzie. Zaplanuję go jawnie.

---

# Faza 0 — Weekend audytu (2–3 maja)

To **jeszcze nie sprint**. To są godziny, w których podejmujesz decyzje, które inaczej będą cię kosztować pół tygodnia.

### Sobota 2 maja (DZIŚ)

**CPI: Decyzja o zakresie launchu i audyt content pipeline.**

- Policz, ile **realnie masz pytań KNNP** w bazie i ile w OSCE. Zapisz liczby. To determinuje wszystko inne.
- Zdefiniuj **minimum acceptable content** na launch. Mój zdroworozsądkowy floor: ~300 pytań KNNP rozłożonych na top 5 przedmiotów + ~30 pytań OSCE (1–2 stacje porządne). Mniej = produkt wygląda na pusty.
- Wypisz **listę wszystkich przedmiotów oznaczonych "wkrótce dostępne"** — i zdecyduj: które *muszą* mieć content na launch, a które zostają jako "soon" (to jest legitne, ale nie wszystkie).
- Decyzja **freemium vs paid-only** na launch. Sugeruję freemium (np. 50 pytań/dzień free, reszta premium) — bo czysto paid-only przy zerowej rozpoznawalności marki = brak konwersji.

### Niedziela 3 maja

**CPI: Lista zadań prawnych + research Stripe.**

- Regulamin, polityka prywatności, RODO, polityka cookies. **Nie pisz tego sam** — kup gotowe wzorce u prawnika z branży SaaS edukacyjnego (~1500–2500 zł, dzień roboczy turnaround). Nawet jak masz znajomego prawnika za darmo — zapłać, żeby było szybciej.
- Stripe vs Przelewy24/Tpay. **Dla polskiego użytkownika BLIK to nieg-negocjowalne**. Stripe od kilku lat wspiera BLIK, ale sprawdź aktualny status. Tpay/Przelewy24 to alternatywa ze wsparciem natywnym.
- Setup konta Stripe / Tpay — KYC potrafi zająć **3–7 dni**, więc zacznij dzisiaj. To jest punkt blokujący, jeśli go nie ruszysz.

---

# Faza 1 — Tydzień 1: Content + Billing + Prawo (4–10 maja)

To są must-have. Bez tych trzech filarów nie wystartujesz.

| Dzień | CPI | Drugi priorytet | Definition of Done |
|---|---|---|---|
| **Pon 4.05** | Stripe/Tpay setup + webhook do Supabase | Pisanie/seedowanie pytań | Test payment przechodzi end-to-end na test-keys, user dostaje rolę `premium` w DB |
| **Wt 5.05** | Subscription gating w UI (limit free, paywall) | Pytania | User free widzi paywall przy 51. pytaniu dnia, premium nie widzi |
| **Śr 6.05** | Transactional emails (welcome, payment success, password reset) — Resend albo Postmark | Pytania | Wszystkie 4 mejle wychodzą i wyglądają jak nie-spam |
| **Czw 7.05** | Onboarding flow (first-run experience, 3 kroki: cel, przedmioty, próbna sesja) | Pytania | Nowy user przechodzi onboarding < 2 min i ląduje na dashboardzie |
| **Pt 8.05** | Landing page + meta tags + OG image + favicon | Pytania | Strona główna konwertuje, meta na Facebook/Twitter wyglądają poprawnie |
| **Sob 9.05** | **BUFOR** — dokończenie tego, co nie zdążyło + content | — | Wszystko z poniedziałku–piątku zamknięte |
| **Nd 10.05** | QA day — przeklikać appkę jak user, zalogować jako 3 testowych userów | Content | Lista bugów spisana, każdy z labelem P0/P1/P2 |

**Uwaga produktowa:** zwróć uwagę, że **content (pytania)** chodzi w tle przez **cały tydzień**. To dlatego, że to praca, którą można robić w drobnych blokach (między CPI), idealna pod ADHD — masz 30 minut, dorzucasz 10 pytań. To trzeba traktować jak ciągły strumień, nie jednorazowe zadanie.

---

# Faza 2 — Tydzień 2: Polish, Monitoring, Launch Prep (11–15 maja)

| Dzień | CPI | Drugi priorytet | Definition of Done |
|---|---|---|---|
| **Pon 11.05** | Sentry + Vercel Analytics + Plausible/PostHog | Performance audit (Lighthouse, Core Web Vitals) | Crash na produkcji loguje się w Sentry, podstawowe eventy chodzą do analytics |
| **Wt 12.05** | **FEATURE FREEZE** o 23:59. Tylko bugfixy. Pełna regresja P0/P1 z niedzieli. | Final content push | Wszystkie P0 zamknięte, P1 zamknięte ≥80% |
| **Śr 13.05** | Production deployment, DNS, SSL, env vars, Supabase prod (jeśli oddzielnie od stagingu) | Smoke test produkcji jako prawdziwy user | Płatność na prawdziwych Stripe-ach przechodzi, user dostaje premium |
| **Czw 14.05** | Pełen smoke test + load test (np. k6 albo Artillery) | Komunikacja launchu (post na FB grupach studenckich, mailing) | Apka trzyma 100 concurrent users bez padania |
| **Pt 15.05** | **LAUNCH 🚀** + monitoring na żywo | Twoja kawa | Pierwszy płacący user. |

---

# Top 5 ryzyk, na które patrzę uważnie

1. **Content jest blokerem, nie technologia.** Pisanie dobrych pytań LDEK to ~10–20 min/sztuka jak chcesz mieć dystraktory zgodne z twoimi własnymi standardami. 300 pytań = 50–100 godzin. Jeśli robisz to sam — **musisz dziś zacząć**, nie 8 maja. Rozważ: (a) AI-assisted generation z twoją weryfikacją, (b) seedowanie z istniejących baz CC-BY/open source, (c) wynajęcie 1–2 studentów ostatniego roku stomatologii za stawkę za pytanie.

2. **Stripe/Tpay KYC.** Mogą cię trzymać 3–7 dni przy weryfikacji firmy. Jak nie ruszysz tego do 4.05, masz problem. Jak nie masz jeszcze działalności — zarejestrowanie JDG online to 1 dzień, ale potrzebne jest **przed** Stripe.

3. **Regulamin/RODO.** Bez tego nie możesz brać płatności. To nie jest opcjonalne i nie jest "dorobimy potem". Punkt twardo blokujący — dlatego siedzi w niedzielę 3.05.

4. **Mail deliverability.** Jeśli wysyłasz mejle z `@twojadomena.pl` bez SPF/DKIM/DMARC, Gmail wrzuca cię do spamu w 60% przypadków. Konfiguracja DNS = 30 min, ale propagacja może chodzić 24h. Nie zostawiaj na 14 maja.

5. **"Tylko dorzucę..."** Klasyczny ADHD-trap, znamy się z tego. Pomysły, które przyjdą Ci do głowy między 4 a 12 maja, lądują w pliku `v1.1-backlog.md`. Nie w sprincie. Powtórz to sobie głośno.

---

# Czego potrzebuję od Ciebie, żeby ten plan dopiąć

Jest jedna decyzja, która zmienia wszystko — bo jak content jest absolutnie pusty, plan robimy zupełnie inaczej (np. partner-content-deal albo przesunięcie launchu na pozyskanie 2 osób do pisania pytań).

**Claude showed a window (ask_user_input_v0)**

```json
{
  "questions": [
    {
      "question": "Ile masz aktualnie pytań w bazie produkcyjnej (KNNP + OSCE łącznie)?",
      "options": [
        "< 100 — praktycznie pusto",
        "100–500 — coś jest, ale mało",
        "500–1500 — solidnie",
        "> 1500 — content gotowy"
      ],
      "type": "single_select"
    },
    {
      "question": "Pracujesz nad tym sam, czy z zespołem?",
      "options": [
        "Sam",
        "+ 1 osoba dorywczo",
        "Zespół 2–3 osób"
      ],
      "type": "single_select"
    },
    {
      "question": "Czy 15 maja to:",
      "options": [
        "Publiczny launch (komunikacja, marketing)",
        "Soft launch dla beta-grupy (~20–100 osób)",
        "Demo dla inwestorów/partnerów"
      ],
      "type": "single_select"
    }
  ]
}
```

Jak odpowiesz na te trzy pytania, dograję plan pod realne dane (zwłaszcza scope tygodnia 1) i mogę Ci to potem wyrzucić jako:

- **`SPRINT_PLAN.md`** — wersja robocza do kopiowania do Notion/Linear/GitHub Projects (mój default rekomend),
- **`.docx`** z formatowaniem — jeśli chcesz wydrukować/wysłać komuś,
- **JSON / CSV** z taskami — jeśli ma od razu wlecieć do twojego trackera (wtedy daj znać do jakiego).

Daj znać i jedziemy.

## Human

[User dismissed — do not proceed, wait for next instruction]

## Assistant



## Human

1. 15 maja rzucamy fulla dla 1 roku leku i stomy
2. zespół: ja, darek, laura, kasia, marcin (brat darka, IT Support)
3. Płatności na stripe nie ma podpietych
4. Pytań nie mamy jeszcze zebranych, obrobionych ani zwalidowanych
5. Domena jest, nie ma loga, landing page rozkopany, polityki i rodo nie ma

strone testuje od paru dni moja grupa uczac się na kolosy na naszym roku

## Assistant

OK, sytuacja jest **istotnie cięższa**, niż zakładałem w pierwszym planie. Czas na uczciwą rozmowę PM-do-PM (skoro zarządzałeś projektami cloudowymi dla BMW i Audi, to ten język znasz).

# Reality check (krótko, bo to ważne)

13 dni do **pełnego publicznego launchu** dla 1 roku lek+stomy, a z must-haves brakuje:

- **Cały content** (zerowa baza pytań)
- **Cała integracja płatności** (Stripe od KYC po webhook)
- **Cała warstwa prawna** (regulamin, RODO, polityka cookies)
- **Branding produktu** (logo, landing)

To są **cztery równoległe ścieżki krytyczne**, każda z własnym "blocking dependency" (KYC Stripe, prawnik, walidacja merytoryczna pytań). W moim doświadczeniu z projektami SaaS realnie ten zakres przy 5-osobowym zespole **bez devów full-time** to 4–6 tygodni, nie 2.

**Co to znaczy praktycznie:** musimy wyrąbać scope tak agresywnie, że "pełny launch" oznacza **MVP, który NIE wstydzi się być MVP**. Próba zrobienia "wszystkiego co planowane" = 70% szans, że 15 maja nie wystartujecie wcale, albo wystartujecie z bugami, które zabiją wam reputację u tej pierwszej grupy. A reputacja u 1 roku lek+stomy to wasza pierwsza prawdziwa szansa marketingowa — nie ma drugich szans na pierwsze wrażenie.

Plan, który Ci poniżej dam, jest realistyczny **przy trzech twardych warunkach**:

1. **Content robimy AI-assisted, nie ręcznie.** Człowiek waliduje, AI generuje drafty. Inaczej matematyka się nie spina.
2. **Scope contentowy zwężamy do 4–5 przedmiotów, nie wszystkich.** Anatomia, histologia, biofizyka, chemia/biochemia podstawowa + ewentualnie pierwsza pomoc.
3. **Launch 15 maja = "premium za 9 zł na trial miesiąc"** albo **freemium z paywallem** — nie pełny commercial pricing. Dlaczego: zmniejsza tarcie, zwiększa konwersję, daje wam dane do tygodnia 2.

Jeśli na któryś z tych trzech warunków odpowiedź to "nie", przesuwamy launch o tydzień. Mówię to bez emocji — to po prostu czysta arytmetyka godzin.

---

# Strategiczna decyzja #1: Content pipeline

To jest **single biggest risk** projektu. Rozpisuję dokładnie, bo bez tego cały plan to fikcja.

### Matematyka

- **Floor minimum:** 4 przedmioty × 100 pytań = 400 pytań. 5 przedmiotów × 120 = 600 (komfortowo).
- **600 pytań / 13 dni = ~46 pytań dziennie.**
- **Pisanie ręcznie:** 15–25 min/pytanie z dystraktorami i wyjaśnieniem = niewykonalne dla zespołu nie-full-time.
- **AI-assisted:** Claude/GPT generuje drafty po 30 sek/pytanie, człowiek waliduje merytorycznie ~3–5 min/pytanie. **5x szybciej.**

### Pipeline (zrób to w sobotę-niedzielę, weekend 2–3 maja)

```
ŹRÓDŁA → AI BATCH GEN → WALIDACJA MERYTORYCZNA → REVIEW DYSTRAKTORÓW → IMPORT DO BAZY
   (1 os.)      (Claude)         (1 os./przedmiot)         (1 os. krzyżowo)        (skrypt)
```

**Konkretnie:**

- **Źródła:** skrypty uczelniane (PDFy SUM/UMW/UM), Wikipedia po polsku dla anatomii, podręczniki standardowe (Bochenek, Sawicki, Sokołowska-Pituchowa). Dla każdego przedmiotu robisz "knowledge base" w jednym Google Docu.
- **Generacja:** ja (lub Claude w aplikacji, którą zbudujesz wewnątrz panelu admina jako Claude-in-Claude — możesz to zrobić w pół dnia, masz API i frontend) generuje pytania batch po 20–50 z konkretnego rozdziału.
- **Walidacja merytoryczna:** osoba z waszego zespołu, która zna przedmiot, w 3 min czyta i oznacza ✅ / ✏️ / ❌.
- **Krzyżowy review dystraktorów:** twoja domena, znamy się — dystraktory to słabość AI, muszą być prawdopodobne. Druga osoba sprawdza.
- **Import:** prosty skrypt CSV → Supabase, działa w pętli.

**Output:** ~50 pytań/dzień przy 2 walidatorach po 1.5h dziennie. Realne.

---

# Rozdział zadań w zespole — pierwsza wersja

Nie znam jeszcze kompetencji Darka, Laury, Kasi i Marcina, więc zrobię to z założeniami i w komentarzach niżej zaproszę cię do korekty.

| Osoba | Rola w sprincie | CPI ownership |
|---|---|---|
| **Miłosz** | Product Lead + content quality gate + komunikacja zewn. | Content merytoryka stomy, decyzje produktowe, regulamin handover od prawnika |
| **Darek** | (zakładam: dev/tech) Backend, Stripe, deployment | Stripe integration, paywall, webhook |
| **Laura** | (zakładam: dev/frontend lub content) Landing page + UI fixes lub content writing | Landing + onboarding lub content lek |
| **Kasia** | (zakładam: content/marketing) Content writing + walidacja + marketing prep | Content drugi przedmiot + komunikacja launchu |
| **Marcin** | IT Support — DevOps, monitoring, infra | Sentry/Analytics, deployment pipeline, smoke testing |

Jeśli któraś z tych osób jest w innej roli, niż zakładam, **pisz proszę kto co umie**, bo plan dni jest w to zaszyty.

---

# Plan dzień po dniu (2–15 maja)

Format: każdy dzień ma **jeden CPI** (Critical Path Item) i **owner**. Reszta to side-tasks. Daily standup 15-minutowy o 9:00 (rekomendacja). Slack/Discord do koordynacji.

## Faza 0 — Foundations (2–3 maja, weekend)

### Sob 2.05 (DZIŚ)
**CPI: Kickoff zespołu + decyzje strategiczne. Owner: Miłosz.**

- 90-minutowy call zespołu wieczorem. Agenda: scope (te 3 warunki wyżej), role, ground rules sprintu, kanał komunikacji, daily standup time.
- **Każdy ma do końca dnia napisać w Slacku:** ile godzin dziennie może dać do 15 maja. Realnie. Bez bohaterstwa, ale bez ściemy.
- **Decyzja contentowa:** które 4–5 przedmiotów. Rekomendacja: anatomia, histologia, biofizyka, chemia/biochemia, pierwsza pomoc.
- **Decyzja monetyzacji:** rekomendacja → freemium 30 pytań/dzień free, premium 19–29 zł/mies (trial 7 dni za 1 zł).
- **Marcin:** rejestruje konto Stripe (jeśli macie firmę) lub Tpay (działa też na osobę fizyczną prowadzącą działalność, ale potrzebujesz jednoosobowej działalności gospodarczej — załóż ją online jeszcze dziś przez biznes.gov.pl, 1 dzień turnaround).

### Nd 3.05
**CPI: Pipeline contentowy uruchomiony + brief prawnika + brief logo. Owner: Miłosz + Darek.**

- **Miłosz:** kontakt z prawnikiem (regulamin, polityka prywatności, RODO, polityka cookies, klauzule do consent na zbieranie statystyk). Cena rynkowa 1500–3500 zł, turnaround 2–4 dni. Polecę szukać po LinkedIn "prawnik SaaS Polska" albo na Mentor Legal / Wardyński. **Deadline dostarczenia: 8 maja**, żebyś miał czas na review.
- **Darek:** spike na Stripe — minimal proof of concept, że płatność testowa wpada do Supabase i nadaje role. 4–6h pracy.
- **Laura/Kasia:** zaczynają pisać/zbierać knowledge base do swoich przedmiotów (Google Docs z linkami do źródeł).
- **Marcin:** ogarnia logo. Rekomendacja: Looka.com albo Brandmark (~50–100 zł, 30 min). Nie wynajmuj grafika, brak czasu. Jeśli wam nie podejdzie, w v1.1 zlecicie profesjonalne. **Logo "good enough" jest 100x lepsze niż brak loga.**
- **Wszyscy wieczorem:** test pipeline'u contentowego — generujesz 20 testowych pytań z anatomii, walidujecie, importujecie. Cel: udowodnić, że pipeline działa.

## Faza 1 — Content Blitz + Billing (4–10 maja)

### Pn 4.05
**CPI: Stripe end-to-end test pass. Owner: Darek.**
- Stripe webhook → Supabase → role `premium` na userze → UI pokazuje content premium.
- **Side:** Content blitz dzień 1. Cel: 50 pytań w bazie do końca dnia.
- **Side:** Marcin podpina domenę, SSL, robi staging environment.

### Wt 5.05
**CPI: Paywall + subscription flow w UI działa. Owner: Darek.**
- Free user widzi paywall przy limicie. Premium nie widzi. Trial flow działa.
- **Side:** Content dzień 2. Cel: +50 pytań (kumulatywnie 100).
- **Side:** Laura/Kasia pracują nad landing page.

### Śr 6.05
**CPI: Transactional emails (welcome, payment OK, password reset, subscription cancelled). Owner: Darek lub Marcin.**
- Resend albo Postmark. SPF/DKIM/DMARC ustawione w DNS.
- **Side:** Content dzień 3. Cel: +60 (kumul. 160).

### Czw 7.05
**CPI: Onboarding flow nowego usera. Owner: Laura.**
- 3-step: cel, wybór przedmiotów, próbna sesja 5 pytań.
- **Side:** Content dzień 4. Cel: +60 (kumul. 220).
- **Side:** Marcin: Sentry skonfigurowany.

### Pt 8.05
**CPI: Landing page produkcyjny + meta + OG image. Owner: Laura/Kasia.**
- **Deadline odbioru tekstów prawnych od prawnika.** Jeśli nie wpadną — alert czerwony.
- **Side:** Content dzień 5. Cel: +60 (kumul. 280).

### Sob 9.05
**CPI: BUFOR + content push. Owner: cały zespół.**
- Zamykasz wszystko, co nie zdążyło z tygodnia.
- **Content boost day:** weekend = 4h/osoba na content. Cel: +120 (kumul. 400).

### Nd 10.05
**CPI: QA day — pełen przeklik aplikacji jako 3 typy userów. Owner: Marcin + Miłosz.**
- Lista bugów P0/P1/P2 w GitHubie/Linearze.
- **Side:** content +50 (kumul. 450).
- **Side:** integracja regulaminu/RODO na stronę.

## Faza 2 — Polish + Launch (11–15 maja)

### Pn 11.05
**CPI: Bugfixing P0/P1 + monitoring & analytics komplet. Owner: Darek + Marcin.**
- Sentry, Plausible/PostHog, Vercel Analytics — wszystko strzela eventy.
- **Side:** content +50 (kumul. 500). **Tu kończymy content blitz.**
- Performance audit: Lighthouse ≥ 85 na mobile.

### Wt 12.05 — **FEATURE FREEZE 23:59**
**CPI: Pełna regresja P0/P1 zamknięta. Owner: cały zespół.**
- Po 23:59 tylko bugi krytyczne (P0). Reszta → backlog v1.1.
- **Decyzja go/no-go** wieczorem na call z całym zespołem. Jeśli > 5 P0 otwartych, przesuwamy launch o 2–3 dni. To nie jest porażka, to dobry PM.

### Śr 13.05
**CPI: Production deployment + final smoke test prod. Owner: Marcin + Darek.**
- Supabase prod, env vars, Stripe live keys, DNS.
- Pierwsza prawdziwa płatność (Twoja, 1 zł trial) — przechodzi.
- **Side:** Kasia finalizuje materiały marketingowe — posty na FB grupy "Lek 1 rok SUM/WUM/UMW", reels, ulotka cyfrowa.

### Czw 14.05
**CPI: Communication setup gotowy + load test. Owner: Kasia + Marcin.**
- Posty zaszedulowane na 15 maja rano.
- Load test (k6/Artillery): 200 concurrent users.
- Mailing do beta-grupy, że wystartowaliście oficjalnie.

### Pt 15.05 — **🚀 LAUNCH**
- 9:00 — posty wychodzą.
- Cały dzień — monitoring na żywo, każdy w zespole na alert.
- 21:00 — retrospektywa zespołu, co się sprawdziło, co nie.

---

# Risk register (top 5, rangowane)

| # | Ryzyko | Prawd. | Impact | Mitygacja |
|---|---|---|---|---|
| 1 | Content nie zdąży na 500 pytań | **Wysokie** | Krytyczne | Tnij scope do 4 przedmiotów × 100. AI-assisted obowiązkowo. |
| 2 | Stripe KYC blokuje >5 dni | Średnie | Krytyczne | Zacznij **dziś**. Backup: Tpay/Przelewy24. |
| 3 | Prawnik nie odda do 8.05 | Średnie | Wysokie | Brief w niedzielę 3.05, deadline 8.05 z 2 dni buforu. Backup: szablony z UOKiK + własne RODO + klauzule. |
| 4 | Landing/UI rozkopana, nie zdążycie | Średnie | Wysokie | Laura tylko na to przez 4 dni, nic więcej. |
| 5 | Bug w Stripe webhook → ludzie płacą, premium się nie nadaje | Niskie | Krytyczne | Logging w Sentry + alert. Manual fallback w panelu admin (już macie). |

---

# Pytania, które mi pozwolą doprecyzować plan

Zanim ten plan staniecie się "święty" w zespole, potrzebuję czterech informacji:

1. **Kompetencje zespołu — kto jest devem, kto contentem, kto marketingiem?** Bo mój przydział powyżej to zgadywanie. Napisz w jednym zdaniu kogo co potrafi.
2. **Macie firmę / JDG dla Stripe?** To krytyczne — bez tego start KYC = 1 dzień opóźnienia.
3. **Jaki jest realny rozmiar grupy, do której idziecie 15 maja?** "1 rok lek+stomy" w SUM to ~250 osób. Cała Polska to ~3500 osób. Komunikacja idzie tylko do SUM, czy ogólnopolsko?
4. **Macie jakieś istniejące materiały** (wasze notatki z 1 roku, testy z poprzednich lat, zdjęcia kolosów)? Bo to skraca content pipeline o 30–50%.

Jak to dostanę, mogę:
- spakować plan w **`SPRINT_PLAN.md`** do pinięcia w Linearze/Notionie,
- zrobić wersję **.docx** z ładnymi tabelami do wydruku/wysłania zespołowi,
- albo wygenerować **CSV z taskami** z ownerami i deadlinami do importu, jeśli macie tracker.

Trzymam kciuki, że to da się zrobić — masz silnik gotowy, zespół jest, deadline twardy ale nie nierealny przy disciplinowanym scope. Ale powiem wprost: **to jest sprint, w którym dyscyplina scope decyduje o wszystkim**. Jak zaczniecie 8 maja "jeszcze tylko dorzucić ten przedmiot albo tę funkcję", łapiecie się na ADHD-trap, który zna każdy z nas, i nie dowieziecie.

Co dalej — odpowiedz na te 4 pytania i jedziemy z konkretnym dokumentem do zespołu.

## Human

Pipe do pytań: mamy pytania z poprzednich lat w PDFach. Zawsze robiliśmy tak, że ty je porzadkowałeś, nadawałeś labele i tłumaczyłeś na SQL. Ponziej jest juz reczna walidacja. 

Techniczny jestem jedynie ja i marcin. Darek musi wystaffować jeszcze walidatorów

## Assistant

OK, dwa istotne updaty zmieniają arytmetykę sprintu i muszę je teraz uczciwie zaadresować, bo mają przeciwne kierunki.

# Co się zmieniło

**Dobra wiadomość:** macie PDFy z pytaniami z poprzednich lat + ustalony pipeline obróbki ze mną. To redukuje ryzyko #1 (content blitz) z **wysokie/krytyczne** do **średnie/wysokie**. Ekstrakcja istniejącego contentu to zupełnie inna gra niż pisanie od zera — moja matematyka 50 pytań/dzień była konserwatywna, realnie pchniemy 100–200/dzień, jeśli walidatorzy nadążą.

**Zła wiadomość:** **dwóch deweloperów na cały tech-side projektu (Ty + Marcin) na 13 dni.** Stripe, paywall, landing, onboarding, transactional emails, monitoring, deployment, bugfixing — to jest realnie **10–12 osobodni czystej pracy technicznej**. Przy 2 osobach po ~5h/dzień = **~5–6 dni kalendarzowych**, czyli bufor jest minimalny. Każdy nieoczekiwany problem (a będzie) = przesunięcie launchu.

Wniosek: **trzeba dalej ciąć scope tech, żeby content miał miejsce na się rozjechać.** Pokażę co cinamy poniżej.

---

# Zaktualizowany podział ról

| Osoba | Rola | Główne zadanie |
|---|---|---|
| **Miłosz** | Tech Lead + Product + Content Pipeline Owner | Stripe + paywall, content extraction (Ty wrzucasz PDFy do Claude'a), decyzje produktowe |
| **Marcin** | Tech (Infra/Frontend) | Landing page, deployment, monitoring, transactional emails, DNS |
| **Darek** | Operations Lead | Staffuje walidatorów, briefuje prawnika, koordynuje workflow contentu, marketing prep |
| **Laura** | Walidacja contentu — przedmiot 1 | ~30–40 pytań/dzień |
| **Kasia** | Walidacja contentu — przedmiot 2 | ~30–40 pytań/dzień |
| **+ 2–3 walidatorów** (Darek staffuje do 5.05) | Walidacja przedmiotów 3, 4, (5) | ~30 pytań/os/dzień |

**Krytyczne pytanie do Darka:** **walidatorów potrzebujemy do wtorku 5.05 wieczór.** Nie do 7.05, nie do 9.05. Każdy dzień bez nich = pytania piętrzą się w "do walidacji" i ostatecznie nie zdążą do bazy prod.

---

# Pipeline pytań — szczegółowy

Ponieważ to jest single biggest workstream tego sprintu, rozpisuję go porządnie:

### Stage 1 — Inwentaryzacja (Darek, dziś-jutro)

Darek robi w Google Drive folder `LDEK_Content_Pipeline/` ze strukturą:

```
/01_Anatomia/        ← raw PDFy
/02_Histologia/
/03_Biofizyka/
/04_Chemia_Biochemia/
/05_Pierwsza_Pomoc/  (jeśli wchodzi)
```

Każdy z zespołu wrzuca tam wszystkie PDFy z kolosów/egzaminów, jakie posiada. **Deadline: niedziela 3.05 wieczór.** Bez tego workstream stoi.

### Stage 2 — Ekstrakcja przez Claude'a (Miłosz, codziennie 4–10.05)

Twój znany rytuał. Konkretnie:

- Wrzucasz mi PDF (jeden albo batch) w nowym czacie / artefakcie.
- Ja ekstrahuję pytania, klasyfikuję (przedmiot, temat, podtemat), taguję trudność (easy/medium/hard), waliduję dystraktory pod kątem prawdopodobieństwa, generuję `INSERT INTO questions (...) VALUES (...)`.
- Output: gotowy SQL + CSV do walidatorów (z polem `validation_status` = `pending`).

**Tempo realne, jeśli wrzucasz 1–2 batche dziennie:** 100–200 pytań ekstraktowanych dziennie.

**Pułapka, na którą uważać:** PDFy z kolosów to często pytania **bez czystego klucza**, z otwartymi odpowiedziami albo w formacie "uzupełnij". Część się nie nadaje pod format ABCD aplikacji. Realny yield = ~60–70% inputu. Jak masz 1000 pytań w PDFach, dostajesz ~600–700 testowych po obróbce.

### Stage 3 — Staging import (Marcin, daily)

Skrypt, który przyjmuje SQL/CSV → wrzuca na staging Supabase z flagą `validation_status = 'pending'`. **Te pytania NIE pojawiają się userom**, dopóki walidator nie zatwierdzi. To krytyczne — nie róbcie shortcuta i nie wrzucajcie surowego contentu na prod.

### Stage 4 — Walidacja (Laura/Kasia/+walidatorzy)

**Sugestia produktowa:** dorzućcie **proste UI walidacji w panelu admina** (`/admin/walidacja`). Lista pytań pending, walidator widzi treść + 4 odpowiedzi + wyjaśnienie, klika ✅/✏️/❌. Buduje się to w 4–6h Marcinowi.

Alternatywa minimalistyczna (jeśli nie ma czasu na UI): Google Sheet z pytaniami, kolumna `decision`, raz dziennie skrypt promuje zatwierdzone na prod. Brzydsze, ale działa.

### Stage 5 — Promocja na prod (Marcin, daily o 22:00 cron lub manual)

Pytania z `validation_status = 'approved'` → kopiowane do tabeli prod, dostępne userom rano.

### Tempo realne (matematyka)

| Day | Ekstrakcja Cl. | Walidacja | Kumul. zatwierdzonych |
|---|---|---|---|
| Pon 4.05 | 150 | 100 | 100 |
| Wt 5.05 | 150 | 120 | 220 |
| Śr 6.05 | 150 | 140 | 360 |
| Czw 7.05 | 150 | 140 | 500 |
| Pt 8.05 | 150 | 140 | 640 |
| Sob 9.05 | 100 | 200 *(weekend boost)* | 840 |
| Nd 10.05 | 100 | 200 | 1040 |
| Pn 11.05 | 50 | 100 | 1140 |
| Wt 12.05 | bufor | bufor | **1200** *(target)* |

**Target launch: ~1000–1200 zatwierdzonych pytań** w 4–5 przedmiotach. To wygląda solidnie u 1 roku, który jest przyzwyczajony do testów po 80–120 pytań na kolosie.

**Realny floor (jeśli coś pójdzie nie tak):** 600 pytań w 3 przedmiotach. Z tym też dasz radę wystartować — komunikujesz "Anatomia, Histologia, Biofizyka — pełen zakres. Reszta przedmiotów dochodzi w czerwcu."

---

# Plan techniczny — co cinamy

Z dwoma devami na 13 dni, oryginalny plan ma za dużo. Cięcia:

### Zostaje (must-have)

1. **Stripe + paywall** (Miłosz, 4–5.05) — 1.5 dnia
2. **Transactional emails** (Marcin, 6.05) — 0.5 dnia
3. **Landing page produkcyjny** (Marcin, 5–8.05) — 2.5 dnia
4. **UI walidacji w admin panelu** (Marcin lub Miłosz, 4.05 wieczór) — 0.5 dnia
5. **Monitoring (Sentry + analytics)** (Marcin, 11.05) — 0.5 dnia
6. **Production deployment + DNS + SSL** (Marcin, 13.05) — 1 dzień
7. **Bugfixing** (oboje, 10–12.05) — 2–3 dni

**Suma: ~9 osobodni** rozłożone na 2 osoby = bufor ~30%, z którego część pożre nieoczekiwane.

### Wycinamy / przesuwamy do v1.1

- **Pełny onboarding flow z 3 krokami** → zostaje banner powitalny + 1-step "wybierz przedmioty". Reszta po launchu.
- **Load test z k6/Artillery** → Marcin robi prosty load test ręcznie (10 zakładek przeglądarki). Pełny load test po launchu.
- **OG image + meta tagi premium** → fallback na default, dorobicie w v1.1.
- **Pełna polerka UI/UX** → zamykacie tylko bugi, kosmetyki w backlog.
- **Email marketing automation** (drip campaigns, win-back) → po launchu.

### Krytyczne dependencies czasowe

- **Stripe KYC:** zarejestrowanie konta + weryfikacja firmy = 3–7 dni. **Miłosz/Darek robią to w niedzielę 3.05 wieczorem.** Bez tego nie ma płatności live na 13.05.
- **Prawnik:** brief 3.05, deadline odbioru 8.05. **Backup plan:** jeśli prawnik nie dowozi, używamy szablonów z Wzory-Pism.pl + LegalGeek + ChatGPT do stylizacji (nieidealne, ale na soft-launch w gronie znajomych z roku akceptowalne, dopisujesz "wersja beta, regulamin zostanie zaktualizowany do 1.06").

---

# Daily plan zespołu na pierwsze 3 dni (najkrytyczniejsze)

### Sobota 2.05 (DZIŚ wieczorem, 90-min call zespołu)

- **Miłosz:** prezentuje plan zespołowi, decyzje strategiczne (3 warunki z poprzedniej wiadomości), ustala ground rules sprintu.
- **Darek:** dostaje zadanie staffowania walidatorów + briefu prawnika. Deadline walidatorów: wtorek 5.05 wieczór.
- **Marcin:** zakłada konto Stripe (KYC), kupuje logo na Looka.com (niech wybierze coś prostego, max 60 min na decyzję, bez perfekcjonizmu).
- **Wszyscy:** deklarują w Slacku ile godzin/dzień mogą dać. Realnie.

### Niedziela 3.05

- **Miłosz:** test pipeline contentowego — wrzucasz mi pierwszy PDF (najlepiej z anatomii albo histologii), ekstrahujemy 30–50 pytań, sprawdzamy że SQL działa lokalnie. **Cel: udowodnić że pipeline działa, zanim odpalimy go w prod tempie.**
- **Darek:** brief prawnika (mejl/telefon, deadline odbioru 8.05).
- **Marcin:** Stripe spike — minimal POC że płatność testowa wpada do Supabase i nadaje rolę.
- **Laura/Kasia + walidatorzy** (jeśli już są): czytają brief walidacji, robią próbną walidację 10 pytań z testowego batcha.

### Poniedziałek 4.05 — sprint properly starts

- **Miłosz:** kończy Stripe + paywall do końca dnia.
- **Marcin:** UI walidacji w panelu admin (4–6h) + zaczyna landing page.
- **Miłosz wieczorem:** pierwszy duży batch contentu — 100–150 pytań ekstraktowanych.
- **Walidatorzy:** zaczynają walidację rano nad porannym kawą.

---

# Realistyczna ocena szans (uczciwie)

Z PM-owego doświadczenia: **przy zdyscyplinowanym scope i jeśli walidatorzy są zestaffowani na czas — szanse na dowiezienie produktu na 15.05 oceniam na ~65–70%.**

Co może pójść nie tak:
- Stripe KYC ciągnie się 7+ dni → backup Tpay.
- Walidatorzy nie nadążają → cinamy do 3 przedmiotów.
- Bug krytyczny na Stripe webhook 13–14.05 → manual workaround w panelu admin (już macie!).

Co MUSI pójść dobrze, żeby się udało:
- Pipeline contentowy ruszy 3–4.05, nie 6.05.
- Darek wystawi walidatorów do 5.05.
- Nikt nie próbuje "dorzucić jeszcze tej funkcji" po 8.05.

---

# Czego potrzebuję teraz, żeby wystartować

**Claude showed a window (ask_user_input_v0)**

```json
{
  "questions": [
    {
      "options": [
        "Mało (1–3 PDFy, kilkaset pytań)",
        "Średnio (4–8 PDFów, ~500–1000 pytań)",
        "Dużo (10+ PDFów, 1500+ pytań)",
        "Nie wiem dokładnie, Darek inwentaryzuje"
      ],
      "question": "Ile macie realnie PDFów z pytaniami w sumie?",
      "type": "single_select"
    },
    {
      "options": [
        "Tak, jest JDG/spółka",
        "Nie, ale rejestrujemy w tym tygodniu",
        "Nie, planowaliśmy brać płatności jako os. fizyczne (re: konto Stripe)",
        "Nie myśleliśmy o tym"
      ],
      "question": "Macie już firmę/JDG do Stripe?",
      "type": "single_select"
    },
    {
      "options": [
        "Tak, wrzucam zaraz pierwszy PDF",
        "Tak, ale jutro — dziś nie zdążę",
        "Nie, najpierw dograjmy plan z zespołem"
      ],
      "question": "Czy chcesz, żebymśmy zaczęli proces ekstrakcji jeszcze w ten weekend?",
      "type": "single_select"
    }
  ]
}
```

Jak odpowiesz, zamknę plan i wrzucę go w jednym z formatów:

- **`SPRINT_PLAN.md`** — do pinięcia w Notion/Linear (mój default).
- **`.docx`** — do druku/wysyłki zespołowi przed call'em wieczornym (twój historyczny preferowany format dokumentów).
- **CSV z taskami** (owner, deadline, status, dependency) — do importu do trackera.

Dodatkowo: jak tylko wrzucisz pierwszy PDF, robię proof-of-concept ekstrakcji **w tej samej rozmowie**, żebyśmy zwalidowali pipeline jeszcze dziś. Bez tego cały sprint stoi na założeniu, które może okazać się gorsze, niż myślimy (np. PDFy są tak rozjechane formatowaniem, że yield wynosi 30% zamiast 70%).

Twój ruch.
