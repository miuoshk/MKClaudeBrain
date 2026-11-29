const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  HeadingLevel, AlignmentType, PageOrientation, BorderStyle, WidthType,
  ShadingType, VerticalAlign,
} = require('docx');

// Kolory per grupa zębów (jasne, żeby druk był czytelny)
const COLOR_SIEKACZE = "E6F1FB";   // jasny niebieski
const COLOR_KLY = "FAEEDA";         // jasny bursztyn
const COLOR_PREMOLARY = "EAF3DE";   // jasna zieleń
const COLOR_TRZONOWCE = "EEEDFE";   // jasny fiolet
const COLOR_OSMKI = "F1EFE8";       // jasny szary

const COLOR_HEADER_BG = "051615";
const COLOR_HEADER_TEXT = "FFFFFF";
const COLOR_GOLD = "C9A84C";
const COLOR_SZCZEKA_HEADER = "FBEAF0";
const COLOR_ZUCHWA_HEADER = "E1F5EE";

const border = { style: BorderStyle.SINGLE, size: 4, color: "9B9B9B" };
const borders = { top: border, bottom: border, left: border, right: border };

// Dane: 16 unikalnych zębów (8 szczęka + 8 żuchwa, bez duplikowania lewej strony)
const zeby = [
  // ===== SZCZĘKA =====
  {
    fdi: "11 / 21",
    grupa: "siekacze",
    color: COLOR_SIEKACZE,
    nazwa: "Siekacz centralny górny",
    korzenie: "1",
    kanaly: "1",
    guzki: "0 (brzeg sieczny + 3 mamelony u młodych)",
    kshtaltKorony: "łopata — szeroki, trapezowaty, wypukła pow. wargowa",
    ksztaltBruzd: "brak (tylko brzeg sieczny)",
    funkcja: "odcinanie kęsów, estetyka, mowa",
    cechaUnikalna: "NAJWIĘKSZY z siekaczy; guzek zębowy z listewkami brzeżnymi na pow. podniebiennej",
  },
  {
    fdi: "12 / 22",
    grupa: "siekacze",
    color: COLOR_SIEKACZE,
    nazwa: "Siekacz boczny górny",
    korzenie: "1",
    kanaly: "1",
    guzki: "0 (brzeg sieczny pochylony dystalnie)",
    kshtaltKorony: "smuklejsza łopata, brzeg sieczny ukośny",
    ksztaltBruzd: "brak",
    funkcja: "odcinanie kęsów, estetyka, mowa",
    cechaUnikalna: "Listewki brzeżne w kształcie Y + foramen caecum (otwór ślepy) przy guzku",
  },
  {
    fdi: "13 / 23",
    grupa: "kły",
    color: COLOR_KLY,
    nazwa: "Kieł górny",
    korzenie: "1",
    kanaly: "1",
    guzki: "1 (guzek sieczny zaostrzony)",
    kshtaltKorony: "pięciokąt z wyraźnym szpicem, mocne wypukłości",
    ksztaltBruzd: "brak",
    funkcja: "odrywanie, estetyka, prowadzenie kła przy ruchach bocznych",
    cechaUnikalna: "NAJDŁUŻSZY KORZEŃ W UZĘBIENIU; Mühlreiter 3/3 najostrzej; 3 wałki na pow. podniebiennej",
  },
  {
    fdi: "14 / 24",
    grupa: "premolary",
    color: COLOR_PREMOLARY,
    nazwa: "Pierwszy przedtrzonowiec górny („czwórka górna")",
    korzenie: "2 (policzkowy + podniebienny)",
    kanaly: "2",
    guzki: "2 (policzkowy WYŻSZY, podniebienny niższy)",
    kshtaltKorony: "sześcian ze ściętymi krawędziami, trapezoidalna pow. żująca",
    ksztaltBruzd: "pojedyncza bruzda przednio-tylna",
    funkcja: "rozdrabnianie, kosmetyka (kształtuje zarys policzków)",
    cechaUnikalna: "JEDYNY PREMOLAR Z 2 KORZENIAMI; „wcięcie na kła" (nerkowate) na pow. mezjalnej",
  },
  {
    fdi: "15 / 25",
    grupa: "premolary",
    color: COLOR_PREMOLARY,
    nazwa: "Drugi przedtrzonowiec górny („piątka górna")",
    korzenie: "1 (czasem 2)",
    kanaly: "1 (czasem 2)",
    guzki: "2 równe wysokością",
    kshtaltKorony: "symetryczny sześcian, owalna pow. żująca",
    ksztaltBruzd: "pojedyncza bruzda przednio-tylna",
    funkcja: "rozdrabnianie",
    cechaUnikalna: "Symetria guzków; BRAK „wcięcia na kła" (odróżnia od 14)",
  },
  {
    fdi: "16 / 26",
    grupa: "trzonowce",
    color: COLOR_TRZONOWCE,
    nazwa: "Pierwszy trzonowiec górny („szóstka górna")",
    korzenie: "3 (policzkowo-mezjalny MB, policzkowo-dystalny DB, podniebienny P)",
    kanaly: "4 (MB1 + MB2 + DB + P)",
    guzki: "4 + guzek Carabellego u ~25% populacji",
    kshtaltKorony: "romboidalny / czworokątny",
    ksztaltBruzd: "litera H (dwie pionowe + jedna pozioma)",
    funkcja: "miażdżenie pokarmu, główny filar okluzji",
    cechaUnikalna: "SKOŚNY WAŁEK (oblique ridge) łączy guzek MP z DB — TYLKO górne trzonowce! Słynny kanał MB2 kluczowy w endodoncji",
  },
  {
    fdi: "17 / 27",
    grupa: "trzonowce",
    color: COLOR_TRZONOWCE,
    nazwa: "Drugi trzonowiec górny („siódemka górna")",
    korzenie: "3",
    kanaly: "3 (czasem 4)",
    guzki: "3-4 (trzy warianty wg Zuckerkandla)",
    kshtaltKorony: "czworokąt / trójkąt / owal — 3 warianty morfologiczne",
    ksztaltBruzd: "H spłaszczona lub trójkątna",
    funkcja: "miażdżenie",
    cechaUnikalna: "Zanikający guzek dystalno-językowy; większa zmienność kształtu niż 16",
  },
  {
    fdi: "18 / 28",
    grupa: "ósemki",
    color: COLOR_OSMKI,
    nazwa: "Ząb mądrości górny",
    korzenie: "zmienne (1-3, często zlane)",
    kanaly: "zmienne",
    guzki: "3-8 (ogromna zmienność)",
    kshtaltKorony: "nieregularny, często szczątkowy „soplowaty"",
    ksztaltBruzd: "promieniste bruzdy zbiegające się centralnie",
    funkcja: "szczątkowa / rezerwa protetyczna",
    cechaUnikalna: "NAJWIĘKSZA ZMIENNOŚĆ w całym uzębieniu; ~20% populacji bez zawiązka",
  },
  // ===== ŻUCHWA =====
  {
    fdi: "31 / 41",
    grupa: "siekacze",
    color: COLOR_SIEKACZE,
    nazwa: "Siekacz centralny dolny",
    korzenie: "1",
    kanaly: "1 (czasem 2)",
    guzki: "0 (brzeg sieczny prosty, prostopadły do osi)",
    kshtaltKorony: "dłuto — wąski, symetryczny",
    ksztaltBruzd: "brak",
    funkcja: "odcinanie kęsów, mowa",
    cechaUnikalna: "NAJMNIEJSZY ZĄB W CAŁYM UZĘBIENIU; cechy Mühlreitera ledwo zaznaczone",
  },
  {
    fdi: "32 / 42",
    grupa: "siekacze",
    color: COLOR_SIEKACZE,
    nazwa: "Siekacz boczny dolny",
    korzenie: "1",
    kanaly: "1 (czasem 2)",
    guzki: "0 (brzeg sieczny lekko skośny, 2-3°)",
    kshtaltKorony: "dłuto",
    ksztaltBruzd: "brak",
    funkcja: "odcinanie kęsów, mowa",
    cechaUnikalna: "Nieco większy od 31; cecha kąta dyskretna (2-3°)",
  },
  {
    fdi: "33 / 43",
    grupa: "kły",
    color: COLOR_KLY,
    nazwa: "Kieł dolny",
    korzenie: "1",
    kanaly: "1",
    guzki: "1",
    kshtaltKorony: "pięciokąt smuklejszy niż górny",
    ksztaltBruzd: "brak",
    funkcja: "odrywanie, estetyka",
    cechaUnikalna: "Korzeń KRÓTSZY od 13, bardziej spłaszczony bocznie; guzek pow. językowej słabo rozwinięty",
  },
  {
    fdi: "34 / 44",
    grupa: "premolary",
    color: COLOR_PREMOLARY,
    nazwa: "Pierwszy przedtrzonowiec dolny („czwórka dolna")",
    korzenie: "1",
    kanaly: "1",
    guzki: "2 (DUŻY policzkowy + MAŁY, prawie szczątkowy językowy)",
    kshtaltKorony: "skośny sześcian — spad językowy, pow. żująca okrągła",
    ksztaltBruzd: "bruzda przednio-tylna skrócona",
    funkcja: "rozdrabnianie",
    cechaUnikalna: "KORONA POCHYLONA JĘZYKOWO (szczyt guzka policzkowego leży na osi korzenia); NAJMNIEJSZY premolar",
  },
  {
    fdi: "35 / 45",
    grupa: "premolary",
    color: COLOR_PREMOLARY,
    nazwa: "Drugi przedtrzonowiec dolny („piątka dolna")",
    korzenie: "1",
    kanaly: "1",
    guzki: "2 (równe) lub 3 (1 policzkowy + 2 językowe)",
    kshtaltKorony: "sześcian pochylony językowo, masywniejszy od 34",
    ksztaltBruzd: "Y (przy 3 guzkach) lub + (przy 2 guzkach)",
    funkcja: "rozdrabnianie",
    cechaUnikalna: "Korona też pochylona językowo; guzek językowy w pełni rozwinięty (odróżnia od 34)",
  },
  {
    fdi: "36 / 46",
    grupa: "trzonowce",
    color: COLOR_TRZONOWCE,
    nazwa: "Pierwszy trzonowiec dolny („szóstka dolna")",
    korzenie: "2 (mezjalny + dystalny)",
    kanaly: "3 (MB + ML + D) — mezjalny korzeń ma 2 kanały",
    guzki: "5 (3 policzkowe + 2 językowe)",
    kshtaltKorony: "prostokąt wydłużony mezjo-dystalnie",
    ksztaltBruzd: "Y5 (klasyczna, trójramienna) lub +5",
    funkcja: "miażdżenie pokarmu, główny filar okluzji żuchwy",
    cechaUnikalna: "JEDYNY ZĄB Z 5 GUZKAMI bez nazwy własnej (pierwszy zęba mlecznego!); otwór ślepy na pow. policzkowej",
  },
  {
    fdi: "37 / 47",
    grupa: "trzonowce",
    color: COLOR_TRZONOWCE,
    nazwa: "Drugi trzonowiec dolny („siódemka dolna")",
    korzenie: "2",
    kanaly: "3",
    guzki: "4 (2 policzkowe + 2 językowe, równe)",
    kshtaltKorony: "kwadratowy",
    ksztaltBruzd: "krzyż (+)",
    funkcja: "miażdżenie",
    cechaUnikalna: "4 równe guzki (w przeciwieństwie do 36 z 5); jedna bruzda z otworem ślepym na policzkowej",
  },
  {
    fdi: "38 / 48",
    grupa: "ósemki",
    color: COLOR_OSMKI,
    nazwa: "Ząb mądrości dolny",
    korzenie: "2 (często zlane)",
    kanaly: "2-3",
    guzki: "4-5",
    kshtaltKorony: "nieregularny",
    ksztaltBruzd: "zmienne",
    funkcja: "szczątkowa",
    cechaUnikalna: "Radix entomolaris (dodatkowy korzeń językowy) u ~3-5% Europejczyków, >30% Azjatów",
  },
];

