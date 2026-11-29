const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  AlignmentType, HeadingLevel, LevelFormat, BorderStyle, WidthType,
  ShadingType, VerticalAlign, PageBreak
} = require('docx');
const fs = require('fs');

const TEAL = "1B6B5E";
const GOLD = "C9A84C";
const LIGHT_TEAL = "E8F4F1";
const LIGHT_GOLD = "FDF6E3";
const DARK = "1A1A1A";
const MID = "4A4A4A";
const BORDER = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const BORDERS = { top: BORDER, bottom: BORDER, left: BORDER, right: BORDER };
const NO_BORDER = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const NO_BORDERS = { top: NO_BORDER, bottom: NO_BORDER, left: NO_BORDER, right: NO_BORDER };

function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 360, after: 180 },
    children: [new TextRun({ text, bold: true, size: 32, color: TEAL, font: "Arial" })]
  });
}

function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 300, after: 120 },
    children: [new TextRun({ text, bold: true, size: 26, color: DARK, font: "Arial" })]
  });
}

function h3(text) {
  return new Paragraph({
    spacing: { before: 240, after: 80 },
    children: [new TextRun({ text, bold: true, size: 22, color: TEAL, font: "Arial" })]
  });
}

function body(text, opts = {}) {
  return new Paragraph({
    spacing: { before: 60, after: 80 },
    children: [new TextRun({ text, size: 22, color: MID, font: "Arial", ...opts })]
  });
}

function bodyBold(text) {
  return body(text, { bold: true, color: DARK });
}

function bullet(text, bold = false) {
  return new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { before: 40, after: 40 },
    children: [new TextRun({ text, size: 22, color: MID, font: "Arial", bold })]
  });
}

function spacer(before = 120) {
  return new Paragraph({ spacing: { before } });
}

function divider() {
  return new Paragraph({
    spacing: { before: 200, after: 200 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: TEAL, space: 1 } },
    children: []
  });
}

function highlight(text, bg = LIGHT_TEAL, color = TEAL) {
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [9360],
    rows: [
      new TableRow({
        children: [
          new TableCell({
            borders: NO_BORDERS,
            width: { size: 9360, type: WidthType.DXA },
            shading: { fill: bg.replace("#", ""), type: ShadingType.CLEAR },
            margins: { top: 140, bottom: 140, left: 200, right: 200 },
            children: [new Paragraph({
              children: [new TextRun({ text, size: 22, color: color.replace("#", ""), font: "Arial", italics: true })]
            })]
          })
        ]
      })
    ]
  });
}

function cell(text, bg, bold = false, color = DARK, fontSize = 20) {
  return new TableCell({
    borders: BORDERS,
    width: { size: 0, type: WidthType.AUTO },
    shading: { fill: bg, type: ShadingType.CLEAR },
    margins: { top: 100, bottom: 100, left: 120, right: 120 },
    verticalAlign: VerticalAlign.CENTER,
    children: [new Paragraph({
      children: [new TextRun({ text, bold, size: fontSize, color, font: "Arial" })]
    })]
  });
}

// ========= CONTENT =========

