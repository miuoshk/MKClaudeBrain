# Optymalizacja meta tagów dla Google

## Human

Zaczęliśmy byc indeksowani w Google - Cool!

Nie wiem tylko, czy to co się wyświetla + platforma do nauki to dobre slogany. Wypadałoby coś tutaj podziałać… co byś proponował?

[attachment: FullSizeRender.jpeg]

## Assistant

_[Claude used project_knowledge_search]_

Indexacja w Google to dobry sygnał — znaczy że Search Console / sitemap działają jak należy. Ale masz rację, ten snippet sprzedaje produkt mocno poniżej jego możliwości. Trzy konkretne problemy:

**1. "Platforma do nauki" w tytule to strzał w stopę SEO-wo.** To są dwa generic słowa, które Google nie ma jak zmapować na żadną intencję. Ktoś szukający "kurs LDEK", "przygotowanie do LDEK", "pytania LDEK" widzi tytuł, który mu nie potwierdza, że to TO. Tytuł powinien drugi raz powtórzyć "LDEK" + dodać czasownik intencji.

**2. "Egzaminów medycznych" w meta description to faktyczny błąd.** LDEK to egzamin **lekarsko-dentystyczny**, nie "medyczny". Google i tak rozumie kontekst, ale tracisz keyword match dla osób szukających stomatologii konkretnie. Plus to dilutes Twój positioning — robisz z siebie generyczną medyczną platformę zamiast wyspecjalizowanego rozwiązania dla LDEK.

**3. Tagline "Każde pytanie przybliża Cię do celu" jest piękny w sidebarze, ale w meta description marnujesz nim 40 cennych znaków, w których powinieneś walić USP.** Meta description to nie miejsce na poezję — to miejsce na "dlaczego masz kliknąć w mój wynik, a nie w Medical Question Sets pod spodem".

---

## Moja rekomendacja

**Title tag** (50 znaków):
```
Kurs na LDEK — inteligentna nauka do egzaminu LDEK
```

**Meta description** (148 znaków):
```
Adaptacyjna platforma do egzaminu LDEK. Pytania z poprzednich lat, inteligentne powtórki i wyjaśnienia AI. Każde pytanie przybliża Cię do celu.
```

Dlaczego tak:
- "LDEK" pojawia się 2x w tytule i 2x w meta → silny keyword signal dla Google
- "Adaptacyjna" + "inteligentna" + "AI" = trzy słowa wyłapujące intencję "nowoczesne narzędzie", nie kolejny PDF z pytaniami
- "Pytania z poprzednich lat" — to **dokładnie** to, czego ludzie szukają, jak się przygotowują do LDEK. Wpisz sam w Google "LDEK" i zobacz, że to najczęstsza fraza w autosugestii
- Zachowujesz tagline na końcu meta — ale jako closer, nie jako headline

---

## Alternatywy, jeśli chcesz mocniej

**Wariant "feature-heavy"** (bardziej techniczny):
```
TITLE: Kurs na LDEK — adaptacyjna nauka do LDEK z AI
META: Przygotowanie do egzaminu LDEK z silnikiem ANTARES. Pytania z poprzednich lat, powtórki FSRS i wyjaśnienia AI dla każdej odpowiedzi.
```
Plusy: technicznie precyzyjne, brandujesz ANTARES. Minus: "FSRS" nic nie mówi nikomu spoza nerdów.

**Wariant "urgency"** (gra emocją):
```
TITLE: Kurs na LDEK — zdaj LDEK we wrześniu 2026
META: Adaptacyjna platforma do egzaminu LDEK. Pytania z poprzednich lat, inteligentne powtórki i wyjaśnienia AI. Wrzesień 2026 — bądź gotowy.
```
Plusy: "2026" w meta description przyciąga osoby konkretnie przygotowujące się do tej sesji. Minus: musisz pamiętać żeby zaktualizować po wrześniu 2026, inaczej wyglądasz na ducha.