// Pomocnicze: cela nagłówkowa
function headerCell(text, widthDxa) {
  return new TableCell({
    width: { size: widthDxa, type: WidthType.DXA },
    shading: { fill: COLOR_HEADER_BG, type: ShadingType.CLEAR, color: "auto" },
    borders,
    margins: { top: 100, bottom: 100, left: 120, right: 120 },
    verticalAlign: VerticalAlign.CENTER,
    children: [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [
          new TextRun({ text, bold: true, color: COLOR_HEADER_TEXT, size: 18, font: "Arial" }),
        ],
      }),
    ],
  });
}

// Pomocnicze: cela danych
function dataCell(text, widthDxa, color, opts = {}) {
  const { bold = false, center = false, size = 18 } = opts;
  return new TableCell({
    width: { size: widthDxa, type: WidthType.DXA },
    shading: { fill: color, type: ShadingType.CLEAR, color: "auto" },
    borders,
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    verticalAlign: VerticalAlign.TOP,
    children: [
      new Paragraph({
        alignment: center ? AlignmentType.CENTER : AlignmentType.LEFT,
        children: [new TextRun({ text, bold, size, font: "Arial" })],
      }),
    ],
  });
}

// Sekcja z separatorem (szczęka / żuchwa)
function separatorRow(text, bgColor, totalWidth, colCount) {
  return new TableRow({
    children: [
      new TableCell({
        width: { size: totalWidth, type: WidthType.DXA },
        columnSpan: colCount,
        shading: { fill: bgColor, type: ShadingType.CLEAR, color: "auto" },
        borders,
        margins: { top: 120, bottom: 120, left: 140, right: 140 },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [new TextRun({ text, bold: true, size: 22, font: "Arial", color: "2C2C2A" })],
          }),
        ],
      }),
    ],
  });
}

