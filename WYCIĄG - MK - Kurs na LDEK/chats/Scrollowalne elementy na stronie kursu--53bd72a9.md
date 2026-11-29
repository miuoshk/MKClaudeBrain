# Scrollowalne elementy na stronie kursu

## Human

musimy zrobić ładną stronkę na kurs na Ldek. szkielet już stoi. nie moge dodac tylu rzeczy, natomiast tam są scrollowalne rzeczy, które robią robotę. jak to moglibysmy zrobic? czy przejsc do cursora

[attachment: index.html]

[attachment: Zrzut ekranu 2026-06-18 o 01.02.27.png]

[attachment: Zrzut ekranu 2026-06-18 o 01.02.19.png]

[attachment: Zrzut ekranu 2026-06-18 o 01.02.12.png]

## Assistant

Siadam najpierw do tego, co już masz — bez tego gadalibyśmy o abstrakcji.

_[Claude used view]_

_[Claude used bash_tool]_

_[Claude used view]_

Niezła robota — to nie jest "szkielet", to już solidna landing page. Zobaczmy resztę, żebym wiedział co dokładnie tam stoi.

_[Claude used view]_

_[Claude used view]_

Okej, mam pełny obraz. Powiem Ci wprost — to nie jest "szkielet". To jest **kompletna, dopracowana landing page** z mechaniką, którą wiele agencji robi za grube tysiące. Ta scrollowalna sekcja hero to *image sequence scrubbing* (jak na stronach Apple — 222 klatki .webp przewijane scrollem, ze SmoothDamp jak w Unity). Bardzo dobra robota.

Rozłożę Ci to na czynniki, bo pytasz o dwie rzeczy naraz: **(1) co tu właściwie "robi robotę" i jak to działa**, oraz **(2) czy przejść do Cursora**.

## Co masz i co "robi robotę" — jak dla 5-latka, ale serio

Wyobraź sobie film. Pocięty na 222 zdjęcia (klatki). Normalnie film odtwarza się sam — klatka, klatka, klatka, 24 razy na sekundę. **Twoja strona robi inaczej: to Twój palec na scrollu jest "przyciskiem play".** Przewijasz w dół → leci klatka 50, 51, 52. Zatrzymasz się → film stoi. To jest *scroll-scrubbing* i to jest serce tej strony (`hero-seq`, `scrollToFrame`, `drawFrame`).

Trzy dodatkowe sztuczki, które sprawiają, że wygląda "dla dużych":

Po pierwsze — **SmoothDamp** (linia 395). Scroll na trackpadzie jest szarpany, skokowy. Ten kawałek matematyki to amortyzator w samochodzie: wjeżdżasz na dziurę (szarpnięcie scrolla), a kabina (obraz) płynie gładko. To dlatego ruch "miękko hamuje przed finałem" — dokładnie jak napisałeś w copy.

Po drugie — **non-linear frame mapping** (`scrollToFrame`, linia 382). Początek leci wolno, środek szybko, koniec znowu zwalnia. Jak dobry kierowca: rusza łagodnie, przyspiesza na prostej, hamuje przed zakrętem. Bez tego scroll byłby "płaski" i nudny.

Po trzecie — **copy reaguje na scroll** (`updateCopy`, linia 453). "Marzenie to początek" znika, gdy przewijasz, a "Każdy krok przybliża Cię do celu" pojawia się pod koniec. Tekst jest zsynchronizowany z filmem.

To wszystko **już działa**. Problem nie leży w mechanice.

## Gdzie jest realny problem (i czego "nie możesz dodać")

Pisząc "nie mogę dodać tylu rzeczy" — podejrzewam, że chodzi o jedno z dwóch (powiedz które, bo to zmienia całą resztę):

Pierwsza możliwość: **strona u Ciebie nie wygląda jak na screenach albo film się nie odpala.** Kod woła pliki, których możesz nie mieć na serwerze:
- `frames/frame_0001.webp` ... `frame_0222.webp` — **222 klatki filmu**. Bez nich hero jest czarny (`#010d0c`) i loader nigdy nie zniknie, bo czeka na 28 pierwszych klatek (linia 508-524).
- `scrubs.jpeg` — zdjęcie w sekcji "Dlaczego my".

