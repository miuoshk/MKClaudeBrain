const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  AlignmentType, LevelFormat, BorderStyle, WidthType, ShadingType
} = require('docx');
const fs = require('fs');

const BORDER = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const BORDERS = { top: BORDER, bottom: BORDER, left: BORDER, right: BORDER };
const NO_BORDER = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const NO_BORDERS = { top: NO_BORDER, bottom: NO_BORDER, left: NO_BORDER, right: NO_BORDER };

function h(text) {
  return new Paragraph({
    spacing: { before: 520, after: 140 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: "1B3A6B", space: 1 } },
    children: [new TextRun({ text, bold: true, size: 28, color: "1B3A6B", font: "Arial" })]
  });
}

function sub(text) {
  return new Paragraph({
    spacing: { before: 80, after: 80 },
    children: [new TextRun({ text, bold: true, size: 22, color: "333333", font: "Arial" })]
  });
}

function p(text) {
  return new Paragraph({
    spacing: { before: 40, after: 60 },
    children: [new TextRun({ text, size: 21, color: "444444", font: "Arial" })]
  });
}

function tip(text) {
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [9360],
    rows: [new TableRow({
      children: [new TableCell({
        borders: { top: NO_BORDER, bottom: NO_BORDER, left: { style: BorderStyle.SINGLE, size: 10, color: "C9A84C" }, right: NO_BORDER },
        width: { size: 9360, type: WidthType.DXA },
        shading: { fill: "FEFAF0", type: ShadingType.CLEAR },
        margins: { top: 100, bottom: 100, left: 200, right: 100 },
        children: [new Paragraph({ children: [new TextRun({ text: "💡 " + text, size: 20, color: "7A5C00", font: "Arial", italics: true })] })]
      })]
    })]
  });
}

function bullet(text) {
  return new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { before: 30, after: 30 },
    children: [new TextRun({ text, size: 21, color: "444444", font: "Arial" })]
  });
}

function sp() { return new Paragraph({ spacing: { before: 60 } }); }