// Landscape US Letter: content width = 15840 - 2*720 = 14400 DXA (przy 0.5" marginesach)
// Skróćmy marginesy do 0.5" żeby tabela się zmieściła komfortowo
const CONTENT_WIDTH = 14400;

// Podział kolumn (suma = 14400)
const colWidths = [
  900,   // FDI
  2400,  // Nazwa
  1200,  // Korzenie
  1200,  // Kanały
  1600,  // Guzki
  2000,  // Kształt korony
  1400,  // Kształt bruzd
  1500,  // Funkcja
  2200,  // Cecha unikalna
];

const headerRow = new TableRow({
  tableHeader: true,
  children: [
    headerCell("FDI", colWidths[0]),
    headerCell("Nazwa zęba", colWidths[1]),
    headerCell("Korzenie", colWidths[2]),
    headerCell("Kanały", colWidths[3]),
    headerCell("Guzki", colWidths[4]),
    headerCell("Kształt korony", colWidths[5]),
    headerCell("Kształt bruzd", colWidths[6]),
    headerCell("Funkcja", colWidths[7]),
    headerCell("Cecha unikalna", colWidths[8]),
  ],
});

const rows = [headerRow];

// Separator szczęki
rows.push(separatorRow("SZCZĘKA — górny łuk", COLOR_SZCZEKA_HEADER, CONTENT_WIDTH, 9));