**Wariant "user-centric"** (bezpośredni przekaz):
```
TITLE: Kurs na LDEK — przygotowanie do LDEK, które działa
META: Platforma adaptacyjna do egzaminu LDEK. Tysiące pytań z poprzednich lat, AI dopasowuje sesję do Twoich słabych punktów. Spróbuj za darmo.
```
Plusy: "działa" + "spróbuj za darmo" = mocne CTA. Minus: agresywniejszy ton, mniej premium feel.

---

## Mój wybór, gdybym był na Twoim miejscu

Pierwsza wersja (rekomendacja główna). Powód: jesteś dopiero na etapie indeksacji, więc priorytet to **keyword match dla LDEK**, nie kreatywne pozycjonowanie. Najpierw Google ma zrozumieć, że Twoja strona = LDEK, a dopiero potem walczysz o CTR. Po 2-3 miesiącach jak zacznie się ranking, możesz przejść na wariant "user-centric" żeby pchnąć kliknięcia.

---

## Bonus: trzy rzeczy które przy okazji warto sprawdzić

**1. Open Graph tags** — ten snippet z Google to jedno, ale jak ktoś wrzuci link na FB/LinkedIn/Slack, to renderuje się z `og:title` i `og:description`. Sprawdź czy je masz ustawione w `app/layout.tsx`:

```tsx
export const metadata: Metadata = {
  title: "Kurs na LDEK — inteligentna nauka do egzaminu LDEK",
  description: "Adaptacyjna platforma do egzaminu LDEK...",
  openGraph: {
    title: "Kurs na LDEK",
    description: "Adaptacyjna platforma do egzaminu LDEK...",
    images: ["/og-image.png"], // 1200x630
    locale: "pl_PL",
    type: "website",
  },
};
```

**2. JSON-LD structured data** — dodaj schema.org `EducationalOrganization` albo `Course`. To dodatkowy sygnał dla Google, że jesteś platformą edukacyjną, nie blogiem. Może dać Ci rich snippet z gwiazdkami po jakimś czasie.

**3. Sprawdź czy nie blokujesz robotów** — w `robots.txt` i w meta tagach. Czasem przez przypadek zostaje `noindex` po deployu. Wbij `kursnaldek.pl/robots.txt` i zobacz, czy nie masz `Disallow: /` przypadkiem.

---

Chcesz, żebym wygenerował konkretny prompt do Cursor żeby zaktualizować metadata w `app/layout.tsx` (plus OG image meta plus JSON-LD)? Wezmę 5 minut, mamy z głowy.

## Human

Na razie to robimy sobie warsztaty:) myślę o tym, żeby to pójść w stronę: inteligentna platforma do nauki stomatologii

## Assistant

Dobra, warsztaty to warsztaty — to wjeżdżam z bardziej krytycznym tonem, bo czuję, że tu jest większa decyzja niż tylko meta tag.

To, co proponujesz, to nie jest decyzja SEO — to **decyzja brandingowa**. I ma poważne plusy i poważne minusy, które trzeba nazwać przed wpisaniem czegokolwiek w `<title>`.

## Plusy "platforma do nauki stomatologii"

- **Większy TAM.** Łapiesz nie tylko V/VI rok przygotowujący się do LDEK (kilka tysięcy osób rocznie w PL), ale potencjalnie cały kierunek (~12 tys. studentów stomatologii w Polsce w trakcie studiów + rezydentów).
- **Brand-future-proofing.** Roadmap masz szerszy niż LDEK (LEK, OSCE, symulator 3D, RAG+LLM, CEE). Pozycjonowanie szerokie pasuje do tej ambicji — to nie jest zwykły exam prep tool, to "edukacyjny stack dla stomatologów".
- **"Stomatologia" jako keyword jest tłustszy.** Realny wolumen wyszukiwań, dużo dłuższy lifecycle (student szuka stomatologii przez 5 lat, LDEK przez ~6 miesięcy w roku).
- **Premium feel.** "Platforma do nauki stomatologii" brzmi jak Coursera, "kurs do LDEK" brzmi jak xMind. Niby drobiazg, ale buduje inny percepcyjny tier.

