const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  AlignmentType, LevelFormat, BorderStyle, WidthType, ShadingType, VerticalAlign
} = require('docx');
const fs = require('fs');

const B = { style: BorderStyle.SINGLE, size: 1, color: "000000" };
const BORDERS = { top: B, bottom: B, left: B, right: B };
const BORDERS_THIN = { top: { style: BorderStyle.SINGLE, size: 1, color: "AAAAAA" }, bottom: { style: BorderStyle.SINGLE, size: 1, color: "AAAAAA" }, left: { style: BorderStyle.SINGLE, size: 1, color: "AAAAAA" }, right: { style: BorderStyle.SINGLE, size: 1, color: "AAAAAA" } };

function FONT() { return "Times New Roman"; }

function title(text) {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 200 },
    children: [new TextRun({ text, bold: true, size: 28, font: FONT() })]
  });
}

function authors() {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 80 },
    children: [new TextRun({ text: "Miłosz Krysiak, Alan Bojarski, Nicole Trzcińska", size: 22, font: FONT() })]
  });
}

function course() {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 400 },
    children: [new TextRun({ text: "Przedsiębiorczość Internetowa | Akademia Leona Koźmińskiego | 2026", size: 22, font: FONT(), italics: true })]
  });
}

function h1(text) {
  return new Paragraph({
    spacing: { before: 360, after: 120 },
    children: [new TextRun({ text, bold: true, size: 26, font: FONT() })]
  });
}

function h2(text) {
  return new Paragraph({
    spacing: { before: 240, after: 80 },
    children: [new TextRun({ text, bold: true, size: 23, font: FONT() })]
  });
}

function p(text) {
  return new Paragraph({
    spacing: { before: 40, after: 60 },
    alignment: AlignmentType.BOTH,
    children: [new TextRun({ text, size: 22, font: FONT() })]
  });
}

function bullet(text) {
  return new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { before: 30, after: 30 },
    children: [new TextRun({ text, size: 22, font: FONT() })]
  });
}

function sp() { return new Paragraph({ spacing: { before: 100 } }); }

function hline() {
  return new Paragraph({
    spacing: { before: 200, after: 200 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "000000", space: 1 } },
    children: []
  });
}

// Tabela harmonogramowa - prosta, czarno-biała
function schedTable(month, phase, rows) {
  const headerCells = ["Kanał", "Tyg. 1", "Tyg. 2", "Tyg. 3", "Tyg. 4", "Uwagi"].map((text, i) => {
    const widths = [1500, 1000, 1000, 1000, 1000, 3860];
    return new TableCell({
      borders: BORDERS,
      width: { size: widths[i], type: WidthType.DXA },
      shading: { fill: "CCCCCC", type: ShadingType.CLEAR },
      margins: { top: 80, bottom: 80, left: 100, right: 100 },
      children: [new Paragraph({ children: [new TextRun({ text, bold: true, size: 19, font: FONT() })] })]
    });
  });

  const tableRows = [new TableRow({ children: headerCells })];

  for (const row of rows) {
    const widths = [1500, 1000, 1000, 1000, 1000, 3860];
    tableRows.push(new TableRow({
      children: row.map((text, i) => new TableCell({
        borders: BORDERS_THIN,
        width: { size: widths[i], type: WidthType.DXA },
        margins: { top: 60, bottom: 60, left: 100, right: 100 },
        children: [new Paragraph({ children: [new TextRun({ text, size: 19, font: FONT() })] })]
      }))
    }));
  }

  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [1500, 1000, 1000, 1000, 1000, 3860],
    rows: tableRows
  });
}