zeby.slice(0, 8).forEach((z) => {
  rows.push(
    new TableRow({
      children: [
        dataCell(z.fdi, colWidths[0], z.color, { bold: true, center: true, size: 20 }),
        dataCell(z.nazwa, colWidths[1], z.color, { bold: true }),
        dataCell(z.korzenie, colWidths[2], z.color),
        dataCell(z.kanaly, colWidths[3], z.color),
        dataCell(z.guzki, colWidths[4], z.color),
        dataCell(z.kshtaltKorony, colWidths[5], z.color),
        dataCell(z.ksztaltBruzd, colWidths[6], z.color),
        dataCell(z.funkcja, colWidths[7], z.color),
        dataCell(z.cechaUnikalna, colWidths[8], z.color),
      ],
    })
  );
});

// Separator żuchwy
rows.push(separatorRow("ŻUCHWA — dolny łuk", COLOR_ZUCHWA_HEADER, CONTENT_WIDTH, 9));

zeby.slice(8).forEach((z) => {
  rows.push(
    new TableRow({
      children: [
        dataCell(z.fdi, colWidths[0], z.color, { bold: true, center: true, size: 20 }),
        dataCell(z.nazwa, colWidths[1], z.color, { bold: true }),
        dataCell(z.korzenie, colWidths[2], z.color),
        dataCell(z.kanaly, colWidths[3], z.color),
        dataCell(z.guzki, colWidths[4], z.color),
        dataCell(z.kshtaltKorony, colWidths[5], z.color),
        dataCell(z.ksztaltBruzd, colWidths[6], z.color),
        dataCell(z.funkcja, colWidths[7], z.color),
        dataCell(z.cechaUnikalna, colWidths[8], z.color),
      ],
    })
  );
});