Druga możliwość: **masz to jako jeden plik HTML i nie wiesz, jak dokładać kolejne sekcje / podpiąć płatności / formularze**, bo wszystko jest w jednym `index.html` i edycja zaczyna być przerażająca.

To są dwa zupełnie różne problemy z dwoma różnymi rozwiązaniami. Zanim odpalę silnik, muszę wiedzieć który to.

## Czy przechodzić do Cursora — krótka, szczera odpowiedź

**Tak, ale nie po to, żeby "robić stronkę od nowa".** Strona jest zrobiona. Cursor / przeniesienie do Next.js ma sens z trzech konkretnych powodów, wszystkie zgodne z Twoim stackiem:

To, co masz teraz, to **statyczny HTML** — świetny na landing, ale martwy. Nie podepniesz pod to Stripe Checkout (Twój brakujący element monetyzacji), nie zrobisz paywalla, nie pociągniesz z Supabase liczb "790k rozwiązanych pytań" na żywo. Te `444+`, `99.2%`, `2 500+` są teraz wpisane na sztywno w HTML (linie 239-242). W Next.js to mogą być realne dane z bazy.

Ale — i to ważne — **ta hero-sekcja ze scroll-scrubbingiem to skarb i nie wolno jej zepsuć przy przepisywaniu.** Cały ten silnik (`mainLoop`, `smoothDamp`, `drawFrame`) musi trafić do Next.js jako komponent `'use client'` z `useEffect`, bo dotyka `window.scroll` i `canvas`. To jest dokładnie ten typ migracji, gdzie ktoś niedoświadczony "przepisuje na React" i nagle płynny scroll zaczyna szarpać.

Zanim cokolwiek odpalę — **powiedz mi jedno: strona u Ciebie teraz działa i wygląda jak na screenach (czyli problem to "jak dodać więcej"), czy hero jest czarny / film nie leci (czyli problem to "brakuje klatek")?** Od tego zależy, czy piszę Ci komendę do generowania 222 klatek z wideo, czy plan migracji do Next.js z zachowanym silnikiem scrolla.

## Human

wiesz co nie, chodzi mi o to ze nie moge pokazac Ci scrolla na obrazkach XD na komputerze wyglada ładnie. natomiast jest sporo artefaktów, teksty są niedopracowane i tak dalej i tak dalej

## Assistant

Aaa, teraz rozumiem — screeny to klatki "zatrzymanego filmu", a ja Ci tu wykład o image-sequence robię jak gdyby nigdy nic. XD No to spoko, działa, ładnie wygląda na desktopie. Wracamy do realnego problemu: **artefakty i niedopracowane teksty.**

Tylko muszę Cię zatrzymać na sekundę, bo "sporo artefaktów i teksty niedopracowane" to dla mnie mgła. Nie naprawię mgły. Potrzebuję wiedzieć *co konkretnie* Cię kłuje w oczy, bo "artefakt" może znaczyć pięć różnych rzeczy:

Może chodzić o **wizualne glitche** — coś migocze przy scrollu, obraz się "rwie" na krawędziach, klatki przeskakują zamiast płynąć. To problem z silnikiem renderowania (canvas, preload klatek).

Może chodzić o **layout/CSS** — coś się rozjeżdża, odstępy nierówne, na mobile się sypie, sekcje za blisko/za daleko siebie.

Może chodzić o **same teksty** — copy jest słabe, nieprzekonujące, brzmi sztucznie, liczby nie grają, nagłówki bez polotu.

Może chodzić o **te ściemy w treści**, które widzę gołym okiem i które są tykającą bombą: "99.2% zdawalności z kursem", "Prawie cały rocznik na SUM już korzysta", "790 000 rozwiązanych pytań", "Break-even w pierwszym miesiącu" — przy platformie, która startuje we wrześniu 2026. To nie tyle "niedopracowane", co **wymyślone**, a przy edukacji medycznej i UOKiK-u to się może zemścić. Ale to osobny temat.