## Minusy / red flagi

**1. Domena Cię zdradza.** Adres mówi `kursnaldek.pl`. Tytuł powie "platforma do nauki stomatologii". User czyta URL → "aha, LDEK". Czyta opis → "aha, stomatologia". Wchodzi → widzi pytania LDEK z poprzednich lat. **Dysonans poznawczy**: marka mówi A, positioning mówi B, produkt robi A. Coś musi puknąć, żeby się to spięło.

**2. Aktualny produkt to NIE jest "platforma do nauki stomatologii".** To **adaptacyjny exam prep do LDEK**. Jeśli pozycjonujesz się szerzej niż jesteś, ściągasz na siebie ruch ludzi szukających podręczników, atlasów, kursów anatomicznych, wykładów — i oni wchodzą, widzą bazę pytań LDEK i wybijają w 5 sekund. Bounce rate rośnie, Google to widzi, ranking spada. Klasyczna pułapka "promise more than you deliver".

**3. Sprzeczność z teorią positioning (Trout/Ries).** W startupie wąskie pozycjonowanie wygrywa z szerokim. Najpierw chcesz być **synonimem LDEK prep w Polsce** ("kurs LDEK = Kurs na LDEK"), później rozszerzasz. Tesla zaczynała od Roadstera dla bogaczy, nie od "platformy mobilności". Domino's była "30 minut albo gratis", nie "good pizza for everyone".

**4. Konkurencja na "stomatologia" jest większa.** Wpisując "stomatologia" konkurujesz z uczelniami, portalami medycznymi, podręcznikami PZWL, Medycynapraktyczna, klinikami itd. "LDEK" to o wiele węższa nisza, gdzie możesz **realnie być #1 w Google w 6 miesięcy**. Na "stomatologii" możesz walczyć latami i nie wjechać na pierwszą stronę.

## Strategiczne pytanie, które stoi pod tym wszystkim

**Czym ma być kursnaldek.pl za 2-3 lata?**

- **Wariant A:** _LDEK-specific produkt w portfolio Zenit Labs._ Potem powstaje `kursnalek.pl`, `kursnaosce.pl` jako sister brands. Każda domena = jedna intencja egzaminacyjna.
- **Wariant B:** _Master brand "Kurs na LDEK", do którego dorzucasz kolejne moduły_ (LEK, OSCE, symulator) jako produkty wewnątrz. Czyli kursnaldek.pl staje się de facto "Zenit Education".

Jeśli **A** → trzymaj LDEK-focus w title/meta. "Inteligentna platforma do nauki stomatologii" rozmydli Cię i nie pomoże.

Jeśli **B** → wtedy "platforma do nauki stomatologii" ma sens jako positioning... ale wtedy **powinieneś też pomyśleć o rebrandzie domeny w jakiejś perspektywie**, bo `kursnaldek.pl` jako master brand dla LEK i OSCE to będzie cringe w 2027.

Trzecia opcja, którą warto rozważyć: **Wariant C** — kursnaldek.pl jest LDEK-focused, ALE marka-parasol to "Zenit Labs" / "Zenit Education", i tam buduje się szerszy positioning. Wtedy każda domena ma czysty, wąski przekaz, a szeroka wizja żyje na poziomie spółki.

## Mój hybrid kompromis (jeśli chcesz mieć ciasteczko i je zjeść)

```
TITLE: Kurs na LDEK — inteligentna nauka do egzaminu LDEK
META:  Adaptacyjna platforma do nauki stomatologii i przygotowania do egzaminu LDEK. Pytania z poprzednich lat, inteligentne powtórki i wyjaśnienia AI.
```

Tytuł trzyma keyword LDEK (bo to Cię zranking w 6 miesięcy). Meta description zawiera **oba** terminy — "stomatologii" łapie szerszą intencję, "LDEK" zamyka deal. Google indeksuje oba. Użytkownik szukający "stomatologia nauka" znajduje Cię. Użytkownik szukający "LDEK pytania" też.