const mainTable = new Table({
  width: { size: CONTENT_WIDTH, type: WidthType.DXA },
  columnWidths: colWidths,
  rows,
});

// Legenda kolorów — mini tabela
const legendWidths = [2500, 11900];
const legendRows = [
  new TableRow({
    children: [
      new TableCell({
        width: { size: legendWidths[0], type: WidthType.DXA },
        shading: { fill: COLOR_SIEKACZE, type: ShadingType.CLEAR, color: "auto" },
        borders,
        margins: { top: 60, bottom: 60, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: "Siekacze (1-2)", bold: true, size: 18, font: "Arial" })] })],
      }),
      new TableCell({
        width: { size: legendWidths[1], type: WidthType.DXA },
        borders,
        margins: { top: 60, bottom: 60, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: "Jednokorzeniowe, brzeg sieczny, funkcja: cięcie pokarmu", size: 18, font: "Arial" })] })],
      }),
    ],
  }),
  new TableRow({
    children: [
      new TableCell({
        width: { size: legendWidths[0], type: WidthType.DXA },
        shading: { fill: COLOR_KLY, type: ShadingType.CLEAR, color: "auto" },
        borders,
        margins: { top: 60, bottom: 60, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: "Kły (3)", bold: true, size: 18, font: "Arial" })] })],
      }),
      new TableCell({
        width: { size: legendWidths[1], type: WidthType.DXA },
        borders,
        margins: { top: 60, bottom: 60, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: "Najdłuższy korzeń w uzębieniu, 1 guzek sieczny zaostrzony, funkcja: rozrywanie", size: 18, font: "Arial" })] })],
      }),
    ],
  }),
  new TableRow({
    children: [
      new TableCell({
        width: { size: legendWidths[0], type: WidthType.DXA },
        shading: { fill: COLOR_PREMOLARY, type: ShadingType.CLEAR, color: "auto" },
        borders,
        margins: { top: 60, bottom: 60, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: "Premolary (4-5)", bold: true, size: 18, font: "Arial" })] })],
      }),
      new TableCell({
        width: { size: legendWidths[1], type: WidthType.DXA },
        borders,
        margins: { top: 60, bottom: 60, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: "Przejściowe między kłem a trzonowcem, 2 guzki (policzkowy + językowy/podniebienny), funkcja: rozdrabnianie", size: 18, font: "Arial" })] })],
      }),
    ],
  }),
  new TableRow({
    children: [
      new TableCell({
        width: { size: legendWidths[0], type: WidthType.DXA },
        shading: { fill: COLOR_TRZONOWCE, type: ShadingType.CLEAR, color: "auto" },
        borders,
        margins: { top: 60, bottom: 60, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: "Trzonowce (6-7)", bold: true, size: 18, font: "Arial" })] })],
      }),
      new TableCell({
        width: { size: legendWidths[1], type: WidthType.DXA },
        borders,
        margins: { top: 60, bottom: 60, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: "Wielokorzeniowe (górne 3, dolne 2), 4-5 guzków, duża powierzchnia żująca, funkcja: miażdżenie", size: 18, font: "Arial" })] })],
      }),
    ],
  }),
  new TableRow({
    children: [
      new TableCell({
        width: { size: legendWidths[0], type: WidthType.DXA },
        shading: { fill: COLOR_OSMKI, type: ShadingType.CLEAR, color: "auto" },
        borders,
        margins: { top: 60, bottom: 60, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: "Ósemki (8)", bold: true, size: 18, font: "Arial" })] })],
      }),
      new TableCell({
        width: { size: legendWidths[1], type: WidthType.DXA },
        borders,
        margins: { top: 60, bottom: 60, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: "Zęby mądrości, największa zmienność morfologiczna w całym uzębieniu, funkcja szczątkowa", size: 18, font: "Arial" })] })],
      }),
    ],
  }),
];