Zrobimy tak — wybierz, co Cię najbardziej boli, a ja od razu wchodzę w kod i naprawiam to konkretnie, bez owijania:

**Claude showed a window (ask_user_input_v0)**

```json
{
  "questions": [
    {
      "type": "multi_select",
      "options": [
        "Wizualne glitche / migotanie przy scrollu",
        "Layout się rozjeżdża (CSS, mobile, odstępy)",
        "Teksty/copy słabe lub nieprzekonujące",
        "Liczby i claimy są zmyślone — trzeba urealnić"
      ],
      "question": "Co najbardziej boli — od czego zaczynamy?"
    }
  ]
}
```

## Human

Q: Co najbardziej boli — od czego zaczynamy? (Select all that apply)
A: Teksty/copy słabe lub nieprzekonujące

## Assistant

Dobra, copy. To dobry wybór na start, bo tekst poprawisz dziś wieczorem, a klatki filmu to inna bajka.

Tylko zanim wleję Ci "lepsze słowa" — muszę być z Tobą szczery, bo wiesz, że nie glossuję. **Połowa Twojego copy jest nie tyle słaba, co ryzykowna prawnie i wizerunkowo.** I to jest dokładnie ten problem, gdzie "lepsze copy" znaczy najpierw "prawdziwe copy".

Patrzę na to, co masz w kodzie, i widzę claimy, których platforma startująca **wrzesień 2026** nie może mieć pokrytych:

"99.2% zdawalność z kursem" — skąd? Kurs na LDEK jeszcze nie istnieje, więc nikt z nim LDEK-u nie zdał. To jest claim, który UOKiK traktuje jak wprowadzanie w błąd (nieuczciwa praktyka rynkowa, ustawa o pnpr). Przy edukacji medycznej dziennikarz albo konkurencja rozłoży to w pięć minut.

"790 000 rozwiązanych pytań" + "Prawie cały rocznik na SUM już korzysta" + "Break-even w pierwszym miesiącu" — to samo. Albo masz na to twarde dane (i wtedy super, zostają), albo to są liczby "bo ładnie wyglądają". Powiedz mi szczerze które, bo to **fundamentalnie zmienia copy.** Nie chodzi o to, żeby być grzecznym — chodzi o to, że budujesz markę pod swoim nazwiskiem ("zbudowane przez studenta"), a fałszywa zdawalność to jedyna rzecz, która tę markę kasuje natychmiast.

To nie znaczy, że masz mieć nudną stronę. Można sprzedawać mocno i uczciwie naraz — po prostu zamieniamy "99.2% zdawalności" (kłamstwo) na coś prawdziwego i równie mocnego, np. liczbę pytań w bazie, fakt że to realne pytania egzaminacyjne, że robi to ktoś kto sam siedzi na SUM. To sprzedaje *lepiej*, bo brzmi wiarygodnie.

Więc dwa pytania i ruszam pisać:

**Claude showed a window (ask_user_input_v0)**

```json
{
  "questions": [
    {
      "type": "single_select",
      "options": [
        "To realne dane — mam je z Supabase, zostają",
        "Część prawdziwa, część zmyślona",
        "Szczerze? Wpisane bo ładnie wyglądają",
        "Platforma dopiero startuje — nie ma jeszcze danych"
      ],
      "question": "Te liczby (99.2%, 790k, 444+, „cały rocznik”) — prawdziwe czy na wyrost?"
    },
    {
      "type": "single_select",
      "options": [
        "Mocno sprzedażowo, ale uczciwie",
        "Spokojniej, bardziej „produkt mówi sam”",
        "Z pazurem, trochę prowokacyjnie",
        "Ufam Ci — zaproponuj ton"
      ],
      "question": "Jaki ton copy chcesz?"
    }
  ]
}
```
