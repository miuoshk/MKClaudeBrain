# Analiza designu stron dla Zenit Labs

## Human

Co sądzisz o takich stronach internetowych, i co byś powiedział w kontekście Zenit Labs, jak to wygląda w skalowaniu mobilnym etc

[attachment: IMG_4793.jpeg]

[attachment: IMG_4794.jpeg]

[attachment: IMG_4795.jpeg]

[attachment: IMG_4796.jpeg]

## Assistant

Oo, dobre inspiracje! Widzę wspólny mianownik we wszystkich czterech — przeanalizuję to i powiem Ci, co z tego wyciągnąć dla Zenit Labs.

**Co łączy te strony:**

Wszystkie cztery jadą na tym samym archetype'ie: **cinematic hero, editorial typography, minimal UI**. Duże zdjęcie full-bleed jako tło, jeden wielki headline (często z italicami jako akcentem emocjonalnym), krótki subheadline, jeden CTA button, i minimalistyczna nawigacja. To jest aktualnie dominujący trend w premium/boutique brandingu — mówi się na to "editorial web design" albo "magazine-style landing".

**Co robią dobrze:**

Natychmiastowy emotional hook — nie trzeba scrollować, żeby poczuć "vibe" marki. Hierarchia informacji jest krystalicznie czysta: headline → subheadline → CTA. Zero szumu. Każda z tych stron komunikuje jedno zdanie i jedną akcję. Parallele (img 2) dodaje jeszcze social proof na dole (10+, 150+, 200+), co jest sprytne — nie zaburza hero, ale daje credibility.

**Skalowanie mobilne — tu zaczyna się zabawa:**

Ten typ layoutu jest paradoksalnie jednym z łatwiejszych do responsywności, ALE ma pułapki:

Zdjęcie hero musi być dobrane tak, żeby "focal point" nie uciekał przy crop na mobile. Dōmus (img 1) — budynek jest na dole kadru, więc na mobile headline + budynek się ładnie stackują. Parallele — dom jest po prawej, więc na mobile albo tracisz go, albo musisz zmienić background-position. Torō (img 3) — koń jest na dole kadru, analogicznie jak Dōmus, dobrze się skaluje. Aerion (img 4) — kobieta jest po prawej, ten sam problem co Parallele.

Zasada: **jeśli kluczowy element wizualny jest wycentrowany lub na dole kadru — mobile jest łatwy. Jeśli jest po prawej/lewej — potrzebujesz osobnego kadru na mobile albo sprytnego `object-position`.**

Typografia — te ogromne headliny (80-120px na desktop) muszą drastycznie schodzić na mobile (32-44px). Jeśli headline jest długi (jak Dōmus: "The right property exists, finding it is our job"), to na mobile zajmie Ci pół ekranu samym tekstem.

**A teraz w kontekście Zenit Labs:**

Ten styl jest mega kuszący, ale musisz sobie zadać pytanie: **czy to pasuje do MedEdTech B2C SaaS?**

Moja szczera opinia — ten editorial/cinematic vibe działa świetnie dla: nieruchomości, architektury, luxury brands, creative agencies. Dla Zenit Labs bym go nie kopiował 1:1, ale **wyciągnął z niego lekcje**:

1. **Klarowność przekazu** — jeden headline, jeden CTA, zero bałaganu. To możesz i powinieneś zaadaptować. Twoja aktualna strona zenitlabs.pl mogłaby mieć jeszcze ostrzejszy hero.

2. **Social proof jak Parallele** — te metryki na dole hero (444 aktywnych użytkowników, 97-99% penetracja kohorty, pass rate z 61% do 99.2%) — to Twoja BOMBA. Umieść to w hero section albo tuż pod nim, w takim samym stylu jak Parallele robi "10+ / 150+ / 200+".

3. **Ale tonalność musi być inna** — Zenit Labs nie sprzedaje "vibes", sprzedaje **wyniki**. Student dentystyki wchodzi na stronę i chce wiedzieć: "czy to mi pomoże zdać LDEK?". Więc zamiast poetyckiego "Whispers of Light" potrzebujesz czegoś w stylu: **"Zdaj LDEK za pierwszym razem."** — krótko, brutalnie konkretnie, z danymi pod spodem.

4. **Zdjęcie hero** — zamiast budynku czy konia, pomyśl o czymś co oddaje Twój target: student z laptopem, interfejs Valkyrii na ekranie, albo nawet abstract/gradient bez zdjęcia (jak robi np. Linear, Notion — SaaS-owy standard). Ewentualnie mockup aplikacji na telefonie/tablecie.

Chcesz, żebym Ci zrobił propozycję hero section dla zenitlabs.pl w tym duchu? Mogę zbudować to jako HTML/React z Twoimi metrykami i brandingiem (navy/gold).

## Human

2 zadania.
1) jakie zdjęcia powinienem mieć z adobe stocka, w sensie opisz mi co tam się powinno znaleźć XD daj z 20 propozycji pod stronę Kurs na LDEK. Potrzebujemy zdjęć na główną (to hero czy co to tam jest) i dalej content strony.
2) Jak to ułożyć? Strona musi być maksymalnie responsywna i prosta w obsłudze. Najpierw, w czerwcu będą leciały kursy przygotowujące studentów do egzaminów na trzech latach lekarskiego i 3 latach stomatologii + dodatkowo OSCE-I. Ergo - będzie to 7 kafelków, albo nawet 2 - i pozniej kolejne - wszakże najpierw jest wybór kierunku, czyli lekarski/stoma - bramka na stripe - a dopiero potem kolejne

## Assistant

Dobra Miłosz, lecę z obydwoma. Zacznijmy od zdjęć, potem architektura strony.

---

**1. ZDJĘCIA Z ADOBE STOCK — 20 propozycji dla Kurs na LDEK**

Zanim dam listę, kluczowa zasada: szukaj zdjęć z **europejskimi modelami** (nie amerykański vibe z białymi zębami na pół twarzy), najlepiej w naturalnym oświetleniu, bez przesadzonego HDR. Twój target to polscy studenci 20-28 lat — muszą się utożsamiać z tym co widzą.

**HERO / Główna sekcja:**

1. **Close-up dłoni studenta na klawiaturze laptopa**, z rozmytym ekranem w tle na którym widać coś medycznego (quiz, notatki). Kadr ciasny, ciepłe światło, klimat "nocnej nauki". Idealny jako hero bo dobrze się cropuje na mobile — focal point na dole/center.

2. **Student/ka w fartuchu w bibliotece medycznej**, lekko zamyślona, z książkami ale z laptopem otwartym obok. Przekaz: "tradycja meets technologia". Object-position centralny = mobilnie bezpieczny.

3. **Widok z lotu ptaka (flat lay) na biurko studenta medycyny** — stetoskop, notatki, laptop, kawa, zakreślacze. Takie "study aesthetic" ale medyczne. Działa jako hero z tekstem na overlay, bo jest równomiernie nasycony kolorem.

4. **Grupka studentów w białych fartuchach dyskutujących nad modelem anatomicznym**. Nie pozowana, raczej reportażowa. Community vibe — "nie uczysz się sam".

5. **Dramatyczne ujęcie korytarza uczelni medycznej** — długi perspektywiczny kadr, jedno światło na końcu. Metaforyczne ("droga do celu"), świetne jako hero z overlay gradient.

**CONTENT — sekcje kursu, features, social proof:**

6. **Student przy fantomie stomatologicznym** (phantom head) — typowe stanowisko prekliniczne. To MUST HAVE dla sekcji stoma. Szukaj "dental simulation mannequin student".

7. **Zbliżenie na RTG pantomograficzne na negatoskopie/monitorze** — student analizujący zdjęcie. Świetne jako tło pod sekcję "Symulator RTG panoramicznego" (masz już ten feature w Valkyrii).

8. **Ręce w rękawiczkach trzymające instrument stomatologiczny nad fantomem** — close-up, kliniczny ale estetyczny. Sekcja OSCE / umiejętności praktyczne.

9. **Student z tabletem na oddziale szpitalnym** — nowoczesny, cyfrowy vibe. Pod sekcję "Ucz się gdziekolwiek".

10. **Sala wykładowa wypełniona studentami** — ujęcie z tyłu, widać wykładowcę i rzutnik. Kontrast: "tak wygląda standardowa nauka" vs "a tak wygląda nauka z nami". Dobre do sekcji "Problem → Rozwiązanie".

11. **Twarz studenta z wyrazem ulgi/radości** — typ "właśnie zobaczyłem wynik egzaminu". Sekcja testimoniali / success stories.

12. **Zbliżenie na ekran z wykresami/statystykami** — może dashboard learningowy, progress bary. Jeśli nie znajdziesz idealnego stocka, zrób screenshot z Valkyrii i użyj jako mockup. Pod sekcję "Śledź swoje postępy".

13. **Mikroskop z dłonią studenta regulującą ostrość** — klasyczny, medyczny, elegancki. Dobry jako tło sekcji np. histopatologia/patomorfa.

14. **Probówki / pipety w laboratorium biochemicznym** — kolorowe, estetyczne, wdzięczne fotograficznie. Sekcja biochemia.

15. **Model anatomiczny czaszki z otwartą żuchwą** — stomatologiczny must-have, wygląda profesjonalnie, nie jest odpychający jak zdjęcia kliniczne prawdziwych pacjentów.

16. **Student z AirPodsami uczący się w kawiarni** — casual, relatable, "uczymy się między zajęciami". Sekcja mobile-first / dostępność.

17. **Dłonie piszące na kartce z wzorami biochemicznymi** (cykl Krebsa, struktury aminokwasów) — nerdy ale aesthetic. Sekcja "Biochemia przestaje być straszna".

18. **Nocna scena: laptop świecący w ciemnym pokoju** — mood "sesja się zbliża, ale jestem przygotowany". Dobry jako tło alternatywne do hero, albo sekcja z ceną / CTA końcowy.

19. **Uroczyste wręczanie dyplomów / absolwenci w togach** — cel końcowy, aspiracyjne. Sekcja "Twoja droga do LEK/LDEK zaczyna się tutaj" na samym dole strony.

20. **Zegar / klepsydra obok podręczników medycznych** — "czas ucieka, sesja za X dni". Dobry do sekcji z countdown timerem albo urgency messaging.

**Pro tipy przy szukaniu:**

Szukaj frazy "medical student Europe", "dental student simulation", "study aesthetic laptop" — unikaj "happy doctor" bo to Ci wyrzuci stockowe badziewie z 2015 roku. Filtruj po "authentic", "editorial" style. Na Adobe Stock odznacz "Isolated" i szukaj w kategorii "People" + "Education".

Jeśli chcesz oszczędzić — wiele z tych ujęć (6, 7, 8, 15) możesz **zrobić sam na SUM-ie**. Fantomy, negatoskopy, modele czaszek — masz to na wyciągnięcie ręki, a autentyczne zdjęcia z Twojej uczelni będą 10x lepsze niż stock.

---

**2. ARCHITEKTURA STRONY — UX FLOW**

Ok, rozrysujmy to logicznie. Masz w czerwcu 7 produktów: 3 lata lekarskiego + 3 lata stomy + OSCE-I. Ale user nie potrzebuje widzieć wszystkich siedmiu od razu — to overload.

**Proponuję taki flow:**

```
HERO (landing)
    ↓
BRAMKA WYBORU: Lekarski / Stomatologia
    ↓
SIATKA KURSÓW (3 kafelki lat + ewentualnie OSCE-I dla stomy)
    ↓
KLIKNIĘCIE W KAFELEK → Strona produktu kursu
    ↓
CTA "Kup dostęp" → Stripe Checkout
```

**Szczegóły każdej warstwy:**

**A) HERO — jeden ekran, jedno zadanie**

Wielki headline: coś w stylu **"Zdaj egzamin. Za pierwszym razem."** albo **"Sesja za X dni. Jesteś gotowy?"** (z dynamicznym countdown).

Pod spodem subheadline: "Adaptacyjna platforma do nauki dla studentów medycyny i stomatologii. 444 użytkowników, 99.2% zdawalność."

Jeden CTA button: **"Wybierz swój kierunek"** → scroll do bramki.

**B) BRAMKA WYBORU — 2 duże kafelki**

To musi być PROSTE jak budowa cepa. Dwa duże kafelki obok siebie (na mobile: jeden pod drugim):

```
┌─────────────────┐  ┌─────────────────┐
│   🩺 LEKARSKI   │  │   🦷 STOMATOLOGIA │
│                 │  │                   │
│  Kursy na I-III │  │  Kursy na I-III   │
│  rok studiów    │  │  rok + OSCE-I     │
│                 │  │                   │
│  [Zobacz kursy] │  │  [Zobacz kursy]   │
└─────────────────┘  └─────────────────┘
```

Kliknięcie NIE przenosi na inną stronę — robi smooth scroll w dół albo toggle, który podmienia siatkę kursów poniżej. Bez przeładowań, bez nowej strony. Single Page Application feeling.

**C) SIATKA KURSÓW — 3 lub 4 kafelki**

Po wyborze np. "Stomatologia" pojawiają się:

```
┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐
│  I ROK   │ │  II ROK  │ │ III ROK  │ │  OSCE-I  │
│          │ │          │ │          │ │          │
│ Biochem  │ │ Fizjolog │ │ Patomorf │ │ Stacje   │
│ Biofiz   │ │ Mikrobio │ │ Farmako  │ │ kliniczne│
│ Biologia │ │ Anatomia │ │          │ │          │
│          │ │ patolog  │ │          │ │          │
│ 49 PLN/m │ │ 49 PLN/m │ │ 49 PLN/m │ │ 99 PLN/m │
│ [KUP]    │ │ [KUP]    │ │ [KUP]    │ │ [KUP]    │
└──────────┘ └──────────┘ └──────────┘ └──────────┘
```

Na mobile: **jeden kafelek na pełną szerokość, stackowane pionowo**. Zero horizontal scroll, zero carouseli (carousele to UX cancer na mobile).

Każdy kafelek powinien mieć: nazwę roku, listę przedmiotów (2-4 key items), cenę, button "Kup dostęp".

**D) KUP → Stripe Checkout**

Button "Kup" → `Stripe Checkout Session` → redirect na Stripe → po płatności redirect na stronę sukcesu z linkiem do platformy.

Nie buduj własnego formularza płatności. Stripe Checkout jest responsywny out of the box, obsługuje BLIK, karty, Apple Pay. Zero roboty po Twojej stronie.

**E) Poniżej siatki kursów — sekcje supportowe:**

- **Jak to działa?** — 3 kroki ikona+tekst (Wybierz kurs → Ucz się adaptacyjnie → Zdaj egzamin)
- **Social proof** — metryki (444 użytkowników, 99.2% zdawalność, 790k+ odpowiedzi)
- **FAQ** — accordion, 5-6 pytań (Jak długo mam dostęp? Czy mogę anulować? Na czym polega adaptacyjność?)
- **CTA końcowy** — powtórzenie bramki wyboru albo prosty "Zacznij teraz"

**RESPONSYWNOŚĆ — zasady żelazne:**

Na desktop: 2 kolumny (bramka), 3-4 kolumny (kursy). Na tablet: 2 kolumny (kursy). Na mobile: 1 kolumna ZAWSZE. Font hero: desktop 64-80px, tablet 48px, mobile 32-36px. Buttony na mobile: full-width, min-height 48px (palec). Żadnych hoverów jako jedynego sposobu interakcji — wszystko musi działać na tap.

**Technologia:**

Jeśli chcesz to postawić szybko — statyczny HTML + CSS + vanilla JS (jak kursnaldek.pl). Bramka lekarski/stoma to po prostu toggle z `display: none/block`. Stripe integration via `Stripe Checkout` — dosłownie jeden endpoint na backendzie.

Chcesz, żebym zbudował prototyp tej strony? Mogę Ci wyrzucić pełny HTML z Twoim brandingiem (forest green/gold) i responsywnością, gotowy do wrzucenia na OVH.

## Human

takie są widoki na valkyrii

[attachment: Zrzut ekranu 2026-03-28 o 11.10.43.png]

[attachment: Zrzut ekranu 2026-03-28 o 11.10.29.png]

## Assistant

Ok, teraz widzę pełny obraz. Masz już działający produkt z bardzo spójnym design systemem — ciemny theme, cyan/teal akcenty, złote/pomarańczowe statusy, karty z progress barami. To zmienia kontekst tego jak powinna wyglądać strona sprzedażowa.

**Co widzę i co z tego wynika:**

Valkyria ma już swój rozpoznawalny visual language — dark UI, monospace logo, te cyjanowe paski postępu, gamifikacja (XP, level, ranking, pozycja). To jest Twój asset. Strona Kurs na LDEK nie powinna wyglądać jak zupełnie inny produkt — user, który kupuje na landing page i potem wchodzi do Valkyrii, nie powinien czuć "whiplash".

**Kluczowa obserwacja z drugiego screena:**

Twój ekran wyboru roku studiów (img 2) to de facto **już jest ten flow**, który opisywałem w poprzedniej wiadomości. Stomatologia → Rok 1/2/3, Lekarski → Rok 1. Badge'e "Aktywny", "Darmowy", "wkrótce" — to jest gotowy system statusów. Ergo — strona sprzedażowa powinna **wizualnie zapowiadać** to co user zobaczy po zakupie. Pokaż im preview tego dashboardu na landing page jako social proof / product showcase.

**Konkretne wnioski dla landing page Kurs na LDEK:**

Po pierwsze — rozważ dwa warianty tonalności strony. Możesz iść w jasny landing page (forest green/gold jak ustaliliśmy wcześniej dla brandu Kurs na LDEK) z mockupami ciemnego dashboardu Valkyrii jako screenshotami. Albo możesz iść w dark landing page, spójny z samą platformą — wtedy user od pierwszego kontaktu jest w tym samym "świecie". Ja bym poszedł w opcję numer dwa: **dark landing z akcentami w forest green/gold zamiast cyan**. To daje spójność z produktem, a jednocześnie odróżnia brand "Kurs na LDEK" od "Valkyria" kolorem akcentu.

Po drugie — te kafelki z img 2 to gotowy komponent do strony sprzedażowej. Zamiast projektować od zera "siatkę kursów", weź ten sam card component (ciemne tło, kolorowy pasek u góry, nazwa roku, lista przedmiotów, CTA na dole) i wstaw go na landing page. Różnica: zamiast "Rozpocznij →" dajesz "Kup dostęp — 49 PLN/mies." i zamiast badge "Aktywny" dajesz "Dostępny od czerwca 2026".