const legendTable = new Table({
  width: { size: 14400, type: WidthType.DXA },
  columnWidths: legendWidths,
  rows: legendRows,
});

// Sekcja: 7 zasad zapamiętywania
const zasadyData = [
  {
    title: "1. Symetria diagonalna",
    body: "Lewa i prawa strona to lustrzane odbicia — uczysz się 8 zębów szczęki + 8 żuchwy = 16 unikalnych typów, a nie 32. Mnemonika: „Uczę się jednego kwadrantu, reszta leci sama".",
  },
  {
    title: "2. Piramida korzeni",
    body: "Górne: 1-1-1-2-1-3-3-zmienne. Dolne: 1-1-1-1-1-2-2-zmienne. Górne mają więcej korzeni (stołek trójnożny oparty o zatokę szczękową). KILLER-wyjątek: 14/24 to jedyny premolar z 2 korzeniami.",
  },
  {
    title: "3. Kanały = korzenie + wyjątki endo",
    body: "Reguła kciuka: tyle kanałów co korzeni. Dwa wyjątki: 16/26 mają 4 kanały (słynny MB2). 36/46 mają 3 kanały mimo 2 korzeni (korzeń mezjalny ma 2 kanały).",
  },
  {
    title: "4. Guzki rosną z funkcją",
    body: "Siekacze — 0 (brzeg sieczny). Kły — 1 (szpic). Premolary — 2. Trzonowce górne — 4 (+Carabelli u 16/26). Trzonowce dolne pierwsze — 5 (unikat!), dolne drugie — 4. „Przednie tną, kły rozrywają, premolary przechodzą, trzonowce miażdżą".",
  },
  {
    title: "5. Bruzdy jak litery",
    body: "H — pierwszy trzonowiec górny (16/26). Y5 — pierwszy trzonowiec dolny z 5 guzkami (36/46). Krzyż + — drugi trzonowiec dolny (37/47). Mnemonika: „Górne mówią H, dolne pierwsze Y lub +, dolne drugie zawsze +".",
  },
  {
    title: "6. Skośny wałek = górny trzonowiec",
    body: "Oblique ridge łączący guzek mezjalno-podniebienny z dystalno-policzkowym występuje TYLKO na górnych trzonowcach. Widzisz go → 100% ząb szczęki.",
  },
  {
    title: "7. Cechy Mühlreitera (K-K-W)",
    body: "Kąt mezjalny ostry + Korzeń odchylony dystalnie + Wypukłość mezjalnie. Najostrzej spełniają kły (zacznij od nich przy ćwiczeniu rozpoznawania strony). Siekacze dolne — cechy ledwo zaznaczone.",
  },
];

const zasadyContent = [];
zasadyData.forEach((z) => {
  zasadyContent.push(
    new Paragraph({
      spacing: { before: 180, after: 60 },
      children: [new TextRun({ text: z.title, bold: true, size: 22, font: "Arial", color: "854F0B" })],
    })
  );
  zasadyContent.push(
    new Paragraph({
      spacing: { after: 120 },
      children: [new TextRun({ text: z.body, size: 20, font: "Arial" })],
    })
  );
});