function segTable() {
  const cols = [2000, 3680, 3680];
  const header = ["Wymiar", "High-achievers", "Pragmatycy"].map((text, i) => new TableCell({
    borders: BORDERS,
    width: { size: cols[i], type: WidthType.DXA },
    shading: { fill: "CCCCCC", type: ShadingType.CLEAR },
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    children: [new Paragraph({ children: [new TextRun({ text, bold: true, size: 20, font: FONT() })] })]
  }));

  const dataRows = [
    ["Cel", "Specjalizacja prestiżowa, wynik >85%", "Zdać LDEK, uzyskać PWZ, wejść na rynek prywatny"],
    ["Motywacja", "Każdy punkt rankingowy się liczy", "Efektywność, oszczędność czasu"],
    ["Wrażliwość cenowa", "Niska – gotowi zapłacić za przewagę", "Wyższa – musi być wiadomo, za co płacą"],
    ["Content, który rezonuje", "Mechanizmy kliniczne, dowody naukowe, analityka", "Lifehacki egzaminacyjne, Pareto 80/20, konkretne narzędzia"],
  ];

  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: cols,
    rows: [
      new TableRow({ children: header }),
      ...dataRows.map(row => new TableRow({
        children: row.map((text, i) => new TableCell({
          borders: BORDERS_THIN,
          width: { size: cols[i], type: WidthType.DXA },
          margins: { top: 60, bottom: 60, left: 120, right: 120 },
          children: [new Paragraph({ children: [new TextRun({ text, size: 20, font: FONT(), bold: i === 0 })] })]
        }))
      }))
    ]
  });
}

