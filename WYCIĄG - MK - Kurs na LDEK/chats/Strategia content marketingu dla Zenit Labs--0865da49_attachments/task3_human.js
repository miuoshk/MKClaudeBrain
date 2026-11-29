const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  AlignmentType, BorderStyle, WidthType, ShadingType, LevelFormat,
  VerticalAlign
} = require('docx');
const fs = require('fs');

const B = { style: BorderStyle.SINGLE, size: 4, color: "000000" };
const BORDERS = { top: B, bottom: B, left: B, right: B };
const BT = { style: BorderStyle.SINGLE, size: 8, color: "000000" };
const THIN = { style: BorderStyle.SINGLE, size: 2, color: "000000" };
const THIN_BORDERS = { top: THIN, bottom: THIN, left: THIN, right: THIN };

const TNR = "Times New Roman";

function h1(t) {
  return new Paragraph({
    spacing: { before: 400, after: 120 },
    children: [new TextRun({ text: t, bold: true, size: 26, font: TNR })]
  });
}
function h2(t) {
  return new Paragraph({
    spacing: { before: 280, after: 80 },
    children: [new TextRun({ text: t, bold: true, size: 24, font: TNR, underline: {} })]
  });
}
function p(t, opts = {}) {
  return new Paragraph({
    spacing: { before: 60, after: 60 },
    children: [new TextRun({ text: t, size: 22, font: TNR, ...opts })]
  });
}
function bull(t) {
  return new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { before: 40, after: 40 },
    children: [new TextRun({ text: t, size: 22, font: TNR })]
  });
}
function spacer() { return new Paragraph({ spacing: { before: 80 } }); }

function hdr(texts, widths) {
  return new TableRow({
    children: texts.map((t, i) => new TableCell({
      borders: BORDERS,
      width: { size: widths[i], type: WidthType.DXA },
      shading: { fill: "DDDDDD", type: ShadingType.CLEAR },
      margins: { top: 60, bottom: 60, left: 100, right: 100 },
      children: [new Paragraph({ children: [new TextRun({ text: t, bold: true, size: 20, font: TNR })] })]
    }))
  });
}
function row(texts, widths, shaded = false) {
  return new TableRow({
    children: texts.map((t, i) => new TableCell({
      borders: THIN_BORDERS,
      width: { size: widths[i], type: WidthType.DXA },
      shading: { fill: shaded ? "F5F5F5" : "FFFFFF", type: ShadingType.CLEAR },
      margins: { top: 60, bottom: 60, left: 100, right: 100 },
      children: [new Paragraph({ children: [new TextRun({ text: t, size: 20, font: TNR })] })]
    }))
  });
}