To jest faktycznie "best of both worlds" — i jeśli za rok wizja przesunie się w stronę master brandu, masz delikatne ziarno tej narracji już zasiane w meta.

## Mój szczery vote

Jeszcze za wcześnie na "platforma do nauki stomatologii" jako lead positioning. Twój produkt **dziś** to LDEK prep. Pasja jest stomatologiczna i wizja jest stomatologiczna, ale **deliverable jest LDEK**. Najpierw wygraj LDEK, potem rozszerzaj — i niech użytkownicy się zdziwią, że to coś więcej, niż myśleli, zamiast czuć się zawiedzeni, że to mniej.

Plus pamiętaj — **pierwszy klient to student LDEK we wrześniu 2026**. To jego musisz teraz złapać w Google, nie hipotetycznego studenta II roku, który dopiero szuka platformy ogólnostomatologicznej.

---

Pytanie do warsztatów: który z trzech wariantów (A/B/C) najlepiej oddaje to, co masz w głowie? Bo od tego się odbija nie tylko meta tag, ale cały marketing na najbliższe 12 miesięcy — landing copy, OG image, kampanie, materiały do akceleratora.

## Human

a Kurs na LDEK - Inteligentna nauka ?

## Assistant

Lubię. Brand-wise to mocny ruch — krótkie, mocne, click-baitowe w pozytywnym sensie. Brzmi jak claim, nie jak descriptor z 2014 roku.

**Trade-off, który robisz:** "LDEK" w tytule pada tylko raz. To jest realny koszt SEO. Ale — i to ważne — **mniejszy niż się wydaje**, bo masz "LDEK" już w domenie, a domena to dla Google jeden z najsilniejszych keyword signals. Wbijanie LDEK trzeci raz w tytuł by Ci nie dało aż tyle, ile myślisz. Czyli możesz sobie pozwolić na ten luksus.

**Warunek pod którym to działa:** meta description **musi** dowieźć SEO. Jak title robi brand statement zamiast keyword stuffingu, to meta przejmuje robotę. Nie da się mieć obydwu słabych.

Setup, który bym puścił na produkcję:

```
TITLE: Kurs na LDEK — Inteligentna nauka
META:  Adaptacyjna platforma do egzaminu LDEK. Pytania z poprzednich
       lat, inteligentne powtórki i wyjaśnienia AI. Każde pytanie
       przybliża Cię do celu.
```

Title = brand claim. Meta = keywords + value prop + tagline. Razem grają jak duet.

**Wariant do rozważenia:**

```
Kurs na LDEK — Inteligentna nauka do egzaminu
```

Dodajesz tylko jedno słowo "do egzaminu" i:
- nadal krótko (47 znaków), nadal brand-style
- dorzucasz keyword "egzamin" (ktoś szuka "egzamin LDEK 2026" → match)
- z kontekstu "Kurs na LDEK" user wie o jakim egzaminie

Pytanie estetyczne: czy "do egzaminu" Ci nie psuje rytmu? Bo "Inteligentna nauka" stoi sama jak claim. "Inteligentna nauka do egzaminu" już brzmi bardziej jak hasło reklamowe. Kwestia smaku.

**Mój vote:** idź z "Kurs na LDEK — Inteligentna nauka". Czyściej, mocniej, premium feel. SEO odrobi za to meta description. Jeśli za 3 miesiące zobaczysz w Search Console, że nie rankujesz na "egzamin LDEK", możesz dorzucić "do egzaminu" i będzie to A/B test za darmo.

Jedno ostrzeżenie, żeby było jasne: jak puścisz **brand-claim title + słabą meta** to dostaniesz najgorszy z możliwych światów. Cały SEO leży wtedy na meta description. Dowieź ją.

## Human

Metę bym zmienił jeszcze. Kiedyś mieliśmy, na jakiejs stronie "Nauka, która się dostosowuje"  etc. mozna tego uzyc. ma to ladnie wygladac.

## Assistant