Po trzecie — ten stats bar z img 1 (#22 pozycja, 208255 XP, Top 17%) to **killer social proof**. Na landing page możesz pokazać anonimizowaną wersję: "Nasi studenci rozwiązali już 790 000+ pytań" albo screenshot tego dashboardu z zamazanym nickiem.

Po czwarte — Fizjologia 1035/800 (129%) to jest genialny detail. Ktoś przerobił więcej pytań niż jest w banku — wraca i powtarza. To jest engagement metric, który możesz zaprezentować na stronie.

**Jak to ułożyć teraz, wiedząc jak wygląda produkt:**

Sekcja HERO — dark background, headline "Zdaj sesję za pierwszym razem.", subheadline z metrykami, CTA "Wybierz kierunek". Tło: albo subtle gradient (ciemny granat → ciemna zieleń), albo jedno z tych stockowych zdjęć z ciemnym overlay 85%.

Sekcja PRODUCT PREVIEW — screenshot/mockup Valkyrii (ten dashboard z img 1) w ramce laptopa/telefonu. Obok 3-4 feature bullets: Adaptacyjne pytania, Wyjaśnienia ANTARES AI, Ranking i gamifikacja, Śledzenie postępów.

Sekcja KURSY — bramka Lekarski/Stomatologia (jak opisywałem), potem kafelki identyczne wizualnie z img 2, ale z ceną i buttonem Stripe.

Sekcja SOCIAL PROOF — metryki + ewentualnie 2-3 testimoniale (nawet anonimowe: "Studentka II roku stomatologii, SUM Zabrze").

Sekcja FAQ + CTA końcowy.

Chcesz, żebym teraz zbudował ten prototyp? Mogę postawić pełny HTML w dark theme z Twoim design systemem, responsywny, gotowy do deploy na OVH. Powiedz mi tylko jedną rzecz — wolisz żeby branding szedł pod "Kurs na LDEK" (forest green/gold) czy pod "Valkyria" (cyan/teal)? Bo to determinuje paletę kolorów na całej stronie.

## Human

wiesz co - inaczej - ja bym chciał valkyrię zmigrować całkowicie na Kurs na LDEK i ją zmergować, a sam brand Valkyria - zaorać. Natomiast content valkyrii szedłby jako Kurs na Podstawowe Nauki Medyczne

## Assistant

O, to jest poważna decyzja strategiczna. Zanim powiem "tak, leć" albo "stój, pomyśl" — rozłóżmy to na czynniki pierwsze, bo tu jest kilka pułapek, ale też kilka genialnych rzeczy.

**Co de facto proponujesz (upewnijmy się że gadamy o tym samym):**

Brand "Valkyria" znika. Platforma zostaje, ale pod parasolem "Kurs na LDEK" jako master brand. Dotychczasowy content (biochemia, fizjologia, mikrobiologia, biologia, biofizyka itd. na poszczególne lata) zostaje przemianowany na **"Kurs na Podstawowe Nauki Medyczne"** — jako sub-brand / linia produktowa wewnątrz ekosystemu. Docelowo masz więc hierarchię:

**Kurs na LDEK** (platforma / master brand)
→ Kurs na Podstawowe Nauki Medyczne (lata 1-3, sesyjne)
→ Kurs na LDEK proper (docelowy produkt egzaminacyjny, start wrzesień 2026)
→ ewentualnie: Kurs na LEK, Kurs na OSCE, itd.

**Co jest w tym GENIALNE:**

SEO i discoverability. Student googluje "kurs na LDEK", "przygotowanie do LDEK", "pytania LDEK" — i trafia prosto na Ciebie. "Valkyria" nikt nie wyszuka, bo nikt nie wie że istnieje, dopóki ktoś mu nie powie. Nazwa produktu = fraza wyszukiwania. To jest golden rule w edtech — Bethink to też zrozumiał, dlatego mają "Kurs LEK", "Kurs LDEK" w swoich produktach. Ty z kolei masz domenę kursnaldek.pl, która jest perfekcyjna pod to.

Jasność przekazu. "Valkyria" brzmi epicko, ale student drugiego roku stomy, który szuka pomocy przed sesją z biochemii, nie wie co to jest i dlaczego miałby za to zapłacić. "Kurs na Podstawowe Nauki Medyczne" — od razu wie. Zero cognitive load. "Kurs na LDEK" — od razu wie po co mu to w perspektywie.

Skalowalność nazewnicza. Masz gotowy template: "Kurs na [X]". Kurs na LEK. Kurs na OSCE. Kurs na PES (Państwowy Egzamin Specjalizacyjny). Każdy nowy produkt sam się nazywa. Z "Valkyrią" musiałbyś wymyślać sub-brandy, które nie mają z nią żadnego semantycznego związku.

**Co tracisz (i czy to boli):**

Tożsamość i "cool factor". Valkyria ma charakter — dark theme, gamifikacja, XP, levele, ranking. Nazwa "Valkyria" pasuje do tego trybu "walki o przetrwanie sesji". "Kurs na LDEK" brzmi... edukacyjnie. Standardowo. Jak każdy inny kurs. Pytanie: czy to jest problem? Moim zdaniem — nie, jeśli sam produkt zachowa tę gamifikacyjną tożsamość wewnątrz platformy. Nazwa frontowa może być pragmatyczna, a experience wewnątrz może być nadal epickie.

Rozpoznawalność wśród obecnych 444 userów. Ci ludzie znają to jako "Valkyrię". Zmiana nazwy wymaga komunikacji, ale przy 444 osobach w jednej kohorcie na jednej uczelni — to jest jedno ogłoszenie na grupie i jeden banner w aplikacji. Nie tracisz nic.

**Jedno OSTRZEŻENIE — pułapka nazewnicza:**

"Kurs na Podstawowe Nauki Medyczne" jest trochę za długie. Na kafelku, w menu, w URL-u — to się nie mieści elegancko. Rozważ skrót, np. "Kurs PNM" albo po prostu organizuj to wewnątrz platformy jako lata studiów bez dodatkowego sub-brandu. Czyli user wchodzi na kursnaldek.pl, widzi "Stomatologia — Rok 1 / Rok 2 / Rok 3" i "Przygotowanie do LDEK". Nie musi wiedzieć że to się wewnętrznie nazywa "Kurs na Podstawowe Nauki Medyczne" — to jest bardziej Twoje wewnętrzne nazewnictwo produktowe niż coś co student musi zapamiętać.

**Moja rekomendacja:**

Rób to. Ale zrób to tak:

Zewnętrznie (strona, marketing, komunikacja) — **Kurs na LDEK** jako jedyny brand. Domena kursnaldek.pl. Logo w forest green/gold. Tagline w stylu "Od pierwszego roku do egzaminu."

Wewnętrznie (po zalogowaniu, w platformie) — zachowaj gamifikację, dark theme, XP, ranking. Możesz nawet zachować motyw "VALKYRIA" jako codename silnika AI (ANTARES) albo jako easter egg w UI — ale nie jako frontowy brand.

Struktura produktów na stronie: po prostu Stomatologia (Rok 1 / 2 / 3 / OSCE-I / LDEK) i Lekarski (Rok 1 / 2 / 3 / LEK). Bez dodatkowych sub-brandów. Czysto, prosto, zrozumiale.

Nazwa "Valkyria" może żyć dalej jako wewnętrzna nazwa platformy technologicznej (jak Google ma "Bard" → teraz "Gemini", albo jak Stripe wewnętrznie nazywa swoje systemy). Ale student nie musi jej znać.

Chcesz żebym teraz zaprojektował tę stronę pod nowy brand? Mam już wszystko: paletę, flow, wiedzę o produkcie. Mogę postawić prototyp kursnaldek.pl w dark theme z forest green/gold akcentami i strukturą Lekarski/Stomatologia → lata → Stripe.

## Human

Wiesz co, co do struktury produktów - te rok 1 2 3 to Kurs na PNM, natomiast osobne kafle Kurs na OSCE, Kurs na LDEK i tak dalej. trochę tego jest. Oczywiście lecimy w motyw forest green XD Możesz projektować, chętnie zobacze jak to bedzie wygladalo. mozemy dac te fotki co wrzucam

[attachment: AdobeStock_1868776269.jpeg]

[attachment: AdobeStock_1800772335.jpeg]

## Assistant

_[Claude used view]_

Dobra, buduję. Daję Ci pełny prototyp — dark theme, forest green/gold, z Twoimi stockami, responsywny.

_[Claude used bash_tool]_

_[Claude used bash_tool]_

**Claude created `index.html`**

```html
<!DOCTYPE html>
<html lang="pl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Kurs na LDEK — Od pierwszego roku do egzaminu</title>
<meta name="description" content="Adaptacyjna platforma do nauki dla studentów medycyny i stomatologii. 444 użytkowników, 99.2% zdawalność. Zdaj sesję za pierwszym razem.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400;1,9..40,500&family=DM+Serif+Display:ital@0;1&display=swap" rel="stylesheet">
<style>
/* ═══════════════════════════════════════
   CSS VARIABLES & RESET
   ═══════════════════════════════════════ */
:root {
  --forest: #1B5E3B;
  --forest-light: #2A7A50;
  --forest-dark: #0F3D25;
  --forest-muted: #1B5E3B33;
  --gold: #C9A84C;
  --gold-light: #E0C56E;
  --gold-dim: #C9A84C99;
  --bg-primary: #0A0F0D;
  --bg-card: #111A15;
  --bg-card-hover: #162019;
  --bg-surface: #0D1410;
  --text-primary: #E8EDE9;
  --text-secondary: #8FA697;
  --text-muted: #5A7365;
  --border: #1E2E25;
  --border-light: #2A3D32;
  --radius: 12px;
  --radius-lg: 20px;
  --radius-sm: 8px;
  --transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

*, *::before, *::after {
  margin: 0; padding: 0; box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  font-size: 16px;
}

body {
  font-family: 'DM Sans', -apple-system, sans-serif;
  background: var(--bg-primary);
  color: var(--text-primary);
  line-height: 1.6;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}

/* ═══════════════════════════════════════
   NOISE TEXTURE OVERLAY
   ═══════════════════════════════════════ */
body::before {
  content: '';
  position: fixed;
  inset: 0;
  opacity: 0.03;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  pointer-events: none;
  z-index: 9999;
}

/* ═══════════════════════════════════════
   NAVIGATION
   ═══════════════════════════════════════ */
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: 1rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  background: rgba(10, 15, 13, 0.8);
  border-bottom: 1px solid var(--border);
  transition: var(--transition);
}

.nav-logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
}

.nav-logo-icon {
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, var(--forest), var(--forest-light));
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
}

.nav-logo-text {
  font-family: 'DM Serif Display', serif;
  font-size: 1.25rem;
  color: var(--text-primary);
  letter-spacing: -0.02em;
}

.nav-logo-text span {
  color: var(--gold);
}

.nav-links {
  display: flex;
  gap: 2rem;
  list-style: none;
}

.nav-links a {
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  transition: color var(--transition);
}

.nav-links a:hover {
  color: var(--text-primary);
}

.nav-cta {
  padding: 0.6rem 1.5rem;
  background: var(--forest);
  color: var(--text-primary);
  border: none;
  border-radius: 100px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  transition: var(--transition);
}

.nav-cta:hover {
  background: var(--forest-light);
  transform: translateY(-1px);
}

/* ═══════════════════════════════════════
   HERO SECTION
   ═══════════════════════════════════════ */
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.hero-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: left center;
  opacity: 0.2;
  filter: saturate(0.4) brightness(0.6);
}

.hero-bg::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg,
    rgba(10, 15, 13, 0.95) 0%,
    rgba(10, 15, 13, 0.85) 40%,
    rgba(27, 94, 59, 0.15) 100%
  );
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 1200px;
  margin: 0 auto;
  padding: 8rem 2rem 4rem;
  width: 100%;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 1rem 0.4rem 0.5rem;
  background: var(--forest-muted);
  border: 1px solid var(--border-light);
  border-radius: 100px;
  font-size: 0.8rem;
  color: var(--gold-light);
  font-weight: 500;
  margin-bottom: 2rem;
  animation: fadeInUp 0.8s ease-out;
}

.hero-badge-dot {
  width: 8px;
  height: 8px;
  background: var(--gold);
  border-radius: 50%;
  animation: pulse-dot 2s infinite;
}

@keyframes pulse-dot {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

.hero h1 {
  font-family: 'DM Serif Display', serif;
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin-bottom: 1.5rem;
  animation: fadeInUp 0.8s ease-out 0.1s both;
}

.hero h1 em {
  font-style: italic;
  color: var(--gold);
}

.hero-sub {
  font-size: clamp(1rem, 2vw, 1.25rem);
  color: var(--text-secondary);
  max-width: 540px;
  margin-bottom: 2.5rem;
  line-height: 1.7;
  animation: fadeInUp 0.8s ease-out 0.2s both;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 4rem;
  animation: fadeInUp 0.8s ease-out 0.3s both;
}

.btn-primary {
  padding: 1rem 2rem;
  background: linear-gradient(135deg, var(--forest), var(--forest-light));
  color: var(--text-primary);
  border: none;
  border-radius: 100px;
  font-family: 'DM Sans', sans-serif;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  transition: var(--transition);
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(27, 94, 59, 0.3);
}

.btn-secondary {
  padding: 1rem 2rem;
  background: transparent;
  color: var(--text-primary);
  border: 1px solid var(--border-light);
  border-radius: 100px;
  font-family: 'DM Sans', sans-serif;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;
  transition: var(--transition);
}

.btn-secondary:hover {
  border-color: var(--text-muted);
  background: rgba(255,255,255,0.03);
}

/* Hero metrics */
.hero-metrics {
  display: flex;
  gap: 3rem;
  animation: fadeInUp 0.8s ease-out 0.4s both;
}

.metric {
  display: flex;
  flex-direction: column;
}

.metric-value {
  font-family: 'DM Serif Display', serif;
  font-size: 2rem;
  color: var(--gold);
  letter-spacing: -0.02em;
}

.metric-label {
  font-size: 0.8rem;
  color: var(--text-muted);
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  margin-top: 0.2rem;
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ═══════════════════════════════════════
   SECTION COMMON
   ═══════════════════════════════════════ */
.section {
  padding: 6rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.section-label {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--forest-light);
  margin-bottom: 0.75rem;
}

.section-title {
  font-family: 'DM Serif Display', serif;
  font-size: clamp(1.75rem, 4vw, 2.75rem);
  letter-spacing: -0.02em;
  margin-bottom: 1rem;
}

.section-desc {
  color: var(--text-secondary);
  max-width: 560px;
  font-size: 1.05rem;
  line-height: 1.7;
  margin-bottom: 3rem;
}

.divider {
  height: 1px;
  background: var(--border);
  max-width: 1200px;
  margin: 0 auto;
}

/* ═══════════════════════════════════════
   PATH SELECTOR (Stomatologia / Lekarski)
   ═══════════════════════════════════════ */
#kierunki {
  scroll-margin-top: 5rem;
}

.path-selector {
  display: flex;
  gap: 1rem;
  margin-bottom: 3rem;
}

.path-tab {
  flex: 1;
  max-width: 320px;
  padding: 1.5rem 2rem;
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: var(--transition);
  text-align: left;
}

.path-tab:hover {
  border-color: var(--border-light);
  background: var(--bg-card-hover);
}

.path-tab.active {
  border-color: var(--forest);
  background: var(--bg-card-hover);
  box-shadow: 0 0 40px rgba(27, 94, 59, 0.1);
}

.path-tab-icon {
  font-size: 1.75rem;
  margin-bottom: 0.5rem;
}

.path-tab-name {
  font-family: 'DM Serif Display', serif;
  font-size: 1.35rem;
  margin-bottom: 0.3rem;
}

.path-tab-desc {
  font-size: 0.85rem;
  color: var(--text-muted);
}

/* ═══════════════════════════════════════
   COURSE GRID
   ═══════════════════════════════════════ */
.courses-grid {
  display: none;
}

.courses-grid.active {
  display: block;
  animation: fadeIn 0.4s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}

.courses-group-label {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: 1rem;
  margin-top: 2.5rem;
}

.courses-group-label:first-child {
  margin-top: 0;
}

.courses-row {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1rem;
}

.course-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.75rem;
  transition: var(--transition);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.course-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--forest), var(--forest-light));
  opacity: 0;
  transition: var(--transition);
}

.course-card:hover {
  border-color: var(--border-light);
  background: var(--bg-card-hover);
  transform: translateY(-2px);
  box-shadow: 0 12px 40px rgba(0,0,0,0.2);
}

.course-card:hover::before {
  opacity: 1;
}

.course-card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
}

.course-card h3 {
  font-family: 'DM Serif Display', serif;
  font-size: 1.4rem;
  letter-spacing: -0.01em;
}

.course-badge {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 0.25rem 0.6rem;
  border-radius: 100px;
  white-space: nowrap;
}

.badge-available {
  background: rgba(27, 94, 59, 0.2);
  color: var(--forest-light);
  border: 1px solid rgba(27, 94, 59, 0.3);
}

.badge-soon {
  background: rgba(201, 168, 76, 0.15);
  color: var(--gold);
  border: 1px solid rgba(201, 168, 76, 0.2);
}

.badge-flagship {
  background: rgba(201, 168, 76, 0.2);
  color: var(--gold-light);
  border: 1px solid rgba(201, 168, 76, 0.3);
}

.course-subjects {
  list-style: none;
  margin-bottom: 1.25rem;
  flex-grow: 1;
}

.course-subjects li {
  font-size: 0.875rem;
  color: var(--text-secondary);
  padding: 0.3rem 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.course-subjects li::before {
  content: '';
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--forest-light);
  flex-shrink: 0;
}

.course-subjects li.coming-soon {
  color: var(--text-muted);
  font-style: italic;
}

.course-subjects li.coming-soon::before {
  background: var(--text-muted);
}

.course-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1.25rem;
  border-top: 1px solid var(--border);
  margin-top: auto;
}

.course-price {
  display: flex;
  flex-direction: column;
}

.course-price-value {
  font-weight: 700;
  font-size: 1.1rem;
  color: var(--text-primary);
}

.course-price-period {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.course-buy {
  padding: 0.6rem 1.25rem;
  background: var(--forest);
  color: var(--text-primary);
  border: none;
  border-radius: 100px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
  text-decoration: none;
}

.course-buy:hover {
  background: var(--forest-light);
  transform: translateY(-1px);
}

.course-buy.disabled {
  background: var(--border);
  color: var(--text-muted);
  cursor: not-allowed;
  pointer-events: none;
}

/* ═══════════════════════════════════════
   FEATURES
   ═══════════════════════════════════════ */
.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

.feature-card {
  padding: 2rem;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  transition: var(--transition);
}

.feature-card:hover {
  border-color: var(--border-light);
}

.feature-icon {
  width: 48px;
  height: 48px;
  background: var(--forest-muted);
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.4rem;
  margin-bottom: 1.25rem;
}

.feature-card h3 {
  font-size: 1.05rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.feature-card p {
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.6;
}

/* ═══════════════════════════════════════
   SOCIAL PROOF / METRICS SECTION
   ═══════════════════════════════════════ */
.proof-section {
  padding: 5rem 2rem;
  background: var(--bg-surface);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  position: relative;
  overflow: hidden;
}

.proof-section::before {
  content: '';
  position: absolute;
  top: -200px;
  right: -200px;
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(27, 94, 59, 0.08) 0%, transparent 70%);
  pointer-events: none;
}

.proof-inner {
  max-width: 1200px;
  margin: 0 auto;
}

.proof-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
}

.proof-item {
  text-align: center;
  padding: 1.5rem;
}

.proof-value {
  font-family: 'DM Serif Display', serif;
  font-size: clamp(2rem, 4vw, 3rem);
  color: var(--gold);
  margin-bottom: 0.3rem;
}

.proof-label {
  font-size: 0.85rem;
  color: var(--text-secondary);
  line-height: 1.4;
}

/* ═══════════════════════════════════════
   PRODUCT SHOWCASE (with image)
   ═══════════════════════════════════════ */
.showcase {
  padding: 6rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.showcase-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.showcase-image {
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid var(--border);
  position: relative;
}

.showcase-image img {
  width: 100%;
  display: block;
  filter: brightness(0.9);
}

.showcase-image::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 60%, var(--bg-primary) 100%);
}

.showcase-content h2 {
  font-family: 'DM Serif Display', serif;
  font-size: clamp(1.75rem, 3.5vw, 2.5rem);
  letter-spacing: -0.02em;
  margin-bottom: 1.25rem;
}

.showcase-content p {
  color: var(--text-secondary);
  font-size: 1.05rem;
  line-height: 1.7;
  margin-bottom: 1.5rem;
}

.showcase-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 2rem;
}

.showcase-list li {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.95rem;
  color: var(--text-secondary);
}

.showcase-list-icon {
  width: 24px;
  height: 24px;
  background: var(--forest-muted);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  font-size: 0.75rem;
  color: var(--forest-light);
}

/* ═══════════════════════════════════════
   FAQ
   ═══════════════════════════════════════ */
.faq-list {
  max-width: 720px;
}

.faq-item {
  border-bottom: 1px solid var(--border);
}

.faq-question {
  width: 100%;
  padding: 1.5rem 0;
  background: none;
  border: none;
  color: var(--text-primary);
  font-family: 'DM Sans', sans-serif;
  font-size: 1.05rem;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  transition: color var(--transition);
}

.faq-question:hover {
  color: var(--gold);
}

.faq-icon {
  font-size: 1.5rem;
  color: var(--text-muted);
  transition: transform var(--transition);
  flex-shrink: 0;
  line-height: 1;
}

.faq-item.open .faq-icon {
  transform: rotate(45deg);
}

.faq-answer {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.4s ease, padding 0.4s ease;
}

.faq-answer-inner {
  padding-bottom: 1.5rem;
  font-size: 0.95rem;
  color: var(--text-secondary);
  line-height: 1.7;
}

.faq-item.open .faq-answer {
  max-height: 300px;
}

/* ═══════════════════════════════════════
   FINAL CTA
   ═══════════════════════════════════════ */
.cta-final {
  text-align: center;
  padding: 6rem 2rem;
  position: relative;
}

.cta-final::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 600px;
  height: 400px;
  background: radial-gradient(ellipse, rgba(27, 94, 59, 0.12) 0%, transparent 70%);
  pointer-events: none;
}

.cta-final h2 {
  font-family: 'DM Serif Display', serif;
  font-size: clamp(2rem, 4vw, 3rem);
  margin-bottom: 1rem;
  position: relative;
}

.cta-final p {
  color: var(--text-secondary);
  font-size: 1.1rem;
  margin-bottom: 2rem;
  position: relative;
}

.cta-final .btn-primary {
  position: relative;
  font-size: 1.1rem;
  padding: 1.1rem 2.5rem;
}

/* ═══════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════ */
.footer {
  padding: 3rem 2rem;
  border-top: 1px solid var(--border);
  text-align: center;
}

.footer-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.footer-brand {
  font-family: 'DM Serif Display', serif;
  font-size: 1rem;
  color: var(--text-muted);
}

.footer-brand span {
  color: var(--gold-dim);
}

.footer-links {
  display: flex;
  gap: 2rem;
  list-style: none;
}

.footer-links a {
  color: var(--text-muted);
  text-decoration: none;
  font-size: 0.85rem;
  transition: color var(--transition);
}

.footer-links a:hover {
  color: var(--text-secondary);
}

.footer-copy {
  font-size: 0.75rem;
  color: var(--text-muted);
}

/* ═══════════════════════════════════════
   RESPONSIVE
   ═══════════════════════════════════════ */
@media (max-width: 1024px) {
  .showcase-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .showcase-image {
    order: -1;
  }
}

@media (max-width: 768px) {
  .nav-links {
    display: none;
  }
  
  .hero-content {
    padding: 7rem 1.25rem 3rem;
  }
  
  .hero-metrics {
    flex-wrap: wrap;
    gap: 1.5rem;
  }
  
  .metric-value {
    font-size: 1.5rem;
  }
  
  .path-selector {
    flex-direction: column;
  }
  
  .path-tab {
    max-width: 100%;
  }
  
  .proof-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }
  
  .features-grid {
    grid-template-columns: 1fr;
  }
  
  .section {
    padding: 4rem 1.25rem;
  }
  
  .footer-inner {
    flex-direction: column;
    gap: 1.5rem;
  }
  
  .courses-row {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .hero-actions {
    flex-direction: column;
  }
  
  .btn-primary, .btn-secondary {
    width: 100%;
    text-align: center;
    justify-content: center;
  }
  
  .proof-grid {
    grid-template-columns: 1fr 1fr;
  }
  
  .proof-item {
    padding: 1rem 0.5rem;
  }
  
  .course-card {
    padding: 1.25rem;
  }
}

/* ═══════════════════════════════════════
   SCROLL ANIMATIONS (IntersectionObserver)
   ═══════════════════════════════════════ */
.reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}

.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

/* Mobile menu toggle */
.nav-menu-btn {
  display: none;
  background: none;
  border: none;
  color: var(--text-primary);
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0.5rem;
}

@media (max-width: 768px) {
  .nav-menu-btn {
    display: block;
  }
}
</style>
</head>
<body>

<!-- ═══════════════ NAVIGATION ═══════════════ -->
<nav class="nav">
  <a href="#" class="nav-logo">
    <div class="nav-logo-icon">🦷</div>
    <div class="nav-logo-text">Kurs na <span>LDEK</span></div>
  </a>
  <ul class="nav-links">
    <li><a href="#kierunki">Kursy</a></li>
    <li><a href="#jak-dziala">Jak to działa</a></li>
    <li><a href="#faq">FAQ</a></li>
  </ul>
  <a href="#kierunki" class="nav-cta">Zacznij teraz</a>
  <button class="nav-menu-btn" onclick="document.querySelector('.nav-links').classList.toggle('show')" aria-label="Menu">☰</button>
</nav>

<!-- ═══════════════ HERO ═══════════════ -->
<section class="hero">
  <div class="hero-bg">
    <img src="dental-chair.jpeg" alt="" loading="eager">
  </div>
  <div class="hero-content">
    <div class="hero-badge">
      <span class="hero-badge-dot"></span>
      Sesja czerwcowa 2026
    </div>
    <h1>Zdaj sesję.<br><em>Za pierwszym razem.</em></h1>
    <p class="hero-sub">Adaptacyjna platforma do nauki dla studentów medycyny i stomatologii. Pytania egzaminacyjne, wyjaśnienia AI, gamifikacja — wszystko w jednym miejscu.</p>
    <div class="hero-actions">
      <a href="#kierunki" class="btn-primary">Wybierz swój kierunek →</a>
      <a href="#jak-dziala" class="btn-secondary">Jak to działa?</a>
    </div>
    <div class="hero-metrics">
      <div class="metric">
        <span class="metric-value">444+</span>
        <span class="metric-label">Aktywnych użytkowników</span>
      </div>
      <div class="metric">
        <span class="metric-value">99.2%</span>
        <span class="metric-label">Zdawalność biochemii</span>
      </div>
      <div class="metric">
        <span class="metric-value">790k+</span>
        <span class="metric-label">Rozwiązanych pytań</span>
      </div>
    </div>
  </div>
</section>

<!-- ═══════════════ SOCIAL PROOF STRIP ═══════════════ -->
<div class="proof-section">
  <div class="proof-inner">
    <div class="proof-grid">
      <div class="proof-item reveal">
        <div class="proof-value">97–99%</div>
        <div class="proof-label">Penetracja kohorty na SUM Zabrze</div>
      </div>
      <div class="proof-item reveal">
        <div class="proof-value">61% → 99%</div>
        <div class="proof-label">Poprawa zdawalności biochemii</div>
      </div>
      <div class="proof-item reveal">
        <div class="proof-value">3 100 zł</div>
        <div class="proof-label">Koszt uruchomienia platformy</div>
      </div>
      <div class="proof-item reveal">
        <div class="proof-value">0 zł</div>
        <div class="proof-label">Wydane na marketing</div>
      </div>
    </div>
  </div>
</div>

<!-- ═══════════════ COURSES ═══════════════ -->
<section class="section" id="kierunki">
  <div class="section-label reveal">Wybierz kierunek</div>
  <h2 class="section-title reveal">Od pierwszego roku do egzaminu.</h2>
  <p class="section-desc reveal">Wybierz swój kierunek studiów i rok — a platforma dopasuje pytania do Twojego poziomu i postępów.</p>

  <!-- Path tabs -->
  <div class="path-selector reveal">
    <div class="path-tab active" onclick="switchPath('stoma')">
      <div class="path-tab-icon">🦷</div>
      <div class="path-tab-name">Stomatologia</div>
      <div class="path-tab-desc">Rok 1–3 · OSCE · LDEK</div>
    </div>
    <div class="path-tab" onclick="switchPath('lek')">
      <div class="path-tab-icon">🩺</div>
      <div class="path-tab-name">Lekarski</div>
      <div class="path-tab-desc">Rok 1–3 · LEK</div>
    </div>
  </div>

  <!-- STOMATOLOGIA courses -->
  <div class="courses-grid active" id="grid-stoma">
    <div class="courses-group-label">Kurs na PNM — Podstawowe Nauki Medyczne</div>
    <div class="courses-row">
      <div class="course-card">
        <div class="course-card-header">
          <h3>Rok 1</h3>
          <span class="course-badge badge-available">✓ Czerwiec 2026</span>
        </div>
        <ul class="course-subjects">
          <li>Biologia</li>
          <li>Biofizyka</li>
          <li>Chemia</li>
          <li class="coming-soon">Anatomia — wkrótce</li>
          <li class="coming-soon">Histologia — wkrótce</li>
        </ul>
        <div class="course-footer">
          <div class="course-price">
            <span class="course-price-value">49 zł</span>
            <span class="course-price-period">/ miesiąc</span>
          </div>
          <a href="#" class="course-buy">Kup dostęp</a>
        </div>
      </div>

      <div class="course-card">
        <div class="course-card-header">
          <h3>Rok 2</h3>
          <span class="course-badge badge-available">✓ Czerwiec 2026</span>
        </div>
        <ul class="course-subjects">
          <li>Biochemia</li>
          <li>Fizjologia</li>
          <li>Mikrobiologia</li>
        </ul>
        <div class="course-footer">
          <div class="course-price">
            <span class="course-price-value">49 zł</span>
            <span class="course-price-period">/ miesiąc</span>
          </div>
          <a href="#" class="course-buy">Kup dostęp</a>
        </div>
      </div>

      <div class="course-card">
        <div class="course-card-header">
          <h3>Rok 3</h3>
          <span class="course-badge badge-available">✓ Czerwiec 2026</span>
        </div>
        <ul class="course-subjects">
          <li>Farmakologia</li>
          <li>Patomorfologia</li>
          <li>Chirurgia</li>
        </ul>
        <div class="course-footer">
          <div class="course-price">
            <span class="course-price-value">49 zł</span>
            <span class="course-price-period">/ miesiąc</span>
          </div>
          <a href="#" class="course-buy">Kup dostęp</a>
        </div>
      </div>
    </div>

    <div class="courses-group-label">Kursy egzaminacyjne</div>
    <div class="courses-row">
      <div class="course-card">
        <div class="course-card-header">
          <h3>Kurs na OSCE</h3>
          <span class="course-badge badge-soon">Wkrótce</span>
        </div>
        <ul class="course-subjects">
          <li>Stacje kliniczne</li>
          <li>Symulacje procedur</li>
          <li>Komunikacja z pacjentem</li>
        </ul>
        <div class="course-footer">
          <div class="course-price">
            <span class="course-price-value">99 zł</span>
            <span class="course-price-period">/ miesiąc</span>
          </div>
          <a href="#" class="course-buy disabled">Powiadom mnie</a>
        </div>
      </div>

      <div class="course-card">
        <div class="course-card-header">
          <h3>Kurs na LDEK</h3>
          <span class="course-badge badge-flagship">★ Wrzesień 2026</span>
        </div>
        <ul class="course-subjects">
          <li>Pełny zakres LDEK</li>
          <li>Baza pytań egzaminacyjnych</li>
          <li>Adaptacyjny tryb nauki</li>
          <li>Symulator egzaminu</li>
        </ul>
        <div class="course-footer">
          <div class="course-price">
            <span class="course-price-value">249 zł</span>
            <span class="course-price-period">/ miesiąc</span>
          </div>
          <a href="#" class="course-buy disabled">Powiadom mnie</a>
        </div>
      </div>
    </div>
  </div>

  <!-- LEKARSKI courses -->
  <div class="courses-grid" id="grid-lek">
    <div class="courses-group-label">Kurs na PNM — Podstawowe Nauki Medyczne</div>
    <div class="courses-row">
      <div class="course-card">
        <div class="course-card-header">
          <h3>Rok 1</h3>
          <span class="course-badge badge-available">✓ Czerwiec 2026</span>
        </div>
        <ul class="course-subjects">
          <li>Biologia</li>
          <li class="coming-soon">Anatomia — wkrótce</li>
          <li class="coming-soon">Histologia — wkrótce</li>
        </ul>
        <div class="course-footer">
          <div class="course-price">
            <span class="course-price-value">49 zł</span>
            <span class="course-price-period">/ miesiąc</span>
          </div>
          <a href="#" class="course-buy">Kup dostęp</a>
        </div>
      </div>

      <div class="course-card">
        <div class="course-card-header">
          <h3>Rok 2</h3>
          <span class="course-badge badge-soon">Wkrótce</span>
        </div>
        <ul class="course-subjects">
          <li>Biochemia</li>
          <li>Fizjologia</li>
          <li>Mikrobiologia</li>
        </ul>
        <div class="course-footer">
          <div class="course-price">
            <span class="course-price-value">49 zł</span>
            <span class="course-price-period">/ miesiąc</span>
          </div>
          <a href="#" class="course-buy disabled">Powiadom mnie</a>
        </div>
      </div>

      <div class="course-card">
        <div class="course-card-header">
          <h3>Rok 3</h3>
          <span class="course-badge badge-soon">Wkrótce</span>
        </div>
        <ul class="course-subjects">
          <li>Farmakologia</li>
          <li>Patomorfologia</li>
          <li>Patofizjologia</li>
        </ul>
        <div class="course-footer">
          <div class="course-price">
            <span class="course-price-value">49 zł</span>
            <span class="course-price-period">/ miesiąc</span>
          </div>
          <a href="#" class="course-buy disabled">Powiadom mnie</a>
        </div>
      </div>
    </div>

    <div class="courses-group-label">Kursy egzaminacyjne</div>
    <div class="courses-row">
      <div class="course-card">
        <div class="course-card-header">
          <h3>Kurs na LEK</h3>
          <span class="course-badge badge-flagship">★ 2027</span>
        </div>
        <ul class="course-subjects">
          <li>Pełny zakres LEK</li>
          <li>Baza pytań egzaminacyjnych</li>
          <li>Adaptacyjny tryb nauki</li>
          <li>Symulator egzaminu</li>
        </ul>
        <div class="course-footer">
          <div class="course-price">
            <span class="course-price-value">249 zł</span>
            <span class="course-price-period">/ miesiąc</span>
          </div>
          <a href="#" class="course-buy disabled">Powiadom mnie</a>
        </div>
      </div>
    </div>
  </div>
</section>

<div class="divider"></div>

<!-- ═══════════════ FEATURES ═══════════════ -->
<section class="section" id="jak-dziala">
  <div class="section-label reveal">Jak to działa</div>
  <h2 class="section-title reveal">Nauka, która się dostosowuje.</h2>
  <p class="section-desc reveal">Silnik ANTARES AI analizuje Twoje odpowiedzi i automatycznie dobiera kolejne pytania — skupia się na tym, czego jeszcze nie umiesz.</p>

  <div class="features-grid">
    <div class="feature-card reveal">
      <div class="feature-icon">🎯</div>
      <h3>Adaptacyjne pytania</h3>
      <p>Algorytm uczy się Twoich słabych stron i serwuje pytania tam, gdzie masz największe luki. Zero marnowanego czasu na rzeczy, które już umiesz.</p>
    </div>
    <div class="feature-card reveal">
      <div class="feature-icon">🧠</div>
      <h3>Wyjaśnienia AI</h3>
      <p>Każde pytanie ma rozbudowane wyjaśnienie wygenerowane przez ANTARES — mechanizm, schemat, skojarzenie. Jak tłumaczenie od korepetytora, nie z podręcznika.</p>
    </div>
    <div class="feature-card reveal">
      <div class="feature-icon">🏆</div>
      <h3>Gamifikacja i ranking</h3>
      <p>XP, poziomy, streak, ranking — rywalizujesz ze znajomymi z roku. Bo nauka idzie lepiej, gdy ktoś depcze Ci po piętach.</p>
    </div>
    <div class="feature-card reveal">
      <div class="feature-icon">📊</div>
      <h3>Śledzenie postępów</h3>
      <p>Radar chart Twoich kompetencji, progress bar na każdy przedmiot, historia wyników. Widzisz dokładnie gdzie jesteś i ile Ci zostało.</p>
    </div>
    <div class="feature-card reveal">
      <div class="feature-icon">📱</div>
      <h3>Ucz się gdziekolwiek</h3>
      <p>Pełna responsywność — telefon, tablet, laptop. W tramwaju, w przerwie między zajęciami, w łóżku o 2 w nocy przed egzaminem.</p>
    </div>
    <div class="feature-card reveal">
      <div class="feature-icon">⚡</div>
      <h3>Baza pytań egzaminacyjnych</h3>
      <p>Pytania pisane pod realne egzaminy na Twoim kierunku. Nie losowe quizy z internetu — pytania, które naprawdę pojawiają się na sesji.</p>
    </div>
  </div>
</section>

<div class="divider"></div>

<!-- ═══════════════ SHOWCASE WITH IMAGE ═══════════════ -->
<div class="showcase">
  <div class="showcase-grid">
    <div class="showcase-image reveal">
      <img src="scrubs.jpeg" alt="Przygotowanie do zawodu lekarza dentysty">
    </div>
    <div class="showcase-content">
      <div class="section-label reveal">Dlaczego my</div>
      <h2 class="reveal">Zbudowane przez studenta.<br>Dla studentów.</h2>
      <p class="reveal">Kurs na LDEK to nie produkt korporacji — to platforma stworzona przez studenta stomatologii, który sam przeszedł przez sesje, wie co boli i co działa.</p>
      <ul class="showcase-list reveal">
        <li><span class="showcase-list-icon">✓</span> Uruchomione za 3 100 zł, bez inwestorów</li>
        <li><span class="showcase-list-icon">✓</span> Break-even w pierwszym miesiącu</li>
        <li><span class="showcase-list-icon">✓</span> 97–99% studentów na roczniku korzysta</li>
        <li><span class="showcase-list-icon">✓</span> Zdawalność biochemii: z 61% do 99.2%</li>
      </ul>
      <a href="#kierunki" class="btn-primary reveal">Zobacz kursy →</a>
    </div>
  </div>
</div>

<div class="divider"></div>

<!-- ═══════════════ FAQ ═══════════════ -->
<section class="section" id="faq">
  <div class="section-label reveal">FAQ</div>
  <h2 class="section-title reveal">Często zadawane pytania</h2>
  <p class="section-desc reveal">Jeśli nie znajdziesz odpowiedzi — napisz do nas.</p>

  <div class="faq-list">
    <div class="faq-item reveal">
      <button class="faq-question" onclick="toggleFaq(this)">
        Jak długo mam dostęp po zakupie?
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-answer">
        <div class="faq-answer-inner">Dostęp jest aktywny tak długo, jak trwa Twoja subskrypcja. Możesz anulować w dowolnym momencie — dostęp zostanie utrzymany do końca opłaconego okresu.</div>
      </div>
    </div>
    <div class="faq-item reveal">
      <button class="faq-question" onclick="toggleFaq(this)">
        Czy pytania są dopasowane do mojej uczelni?
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-answer">
        <div class="faq-answer-inner">Aktualnie baza pytań jest zbudowana pod egzaminy na Śląskim Uniwersytecie Medycznym w Zabrzu. Pracujemy nad rozszerzeniem na kolejne uczelnie — pytania pokrywają się tematycznie z programem większości uczelni medycznych w Polsce.</div>
      </div>
    </div>
    <div class="faq-item reveal">
      <button class="faq-question" onclick="toggleFaq(this)">
        Co to jest ANTARES AI?
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-answer">
        <div class="faq-answer-inner">ANTARES to nasz silnik sztucznej inteligencji, który generuje rozbudowane wyjaśnienia do każdego pytania. Zamiast suchej odpowiedzi dostajesz mechanizm, skojarzenie, schemat — wyjaśnione tak, żeby zapamiętać, a nie wykuć.</div>
      </div>
    </div>
    <div class="faq-item reveal">
      <button class="faq-question" onclick="toggleFaq(this)">
        Czy mogę korzystać na telefonie?
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-answer">
        <div class="faq-answer-inner">Tak — platforma jest w pełni responsywna. Działa na telefonie, tablecie i komputerze, w przeglądarce. Nie potrzebujesz instalować żadnej aplikacji.</div>
      </div>
    </div>
    <div class="faq-item reveal">
      <button class="faq-question" onclick="toggleFaq(this)">
        Jaka jest metoda płatności?
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-answer">
        <div class="faq-answer-inner">Płatności obsługuje Stripe — akceptujemy karty płatnicze (Visa, Mastercard), BLIK i Apple Pay. Cała transakcja jest bezpieczna i szyfrowana.</div>
      </div>
    </div>
    <div class="faq-item reveal">
      <button class="faq-question" onclick="toggleFaq(this)">
        Czy mogę przetestować za darmo?
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-answer">
        <div class="faq-answer-inner">Tak — Rok 2 stomatologii (biochemia, fizjologia, mikrobiologia) jest dostępny w wersji darmowej. Możesz przetestować platformę bez zobowiązań i zdecydować, czy chcesz kupić dostęp do pozostałych kursów.</div>
      </div>
    </div>
  </div>
</section>

<!-- ═══════════════ FINAL CTA ═══════════════ -->
<section class="cta-final">
  <h2 class="reveal">Sesja nie czeka.<br><em style="color: var(--gold); font-family: 'DM Serif Display', serif;">Ty też nie powinieneś.</em></h2>
  <p class="reveal">Dołącz do 444+ studentów, którzy zdają za pierwszym razem.</p>
  <a href="#kierunki" class="btn-primary reveal">Zacznij teraz →</a>
</section>

<!-- ═══════════════ FOOTER ═══════════════ -->
<footer class="footer">
  <div class="footer-inner">
    <div class="footer-brand">Kurs na <span>LDEK</span> · by Zenit Labs</div>
    <ul class="footer-links">
      <li><a href="mailto:kontakt@kursnaldek.pl">Kontakt</a></li>
      <li><a href="#">Regulamin</a></li>
      <li><a href="#">Polityka prywatności</a></li>
    </ul>
    <div class="footer-copy">© 2026 Zenit Labs Sp. z o.o.</div>
  </div>
</footer>

<!-- ═══════════════ SCRIPTS ═══════════════ -->
<script>
// Path switcher (Stomatologia / Lekarski)
function switchPath(path) {
  document.querySelectorAll('.path-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.courses-grid').forEach(g => g.classList.remove('active'));
  
  if (path === 'stoma') {
    document.querySelectorAll('.path-tab')[0].classList.add('active');
    document.getElementById('grid-stoma').classList.add('active');
  } else {
    document.querySelectorAll('.path-tab')[1].classList.add('active');
    document.getElementById('grid-lek').classList.add('active');
  }
}

// FAQ toggle
function toggleFaq(btn) {
  const item = btn.parentElement;
  const wasOpen = item.classList.contains('open');
  
  // Close all
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
  
  // Open clicked if it was closed
  if (!wasOpen) {
    item.classList.add('open');
  }
}

// Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Navbar scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.nav');
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    nav.style.background = 'rgba(10, 15, 13, 0.95)';
  } else {
    nav.style.background = 'rgba(10, 15, 13, 0.8)';
  }
  
  lastScroll = currentScroll;
});
</script>
</body>
</html>

```

_[Claude used bash_tool]_

**Claude shared: index.html**

_[Artifact: index]_

Masz prototyp. Kilka rzeczy do zwrócenia uwagi:

**Co jest w środku:**

Hero z Twoim stockiem (fotel dentystyczny), ciemny overlay, headline "Zdaj sesję. Za pierwszym razem.", metryki 444+/99.2%/790k+ od razu widoczne. Pod spodem strip z social proof (penetracja kohorty, poprawa zdawalności, koszt uruchomienia, zero marketingu).

Bramka Stomatologia/Lekarski jako dwa klikalne kafelki — przełączają siatkę kursów bez przeładowania strony. Stoma ma: 3x Kurs na PNM (Rok 1/2/3) + Kurs na OSCE + Kurs na LDEK. Lekarski ma: 3x PNM (Rok 1/2/3) + Kurs na LEK. Każdy kafelek ma badge statusu (Czerwiec 2026 / Wkrótce / Wrzesień 2026), listę przedmiotów, cenę i button.

Dalej features (6 kart), showcase z drugim stockiem (fartuchy + laptop) i sekcją "Zbudowane przez studenta", FAQ accordion, i final CTA.

**Co trzeba dokręcić przed deployem:**

Zdjęcia w renderze mogą nie ładować się w preview (bo to ścieżki relatywne) — na OVH będzie ok. Linki "Kup dostęp" trzeba podpiąć pod Stripe Checkout Sessions. Przedmioty na poszczególnych latach — zweryfikuj czy lista się zgadza z tym co faktycznie będziesz mieć w czerwcu. Ceny — 49 zł/mies. i 249 zł/mies. to placeholdery, dostosuj do finalnej strategii cenowej.

## Human

jak sobie podpiac te zdjecia? :D

## Assistant

Haha, proste — zdjęcia są w tym samym folderze co HTML, referencja jest relatywna (`dental-chair.jpeg` i `scrubs.jpeg`). Żeby działały:

**Na OVH (jak masz kursnaldek.pl):**

Wrzucasz przez FTP/SFTP trzy pliki do tego samego katalogu:

```
public_html/
├── index.html
├── dental-chair.jpeg
└── scrubs.jpeg
```

I tyle — gotowe. HTML odwołuje się do nich po nazwie pliku bez ścieżki, więc przeglądarka szuka ich w tym samym folderze co stronę.

**Pro tip na przyszłość:** jak będziesz mieć więcej zdjęć (a będziesz), zrób sobie folder `img/` i zmień w HTML-u ścieżki z `dental-chair.jpeg` na `img/dental-chair.jpeg`. Wtedy masz:

```
public_html/
├── index.html
└── img/
    ├── dental-chair.jpeg
    └── scrubs.jpeg
```

Czystsze, łatwiej zarządzać jak dojdą kolejne stocki.

Chcesz żebym od razu przerobił HTML na wersję z folderem `img/`?

## Human

a na kompie?

## Assistant

Jeszcze prościej — ściągasz z tego chatu wszystkie trzy pliki (index.html, dental-chair.jpeg, scrubs.jpeg), wrzucasz do jednego folderu na dysku, np.:

```
Pulpit/
└── kursnaldek/
    ├── index.html
    ├── dental-chair.jpeg
    └── scrubs.jpeg
```

Potem double-click na `index.html` — otworzy się w przeglądarce i zdjęcia się załadują, bo są w tym samym folderze.

Ważne: nie zmieniaj nazw plików JPEG, bo HTML szuka dokładnie `dental-chair.jpeg` i `scrubs.jpeg`. Jak zmienisz nazwę — zdjęcie nie wejdzie.

## Human

A krótkie pytanko. - można cię w jakiś sposób użyć z figma?

## Assistant

_[Claude used web_search]_

Tak, i to na kilka sposobów! Zależy czego potrzebujesz:

**Opcja 1: Claude Code → Figma (Code to Canvas)**

Figma ogłosiło w lutym 2026 partnerstwo z Anthropic — możesz wziąć UI zbudowane w Claude Code, przechwycić je z przeglądarki i wrzucić do Figmy jako w pełni edytowalne warstwy. Czyli np. ten landing page co Ci właśnie zrobiłem — odpalasz go w przeglądarce, wpisujesz w Claude Code "Send this to Figma" i dostajesz edytowalny frame, nie screenshot.

Wymaga: Claude Code (terminal) + Figma desktop app + MCP server.

**Opcja 2: Figma → Claude (Design to Code)**

Odwrotny kierunek — możesz zaciągnąć kontekst z Figmy do Claude'a i generować kod, który pasuje do Twojego design systemu. Zaznaczasz frame w Figmie, prosisz Claude'a "zaimplementuj mi to w HTML/CSS" i dostajesz kod.

**Opcja 3: FigJam + Claude (diagramy)**

Możesz zamieniać rozmowy z Claude'em w edytowalne diagramy FigJam — z promptów, PDFów, screenshotów. Przydatne np. do user flow, architektury systemu.

**Opcja 4: html.to.design (plugin)**

Plugin Figmy, który importuje stronę z URL-a jako edytowalne warstwy z autolayoutem. Najprostszy flow: wrzucasz landing page na OVH → kopiujesz URL → odpalasz plugin w Figmie → masz edytowalny design.

**Co bym Ci polecił na start:**

Opcja 4 — html.to.design. Zero setupu, zero terminala. Bierzesz ten HTML co Ci dałem, wrzucasz na OVH albo nawet na darmowy hosting (Netlify, Vercel), kopiujesz URL, odpalasz plugin w Figmie i masz edytowalną wersję do tweakowania. Potem jak będziesz chciał się pobawić bardziej — Claude Code + Figma MCP to potężna combo.

## Human

czy framer ma asystenta AI?

## Assistant

_[Claude used web_search]_

Tak, i to nieźle rozbudowanego. Framer ma dwa wbudowane narzędzia AI:

**Wireframer** — wpisujesz prompt typu "zrób mi landing page dla portfolio" i generuje Ci responsywny layout z hierarchią i flow, gotowy do edycji. Możesz potem w chacie dopisywać "dodaj sekcję newsletter", "zmień układ na dwukolumnowy" itd. — iterujesz konwersacyjnie.

**Workshop** — to asystent do kodu wewnątrz Framera. Cmd+K, wpisujesz co chcesz, i generuje Ci działający komponent React prosto na canvas. Np. zegar, custom animacja, interaktywny element — bez wychodzenia z Framera.

Plus możesz budować własne pluginy AI i podłączyć modele typu OpenAI, Anthropic, Gemini do generowania obrazów, przepisywania tekstu itd.

**Dlaczego to jest ciekawe w Twoim kontekście:**

Mógłbyś wziąć ten HTML co Ci zrobiłem, wrzucić go na tymczasowy URL, i podać URL do Framera — AI rozumie strukturę strony i odtwarza ją jako edytowalny projekt. Potem w Framerze tweakujesz wizualnie, dodajesz animacje (których w czystym HTML jest więcej roboty), i publikujesz prosto z Framera — mają wbudowany hosting.

Framer vs ręczny HTML na OVH — kluczowa różnica: Framer daje Ci visual editor + hosting + CMS + responsywność out of the box, ale jesteś locked-in do ich platformy. HTML na OVH daje Ci pełną kontrolę, ale każdą zmianę robisz w kodzie.

Dla landing page'a kursnaldek.pl, gdzie treść się zmienia rzadko i chcesz szybko iterować wizualnie — Framer byłby niezłym wyborem. Chcesz spróbować tę ścieżkę?

## Human

to wjeb prompta do wireframera, chcemy taka ladna, modern stronke, bardzo podobna do tego co zrobiles

## Assistant

Lecimy. Oto prompt gotowy do wklejenia w Wireframera:

**Claude created `framer-prompt.md`**

```markdown
# Framer Wireframer Prompt — Kurs na LDEK

Wklej poniższy tekst do Wireframera w jednym podejściu:

---

Create a dark, modern, premium landing page for "Kurs na LDEK" — an adaptive AI-powered learning platform for medical and dental students in Poland. The brand colors are forest green (#1B5E3B) and gold (#C9A84C) on a very dark background (#0A0F0D). Typography: DM Serif Display for headings, DM Sans for body text. The vibe is editorial, cinematic, premium — similar to Dōmus or Parallele architecture websites but adapted for EdTech.

**Navigation bar (sticky, blurred backdrop):**
- Logo: tooth emoji + "Kurs na LDEK" (LDEK in gold)
- Links: Kursy, Jak to działa, FAQ
- CTA button: "Zacznij teraz" (forest green pill button)

**Hero section (full viewport height, dark overlay on background image):**
- Small badge above headline: green dot + "Sesja czerwcowa 2026"
- Headline: "Zdaj sesję." line break, then italic gold text: "Za pierwszym razem."
- Subheadline: "Adaptacyjna platforma do nauki dla studentów medycyny i stomatologii. Pytania egzaminacyjne, wyjaśnienia AI, gamifikacja — wszystko w jednym miejscu."
- Two buttons: "Wybierz swój kierunek →" (forest green, primary) and "Jak to działa?" (outline/ghost)
- Three metrics below buttons in a row: "444+" / "Aktywnych użytkowników", "99.2%" / "Zdawalność biochemii", "790k+" / "Rozwiązanych pytań". Metric values in gold, labels in muted gray, small caps.
- Background: stock photo of a dental chair with a strong dark gradient overlay

**Social proof strip (subtle darker surface background, border top and bottom):**
- Four stats in a row: "97–99%" / "Penetracja kohorty na SUM Zabrze", "61% → 99%" / "Poprawa zdawalności biochemii", "3 100 zł" / "Koszt uruchomienia platformy", "0 zł" / "Wydane na marketing"
- Values in gold DM Serif Display, labels in muted text
- On mobile: 2x2 grid

**Course selection section:**
- Section label (small, green, uppercase tracking): "Wybierz kierunek"
- Section title: "Od pierwszego roku do egzaminu."
- Section description: "Wybierz swój kierunek studiów i rok — a platforma dopasuje pytania do Twojego poziomu i postępów."
- Two large selectable cards as tabs: "🦷 Stomatologia" (Rok 1–3 · OSCE · LDEK) and "🩺 Lekarski" (Rok 1–3 · LEK). Active tab has green border and subtle glow. Clicking toggles the course grid below.
- **Stomatologia grid** (default active):
  - Group label: "Kurs na PNM — Podstawowe Nauki Medyczne"
  - Three cards in a row: Rok 1 (Biologia, Biofizyka, Chemia + Anatomia/Histologia coming soon), Rok 2 (Biochemia, Fizjologia, Mikrobiologia), Rok 3 (Farmakologia, Patomorfologia, Chirurgia). Each card: 49 zł/miesiąc, green "Kup dostęp" button, badge "✓ Czerwiec 2026"
  - Group label: "Kursy egzaminacyjne"
  - Two cards: "Kurs na OSCE" (badge "Wkrótce", disabled button "Powiadom mnie", 99 zł/mies), "Kurs na LDEK" (gold flagship badge "★ Wrzesień 2026", disabled button, 249 zł/mies)
- **Lekarski grid** (hidden by default, shown on tab switch):
  - PNM: Rok 1 (active), Rok 2 (coming soon), Rok 3 (coming soon)
  - Exam: "Kurs na LEK" (★ 2027, 249 zł/mies)
- Cards: dark background (#111A15), 1px border, green top accent bar on hover, smooth hover lift effect. On mobile: single column stack.

**Features section (6 cards in a 3x2 grid, 1 column on mobile):**
- Section label: "Jak to działa"
- Section title: "Nauka, która się dostosowuje."
- Section description: "Silnik ANTARES AI analizuje Twoje odpowiedzi i automatycznie dobiera kolejne pytania — skupia się na tym, czego jeszcze nie umiesz."
- Cards with icon + title + description:
  1. 🎯 "Adaptacyjne pytania" — "Algorytm uczy się Twoich słabych stron i serwuje pytania tam, gdzie masz największe luki. Zero marnowanego czasu na rzeczy, które już umiesz."
  2. 🧠 "Wyjaśnienia AI" — "Każde pytanie ma rozbudowane wyjaśnienie wygenerowane przez ANTARES — mechanizm, schemat, skojarzenie. Jak tłumaczenie od korepetytora, nie z podręcznika."
  3. 🏆 "Gamifikacja i ranking" — "XP, poziomy, streak, ranking — rywalizujesz ze znajomymi z roku. Bo nauka idzie lepiej, gdy ktoś depcze Ci po piętach."
  4. 📊 "Śledzenie postępów" — "Radar chart Twoich kompetencji, progress bar na każdy przedmiot, historia wyników. Widzisz dokładnie gdzie jesteś i ile Ci zostało."
  5. 📱 "Ucz się gdziekolwiek" — "Pełna responsywność — telefon, tablet, laptop. W tramwaju, w przerwie między zajęciami, w łóżku o 2 w nocy przed egzaminem."
  6. ⚡ "Baza pytań egzaminacyjnych" — "Pytania pisane pod realne egzaminy na Twoim kierunku. Nie losowe quizy z internetu — pytania, które naprawdę pojawiają się na sesji."

**Showcase section (two-column: image left, content right):**
- Left: stock image of medical scrubs on a rack with laptop and dental model
- Right side content:
  - Label: "Dlaczego my"
  - Title: "Zbudowane przez studenta. Dla studentów."
  - Paragraph: "Kurs na LDEK to nie produkt korporacji — to platforma stworzona przez studenta stomatologii, który sam przeszedł przez sesje, wie co boli i co działa."
  - Four checkmark items: "Uruchomione za 3 100 zł, bez inwestorów", "Break-even w pierwszym miesiącu", "97–99% studentów na roczniku korzysta", "Zdawalność biochemii: z 61% do 99.2%"
  - CTA button: "Zobacz kursy →"
- On mobile: image on top, content below

**FAQ section (accordion style):**
- Section label: "FAQ"
- Section title: "Często zadawane pytania"
- Six items:
  1. "Jak długo mam dostęp po zakupie?" → "Dostęp jest aktywny tak długo, jak trwa Twoja subskrypcja. Możesz anulować w dowolnym momencie."
  2. "Czy pytania są dopasowane do mojej uczelni?" → "Aktualnie baza jest pod SUM Zabrze. Pracujemy nad rozszerzeniem na kolejne uczelnie."
  3. "Co to jest ANTARES AI?" → "Silnik AI generujący rozbudowane wyjaśnienia do każdego pytania — mechanizm, skojarzenie, schemat."
  4. "Czy mogę korzystać na telefonie?" → "Tak — platforma jest w pełni responsywna. Działa w przeglądarce na każdym urządzeniu."
  5. "Jaka jest metoda płatności?" → "Stripe — karty, BLIK, Apple Pay. Bezpieczna transakcja."
  6. "Czy mogę przetestować za darmo?" → "Tak — Rok 2 stomatologii jest dostępny w wersji darmowej."

**Final CTA section (centered, radial green glow behind):**
- Title: "Sesja nie czeka." line break, gold italic: "Ty też nie powinieneś."
- Subtitle: "Dołącz do 444+ studentów, którzy zdają za pierwszym razem."
- CTA button: "Zacznij teraz →"

**Footer (minimal):**
- Left: "Kurs na LDEK · by Zenit Labs" (LDEK in gold)
- Center: links — Kontakt, Regulamin, Polityka prywatności
- Right: "© 2026 Zenit Labs Sp. z o.o."

**Global design notes:**
- Very dark backgrounds (#0A0F0D, #111A15, #0D1410)
- Subtle noise texture overlay on body
- Scroll-triggered reveal animations (fade up)
- All buttons are pill-shaped (border-radius: 100px)
- Green accents for interactive elements, gold for emphasis/values
- Generous whitespace, no clutter
- Fully responsive: mobile-first, single column on small screens

```

**Claude shared: framer-prompt.md**

_[Artifact: framer-prompt]_

Masz cały prompt w pliku. Kopiujesz tekst pod kreską "---" i wklejasz do Wireframera.

Jedno zastrzeżenie — Wireframer może nie ogarnąć tego w jednym strzale, bo to jest dość rozbudowany prompt. Jeśli się zakrztusi, podziel to na etapy: najpierw hero + social proof strip, potem dodaj "Add a course selection section with..." itd. Wireframer dobrze reaguje na iteracyjne dopisywanie sekcji w chacie.

Druga sprawa — zdjęcia stockowe. Wireframer wstawi placeholdery. Po wygenerowaniu zamienisz je ręcznie na swoje stocki z Adobe (fotel dentystyczny i fartuchy). Zdjęcia uploadujesz bezpośrednio w Framerze do assets.

## Human

Teraz miedyz nami - jaki jest sens podawania penetracji, ile wydalismy n a marketing i ile kosztowała platforma? XD dodatkowo framer nie uzyl czcionek, nie dał naszych kolor, wszystko ojebał na czarno biało

## Assistant

Hahaha, masz rację na obu frontach. Zacznę od tego pierwszego, bo to jest ważniejsze.

**Te metryki — mea culpa, pomieszałem pitch deck z landing page'em.**

Studentowi, który wchodzi na stronę żeby zdać sesję, jest kompletnie obojętne ile kosztowało Cię postawienie platformy i że wydałeś zero na marketing. To są metryki dla inwestora, dla AccelBoost, dla EEC Startup Challenge — nie dla klienta. Student widzi "3 100 zł koszt uruchomienia" i myśli "wow, tanie, pewnie kiepskie" albo w ogóle nie rozumie po co mu ta informacja.

To co studenta obchodzi to: czy mi pomoże zdać, ile osób to używa, czy to działa. Ergo — social proof strip powinien mieć metryki typu:

**444+ studentów** już korzysta — social proof, nie jestem sam.
**99.2% zdawalność** biochemii — to mi pomoże zdać.
**790 000+ odpowiedzi** — platforma jest przetestowana, działa.
**2 500+ pytań** w bazie (albo ile masz aktualnie) — jest z czego się uczyć.

Penetracja kohorty 97-99% możesz zamienić na coś w stylu "Prawie cały rocznik na SUM już korzysta" — jako testimonial albo quote, nie jako suchy procent.

**A co do Framera:**

No właśnie — Wireframer jest ok do szybkiego prototypu struktury, ale nie jest cuda na kiju. Kolory, fonty, detale stylistyczne trzeba ręcznie dokręcić po wygenerowaniu. On daje Ci layout i rozmieszczenie sekcji, a potem Ty wchodzisz w design panel i ustawiasz kolory (#1B5E3B, #C9A84C, #0A0F0D), ładujesz fonty (DM Serif Display + DM Sans), i dokręcasz. To jest ten "You bring the rest" z ich marketingu.

Alternatywnie — ten HTML co Ci dałem jest gotowy, z właściwymi kolorami i fontami. Możesz go po prostu wrzucić na OVH i mieć stronę live w 5 minut, a Framera użyć do iterowania wizualnego później, jak będziesz chciał. Albo użyć tego pluginu html.to.design i zaimportować mój HTML do Figmy/Framera jako bazę.

Chcesz żebym poprawił ten HTML — wywalił metryki inwestorskie i wstawił te studenckie?

## Human

chujowy ten framer xD jakies inne narzedzie?

## Assistant

_[Claude used web_search]_

Dobra, szczera gadka — masz kilka opcji, ale najpierw pytanie fundamentalne:

Czy Ty naprawdę potrzebujesz no-code builder, skoro masz gotowy HTML, który wygląda dokładnie tak jak chcesz, i OVH na którym już hostowałeś kursnaldek.pl?

Bo pomyśl — masz działający plik. Wrzucasz 3 pliki przez FTP, strona jest live. Każdy builder to będzie odtwarzanie od zera tego co już masz, z walką o kolory i fonty.

Ale jeśli chcesz builder do łatwego edytowania w przyszłości, to realne opcje:

**Webflow** — najlepszy z tych narzędzi jeśli chcesz pixel-perfect kontrolę. Importujesz HTML jako bazę, dokręcasz w visual editorze, masz CMS, hosting, animacje. Jedyny minus — learning curve jest realny, potrzeba kilku godzin żeby się oswoić. Ale z Twoim doświadczeniem technicznym to nie problem.

**Lovable** — opisujesz co chcesz w naturalnym języku (jak prompt do mnie), AI generuje prawdziwy kod React/Tailwind. Daje Ci pełny dostęp do kodu, eksport, hosting. Najbliższe temu co robimy tutaj, tylko z visual editorem do fine-tuningu.

**Carrd** — jeśli chcesz absolutne minimum: jedna strona, responsywna, custom domena, 9 dolarów rocznie. Idealny na szybki landing page. Ograniczony, ale za tę cenę — kosmicznie dobry.

**Moja rekomendacja:**

Biorąc pod uwagę że masz ADHD i zero czasu na naukę nowego narzędzia w środku sezonu AccelBoost + sesja + EEC — po prostu weź ten HTML co Ci dałem, wrzuć na OVH, i masz stronę live w 5 minut. Jak będziesz chciał coś zmienić — wracasz do mnie, edytujemy razem, wrzucasz nową wersję. Nie potrzebujesz pośrednika między nami.

A jak kiedyś będziesz chciał skalować na poważny visual editor — Webflow. Ale to jest projekt na spokojny weekend, nie na teraz.

Co wybierasz?

## Human

dobra, to zostaje przy tobie, tylko rób to ładnie XD potrzebujemy animacji, ładne hero, wszystko ma mieć ręce i nogi, wypierdol te metryki

## Assistant

_[Claude used view]_

Lecę na full. Animacje, parallax, staggered reveals, micro-interactions — zero kompromisów.

**Claude created `index.html`**

```html
<!DOCTYPE html>
<html lang="pl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Kurs na LDEK — Od pierwszego roku do egzaminu</title>
<meta name="description" content="Adaptacyjna platforma do nauki dla studentów medycyny i stomatologii. Zdaj sesję za pierwszym razem.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<style>
/* ═══════════════════════════════════════
   VARIABLES & RESET
   ═══════════════════════════════════════ */
:root {
  --forest: #1B5E3B;
  --forest-50: #E8F5EC;
  --forest-light: #27875A;
  --forest-glow: #1B5E3B40;
  --forest-subtle: #1B5E3B15;
  --gold: #C9A84C;
  --gold-light: #E4CA72;
  --gold-glow: #C9A84C30;
  --bg: #060B08;
  --bg-elevated: #0C140F;
  --bg-card: #101A14;
  --bg-card-hover: #152019;
  --text: #E4EBE6;
  --text-secondary: #8EA898;
  --text-muted: #4D6556;
  --border: #1A2B22;
  --border-hover: #2A4035;
  --radius: 14px;
  --radius-lg: 22px;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
}

*, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

html { scroll-behavior: smooth; }

body {
  font-family: 'Outfit', sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Grain overlay */
body::after {
  content: '';
  position: fixed;
  inset: 0;
  opacity: 0.025;
  background: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  pointer-events: none;
  z-index: 10000;
}

::selection { background: var(--forest); color: white; }

a { color: inherit; text-decoration: none; }

/* ═══════════════════════════════════════
   AMBIENT BACKGROUND GRADIENTS
   ═══════════════════════════════════════ */
.ambient-orb {
  position: fixed;
  border-radius: 50%;
  filter: blur(120px);
  pointer-events: none;
  z-index: 0;
}

.ambient-orb-1 {
  width: 600px; height: 600px;
  top: -200px; right: -100px;
  background: radial-gradient(circle, var(--forest-glow) 0%, transparent 70%);
  animation: orbFloat 20s ease-in-out infinite;
}

.ambient-orb-2 {
  width: 400px; height: 400px;
  bottom: 30%; left: -100px;
  background: radial-gradient(circle, var(--gold-glow) 0%, transparent 70%);
  animation: orbFloat 25s ease-in-out infinite reverse;
}

@keyframes orbFloat {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -40px) scale(1.05); }
  66% { transform: translate(-20px, 30px) scale(0.95); }
}

/* ═══════════════════════════════════════
   NAVIGATION
   ═══════════════════════════════════════ */
.nav {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 1000;
  padding: 0 2rem;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: all 0.5s var(--ease);
}

.nav.scrolled {
  background: rgba(6, 11, 8, 0.85);
  backdrop-filter: blur(24px) saturate(1.4);
  -webkit-backdrop-filter: blur(24px) saturate(1.4);
  border-bottom: 1px solid var(--border);
}

.nav-logo {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  position: relative;
  z-index: 10;
}

.nav-logo-mark {
  width: 38px; height: 38px;
  background: linear-gradient(135deg, var(--forest) 0%, var(--forest-light) 100%);
  border-radius: 11px;
  display: grid;
  place-items: center;
  font-size: 1.15rem;
  box-shadow: 0 4px 20px var(--forest-glow);
  transition: transform 0.3s var(--ease);
}

.nav-logo:hover .nav-logo-mark { transform: rotate(-8deg) scale(1.05); }

.nav-logo-text {
  font-family: 'Playfair Display', serif;
  font-size: 1.2rem;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.nav-logo-text span { color: var(--gold); }

.nav-links {
  display: flex;
  gap: 2.5rem;
  list-style: none;
  position: relative;
  z-index: 10;
}

.nav-links a {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--text-secondary);
  letter-spacing: 0.02em;
  transition: color 0.3s;
  position: relative;
}

.nav-links a::after {
  content: '';
  position: absolute;
  bottom: -4px; left: 0;
  width: 0; height: 2px;
  background: var(--forest-light);
  transition: width 0.3s var(--ease);
}

.nav-links a:hover { color: var(--text); }
.nav-links a:hover::after { width: 100%; }

.nav-cta-btn {
  padding: 0.55rem 1.4rem;
  background: var(--forest);
  border: none;
  border-radius: 100px;
  color: white;
  font-family: 'Outfit', sans-serif;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s var(--ease);
  position: relative;
  z-index: 10;
  box-shadow: 0 2px 12px var(--forest-glow);
}

.nav-cta-btn:hover {
  background: var(--forest-light);
  transform: translateY(-1px);
  box-shadow: 0 6px 24px var(--forest-glow);
}

.nav-mobile-toggle {
  display: none;
  background: none;
  border: none;
  color: var(--text);
  font-size: 1.5rem;
  cursor: pointer;
  z-index: 10;
}

/* ═══════════════════════════════════════
   HERO
   ═══════════════════════════════════════ */
.hero {
  position: relative;
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  inset: 0;
}

.hero-bg img {
  width: 100%; height: 100%;
  object-fit: cover;
  object-position: 25% center;
  opacity: 0;
  transform: scale(1.08);
  animation: heroImgReveal 2s var(--ease) 0.3s forwards;
}

@keyframes heroImgReveal {
  to { opacity: 0.18; transform: scale(1); }
}

.hero-bg::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, var(--bg) 0%, transparent 25%),
    linear-gradient(180deg, transparent 60%, var(--bg) 100%),
    linear-gradient(90deg, var(--bg) 0%, transparent 50%);
}

.hero-particles {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.particle {
  position: absolute;
  width: 2px; height: 2px;
  background: var(--forest-light);
  border-radius: 50%;
  opacity: 0;
  animation: particleFloat linear infinite;
}

@keyframes particleFloat {
  0% { opacity: 0; transform: translateY(100vh) scale(0); }
  10% { opacity: 0.6; }
  90% { opacity: 0.6; }
  100% { opacity: 0; transform: translateY(-10vh) scale(1); }
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 1200px;
  margin: 0 auto;
  padding: 8rem 2rem 4rem;
  width: 100%;
}

.hero-overline {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.4rem 1.1rem 0.4rem 0.6rem;
  background: var(--forest-subtle);
  border: 1px solid var(--border);
  border-radius: 100px;
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--gold-light);
  margin-bottom: 2.5rem;
  opacity: 0;
  transform: translateY(20px);
  animation: slideUp 0.8s var(--ease) 0.8s forwards;
}

.hero-overline-dot {
  width: 8px; height: 8px;
  background: var(--gold);
  border-radius: 50%;
  box-shadow: 0 0 8px var(--gold-glow);
  animation: blink 2.5s ease-in-out infinite;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

.hero h1 {
  font-family: 'Playfair Display', serif;
  font-weight: 600;
  font-size: clamp(3rem, 7vw, 5.5rem);
  line-height: 1.05;
  letter-spacing: -0.03em;
  margin-bottom: 1.75rem;
}

.hero-line {
  display: block;
  overflow: hidden;
}

.hero-line-inner {
  display: block;
  opacity: 0;
  transform: translateY(100%);
  animation: lineReveal 1s var(--ease) forwards;
}

.hero-line:nth-child(1) .hero-line-inner { animation-delay: 1s; }
.hero-line:nth-child(2) .hero-line-inner { animation-delay: 1.15s; }

@keyframes lineReveal {
  to { opacity: 1; transform: translateY(0); }
}

.hero h1 em {
  font-style: italic;
  color: var(--gold);
  position: relative;
}

.hero h1 em::after {
  content: '';
  position: absolute;
  bottom: 4px; left: 0;
  width: 0; height: 3px;
  background: var(--gold-glow);
  animation: underlineGrow 1.2s var(--ease) 1.8s forwards;
}

@keyframes underlineGrow {
  to { width: 100%; }
}

.hero-description {
  font-size: clamp(1rem, 1.8vw, 1.2rem);
  color: var(--text-secondary);
  max-width: 520px;
  line-height: 1.75;
  font-weight: 300;
  margin-bottom: 2.5rem;
  opacity: 0;
  transform: translateY(20px);
  animation: slideUp 0.8s var(--ease) 1.4s forwards;
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 5rem;
  opacity: 0;
  transform: translateY(20px);
  animation: slideUp 0.8s var(--ease) 1.6s forwards;
}

.btn-hero {
  padding: 1rem 2.25rem;
  border-radius: 100px;
  font-family: 'Outfit', sans-serif;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.4s var(--ease);
  border: none;
  position: relative;
  overflow: hidden;
}

.btn-hero-primary {
  background: linear-gradient(135deg, var(--forest), var(--forest-light));
  color: white;
  box-shadow: 0 4px 24px var(--forest-glow), inset 0 1px 0 rgba(255,255,255,0.1);
}

.btn-hero-primary::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, var(--forest-light), #34a06e);
  opacity: 0;
  transition: opacity 0.4s;
}

.btn-hero-primary:hover::before { opacity: 1; }
.btn-hero-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 40px var(--forest-glow), inset 0 1px 0 rgba(255,255,255,0.15);
}

.btn-hero-primary span { position: relative; z-index: 1; }

.btn-hero-ghost {
  background: transparent;
  color: var(--text);
  border: 1px solid var(--border-hover);
}

.btn-hero-ghost:hover {
  border-color: var(--text-muted);
  background: rgba(255,255,255,0.03);
  transform: translateY(-2px);
}

/* Hero metrics — student-relevant only */
.hero-stats {
  display: flex;
  gap: 4rem;
  opacity: 0;
  transform: translateY(20px);
  animation: slideUp 0.8s var(--ease) 1.8s forwards;
}

.hero-stat { position: relative; }

.hero-stat::before {
  content: '';
  position: absolute;
  top: 4px; left: -2rem;
  width: 1px; height: 40px;
  background: var(--border);
}

.hero-stat:first-child::before { display: none; }

.hero-stat-value {
  font-family: 'Playfair Display', serif;
  font-size: 2.2rem;
  font-weight: 600;
  color: var(--gold);
  letter-spacing: -0.03em;
  line-height: 1.2;
}

.hero-stat-label {
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--text-muted);
  letter-spacing: 0.05em;
  text-transform: uppercase;
  margin-top: 0.15rem;
}

@keyframes slideUp {
  to { opacity: 1; transform: translateY(0); }
}

/* ═══════════════════════════════════════
   SECTIONS SHARED
   ═══════════════════════════════════════ */
.section {
  padding: 7rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.section-overline {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--forest-light);
  margin-bottom: 0.75rem;
}

.section-heading {
  font-family: 'Playfair Display', serif;
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.15;
  margin-bottom: 1rem;
}

.section-sub {
  color: var(--text-secondary);
  font-size: 1.05rem;
  font-weight: 300;
  line-height: 1.75;
  max-width: 540px;
  margin-bottom: 3.5rem;
}

.divider {
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--border), transparent);
  max-width: 1200px;
  margin: 0 auto;
}

/* Scroll reveal */
.sr {
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.9s var(--ease-out), transform 0.9s var(--ease);
}

.sr.vis {
  opacity: 1;
  transform: translateY(0);
}

.sr-d1 { transition-delay: 0.05s; }
.sr-d2 { transition-delay: 0.1s; }
.sr-d3 { transition-delay: 0.15s; }
.sr-d4 { transition-delay: 0.2s; }
.sr-d5 { transition-delay: 0.25s; }
.sr-d6 { transition-delay: 0.3s; }

/* ═══════════════════════════════════════
   PATH SELECTOR
   ═══════════════════════════════════════ */
#kierunki { scroll-margin-top: 5rem; }

.path-tabs {
  display: flex;
  gap: 1rem;
  margin-bottom: 3rem;
}

.path-tab {
  flex: 1;
  max-width: 340px;
  padding: 1.75rem 2rem;
  background: var(--bg-card);
  border: 1.5px solid var(--border);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all 0.4s var(--ease);
  position: relative;
  overflow: hidden;
}

.path-tab::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, var(--forest-subtle), transparent);
  opacity: 0;
  transition: opacity 0.4s;
}

.path-tab:hover { border-color: var(--border-hover); }
.path-tab:hover::before { opacity: 1; }

.path-tab.active {
  border-color: var(--forest);
  box-shadow: 0 0 0 1px var(--forest), 0 8px 40px var(--forest-glow);
}

.path-tab.active::before { opacity: 1; }

.path-tab-emoji {
  font-size: 2rem;
  margin-bottom: 0.5rem;
  display: block;
  position: relative;
  z-index: 1;
}

.path-tab-name {
  font-family: 'Playfair Display', serif;
  font-size: 1.4rem;
  font-weight: 600;
  margin-bottom: 0.25rem;
  position: relative;
  z-index: 1;
}

.path-tab-sub {
  font-size: 0.82rem;
  color: var(--text-muted);
  font-weight: 400;
  position: relative;
  z-index: 1;
}

/* ═══════════════════════════════════════
   COURSE CARDS
   ═══════════════════════════════════════ */
.courses-panel { display: none; }
.courses-panel.active {
  display: block;
  animation: panelIn 0.5s var(--ease);
}

@keyframes panelIn {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}

.courses-label {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: 1.25rem;
  margin-top: 2.5rem;
}

.courses-label:first-child { margin-top: 0; }

.courses-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.25rem;
}

.c-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 2rem;
  transition: all 0.4s var(--ease);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.c-card::after {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--forest), var(--forest-light));
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.5s var(--ease);
}

.c-card:hover {
  border-color: var(--border-hover);
  background: var(--bg-card-hover);
  transform: translateY(-4px);
  box-shadow: 0 20px 60px rgba(0,0,0,0.3), 0 0 40px var(--forest-glow);
}

.c-card:hover::after { transform: scaleX(1); }

.c-card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1.25rem;
}

.c-card h3 {
  font-family: 'Playfair Display', serif;
  font-size: 1.5rem;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.c-badge {
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 0.3rem 0.7rem;
  border-radius: 100px;
  white-space: nowrap;
}

.c-badge-live {
  background: rgba(39, 135, 90, 0.15);
  color: var(--forest-light);
  border: 1px solid rgba(39, 135, 90, 0.25);
}

.c-badge-soon {
  background: rgba(201, 168, 76, 0.1);
  color: var(--gold);
  border: 1px solid rgba(201, 168, 76, 0.2);
}

.c-badge-flag {
  background: linear-gradient(135deg, rgba(201, 168, 76, 0.15), rgba(201, 168, 76, 0.05));
  color: var(--gold-light);
  border: 1px solid rgba(201, 168, 76, 0.25);
}

.c-card-subjects {
  list-style: none;
  flex-grow: 1;
  margin-bottom: 1.5rem;
}

.c-card-subjects li {
  font-size: 0.88rem;
  color: var(--text-secondary);
  padding: 0.35rem 0;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-weight: 400;
}

.c-card-subjects li::before {
  content: '';
  width: 5px; height: 5px;
  border-radius: 50%;
  background: var(--forest-light);
  flex-shrink: 0;
}

.c-card-subjects li.dim {
  color: var(--text-muted);
  font-style: italic;
}

.c-card-subjects li.dim::before { background: var(--text-muted); }

.c-card-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1.25rem;
  border-top: 1px solid var(--border);
  margin-top: auto;
}

.c-price-num {
  font-weight: 700;
  font-size: 1.15rem;
}

.c-price-per {
  font-size: 0.72rem;
  color: var(--text-muted);
  font-weight: 400;
}

.c-btn {
  padding: 0.6rem 1.4rem;
  background: var(--forest);
  color: white;
  border: none;
  border-radius: 100px;
  font-family: 'Outfit', sans-serif;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s var(--ease);
  box-shadow: 0 2px 12px var(--forest-glow);
}

.c-btn:hover {
  background: var(--forest-light);
  transform: translateY(-1px);
  box-shadow: 0 6px 20px var(--forest-glow);
}

.c-btn.off {
  background: var(--border);
  color: var(--text-muted);
  cursor: default;
  box-shadow: none;
  pointer-events: none;
}

/* ═══════════════════════════════════════
   FEATURES
   ═══════════════════════════════════════ */
.feat-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
}

.feat {
  padding: 2.25rem;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  transition: all 0.4s var(--ease);
  position: relative;
}

.feat:hover {
  border-color: var(--border-hover);
  transform: translateY(-3px);
  box-shadow: 0 16px 48px rgba(0,0,0,0.2);
}

.feat-icon {
  width: 50px; height: 50px;
  background: var(--forest-subtle);
  border: 1px solid var(--border);
  border-radius: 13px;
  display: grid;
  place-items: center;
  font-size: 1.35rem;
  margin-bottom: 1.25rem;
  transition: all 0.4s var(--ease);
}

.feat:hover .feat-icon {
  background: var(--forest-glow);
  border-color: var(--forest);
  transform: scale(1.05);
}

.feat h3 {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.feat p {
  font-size: 0.88rem;
  color: var(--text-secondary);
  line-height: 1.65;
  font-weight: 300;
}

/* ═══════════════════════════════════════
   SHOWCASE (image + text)
   ═══════════════════════════════════════ */
.showcase {
  padding: 7rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.showcase-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5rem;
  align-items: center;
}

.showcase-visual {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.showcase-visual img {
  width: 100%;
  display: block;
  transition: transform 6s var(--ease-out);
}

.showcase-visual:hover img { transform: scale(1.04); }

.showcase-visual::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 40%, var(--bg) 100%);
  pointer-events: none;
}

.showcase-visual::before {
  content: '';
  position: absolute;
  inset: -1px;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border);
  z-index: 2;
  pointer-events: none;
}

.showcase-text h2 {
  font-family: 'Playfair Display', serif;
  font-size: clamp(1.75rem, 3.5vw, 2.5rem);
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.15;
  margin-bottom: 1.25rem;
}

.showcase-text p {
  color: var(--text-secondary);
  font-size: 1.05rem;
  line-height: 1.75;
  font-weight: 300;
  margin-bottom: 2rem;
}

.check-list {
  list-style: none;
  margin-bottom: 2.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.check-list li {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.92rem;
  color: var(--text-secondary);
  font-weight: 400;
}

.check-mark {
  width: 22px; height: 22px;
  background: var(--forest-subtle);
  border: 1px solid var(--forest);
  border-radius: 50%;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  font-size: 0.65rem;
  color: var(--forest-light);
}

/* ═══════════════════════════════════════
   FAQ
   ═══════════════════════════════════════ */
.faq-list { max-width: 720px; }

.faq-item {
  border-bottom: 1px solid var(--border);
}

.faq-q {
  width: 100%;
  padding: 1.5rem 0;
  background: none;
  border: none;
  color: var(--text);
  font-family: 'Outfit', sans-serif;
  font-size: 1.05rem;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  transition: color 0.3s;
}

.faq-q:hover { color: var(--gold); }

.faq-q-icon {
  width: 28px; height: 28px;
  border-radius: 50%;
  border: 1px solid var(--border);
  display: grid;
  place-items: center;
  font-size: 1rem;
  color: var(--text-muted);
  flex-shrink: 0;
  transition: all 0.4s var(--ease);
  line-height: 1;
}

.faq-item.open .faq-q-icon {
  transform: rotate(45deg);
  border-color: var(--forest);
  color: var(--forest-light);
  background: var(--forest-subtle);
}

.faq-a {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.5s var(--ease);
}

.faq-a-inner {
  padding-bottom: 1.5rem;
  font-size: 0.92rem;
  color: var(--text-secondary);
  line-height: 1.7;
  font-weight: 300;
}

.faq-item.open .faq-a {
  max-height: 250px;
}

/* ═══════════════════════════════════════
   FINAL CTA
   ═══════════════════════════════════════ */
.final-cta {
  text-align: center;
  padding: 8rem 2rem;
  position: relative;
  z-index: 1;
}

.final-cta::before {
  content: '';
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  width: 700px; height: 500px;
  background: radial-gradient(ellipse, var(--forest-glow) 0%, transparent 65%);
  pointer-events: none;
}

.final-cta h2 {
  font-family: 'Playfair Display', serif;
  font-size: clamp(2.25rem, 5vw, 3.5rem);
  font-weight: 600;
  line-height: 1.15;
  margin-bottom: 1.25rem;
  position: relative;
}

.final-cta h2 em {
  color: var(--gold);
  font-style: italic;
}

.final-cta p {
  color: var(--text-secondary);
  font-size: 1.1rem;
  font-weight: 300;
  margin-bottom: 2.5rem;
  position: relative;
}

/* ═══════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════ */
.footer {
  padding: 2.5rem 2rem;
  border-top: 1px solid var(--border);
  position: relative;
  z-index: 1;
}

.footer-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.footer-brand {
  font-family: 'Playfair Display', serif;
  font-size: 0.95rem;
  color: var(--text-muted);
}

.footer-brand span { color: var(--gold); opacity: 0.6; }

.footer-links {
  display: flex;
  gap: 2rem;
  list-style: none;
}

.footer-links a {
  font-size: 0.82rem;
  color: var(--text-muted);
  font-weight: 400;
  transition: color 0.3s;
}

.footer-links a:hover { color: var(--text-secondary); }

.footer-copy {
  font-size: 0.72rem;
  color: var(--text-muted);
  opacity: 0.6;
}

/* ═══════════════════════════════════════
   RESPONSIVE
   ═══════════════════════════════════════ */
@media (max-width: 1024px) {
  .showcase-grid { grid-template-columns: 1fr; gap: 3rem; }
  .showcase-visual { order: -1; }
  .feat-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 768px) {
  .nav-links { display: none; }
  .nav-mobile-toggle { display: block; }
  .hero-content { padding: 7rem 1.25rem 3rem; }
  .hero-stats { gap: 2rem; flex-wrap: wrap; }
  .hero-stat::before { display: none; }
  .hero-stat-value { font-size: 1.6rem; }
  .path-tabs { flex-direction: column; }
  .path-tab { max-width: 100%; }
  .feat-grid { grid-template-columns: 1fr; }
  .section { padding: 5rem 1.25rem; }
  .showcase { padding: 5rem 1.25rem; }
  .footer-inner { flex-direction: column; text-align: center; gap: 1.25rem; }
  .courses-grid { grid-template-columns: 1fr; }
}

@media (max-width: 480px) {
  .hero-buttons { flex-direction: column; }
  .btn-hero { width: 100%; text-align: center; justify-content: center; }
  .hero h1 { font-size: 2.5rem; }
  .c-card { padding: 1.5rem; }
  .final-cta { padding: 5rem 1.25rem; }
}
</style>
</head>
<body>

<!-- Ambient orbs -->
<div class="ambient-orb ambient-orb-1"></div>
<div class="ambient-orb ambient-orb-2"></div>

<!-- ═══════ NAV ═══════ -->
<nav class="nav" id="nav">
  <a href="#" class="nav-logo">
    <div class="nav-logo-mark">🦷</div>
    <div class="nav-logo-text">Kurs na <span>LDEK</span></div>
  </a>
  <ul class="nav-links">
    <li><a href="#kierunki">Kursy</a></li>
    <li><a href="#features">Jak to działa</a></li>
    <li><a href="#faq">FAQ</a></li>
  </ul>
  <a href="#kierunki" class="nav-cta-btn">Zacznij teraz</a>
  <button class="nav-mobile-toggle" onclick="document.querySelector('.nav-links').classList.toggle('show')" aria-label="Menu">☰</button>
</nav>

<!-- ═══════ HERO ═══════ -->
<section class="hero">
  <div class="hero-bg">
    <img src="dental-chair.jpeg" alt="" loading="eager">
  </div>
  <div class="hero-particles" id="particles"></div>
  <div class="hero-content">
    <div class="hero-overline">
      <span class="hero-overline-dot"></span>
      Sesja czerwcowa 2026
    </div>
    <h1>
      <span class="hero-line"><span class="hero-line-inner">Zdaj sesję.</span></span>
      <span class="hero-line"><span class="hero-line-inner"><em>Za pierwszym razem.</em></span></span>
    </h1>
    <p class="hero-description">Adaptacyjna platforma do nauki dla studentów medycyny i stomatologii. Pytania egzaminacyjne, wyjaśnienia AI, gamifikacja — wszystko w jednym miejscu.</p>
    <div class="hero-buttons">
      <a href="#kierunki" class="btn-hero btn-hero-primary"><span>Wybierz swój kierunek →</span></a>
      <a href="#features" class="btn-hero btn-hero-ghost">Jak to działa?</a>
    </div>
    <div class="hero-stats">
      <div class="hero-stat">
        <div class="hero-stat-value">444+</div>
        <div class="hero-stat-label">Aktywnych użytkowników</div>
      </div>
      <div class="hero-stat">
        <div class="hero-stat-value">99.2%</div>
        <div class="hero-stat-label">Zdawalność biochemii</div>
      </div>
      <div class="hero-stat">
        <div class="hero-stat-value">790k+</div>
        <div class="hero-stat-label">Rozwiązanych pytań</div>
      </div>
      <div class="hero-stat">
        <div class="hero-stat-value">2 500+</div>
        <div class="hero-stat-label">Pytań w bazie</div>
      </div>
    </div>
  </div>
</section>

<!-- ═══════ COURSES ═══════ -->
<section class="section" id="kierunki">
  <div class="section-overline sr">Wybierz kierunek</div>
  <h2 class="section-heading sr sr-d1">Od pierwszego roku<br>do egzaminu.</h2>
  <p class="section-sub sr sr-d2">Wybierz kierunek i rok — platforma dopasuje pytania do Twojego poziomu i postępów.</p>

  <div class="path-tabs sr sr-d3">
    <div class="path-tab active" onclick="switchPath('stoma')">
      <span class="path-tab-emoji">🦷</span>
      <div class="path-tab-name">Stomatologia</div>
      <div class="path-tab-sub">Rok 1–3 · OSCE · LDEK</div>
    </div>
    <div class="path-tab" onclick="switchPath('lek')">
      <span class="path-tab-emoji">🩺</span>
      <div class="path-tab-name">Lekarski</div>
      <div class="path-tab-sub">Rok 1–3 · LEK</div>
    </div>
  </div>

  <!-- STOMA -->
  <div class="courses-panel active" id="panel-stoma">
    <div class="courses-label">Kurs na PNM — Podstawowe Nauki Medyczne</div>
    <div class="courses-grid">
      <div class="c-card">
        <div class="c-card-top">
          <h3>Rok 1</h3>
          <span class="c-badge c-badge-live">✓ Czerwiec</span>
        </div>
        <ul class="c-card-subjects">
          <li>Biologia</li>
          <li>Biofizyka</li>
          <li>Chemia</li>
          <li class="dim">Anatomia — wkrótce</li>
          <li class="dim">Histologia — wkrótce</li>
        </ul>
        <div class="c-card-bottom">
          <div><span class="c-price-num">49 zł</span><span class="c-price-per"> / mies.</span></div>
          <button class="c-btn">Kup dostęp</button>
        </div>
      </div>
      <div class="c-card">
        <div class="c-card-top">
          <h3>Rok 2</h3>
          <span class="c-badge c-badge-live">✓ Czerwiec</span>
        </div>
        <ul class="c-card-subjects">
          <li>Biochemia</li>
          <li>Fizjologia</li>
          <li>Mikrobiologia</li>
        </ul>
        <div class="c-card-bottom">
          <div><span class="c-price-num">49 zł</span><span class="c-price-per"> / mies.</span></div>
          <button class="c-btn">Kup dostęp</button>
        </div>
      </div>
      <div class="c-card">
        <div class="c-card-top">
          <h3>Rok 3</h3>
          <span class="c-badge c-badge-live">✓ Czerwiec</span>
        </div>
        <ul class="c-card-subjects">
          <li>Farmakologia</li>
          <li>Patomorfologia</li>
          <li>Chirurgia</li>
        </ul>
        <div class="c-card-bottom">
          <div><span class="c-price-num">49 zł</span><span class="c-price-per"> / mies.</span></div>
          <button class="c-btn">Kup dostęp</button>
        </div>
      </div>
    </div>
    <div class="courses-label">Kursy egzaminacyjne</div>
    <div class="courses-grid">
      <div class="c-card">
        <div class="c-card-top">
          <h3>Kurs na OSCE</h3>
          <span class="c-badge c-badge-soon">Wkrótce</span>
        </div>
        <ul class="c-card-subjects">
          <li>Stacje kliniczne</li>
          <li>Symulacje procedur</li>
          <li>Komunikacja z pacjentem</li>
        </ul>
        <div class="c-card-bottom">
          <div><span class="c-price-num">99 zł</span><span class="c-price-per"> / mies.</span></div>
          <button class="c-btn off">Powiadom mnie</button>
        </div>
      </div>
      <div class="c-card">
        <div class="c-card-top">
          <h3>Kurs na LDEK</h3>
          <span class="c-badge c-badge-flag">★ Wrzesień 2026</span>
        </div>
        <ul class="c-card-subjects">
          <li>Pełny zakres LDEK</li>
          <li>Baza pytań egzaminacyjnych</li>
          <li>Adaptacyjny tryb nauki</li>
          <li>Symulator egzaminu</li>
        </ul>
        <div class="c-card-bottom">
          <div><span class="c-price-num">249 zł</span><span class="c-price-per"> / mies.</span></div>
          <button class="c-btn off">Powiadom mnie</button>
        </div>
      </div>
    </div>
  </div>

  <!-- LEK -->
  <div class="courses-panel" id="panel-lek">
    <div class="courses-label">Kurs na PNM — Podstawowe Nauki Medyczne</div>
    <div class="courses-grid">
      <div class="c-card">
        <div class="c-card-top">
          <h3>Rok 1</h3>
          <span class="c-badge c-badge-live">✓ Czerwiec</span>
        </div>
        <ul class="c-card-subjects">
          <li>Biologia</li>
          <li class="dim">Anatomia — wkrótce</li>
          <li class="dim">Histologia — wkrótce</li>
        </ul>
        <div class="c-card-bottom">
          <div><span class="c-price-num">49 zł</span><span class="c-price-per"> / mies.</span></div>
          <button class="c-btn">Kup dostęp</button>
        </div>
      </div>
      <div class="c-card">
        <div class="c-card-top">
          <h3>Rok 2</h3>
          <span class="c-badge c-badge-soon">Wkrótce</span>
        </div>
        <ul class="c-card-subjects">
          <li>Biochemia</li>
          <li>Fizjologia</li>
          <li>Mikrobiologia</li>
        </ul>
        <div class="c-card-bottom">
          <div><span class="c-price-num">49 zł</span><span class="c-price-per"> / mies.</span></div>
          <button class="c-btn off">Powiadom mnie</button>
        </div>
      </div>
      <div class="c-card">
        <div class="c-card-top">
          <h3>Rok 3</h3>
          <span class="c-badge c-badge-soon">Wkrótce</span>
        </div>
        <ul class="c-card-subjects">
          <li>Farmakologia</li>
          <li>Patomorfologia</li>
          <li>Patofizjologia</li>
        </ul>
        <div class="c-card-bottom">
          <div><span class="c-price-num">49 zł</span><span class="c-price-per"> / mies.</span></div>
          <button class="c-btn off">Powiadom mnie</button>
        </div>
      </div>
    </div>
    <div class="courses-label">Kursy egzaminacyjne</div>
    <div class="courses-grid">
      <div class="c-card">
        <div class="c-card-top">
          <h3>Kurs na LEK</h3>
          <span class="c-badge c-badge-flag">★ 2027</span>
        </div>
        <ul class="c-card-subjects">
          <li>Pełny zakres LEK</li>
          <li>Baza pytań egzaminacyjnych</li>
          <li>Adaptacyjny tryb nauki</li>
          <li>Symulator egzaminu</li>
        </ul>
        <div class="c-card-bottom">
          <div><span class="c-price-num">249 zł</span><span class="c-price-per"> / mies.</span></div>
          <button class="c-btn off">Powiadom mnie</button>
        </div>
      </div>
    </div>
  </div>
</section>

<div class="divider"></div>

<!-- ═══════ FEATURES ═══════ -->
<section class="section" id="features">
  <div class="section-overline sr">Jak to działa</div>
  <h2 class="section-heading sr sr-d1">Nauka, która się<br>dostosowuje.</h2>
  <p class="section-sub sr sr-d2">Silnik ANTARES AI analizuje Twoje odpowiedzi i dobiera kolejne pytania — skupia się na tym, czego jeszcze nie umiesz.</p>
  <div class="feat-grid">
    <div class="feat sr sr-d1">
      <div class="feat-icon">🎯</div>
      <h3>Adaptacyjne pytania</h3>
      <p>Algorytm uczy się Twoich słabych stron i serwuje pytania tam, gdzie masz luki. Zero marnowania czasu na to, co już umiesz.</p>
    </div>
    <div class="feat sr sr-d2">
      <div class="feat-icon">🧠</div>
      <h3>Wyjaśnienia AI</h3>
      <p>Każde pytanie ma wyjaśnienie od ANTARES — mechanizm, schemat, skojarzenie. Jak korepetycje, nie jak podręcznik.</p>
    </div>
    <div class="feat sr sr-d3">
      <div class="feat-icon">🏆</div>
      <h3>Gamifikacja i ranking</h3>
      <p>XP, poziomy, streak, ranking — rywalizuj ze znajomymi z roku. Nauka idzie lepiej, gdy ktoś depcze Ci po piętach.</p>
    </div>
    <div class="feat sr sr-d4">
      <div class="feat-icon">📊</div>
      <h3>Śledzenie postępów</h3>
      <p>Radar chart kompetencji, progress bar na każdy przedmiot. Widzisz gdzie jesteś i ile Ci zostało.</p>
    </div>
    <div class="feat sr sr-d5">
      <div class="feat-icon">📱</div>
      <h3>Ucz się gdziekolwiek</h3>
      <p>Pełna responsywność — telefon, tablet, laptop. W tramwaju, między zajęciami, o 2 w nocy przed egzaminem.</p>
    </div>
    <div class="feat sr sr-d6">
      <div class="feat-icon">⚡</div>
      <h3>Realne pytania egzaminacyjne</h3>
      <p>Pytania pisane pod realne egzaminy na Twoim kierunku. Nie losowe quizy — pytania, które pojawiają się na sesji.</p>
    </div>
  </div>
</section>

<div class="divider"></div>

<!-- ═══════ SHOWCASE ═══════ -->
<div class="showcase">
  <div class="showcase-grid">
    <div class="showcase-visual sr">
      <img src="scrubs.jpeg" alt="Student medycyny i stomatologii">
    </div>
    <div class="showcase-text">
      <div class="section-overline sr">Dlaczego my</div>
      <h2 class="sr sr-d1">Zbudowane przez studenta.<br>Dla studentów.</h2>
      <p class="sr sr-d2">Kurs na LDEK nie powstał w korporacji. To platforma stworzona przez studenta stomatologii, który sam przeszedł przez sesje — wie co boli i co działa.</p>
      <ul class="check-list sr sr-d3">
        <li><span class="check-mark">✓</span> Prawie cały rocznik na SUM już korzysta</li>
        <li><span class="check-mark">✓</span> Zdawalność biochemii wzrosła do 99.2%</li>
        <li><span class="check-mark">✓</span> Break-even w pierwszym miesiącu</li>
        <li><span class="check-mark">✓</span> Ponad 790 000 rozwiązanych pytań</li>
      </ul>
      <a href="#kierunki" class="btn-hero btn-hero-primary sr sr-d4"><span>Zobacz kursy →</span></a>
    </div>
  </div>
</div>

<div class="divider"></div>

<!-- ═══════ FAQ ═══════ -->
<section class="section" id="faq">
  <div class="section-overline sr">FAQ</div>
  <h2 class="section-heading sr sr-d1">Często zadawane pytania</h2>
  <p class="section-sub sr sr-d2">Jeśli nie znajdziesz odpowiedzi — napisz do nas.</p>
  <div class="faq-list">
    <div class="faq-item sr">
      <button class="faq-q" onclick="toggleFaq(this)">Jak długo mam dostęp po zakupie?<span class="faq-q-icon">+</span></button>
      <div class="faq-a"><div class="faq-a-inner">Dostęp jest aktywny tak długo, jak trwa Twoja subskrypcja. Możesz anulować w dowolnym momencie — dostęp zostanie utrzymany do końca opłaconego okresu.</div></div>
    </div>
    <div class="faq-item sr sr-d1">
      <button class="faq-q" onclick="toggleFaq(this)">Czy pytania są dopasowane do mojej uczelni?<span class="faq-q-icon">+</span></button>
      <div class="faq-a"><div class="faq-a-inner">Aktualnie baza pytań jest zbudowana pod egzaminy na Śląskim Uniwersytecie Medycznym w Zabrzu. Pracujemy nad rozszerzeniem na kolejne uczelnie — pytania pokrywają się tematycznie z programem większości uczelni medycznych w Polsce.</div></div>
    </div>
    <div class="faq-item sr sr-d2">
      <button class="faq-q" onclick="toggleFaq(this)">Co to jest ANTARES AI?<span class="faq-q-icon">+</span></button>
      <div class="faq-a"><div class="faq-a-inner">ANTARES to nasz silnik sztucznej inteligencji, który generuje rozbudowane wyjaśnienia do każdego pytania. Mechanizm, skojarzenie, schemat — wyjaśnione tak, żeby zapamiętać, a nie wykuć.</div></div>
    </div>
    <div class="faq-item sr sr-d3">
      <button class="faq-q" onclick="toggleFaq(this)">Czy mogę korzystać na telefonie?<span class="faq-q-icon">+</span></button>
      <div class="faq-a"><div class="faq-a-inner">Tak — platforma jest w pełni responsywna. Działa w przeglądarce na każdym urządzeniu, bez instalowania aplikacji.</div></div>
    </div>
    <div class="faq-item sr sr-d4">
      <button class="faq-q" onclick="toggleFaq(this)">Jaka jest metoda płatności?<span class="faq-q-icon">+</span></button>
      <div class="faq-a"><div class="faq-a-inner">Płatności obsługuje Stripe — akceptujemy karty (Visa, Mastercard), BLIK i Apple Pay. Bezpieczna, szyfrowana transakcja.</div></div>
    </div>
    <div class="faq-item sr sr-d5">
      <button class="faq-q" onclick="toggleFaq(this)">Czy mogę przetestować za darmo?<span class="faq-q-icon">+</span></button>
      <div class="faq-a"><div class="faq-a-inner">Tak — Rok 2 stomatologii (biochemia, fizjologia, mikrobiologia) jest dostępny w wersji darmowej. Przetestuj bez zobowiązań.</div></div>
    </div>
  </div>
</section>

<!-- ═══════ FINAL CTA ═══════ -->
<section class="final-cta">
  <h2 class="sr">Sesja nie czeka.<br><em>Ty też nie powinieneś.</em></h2>
  <p class="sr sr-d1">Dołącz do 444+ studentów, którzy zdają za pierwszym razem.</p>
  <a href="#kierunki" class="btn-hero btn-hero-primary sr sr-d2"><span>Zacznij teraz →</span></a>
</section>

<!-- ═══════ FOOTER ═══════ -->
<footer class="footer">
  <div class="footer-inner">
    <div class="footer-brand">Kurs na <span>LDEK</span> · by Zenit Labs</div>
    <ul class="footer-links">
      <li><a href="mailto:kontakt@kursnaldek.pl">Kontakt</a></li>
      <li><a href="#">Regulamin</a></li>
      <li><a href="#">Polityka prywatności</a></li>
    </ul>
    <div class="footer-copy">© 2026 Zenit Labs Sp. z o.o.</div>
  </div>
</footer>

<!-- ═══════ JS ═══════ -->
<script>
// ——— Particles ———
(function() {
  const container = document.getElementById('particles');
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (8 + Math.random() * 15) + 's';
    p.style.animationDelay = Math.random() * 10 + 's';
    p.style.width = p.style.height = (1 + Math.random() * 2) + 'px';
    container.appendChild(p);
  }
})();

// ——— Nav scroll ———
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// ——— Path switcher ———
function switchPath(path) {
  document.querySelectorAll('.path-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.courses-panel').forEach(p => p.classList.remove('active'));
  if (path === 'stoma') {
    document.querySelectorAll('.path-tab')[0].classList.add('active');
    document.getElementById('panel-stoma').classList.add('active');
  } else {
    document.querySelectorAll('.path-tab')[1].classList.add('active');
    document.getElementById('panel-lek').classList.add('active');
  }
}

// ——— FAQ ———
function toggleFaq(btn) {
  const item = btn.parentElement;
  const wasOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
  if (!wasOpen) item.classList.add('open');
}

// ——— Scroll reveal (IntersectionObserver) ———
const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('vis');
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.sr').forEach(el => obs.observe(el));

// ——— Smooth parallax on hero image ———
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      const heroImg = document.querySelector('.hero-bg img');
      if (heroImg) {
        const scroll = window.scrollY;
        const rate = scroll * 0.3;
        heroImg.style.transform = `scale(1) translateY(${rate}px)`;
      }
      ticking = false;
    });
    ticking = true;
  }
}, { passive: true });
</script>
</body>
</html>

```

_[Claude used bash_tool]_

_[Claude used bash_tool]_

**Claude created `temp.txt`**

```
redirecting
```

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Muszę zapisać nową wersję od nowa — chwila.

_[Claude used bash_tool]_

**Claude shared: index.html**

_[Artifact: index]_

Gotowe. Co się zmieniło vs wersja 1:

**Animacje:** Hero image robi slow zoom-in reveal. Headline wjeżdża linia po linii od dołu (text reveal animation). Badge, opis, buttony, metryki — staggered slide-up z delikatnymi opóźnieniami. Złoty podkreślnik pod "Za pierwszym razem" rysuje się po załadowaniu. Parallax na hero image przy scrollu. Floating particles w tle hero. Scroll reveal na wszystkich sekcjach z IntersectionObserver (fade up, staggered). Hover na kartach kursów — zielony pasek rysuje się od lewej (scaleX). Hover na logo — obrót + scale. Nav link underline animowany od lewej.

**Atmosphere:** Dwa ambient orby (forest green + gold) pływające w tle z blur 120px. Grain texture overlay na całym body. Gradient dividers zamiast prostych linii.

**Wypierdolone metryki:** Zero "3100 zł", zero "0 zł marketing", zero "penetracja kohorty". Zostały tylko: 444+ użytkowników, 99.2% zdawalność, 790k+ pytań, 2500+ pytań w bazie.

**Typografia:** Playfair Display (serif, elegancki) + Outfit (clean, nowoczesny sans-serif). Lepsze parowanie niż DM Serif + DM Sans z pierwszej wersji.

Ściągasz `index.html` + oba JPEG-i do jednego folderu, double-click — i widzisz pełną stronę z animacjami.

## Human

tu jest paleta kolorów + ten złoty co już mamy. Skonsultuj ze mną treści tekstowe, bo website musi być absolutnym GOATem, ma wyglądać premium, ale jednocześnie nie przeskalowane, poważny MedEdTech. Zamiast plusików w FAQ - te strzałki w dół żeby rozwinac. Czcionka nasza, DM Serif Display nagłówki i ważne, DM Sans treść

[attachment: Zrzut ekranu 2026-03-29 o 00.16.51.png]

## Assistant

Okej, zanim cokolwiek koduję — dogadajmy copy i strategię komunikacji. Bo to jest najważniejsze. Strona może mieć najpiękniejsze animacje świata, ale jeśli tekst nie trafi do studenta w 3 sekundy — odpada.

Paleta jest spoko — widzę że idziesz w deep teal/forest spectrum zamiast czystej zieleni. Daje to bardziej medyczny, poważny vibe niż jasna zieleń. #002A27 jako tło główne, #274E34 i #003932 jako akcenty, #367368 jako lighter accent, #1E3F44 i #1F4F5A na karty i surface'y. Plus gold #C9A84C na highlighty. Czcionki: DM Serif Display + DM Sans — wracamy do nich, jasne.

Teraz treści — sekcja po sekcji, powiedz mi co zostawiamy, co zmieniamy:

**HERO:**

Aktualnie mam: "Zdaj sesję. *Za pierwszym razem.*" — to jest mocne, ale może być za casualowe jak chcesz poważny MedEdTech. Alternatywy do rozważenia:

→ "Zdaj sesję. *Za pierwszym razem.*" (obecne — bezpośrednie, emocjonalne)
→ "Adaptacyjna platforma do nauki medycyny." (poważniejsze, bardziej B2B/SaaS)
→ "Od pierwszego roku do LDEK." (roadmap w jednym zdaniu)

Subheadline aktualnie: "Adaptacyjna platforma do nauki dla studentów medycyny i stomatologii. Pytania egzaminacyjne, wyjaśnienia AI, gamifikacja — wszystko w jednym miejscu."

Badge nad headlinem: "Sesja czerwcowa 2026" — zostawiamy? Czy wolisz coś innego?

**METRYKI w hero** — 444+, 99.2%, 790k+, 2500+ — ok? Czy któreś chcesz zmienić/zaktualizować?

**SEKCJA KURSÓW** — "Od pierwszego roku do egzaminu." jako heading — trzymamy?

**FEATURES** — "Nauka, która się dostosowuje." + "Silnik ANTARES AI analizuje Twoje odpowiedzi..." — zostawiamy ANTARES jako public-facing nazwę? Czy wolisz po prostu "AI"?

**SHOWCASE** — "Zbudowane przez studenta. Dla studentów." — to jest trochę startup-pitchowe. Zostawiamy to czy wolisz coś bardziej product-focused?

**FINAL CTA** — "Sesja nie czeka. *Ty też nie powinieneś.*" — zostaje?

**Claude showed a window (ask_user_input_v0)**

```json
{
  "questions": [
    {
      "type": "single_select",
      "options": [
        "Zdaj sesję. Za pierwszym razem. (bezpośredni, emocjonalny)",
        "Od pierwszego roku do LDEK. (roadmap)",
        "Adaptacyjna platforma do nauki medycyny. (poważny SaaS)",
        "Mam własny pomysł — napiszę"
      ],
      "question": "Ton headline'a hero — który kierunek?"
    },
    {
      "type": "single_select",
      "options": [
        "Hero + Kursy + Features + Showcase + FAQ + CTA (wszystko jak jest)",
        "Hero + Kursy + Features + FAQ + CTA (bez showcase z fotką)",
        "Hero + Kursy + FAQ + CTA (minimalistycznie)",
        "Mam inny pomysł na layout"
      ],
      "question": "Które sekcje zostają na stronie?"
    },
    {
      "type": "single_select",
      "options": [
        "Tak — brzmi profesjonalnie, zostawiamy",
        "Nie — piszemy po prostu 'AI' bez nazwy",
        "Nie jestem pewien"
      ],
      "question": "ANTARES jako nazwa silnika AI — pokazujemy publicznie?"
    }
  ]
}
```

Jak odpowiesz na te trzy, to jeszcze dopytuję o szczegóły copy i lecę budować finalną wersję z Twoją paletą.

## Human

[User dismissed — do not proceed, wait for next instruction]

## Assistant



## Human

Hm... Hasło 

Tam gdzie są te boxy ze nauka się dostosowuje - zmien na flat ikony wygladajace premium, nie na emotki. 99,2% - wyjeb biochemię, napisz że zdawalność z kursem

Wyjeb badge sesja czerwocowa 2026 xD

Zanim ruszysz - nie podoba mi się napis na hero. Wymyślmy coś. Cel - troche emocjonalne, troche patetyczne, ale nie za bardzo, takie, ktore student medycyny zrozumie, a jednoczesnie nie bedzie go cringowac i da mu odrobine produktu premiujm

## Assistant

Ok, headline to fundament — poświęćmy temu chwilę. Dorzucam propozycje, pogadajmy:

**Kierunek "pewność siebie / empowerment":**
→ *Przygotowany znaczy pewny.*
→ *Wchodzisz na salę egzaminacyjną. Wiesz.*
→ *Na egzaminie liczy się pewność. My ją dajemy.*

**Kierunek "droga / proces":**
→ *Każde pytanie przybliża Cię do celu.*
→ *Twoja droga do dyplomu. Krok po kroku.*

**Kierunek "mądrzej, nie więcej":**
→ *Ucz się tak, jak zapamiętujesz.*
→ *Nie więcej. Mądrzej.*

**Kierunek "medycyna + emocja":**
→ *Zanim staniesz przed pacjentem — stań przed pytaniem.*
→ *Bo medycyna zaczyna się od pytań.*

**Kierunek "urgency, ale elegancko":**
→ *Na sesji nie ma drugiej szansy.*
→ *Sesja nie pyta, czy jesteś gotowy.*

Moim faworytem jest **"Zanim staniesz przed pacjentem — stań przed pytaniem."** — łączy aspirację (będziesz lekarzem/dentystą) z produktem (pytania egzaminacyjne), jest premium ale nie cringe, i student medycyny od razu czuje że to jest "dla niego". Drugi headline (italic gold) mógłby być wtedy np. *"My Cię do tego przygotujemy."* albo *"Przygotuj się z nami."*

Ale to Twoja strona — co Ci gra? Możesz też miksować fragmenty albo rzucić swój pomysł, a ja dopoleruję.

## Human

Bierzemy na razie Każde pytanie przybliża Cię do celu.. Jest jeszcze takie zdjecie z tymi fartuchami co tam wiszą - naloz na nie gradient pozniej zeby pasował do wszystkiego. Do dzieła wuja

## Assistant

**Claude created `index.html`**

```html
<!DOCTYPE html>
<html lang="pl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Kurs na LDEK — Od pierwszego roku do egzaminu</title>
<meta name="description" content="Adaptacyjna platforma do nauki dla studentów medycyny i stomatologii. Zdaj egzamin za pierwszym razem.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=DM+Serif+Display:ital@0;1&display=swap" rel="stylesheet">
<style>
/* ═══════════════════════════════════════
   PALETTE & RESET
   ═══════════════════════════════════════ */
:root {
  /* Brand palette */
  --olive: #274E34;
  --teal: #003932;
  --teal-deep: #002A27;
  --slate: #1E3F44;
  --slate-mid: #1F4F5A;
  --sage: #367368;
  --gold: #C9A84C;
  --gold-light: #E4CA72;
  --gold-glow: #C9A84C25;

  /* Functional */
  --bg: #011210;
  --bg-card: #041E1A;
  --bg-card-hover: #072822;
  --bg-surface: #021815;
  --text: #E2EDE8;
  --text-sec: #8BABA0;
  --text-muted: #4A7268;
  --border: #0F2E28;
  --border-hover: #1A4038;

  --radius: 14px;
  --radius-lg: 20px;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
}

*, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
html { scroll-behavior: smooth; }

body {
  font-family: 'DM Sans', sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Grain */
body::after {
  content: '';
  position: fixed;
  inset: 0;
  opacity: 0.02;
  background: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  pointer-events: none;
  z-index: 10000;
}

::selection { background: var(--teal); color: white; }
a { color: inherit; text-decoration: none; }

/* ═══════════════════════════════════════
   AMBIENT
   ═══════════════════════════════════════ */
.orb {
  position: fixed;
  border-radius: 50%;
  filter: blur(130px);
  pointer-events: none;
  z-index: 0;
}
.orb-1 {
  width: 600px; height: 600px;
  top: -180px; right: -80px;
  background: radial-gradient(circle, rgba(0,57,50,0.35) 0%, transparent 70%);
  animation: orbDrift 22s ease-in-out infinite;
}
.orb-2 {
  width: 450px; height: 450px;
  bottom: 25%; left: -120px;
  background: radial-gradient(circle, var(--gold-glow) 0%, transparent 70%);
  animation: orbDrift 28s ease-in-out infinite reverse;
}
@keyframes orbDrift {
  0%, 100% { transform: translate(0,0) scale(1); }
  33% { transform: translate(25px,-35px) scale(1.04); }
  66% { transform: translate(-18px,28px) scale(0.96); }
}

/* ═══════════════════════════════════════
   NAV
   ═══════════════════════════════════════ */
.nav {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 1000;
  padding: 0 2rem;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: all 0.5s var(--ease);
}
.nav.scrolled {
  background: rgba(1,18,16,0.88);
  backdrop-filter: blur(24px) saturate(1.3);
  -webkit-backdrop-filter: blur(24px) saturate(1.3);
  border-bottom: 1px solid var(--border);
}

.nav-logo {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  z-index: 10;
}
.nav-logo-mark {
  width: 36px; height: 36px;
  background: linear-gradient(135deg, var(--teal), var(--sage));
  border-radius: 10px;
  display: grid;
  place-items: center;
  transition: transform 0.3s var(--ease);
}
.nav-logo-mark svg { width: 18px; height: 18px; }
.nav-logo:hover .nav-logo-mark { transform: rotate(-6deg) scale(1.06); }
.nav-logo-text {
  font-family: 'DM Serif Display', serif;
  font-size: 1.15rem;
  letter-spacing: -0.01em;
}
.nav-logo-text span { color: var(--gold); }

.nav-links {
  display: flex;
  gap: 2.5rem;
  list-style: none;
  z-index: 10;
}
.nav-links a {
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--text-sec);
  letter-spacing: 0.01em;
  transition: color 0.3s;
  position: relative;
}
.nav-links a::after {
  content: '';
  position: absolute;
  bottom: -4px; left: 0;
  width: 0; height: 1.5px;
  background: var(--sage);
  transition: width 0.3s var(--ease);
}
.nav-links a:hover { color: var(--text); }
.nav-links a:hover::after { width: 100%; }

.nav-cta {
  padding: 0.5rem 1.35rem;
  background: var(--teal);
  border: 1px solid rgba(54,115,104,0.3);
  border-radius: 100px;
  color: var(--text);
  font-family: 'DM Sans', sans-serif;
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s var(--ease);
  z-index: 10;
}
.nav-cta:hover {
  background: var(--sage);
  border-color: var(--sage);
  transform: translateY(-1px);
  box-shadow: 0 6px 24px rgba(0,57,50,0.3);
}

.nav-mob {
  display: none;
  background: none; border: none;
  color: var(--text);
  font-size: 1.4rem;
  cursor: pointer;
  z-index: 10;
}

/* ═══════════════════════════════════════
   HERO
   ═══════════════════════════════════════ */
.hero {
  position: relative;
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  inset: 0;
}
.hero-bg img {
  width: 100%; height: 100%;
  object-fit: cover;
  object-position: 25% center;
  opacity: 0;
  transform: scale(1.06);
  animation: heroReveal 2.2s var(--ease) 0.2s forwards;
}
@keyframes heroReveal {
  to { opacity: 0.14; transform: scale(1); }
}
.hero-bg::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, var(--bg) 0%, transparent 30%),
    linear-gradient(180deg, transparent 55%, var(--bg) 100%),
    linear-gradient(90deg, var(--bg) 0%, rgba(1,18,16,0.6) 55%, transparent 100%);
}

/* Particles */
.hero-particles { position: absolute; inset: 0; overflow: hidden; }
.particle {
  position: absolute;
  width: 2px; height: 2px;
  background: var(--sage);
  border-radius: 50%;
  opacity: 0;
  animation: pUp linear infinite;
}
@keyframes pUp {
  0% { opacity: 0; transform: translateY(100vh) scale(0); }
  10% { opacity: 0.4; }
  90% { opacity: 0.4; }
  100% { opacity: 0; transform: translateY(-10vh) scale(1); }
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 1200px;
  margin: 0 auto;
  padding: 9rem 2rem 5rem;
  width: 100%;
}

.hero h1 {
  font-family: 'DM Serif Display', serif;
  font-weight: 400;
  font-size: clamp(2.8rem, 6.5vw, 5rem);
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin-bottom: 1.75rem;
}
.hero-line { display: block; overflow: hidden; }
.hero-line-inner {
  display: block;
  opacity: 0;
  transform: translateY(110%);
  animation: lineIn 1s var(--ease) forwards;
}
.hero-line:nth-child(1) .hero-line-inner { animation-delay: 0.6s; }
.hero-line:nth-child(2) .hero-line-inner { animation-delay: 0.78s; }
@keyframes lineIn { to { opacity: 1; transform: translateY(0); } }

.hero h1 em {
  font-style: italic;
  color: var(--gold);
  position: relative;
}
.hero h1 em::after {
  content: '';
  position: absolute;
  bottom: 2px; left: 0;
  width: 0; height: 2px;
  background: linear-gradient(90deg, var(--gold), transparent);
  animation: ulDraw 1.4s var(--ease) 1.5s forwards;
}
@keyframes ulDraw { to { width: 100%; } }

.hero-sub {
  font-size: clamp(0.95rem, 1.6vw, 1.15rem);
  color: var(--text-sec);
  max-width: 500px;
  line-height: 1.8;
  font-weight: 400;
  margin-bottom: 2.5rem;
  opacity: 0;
  transform: translateY(20px);
  animation: su 0.8s var(--ease) 1.1s forwards;
}

.hero-btns {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 5rem;
  opacity: 0;
  transform: translateY(20px);
  animation: su 0.8s var(--ease) 1.3s forwards;
}
@keyframes su { to { opacity: 1; transform: translateY(0); } }

.btn {
  padding: 0.9rem 2rem;
  border-radius: 100px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.92rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.4s var(--ease);
  border: none;
  position: relative;
  overflow: hidden;
}
.btn-p {
  background: linear-gradient(135deg, var(--teal), var(--sage));
  color: white;
  box-shadow: 0 4px 20px rgba(0,57,50,0.25), inset 0 1px 0 rgba(255,255,255,0.08);
}
.btn-p::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, var(--sage), #45897b);
  opacity: 0;
  transition: opacity 0.4s;
}
.btn-p:hover::before { opacity: 1; }
.btn-p:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 40px rgba(0,57,50,0.35), inset 0 1px 0 rgba(255,255,255,0.1);
}
.btn-p span { position: relative; z-index: 1; }

.btn-g {
  background: transparent;
  color: var(--text);
  border: 1px solid var(--border-hover);
}
.btn-g:hover {
  border-color: var(--text-muted);
  background: rgba(255,255,255,0.02);
  transform: translateY(-2px);
}

/* Hero stats */
.hero-stats {
  display: flex;
  gap: 3.5rem;
  opacity: 0;
  transform: translateY(20px);
  animation: su 0.8s var(--ease) 1.5s forwards;
}
.hero-stat { position: relative; }
.hero-stat::before {
  content: '';
  position: absolute;
  top: 6px; left: -1.75rem;
  width: 1px; height: 36px;
  background: var(--border);
}
.hero-stat:first-child::before { display: none; }
.hero-stat-val {
  font-family: 'DM Serif Display', serif;
  font-size: 2rem;
  color: var(--gold);
  letter-spacing: -0.03em;
  line-height: 1.2;
}
.hero-stat-lbl {
  font-size: 0.72rem;
  font-weight: 500;
  color: var(--text-muted);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  margin-top: 0.1rem;
}

/* ═══════════════════════════════════════
   COMMON
   ═══════════════════════════════════════ */
.section {
  padding: 7rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}
.section-ov {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--sage);
  margin-bottom: 0.75rem;
}
.section-h {
  font-family: 'DM Serif Display', serif;
  font-size: clamp(1.9rem, 3.8vw, 2.8rem);
  font-weight: 400;
  letter-spacing: -0.025em;
  line-height: 1.15;
  margin-bottom: 1rem;
}
.section-p {
  color: var(--text-sec);
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.75;
  max-width: 520px;
  margin-bottom: 3.5rem;
}
.divider {
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--border), transparent);
  max-width: 1200px;
  margin: 0 auto;
}

/* Scroll reveal */
.sr {
  opacity: 0;
  transform: translateY(36px);
  transition: opacity 0.85s var(--ease-out), transform 0.85s var(--ease);
}
.sr.vis { opacity: 1; transform: translateY(0); }
.sr-d1{transition-delay:.06s} .sr-d2{transition-delay:.12s} .sr-d3{transition-delay:.18s}
.sr-d4{transition-delay:.24s} .sr-d5{transition-delay:.30s} .sr-d6{transition-delay:.36s}

/* ═══════════════════════════════════════
   COURSES
   ═══════════════════════════════════════ */
#kierunki { scroll-margin-top: 5rem; }

.path-tabs { display: flex; gap: 1rem; margin-bottom: 3rem; }
.path-tab {
  flex: 1;
  max-width: 340px;
  padding: 1.6rem 1.75rem;
  background: var(--bg-card);
  border: 1.5px solid var(--border);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all 0.4s var(--ease);
  position: relative;
  overflow: hidden;
}
.path-tab::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(0,57,50,0.08), transparent);
  opacity: 0;
  transition: opacity 0.4s;
}
.path-tab:hover { border-color: var(--border-hover); }
.path-tab:hover::before { opacity: 1; }
.path-tab.active {
  border-color: var(--teal);
  box-shadow: 0 0 0 1px var(--teal), 0 8px 36px rgba(0,57,50,0.2);
}
.path-tab.active::before { opacity: 1; }

.path-tab-icon {
  width: 40px; height: 40px;
  border-radius: 10px;
  background: rgba(0,57,50,0.15);
  border: 1px solid var(--border);
  display: grid;
  place-items: center;
  margin-bottom: 0.75rem;
  position: relative; z-index: 1;
}
.path-tab-icon svg { width: 20px; height: 20px; stroke: var(--sage); }
.path-tab-name {
  font-family: 'DM Serif Display', serif;
  font-size: 1.3rem;
  margin-bottom: 0.2rem;
  position: relative; z-index: 1;
}
.path-tab-sub {
  font-size: 0.8rem;
  color: var(--text-muted);
  position: relative; z-index: 1;
}

/* Course panels & cards */
.cp { display: none; }
.cp.active { display: block; animation: cpIn 0.5s var(--ease); }
@keyframes cpIn { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }

.cl {
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: 1.25rem;
  margin-top: 2.5rem;
}
.cl:first-child { margin-top: 0; }

.cg {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.15rem;
}
.cc {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.85rem;
  transition: all 0.4s var(--ease);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.cc::after {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 2.5px;
  background: linear-gradient(90deg, var(--teal), var(--sage));
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.5s var(--ease);
}
.cc:hover {
  border-color: var(--border-hover);
  background: var(--bg-card-hover);
  transform: translateY(-3px);
  box-shadow: 0 16px 50px rgba(0,0,0,0.3), 0 0 30px rgba(0,57,50,0.08);
}
.cc:hover::after { transform: scaleX(1); }

.cc-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.15rem; }
.cc h3 { font-family: 'DM Serif Display', serif; font-size: 1.4rem; font-weight: 400; }
.cb {
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 0.25rem 0.65rem;
  border-radius: 100px;
  white-space: nowrap;
}
.cb-g { background: rgba(54,115,104,0.12); color: var(--sage); border: 1px solid rgba(54,115,104,0.2); }
.cb-y { background: rgba(201,168,76,0.08); color: var(--gold); border: 1px solid rgba(201,168,76,0.15); }
.cb-s { background: linear-gradient(135deg, rgba(201,168,76,0.12), rgba(201,168,76,0.04)); color: var(--gold-light); border: 1px solid rgba(201,168,76,0.2); }

.cc-sub { list-style: none; flex-grow: 1; margin-bottom: 1.4rem; }
.cc-sub li {
  font-size: 0.86rem;
  color: var(--text-sec);
  padding: 0.32rem 0;
  display: flex;
  align-items: center;
  gap: 0.55rem;
}
.cc-sub li::before {
  content: '';
  width: 4px; height: 4px;
  border-radius: 50%;
  background: var(--sage);
  flex-shrink: 0;
}
.cc-sub li.dim { color: var(--text-muted); font-style: italic; }
.cc-sub li.dim::before { background: var(--text-muted); }

.cc-bot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1.15rem;
  border-top: 1px solid var(--border);
  margin-top: auto;
}
.cc-pr { font-weight: 700; font-size: 1.1rem; }
.cc-pp { font-size: 0.7rem; color: var(--text-muted); }
.cc-btn {
  padding: 0.55rem 1.3rem;
  background: var(--teal);
  color: white;
  border: none;
  border-radius: 100px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s var(--ease);
}
.cc-btn:hover { background: var(--sage); transform: translateY(-1px); box-shadow: 0 6px 20px rgba(0,57,50,0.2); }
.cc-btn.off { background: var(--border); color: var(--text-muted); cursor: default; pointer-events: none; }

/* ═══════════════════════════════════════
   FEATURES — SVG flat icons
   ═══════════════════════════════════════ */
.fg { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.15rem; }
.fc {
  padding: 2.15rem;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  transition: all 0.4s var(--ease);
}
.fc:hover {
  border-color: var(--border-hover);
  transform: translateY(-3px);
  box-shadow: 0 14px 44px rgba(0,0,0,0.2);
}

.fc-ic {
  width: 46px; height: 46px;
  background: rgba(0,57,50,0.1);
  border: 1px solid var(--border);
  border-radius: 12px;
  display: grid;
  place-items: center;
  margin-bottom: 1.15rem;
  transition: all 0.4s var(--ease);
}
.fc-ic svg { width: 22px; height: 22px; stroke: var(--sage); fill: none; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.fc:hover .fc-ic { background: rgba(0,57,50,0.18); border-color: var(--teal); transform: scale(1.05); }
.fc:hover .fc-ic svg { stroke: var(--gold); }

.fc h3 { font-family: 'DM Serif Display', serif; font-size: 1rem; font-weight: 400; margin-bottom: 0.45rem; }
.fc p { font-size: 0.86rem; color: var(--text-sec); line-height: 1.65; }

/* ═══════════════════════════════════════
   SHOWCASE
   ═══════════════════════════════════════ */
.showcase { padding: 7rem 2rem; max-width: 1200px; margin: 0 auto; position: relative; z-index: 1; }
.showcase-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; align-items: center; }

.showcase-vis {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
}
.showcase-vis img { width: 100%; display: block; transition: transform 6s var(--ease-out); }
.showcase-vis:hover img { transform: scale(1.03); }
/* Gradient overlay on scrubs photo */
.showcase-vis::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(160deg,
    rgba(0,42,39,0.6) 0%,
    rgba(30,63,68,0.4) 40%,
    rgba(1,18,16,0.85) 100%
  );
  pointer-events: none;
}
.showcase-vis::before {
  content: '';
  position: absolute;
  inset: -1px;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border);
  z-index: 3;
  pointer-events: none;
}

.showcase-txt h2 {
  font-family: 'DM Serif Display', serif;
  font-size: clamp(1.7rem, 3.2vw, 2.35rem);
  font-weight: 400;
  letter-spacing: -0.02em;
  line-height: 1.2;
  margin-bottom: 1.15rem;
}
.showcase-txt p { color: var(--text-sec); font-size: 1rem; line-height: 1.75; margin-bottom: 2rem; }

.ck-list { list-style: none; margin-bottom: 2.5rem; display: flex; flex-direction: column; gap: 0.8rem; }
.ck-list li { display: flex; align-items: center; gap: 0.7rem; font-size: 0.9rem; color: var(--text-sec); }
.ck-mark {
  width: 20px; height: 20px;
  background: rgba(0,57,50,0.15);
  border: 1px solid var(--teal);
  border-radius: 50%;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.ck-mark svg { width: 10px; height: 10px; stroke: var(--sage); fill: none; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }

/* ═══════════════════════════════════════
   FAQ — chevron arrows
   ═══════════════════════════════════════ */
.faq-list { max-width: 700px; }
.faq-item { border-bottom: 1px solid var(--border); }
.faq-q {
  width: 100%;
  padding: 1.4rem 0;
  background: none; border: none;
  color: var(--text);
  font-family: 'DM Sans', sans-serif;
  font-size: 1rem;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  transition: color 0.3s;
}
.faq-q:hover { color: var(--gold); }

.faq-chevron {
  width: 20px; height: 20px;
  flex-shrink: 0;
  transition: transform 0.4s var(--ease);
}
.faq-chevron svg { width: 20px; height: 20px; stroke: var(--text-muted); fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.faq-item.open .faq-chevron { transform: rotate(180deg); }
.faq-item.open .faq-chevron svg { stroke: var(--sage); }

.faq-a { max-height: 0; overflow: hidden; transition: max-height 0.5s var(--ease); }
.faq-ai { padding-bottom: 1.4rem; font-size: 0.9rem; color: var(--text-sec); line-height: 1.7; }
.faq-item.open .faq-a { max-height: 250px; }

/* ═══════════════════════════════════════
   FINAL CTA
   ═══════════════════════════════════════ */
.final-cta {
  text-align: center;
  padding: 8rem 2rem;
  position: relative;
  z-index: 1;
}
.final-cta::before {
  content: '';
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%,-50%);
  width: 650px; height: 450px;
  background: radial-gradient(ellipse, rgba(0,57,50,0.15) 0%, transparent 65%);
  pointer-events: none;
}
.final-cta h2 {
  font-family: 'DM Serif Display', serif;
  font-size: clamp(2rem, 4.5vw, 3.2rem);
  font-weight: 400;
  line-height: 1.15;
  margin-bottom: 1.15rem;
  position: relative;
}
.final-cta h2 em { color: var(--gold); font-style: italic; }
.final-cta p { color: var(--text-sec); font-size: 1.05rem; margin-bottom: 2.5rem; position: relative; }

/* ═══════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════ */
.footer { padding: 2.5rem 2rem; border-top: 1px solid var(--border); position: relative; z-index: 1; }
.footer-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}
.footer-brand { font-family: 'DM Serif Display', serif; font-size: 0.9rem; color: var(--text-muted); }
.footer-brand span { color: var(--gold); opacity: 0.5; }
.footer-links { display: flex; gap: 2rem; list-style: none; }
.footer-links a { font-size: 0.8rem; color: var(--text-muted); transition: color 0.3s; }
.footer-links a:hover { color: var(--text-sec); }
.footer-copy { font-size: 0.7rem; color: var(--text-muted); opacity: 0.5; }

/* ═══════════════════════════════════════
   RESPONSIVE
   ═══════════════════════════════════════ */
@media (max-width: 1024px) {
  .showcase-grid { grid-template-columns: 1fr; gap: 3rem; }
  .showcase-vis { order: -1; }
  .fg { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 768px) {
  .nav-links { display: none; }
  .nav-mob { display: block; }
  .hero-content { padding: 7rem 1.25rem 3rem; }
  .hero-stats { gap: 2rem; flex-wrap: wrap; }
  .hero-stat::before { display: none; }
  .hero-stat-val { font-size: 1.5rem; }
  .path-tabs { flex-direction: column; }
  .path-tab { max-width: 100%; }
  .fg { grid-template-columns: 1fr; }
  .section { padding: 5rem 1.25rem; }
  .showcase { padding: 5rem 1.25rem; }
  .footer-inner { flex-direction: column; text-align: center; gap: 1.25rem; }
  .cg { grid-template-columns: 1fr; }
}
@media (max-width: 480px) {
  .hero-btns { flex-direction: column; }
  .btn { width: 100%; text-align: center; justify-content: center; }
  .hero h1 { font-size: 2.4rem; }
  .cc { padding: 1.4rem; }
  .final-cta { padding: 5rem 1.25rem; }
}
</style>
</head>
<body>

<div class="orb orb-1"></div>
<div class="orb orb-2"></div>

<!-- NAV -->
<nav class="nav" id="nav">
  <a href="#" class="nav-logo">
    <div class="nav-logo-mark">
      <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2C8 2 6 5 6 9c0 3 1 5 2 6l-1 5h10l-1-5c1-1 2-3 2-6 0-4-2-7-6-7z"/><line x1="9" y1="22" x2="15" y2="22"/></svg>
    </div>
    <div class="nav-logo-text">Kurs na <span>LDEK</span></div>
  </a>
  <ul class="nav-links">
    <li><a href="#kierunki">Kursy</a></li>
    <li><a href="#features">Jak to działa</a></li>
    <li><a href="#faq">FAQ</a></li>
  </ul>
  <a href="#kierunki" class="nav-cta">Zacznij teraz</a>
  <button class="nav-mob" onclick="document.querySelector('.nav-links').classList.toggle('show')" aria-label="Menu">☰</button>
</nav>

<!-- HERO -->
<section class="hero">
  <div class="hero-bg"><img src="dental-chair.jpeg" alt="" loading="eager"></div>
  <div class="hero-particles" id="particles"></div>
  <div class="hero-content">
    <h1>
      <span class="hero-line"><span class="hero-line-inner">Każde pytanie przybliża</span></span>
      <span class="hero-line"><span class="hero-line-inner"><em>Cię do celu.</em></span></span>
    </h1>
    <p class="hero-sub">Adaptacyjna platforma do nauki dla studentów medycyny i stomatologii. Pytania egzaminacyjne, wyjaśnienia AI, gamifikacja — wszystko w jednym miejscu.</p>
    <div class="hero-btns">
      <a href="#kierunki" class="btn btn-p"><span>Wybierz swój kierunek →</span></a>
      <a href="#features" class="btn btn-g">Jak to działa?</a>
    </div>
    <div class="hero-stats">
      <div class="hero-stat"><div class="hero-stat-val">444+</div><div class="hero-stat-lbl">Aktywnych użytkowników</div></div>
      <div class="hero-stat"><div class="hero-stat-val">99.2%</div><div class="hero-stat-lbl">Zdawalność z kursem</div></div>
      <div class="hero-stat"><div class="hero-stat-val">790k+</div><div class="hero-stat-lbl">Rozwiązanych pytań</div></div>
      <div class="hero-stat"><div class="hero-stat-val">2 500+</div><div class="hero-stat-lbl">Pytań w bazie</div></div>
    </div>
  </div>
</section>

<!-- COURSES -->
<section class="section" id="kierunki">
  <div class="section-ov sr">Wybierz kierunek</div>
  <h2 class="section-h sr sr-d1">Od pierwszego roku<br>do egzaminu.</h2>
  <p class="section-p sr sr-d2">Wybierz kierunek i rok — platforma dopasuje pytania do Twojego poziomu i postępów.</p>

  <div class="path-tabs sr sr-d3">
    <div class="path-tab active" onclick="switchPath('stoma')">
      <div class="path-tab-icon"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2C8 2 6 5 6 9c0 3 1 5 2 6l-1 5h10l-1-5c1-1 2-3 2-6 0-4-2-7-6-7z"/><line x1="9" y1="22" x2="15" y2="22"/></svg></div>
      <div class="path-tab-name">Stomatologia</div>
      <div class="path-tab-sub">Rok 1–3 · OSCE · LDEK</div>
    </div>
    <div class="path-tab" onclick="switchPath('lek')">
      <div class="path-tab-icon"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.8 2.3A2 2 0 0 0 3 4.3v1.5a2 2 0 0 0 .8 1.6L12 14l8.2-6.6a2 2 0 0 0 .8-1.6V4.3a2 2 0 0 0-1.8-2H4.8z"/><path d="M12 14v8"/><path d="M8 18h8"/></svg></div>
      <div class="path-tab-name">Lekarski</div>
      <div class="path-tab-sub">Rok 1–3 · LEK</div>
    </div>
  </div>

  <!-- STOMA -->
  <div class="cp active" id="p-stoma">
    <div class="cl">Kurs na PNM — Podstawowe Nauki Medyczne</div>
    <div class="cg">
      <div class="cc"><div class="cc-top"><h3>Rok 1</h3><span class="cb cb-g">✓ Czerwiec</span></div><ul class="cc-sub"><li>Biologia</li><li>Biofizyka</li><li>Chemia</li><li class="dim">Anatomia — wkrótce</li><li class="dim">Histologia — wkrótce</li></ul><div class="cc-bot"><div><span class="cc-pr">49 zł</span><span class="cc-pp"> / mies.</span></div><button class="cc-btn">Kup dostęp</button></div></div>
      <div class="cc"><div class="cc-top"><h3>Rok 2</h3><span class="cb cb-g">✓ Czerwiec</span></div><ul class="cc-sub"><li>Biochemia</li><li>Fizjologia</li><li>Mikrobiologia</li></ul><div class="cc-bot"><div><span class="cc-pr">49 zł</span><span class="cc-pp"> / mies.</span></div><button class="cc-btn">Kup dostęp</button></div></div>
      <div class="cc"><div class="cc-top"><h3>Rok 3</h3><span class="cb cb-g">✓ Czerwiec</span></div><ul class="cc-sub"><li>Farmakologia</li><li>Patomorfologia</li><li>Chirurgia</li></ul><div class="cc-bot"><div><span class="cc-pr">49 zł</span><span class="cc-pp"> / mies.</span></div><button class="cc-btn">Kup dostęp</button></div></div>
    </div>
    <div class="cl">Kursy egzaminacyjne</div>
    <div class="cg">
      <div class="cc"><div class="cc-top"><h3>Kurs na OSCE</h3><span class="cb cb-y">Wkrótce</span></div><ul class="cc-sub"><li>Stacje kliniczne</li><li>Symulacje procedur</li><li>Komunikacja z pacjentem</li></ul><div class="cc-bot"><div><span class="cc-pr">99 zł</span><span class="cc-pp"> / mies.</span></div><button class="cc-btn off">Powiadom mnie</button></div></div>
      <div class="cc"><div class="cc-top"><h3>Kurs na LDEK</h3><span class="cb cb-s">★ Wrzesień 2026</span></div><ul class="cc-sub"><li>Pełny zakres LDEK</li><li>Baza pytań egzaminacyjnych</li><li>Adaptacyjny tryb nauki</li><li>Symulator egzaminu</li></ul><div class="cc-bot"><div><span class="cc-pr">249 zł</span><span class="cc-pp"> / mies.</span></div><button class="cc-btn off">Powiadom mnie</button></div></div>
    </div>
  </div>

  <!-- LEK -->
  <div class="cp" id="p-lek">
    <div class="cl">Kurs na PNM — Podstawowe Nauki Medyczne</div>
    <div class="cg">
      <div class="cc"><div class="cc-top"><h3>Rok 1</h3><span class="cb cb-g">✓ Czerwiec</span></div><ul class="cc-sub"><li>Biologia</li><li class="dim">Anatomia — wkrótce</li><li class="dim">Histologia — wkrótce</li></ul><div class="cc-bot"><div><span class="cc-pr">49 zł</span><span class="cc-pp"> / mies.</span></div><button class="cc-btn">Kup dostęp</button></div></div>
      <div class="cc"><div class="cc-top"><h3>Rok 2</h3><span class="cb cb-y">Wkrótce</span></div><ul class="cc-sub"><li>Biochemia</li><li>Fizjologia</li><li>Mikrobiologia</li></ul><div class="cc-bot"><div><span class="cc-pr">49 zł</span><span class="cc-pp"> / mies.</span></div><button class="cc-btn off">Powiadom mnie</button></div></div>
      <div class="cc"><div class="cc-top"><h3>Rok 3</h3><span class="cb cb-y">Wkrótce</span></div><ul class="cc-sub"><li>Farmakologia</li><li>Patomorfologia</li><li>Patofizjologia</li></ul><div class="cc-bot"><div><span class="cc-pr">49 zł</span><span class="cc-pp"> / mies.</span></div><button class="cc-btn off">Powiadom mnie</button></div></div>
    </div>
    <div class="cl">Kursy egzaminacyjne</div>
    <div class="cg">
      <div class="cc"><div class="cc-top"><h3>Kurs na LEK</h3><span class="cb cb-s">★ 2027</span></div><ul class="cc-sub"><li>Pełny zakres LEK</li><li>Baza pytań egzaminacyjnych</li><li>Adaptacyjny tryb nauki</li><li>Symulator egzaminu</li></ul><div class="cc-bot"><div><span class="cc-pr">249 zł</span><span class="cc-pp"> / mies.</span></div><button class="cc-btn off">Powiadom mnie</button></div></div>
    </div>
  </div>
</section>

<div class="divider"></div>

<!-- FEATURES -->
<section class="section" id="features">
  <div class="section-ov sr">Jak to działa</div>
  <h2 class="section-h sr sr-d1">Nauka, która się<br>dostosowuje.</h2>
  <p class="section-p sr sr-d2">Silnik ANTARES AI analizuje Twoje odpowiedzi i dobiera kolejne pytania — skupia się na tym, czego jeszcze nie umiesz.</p>
  <div class="fg">
    <div class="fc sr sr-d1">
      <div class="fc-ic"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg></div>
      <h3>Adaptacyjne pytania</h3>
      <p>Algorytm uczy się Twoich słabych stron i serwuje pytania tam, gdzie masz luki. Zero marnowania czasu na to, co już umiesz.</p>
    </div>
    <div class="fc sr sr-d2">
      <div class="fc-ic"><svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 1 7 7c0 3-2 5.5-4 7l-1 6H10l-1-6C7 14.5 5 12 5 9a7 7 0 0 1 7-7z"/><line x1="9" y1="22" x2="15" y2="22"/></svg></div>
      <h3>Wyjaśnienia AI</h3>
      <p>Każde pytanie ma wyjaśnienie od ANTARES — mechanizm, schemat, skojarzenie. Jak korepetycje, nie jak podręcznik.</p>
    </div>
    <div class="fc sr sr-d3">
      <div class="fc-ic"><svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></div>
      <h3>Gamifikacja i ranking</h3>
      <p>XP, poziomy, streak, ranking — rywalizuj ze znajomymi z roku. Nauka idzie lepiej, gdy ktoś depcze Ci po piętach.</p>
    </div>
    <div class="fc sr sr-d4">
      <div class="fc-ic"><svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-9-9"/><polyline points="22 4 12 12 9 9"/></svg></div>
      <h3>Śledzenie postępów</h3>
      <p>Radar chart kompetencji, progress bar na każdy przedmiot. Widzisz gdzie jesteś i ile Ci zostało.</p>
    </div>
    <div class="fc sr sr-d5">
      <div class="fc-ic"><svg viewBox="0 0 24 24"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12" y2="18.01"/></svg></div>
      <h3>Ucz się gdziekolwiek</h3>
      <p>Pełna responsywność — telefon, tablet, laptop. W tramwaju, między zajęciami, o 2 w nocy przed egzaminem.</p>
    </div>
    <div class="fc sr sr-d6">
      <div class="fc-ic"><svg viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg></div>
      <h3>Realne pytania egzaminacyjne</h3>
      <p>Pytania pisane pod realne egzaminy na Twoim kierunku. Nie losowe quizy — pytania, które pojawiają się na sesji.</p>
    </div>
  </div>
</section>

<div class="divider"></div>

<!-- SHOWCASE -->
<div class="showcase">
  <div class="showcase-grid">
    <div class="showcase-vis sr"><img src="scrubs.jpeg" alt="Student medycyny i stomatologii"></div>
    <div class="showcase-txt">
      <div class="section-ov sr">Dlaczego my</div>
      <h2 class="sr sr-d1">Zbudowane przez studenta.<br>Dla studentów.</h2>
      <p class="sr sr-d2">Kurs na LDEK nie powstał w korporacji. To platforma stworzona przez studenta stomatologii, który sam przeszedł przez sesje — wie co boli i co działa.</p>
      <ul class="ck-list sr sr-d3">
        <li><span class="ck-mark"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg></span>Prawie cały rocznik na SUM już korzysta</li>
        <li><span class="ck-mark"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg></span>Zdawalność z kursem wzrosła do 99.2%</li>
        <li><span class="ck-mark"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg></span>Break-even w pierwszym miesiącu</li>
        <li><span class="ck-mark"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg></span>Ponad 790 000 rozwiązanych pytań</li>
      </ul>
      <a href="#kierunki" class="btn btn-p sr sr-d4"><span>Zobacz kursy →</span></a>
    </div>
  </div>
</div>

<div class="divider"></div>

<!-- FAQ -->
<section class="section" id="faq">
  <div class="section-ov sr">FAQ</div>
  <h2 class="section-h sr sr-d1">Często zadawane pytania</h2>
  <p class="section-p sr sr-d2">Jeśli nie znajdziesz odpowiedzi — napisz do nas.</p>
  <div class="faq-list">
    <div class="faq-item sr"><button class="faq-q" onclick="toggleFaq(this)">Jak długo mam dostęp po zakupie?<span class="faq-chevron"><svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg></span></button><div class="faq-a"><div class="faq-ai">Dostęp jest aktywny tak długo, jak trwa Twoja subskrypcja. Możesz anulować w dowolnym momencie — dostęp zostanie utrzymany do końca opłaconego okresu.</div></div></div>
    <div class="faq-item sr sr-d1"><button class="faq-q" onclick="toggleFaq(this)">Czy pytania są dopasowane do mojej uczelni?<span class="faq-chevron"><svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg></span></button><div class="faq-a"><div class="faq-ai">Aktualnie baza pytań jest zbudowana pod egzaminy na Śląskim Uniwersytecie Medycznym w Zabrzu. Pracujemy nad rozszerzeniem na kolejne uczelnie — pytania pokrywają się tematycznie z programem większości uczelni medycznych w Polsce.</div></div></div>
    <div class="faq-item sr sr-d2"><button class="faq-q" onclick="toggleFaq(this)">Co to jest ANTARES AI?<span class="faq-chevron"><svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg></span></button><div class="faq-a"><div class="faq-ai">ANTARES to nasz silnik sztucznej inteligencji, który generuje rozbudowane wyjaśnienia do każdego pytania. Mechanizm, skojarzenie, schemat — wyjaśnione tak, żeby zapamiętać, a nie wykuć.</div></div></div>
    <div class="faq-item sr sr-d3"><button class="faq-q" onclick="toggleFaq(this)">Czy mogę korzystać na telefonie?<span class="faq-chevron"><svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg></span></button><div class="faq-a"><div class="faq-ai">Tak — platforma jest w pełni responsywna. Działa w przeglądarce na każdym urządzeniu, bez instalowania aplikacji.</div></div></div>
    <div class="faq-item sr sr-d4"><button class="faq-q" onclick="toggleFaq(this)">Jaka jest metoda płatności?<span class="faq-chevron"><svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg></span></button><div class="faq-a"><div class="faq-ai">Płatności obsługuje Stripe — akceptujemy karty (Visa, Mastercard), BLIK i Apple Pay. Bezpieczna, szyfrowana transakcja.</div></div></div>
    <div class="faq-item sr sr-d5"><button class="faq-q" onclick="toggleFaq(this)">Czy mogę przetestować za darmo?<span class="faq-chevron"><svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg></span></button><div class="faq-a"><div class="faq-ai">Tak — Rok 2 stomatologii (biochemia, fizjologia, mikrobiologia) jest dostępny w wersji darmowej. Przetestuj bez zobowiązań.</div></div></div>
  </div>
</section>

<!-- FINAL CTA -->
<section class="final-cta">
  <h2 class="sr">Sesja nie czeka.<br><em>Ty też nie powinieneś.</em></h2>
  <p class="sr sr-d1">Dołącz do 444+ studentów, którzy zdają za pierwszym razem.</p>
  <a href="#kierunki" class="btn btn-p sr sr-d2"><span>Zacznij teraz →</span></a>
</section>

<!-- FOOTER -->
<footer class="footer">
  <div class="footer-inner">
    <div class="footer-brand">Kurs na <span>LDEK</span> · by Zenit Labs</div>
    <ul class="footer-links"><li><a href="mailto:kontakt@kursnaldek.pl">Kontakt</a></li><li><a href="#">Regulamin</a></li><li><a href="#">Polityka prywatności</a></li></ul>
    <div class="footer-copy">© 2026 Zenit Labs Sp. z o.o.</div>
  </div>
</footer>

<script>
// Particles
!function(){for(var c=document.getElementById('particles'),i=0;i<25;i++){var p=document.createElement('div');p.className='particle';p.style.left=Math.random()*100+'%';p.style.animationDuration=(10+Math.random()*18)+'s';p.style.animationDelay=Math.random()*12+'s';p.style.width=p.style.height=(1+Math.random()*1.5)+'px';c.appendChild(p)}}();

// Nav scroll
var nav=document.getElementById('nav');
window.addEventListener('scroll',function(){nav.classList.toggle('scrolled',window.scrollY>50)},{passive:true});

// Path switch
function switchPath(p){
  document.querySelectorAll('.path-tab').forEach(function(t){t.classList.remove('active')});
  document.querySelectorAll('.cp').forEach(function(c){c.classList.remove('active')});
  if(p==='stoma'){document.querySelectorAll('.path-tab')[0].classList.add('active');document.getElementById('p-stoma').classList.add('active')}
  else{document.querySelectorAll('.path-tab')[1].classList.add('active');document.getElementById('p-lek').classList.add('active')}
}

// FAQ
function toggleFaq(b){
  var item=b.parentElement,was=item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(function(i){i.classList.remove('open')});
  if(!was)item.classList.add('open');
}

// Scroll reveal
var obs=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vis');obs.unobserve(e.target)}})},{threshold:0.08,rootMargin:'0px 0px -30px 0px'});
document.querySelectorAll('.sr').forEach(function(el){obs.observe(el)});

// Parallax
var ticking=false;
window.addEventListener('scroll',function(){if(!ticking){requestAnimationFrame(function(){var img=document.querySelector('.hero-bg img');if(img&&window.scrollY<window.innerHeight){img.style.transform='scale(1) translateY('+window.scrollY*0.25+'px)'}ticking=false});ticking=true}},{passive:true});
</script>
</body>
</html>

```

_[Claude used bash_tool]_

_[Claude used bash_tool]_

**Claude created `index.html`**

```html
placeholder
```

_[Claude used bash_tool]_

_[Claude used bash_tool]_

**Claude created `v3.html`**

```html
<!DOCTYPE html>
<html lang="pl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Kurs na LDEK</title>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=DM+Serif+Display:ital@0;1&display=swap" rel="stylesheet">
<style>
:root{--olive:#274E34;--teal:#003932;--teal-deep:#002A27;--slate:#1E3F44;--slate-mid:#1F4F5A;--sage:#367368;--gold:#C9A84C;--gold-light:#E4CA72;--gold-glow:#C9A84C25;--bg:#011210;--bg-card:#041E1A;--bg-card-h:#072822;--text:#E2EDE8;--text-s:#8BABA0;--text-m:#4A7268;--border:#0F2E28;--border-h:#1A4038;--r:14px;--rl:20px;--ease:cubic-bezier(.16,1,.3,1);--eo:cubic-bezier(0,0,.2,1)}
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box}html{scroll-behavior:smooth}
body{font-family:'DM Sans',sans-serif;background:var(--bg);color:var(--text);line-height:1.6;overflow-x:hidden;-webkit-font-smoothing:antialiased}
body::after{content:'';position:fixed;inset:0;opacity:.02;background:url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");pointer-events:none;z-index:10000}
::selection{background:var(--teal);color:#fff}a{color:inherit;text-decoration:none}

.orb{position:fixed;border-radius:50%;filter:blur(130px);pointer-events:none;z-index:0}
.o1{width:600px;height:600px;top:-180px;right:-80px;background:radial-gradient(circle,rgba(0,57,50,.35),transparent 70%);animation:od 22s ease-in-out infinite}
.o2{width:450px;height:450px;bottom:25%;left:-120px;background:radial-gradient(circle,var(--gold-glow),transparent 70%);animation:od 28s ease-in-out infinite reverse}
@keyframes od{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(25px,-35px) scale(1.04)}66%{transform:translate(-18px,28px) scale(.96)}}

.nav{position:fixed;top:0;left:0;right:0;z-index:1000;padding:0 2rem;height:70px;display:flex;align-items:center;justify-content:space-between;transition:all .5s var(--ease)}
.nav.scrolled{background:rgba(1,18,16,.88);backdrop-filter:blur(24px) saturate(1.3);-webkit-backdrop-filter:blur(24px) saturate(1.3);border-bottom:1px solid var(--border)}
.nav-logo{display:flex;align-items:center;gap:.6rem;z-index:10}
.nav-logo-mark{width:36px;height:36px;background:linear-gradient(135deg,var(--teal),var(--sage));border-radius:10px;display:grid;place-items:center;transition:transform .3s var(--ease)}
.nav-logo-mark svg{width:18px;height:18px}
.nav-logo:hover .nav-logo-mark{transform:rotate(-6deg) scale(1.06)}
.nav-logo-text{font-family:'DM Serif Display',serif;font-size:1.15rem;letter-spacing:-.01em}
.nav-logo-text span{color:var(--gold)}
.nav-links{display:flex;gap:2.5rem;list-style:none;z-index:10}
.nav-links a{font-size:.84rem;font-weight:500;color:var(--text-s);letter-spacing:.01em;transition:color .3s;position:relative}
.nav-links a::after{content:'';position:absolute;bottom:-4px;left:0;width:0;height:1.5px;background:var(--sage);transition:width .3s var(--ease)}
.nav-links a:hover{color:var(--text)}.nav-links a:hover::after{width:100%}
.nav-cta{padding:.5rem 1.35rem;background:var(--teal);border:1px solid rgba(54,115,104,.3);border-radius:100px;color:var(--text);font-family:'DM Sans',sans-serif;font-size:.84rem;font-weight:600;cursor:pointer;transition:all .3s var(--ease);z-index:10}
.nav-cta:hover{background:var(--sage);border-color:var(--sage);transform:translateY(-1px);box-shadow:0 6px 24px rgba(0,57,50,.3)}
.nav-mob{display:none;background:none;border:none;color:var(--text);font-size:1.4rem;cursor:pointer;z-index:10}

.hero{position:relative;min-height:100vh;min-height:100dvh;display:flex;align-items:center;overflow:hidden}
.hero-bg{position:absolute;inset:0}
.hero-bg img{width:100%;height:100%;object-fit:cover;object-position:25% center;opacity:0;transform:scale(1.06);animation:hr 2.2s var(--ease) .2s forwards}
@keyframes hr{to{opacity:.14;transform:scale(1)}}
.hero-bg::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,var(--bg) 0%,transparent 30%),linear-gradient(180deg,transparent 55%,var(--bg) 100%),linear-gradient(90deg,var(--bg) 0%,rgba(1,18,16,.6) 55%,transparent 100%)}
.hero-particles{position:absolute;inset:0;overflow:hidden}
.particle{position:absolute;width:2px;height:2px;background:var(--sage);border-radius:50%;opacity:0;animation:pu linear infinite}
@keyframes pu{0%{opacity:0;transform:translateY(100vh) scale(0)}10%{opacity:.4}90%{opacity:.4}100%{opacity:0;transform:translateY(-10vh) scale(1)}}
.hero-content{position:relative;z-index:2;max-width:1200px;margin:0 auto;padding:9rem 2rem 5rem;width:100%}
.hero h1{font-family:'DM Serif Display',serif;font-weight:400;font-size:clamp(2.8rem,6.5vw,5rem);line-height:1.1;letter-spacing:-.03em;margin-bottom:1.75rem}
.hl{display:block;overflow:hidden}
.hli{display:block;opacity:0;transform:translateY(110%);animation:li 1s var(--ease) forwards}
.hl:nth-child(1) .hli{animation-delay:.6s}.hl:nth-child(2) .hli{animation-delay:.78s}
@keyframes li{to{opacity:1;transform:translateY(0)}}
.hero h1 em{font-style:italic;color:var(--gold);position:relative}
.hero h1 em::after{content:'';position:absolute;bottom:2px;left:0;width:0;height:2px;background:linear-gradient(90deg,var(--gold),transparent);animation:ul 1.4s var(--ease) 1.5s forwards}
@keyframes ul{to{width:100%}}
.hero-sub{font-size:clamp(.95rem,1.6vw,1.15rem);color:var(--text-s);max-width:500px;line-height:1.8;margin-bottom:2.5rem;opacity:0;transform:translateY(20px);animation:su .8s var(--ease) 1.1s forwards}
.hero-btns{display:flex;gap:1rem;flex-wrap:wrap;margin-bottom:5rem;opacity:0;transform:translateY(20px);animation:su .8s var(--ease) 1.3s forwards}
@keyframes su{to{opacity:1;transform:translateY(0)}}
.btn{padding:.9rem 2rem;border-radius:100px;font-family:'DM Sans',sans-serif;font-size:.92rem;font-weight:600;cursor:pointer;transition:all .4s var(--ease);border:none;position:relative;overflow:hidden}
.btn-p{background:linear-gradient(135deg,var(--teal),var(--sage));color:#fff;box-shadow:0 4px 20px rgba(0,57,50,.25),inset 0 1px 0 rgba(255,255,255,.08)}
.btn-p::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,var(--sage),#45897b);opacity:0;transition:opacity .4s}
.btn-p:hover::before{opacity:1}.btn-p:hover{transform:translateY(-2px);box-shadow:0 10px 40px rgba(0,57,50,.35),inset 0 1px 0 rgba(255,255,255,.1)}
.btn-p span{position:relative;z-index:1}
.btn-g{background:transparent;color:var(--text);border:1px solid var(--border-h)}
.btn-g:hover{border-color:var(--text-m);background:rgba(255,255,255,.02);transform:translateY(-2px)}
.hero-stats{display:flex;gap:3.5rem;opacity:0;transform:translateY(20px);animation:su .8s var(--ease) 1.5s forwards}
.hs{position:relative}.hs::before{content:'';position:absolute;top:6px;left:-1.75rem;width:1px;height:36px;background:var(--border)}.hs:first-child::before{display:none}
.hsv{font-family:'DM Serif Display',serif;font-size:2rem;color:var(--gold);letter-spacing:-.03em;line-height:1.2}
.hsl{font-size:.72rem;font-weight:500;color:var(--text-m);letter-spacing:.04em;text-transform:uppercase;margin-top:.1rem}

.section{padding:7rem 2rem;max-width:1200px;margin:0 auto;position:relative;z-index:1}
.sov{font-size:.7rem;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--sage);margin-bottom:.75rem}
.sh{font-family:'DM Serif Display',serif;font-size:clamp(1.9rem,3.8vw,2.8rem);font-weight:400;letter-spacing:-.025em;line-height:1.15;margin-bottom:1rem}
.sp{color:var(--text-s);font-size:1rem;line-height:1.75;max-width:520px;margin-bottom:3.5rem}
.divider{height:1px;background:linear-gradient(90deg,transparent,var(--border),transparent);max-width:1200px;margin:0 auto}
.sr{opacity:0;transform:translateY(36px);transition:opacity .85s var(--eo),transform .85s var(--ease)}
.sr.vis{opacity:1;transform:translateY(0)}
.sr-d1{transition-delay:.06s}.sr-d2{transition-delay:.12s}.sr-d3{transition-delay:.18s}.sr-d4{transition-delay:.24s}.sr-d5{transition-delay:.3s}.sr-d6{transition-delay:.36s}

#kierunki{scroll-margin-top:5rem}
.pt{display:flex;gap:1rem;margin-bottom:3rem}
.ptab{flex:1;max-width:340px;padding:1.6rem 1.75rem;background:var(--bg-card);border:1.5px solid var(--border);border-radius:var(--rl);cursor:pointer;transition:all .4s var(--ease);position:relative;overflow:hidden}
.ptab::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(0,57,50,.08),transparent);opacity:0;transition:opacity .4s}
.ptab:hover{border-color:var(--border-h)}.ptab:hover::before{opacity:1}
.ptab.active{border-color:var(--teal);box-shadow:0 0 0 1px var(--teal),0 8px 36px rgba(0,57,50,.2)}.ptab.active::before{opacity:1}
.pti{width:40px;height:40px;border-radius:10px;background:rgba(0,57,50,.15);border:1px solid var(--border);display:grid;place-items:center;margin-bottom:.75rem;position:relative;z-index:1}
.pti svg{width:20px;height:20px;stroke:var(--sage);fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.ptn{font-family:'DM Serif Display',serif;font-size:1.3rem;margin-bottom:.2rem;position:relative;z-index:1}
.pts{font-size:.8rem;color:var(--text-m);position:relative;z-index:1}

.cp{display:none}.cp.active{display:block;animation:ci .5s var(--ease)}
@keyframes ci{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
.cl{font-size:.66rem;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--text-m);margin-bottom:1.25rem;margin-top:2.5rem}.cl:first-child{margin-top:0}
.cg{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1.15rem}
.cc{background:var(--bg-card);border:1px solid var(--border);border-radius:var(--r);padding:1.85rem;transition:all .4s var(--ease);position:relative;overflow:hidden;display:flex;flex-direction:column}
.cc::after{content:'';position:absolute;top:0;left:0;right:0;height:2.5px;background:linear-gradient(90deg,var(--teal),var(--sage));transform:scaleX(0);transform-origin:left;transition:transform .5s var(--ease)}
.cc:hover{border-color:var(--border-h);background:var(--bg-card-h);transform:translateY(-3px);box-shadow:0 16px 50px rgba(0,0,0,.3),0 0 30px rgba(0,57,50,.08)}.cc:hover::after{transform:scaleX(1)}
.cct{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:1.15rem}
.cc h3{font-family:'DM Serif Display',serif;font-size:1.4rem;font-weight:400}
.cb{font-size:.6rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding:.25rem .65rem;border-radius:100px;white-space:nowrap}
.cb-g{background:rgba(54,115,104,.12);color:var(--sage);border:1px solid rgba(54,115,104,.2)}
.cb-y{background:rgba(201,168,76,.08);color:var(--gold);border:1px solid rgba(201,168,76,.15)}
.cb-s{background:linear-gradient(135deg,rgba(201,168,76,.12),rgba(201,168,76,.04));color:var(--gold-light);border:1px solid rgba(201,168,76,.2)}
.ccs{list-style:none;flex-grow:1;margin-bottom:1.4rem}
.ccs li{font-size:.86rem;color:var(--text-s);padding:.32rem 0;display:flex;align-items:center;gap:.55rem}
.ccs li::before{content:'';width:4px;height:4px;border-radius:50%;background:var(--sage);flex-shrink:0}
.ccs li.dim{color:var(--text-m);font-style:italic}.ccs li.dim::before{background:var(--text-m)}
.ccb{display:flex;justify-content:space-between;align-items:center;padding-top:1.15rem;border-top:1px solid var(--border);margin-top:auto}
.ccp{font-weight:700;font-size:1.1rem}.ccpp{font-size:.7rem;color:var(--text-m)}
.ccbt{padding:.55rem 1.3rem;background:var(--teal);color:#fff;border:none;border-radius:100px;font-family:'DM Sans',sans-serif;font-size:.8rem;font-weight:600;cursor:pointer;transition:all .3s var(--ease)}
.ccbt:hover{background:var(--sage);transform:translateY(-1px);box-shadow:0 6px 20px rgba(0,57,50,.2)}
.ccbt.off{background:var(--border);color:var(--text-m);cursor:default;pointer-events:none}

.fg{display:grid;grid-template-columns:repeat(3,1fr);gap:1.15rem}
.fc{padding:2.15rem;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--r);transition:all .4s var(--ease)}
.fc:hover{border-color:var(--border-h);transform:translateY(-3px);box-shadow:0 14px 44px rgba(0,0,0,.2)}
.fci{width:46px;height:46px;background:rgba(0,57,50,.1);border:1px solid var(--border);border-radius:12px;display:grid;place-items:center;margin-bottom:1.15rem;transition:all .4s var(--ease)}
.fci svg{width:22px;height:22px;stroke:var(--sage);fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.fc:hover .fci{background:rgba(0,57,50,.18);border-color:var(--teal);transform:scale(1.05)}.fc:hover .fci svg{stroke:var(--gold)}
.fc h3{font-family:'DM Serif Display',serif;font-size:1rem;font-weight:400;margin-bottom:.45rem}
.fc p{font-size:.86rem;color:var(--text-s);line-height:1.65}

.showcase{padding:7rem 2rem;max-width:1200px;margin:0 auto;position:relative;z-index:1}
.sg{display:grid;grid-template-columns:1fr 1fr;gap:5rem;align-items:center}
.sv{position:relative;border-radius:var(--rl);overflow:hidden}
.sv img{width:100%;display:block;transition:transform 6s var(--eo)}.sv:hover img{transform:scale(1.03)}
.sv::after{content:'';position:absolute;inset:0;background:linear-gradient(160deg,rgba(0,42,39,.6) 0%,rgba(30,63,68,.4) 40%,rgba(1,18,16,.85) 100%);pointer-events:none}
.sv::before{content:'';position:absolute;inset:-1px;border-radius:var(--rl);border:1px solid var(--border);z-index:3;pointer-events:none}
.st h2{font-family:'DM Serif Display',serif;font-size:clamp(1.7rem,3.2vw,2.35rem);font-weight:400;letter-spacing:-.02em;line-height:1.2;margin-bottom:1.15rem}
.st p{color:var(--text-s);font-size:1rem;line-height:1.75;margin-bottom:2rem}
.ckl{list-style:none;margin-bottom:2.5rem;display:flex;flex-direction:column;gap:.8rem}
.ckl li{display:flex;align-items:center;gap:.7rem;font-size:.9rem;color:var(--text-s)}
.ckm{width:20px;height:20px;background:rgba(0,57,50,.15);border:1px solid var(--teal);border-radius:50%;display:grid;place-items:center;flex-shrink:0}
.ckm svg{width:10px;height:10px;stroke:var(--sage);fill:none;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}

.fl{max-width:700px}
.fi{border-bottom:1px solid var(--border)}
.fq{width:100%;padding:1.4rem 0;background:none;border:none;color:var(--text);font-family:'DM Sans',sans-serif;font-size:1rem;font-weight:500;text-align:left;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:1rem;transition:color .3s}
.fq:hover{color:var(--gold)}
.fchev{width:20px;height:20px;flex-shrink:0;transition:transform .4s var(--ease)}
.fchev svg{width:20px;height:20px;stroke:var(--text-m);fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.fi.open .fchev{transform:rotate(180deg)}.fi.open .fchev svg{stroke:var(--sage)}
.fa{max-height:0;overflow:hidden;transition:max-height .5s var(--ease)}
.fai{padding-bottom:1.4rem;font-size:.9rem;color:var(--text-s);line-height:1.7}
.fi.open .fa{max-height:250px}

.fcta{text-align:center;padding:8rem 2rem;position:relative;z-index:1}
.fcta::before{content:'';position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:650px;height:450px;background:radial-gradient(ellipse,rgba(0,57,50,.15),transparent 65%);pointer-events:none}
.fcta h2{font-family:'DM Serif Display',serif;font-size:clamp(2rem,4.5vw,3.2rem);font-weight:400;line-height:1.15;margin-bottom:1.15rem;position:relative}
.fcta h2 em{color:var(--gold);font-style:italic}
.fcta p{color:var(--text-s);font-size:1.05rem;margin-bottom:2.5rem;position:relative}

.footer{padding:2.5rem 2rem;border-top:1px solid var(--border);position:relative;z-index:1}
.footer-i{max-width:1200px;margin:0 auto;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem}
.footer-b{font-family:'DM Serif Display',serif;font-size:.9rem;color:var(--text-m)}.footer-b span{color:var(--gold);opacity:.5}
.footer-l{display:flex;gap:2rem;list-style:none}
.footer-l a{font-size:.8rem;color:var(--text-m);transition:color .3s}.footer-l a:hover{color:var(--text-s)}
.footer-c{font-size:.7rem;color:var(--text-m);opacity:.5}

@media(max-width:1024px){.sg{grid-template-columns:1fr;gap:3rem}.sv{order:-1}.fg{grid-template-columns:repeat(2,1fr)}}
@media(max-width:768px){.nav-links{display:none}.nav-mob{display:block}.hero-content{padding:7rem 1.25rem 3rem}.hero-stats{gap:2rem;flex-wrap:wrap}.hs::before{display:none}.hsv{font-size:1.5rem}.pt{flex-direction:column}.ptab{max-width:100%}.fg{grid-template-columns:1fr}.section{padding:5rem 1.25rem}.showcase{padding:5rem 1.25rem}.footer-i{flex-direction:column;text-align:center;gap:1.25rem}.cg{grid-template-columns:1fr}}
@media(max-width:480px){.hero-btns{flex-direction:column}.btn{width:100%;text-align:center;justify-content:center}.hero h1{font-size:2.4rem}.cc{padding:1.4rem}.fcta{padding:5rem 1.25rem}}
</style>
</head>
<body>
<div class="orb o1"></div><div class="orb o2"></div>

<nav class="nav" id="nav">
  <a href="#" class="nav-logo"><div class="nav-logo-mark"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2C8 2 6 5 6 9c0 3 1 5 2 6l-1 5h10l-1-5c1-1 2-3 2-6 0-4-2-7-6-7z"/><line x1="9" y1="22" x2="15" y2="22"/></svg></div><div class="nav-logo-text">Kurs na <span>LDEK</span></div></a>
  <ul class="nav-links"><li><a href="#kierunki">Kursy</a></li><li><a href="#features">Jak to działa</a></li><li><a href="#faq">FAQ</a></li></ul>
  <a href="#kierunki" class="nav-cta">Zacznij teraz</a>
  <button class="nav-mob" onclick="document.querySelector('.nav-links').classList.toggle('show')" aria-label="Menu">☰</button>
</nav>

<section class="hero">
  <div class="hero-bg"><img src="dental-chair.jpeg" alt="" loading="eager"></div>
  <div class="hero-particles" id="particles"></div>
  <div class="hero-content">
    <h1><span class="hl"><span class="hli">Każde pytanie przybliża</span></span><span class="hl"><span class="hli"><em>Cię do celu.</em></span></span></h1>
    <p class="hero-sub">Adaptacyjna platforma do nauki dla studentów medycyny i stomatologii. Pytania egzaminacyjne, wyjaśnienia AI, gamifikacja — wszystko w jednym miejscu.</p>
    <div class="hero-btns"><a href="#kierunki" class="btn btn-p"><span>Wybierz swój kierunek →</span></a><a href="#features" class="btn btn-g">Jak to działa?</a></div>
    <div class="hero-stats">
      <div class="hs"><div class="hsv">444+</div><div class="hsl">Aktywnych użytkowników</div></div>
      <div class="hs"><div class="hsv">99.2%</div><div class="hsl">Zdawalność z kursem</div></div>
      <div class="hs"><div class="hsv">790k+</div><div class="hsl">Rozwiązanych pytań</div></div>
      <div class="hs"><div class="hsv">2 500+</div><div class="hsl">Pytań w bazie</div></div>
    </div>
  </div>
</section>

<section class="section" id="kierunki">
  <div class="sov sr">Wybierz kierunek</div>
  <h2 class="sh sr sr-d1">Od pierwszego roku<br>do egzaminu.</h2>
  <p class="sp sr sr-d2">Wybierz kierunek i rok — platforma dopasuje pytania do Twojego poziomu i postępów.</p>
  <div class="pt sr sr-d3">
    <div class="ptab active" onclick="switchPath('stoma')"><div class="pti"><svg viewBox="0 0 24 24"><path d="M12 2C8 2 6 5 6 9c0 3 1 5 2 6l-1 5h10l-1-5c1-1 2-3 2-6 0-4-2-7-6-7z"/><line x1="9" y1="22" x2="15" y2="22"/></svg></div><div class="ptn">Stomatologia</div><div class="pts">Rok 1–3 · OSCE · LDEK</div></div>
    <div class="ptab" onclick="switchPath('lek')"><div class="pti"><svg viewBox="0 0 24 24"><path d="M4.8 2.3A2 2 0 0 0 3 4.3v1.5a2 2 0 0 0 .8 1.6L12 14l8.2-6.6a2 2 0 0 0 .8-1.6V4.3a2 2 0 0 0-1.8-2H4.8z"/><path d="M12 14v8"/><path d="M8 18h8"/></svg></div><div class="ptn">Lekarski</div><div class="pts">Rok 1–3 · LEK</div></div>
  </div>
  <div class="cp active" id="p-stoma">
    <div class="cl">Kurs na PNM — Podstawowe Nauki Medyczne</div>
    <div class="cg">
      <div class="cc"><div class="cct"><h3>Rok 1</h3><span class="cb cb-g">✓ Czerwiec</span></div><ul class="ccs"><li>Biologia</li><li>Biofizyka</li><li>Chemia</li><li class="dim">Anatomia — wkrótce</li><li class="dim">Histologia — wkrótce</li></ul><div class="ccb"><div><span class="ccp">49 zł</span><span class="ccpp"> / mies.</span></div><button class="ccbt">Kup dostęp</button></div></div>
      <div class="cc"><div class="cct"><h3>Rok 2</h3><span class="cb cb-g">✓ Czerwiec</span></div><ul class="ccs"><li>Biochemia</li><li>Fizjologia</li><li>Mikrobiologia</li></ul><div class="ccb"><div><span class="ccp">49 zł</span><span class="ccpp"> / mies.</span></div><button class="ccbt">Kup dostęp</button></div></div>
      <div class="cc"><div class="cct"><h3>Rok 3</h3><span class="cb cb-g">✓ Czerwiec</span></div><ul class="ccs"><li>Farmakologia</li><li>Patomorfologia</li><li>Chirurgia</li></ul><div class="ccb"><div><span class="ccp">49 zł</span><span class="ccpp"> / mies.</span></div><button class="ccbt">Kup dostęp</button></div></div>
    </div>
    <div class="cl">Kursy egzaminacyjne</div>
    <div class="cg">
      <div class="cc"><div class="cct"><h3>Kurs na OSCE</h3><span class="cb cb-y">Wkrótce</span></div><ul class="ccs"><li>Stacje kliniczne</li><li>Symulacje procedur</li><li>Komunikacja z pacjentem</li></ul><div class="ccb"><div><span class="ccp">99 zł</span><span class="ccpp"> / mies.</span></div><button class="ccbt off">Powiadom mnie</button></div></div>
      <div class="cc"><div class="cct"><h3>Kurs na LDEK</h3><span class="cb cb-s">★ Wrzesień 2026</span></div><ul class="ccs"><li>Pełny zakres LDEK</li><li>Baza pytań egzaminacyjnych</li><li>Adaptacyjny tryb nauki</li><li>Symulator egzaminu</li></ul><div class="ccb"><div><span class="ccp">249 zł</span><span class="ccpp"> / mies.</span></div><button class="ccbt off">Powiadom mnie</button></div></div>
    </div>
  </div>
  <div class="cp" id="p-lek">
    <div class="cl">Kurs na PNM — Podstawowe Nauki Medyczne</div>
    <div class="cg">
      <div class="cc"><div class="cct"><h3>Rok 1</h3><span class="cb cb-g">✓ Czerwiec</span></div><ul class="ccs"><li>Biologia</li><li class="dim">Anatomia — wkrótce</li><li class="dim">Histologia — wkrótce</li></ul><div class="ccb"><div><span class="ccp">49 zł</span><span class="ccpp"> / mies.</span></div><button class="ccbt">Kup dostęp</button></div></div>
      <div class="cc"><div class="cct"><h3>Rok 2</h3><span class="cb cb-y">Wkrótce</span></div><ul class="ccs"><li>Biochemia</li><li>Fizjologia</li><li>Mikrobiologia</li></ul><div class="ccb"><div><span class="ccp">49 zł</span><span class="ccpp"> / mies.</span></div><button class="ccbt off">Powiadom mnie</button></div></div>
      <div class="cc"><div class="cct"><h3>Rok 3</h3><span class="cb cb-y">Wkrótce</span></div><ul class="ccs"><li>Farmakologia</li><li>Patomorfologia</li><li>Patofizjologia</li></ul><div class="ccb"><div><span class="ccp">49 zł</span><span class="ccpp"> / mies.</span></div><button class="ccbt off">Powiadom mnie</button></div></div>
    </div>
    <div class="cl">Kursy egzaminacyjne</div>
    <div class="cg">
      <div class="cc"><div class="cct"><h3>Kurs na LEK</h3><span class="cb cb-s">★ 2027</span></div><ul class="ccs"><li>Pełny zakres LEK</li><li>Baza pytań egzaminacyjnych</li><li>Adaptacyjny tryb nauki</li><li>Symulator egzaminu</li></ul><div class="ccb"><div><span class="ccp">249 zł</span><span class="ccpp"> / mies.</span></div><button class="ccbt off">Powiadom mnie</button></div></div>
    </div>
  </div>
</section>

<div class="divider"></div>

<section class="section" id="features">
  <div class="sov sr">Jak to działa</div>
  <h2 class="sh sr sr-d1">Nauka, która się<br>dostosowuje.</h2>
  <p class="sp sr sr-d2">Silnik ANTARES AI analizuje Twoje odpowiedzi i dobiera kolejne pytania — skupia się na tym, czego jeszcze nie umiesz.</p>
  <div class="fg">
    <div class="fc sr sr-d1"><div class="fci"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg></div><h3>Adaptacyjne pytania</h3><p>Algorytm uczy się Twoich słabych stron i serwuje pytania tam, gdzie masz luki. Zero marnowania czasu na to, co już umiesz.</p></div>
    <div class="fc sr sr-d2"><div class="fci"><svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 1 7 7c0 3-2 5.5-4 7l-1 6H10l-1-6C7 14.5 5 12 5 9a7 7 0 0 1 7-7z"/><line x1="9" y1="22" x2="15" y2="22"/></svg></div><h3>Wyjaśnienia AI</h3><p>Każde pytanie ma wyjaśnienie od ANTARES — mechanizm, schemat, skojarzenie. Jak korepetycje, nie jak podręcznik.</p></div>
    <div class="fc sr sr-d3"><div class="fci"><svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></div><h3>Gamifikacja i ranking</h3><p>XP, poziomy, streak, ranking — rywalizuj ze znajomymi z roku. Nauka idzie lepiej, gdy ktoś depcze Ci po piętach.</p></div>
    <div class="fc sr sr-d4"><div class="fci"><svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-9-9"/><polyline points="22 4 12 12 9 9"/></svg></div><h3>Śledzenie postępów</h3><p>Radar chart kompetencji, progress bar na każdy przedmiot. Widzisz gdzie jesteś i ile Ci zostało.</p></div>
    <div class="fc sr sr-d5"><div class="fci"><svg viewBox="0 0 24 24"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12" y2="18.01"/></svg></div><h3>Ucz się gdziekolwiek</h3><p>Pełna responsywność — telefon, tablet, laptop. W tramwaju, między zajęciami, o 2 w nocy przed egzaminem.</p></div>
    <div class="fc sr sr-d6"><div class="fci"><svg viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg></div><h3>Realne pytania egzaminacyjne</h3><p>Pytania pisane pod realne egzaminy na Twoim kierunku. Nie losowe quizy — pytania, które pojawiają się na sesji.</p></div>
  </div>
</section>

<div class="divider"></div>

<div class="showcase">
  <div class="sg">
    <div class="sv sr"><img src="scrubs.jpeg" alt="Student medycyny i stomatologii"></div>
    <div class="st">
      <div class="sov sr">Dlaczego my</div>
      <h2 class="sr sr-d1">Zbudowane przez studenta.<br>Dla studentów.</h2>
      <p class="sr sr-d2">Kurs na LDEK nie powstał w korporacji. To platforma stworzona przez studenta stomatologii, który sam przeszedł przez sesje — wie co boli i co działa.</p>
      <ul class="ckl sr sr-d3">
        <li><span class="ckm"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg></span>Prawie cały rocznik na SUM już korzysta</li>
        <li><span class="ckm"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg></span>Zdawalność z kursem wzrosła do 99.2%</li>
        <li><span class="ckm"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg></span>Break-even w pierwszym miesiącu</li>
        <li><span class="ckm"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg></span>Ponad 790 000 rozwiązanych pytań</li>
      </ul>
      <a href="#kierunki" class="btn btn-p sr sr-d4"><span>Zobacz kursy →</span></a>
    </div>
  </div>
</div>

<div class="divider"></div>

<section class="section" id="faq">
  <div class="sov sr">FAQ</div>
  <h2 class="sh sr sr-d1">Często zadawane pytania</h2>
  <p class="sp sr sr-d2">Jeśli nie znajdziesz odpowiedzi — napisz do nas.</p>
  <div class="fl">
    <div class="fi sr"><button class="fq" onclick="toggleFaq(this)">Jak długo mam dostęp po zakupie?<span class="fchev"><svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg></span></button><div class="fa"><div class="fai">Dostęp jest aktywny tak długo, jak trwa Twoja subskrypcja. Możesz anulować w dowolnym momencie — dostęp zostanie utrzymany do końca opłaconego okresu.</div></div></div>
    <div class="fi sr sr-d1"><button class="fq" onclick="toggleFaq(this)">Czy pytania są dopasowane do mojej uczelni?<span class="fchev"><svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg></span></button><div class="fa"><div class="fai">Aktualnie baza pytań jest zbudowana pod egzaminy na Śląskim Uniwersytecie Medycznym w Zabrzu. Pracujemy nad rozszerzeniem na kolejne uczelnie — pytania pokrywają się tematycznie z programem większości uczelni medycznych w Polsce.</div></div></div>
    <div class="fi sr sr-d2"><button class="fq" onclick="toggleFaq(this)">Co to jest ANTARES AI?<span class="fchev"><svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg></span></button><div class="fa"><div class="fai">ANTARES to nasz silnik sztucznej inteligencji, który generuje rozbudowane wyjaśnienia do każdego pytania. Mechanizm, skojarzenie, schemat — wyjaśnione tak, żeby zapamiętać, a nie wykuć.</div></div></div>
    <div class="fi sr sr-d3"><button class="fq" onclick="toggleFaq(this)">Czy mogę korzystać na telefonie?<span class="fchev"><svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg></span></button><div class="fa"><div class="fai">Tak — platforma jest w pełni responsywna. Działa w przeglądarce na każdym urządzeniu, bez instalowania aplikacji.</div></div></div>
    <div class="fi sr sr-d4"><button class="fq" onclick="toggleFaq(this)">Jaka jest metoda płatności?<span class="fchev"><svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg></span></button><div class="fa"><div class="fai">Płatności obsługuje Stripe — akceptujemy karty (Visa, Mastercard), BLIK i Apple Pay. Bezpieczna, szyfrowana transakcja.</div></div></div>
    <div class="fi sr sr-d5"><button class="fq" onclick="toggleFaq(this)">Czy mogę przetestować za darmo?<span class="fchev"><svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg></span></button><div class="fa"><div class="fai">Tak — Rok 2 stomatologii (biochemia, fizjologia, mikrobiologia) jest dostępny w wersji darmowej. Przetestuj bez zobowiązań.</div></div></div>
  </div>
</section>

<section class="fcta">
  <h2 class="sr">Sesja nie czeka.<br><em>Ty też nie powinieneś.</em></h2>
  <p class="sr sr-d1">Dołącz do 444+ studentów, którzy zdają za pierwszym razem.</p>
  <a href="#kierunki" class="btn btn-p sr sr-d2"><span>Zacznij teraz →</span></a>
</section>

<footer class="footer"><div class="footer-i"><div class="footer-b">Kurs na <span>LDEK</span> · by Zenit Labs</div><ul class="footer-l"><li><a href="mailto:kontakt@kursnaldek.pl">Kontakt</a></li><li><a href="#">Regulamin</a></li><li><a href="#">Polityka prywatności</a></li></ul><div class="footer-c">© 2026 Zenit Labs Sp. z o.o.</div></div></footer>

<script>
!function(){for(var c=document.getElementById('particles'),i=0;i<25;i++){var p=document.createElement('div');p.className='particle';p.style.left=Math.random()*100+'%';p.style.animationDuration=(10+Math.random()*18)+'s';p.style.animationDelay=Math.random()*12+'s';p.style.width=p.style.height=(1+Math.random()*1.5)+'px';c.appendChild(p)}}();
var nav=document.getElementById('nav');window.addEventListener('scroll',function(){nav.classList.toggle('scrolled',window.scrollY>50)},{passive:true});
function switchPath(p){document.querySelectorAll('.ptab').forEach(function(t){t.classList.remove('active')});document.querySelectorAll('.cp').forEach(function(c){c.classList.remove('active')});if(p==='stoma'){document.querySelectorAll('.ptab')[0].classList.add('active');document.getElementById('p-stoma').classList.add('active')}else{document.querySelectorAll('.ptab')[1].classList.add('active');document.getElementById('p-lek').classList.add('active')}}
function toggleFaq(b){var item=b.parentElement,was=item.classList.contains('open');document.querySelectorAll('.fi').forEach(function(i){i.classList.remove('open')});if(!was)item.classList.add('open')}
var obs=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vis');obs.unobserve(e.target)}})},{threshold:.08,rootMargin:'0px 0px -30px 0px'});
document.querySelectorAll('.sr').forEach(function(el){obs.observe(el)});
var ticking=false;window.addEventListener('scroll',function(){if(!ticking){requestAnimationFrame(function(){var img=document.querySelector('.hero-bg img');if(img&&window.scrollY<window.innerHeight){img.style.transform='scale(1) translateY('+window.scrollY*.25+'px)'}ticking=false});ticking=true}},{passive:true});
</script>
</body>
</html>

```

_[Claude used bash_tool]_

**Claude shared: index.html**

_[Artifact: index]_

Gotowe wuja. Co się zmieniło:

**Paleta** — Twoje kolory: #002A27 jako baza tła, #003932 i #274E34 jako akcenty, #367368 (sage) jako lighter interactive, #1E3F44 i #1F4F5A na karty/surfaces. Gold #C9A84C na highlights. Cała strona oddycha teraz tym deep teal spectrum — poważny, medyczny, premium.

**Czcionki** — DM Serif Display na nagłówkach (font-weight 400, elegancko), DM Sans na body.

**Headline** — "Każde pytanie przybliża *Cię do celu.*" — złota kursywa na drugiej linii z animowanym podkreśleniem.

**Badge** — wypierdolony. Czysto, bez "sesja czerwcowa".

**Metryki** — "99.2% Zdawalność z kursem" zamiast "biochemii".

**Ikony features** — SVG flat monoline icons zamiast emoji. Celownik (adaptacyjne), żarówka (AI), gwiazdka (gamifikacja), check-circle (postępy), telefon (mobile), błyskawica (pytania). Na hover zmieniają kolor na gold.

**FAQ** — chevron strzałki w dół (SVG `<polyline points="6 9 12 15 18 9"/>`) zamiast plusików. Rotate 180° przy otwarciu.

**Scrubs photo** — gradient overlay: `linear-gradient(160deg, rgba(0,42,39,0.6), rgba(30,63,68,0.4), rgba(1,18,16,0.85))` — zdjęcie wciąż widoczne ale wtopione w paletę.

Ściągaj index.html + oba JPEG-i do jednego folderu, odpalaj.