const slides = [
  {
    n: 1,
    title: "Slajd 1 — Tytułowy: Kurs na LDEK",
    sections: [
      {
        label: "CO MÓWIĆ (dosłownie):",
        content: [
          "Dzień dobry. Nazywamy się [imiona]. Prezentujemy Zenit Labs i nasz produkt — Kurs na LDEK.",
          "Kurs na LDEK to adaptacyjna platforma edukacyjna dla studentów stomatologii i lekarzy dentystów przygotowujących się do Lekarsko-Dentystycznego Egzaminu Końcowego.",
          "Tagline, który widać na slajdzie — \"Kształcimy kompetentne kadry dla polskiej stomatologii\" — to nie marketing. To dosłowny opis problemu, który rozwiązujemy. Bo system edukacji stomatologicznej w Polsce tego nie robi."
        ]
      },
      {
        label: "ROZSZERZENIE / CIEKAWOSTKA:",
        content: [
          "LDEK to odpowiednik LEK-u (Lekarskiego Egzaminu Końcowego) dla stomatologów. Zdaje się go po 5 roku studiów lub podczas stażu podyplomowego. Bez zdanego LDEK-u nie ma Pełnego Prawa Wykonywania Zawodu — czyli dosłownie nie można pracować jako dentysta.",
          "Egzamin składa się ze 150 pytań testowych. Wynik przekłada się bezpośrednio na listę rankingową do specjalizacji — i tu zaczyna się dramat: miejsca na ortodoncję czy chirurgię szczękowo-twarzową są tak deficytowe, że różnica jednego punktu może zadecydować o całej karierze zawodowej."
        ]
      }
    ]
  },
  {
    n: 2,
    title: "Slajd 2 — Problem: Stare narzędzia. Nowe zasady egzaminu.",
    sections: [
      {
        label: "CO MÓWIĆ:",
        content: [
          "Przez lata strategia zdania LDEK-u była prosta: weź bazę pytań z poprzednich edycji egzaminu, zakuć je na pamięć, zdaj. Aplikacje na rynku działają dokładnie w tej logice — sprzedają dostęp do banku pytań.",
          "Problem w tym, że ta strategia właśnie przestaje działać. Projekt UD384 — rządowy projekt regulacyjny — zakłada, że od 2026 roku pula pytań LDEK jest w 100% tajna i rotacyjna. Nie ma już żadnej jawnej bazy.",
          "Jednocześnie duże platformy MedEdTech skupiają się na medycynie — LEK to większy rynek, prościej się skaluje. Stomatologia jest traktowana jako afterthought. To jest dokładnie ta luka, w którą wchodzimy."
        ]
      },
      {
        label: "ROZSZERZENIE / CIEKAWOSTKA:",
        content: [
          "Dla kontekstu: projekt UD384 to element szerszej reformy kształcenia medycznego w Polsce. Ta sama regulacja skraca staż podyplomowy, co paradoksalnie zmniejsza czas, jaki absolwent ma na przygotowanie się do egzaminu — co jeszcze bardziej zwiększa zapotrzebowanie na efektywne narzędzie.",
          "\"Więcej Niż Lek\" to największy gracz na polskim rynku MedEdTech — ocenia się, że obsługują kilka tysięcy subskrybentów miesięcznie. Mają budżety, zespół content, markę. I kompletnie ignorują stomatologię."
        ]
      },
      { label: "TIP PREZENTERSKI:", tip_text: "Zatrzymaj się po słowie \"przestaje działać\" — chwila ciszy buduje napięcie." }
    ]
  },
  {
    n: 3,
    title: "Slajd 3 — Rynek: 3 500 absolwentów stomatologii rocznie",
    sections: [
      {
        label: "CO MÓWIĆ:",
        content: [
          "Policzmy sobie rynek. Rocznie studia stomatologiczne kończy około 3 500 osób. Każda z nich musi zdać LDEK żeby uzyskać Pełne Prawo Wykonywania Zawodu. To jest 3 500 obowiązkowych klientów rocznie — bez LDEK-u nie ma pracy jako dentysta. Rynek jest captive z definicji.",
          "Przyjmując subskrypcję na poziomie 249 złotych miesięcznie i typowy cykl przygotowań trwający 6 miesięcy, LTV jednego użytkownika to prawie 1 500 złotych. Jeśli przeliczymy to na 10% penetracji rynku — to 350 użytkowników przy pełnym koszcie subskrypcji — mówimy o MRR rzędu 87 tysięcy złotych miesięcznie.",
          "Do tego dochodzi ścieżka B2G, czyli sprzedaż licencji uczelnianych. Jeden kontrakt z wydziałem stomatologii zastępuje setki indywidualnych subskrypcji."
        ]
      },
      {
        label: "ROZSZERZENIE / CIEKAWOSTKA:",
        content: [
          "W Polsce działa 14 wydziałów lekarsko-dentystycznych — od Szczecina po Białystok. Każdy z nich kształci rocznie od 100 do ponad 300 studentów. Uczelnie coraz aktywniej szukają narzędzi wspierających efektywność dydaktyczną — to naturalne okno do B2G.",
          "Dla porównania: Anki, aplikacja do spaced repetition z której korzystają studenci medycyny na całym świecie, to prosty, generyczny flashcard tool. Nie ma specjalizacji, nie ma pytań LDEK, nie ma analityki. Nasi użytkownicy używają Anki jako prowizorki. My robimy to samo, tylko lepiej i kontekstowo."
        ]
      }
    ]
  },
  {
    n: 4,
    title: "Slajd 4 — Segmentacja: Dwie twarze naszego klienta",
    sections: [
      {
        label: "CO MÓWIĆ:",
        content: [
          "Nasi klienci to nie jednorodna masa. Zidentyfikowaliśmy dwa wyraźne archetypy, które mają zupełnie różną motywację zakupową — co ma bezpośredni wpływ na to, jak komunikujemy produkt i jak go wyceniamy.",
          "High-achiever to osoba, dla której LDEK to nie cel, a narzędzie. Cel to ortodoncja, chirurgia szczękowo-twarzowa, implantologia — najbardziej prestiżowe i deficytowe specjalizacje. Dla niej każdy punkt rankingowy jest na wagę złota. Wrażliwość cenowa — niska. Jeśli produkt daje przewagę, cena jest drugorzędna.",
          "Pragmatyk chce zdać, uzyskać PWZ i wejść na rynek prywatny. Prywatna praktyka stomatologiczna to jeden z lepiej opłacanych zawodów medycznych — stawki dentystów na rynku prywatnym są wielokrotnie wyższe niż w NFZ. Dla pragmatyka liczy się czas i efektywność."
        ]
      },
      {
        label: "ROZSZERZENIE / CIEKAWOSTKA:",
        content: [
          "To jest segmentacja behawioralna i celowa, nie demograficzna. High-achiever i pragmatyk siedzą obok siebie na tej samej sali wykładowej, mają ten sam rocznik, ten sam wiek. Różni ich ambicja i plan kariery — nie profil demograficzny. To ważne, bo oznacza, że nie musimy targetować ich inaczej kanałowo — możemy docierać do nich tymi samymi narzędziami, ale innym komunikatem.",
          "Ciekawostka: miejsca rezydencyjne na ortodoncję w Polsce są tak deficytowe, że w niektórych latach na jedno miejsce przypada kilkadziesiąt kandydatów. Jeden punkt na LDEK może dosłownie zmienić życiową trajektorię."
        ]
      }
    ]
  },
  {
    n: 5,
    title: "Slajd 5 — Produkt: Kurs na LDEK — inteligentna platforma adaptacyjna",
    sections: [
      {
        label: "CO MÓWIĆ:",
        content: [
          "Kurs na LDEK to nie kolejny bank pytań. To ekosystem oparty na czterech filarach, z których każdy rozwiązuje konkretny ból studenta.",
          "Filar pierwszy: algorytm FSRS, czyli Free Spaced Repetition Scheduler. To najnowocześniejszy dostępny publicznie algorytm powtórek — wyprzedza Anki SM-2, na którym oparta jest większość popularnych aplikacji. System sam oblicza, kiedy konkretna informacja zaczyna \"ulatywać\" z pamięci długoterminowej i generuje powtórkę dokładnie w tym momencie. Student nie zarządza harmonogramem — algorytm zarządza za niego.",
          "Filar drugi: zasada Pareto. Zanim student zostanie zalany szczegółami, system wymusza opanowanie key pointów — koncepcji, które statystycznie odpowiadają za 80% pytań egzaminacyjnych. Dopiero po zbudowaniu fundamentu otwierają się moduły zaawansowane.",
          "Filar trzeci: moduł analityczny. Dashboard pokazuje w czasie rzeczywistym słabe ogniwa — konkretne dziedziny, w których poprawność spada poniżej progu. Student zamiast uczyć się \"wszystkiego\" uczy się tego, czego nie umie.",
          "Filar czwarty: interfejs ADHD-friendly. Zamiast ścian tekstu — schematy, ciągi przyczynowo-skutkowe, krótkie wyjaśnienia z mechaniką kliniczną. Dla każdego pytania LDEK tłumaczymy nie tylko co jest poprawne, ale dlaczego."
        ]
      },
      {
        label: "ROZSZERZENIE / CIEKAWOSTKA:",
        content: [
          "FSRS powstał w 2022 roku. Jego twórca, Jarrett Ye, udowodnił w badaniach porównawczych, że algorytm redukuje liczbę potrzebnych powtórek o 20-30% przy tej samej retencji materiału w porównaniu do SM-2. W praktyce: to samo zapamiętanie przy mniejszym nakładzie czasu.",
          "\"ADHD-friendly\" to nie tylko buzzword marketingowy — to odpowiedź na realny problem. Badania wskazują, że u studentów medycyny wskaźniki ADHD są wyższe niż w populacji ogólnej, a klasyczne podejście do nauki — długie sesje czytania gęstego tekstu — jest szczególnie nieefektywne dla tej grupy."
        ]
      },
      { label: "TIP PREZENTERSKI:", tip_text: "Przy slajdzie 5 warto wskazać konkretne elementy na screenshocie dashboardu — radar chart dziedzin, heatmapa aktywności, predykcja wyniku 74%. To są realne dane z platformy, nie mockup." }
    ]
  },
  {
    n: 6,
    title: "Slajd 6 — Trakcja: wdrożenie pilotażowe na ŚUM",
    sections: [
      {
        label: "CO MÓWIĆ:",
        content: [
          "To jest najważniejszy slajd w tej prezentacji, bo odróżnia nas od 99% startupów, które przychodzą z pomysłem. My mamy dane.",
          "444 aktywnych użytkowników — studenci Śląskiego Uniwersytetu Medycznego, zarówno kierunku lekarskiego jak i lekarsko-dentystycznego. 790 tysięcy udzielonych odpowiedzi, prawie 30 tysięcy ukończonych testów, prawie 9 tysięcy godzin łącznego czasu nauki. To nie są liczby z demo.",
          "Średnia poprawność na poziomie 80% — i tu ważna obserwacja: Lek Rok 1 osiąga 84% przy najniższym zaangażowaniu czasowym. To sugeruje, że platforma działa szczególnie efektywnie na wczesnym etapie nauki.",
          "236 zakończonych płatności. To jest dowód skłonności do płacenia — kluczowy wskaźnik na tym etapie. Peak hour o 22:00 mówi nam coś ważnego o naszym użytkowniku: uczy się wieczorami, po całym dniu zajęć, prawdopodobnie na telefonie lub laptopie w domu."
        ]
      },
      {
        label: "ROZSZERZENIE / CIEKAWOSTKA:",
        content: [
          "Peak hour o 22:00 to klasyczny wzorzec dla studentów medycyny — dzień zajęty zajęciami praktycznymi, wieczór to czas na powtórki. Co implikuje: platforma musi działać perfekcyjnie na mobile i być zaprojektowana pod sesje 20-30 minutowe, nie 3-godzinne.",
          "790 tysięcy odpowiedzi to olbrzymi zbiór danych behawioralnych. Każda odpowiedź mówi nam, które pytanie było trudne, jak długo trwało namysł, jak zmieniała się poprawność w czasie. To jest dźwignia do dalszego trenowania algorytmu i personalizacji ścieżki nauki."
        ]
      }
    ]
  },
  {
    n: 7,
    title: "Slajd 7 — Model biznesowy: subskrypcja SaaS z drogą do B2G",
    sections: [
      {
        label: "CO MÓWIĆ:",
        content: [
          "Model jest prosty i przewidywalny: subskrypcja SaaS. Użytkownik wykupuje miesięczny odnawialny dostęp za 249 złotych lub pakiet półroczny przygotowujący bezpośrednio do konkretnej sesji LDEK.",
          "Dlaczego subskrypcja, a nie jednorazowa opłata? Bo nauka do LDEK to proces rozłożony w czasie, nie jednorazowe wydarzenie. Student, który zaczyna w marcu i zdaje we wrześniu, zostaje z nami pół roku. Regularne odnowienie oznacza przewidywalny MRR — kluczowy wskaźnik dla każdego SaaS.",
          "Faza B2G to naturalny kolejny krok. Zamiast pozyskiwać 300 indywidualnych użytkowników z jednej uczelni jeden po drugim — podpisujemy jeden kontrakt z wydziałem. Uczelnia dostaje narzędzie dydaktyczne, my dostajemy skalowalny kanał dystrybucji.",
          "Ważna informacja: infrastruktura płatności przez Stripe jest już skonfigurowana. To nie jest plan — to gotowa rura, którą można odkręcić w dniu launchu."
        ]
      },
      {
        label: "ROZSZERZENIE / CIEKAWOSTKA:",
        content: [
          "Stripe jest de facto standardem płatności SaaS na świecie. Konfiguracja subskrypcji, webhooków, automatycznych odnowień i obsługi refundacji to robota, którą większość startupów traktuje jako łatwe — a która potrafi zająć tygodnie. My mamy to za sobą.",
          "Upsell dla High-achievers to osobna warstwa produktowa: głębsza analityka predykcyjna, treści wykraczające poza minimalny core LDEK, dedykowane moduły do poszczególnych specjalizacji. To segment o najniższej wrażliwości cenowej i najwyższym LTV."
        ]
      }
    ]
  },
  {
    n: 8,
    title: "Slajd 8 — Go-to-market: od jednej uczelni do krajowego standardu",
    sections: [
      {
        label: "CO MÓWIĆ:",
        content: [
          "Strategia wejścia na rynek jest oparta na modelu koncentrycznych kręgów: zaczynamy od jednej uczelni, budujemy efekt referencyjny, skalujemy.",
          "Faza 0 jest za nami — pilotaż na ŚUM dał nam dane, użytkowników i pierwsze płatności. To jest nasz proof of concept.",
          "Faza 1, czyli Q3 2026, to komercyjny launch Kurs na LDEK skierowany do studentów 5. roku stomatologii i stażystów w całej Polsce. Łącznie to około 3 500 potencjalnych użytkowników rocznie.",
          "Kluczowy katalizator to projekt UD384. Likwidacja jawnej bazy pytań wywraca do góry nogami model działania konkurencji, która przez lata budowała swój produkt wokół dostępu do tej bazy. My jesteśmy gotowi na nowe zasady — oni muszą się dopiero przebudować."
        ]
      },
      {
        label: "ROZSZERZENIE / CIEKAWOSTKA:",
        content: [
          "Modelem, do którego aspirujemy, jest Osmosis — platforma edukacyjna dla studentów medycyny w USA, przejęta przez Elsevier w 2021 roku za 100 milionów dolarów. Osmosis zaczęła od jednej uczelni, oparła się na danych i algorytmie, a nie na treści, i skalowała poziomą ekspansją na kolejne szkoły. Polska stomatologia to nasz Osmosis.",
          "Okienko czasowe jest wyjątkowo rzadkim zjawiskiem w edukacji — ta branża zmienia się wolno. Projekt UD384 to zewnętrzna regulacja, która wymusza zmianę na rynku niezależnie od działań graczy. My jesteśmy po właściwej stronie tej zmiany."
        ]
      },
      { label: "TIP PREZENTERSKI:", tip_text: "Slajd z wizualizacją mapy Europy nocą jest bardzo mocny wizualnie — zostaw go chwilę na ekranie zanim zaczniesz mówić." }
    ]
  },
  {
    n: 9,
    title: "Slajd 9 — Plan operacyjny",
    sections: [
      {
        label: "CO MÓWIĆ:",
        content: [
          "Plan operacyjny rozkładamy na sześć faz od teraz do września 2027.",
          "Jesteśmy aktualnie na przełomie fazy 1 i 2: budujemy zespół i bazę pytań, jednocześnie walidujemy popyt przez dotarcie do około 1 200 studentów z ankietą i ofertą.",
          "Sierpień 2026 to faza przygotowania launchu: platforma wchodzi w wersję operacyjną, uruchamiamy onboarding i przedsprzedaż.",
          "Wrzesień 2026 to launch pierwszej kohorty LDEK. Startujemy z ceną pilotażową 149 złotych — celujemy w 6% penetracji rynku, czyli około 210 użytkowników płacących.",
          "Luty 2027 to optymalizacja i podniesienie ceny do docelowych 249 złotych. Wrzesień 2027 to pozycja lidera z 50% penetracją rynku i około 900 klientami, oraz start researchu na LEK i rynek B&R."
        ]
      },
      {
        label: "ROZSZERZENIE / CIEKAWOSTKA:",
        content: [
          "6% penetracji rynku jako cel na launch to konserwatywne założenie. Dla kontekstu: Headspace potrzebował 2 lat, żeby osiągnąć 1% rynku docelowego w USA. My mamy już dane i użytkowników — co znacząco skraca czas budowania zaufania.",
          "Cena pilotażowa 149 PLN → docelowa 249 PLN to klasyczna strategia penetracji rynku: entry price buduje bazę, price increase następuje po udowodnieniu wartości. Użytkownicy, którzy zaczną na 149, zostaną z nami — retention jest w SaaS edukacyjnym wyższy niż w typowym consumer SaaS, bo motywacja (egzamin) jest silna i terminowa."
        ]
      }
    ]
  },
  {
    n: 10,
    title: "Slajd 10 — Dlaczego Kurs na LDEK? 5 przewag, których nie da się łatwo skopiować",
    sections: [
      {
        label: "CO MÓWIĆ:",
        content: [
          "Każdy startup musi odpowiedzieć na pytanie: dlaczego wy? Dlaczego nie da się tego skopiować w ciągu pół roku?",
          "Po pierwsze: timing. Projekt UD384 to okno, które zamknęło się dla konkurencji i otworzyło dla nas. Kto pierwszy zbuduje platformę opartą na rozumieniu, a nie zapamiętywaniu — wygra.",
          "Po drugie: niche focus. Jesteśmy jedyną platformą zbudowaną wyłącznie dla stomatologów. Nie medycyna z zakładką stoma — stomatologia jako core.",
          "Po trzecie: algorytm FSRS. To jest technologiczna przewaga, którą trudno skopiować szybko — wymaga danych do trenowania, a dane mamy tylko my.",
          "Po czwarte: founder credibility. Twórca platformy sam zdaje te egzaminy. Rozumie ból od środka. To jest trudne do podrobienia.",
          "Po piąte: 790 tysięcy odpowiedzi i 236 płatności. To nie jest powerpoint. To jest produkt, który już działa."
        ]
      },
      {
        label: "ROZSZERZENIE / CIEKAWOSTKA:",
        content: [
          "Founder-market fit to jeden z najważniejszych wskaźników dla inwestorów seed. YCombinator wprost mówi: najlepsze startupy budują ludzie, którzy sami mieli ten problem. Kurs na LDEK to podręcznikowy przykład.",
          "Bariera danych jest często niedoceniana. FSRS staje się lepszy z każdą kolejną odpowiedzią — im więcej użytkowników, tym dokładniejszy model predykcji zapominania. To jest klasyczny flywheel: więcej danych → lepszy algorytm → lepsze wyniki → więcej użytkowników → więcej danych."
        ]
      }
    ]
  },
  {
    n: 11,
    title: "Slajd 11 — Strategia marki: budujemy autorytet, nie zasięg",
    sections: [
      {
        label: "CO MÓWIĆ:",
        content: [
          "Strategię komunikacji opieramy na frameworku Marka Jankowskiego z podcastu Mała Wielka Firma — konkretnie odcinek 538: jak budować markę eksperta mając godzinę tygodniowo na content.",
          "Kluczowa zasada: jeden kanał główny, reszta to repurposing. Instagram jest naszym hero channel — jeden Reel staje się TikTokiem, fragmentem do karuzeli, cytatem do Stories i akapitem do newslettera. Nie tworzymy pięciu rzeczy — tworzymy jedną i mnożymy ją przez pięć formatów.",
          "Mamy pięć filarów tematycznych, w które wpisuje się każdy post: edukacja kliniczna, taktyka egzaminacyjna, dowód społeczny, founder story i kontekst rynkowy. To eliminuje problem pustej kartki — zawsze wiadomo o czym pisać.",
          "Lejek jest prosty: wiem, lubię, ufam. Użytkownik najpierw trafia na wartościowy content edukacyjny, potem zaczyna śledzić markę, potem ufa wystarczająco żeby zapłacić."
        ]
      },
      {
        label: "ROZSZERZENIE / CIEKAWOSTKA:",
        content: [
          "Instagram jako hero channel dla segmentu studentów stomatologii to decyzja oparta na danych demograficznych: kohorta wiekowa 22-28 lat spędza na Instagramie średnio ponad 30 minut dziennie. Edukacyjny content medyczny — pod hashtagami #MedTok czy #DentalStudent — ma bardzo wysoki organiczny zasięg, szczególnie w formacie Reels.",
          "LinkedIn nie jest dla studentów — jest dla dziekanów i prodziekanów. To nasz kanał B2G: artykuły eksperckie o wynikach platformy i zmianach w systemie egzaminacyjnym trafiają do decydentów uczelnianych, otwierając drogę do kontraktów instytucjonalnych.",
          "Newsletter to jedyny kanał bez algorytmu pośrodku — mówimy bezpośrednio do użytkownika. Wg MWF to kluczowy zasób biznesowy: lista mailingowa jest aktywem, który należy do nas, a nie do Mety czy TikToka."
        ]
      }
    ]
  },
  {
    n: 12,
    title: "Slajd 12 — Dziękujemy za uwagę",
    sections: [
      {
        label: "CO MÓWIĆ:",
        content: [
          "Dziękujemy za uwagę. Chętnie odpowiemy na pytania.",
          "Żeby podsumować w jednym zdaniu: Kurs na LDEK to jedyna adaptacyjna platforma edukacyjna dla polskich stomatologów, z udowodnioną trakcją, gotową infrastrukturą i otwartym oknem rynkowym spowodowanym zmianą regulacyjną.",
          "Jesteśmy gotowi na launch w tym roku."
        ]
      },
      {
        label: "NA PYTANIA — WARTO MIEĆ W ZANADRZU:",
        content: [
          "Jak chronicie się przed kopiowaniem? — Bariera danych (FSRS trenuje się na naszych 790K odpowiedziach) + czas (kopiowanie architektury to minimum 6-12 miesięcy) + founder w niszy.",
          "Dlaczego student zapłaci 249 PLN, skoro ma Anki za darmo? — Anki nie ma pytań LDEK, nie ma analityki, nie ma wyjaśnień klinicznych, nie ma predykcji wyniku. To jak pytanie dlaczego kupić GPS jak można samemu rysować mapę.",
          "Jak zamierzacie dotrzeć do 3 500 studentów? — Grupy na Facebooku studentów stomatologii poszczególnych uczelni + Instagram + efekt referencyjny. Pierwsi użytkownicy z ŚUM już polecają platformę znajomym z innych uczelni.",
          "Kiedy będziecie rentowni? — Przy 210 płacących użytkownikach (6% rynku, cel na IX 2026) przy cenie pilotażowej 149 PLN MRR wynosi ~31 000 PLN. Koszty operacyjne na tym etapie są niskie — stack technologiczny to głównie koszty Supabase i Vercel."
        ]
      }
    ]
  }
];