Tak, to ma sens — i to z konkretnego powodu, którego pewnie nie wiesz.

**Bombelek wiedzy:** Google od ~2009 roku **oficjalnie nie używa meta description jako sygnału rankingu**. Meta wpływa **tylko na CTR** w SERP-ie. Im atrakcyjniej napisana, tym więcej kliknięć. Im więcej kliknięć, tym lepsze user signals. Im lepsze user signals, tym pośrednio lepszy ranking.

Czyli paradoksalnie — **ładna meta może być lepsza dla SEO niż keyword-stuffowana**. Bo skłania do kliknięcia. To nie jest narrative na własną wygodę, to faktycznie tak działa.

**Warunek pod którym to puszczamy w produkcję:** SEO robotę przejmuje H1 + body content na stronie głównej. Czyli jak ktoś wejdzie w `kursnaldek.pl`, ma zobaczyć w treści mocny LDEK keyword (H1, nagłówki, paragrafy). Jeśli to masz — meta może spokojnie być manifestem.

## Propozycje, od pure brand do mixed

```
A) Pure manifest (najpiękniej, najryzykownej SEO):
   Nauka, która się dostosowuje do Ciebie. Każde pytanie 
   przybliża Cię do celu.

B) Brand sandwich (mój vote):
   Nauka, która się dostosowuje do Ciebie. Adaptacyjna 
   platforma do egzaminu LDEK. Każde pytanie przybliża Cię 
   do celu.

C) Brand opener + features:
   Nauka, która się dostosowuje do Ciebie. Pytania z 
   poprzednich lat, inteligentne powtórki i wyjaśnienia AI 
   w platformie do LDEK.
```

**Dlaczego B:**
- otwiera brand claimem (hook czytelnika w SERP)
- środek dowozi "LDEK" + "egzamin" (Google rozumie intencję, user widzi o czym to)
- zamyka taglinem ze sidebara (echo brandu, spójność z resztą aplikacji — user który kliknie i zobaczy ten sam tagline pod login czuje, że "to jest to samo")
- 133 znaki — mieści się w pełnym snippecie na desktopie (~155) i prawie pełnym na mobile (~120)

## Drobiazg stylistyczny

"Dostosowuje" vs "dopasowuje". Oba poprawne, ale rezonują inaczej:
- **Dostosowuje** — formalnie, lekko korpo, neutralne ("urządzenie dostosowuje się do warunków")
- **Dopasowuje** — osobiste, ciepło, customer-facing ("krawiec dopasowuje do sylwetki")

Twoja brand voice to ciepło + bezpośredniość ("Wiesz więcej niż godzinę temu", "Jeszcze jedno pytanie?"). "Dopasowuje" lepiej w to wchodzi. Ale skoro to wraca z waszej historii — sentyment też ma znaczenie. Twój call.

## Combo final

```
TITLE: Kurs na LDEK — Inteligentna nauka
META:  Nauka, która się dostosowuje do Ciebie. Adaptacyjna 
       platforma do egzaminu LDEK. Każde pytanie przybliża 
       Cię do celu.
```

To brzmi jak **claim z plakatu, nie jak metadane**. To jest dobrze.

## Jedna rzecz do sprawdzenia osobno

Skoro meta jest teraz brand-y, **SEO przeniosło się na stronę**. Warto, żebym zerknął w to, jak masz teraz zbudowaną stronę główną (H1, paragrafy, sekcje) i powiedział czy faktycznie wozi LDEK keywordy, czy też tam jest "Nauka, która się dostosowuje" w pętli. Bo jak tam jest brand wszędzie i meta brand, to mamy ten "najgorszy z możliwych światów", o którym mówiłem.

Chcesz, żebym sprawdził `app/page.tsx` albo cokolwiek tam masz na `/` jako landing? Wezmę 30 sekund i powiem, czy SEO ma na czym stać.

## Human

Czyli mamy tak
Kurs na LDEK - Inteligentna nauka