const doc = new Document({
  numbering: {
    config: [
      {
        reference: "bullets",
        levels: [{
          level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      }
    ]
  },
  styles: {
    default: { document: { run: { font: "Arial", size: 22 } } },
    paragraphStyles: [
      {
        id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 32, bold: true, font: "Arial", color: TEAL },
        paragraph: { spacing: { before: 360, after: 180 }, outlineLevel: 0 }
      },
      {
        id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 26, bold: true, font: "Arial", color: DARK },
        paragraph: { spacing: { before: 300, after: 120 }, outlineLevel: 1 }
      }
    ]
  },
  sections: [{
    properties: {
      page: {
        size: { width: 11906, height: 16838 },
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
      }
    },
    children: [
      // ===== STRONA TYTUŁOWA =====
      new Paragraph({
        spacing: { before: 600, after: 120 },
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: "ZENIT LABS", size: 44, bold: true, color: TEAL, font: "Arial" })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 80 },
        children: [new TextRun({ text: "Kurs na LDEK", size: 32, color: GOLD, font: "Arial", bold: true })]
      }),
      divider(),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 240, after: 120 },
        children: [new TextRun({ text: "STRATEGIA CONTENT MARKETINGOWA", size: 28, bold: true, color: DARK, font: "Arial" })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 60 },
        children: [new TextRun({ text: "Task 3 | Akademia Leona Koźmińskiego", size: 22, color: MID, font: "Arial" })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 400 },
        children: [new TextRun({ text: "Miłosz Krysiak, Alan Bojarski, Nicole Trzcińska", size: 22, color: MID, font: "Arial" })]
      }),
      highlight(
        "Opracowanie oparte na frameworku podcastu Mała Wielka Firma (odc. 538): " +
        "\"Jak budować markę eksperta, mając GODZINĘ tygodniowo na content?\" — " +
        "Marek Jankowski. Kluczowe przesłanie odcinka: systematyczność i jeden mocny " +
        "kanał główny (\"hero channel\") dają więcej niż chaotyczna obecność wszędzie. " +
        "Poniższa strategia jest budowana dokładnie w tej logice.",
        LIGHT_TEAL, TEAL
      ),
      spacer(400),

      // ===== 1. WSTĘP =====
      h1("1. Punkt wyjścia: segmenty i ich bóle"),
      body(
        "Zanim wybierze się narzędzia i ustawi harmonogram, trzeba wiedzieć, do kogo się mówi. " +
        "W oparciu o przeprowadzoną segmentację behawioralną i celową (Task 2) Kurs na LDEK obsługuje " +
        "dwie wyraźnie odrębne podgrupy użytkowników, które różnią się zarówno motywacją, jak i wrażliwością cenową."
      ),
      spacer(80),

      // Tabela segmentów
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [1500, 3930, 3930],
        rows: [
          new TableRow({
            children: [
              new TableCell({
                borders: BORDERS,
                width: { size: 1500, type: WidthType.DXA },
                shading: { fill: TEAL, type: ShadingType.CLEAR },
                margins: { top: 100, bottom: 100, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun({ text: "Wymiar", bold: true, size: 20, color: "FFFFFF", font: "Arial" })] })]
              }),
              new TableCell({
                borders: BORDERS,
                width: { size: 3930, type: WidthType.DXA },
                shading: { fill: TEAL, type: ShadingType.CLEAR },
                margins: { top: 100, bottom: 100, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun({ text: "High-achievers", bold: true, size: 20, color: "FFFFFF", font: "Arial" })] })]
              }),
              new TableCell({
                borders: BORDERS,
                width: { size: 3930, type: WidthType.DXA },
                shading: { fill: TEAL, type: ShadingType.CLEAR },
                margins: { top: 100, bottom: 100, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun({ text: "Pragmatycy", bold: true, size: 20, color: "FFFFFF", font: "Arial" })] })]
              })
            ]
          }),
          new TableRow({
            children: [
              cell("Cel", LIGHT_TEAL, true, TEAL, 19),
              cell("Specjalizacja prestiżowa (ortodoncja, ch. szczęk.), wynik >85%", "FFFFFF", false, MID, 19),
              cell("Zdać LDEK, uzyskać PWZ, wejść na rynek prywatny", "FFFFFF", false, MID, 19)
            ]
          }),
          new TableRow({
            children: [
              cell("Presja", LIGHT_TEAL, true, TEAL, 19),
              cell("Bardzo wysoka — każdy punkt się liczy", "FFFFFF", false, MID, 19),
              cell("Umiarkowana — ważna efektywność i czas", "FFFFFF", false, MID, 19)
            ]
          }),
          new TableRow({
            children: [
              cell("Content, który rezonuje", LIGHT_TEAL, true, TEAL, 19),
              cell("Dowody przewagi: dane, wyniki, mechanizmy kliniczne, nauka głęboka", "FFFFFF", false, MID, 19),
              cell("Oszczędność czasu, konkretność, lifehacki egzaminacyjne, social proof", "FFFFFF", false, MID, 19)
            ]
          }),
          new TableRow({
            children: [
              cell("Wrażliwość cenowa", LIGHT_TEAL, true, TEAL, 19),
              cell("Niska — kupią premium, jeśli widzą ROI", "FFFFFF", false, MID, 19),
              cell("Wyższa — musi być wiadomo za co płacą", "FFFFFF", false, MID, 19)
            ]
          })
        ]
      }),
      spacer(80),
      body(
        "Kluczowy wniosek: oba segmenty znajdziemy na tych samych platformach, ale reagują na inny typ komunikatu. " +
        "Strategia contentowa musi to uwzględniać — nie przez tworzenie osobnych kont, " +
        "lecz przez świadome czerpanie z różnych filarów tematycznych w każdym poście."
      ),
      divider(),

      // ===== 2. OBSZARY TEMATYCZNE =====
      h1("2. Obszary tematyczne (filary contentu)"),
      body(
        "Zgodnie z frameworkiem MWF — zamiast tworzyć nowy temat do każdego posta — platforma operuje " +
        "stałymi filarami tematycznymi. Każdy post, Reel, czy newsletter wpisuje się w jeden z pięciu obszarów. " +
        "To pozwala tworzyć treści szybko (nie wymyśla się koła od nowa) i budować w głowie odbiorcy " +
        "spójny obraz eksperta."
      ),
      spacer(100),

      // FILAR 1
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [400, 8960],
        rows: [
          new TableRow({
            children: [
              new TableCell({
                borders: NO_BORDERS,
                width: { size: 400, type: WidthType.DXA },
                shading: { fill: TEAL, type: ShadingType.CLEAR },
                margins: { top: 120, bottom: 120, left: 80, right: 80 },
                verticalAlign: VerticalAlign.CENTER,
                children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "1", bold: true, size: 36, color: "FFFFFF", font: "Arial" })] })]
              }),
              new TableCell({
                borders: NO_BORDERS,
                width: { size: 8960, type: WidthType.DXA },
                shading: { fill: LIGHT_TEAL, type: ShadingType.CLEAR },
                margins: { top: 120, bottom: 120, left: 200, right: 120 },
                children: [
                  new Paragraph({ children: [new TextRun({ text: "EDUKACJA KLINICZNA — \"Dlaczego tak, a nie inaczej?\"", bold: true, size: 24, color: TEAL, font: "Arial" })] }),
                  new Paragraph({ spacing: { before: 60 }, children: [new TextRun({ text: "Wyjaśnianie mechanizmów patofizjologicznych, farmakologii i kliniki — nie jako suche definicje, lecz jako ciągi przyczynowo-skutkowe. Odpowiedź na pytanie LDEK + wyjaśnienie, co leży u podstaw poprawnej odpowiedzi. Docelowo: budowanie głębokiego rozumienia zamiast mechanoicznego wkuwania.", size: 20, color: MID, font: "Arial" })] }),
                  new Paragraph({ spacing: { before: 60 }, children: [new TextRun({ text: "Segment docelowy: oba segmenty | Priorytet: ★★★★★", size: 20, color: GOLD, font: "Arial", bold: true })] })
                ]
              })
            ]
          })
        ]
      }),
      spacer(80),

      // FILAR 2
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [400, 8960],
        rows: [
          new TableRow({
            children: [
              new TableCell({
                borders: NO_BORDERS,
                width: { size: 400, type: WidthType.DXA },
                shading: { fill: GOLD, type: ShadingType.CLEAR },
                margins: { top: 120, bottom: 120, left: 80, right: 80 },
                verticalAlign: VerticalAlign.CENTER,
                children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "2", bold: true, size: 36, color: "FFFFFF", font: "Arial" })] })]
              }),
              new TableCell({
                borders: NO_BORDERS,
                width: { size: 8960, type: WidthType.DXA },
                shading: { fill: LIGHT_GOLD, type: ShadingType.CLEAR },
                margins: { top: 120, bottom: 120, left: 200, right: 120 },
                children: [
                  new Paragraph({ children: [new TextRun({ text: "TAKTYKA EGZAMINACYJNA — \"Jak zdać LDEK mądrzej, nie ciężej\"", bold: true, size: 24, color: "A07A2A", font: "Arial" })] }),
                  new Paragraph({ spacing: { before: 60 }, children: [new TextRun({ text: "Content o strategii uczenia się: algorytm FSRS (Spaced Repetition), reguła Pareto 80/20 w kontekście LDEK, jak korzystać z platformy efektywnie, co się zmienia po likwidacji jawnej bazy pytań. Odpowiedź na pytanie: \"OK, ale jak się do tego zabrać?\". Rezonuje szczególnie z Pragmatykami.", size: 20, color: MID, font: "Arial" })] }),
                  new Paragraph({ spacing: { before: 60 }, children: [new TextRun({ text: "Segment docelowy: Pragmatycy (głównie) | Priorytet: ★★★★☆", size: 20, color: GOLD, font: "Arial", bold: true })] })
                ]
              })
            ]
          })
        ]
      }),
      spacer(80),

      // FILAR 3
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [400, 8960],
        rows: [
          new TableRow({
            children: [
              new TableCell({
                borders: NO_BORDERS,
                width: { size: 400, type: WidthType.DXA },
                shading: { fill: "4A9B8E", type: ShadingType.CLEAR },
                margins: { top: 120, bottom: 120, left: 80, right: 80 },
                verticalAlign: VerticalAlign.CENTER,
                children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "3", bold: true, size: 36, color: "FFFFFF", font: "Arial" })] })]
              }),
              new TableCell({
                borders: NO_BORDERS,
                width: { size: 8960, type: WidthType.DXA },
                shading: { fill: "EAF5F3", type: ShadingType.CLEAR },
                margins: { top: 120, bottom: 120, left: 200, right: 120 },
                children: [
                  new Paragraph({ children: [new TextRun({ text: "DOWÓD SPOŁECZNY — \"Oni zdali. Ty też możesz.\"", bold: true, size: 24, color: "2A6B60", font: "Arial" })] }),
                  new Paragraph({ spacing: { before: 60 }, children: [new TextRun({ text: "Liczby, które mówią same za siebie: 790 169 odpowiedzi, 444 użytkowników, poprawa wyników kohortowych (77–84% skuteczność per rok studiów). Testimoniale studentów, case studies \"przed i po\". Social proof to waluta zaufania — szczególnie kluczowa przy wejściu na rynek dla nowej marki.", size: 20, color: MID, font: "Arial" })] }),
                  new Paragraph({ spacing: { before: 60 }, children: [new TextRun({ text: "Segment docelowy: oba (konwersja) | Priorytet: ★★★★★", size: 20, color: "4A9B8E", font: "Arial", bold: true })] })
                ]
              })
            ]
          })
        ]
      }),
      spacer(80),

      // FILAR 4
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [400, 8960],
        rows: [
          new TableRow({
            children: [
              new TableCell({
                borders: NO_BORDERS,
                width: { size: 400, type: WidthType.DXA },
                shading: { fill: "7B5EA7", type: ShadingType.CLEAR },
                margins: { top: 120, bottom: 120, left: 80, right: 80 },
                verticalAlign: VerticalAlign.CENTER,
                children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "4", bold: true, size: 36, color: "FFFFFF", font: "Arial" })] })]
              }),
              new TableCell({
                borders: NO_BORDERS,
                width: { size: 8960, type: WidthType.DXA },
                shading: { fill: "F3EFF9", type: ShadingType.CLEAR },
                margins: { top: 120, bottom: 120, left: 200, right: 120 },
                children: [
                  new Paragraph({ children: [new TextRun({ text: "AUTENTYCZNOŚĆ FOUNDERA — \"Tworzę to, czego sam potrzebowałem\"", bold: true, size: 24, color: "5A3E8C", font: "Arial" })] }),
                  new Paragraph({ spacing: { before: 60 }, children: [new TextRun({ text: "Miłosz jako student SUM w Zabrzu i twórca platformy — unikalny kredyt wiarygodności. Historia dlaczego Kurs na LDEK powstał, behind-the-scenes buildu platformy, dylematy, błędy, nauka. To buduje ludzką twarz marki i lejek wiem→lubię→ufam opisany przez MWF. W branży MedEdTech prawie nikt tak nie robi.", size: 20, color: MID, font: "Arial" })] }),
                  new Paragraph({ spacing: { before: 60 }, children: [new TextRun({ text: "Segment docelowy: High-achievers (aspiracje) | Priorytet: ★★★☆☆", size: 20, color: "7B5EA7", font: "Arial", bold: true })] })
                ]
              })
            ]
          })
        ]
      }),
      spacer(80),

      // FILAR 5
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [400, 8960],
        rows: [
          new TableRow({
            children: [
              new TableCell({
                borders: NO_BORDERS,
                width: { size: 400, type: WidthType.DXA },
                shading: { fill: "C0392B", type: ShadingType.CLEAR },
                margins: { top: 120, bottom: 120, left: 80, right: 80 },
                verticalAlign: VerticalAlign.CENTER,
                children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "5", bold: true, size: 36, color: "FFFFFF", font: "Arial" })] })]
              }),
              new TableCell({
                borders: NO_BORDERS,
                width: { size: 8960, type: WidthType.DXA },
                shading: { fill: "FDECEA", type: ShadingType.CLEAR },
                margins: { top: 120, bottom: 120, left: 200, right: 120 },
                children: [
                  new Paragraph({ children: [new TextRun({ text: "KONTEKST RYNKOWY — \"Co się dzieje w polskiej stomatologii\"", bold: true, size: 24, color: "A0291E", font: "Arial" })] }),
                  new Paragraph({ spacing: { before: 60 }, children: [new TextRun({ text: "Projekt UD384, likwidacja jawnej bazy pytań LDEK, rynek specjalizacji, statystyki egzaminów. Pozycjonuje Kurs na LDEK jako markę, która rozumie branżę, a nie tylko sprzedaje kurs. Buduje autorytet ekspertów. Najrzadziej stosowany filar — maksymalnie 1x na 3 tygodnie.", size: 20, color: MID, font: "Arial" })] }),
                  new Paragraph({ spacing: { before: 60 }, children: [new TextRun({ text: "Segment docelowy: oba (świadomość) | Priorytet: ★★★☆☆", size: 20, color: "C0392B", font: "Arial", bold: true })] })
                ]
              })
            ]
          })
        ]
      }),
      divider(),

      // ===== 3. WYBÓR KANAŁÓW =====
      h1("3. Wybór kanałów komunikacji"),
      body(
        "Zgodnie z rekomendacją MWF: jeden kanał główny (\"hero channel\") + kanały dystrybucji wtórnej, " +
        "które karmione są repurposingiem treści z kanału głównego. Nie rozpraszamy jednej godziny " +
        "tygodniowo na sześć różnych platform od zera — budujemy maszynę, która mnoży jeden dobry post " +
        "przez kilka formatów."
      ),
      spacer(80),

      h2("3.1 Instagram — kanał główny (hero channel)"),
      highlight(
        "UZASADNIENIE: Studenci stomatologii (22–28 lat) to rdzeń bazy użytkowników. " +
        "Wg danych własnych platformy: Stoma Rok 1–2 to 292 z 444 aktywnych użytkowników. " +
        "Ta kohorta wiekowa spędza na Instagramie średnio 30+ minut dziennie. " +
        "Karuzele i Reels na IG mają najwyższy organiczny zasięg edukacyjny w segmencie health/medtech w Polsce.",
        LIGHT_TEAL, TEAL
      ),
      spacer(80),
      body("Formaty i częstotliwość na Instagramie:"),
      bullet("Reels (60–90 sek.) — 1x tydzień — filar 1 lub 2. Schemat: pytanie LDEK → animacja procesu → prawidłowa odpowiedź + wyjaśnienie mechanizmu. Hook w pierwszych 3 sekundach."),
      bullet("Karuzele (5–8 slajdów) — 1x tydzień — filar 1, 3 lub 5. Schemat: problem → kroki → podsumowanie. ADHD-friendly format: krótkie zdania, jeden fakt na slajd."),
      bullet("Stories — 3–4x tydzień — filar 4 (behind the scenes, Q&A, ankiety). Niski koszt produkcji, wysoki efekt budowania relacji."),
      bullet("Highlights skategoryzowane: \"LDEK 2025\", \"Jak się uczyć\", \"Wyniki\", \"O nas\" — stały punkt dostępu do evergreen contentu."),
      spacer(80),

      h2("3.2 TikTok — kanał zasięgowy"),
      highlight(
        "UZASADNIENIE: Dla Kurs na LDEK TikTok pełni rolę lejka świadomości (awareness), nie konwersji. " +
        "Algorytm TikToka promuje ekspercki content edukacyjny (#MedTok, #LearnOnTikTok) i pozwala " +
        "dotrzeć do studentów, którzy jeszcze nie wiedzą, że potrzebują platformy do przygotowania do LDEK. " +
        "Koszt produkcji: repurposing Reelsów z Instagrama = 0 dodatkowego czasu.",
        LIGHT_TEAL, TEAL
      ),
      spacer(80),
      bullet("Częstotliwość: 3x tydzień — te same wideo co na IG Reels, opublikowane z 24h opóźnieniem."),
      bullet("Hashtagi: #stomatologia #LDEK #medycyna #studencimedycyny #nauka"),
      bullet("NIE budujemy osobnego TikToka od zera — to wyłącznie cross-posting z IG."),
      spacer(80),

      h2("3.3 Facebook — kanał społecznościowy (grupy)"),
      highlight(
        "UZASADNIENIE: Grupy FB studentów stomatologii SUM, WUM, GUMed, Wrocław to miejsce, " +
        "gdzie nasi użytkownicy realnie pytają o LDEK, wymieniają notatki i szukają poleceń. " +
        "Obecność w grupach (nie reklama, lecz wartościowa odpowiedź + link) jest niskokosztowym " +
        "kanałem pozyskania z bardzo wysoką konwersją intent-based (pytający aktywnie szuka rozwiązania).",
        LIGHT_TEAL, TEAL
      ),
      spacer(80),
      bullet("Fanpage Kurs na LDEK: repurposing karuzeli z IG + udostępnianie wpisów bloga — 2x tydzień."),
      bullet("Aktywność w grupach studenckich: odpowiedzi na pytania o LDEK + naturalne wspomnienie platformy — 2–3x tydzień (czas: ~10 min/tydzień)."),
      bullet("NIE inwestujemy w płatne reklamy FB na tym etapie — organika i grupy wystarczą przy budżecie pre-revenue."),
      spacer(80),

      h2("3.4 LinkedIn — kanał B2G i prestiżowy"),
      highlight(
        "UZASADNIENIE: LinkedIn nie dociera do naszych studentów bezpośrednio — dociera do decydentów: " +
        "dziekanów, prodziekanów ds. dydaktyki, kierowników katedr. To kanał B2G (Business-to-Government/University), " +
        "który otwiera drogę do sprzedaży pakietów uczelnianych. Dodatkowo: High-achievers sprawdzają LinkedIn " +
        "zanim zapiszą się na jakikolwiek kurs — profil firmy to element due diligence.",
        LIGHT_TEAL, TEAL
      ),
      spacer(80),
      bullet("Częstotliwość: 1x tydzień — długa forma: artykuł lub post z danymi (filar 3 i 5)."),
      bullet("Treść: dane z platformy, wyniki kohort, projekt UD384 i jego skutki dla rynku, case study wdrożenia."),
      bullet("NIE ma tu miejsca na lifehacki egzaminacyjne — to przestrzeń dla narracji eksperckiej i instytucjonalnej."),
      spacer(80),

      h2("3.5 Newsletter — kanał retencji i konwersji"),
      highlight(
        "UZASADNIENIE: Newsletter to jedyny kanał, gdzie marka mówi do użytkownika BEZPOŚREDNIO, " +
        "bez algorytmu pośrodku. MWF mocno podkreśla wartość listy mailingowej jako aktywum biznesowego. " +
        "Dla Kurs na LDEK newsletter pełni funkcję konwersji (trial → płatny) i retencji (płatny → odnowienie). " +
        "Niski koszt, wysoki ROI.",
        LIGHT_TEAL, TEAL
      ),
      spacer(80),
      bullet("Częstotliwość: 1x na 2 tygodnie (2-tygodniowy cykl to optimum przy ograniczonym czasie produkcji wg MWF)."),
      bullet("Struktura: 1 tip kliniczny (filar 1) + 1 aktualizacja platformy/nowa funkcja + 1 wynik użytkownika (filar 3) + CTA."),
      bullet("Lead magnet do budowy listy: \"10 pytań LDEK, które 90% studentów odpowiada źle — i dlaczego tak jest\" → bezpłatny PDF na LP."),
      divider(),

      // ===== 4. HARMONOGRAM =====
      h1("4. Harmonogram komunikacji — Q3 2026 (lipiec–wrzesień)"),
      body(
        "Q3 2026 to kwartał strategiczny: sierpień i wrzesień to okno przedstartowe przed pełnym launche'em " +
        "platformy (wrzesień 2026). Harmonogram uwzględnia rosnącą intensywność komunikacji " +
        "w miarę zbliżania się do startu — od budowania świadomości, przez zaangażowanie, do konwersji."
      ),
      spacer(60),
      highlight(
        "ZASADA 80/20 PRODUKCJI (wg MWF): 1 godzina tygodniowo = 1 Reel/wideo (20 min) + " +
        "1 karuzela (20 min) + Stories z materiałów istniejących (10 min) + newsletter co 2 tyg. (10 min z tygodnia). " +
        "Reszta to cross-posting i repurposing — zero tworzenia od zera.",
        LIGHT_GOLD, "A07A2A"
      ),
      spacer(120),

      // LEGENDA
      h3("Legenda filarów:"),
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [400, 400, 400, 400, 400, 7360],
        rows: [
          new TableRow({
            children: [
              new TableCell({ borders: BORDERS, width: { size: 400, type: WidthType.DXA }, shading: { fill: TEAL, type: ShadingType.CLEAR }, margins: { top: 60, bottom: 60, left: 80, right: 80 }, children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "F1", bold: true, size: 18, color: "FFFFFF", font: "Arial" })] })] }),
              new TableCell({ borders: BORDERS, width: { size: 400, type: WidthType.DXA }, shading: { fill: GOLD, type: ShadingType.CLEAR }, margins: { top: 60, bottom: 60, left: 80, right: 80 }, children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "F2", bold: true, size: 18, color: "FFFFFF", font: "Arial" })] })] }),
              new TableCell({ borders: BORDERS, width: { size: 400, type: WidthType.DXA }, shading: { fill: "4A9B8E", type: ShadingType.CLEAR }, margins: { top: 60, bottom: 60, left: 80, right: 80 }, children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "F3", bold: true, size: 18, color: "FFFFFF", font: "Arial" })] })] }),
              new TableCell({ borders: BORDERS, width: { size: 400, type: WidthType.DXA }, shading: { fill: "7B5EA7", type: ShadingType.CLEAR }, margins: { top: 60, bottom: 60, left: 80, right: 80 }, children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "F4", bold: true, size: 18, color: "FFFFFF", font: "Arial" })] })] }),
              new TableCell({ borders: BORDERS, width: { size: 400, type: WidthType.DXA }, shading: { fill: "C0392B", type: ShadingType.CLEAR }, margins: { top: 60, bottom: 60, left: 80, right: 80 }, children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "F5", bold: true, size: 18, color: "FFFFFF", font: "Arial" })] })] }),
              new TableCell({ borders: BORDERS, width: { size: 7360, type: WidthType.DXA }, shading: { fill: "F8F8F8", type: ShadingType.CLEAR }, margins: { top: 60, bottom: 60, left: 120, right: 80 }, children: [new Paragraph({ children: [new TextRun({ text: "F1=Edukacja kliniczna  |  F2=Taktyka egzaminacyjna  |  F3=Dowód społeczny  |  F4=Founder story  |  F5=Kontekst rynkowy", size: 18, color: MID, font: "Arial" })] })] }),
            ]
          })
        ]
      }),
      spacer(120),

      // MIESIĄC 1
      h2("LIPIEC 2026 — faza: Świadomość i edukacja"),
      body("Cel: zbudowanie bazy obserwujących i ustalenie głosu marki. Żadnej sprzedaży. Zero pitchowania."),
      spacer(60),

      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [1200, 1300, 1300, 1300, 1300, 2960],
        rows: [
          new TableRow({
            children: [
              new TableCell({ borders: BORDERS, width: { size: 1200, type: WidthType.DXA }, shading: { fill: TEAL, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 100, right: 100 }, children: [new Paragraph({ children: [new TextRun({ text: "Kanał", bold: true, size: 19, color: "FFFFFF", font: "Arial" })] })] }),
              new TableCell({ borders: BORDERS, width: { size: 1300, type: WidthType.DXA }, shading: { fill: TEAL, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 100, right: 100 }, children: [new Paragraph({ children: [new TextRun({ text: "Tydzień 1", bold: true, size: 19, color: "FFFFFF", font: "Arial" })] })] }),
              new TableCell({ borders: BORDERS, width: { size: 1300, type: WidthType.DXA }, shading: { fill: TEAL, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 100, right: 100 }, children: [new Paragraph({ children: [new TextRun({ text: "Tydzień 2", bold: true, size: 19, color: "FFFFFF", font: "Arial" })] })] }),
              new TableCell({ borders: BORDERS, width: { size: 1300, type: WidthType.DXA }, shading: { fill: TEAL, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 100, right: 100 }, children: [new Paragraph({ children: [new TextRun({ text: "Tydzień 3", bold: true, size: 19, color: "FFFFFF", font: "Arial" })] })] }),
              new TableCell({ borders: BORDERS, width: { size: 1300, type: WidthType.DXA }, shading: { fill: TEAL, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 100, right: 100 }, children: [new Paragraph({ children: [new TextRun({ text: "Tydzień 4", bold: true, size: 19, color: "FFFFFF", font: "Arial" })] })] }),
              new TableCell({ borders: BORDERS, width: { size: 2960, type: WidthType.DXA }, shading: { fill: TEAL, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 100, right: 100 }, children: [new Paragraph({ children: [new TextRun({ text: "Przykładowe tematy", bold: true, size: 19, color: "FFFFFF", font: "Arial" })] })] }),
            ]
          }),
          // Instagram
          new TableRow({
            children: [
              cell("Instagram Reels", LIGHT_TEAL, true, TEAL, 18),
              cell("F1", "FFFFFF", true, TEAL, 18),
              cell("F2", "FFFFFF", true, "A07A2A", 18),
              cell("F1", "FFFFFF", true, TEAL, 18),
              cell("F3", "FFFFFF", true, "2A6B60", 18),
              cell("\"Dlaczego amlodypina, nie nifedypina?\" | \"Jak uczyć się 3h, nie 8h\" | \"800K odpowiedzi - co to znaczy?\"", "FFFFFF", false, MID, 18),
            ]
          }),
          new TableRow({
            children: [
              cell("Instagram Karuzele", LIGHT_TEAL, true, TEAL, 18),
              cell("F2", "FFFFFF", true, "A07A2A", 18),
              cell("F1", "FFFFFF", true, TEAL, 18),
              cell("F3", "FFFFFF", true, "2A6B60", 18),
              cell("F4", "FFFFFF", true, "5A3E8C", 18),
              cell("\"5 błędów w nauce do LDEK\" | \"Patofizjologia przyzębia w 7 slajdach\" | \"444 studentów. Historia.\"", "FFFFFF", false, MID, 18),
            ]
          }),
          new TableRow({
            children: [
              cell("Instagram Stories", LIGHT_TEAL, true, TEAL, 18),
              cell("F4 x3", "FFFFFF", false, MID, 18),
              cell("F4 x3", "FFFFFF", false, MID, 18),
              cell("Q&A x3", "FFFFFF", false, MID, 18),
              cell("F4 x3", "FFFFFF", false, MID, 18),
              cell("Behind the scenes buildu, ankiety: \"Co najbardziej stresuje was przed LDEK?\"", "FFFFFF", false, MID, 18),
            ]
          }),
          new TableRow({
            children: [
              cell("TikTok", "F5F5F5", true, MID, 18),
              cell("= IG Reels", "F5F5F5", false, MID, 18),
              cell("= IG Reels", "F5F5F5", false, MID, 18),
              cell("= IG Reels", "F5F5F5", false, MID, 18),
              cell("= IG Reels", "F5F5F5", false, MID, 18),
              cell("Cross-posting z 24h opóźnieniem — zero dodatkowej pracy", "F5F5F5", false, MID, 18),
            ]
          }),
          new TableRow({
            children: [
              cell("Facebook Grupy", "F5F5F5", true, MID, 18),
              cell("2x aktywność", "F5F5F5", false, MID, 18),
              cell("2x aktywność", "F5F5F5", false, MID, 18),
              cell("2x aktywność", "F5F5F5", false, MID, 18),
              cell("2x aktywność", "F5F5F5", false, MID, 18),
              cell("Odpowiadanie na pytania o LDEK w grupach SUM, WUM, GUMed", "F5F5F5", false, MID, 18),
            ]
          }),
          new TableRow({
            children: [
              cell("LinkedIn", "F5F5F5", true, MID, 18),
              cell("F5", "F5F5F5", false, MID, 18),
              cell("—", "F5F5F5", false, MID, 18),
              cell("F3", "F5F5F5", false, MID, 18),
              cell("—", "F5F5F5", false, MID, 18),
              cell("\"Projekt UD384 i co to oznacza dla rynku\" | \"800K odpowiedzi — dane z platformy\"", "F5F5F5", false, MID, 18),
            ]
          }),
          new TableRow({
            children: [
              cell("Newsletter", "F5F5F5", true, MID, 18),
              cell("—", "F5F5F5", false, MID, 18),
              cell("Wysyłka #1", "F5F5F5", false, MID, 18),
              cell("—", "F5F5F5", false, MID, 18),
              cell("Wysyłka #2", "F5F5F5", false, MID, 18),
              cell("#1: Tip kliniczny + historia platformy | #2: Jak działa FSRS + statystyki", "F5F5F5", false, MID, 18),
            ]
          }),
        ]
      }),
      spacer(120),

      // MIESIĄC 2
      h2("SIERPIEŃ 2026 — faza: Zaangażowanie i budowanie listy"),
      body("Cel: aktywacja lead magnetu, budowa listy mailowej, pierwsze wzmianki o starcie. Wzrost intensywności o ~20%."),
      spacer(60),

      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [1200, 1300, 1300, 1300, 1300, 2960],
        rows: [
          new TableRow({
            children: [
              new TableCell({ borders: BORDERS, width: { size: 1200, type: WidthType.DXA }, shading: { fill: "4A9B8E", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 100, right: 100 }, children: [new Paragraph({ children: [new TextRun({ text: "Kanał", bold: true, size: 19, color: "FFFFFF", font: "Arial" })] })] }),
              new TableCell({ borders: BORDERS, width: { size: 1300, type: WidthType.DXA }, shading: { fill: "4A9B8E", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 100, right: 100 }, children: [new Paragraph({ children: [new TextRun({ text: "Tydzień 1", bold: true, size: 19, color: "FFFFFF", font: "Arial" })] })] }),
              new TableCell({ borders: BORDERS, width: { size: 1300, type: WidthType.DXA }, shading: { fill: "4A9B8E", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 100, right: 100 }, children: [new Paragraph({ children: [new TextRun({ text: "Tydzień 2", bold: true, size: 19, color: "FFFFFF", font: "Arial" })] })] }),
              new TableCell({ borders: BORDERS, width: { size: 1300, type: WidthType.DXA }, shading: { fill: "4A9B8E", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 100, right: 100 }, children: [new Paragraph({ children: [new TextRun({ text: "Tydzień 3", bold: true, size: 19, color: "FFFFFF", font: "Arial" })] })] }),
              new TableCell({ borders: BORDERS, width: { size: 1300, type: WidthType.DXA }, shading: { fill: "4A9B8E", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 100, right: 100 }, children: [new Paragraph({ children: [new TextRun({ text: "Tydzień 4", bold: true, size: 19, color: "FFFFFF", font: "Arial" })] })] }),
              new TableCell({ borders: BORDERS, width: { size: 2960, type: WidthType.DXA }, shading: { fill: "4A9B8E", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 100, right: 100 }, children: [new Paragraph({ children: [new TextRun({ text: "Przykładowe tematy", bold: true, size: 19, color: "FFFFFF", font: "Arial" })] })] }),
            ]
          }),
          new TableRow({
            children: [
              cell("Instagram Reels", LIGHT_TEAL, true, TEAL, 18),
              cell("F1", "FFFFFF", true, TEAL, 18),
              cell("F2", "FFFFFF", true, "A07A2A", 18),
              cell("F3 🚀", "FFFFFF", true, "2A6B60", 18),
              cell("F1", "FFFFFF", true, TEAL, 18),
              cell("\"Mechanizm zapalenia przyzębia\" | \"Jak czytać pytania LDEK\" | Launch of lead magnet | Tip kliniczny", "FFFFFF", false, MID, 18),
            ]
          }),
          new TableRow({
            children: [
              cell("Instagram Karuzele", LIGHT_TEAL, true, TEAL, 18),
              cell("F2", "FFFFFF", true, "A07A2A", 18),
              cell("F3", "FFFFFF", true, "2A6B60", 18),
              cell("F1", "FFFFFF", true, TEAL, 18),
              cell("F2", "FFFFFF", true, "A07A2A", 18),
              cell("Kluczowe statystyki platformy | Biochemia szkliwa step-by-step | Jak działa Spaced Repetition", "FFFFFF", false, MID, 18),
            ]
          }),
          new TableRow({
            children: [
              cell("Instagram Stories", LIGHT_TEAL, true, TEAL, 18),
              cell("Ankieta F2", "FFFFFF", false, MID, 18),
              cell("Lead magnet CTA", "FFFFFF", false, MID, 18),
              cell("F4 x2 + CTA", "FFFFFF", false, MID, 18),
              cell("Countdown launch", "FFFFFF", false, MID, 18),
              cell("Countdown do startu platformy, link do PDF, Q&A kliniczne", "FFFFFF", false, MID, 18),
            ]
          }),
          new TableRow({
            children: [
              cell("TikTok", "F5F5F5", true, MID, 18),
              cell("= IG", "F5F5F5", false, MID, 18),
              cell("= IG", "F5F5F5", false, MID, 18),
              cell("= IG", "F5F5F5", false, MID, 18),
              cell("= IG", "F5F5F5", false, MID, 18),
              cell("Cross-posting bez zmian", "F5F5F5", false, MID, 18),
            ]
          }),
          new TableRow({
            children: [
              cell("Facebook", "F5F5F5", true, MID, 18),
              cell("2x + fanpage", "F5F5F5", false, MID, 18),
              cell("2x + fanpage", "F5F5F5", false, MID, 18),
              cell("2x + fanpage", "F5F5F5", false, MID, 18),
              cell("2x + fanpage", "F5F5F5", false, MID, 18),
              cell("Udostępnienie lead magnetu w grupach studenckich — moment wysokiej konwersji", "F5F5F5", false, MID, 18),
            ]
          }),
          new TableRow({
            children: [
              cell("LinkedIn", "F5F5F5", true, MID, 18),
              cell("F3", "F5F5F5", false, MID, 18),
              cell("F5", "F5F5F5", false, MID, 18),
              cell("F3", "F5F5F5", false, MID, 18),
              cell("F5", "F5F5F5", false, MID, 18),
              cell("Dane platformy dla uczelni | Zmiany LDEK i ich znaczenie dla programów studiów", "F5F5F5", false, MID, 18),
            ]
          }),
          new TableRow({
            children: [
              cell("Newsletter", "F5F5F5", true, MID, 18),
              cell("—", "F5F5F5", false, MID, 18),
              cell("Wysyłka #3", "F5F5F5", false, MID, 18),
              cell("—", "F5F5F5", false, MID, 18),
              cell("Wysyłka #4", "F5F5F5", false, MID, 18),
              cell("#3: Lead magnet + tip | #4: \"Za 4 tygodnie startujemy. Oto co przygotowałem.\"", "F5F5F5", false, MID, 18),
            ]
          }),
        ]
      }),
      spacer(120),

      // MIESIĄC 3
      h2("WRZESIEŃ 2026 — faza: Konwersja i launch"),
      body("Cel: zamknięcie pierwszych płatnych subskrypcji. Content z wyraźnym CTA. Intensywność maksymalna w tygodniach 3–4."),
      spacer(60),

      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [1200, 1300, 1300, 1300, 1300, 2960],
        rows: [
          new TableRow({
            children: [
              new TableCell({ borders: BORDERS, width: { size: 1200, type: WidthType.DXA }, shading: { fill: GOLD, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 100, right: 100 }, children: [new Paragraph({ children: [new TextRun({ text: "Kanał", bold: true, size: 19, color: "FFFFFF", font: "Arial" })] })] }),
              new TableCell({ borders: BORDERS, width: { size: 1300, type: WidthType.DXA }, shading: { fill: GOLD, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 100, right: 100 }, children: [new Paragraph({ children: [new TextRun({ text: "Tydzień 1", bold: true, size: 19, color: "FFFFFF", font: "Arial" })] })] }),
              new TableCell({ borders: BORDERS, width: { size: 1300, type: WidthType.DXA }, shading: { fill: GOLD, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 100, right: 100 }, children: [new Paragraph({ children: [new TextRun({ text: "Tydzień 2", bold: true, size: 19, color: "FFFFFF", font: "Arial" })] })] }),
              new TableCell({ borders: BORDERS, width: { size: 1300, type: WidthType.DXA }, shading: { fill: GOLD, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 100, right: 100 }, children: [new Paragraph({ children: [new TextRun({ text: "Tydzień 3 🚀", bold: true, size: 19, color: "FFFFFF", font: "Arial" })] })] }),
              new TableCell({ borders: BORDERS, width: { size: 1300, type: WidthType.DXA }, shading: { fill: GOLD, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 100, right: 100 }, children: [new Paragraph({ children: [new TextRun({ text: "Tydzień 4 🚀", bold: true, size: 19, color: "FFFFFF", font: "Arial" })] })] }),
              new TableCell({ borders: BORDERS, width: { size: 2960, type: WidthType.DXA }, shading: { fill: GOLD, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 100, right: 100 }, children: [new Paragraph({ children: [new TextRun({ text: "Przykładowe tematy", bold: true, size: 19, color: "FFFFFF", font: "Arial" })] })] }),
            ]
          }),
          new TableRow({
            children: [
              cell("Instagram Reels", LIGHT_GOLD, true, "A07A2A", 18),
              cell("F1", "FFFFFF", true, TEAL, 18),
              cell("F3", "FFFFFF", true, "2A6B60", 18),
              cell("LAUNCH + F3", "FFFFFF", true, "A07A2A", 18),
              cell("LAUNCH + F2", "FFFFFF", true, "A07A2A", 18),
              cell("Tip kliniczny | Social proof | \"Kurs na LDEK jest już dostępny\" | Tutorial platformy", "FFFFFF", false, MID, 18),
            ]
          }),
          new TableRow({
            children: [
              cell("Instagram Karuzele", LIGHT_GOLD, true, "A07A2A", 18),
              cell("F3", "FFFFFF", true, "2A6B60", 18),
              cell("F1", "FFFFFF", true, TEAL, 18),
              cell("LAUNCH", "FFFFFF", true, "A07A2A", 18),
              cell("F2", "FFFFFF", true, "A07A2A", 18),
              cell("Wyniki beta-testerów | Mechanizm LDEK | Co zawiera platforma | Jak zacząć w 5 min", "FFFFFF", false, MID, 18),
            ]
          }),
          new TableRow({
            children: [
              cell("Instagram Stories", LIGHT_GOLD, true, "A07A2A", 18),
              cell("Countdown 21 dni", "FFFFFF", false, MID, 18),
              cell("Countdown 14 dni", "FFFFFF", false, MID, 18),
              cell("LIVE launch + FAQ", "FFFFFF", false, MID, 18),
              cell("Testimoniale", "FFFFFF", false, MID, 18),
              cell("Daily countdown, pierwsi użytkownicy na Stories, screeny dashboardu", "FFFFFF", false, MID, 18),
            ]
          }),
          new TableRow({
            children: [
              cell("TikTok", "F5F5F5", true, MID, 18),
              cell("= IG", "F5F5F5", false, MID, 18),
              cell("= IG", "F5F5F5", false, MID, 18),
              cell("= IG + LAUNCH", "F5F5F5", false, MID, 18),
              cell("= IG + LAUNCH", "F5F5F5", false, MID, 18),
              cell("W tygodniach 3–4 dodatkowy TikTok natywny: unboxing platformy", "F5F5F5", false, MID, 18),
            ]
          }),
          new TableRow({
            children: [
              cell("Facebook", "F5F5F5", true, MID, 18),
              cell("2x grupy", "F5F5F5", false, MID, 18),
              cell("2x grupy", "F5F5F5", false, MID, 18),
              cell("Launch post + grupy", "F5F5F5", false, MID, 18),
              cell("Konwersja + grupy", "F5F5F5", false, MID, 18),
              cell("Post startowy w każdej grupie studenckiej z linkiem i kodem early-bird", "F5F5F5", false, MID, 18),
            ]
          }),
          new TableRow({
            children: [
              cell("LinkedIn", "F5F5F5", true, MID, 18),
              cell("F3", "F5F5F5", false, MID, 18),
              cell("F5", "F5F5F5", false, MID, 18),
              cell("LAUNCH B2G", "F5F5F5", false, MID, 18),
              cell("F3 + B2G", "F5F5F5", false, MID, 18),
              cell("Artykuł: \"Jak technologia zmienia przygotowanie do LDEK\" | Propozycja dla uczelni", "F5F5F5", false, MID, 18),
            ]
          }),
          new TableRow({
            children: [
              cell("Newsletter", "F5F5F5", true, MID, 18),
              cell("—", "F5F5F5", false, MID, 18),
              cell("Wysyłka #5", "F5F5F5", false, MID, 18),
              cell("Wysyłka LAUNCH", "F5F5F5", false, MID, 18),
              cell("Follow-up", "F5F5F5", false, MID, 18),
              cell("#5: \"Za tydzień startujemy\" | LAUNCH: wszystko o platformie + CTA | Follow-up: testimoniale + FOMO", "F5F5F5", false, MID, 18),
            ]
          }),
        ]
      }),
      divider(),

      // ===== 5. PODSUMOWANIE =====
      h1("5. Podsumowanie strategiczne"),
      body(
        "Poniższa tabela syntetyzuje całość strategii w jednym widoku — dla czytelności i łatwości " +
        "raportowania postępów."
      ),
      spacer(80),

      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [1500, 1600, 1600, 1800, 2860],
        rows: [
          new TableRow({
            children: [
              new TableCell({ borders: BORDERS, width: { size: 1500, type: WidthType.DXA }, shading: { fill: DARK.replace("#",""), type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 100, right: 100 }, children: [new Paragraph({ children: [new TextRun({ text: "Kanał", bold: true, size: 20, color: "FFFFFF", font: "Arial" })] })] }),
              new TableCell({ borders: BORDERS, width: { size: 1600, type: WidthType.DXA }, shading: { fill: DARK.replace("#",""), type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 100, right: 100 }, children: [new Paragraph({ children: [new TextRun({ text: "Rola", bold: true, size: 20, color: "FFFFFF", font: "Arial" })] })] }),
              new TableCell({ borders: BORDERS, width: { size: 1600, type: WidthType.DXA }, shading: { fill: DARK.replace("#",""), type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 100, right: 100 }, children: [new Paragraph({ children: [new TextRun({ text: "Segment", bold: true, size: 20, color: "FFFFFF", font: "Arial" })] })] }),
              new TableCell({ borders: BORDERS, width: { size: 1800, type: WidthType.DXA }, shading: { fill: DARK.replace("#",""), type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 100, right: 100 }, children: [new Paragraph({ children: [new TextRun({ text: "Częstotliwość/tyg.", bold: true, size: 20, color: "FFFFFF", font: "Arial" })] })] }),
              new TableCell({ borders: BORDERS, width: { size: 2860, type: WidthType.DXA }, shading: { fill: DARK.replace("#",""), type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 100, right: 100 }, children: [new Paragraph({ children: [new TextRun({ text: "Główne filary", bold: true, size: 20, color: "FFFFFF", font: "Arial" })] })] }),
            ]
          }),
          new TableRow({
            children: [
              cell("Instagram (hero)", LIGHT_TEAL, true, TEAL, 19),
              cell("Budowanie marki i konwersja", "FFFFFF", false, MID, 19),
              cell("Oba segmenty", "FFFFFF", false, MID, 19),
              cell("2x Reels + 2x karuzela + 3–4x Stories", "FFFFFF", false, MID, 19),
              cell("F1, F2, F3, F4", "FFFFFF", false, MID, 19),
            ]
          }),
          new TableRow({
            children: [
              cell("TikTok", "F5F5F5", true, MID, 19),
              cell("Zasięg i świadomość", "F5F5F5", false, MID, 19),
              cell("Oba (nowi)", "F5F5F5", false, MID, 19),
              cell("3x (repurposing IG)", "F5F5F5", false, MID, 19),
              cell("F1, F2", "F5F5F5", false, MID, 19),
            ]
          }),
          new TableRow({
            children: [
              cell("Facebook grupy", "F5F5F5", true, MID, 19),
              cell("Pozyskanie intent-based", "F5F5F5", false, MID, 19),
              cell("Oba (aktywni)", "F5F5F5", false, MID, 19),
              cell("2–3x aktywność", "F5F5F5", false, MID, 19),
              cell("F3, F2", "F5F5F5", false, MID, 19),
            ]
          }),
          new TableRow({
            children: [
              cell("LinkedIn", "F5F5F5", true, MID, 19),
              cell("B2G + prestiż", "F5F5F5", false, MID, 19),
              cell("High-achievers + uczelnie", "F5F5F5", false, MID, 19),
              cell("1x post/artykuł", "F5F5F5", false, MID, 19),
              cell("F3, F5", "F5F5F5", false, MID, 19),
            ]
          }),
          new TableRow({
            children: [
              cell("Newsletter", "F5F5F5", true, MID, 19),
              cell("Retencja i konwersja", "F5F5F5", false, MID, 19),
              cell("Oba (lista)", "F5F5F5", false, MID, 19),
              cell("1x na 2 tygodnie", "F5F5F5", false, MID, 19),
              cell("F1, F3 + CTA", "F5F5F5", false, MID, 19),
            ]
          }),
        ]
      }),
      spacer(120),

      highlight(
        "WAŻNA ZASADA (MWF, odc. 538): Marka eksperta buduje się przez konsekwencję, nie przez zasięg. " +
        "Lepiej publikować 2x tygodniowo przez 12 miesięcy niż 7x przez miesiąc, a potem znikać. " +
        "Niniejszy harmonogram jest skalibrowany na 1 godzinę pracy tygodniowo dzięki systemowi " +
        "repurposingu: jeden Reel → TikTok → fragment do karuzeli → cytat do Stories → akapit do newslettera. " +
        "To nie pięć oddzielnych treści. To jedna treść w pięciu odsłonach.",
        LIGHT_TEAL, TEAL
      ),
    ]
  }]
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync("/home/claude/task3_kurs_na_ldek.docx", buf);
  console.log("OK");
});