const doc = new Document({
  numbering: {
    config: [{
      reference: "bullets",
      levels: [{ level: 0, format: LevelFormat.BULLET, text: "-", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 600, hanging: 300 } } } }]
    }]
  },
  styles: { default: { document: { run: { font: TNR, size: 22 } } } },
  sections: [{
    properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
    children: [

      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 60 }, children: [new TextRun({ text: "Miłosz Krysiak, Alan Bojarski, Nicole Trzcińska", bold: true, size: 24, font: TNR })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 60 }, children: [new TextRun({ text: "Platforma: Kurs na LDEK", bold: true, size: 24, font: TNR })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 60 }, children: [new TextRun({ text: "Zadanie 3 — Strategia content marketingowa", size: 22, font: TNR })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 60 }, children: [new TextRun({ text: "Podstawa: Podcast Mała Wielka Firma, odcinek 538 — \"Jak budować markę eksperta, mając godzinę tygodniowo na content?\" (Marek Jankowski, 16.03.2026)", size: 20, font: TNR, italics: true })] }),

      new Paragraph({ spacing: { before: 200, after: 200 }, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "000000" } }, children: [] }),

      // WSTĘP
      h1("Wstęp"),
      p("Poniższa strategia content marketingowa wynika bezpośrednio z odcinka 538 podcastu Mała Wielka Firma, w którym Marek Jankowski prezentuje framework budowania marki eksperta przy ograniczonym czasie na tworzenie treści. Kluczowe założenie podcastu: zamiast tworzyć wiele treści na wielu kanałach jednocześnie, należy wybrać jeden kanał główny i systematycznie repurposować z niego materiały na pozostałe. Poniższy dokument stosuje ten framework do specyfiki Kurs na LDEK — platformy edukacyjnej dla studentów stomatologii przygotowujących się do Lekarsko-Dentystycznego Egzaminu Końcowego."),
      spacer(),
      p("Strategia jest zbudowana wokół dwóch segmentów zidentyfikowanych w Zadaniu 2: High-achieverów (osoby walczące o prestiżowe specjalizacje, wynik >85%) oraz Pragmatyków (osoby dążące do sprawnego zaliczenia LDEK i uzyskania PWZ). Oba segmenty są obecne na tych samych kanałach, ale reagują na różne typy komunikatu — strategia uwzględnia to na poziomie filarów tematycznych, nie przez tworzenie osobnych kont."),

      // 1. OBSZARY TEMATYCZNE
      h1("1. Obszary tematyczne (filary contentu)"),
      p("Zgodnie z frameworkiem MWF, zamiast wymyślać nowy temat do każdej publikacji, platforma operuje stałymi filarami tematycznymi. Każda treść — post, Reel, newsletter — wpisuje się w jeden z pięciu poniższych obszarów. Pozwala to tworzyć treści szybko i budować spójny wizerunek eksperta."),
      spacer(),

      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [600, 2400, 3360, 1800, 1200],
        rows: [
          hdr(["Nr", "Nazwa filaru", "Opis", "Główny segment", "Priorytet"], [600, 2400, 3360, 1800, 1200]),
          row(["F1", "Edukacja kliniczna", "Wyjaśnianie mechanizmów patofizjologicznych i klinicznych w formie ciągów przyczynowo-skutkowych. Odpowiedź na pytanie LDEK + wyjaśnienie mechanizmu leżącego u podstaw. Format: \"dlaczego tak, a nie inaczej\".", "Oba segmenty", "Najwyższy"], [600, 2400, 3360, 1800, 1200]),
          row(["F2", "Taktyka egzaminacyjna", "Strategia uczenia się: algorytm FSRS, zasada Pareto 80/20 w kontekście LDEK, jak korzystać z platformy efektywnie, co zmienia likwidacja jawnej bazy pytań. Odpowiedź na pytanie: jak się do tego zabrać.", "Pragmatycy", "Wysoki"], [600, 2400, 3360, 1800, 1200], true),
          row(["F3", "Dowód społeczny", "Liczby z platformy: 790 169 odpowiedzi, 444 użytkowników, wyniki kohortowe per rok studiów. Testimoniale studentów. Social proof jako waluta zaufania — kluczowy szczególnie przy wejściu na rynek.", "Oba (konwersja)", "Najwyższy"], [600, 2400, 3360, 1800, 1200]),
          row(["F4", "Founder story", "Miłosz jako student SUM i twórca platformy — unikalny kredyt wiarygodności. Behind-the-scenes buildu, historia powstania, dylematy. Buduje lejek wiem→lubię→ufam (wg MWF). Rzadko stosowany przez konkurencję.", "High-achievers", "Średni"], [600, 2400, 3360, 1800, 1200], true),
          row(["F5", "Kontekst rynkowy", "Projekt UD384, likwidacja jawnej bazy pytań, rynek specjalizacji. Pozycjonuje platformę jako markę rozumiejącą branżę. Buduje autorytet, przyciąga uwagę B2G. Stosowany maksymalnie 1× na 3 tygodnie.", "Oba (świadomość)", "Niski"], [600, 2400, 3360, 1800, 1200]),
        ]
      }),

      // 2. WYBÓR KANAŁÓW
      h1("2. Wybór kanałów komunikacji"),
      p("Framework MWF zakłada jeden kanał główny (\"hero channel\") i kanały dystrybucji wtórnej, zasilane repurposingiem materiałów z kanału głównego. Oznacza to, że godzina pracy tygodniowo nie jest rozpraszana na sześć platform — jedna dobrze zrobiona treść pojawia się w sześciu formatach."),
      spacer(),

      h2("2.1 Instagram — kanał główny"),
      p("Uzasadnienie: studenci stomatologii (22–28 lat) stanowią rdzeń bazy użytkowników. Wg danych własnych platformy Stoma Rok 1–2 to 292 z 444 aktywnych użytkowników. Kohorta wiekowa 22–28 lat spędza na Instagramie ponad 30 minut dziennie. Karuzele i Reels na IG mają najwyższy organiczny zasięg edukacyjny w segmencie health/medtech w Polsce."),
      bull("Reels (60–90 sek.) — 1× tygodniowo — filar F1 lub F2. Hook w pierwszych 3 sekundach. Format: pytanie LDEK → animacja procesu → wyjaśnienie mechanizmu."),
      bull("Karuzele (5–8 slajdów) — 1× tygodniowo — filar F1, F3 lub F5. Jeden fakt na slajd. Krótkie zdania."),
      bull("Stories — 3–4× tygodniowo — filar F4 (Q&A, ankiety, behind the scenes). Niski koszt produkcji."),
      bull("Highlights skategoryzowane: LDEK 2025, Jak się uczyć, Wyniki, O nas."),
      spacer(),

      h2("2.2 TikTok — kanał zasięgowy"),
      p("Uzasadnienie: TikTok pełni funkcję lejka świadomości, nie konwersji. Algorytm promuje ekspercki content edukacyjny (#MedTok, #LearnOnTikTok) i pozwala dotrzeć do studentów, którzy jeszcze nie wiedzą, że potrzebują platformy. Koszt produkcji: zero — to repurposing Reelsów z Instagrama z 24h opóźnieniem."),
      bull("Częstotliwość: 3× tygodniowo — te same wideo co na IG Reels, bez dodatkowej pracy."),
      bull("Nie budujemy osobnego TikToka od zera. Wyłącznie cross-posting."),
      spacer(),

      h2("2.3 Facebook — grupy studenckie"),
      p("Uzasadnienie: grupy FB studentów stomatologii SUM, WUM, GUMed, Wrocław to miejsce, gdzie użytkownicy realnie pytają o LDEK i szukają poleceń. Obecność w grupach przez wartościową odpowiedź + naturalne wspomnienie platformy jest niskokosztowym kanałem z wysoką konwersją (pytający aktywnie szuka rozwiązania)."),
      bull("Fanpage Kurs na LDEK: repurposing karuzeli z IG — 2× tygodniowo."),
      bull("Aktywność w grupach studenckich: odpowiedzi na pytania o LDEK — 2–3× tygodniowo (~10 min/tydz.)."),
      spacer(),

      h2("2.4 LinkedIn — kanał B2G i prestiżowy"),
      p("Uzasadnienie: LinkedIn nie dociera do studentów bezpośrednio — dociera do decydentów (dziekani, prodziekani ds. dydaktyki). To kanał B2G, otwierający drogę do sprzedaży pakietów uczelnianych. Dodatkowo High-achievers sprawdzają LinkedIn przed zakupem kursu — profil firmy to element due diligence."),
      bull("Częstotliwość: 1× tygodniowo — długa forma, dane z platformy, projekt UD384, case study."),
      bull("Ton: instytucjonalny i ekspercki. Brak lifehacków egzaminacyjnych."),
      spacer(),

      h2("2.5 Newsletter — kanał retencji i konwersji"),
      p("Uzasadnienie: newsletter to jedyny kanał bez algorytmu pośrodku — marka mówi do użytkownika bezpośrednio (wg MWF: najważniejsze aktywo biznesowe). Dla Kurs na LDEK pełni funkcję konwersji (trial→płatny) i retencji (płatny→odnowienie)."),
      bull("Częstotliwość: 1× na 2 tygodnie."),
      bull("Struktura: 1 tip kliniczny (F1) + aktualizacja platformy + wynik użytkownika (F3) + CTA."),
      bull("Lead magnet do budowy listy: \"10 pytań LDEK, które 90% studentów odpowiada źle — i dlaczego\" — bezpłatny PDF na landing page."),

      // 3. HARMONOGRAM
      h1("3. Harmonogram komunikacji — Q3 2026 (lipiec–wrzesień)"),
      p("Q3 2026 to kwartał strategiczny: wrzesień 2026 to planowany launch komercyjny platformy. Harmonogram uwzględnia trzy fazy rosnącej intensywności."),
      spacer(),
      p("Zasada produkcji (wg MWF, odc. 538): 1 godzina tygodniowo = 1 Reel (20 min) + 1 karuzela (20 min) + Stories z materiałów istniejących (10 min) + newsletter co 2 tygodnie (10 min). Reszta to cross-posting i repurposing. Jeden Reel → TikTok → fragment do karuzeli → cytat do Stories → akapit do newslettera. Nie pięć treści — jedna treść w pięciu opakowaniach.", { italics: true }),
      spacer(),

      h2("LIPIEC 2026 — faza świadomości"),
      p("Cel: budowanie bazy obserwujących i ustalenie głosu marki. Zero pitchowania i sprzedaży."),
      spacer(),

      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [1400, 1400, 1400, 1400, 1400, 2360],
        rows: [
          hdr(["Kanał", "Tydz. 1", "Tydz. 2", "Tydz. 3", "Tydz. 4", "Przykładowe tematy"], [1400, 1400, 1400, 1400, 1400, 2360]),
          row(["Instagram Reels", "F1", "F2", "F1", "F3", "\"Dlaczego amlodypina?\" | \"Jak uczyć się 3h nie 8h\" | \"800K odpowiedzi\""], [1400, 1400, 1400, 1400, 1400, 2360]),
          row(["Instagram Karuzele", "F2", "F1", "F3", "F4", "\"5 błędów w nauce do LDEK\" | \"Patofizjologia przyzębia\" | \"444 studentów. Historia.\""], [1400, 1400, 1400, 1400, 1400, 2360], true),
          row(["Instagram Stories", "F4 ×3", "F4 ×3", "Q&A ×3", "F4 ×3", "Behind the scenes buildu, ankiety: co najbardziej stresuje przed LDEK"], [1400, 1400, 1400, 1400, 1400, 2360]),
          row(["TikTok", "= IG", "= IG", "= IG", "= IG", "Cross-posting z 24h opóźnieniem — zero dodatkowej pracy"], [1400, 1400, 1400, 1400, 1400, 2360], true),
          row(["Facebook grupy", "2× aktyw.", "2× aktyw.", "2× aktyw.", "2× aktyw.", "Odpowiedzi na pytania o LDEK w grupach SUM, WUM, GUMed"], [1400, 1400, 1400, 1400, 1400, 2360]),
          row(["LinkedIn", "F5", "—", "F3", "—", "\"Projekt UD384 i co to oznacza\" | \"800K odpowiedzi — dane\""], [1400, 1400, 1400, 1400, 1400, 2360], true),
          row(["Newsletter", "—", "Wysyłka #1", "—", "Wysyłka #2", "#1: Tip kliniczny + historia | #2: Jak działa FSRS + statystyki"], [1400, 1400, 1400, 1400, 1400, 2360]),
        ]
      }),
      spacer(),

      h2("SIERPIEŃ 2026 — faza zaangażowania i budowania listy"),
      p("Cel: aktywacja lead magnetu, budowa listy mailowej, pierwsze wzmianki o starcie. Intensywność o ~20% wyższa niż w lipcu."),
      spacer(),

      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [1400, 1400, 1400, 1400, 1400, 2360],
        rows: [
          hdr(["Kanał", "Tydz. 1", "Tydz. 2", "Tydz. 3", "Tydz. 4", "Przykładowe tematy"], [1400, 1400, 1400, 1400, 1400, 2360]),
          row(["Instagram Reels", "F1", "F2", "F3 🚀", "F1", "\"Mech. zapalenia przyzębia\" | \"Jak czytać pytania LDEK\" | Launch lead magnetu"], [1400, 1400, 1400, 1400, 1400, 2360]),
          row(["Instagram Karuzele", "F2", "F3", "F1", "F2", "Statystyki platformy | Biochemia szkliwa | Jak działa Spaced Repetition"], [1400, 1400, 1400, 1400, 1400, 2360], true),
          row(["Instagram Stories", "Ankieta F2", "Lead magnet CTA", "F4 ×2 + CTA", "Countdown launch", "Countdown do startu, link do PDF, Q&A kliniczne"], [1400, 1400, 1400, 1400, 1400, 2360]),
          row(["TikTok", "= IG", "= IG", "= IG", "= IG", "Cross-posting bez zmian"], [1400, 1400, 1400, 1400, 1400, 2360], true),
          row(["Facebook", "2× + fanpage", "2× + fanpage", "2× + fanpage", "2× + fanpage", "Udostępnienie lead magnetu w grupach studenckich — moment wysokiej konwersji"], [1400, 1400, 1400, 1400, 1400, 2360]),
          row(["LinkedIn", "F3", "F5", "F3", "F5", "Dane platformy dla uczelni | Zmiany LDEK i programy studiów"], [1400, 1400, 1400, 1400, 1400, 2360], true),
          row(["Newsletter", "—", "Wysyłka #3", "—", "Wysyłka #4", "#3: Lead magnet + tip | #4: Za 4 tyg. startujemy. Oto co przygotowałem."], [1400, 1400, 1400, 1400, 1400, 2360]),
        ]
      }),
      spacer(),

      h2("WRZESIEŃ 2026 — faza konwersji i launchu"),
      p("Cel: zamknięcie pierwszych płatnych subskrypcji. Wyraźne CTA. Intensywność maksymalna w tygodniach 3–4."),
      spacer(),

      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [1400, 1400, 1400, 1400, 1400, 2360],
        rows: [
          hdr(["Kanał", "Tydz. 1", "Tydz. 2", "Tydz. 3 🚀", "Tydz. 4 🚀", "Przykładowe tematy"], [1400, 1400, 1400, 1400, 1400, 2360]),
          row(["Instagram Reels", "F1", "F3", "LAUNCH + F3", "LAUNCH + F2", "Tip kliniczny | Social proof | \"Kurs na LDEK jest już dostępny\" | Tutorial"], [1400, 1400, 1400, 1400, 1400, 2360]),
          row(["Instagram Karuzele", "F3", "F1", "LAUNCH", "F2", "Wyniki beta-testerów | Mechanizm LDEK | Co zawiera platforma | Jak zacząć"], [1400, 1400, 1400, 1400, 1400, 2360], true),
          row(["Instagram Stories", "Countdown 21 dni", "Countdown 14 dni", "LIVE launch + FAQ", "Testimoniale", "Daily countdown, pierwsi użytkownicy, screeny dashboardu"], [1400, 1400, 1400, 1400, 1400, 2360]),
          row(["TikTok", "= IG", "= IG", "= IG + LAUNCH", "= IG + LAUNCH", "Tyg. 3–4: dodatkowy natywny TikTok: unboxing platformy"], [1400, 1400, 1400, 1400, 1400, 2360], true),
          row(["Facebook", "2× grupy", "2× grupy", "Launch post + grupy", "Konwersja + grupy", "Post startowy w każdej grupie studenckiej z linkiem i kodem early-bird"], [1400, 1400, 1400, 1400, 1400, 2360]),
          row(["LinkedIn", "F3", "F5", "LAUNCH B2G", "F3 + B2G", "\"Jak technologia zmienia przygotowanie do LDEK\" | Propozycja dla uczelni"], [1400, 1400, 1400, 1400, 1400, 2360], true),
          row(["Newsletter", "—", "Wysyłka #5", "Wysyłka LAUNCH", "Follow-up", "#5: Za tydz. startujemy | LAUNCH: wszystko + CTA | Follow-up: testimoniale + FOMO"], [1400, 1400, 1400, 1400, 1400, 2360]),
        ]
      }),

      // PODSUMOWANIE
      h1("4. Podsumowanie"),
      p("Poniższa tabela syntetyzuje strategię kanalową w jednym widoku."),
      spacer(),

      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [1600, 1800, 1600, 2000, 2360],
        rows: [
          hdr(["Kanał", "Rola", "Segment", "Częstotliwość / tydz.", "Główne filary"], [1600, 1800, 1600, 2000, 2360]),
          row(["Instagram (hero)", "Budowanie marki + konwersja", "Oba segmenty", "2× Reels + 2× karuzela + 3–4× Stories", "F1, F2, F3, F4"], [1600, 1800, 1600, 2000, 2360]),
          row(["TikTok", "Zasięg i świadomość", "Oba (nowi)", "3× (repurposing IG)", "F1, F2"], [1600, 1800, 1600, 2000, 2360], true),
          row(["Facebook grupy", "Pozyskanie intent-based", "Oba (aktywni)", "2–3× aktywność", "F3, F2"], [1600, 1800, 1600, 2000, 2360]),
          row(["LinkedIn", "B2G + prestiż", "Uczelnie + HA", "1× post/artykuł", "F3, F5"], [1600, 1800, 1600, 2000, 2360], true),
          row(["Newsletter", "Retencja + konwersja", "Oba (lista)", "1× / 2 tygodnie", "F1, F3 + CTA"], [1600, 1800, 1600, 2000, 2360]),
        ]
      }),
      spacer(),
      p("Kluczowa zasada wynikająca z odcinka 538 MWF: marka eksperta buduje się przez konsekwencję, nie przez zasięg. Lepiej publikować 2× tygodniowo przez 12 miesięcy niż 7× przez miesiąc i następnie znikać. Powyższy harmonogram jest skalibrowany na 1 godzinę pracy tygodniowo dzięki systemowi repurposingu — nie pięć oddzielnych treści, lecz jedna treść w pięciu odsłonach."),
    ]
  }]
});

Packer.toBuffer(doc).then(buf => { fs.writeFileSync("/home/claude/task3_human.docx", buf); console.log("OK"); });