const doc = new Document({
  styles: {
    default: { document: { run: { font: "Arial", size: 20 } } },
    paragraphStyles: [
      {
        id: "Heading1",
        name: "Heading 1",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: { size: 36, bold: true, font: "Arial", color: "051615" },
        paragraph: { spacing: { before: 240, after: 240 }, outlineLevel: 0 },
      },
      {
        id: "Heading2",
        name: "Heading 2",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: { size: 28, bold: true, font: "Arial", color: "051615" },
        paragraph: { spacing: { before: 300, after: 150 }, outlineLevel: 1 },
      },
    ],
  },
  sections: [
    {
      properties: {
        page: {
          size: {
            width: 12240,
            height: 15840,
            orientation: PageOrientation.LANDSCAPE,
          },
          margin: { top: 720, right: 720, bottom: 720, left: 720 },
        },
      },
      children: [
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: "Anatomia zębów stałych — 16 typów do opanowania", bold: true })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 240 },
          children: [
            new TextRun({
              text: "Kurs materiałoznawstwa i protetyki I · ŚUM Zabrze",
              italics: true,
              size: 20,
              color: "5F5E5A",
              font: "Arial",
            }),
          ],
        }),
        new Paragraph({
          spacing: { after: 200 },
          children: [
            new TextRun({
              text: "Lewa i prawa strona łuku to lustrzane odbicia — nie uczysz się 32 zębów, tylko 16 unikalnych typów. Kolory tabeli grupują zęby funkcjonalnie (patrz legenda pod tabelą). Numer FDI w formacie „11 / 21" oznacza, że ten sam ząb występuje po obu stronach łuku górnego; analogicznie „31 / 41" dla łuku dolnego.",
              size: 20,
              font: "Arial",
            }),
          ],
        }),
        mainTable,
        new Paragraph({ spacing: { before: 240, after: 0 }, children: [new TextRun({ text: "" })] }),
        new Paragraph({
          heading: HeadingLevel.HEADING_2,
          children: [new TextRun({ text: "Legenda kolorów — grupy funkcjonalne" })],
        }),
        legendTable,
        new Paragraph({ spacing: { before: 240, after: 0 }, children: [new TextRun({ text: "" })] }),
        new Paragraph({
          heading: HeadingLevel.HEADING_2,
          children: [new TextRun({ text: "7 zasad zapamiętywania (zamiast kucia 16 wierszy)" })],
        }),
        ...zasadyContent,
        new Paragraph({
          spacing: { before: 240, after: 60 },
          children: [new TextRun({ text: "Protokół identyfikacji na ćwiczeniach / OSCE", bold: true, size: 24, font: "Arial", color: "051615" })],
        }),
        new Paragraph({
          spacing: { after: 80 },
          children: [new TextRun({ text: "Gdy trzymasz w ręku nieznany ząb, jedź algorytmem:", size: 20, font: "Arial" })],
        }),
        new Paragraph({
          spacing: { after: 60 },
          children: [
            new TextRun({ text: "Krok 1 — górny czy dolny? ", bold: true, size: 20, font: "Arial" }),
            new TextRun({ text: "Liczba korzeni (3 = górny trzonowiec; 2 rozstawione mezjo-dystalnie = dolny trzonowiec; 2 policzkowo-podniebiennie = górny pierwszy premolar). Kształt korony (łopata → górny siekacz, dłuto → dolny siekacz).", size: 20, font: "Arial" }),
          ],
        }),
        new Paragraph({
          spacing: { after: 60 },
          children: [
            new TextRun({ text: "Krok 2 — która grupa? ", bold: true, size: 20, font: "Arial" }),
            new TextRun({ text: "Liczba guzków: 0 = siekacz, 1 = kieł, 2 = premolar, 4-5 = trzonowiec.", size: 20, font: "Arial" }),
          ],
        }),
        new Paragraph({
          spacing: { after: 60 },
          children: [
            new TextRun({ text: "Krok 3 — który z grupy? ", bold: true, size: 20, font: "Arial" }),
            new TextRun({ text: "Cecha unikalna z tabeli: skośny wałek + H = 16/26; 5 guzków + Y = 36/46; najdłuższy korzeń = kieł górny.", size: 20, font: "Arial" }),
          ],
        }),
        new Paragraph({
          spacing: { after: 60 },
          children: [
            new TextRun({ text: "Krok 4 — lewy czy prawy? ", bold: true, size: 20, font: "Arial" }),
            new TextRun({ text: "Cechy Mühlreitera: kąt mezjalny ostry wskazuje linię pośrodkową, korzeń odchylony dystalnie.", size: 20, font: "Arial" }),
          ],
        }),
        new Paragraph({
          spacing: { after: 60 },
          children: [
            new TextRun({ text: "Krok 5 — numer w trzech systemach. ", bold: true, size: 20, font: "Arial" }),
            new TextRun({ text: "FDI (2 cyfry) → Haderup (cyfra + znak kwadrantu: + górne, − dolne; znak po cyfrze = prawa, przed = lewa) → Zsigmondy (cyfra + kątownik kwadrantu).", size: 20, font: "Arial" }),
          ],
        }),
      ],
    },
  ],
});

Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync("/home/claude/anatomia_zebow.docx", buffer);
  console.log("done");
});