function kanalTable() {
  const cols = [1600, 1400, 1400, 1600, 3360];
  const header = ["Kanał", "Rola", "Segment", "Częstotliwość/tyg.", "Filary tematyczne"].map((text, i) => new TableCell({
    borders: BORDERS,
    width: { size: cols[i], type: WidthType.DXA },
    shading: { fill: "CCCCCC", type: ShadingType.CLEAR },
    margins: { top: 80, bottom: 80, left: 100, right: 100 },
    children: [new Paragraph({ children: [new TextRun({ text, bold: true, size: 19, font: FONT() })] })]
  }));

  const rows2 = [
    ["Instagram (hero channel)", "Budowanie marki i konwersja", "Oba segmenty", "2x Reels + 2x karuzele + 3–4x Stories", "F1, F2, F3, F4"],
    ["TikTok", "Zasięg i świadomość", "Nowi użytkownicy", "3x (repurposing z IG)", "F1, F2"],
    ["Facebook – grupy studenckie", "Pozyskanie intent-based", "Oba segmenty", "2–3x aktywność w grupach", "F2, F3"],
    ["LinkedIn", "B2G + prestiż", "High-achievers + uczelnie", "1x post lub artykuł", "F3, F5"],
    ["Newsletter", "Retencja i konwersja", "Lista mailingowa", "1x na 2 tygodnie", "F1, F3 + CTA"],
  ];

  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: cols,
    rows: [
      new TableRow({ children: header }),
      ...rows2.map(row => new TableRow({
        children: row.map((text, i) => new TableCell({
          borders: BORDERS_THIN,
          width: { size: cols[i], type: WidthType.DXA },
          margins: { top: 60, bottom: 60, left: 100, right: 100 },
          children: [new Paragraph({ children: [new TextRun({ text, size: 19, font: FONT() })] })]
        }))
      }))
    ]
  });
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
  styles: { default: { document: { run: { font: FONT(), size: 22 } } } },
  sections: [{
    properties: {
      page: {
        size: { width: 11906, height: 16838 },
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
      }
    },
    children: [
      title("Task 3: Strategia content marketingowa"),
      title("Platforma Kurs na LDEK / Zenit Labs"),
      authors(),
      course(),
      hline(),

      // 1. WSTĘP
      h1("1. Wstęp i punkt wyjścia"),
      p("Niniejsze opracowanie stanowi Task 3 projektu realizowanego w ramach przedmiotu Przedsiębiorczość Internetowa. Zadanie polegało na opracowaniu obszarów tematycznych do tworzenia contentu, wyborze kanałów komunikacji dopasowanych do segmentów klientów oraz przygotowaniu harmonogramu komunikacji w skali kwartału z uzasadnieniem wyboru poszczególnych kanałów."),
      p("Opracowanie opiera się na frameworku zaproponowanym w odcinku 538 podcastu Mała Wielka Firma (Marek Jankowski): \"Jak budować markę eksperta, mając GODZINĘ tygodniowo na content?\" Kluczowe przesłanie odcinka: marka eksperta buduje się przez konsekwencję i jeden mocny kanał główny (hero channel) z systemem repurposingu, a nie przez rozproszoną obecność we wszystkich kanałach jednocześnie."),
      sp(),

      // 2. SEGMENTY
      h1("2. Segmenty klientów – punkt odniesienia dla strategii"),
      p("Zgodnie z analizą przeprowadzoną w ramach Task 2, platforma obsługuje dwa wyraźnie odrębne segmenty behawioralne. Segmentacja nie jest demograficzna – obydwa typy użytkowników to osoby w tym samym wieku, na tej samej uczelni. Różni ich motywacja i cel zawodowy."),
      sp(),
      segTable(),
      sp(),
      p("Oba segmenty funkcjonują w tych samych kanałach i środowiskach cyfrowych. Różnica polega na typie komunikatu, który do nich trafia – nie na wyborze platformy. Strategia contentowa musi to uwzględniać przez świadome operowanie filarami tematycznymi."),
      sp(),

      // 3. FILARY
      h1("3. Obszary tematyczne – filary contentu"),
      p("Zamiast wymyślać nowy temat do każdego posta, platforma operuje pięcioma stałymi filarami tematycznymi. Każdy opublikowany materiał wpisuje się w jeden z nich. Podejście to eliminuje efekt pustej kartki, skraca czas produkcji i buduje w głowie odbiorcy spójny obraz marki eksperckiej."),
      sp(),

      h2("Filar 1 – Edukacja kliniczna (\"Dlaczego tak, a nie inaczej?\")"),
      p("Wyjaśnianie mechanizmów patofizjologicznych, farmakologicznych i klinicznych w formie ciągów przyczynowo-skutkowych. Każde pytanie LDEK rozłożone na: co jest poprawne + dlaczego mechanizm leży u podstaw odpowiedzi. Buduje głębokie rozumienie zamiast mechanicznego zapamiętywania. Rezonuje z obydwoma segmentami."),
      p("Przykładowe tematy: mechanizm działania środków miejscowo znieczulających, patofizjologia zapalenia przyzębia, farmakologia antybiotyków stosowanych w stomatologii."),
      sp(),

      h2("Filar 2 – Taktyka egzaminacyjna (\"Jak zdać LDEK mądrzej, nie ciężej\")"),
      p("Content o strategii uczenia się: algorytm FSRS i jego przewaga nad tradycyjnymi metodami, zasada Pareto 80/20 w kontekście LDEK, jak czytać i interpretować pytania testowe, co zmienia się po likwidacji jawnej bazy pytań. Skierowany głównie do Pragmatyków."),
      p("Przykładowe tematy: jak zarządzać harmonogramem powtórek na 3 miesiące przed egzaminem, pięć najczęstszych błędów w strategii uczenia się do LDEK, co oznacza projekt UD384 dla studenta 5. roku."),
      sp(),

      h2("Filar 3 – Dowód społeczny (\"Oni zdali. Ty też możesz.\")"),
      p("Liczby i wyniki, które budują zaufanie: 790 169 odpowiedzi, 444 aktywnych użytkowników, poprawa wyników w kohortach pilotażowych. Testimoniale studentów, case studies przed i po wdrożeniu platformy. Ten filar pełni funkcję konwersji – szczególnie ważny w połączeniu z CTA."),
      p("Przykładowe tematy: historia studenta, który poprawił poprawność z 61% do 99,2%, statystyki platformy po pierwszym semestrze wdrożenia, screeny dashboardu z prawdziwymi wynikami."),
      sp(),

      h2("Filar 4 – Historia foundera (\"Tworzę to, czego sam potrzebowałem\")"),
      p("Twórca platformy jest jednocześnie studentem 2. roku kierunku lekarsko-dentystycznego na SUM w Zabrzu – co stanowi unikalny kredyt wiarygodności. Behind the scenes budowy platformy, dylematy produktowe, błędy i nauki. Buduje ludzką twarz marki i realizuje lejek wiem → lubię → ufam."),
      p("Przykładowe tematy: dlaczego postanowiłem zbudować Kurs na LDEK, najtrudniejsza decyzja techniczna przy budowie platformy, jak łączyć studia z prowadzeniem startupu."),
      sp(),

      h2("Filar 5 – Kontekst rynkowy (\"Co się dzieje w polskiej stomatologii\")"),
      p("Projekt UD384, zmiany w systemie egzaminacyjnym, rynek specjalizacji, statystyki zdawalności LDEK. Pozycjonuje markę jako podmiot, który rozumie branżę, a nie tylko sprzedaje kurs. Stosowany najrzadziej – maksymalnie raz na trzy tygodnie. Kluczowy kanał: LinkedIn i grupy studenckie na Facebooku."),
      sp(),
      hline(),

      // 4. KANAŁY
      h1("4. Wybór kanałów komunikacji"),
      p("Zgodnie z frameworkiem MWF: jeden kanał główny (hero channel) plus kanały dystrybucji wtórnej karmione repurposingiem. Jedna godzina tygodniowo nie pozwala na budowanie sześciu kanałów od zera – pozwala natomiast na stworzenie jednej dobrej treści i jej wielokrotne powielenie w różnych formatach."),
      sp(),
      kanalTable(),
      sp(),

      h2("Instagram – kanał główny"),
      p("Uzasadnienie wyboru: studenci stomatologii w wieku 22–28 lat (rdzeń bazy użytkowników, według danych platformy: Stoma Rok 1–2 to 292 z 444 aktywnych użytkowników) spędzają na Instagramie ponad 30 minut dziennie. Edukacyjny content medyczny osiąga bardzo wysoki zasięg organiczny w formacie Reels. Na Instagramie publikowane są zarówno Reels (format wideo, 60–90 sekund), karuzele (5–8 slajdów edukacyjnych, format ADHD-friendly) jak i Stories (behind the scenes, Q&A, ankiety – niski koszt produkcji)."),
      sp(),

      h2("TikTok – kanał zasięgowy (repurposing)"),
      p("Uzasadnienie wyboru: TikTok pełni wyłącznie funkcję lejka świadomości dla nowych użytkowników. Algorytm platformy promuje ekspercki content edukacyjny. Kluczowe założenie: TikTok zasilany jest wyłącznie repurposingiem materiałów z Instagrama z 24-godzinnym opóźnieniem. Zero dodatkowego czasu produkcji."),
      sp(),

      h2("Facebook – grupy studenckie"),
      p("Uzasadnienie wyboru: zamknięte grupy studentów stomatologii poszczególnych uczelni (SUM, WUM, GUMed, Wrocław) to środowisko wysokiej intencji zakupowej. Użytkownik, który zadaje tam pytanie o LDEK, aktywnie szuka rozwiązania. Aktywność w grupach (odpowiadanie na pytania + naturalne wspomnienie platformy) generuje konwersję nieporównywalnie wyższą niż reklama display."),
      sp(),

      h2("LinkedIn – kanał B2G i prestiżowy"),
      p("Uzasadnienie wyboru: LinkedIn nie dociera do studentów bezpośrednio – dociera do decydentów: dziekanów, prodziekanów ds. dydaktyki, kierowników katedr. To kanał otwierający drogę do sprzedaży pakietów uczelnianych (B2G). Treść: artykuły eksperckie oparte na danych z platformy, analizy zmian regulacyjnych (UD384), case study wdrożenia."),
      sp(),

      h2("Newsletter – retencja i konwersja"),
      p("Uzasadnienie wyboru: newsletter to jedyny kanał, gdzie marka komunikuje się z użytkownikiem bez pośrednictwa algorytmu. Realizuje dwa cele: konwersję (trial do płatnego) i retencję (płatny do odnowienia). Budowa listy mailingowej przez lead magnet: \"10 pytań LDEK, które 90% studentów odpowiada źle – i dlaczego tak jest\"."),
      sp(),
      hline(),

      // 5. HARMONOGRAM
      h1("5. Harmonogram komunikacji – Q3 2026 (lipiec – wrzesień)"),
      p("Wybrano Q3 2026, ponieważ jest to kwartał bezpośrednio poprzedzający komercyjny launch platformy (wrzesień 2026). Harmonogram oparty jest na trzech fazach o rosnącej intensywności: świadomość → zaangażowanie → konwersja. Skrót filarów: F1=edukacja kliniczna, F2=taktyka egzaminacyjna, F3=dowód społeczny, F4=founder story, F5=kontekst rynkowy."),
      p("Zasada produkcji zgodna z MWF: 1 godzina tygodniowo = 1 Reel (20 min) + 1 karuzela (20 min) + Stories z istniejących materiałów (10 min) + co drugi tydzień newsletter (10 min). TikTok i Facebook Grupy to cross-posting i aktywność – zero tworzenia od zera."),
      sp(),

      h2("Lipiec 2026 – faza: Świadomość i edukacja"),
      p("Cel fazy: budowanie bazy obserwujących i ustalenie głosu marki. Brak sprzedaży – wyłącznie dostarczanie wartości."),
      sp(),
      schedTable("LIPIEC 2026", "Świadomość", [
        ["Instagram Reels", "F1", "F2", "F1", "F3", "\"Dlaczego amlodypina, nie nifedypina?\" | \"Jak uczyć się 3h, nie 8h\""],
        ["Instagram Karuzele", "F2", "F1", "F3", "F4", "\"5 błędów w nauce do LDEK\" | \"444 studentów – historia\""],
        ["Instagram Stories", "F4 x3", "F4 x3", "Q&A x3", "F4 x3", "Behind the scenes, ankiety: co najbardziej stresuje przed LDEK?"],
        ["TikTok", "= IG", "= IG", "= IG", "= IG", "Cross-posting z 24h opóźnieniem"],
        ["Facebook Grupy", "2x", "2x", "2x", "2x", "Odpowiedzi na pytania o LDEK w grupach SUM, WUM, GUMed"],
        ["LinkedIn", "F5", "—", "F3", "—", "Projekt UD384 i jego znaczenie | Dane z platformy"],
        ["Newsletter", "—", "Wysyłka #1", "—", "Wysyłka #2", "#1: tip kliniczny + historia platformy | #2: FSRS – jak działa algorytm"],
      ]),
      sp(),

      h2("Sierpień 2026 – faza: Zaangażowanie i budowanie listy"),
      p("Cel fazy: aktywacja lead magnetu, budowa listy mailowej, pierwsze sygnały o zbliżającym się starcie. Wzrost intensywności komunikacji o ok. 20%."),
      sp(),
      schedTable("SIERPIEŃ 2026", "Zaangażowanie", [
        ["Instagram Reels", "F1", "F2", "F3 🚀", "F1", "Tip kliniczny | \"Jak czytać pytania LDEK\" | Launch lead magnetu"],
        ["Instagram Karuzele", "F2", "F3", "F1", "F2", "Statystyki platformy | Biochemia krok po kroku | Jak działa FSRS"],
        ["Instagram Stories", "Ankieta F2", "CTA lead magnet", "F4 + CTA", "Countdown", "Countdown do startu, link do PDF, Q&A kliniczne"],
        ["TikTok", "= IG", "= IG", "= IG", "= IG", "Cross-posting bez zmian"],
        ["Facebook Grupy", "2x + fanpage", "2x + fanpage", "2x + fanpage", "2x + fanpage", "Udostępnienie lead magnetu w grupach – moment wysokiej konwersji"],
        ["LinkedIn", "F3", "F5", "F3", "F5", "Dane platformy dla uczelni | Zmiany LDEK i programy studiów"],
        ["Newsletter", "—", "Wysyłka #3", "—", "Wysyłka #4", "#3: lead magnet + tip | #4: \"Za 4 tygodnie startujemy\""],
      ]),
      sp(),

      h2("Wrzesień 2026 – faza: Konwersja i launch"),
      p("Cel fazy: zamknięcie pierwszych płatnych subskrypcji. Content z wyraźnym CTA. Intensywność maksymalna w tygodniach 3 i 4."),
      sp(),
      schedTable("WRZESIEŃ 2026", "Launch", [
        ["Instagram Reels", "F1", "F3", "LAUNCH + F3", "LAUNCH + F2", "Tip kliniczny | Social proof | \"Kurs na LDEK jest dostępny\" | Tutorial"],
        ["Instagram Karuzele", "F3", "F1", "LAUNCH", "F2", "Wyniki beta-testerów | Mechanizm LDEK | Co zawiera platforma"],
        ["Instagram Stories", "Countdown 21 dni", "Countdown 14 dni", "LIVE launch + FAQ", "Testimoniale", "Daily countdown, screeny dashboardu, pierwsi użytkownicy"],
        ["TikTok", "= IG", "= IG", "= IG + LAUNCH", "= IG + LAUNCH", "W tyg. 3–4 dodatkowy TikTok natywny: unboxing platformy"],
        ["Facebook Grupy", "2x", "2x", "Launch post + grupy", "Konwersja + grupy", "Post startowy w każdej grupie z linkiem i kodem early-bird"],
        ["LinkedIn", "F3", "F5", "LAUNCH B2G", "F3 + B2G", "\"Jak technologia zmienia przygotowanie do LDEK\" | Propozycja dla uczelni"],
        ["Newsletter", "—", "Wysyłka #5", "Wysyłka LAUNCH", "Follow-up", "#5: \"Za tydzień startujemy\" | LAUNCH: wszystko o platformie + CTA | Follow-up: FOMO"],
      ]),
      sp(),
      hline(),

      // 6. PODSUMOWANIE
      h1("6. Podsumowanie"),
      p("Strategia content marketingowa Kurs na LDEK opiera się na trzech filarach: (1) jeden mocny kanał główny (Instagram) zamiast chaotycznej obecności wszędzie, (2) system repurposingu, który pozwala tworzyć treści dla pięciu kanałów w oparciu o jeden materiał wyjściowy, (3) spójne filary tematyczne eliminujące efekt pustej kartki i budujące w głowie odbiorcy obraz marki eksperckiej."),
      p("Q3 2026 podzielony jest na trzy wyraźne fazy o rosnącej intensywności: lipiec (świadomość, zero sprzedaży), sierpień (zaangażowanie i lead magnet), wrzesień (launch i konwersja). Harmonogram jest skalibrowany na około 1 godzinę pracy tygodniowo i nie zakłada tworzenia osobnych treści dla każdego kanału."),
      p("Wybór kanałów jest oparty na danych demograficznych użytkowników platformy i specyfice każdej platformy: Instagram (zasięg i engagement w grupie 22–28 lat), TikTok (świadomość nowych użytkowników przez repurposing), Facebook Grupy (high-intent acquisition), LinkedIn (ścieżka B2G i instytucjonalna), Newsletter (retencja i konwersja bez pośrednictwa algorytmu)."),
    ]
  }]
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync("/home/claude/task3_ludzki.docx", buf);
  console.log("OK task3");
});