Edukacja, która się dostosowuje do Ciebie. Adaptacyjna platforma do egzaminów medycznych. Pytania, powtórki i wyjaśnienia. Każde pytanie przybliża Cię do celu.

## Assistant

Stop, kolego. Mam tu trzy regresje, które musimy omówić, bo w jednym drafcie cofnąłeś trzy decyzje, które zapadły 10 minut temu. Nie powiem "świetnie, paczka idzie do prod" jak widzę takie wycofanie. Po kolei:

## 1. "Edukacja" zamiast "Nauka" — osłabienie brand voice

- **"Nauka, która się dostosowuje do Ciebie"** = TWOJA nauka, TY się uczysz, platforma działa po Twojej stronie. Aktywne, osobiste, ciepłe.
- **"Edukacja, która się dostosowuje do Ciebie"** = brzmi jak slogan z konferencji EduTech albo z dotacji UE na "innowacyjną edukację cyfrową". Instytucjonalne, abstrakcyjne, korpo.

Twoja brand voice to "Wiesz więcej niż godzinę temu", "Jeszcze jedno pytanie?" — czyli intymne, drugoosobowe, pchające do działania. "Edukacja" tu zgrzyta. Brzmi jak slogan ministerstwa.

**Wyjątek:** jeśli celowo budujesz w stronę master brandu z większą gravitas (Coursera-style, nie Duolingo-style) — OK, świadoma decyzja. Ale wtedy zmieniaj też sidebar slogans, żeby było spójnie. Inaczej rozjazd tonów.

## 2. "Egzaminów medycznych" — wracamy do tego samego błędu

To **dokładnie ten sam błąd**, który wytknąłem w pierwszej iteracji, kiedy zobaczyłem aktualny meta z Google. Cytuję sam siebie:

> "Egzaminów medycznych" w meta description to faktyczny błąd. LDEK to egzamin **lekarsko-dentystyczny**, nie "medyczny". (...) Plus to dilutes Twój positioning — robisz z siebie generyczną medyczną platformę zamiast wyspecjalizowanego rozwiązania dla LDEK.

Plus teraz jest dodatkowy problem: **title nie zawiera słowa "egzamin"** (mamy tylko "Kurs na LDEK — Inteligentna nauka"). Jak meta zamieni "egzamin LDEK" na "egzaminów medycznych", to **w całym snippecie nie ma keyword "egzamin LDEK"**. Google wtedy musi się tego domyślać z URL i body, a nie powinien musieć. To self-sabotage SEO.

Plus liczba mnoga "egzaminów" sugeruje multi-exam platform. **Dziś nie jesteś multi-exam.** Jesteś LDEK. LEK jest na roadmapie, ale jak ktoś dziś wejdzie szukając "egzaminów medycznych" i znajdzie LDEK-only platformę — bounce.

**Jeśli to nie jest celowy pivot brandu na multi-exam — wracajmy do "egzaminu LDEK".**

## 3. "Pytania, powtórki i wyjaśnienia" — generic to tylko bardziej

Ucięliśmy trzy differentiatory:
- ~~"z poprzednich lat"~~ — to jest **najczęstsza fraza w autosugestii Google dla LDEK** i Twój główny SEO match
- ~~"inteligentne"~~ powtórki — sygnał technologii
- ~~"AI"~~ — sygnał technologii

Zostało **"Pytania, powtórki i wyjaśnienia"** — to brzmi jak okładka skryptu z dydaktyki z 2008. Każdy ma "pytania, powtórki i wyjaśnienia". To Cię nie wyróżnia od PWN-u, MedicalQuestionSets ani PDF-a, którego ktoś sprzedaje za 50 zł na Allegro.

## 4. Drobiazg techniczny: długość

Twoja meta = **~159 znaków**. Google obcina ~155-160 na desktopie, ~120 na mobile. Czyli ostatnie zdanie — **"Każde pytanie przybliża Cię do celu"** — z dużym prawdopodobieństwem **zostanie ucięte w SERP-ie**. A to jest dokładnie ten tagline, na którym Ci zależy.