const children = [
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 100 },
    children: [new TextRun({ text: "NOTATKI PREZENTERA", bold: true, size: 40, color: "1B3A6B", font: "Arial" })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 60 },
    children: [new TextRun({ text: "Kurs na LDEK / Zenit Labs — Przedsiębiorczość Internetowa, ALK 2026", size: 22, color: "777777", font: "Arial" })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 40 },
    children: [new TextRun({ text: "Miłosz Krysiak, Alan Bojarski, Nicole Trzcińska", size: 20, color: "999999", font: "Arial" })]
  }),
  new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [9360],
    rows: [new TableRow({
      children: [new TableCell({
        borders: NO_BORDERS,
        width: { size: 9360, type: WidthType.DXA },
        shading: { fill: "EFF4FB", type: ShadingType.CLEAR },
        margins: { top: 120, bottom: 120, left: 200, right: 200 },
        children: [new Paragraph({ children: [new TextRun({ text: "Dokument zawiera: (1) co mówić dosłownie — gotowy skrypt, (2) rozszerzenia i ciekawostki — dodatkowy kontekst do mówienia swobodnego, (3) tipy prezenterskie tam, gdzie są istotne, (4) odpowiedzi na potencjalne pytania Q&A na slajdzie końcowym.", size: 20, color: "3A3A6B", font: "Arial", italics: true })] })]
      })]
    })]
  }),
];

for (const slide of slides) {
  children.push(h(`SLAJD ${slide.n} — ${slide.title.split('—')[1].trim()}`));

  for (const section of slide.sections) {
    if (section.tip_text) {
      children.push(sp());
      children.push(tip(section.tip_text));
    } else {
      children.push(sub(section.label));
      for (const line of section.content) {
        children.push(bullet(line));
      }
    }
    children.push(sp());
  }
}

const doc = new Document({
  numbering: {
    config: [{
      reference: "bullets",
      levels: [{
        level: 0, format: LevelFormat.BULLET, text: "–", alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 560, hanging: 280 } } }
      }]
    }]
  },
  styles: { default: { document: { run: { font: "Arial", size: 21 } } } },
  sections: [{
    properties: {
      page: {
        size: { width: 11906, height: 16838 },
        margin: { top: 1200, right: 1200, bottom: 1200, left: 1200 }
      }
    },
    children
  }]
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync("/home/claude/notatki_prezentera.docx", buf);
  console.log("OK notatki");
});