## Moja propozycja — wracajmy do sandwich

```
TITLE: Kurs na LDEK — Inteligentna nauka
META:  Nauka, która się dostosowuje do Ciebie. Adaptacyjna 
       platforma do egzaminu LDEK. Każde pytanie przybliża 
       Cię do celu.
```

**133 znaki** — mieści się w pełnym snippecie. Trzy zdania, trzy funkcje: brand hook → SEO + value prop → tagline echo. Każde słowo robi robotę.

Jeśli **bardzo** chcesz dorzucić features, zrobiłbym to tak:

```
META alt: Nauka, która się dostosowuje do Ciebie. Adaptacyjna 
          platforma do egzaminu LDEK z pytaniami z poprzednich lat 
          i wyjaśnieniami AI.
```

**~127 znaków**, brand + LDEK + dwa najmocniejsze differentiatory. Bez taglinu — bo tagline masz w aplikacji i w OG image, w meta nie musi być.

---

**Mój ostateczny vote: pierwsza wersja (z taglinem).** Tagline jest mocniejszy niż feature list dla brand recall, a SEO match na "egzamin LDEK" i tak dowozi.

Twoja kolej — która z tych dwóch, albo dalej spieramy się o "Edukacja" vs "Nauka"?

## Human

to jest logo firmy, czyli Zenit Labs. Prosto: góra, w nią wpisany negatyw kolby stożkowej, nad tym kolko czyli slonce/para chuj wie co z kolby w zenicie. Zenit i Labs się zgadza. Wypuszczamy Produkt, czyli Kurs na LDEK. Jakie logo by do tego pasowało, żeby stylistycznie było spójne z tym?

[attachment: Obszar roboczy 1@4x.png]

## Assistant

O, fajny zwrot akcji — odchodzimy od meta-tagowych podchodów do prawdziwego projektowania. Zanim wskoczę w propozycje, najpierw rozłóżmy logo Zenit Labs na czynniki pierwsze, bo logo produktu musi być z tej samej rodziny stylistycznej, nie z innej planety.

## DNA logo Zenit Labs — co dziedziczymy

Wyciągam pięć cech, które definiują tę markę wizualnie. Każda z nich to constraint dla logo produktu:

1. **Geometria pierwsza, ornament drugi.** Główna forma to czysty trójkąt. Brak gradientów, brak shadow, brak żadnych kosmetycznych dodatków. Forma niesie znaczenie.
2. **Negative space jako narracja.** Postać (student/użytkownik) i kolba (lab) nie są nałożone — są **wycięte** z trójkąta. To clever — jeden obraz mówi trzy rzeczy. To jest "FedEx arrow" tej marki.
3. **Mono-color.** Jedno złoto na granacie. Cały ciężar wizualny na formie, nie na kolorystyce.
4. **Story-driven.** Każdy element ma znaczenie: trójkąt = zenit (najwyższy punkt), kolba = lab, postać = osoba osiągająca szczyt, kropka = słońce w zenicie. Jest co czytać.
5. **Symbol-first, nie wordmark.** Marka istnieje jako sam znak. Nazwa jest dopisana, ale znak działa sam.

**Implikacja dla Kurs na LDEK:** logo produktu **musi** być geometric symbol z negative space narration w tym samym color scheme. Inaczej będzie wyglądać jak ostatnio doklejony partner, nie jak natywny produkt rodziny.

## Co reprezentuje sam produkt

Z tego, co znam:
- Adaptacyjny exam prep do LDEK
- Stomatologia (siekacze, trzonowce — to jest wizualna domena)
- Gamifikacja z rangami (Praktykant → Mistrz LDEK) — czyli **progres, wspinaczka**
- ANTARES + FSRS — czyli inteligencja, ścieżka

Czyli historia, którą logo powinno opowiedzieć, to coś w stylu: **"ząb jako szczyt, który się zdobywa"**, lub **"kurs (kierunek) prowadzący w górę"**.

Daj mi sekundę, naszkicuję kilka kierunków, żebyś zobaczył, o czym mówię.

_[Claude used visualize:read_me]_

_[Claude used visualize:show_widget]_

## Cztery kierunki, każdy z innym balansem

**1 — Ząb w trójkącie (pure dental).** Trzonowiec wycięty w negatywnej przestrzeni: 3 guzki + korona + 2 korzenie. Najmocniejszy semantyczny match z LDEK ("zaraz wiem, że to o zębach"), najsłabszy echo z Zenit Labs (brak kropki-zenitu). **Zaleta:** czyta się na każdym rozmiarze, idealny do favicona 16×16.

**2 — Strzałka i zenit.** Wertykalna strzałka w trójkącie + złota kropka nad wierzchołkiem (rodzinna z Zenit Labs). Mówi "kurs = kierunek w górę, cel = zenit". **Wada:** kompletnie milczy o stomatologii. To mogłaby być platforma do egzaminu adwokackiego, MBA, czegokolwiek. Bardzo elegancko, ale generyczność boli.

**3 — Schody w trójkącie (gamifikacja).** Trzy stopnie reprezentujące ranking (Praktykant → Asystent → ... → Mistrz LDEK). Spójne z core mechanic produktu, ładne wizualnie. **Wada:** też mało dental.

**4 — Synteza.** Trójkąt jako korona zęba + dwa korzenie wystające poza bazę + kropka zenitu nad + 3 stopnie wewnątrz jako rangi. Każdy element opowiada inną część historii: dental (korzenie) + zenit (kropka) + progres (paski) + góra (trójkąt). **Cała marka w jednym znaku.** Wada: najtrudniejsza do czytelności w favicon 16×16, trzeba mieć simplified variant.

## Mój vote

**Koncepcja 4 jako primary mark + Koncepcja 1 jako uproszczony favicon.** Powód: i tak musisz mieć simplified variant na 16×16 (żaden detaliczny znak się tam nie zmieści czytelnie), więc dostajesz best of both worlds — pełen storytelling mark do header/marketing/OG image, uproszczony do favicon i tab icon.

Druga w kolejności: **Koncepcja 1 jako primary**, jeśli wolisz maksymalną prostotę i tylko jeden wariant we wszystkich kontekstach. To jest decyzja brand-philosophy: czy marka opowiada historię (4), czy mocno punktuje jedną rzecz (1).

**Eliminacja 2 i 3:** są ładne, ale nie mówią o stomatologii. Pierwsze pytanie, jakie ktoś zada widząc to logo, powinno być "to jest o LDEK", nie "co to jest". Te dwa zostawiają tę zagadkę otwartą.

## Disclaimer — to są kierunki, nie production logo

To, co widzisz, to **concept sketches**, nie finalny znak. Realna produkcja wymaga:

- Optical adjustments (krzywe, kąty, grubości linii w setkach mikro-korekt — to robi profesjonalny designer w Illustratorze)
- Wariantów: na granacie, na złocie odwróconym, monochrom biały, monochrom czarny
- Horizontal lockup z napisem "Kurs na LDEK" w DM Serif Display (po prawej od symbolu)
- Brand guidelines: minimalne rozmiary, padding, dozwolone i niedozwolone użycia

**Zlecam to designerowi, który robił Zenit Labs.** Z dwóch powodów: (a) zachowa dokładnie tę samą rękę graficzną — szerokości linii, proporcje, optical balance, (b) wie, dlaczego zrobił tam konkretne wybory, więc nie potraktuje nowego znaku jako nowy projekt, tylko jako sibling.

Twoja rola w tej rozmowie: wybierasz **kierunek** (1/2/3/4 albo coś pomiędzy), żeby nie posyłać designera w czterech ślepych zaułkach.

## Pytanie

Która koncepcja w Tobie najmocniej rezonuje? Mogę też wygenerować follow-up rundę, jeśli żadna nie trafia — np. "to za bardzo dental, chcę mocniej zenit" albo "te schody są spoko, ale daj je w innej formie". Warsztaty trwają.
