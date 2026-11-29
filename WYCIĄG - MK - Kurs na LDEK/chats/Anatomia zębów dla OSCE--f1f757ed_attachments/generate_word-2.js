const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  HeadingLevel, AlignmentType, PageOrientation, BorderStyle, WidthType,
  ShadingType, VerticalAlign,
} = require('docx');

const COLOR_SIEKACZE = "E6F1FB";
const COLOR_KLY = "FAEEDA";
const COLOR_PREMOLARY = "EAF3DE";
const COLOR_TRZONOWCE = "EEEDFE";
const COLOR_OSMKI = "F1EFE8";

const COLOR_HEADER_BG = "051615";
const COLOR_HEADER_TEXT = "FFFFFF";
const COLOR_SZCZEKA_HEADER = "FBEAF0";
const COLOR_ZUCHWA_HEADER = "E1F5EE";

const border = { style: BorderStyle.SINGLE, size: 4, color: "9B9B9B" };
const borders = { top: border, bottom: border, left: border, right: border };

// Pomocnicze stałe dla cudzysłowów typograficznych (robimy je z ord żeby uniknąć problemów z parsingiem)
const LQ = String.fromCharCode(8222);  // „
const RQ = String.fromCharCode(8221);  // ”

const zeby = [
  {
    fdi: "11 / 21",
    color: COLOR_SIEKACZE,
    nazwa: "Siekacz centralny górny",
    korzenie: "1",
    kanaly: "1",
    guzki: "0 (brzeg sieczny + 3 mamelony u młodych)",
    korona: "łopata — szeroki, trapezowaty, wypukła pow. wargowa",
    bruzdy: "brak (tylko brzeg sieczny)",
    funkcja: "odcinanie kęsów, estetyka, mowa",
    cecha: "NAJWIĘKSZY z siekaczy; guzek zębowy z listewkami brzeżnymi na pow. podniebiennej",
  },
  {
    fdi: "12 / 22",
    color: COLOR_SIEKACZE,
    nazwa: "Siekacz boczny górny",
    korzenie: "1",
    kanaly: "1",
    guzki: "0 (brzeg sieczny pochylony dystalnie)",
    korona: "smuklejsza łopata, brzeg sieczny ukośny",
    bruzdy: "brak",
    funkcja: "odcinanie kęsów, estetyka, mowa",
    cecha: "Listewki brzeżne w kształcie Y + foramen caecum (otwór ślepy) przy guzku",
  },
  {
    fdi: "13 / 23",
    color: COLOR_KLY,
    nazwa: "Kieł górny",
    korzenie: "1",
    kanaly: "1",
    guzki: "1 (guzek sieczny zaostrzony)",
    korona: "pięciokąt z wyraźnym szpicem, mocne wypukłości",
    bruzdy: "brak",
    funkcja: "odrywanie, estetyka, prowadzenie kła przy ruchach bocznych",
    cecha: "NAJDŁUŻSZY KORZEŃ W UZĘBIENIU; Mühlreiter 3/3 najostrzej; 3 wałki na pow. podniebiennej",
  },
  {
    fdi: "14 / 24",
    color: COLOR_PREMOLARY,
    nazwa: `Pierwszy przedtrzonowiec górny (${LQ}czwórka górna${RQ})`,
    korzenie: "2 (policzkowy + podniebienny)",
    kanaly: "2",
    guzki: "2 (policzkowy WYŻSZY, podniebienny niższy)",
    korona: "sześcian ze ściętymi krawędziami, trapezoidalna pow. żująca",
    bruzdy: "pojedyncza bruzda przednio-tylna",
    funkcja: "rozdrabnianie, kosmetyka (kształtuje zarys policzków)",
    cecha: `JEDYNY PREMOLAR Z 2 KORZENIAMI; ${LQ}wcięcie na kła${RQ} (nerkowate) na pow. mezjalnej`,
  },
  {
    fdi: "15 / 25",
    color: COLOR_PREMOLARY,
    nazwa: `Drugi przedtrzonowiec górny (${LQ}piątka górna${RQ})`,
    korzenie: "1 (czasem 2)",
    kanaly: "1 (czasem 2)",
    guzki: "2 równe wysokością",
    korona: "symetryczny sześcian, owalna pow. żująca",
    bruzdy: "pojedyncza bruzda przednio-tylna",
    funkcja: "rozdrabnianie",
    cecha: `Symetria guzków; BRAK ${LQ}wcięcia na kła${RQ} (odróżnia od 14)`,
  },
  {
    fdi: "16 / 26",
    color: COLOR_TRZONOWCE,
    nazwa: `Pierwszy trzonowiec górny (${LQ}szóstka górna${RQ})`,
    korzenie: "3 (policzkowo-mezjalny MB, policzkowo-dystalny DB, podniebienny P)",
    kanaly: "4 (MB1 + MB2 + DB + P)",
    guzki: "4 + guzek Carabellego u ~25% populacji",
    korona: "romboidalny / czworokątny",
    bruzdy: "litera H (dwie pionowe + jedna pozioma)",
    funkcja: "miażdżenie pokarmu, główny filar okluzji",
    cecha: "SKOŚNY WAŁEK (oblique ridge) łączy guzek MP z DB — TYLKO górne trzonowce! Słynny kanał MB2 kluczowy w endodoncji",
  },
  {
    fdi: "17 / 27",
    color: COLOR_TRZONOWCE,
    nazwa: `Drugi trzonowiec górny (${LQ}siódemka górna${RQ})`,
    korzenie: "3",
    kanaly: "3 (czasem 4)",
    guzki: "3-4 (trzy warianty wg Zuckerkandla)",
    korona: "czworokąt / trójkąt / owal — 3 warianty morfologiczne",
    bruzdy: "H spłaszczona lub trójkątna",
    funkcja: "miażdżenie",
    cecha: "Zanikający guzek dystalno-językowy; większa zmienność kształtu niż 16",
  },
  {
    fdi: "18 / 28",
    color: COLOR_OSMKI,
    nazwa: "Ząb mądrości górny",
    korzenie: "zmienne (1-3, często zlane)",
    kanaly: "zmienne",
    guzki: "3-8 (ogromna zmienność)",
    korona: `nieregularny, często szczątkowy ${LQ}soplowaty${RQ}`,
    bruzdy: "promieniste bruzdy zbiegające się centralnie",
    funkcja: "szczątkowa / rezerwa protetyczna",
    cecha: "NAJWIĘKSZA ZMIENNOŚĆ w całym uzębieniu; ~20% populacji bez zawiązka",
  },
  {
    fdi: "31 / 41",
    color: COLOR_SIEKACZE,
    nazwa: "Siekacz centralny dolny",
    korzenie: "1",
    kanaly: "1 (czasem 2)",
    guzki: "0 (brzeg sieczny prosty, prostopadły do osi)",
    korona: "dłuto — wąski, symetryczny",
    bruzdy: "brak",
    funkcja: "odcinanie kęsów, mowa",
    cecha: "NAJMNIEJSZY ZĄB W CAŁYM UZĘBIENIU; cechy Mühlreitera ledwo zaznaczone",
  },
  {
    fdi: "32 / 42",
    color: COLOR_SIEKACZE,
    nazwa: "Siekacz boczny dolny",
    korzenie: "1",
    kanaly: "1 (czasem 2)",
    guzki: "0 (brzeg sieczny lekko skośny, 2-3 stopnie)",
    korona: "dłuto",
    bruzdy: "brak",
    funkcja: "odcinanie kęsów, mowa",
    cecha: "Nieco większy od 31; cecha kąta dyskretna (2-3 stopnie)",
  },
  {
    fdi: "33 / 43",
    color: COLOR_KLY,
    nazwa: "Kieł dolny",
    korzenie: "1",
    kanaly: "1",
    guzki: "1",
    korona: "pięciokąt smuklejszy niż górny",
    bruzdy: "brak",
    funkcja: "odrywanie, estetyka",
    cecha: "Korzeń KRÓTSZY od 13, bardziej spłaszczony bocznie; guzek pow. językowej słabo rozwinięty",
  },
  {
    fdi: "34 / 44",
    color: COLOR_PREMOLARY,
    nazwa: `Pierwszy przedtrzonowiec dolny (${LQ}czwórka dolna${RQ})`,
    korzenie: "1",
    kanaly: "1",
    guzki: "2 (DUŻY policzkowy + MAŁY, prawie szczątkowy językowy)",
    korona: "skośny sześcian — spad językowy, pow. żująca okrągła",
    bruzdy: "bruzda przednio-tylna skrócona",
    funkcja: "rozdrabnianie",
    cecha: "KORONA POCHYLONA JĘZYKOWO (szczyt guzka policzkowego leży na osi korzenia); NAJMNIEJSZY premolar",
  },
  {
    fdi: "35 / 45",
    color: COLOR_PREMOLARY,
    nazwa: `Drugi przedtrzonowiec dolny (${LQ}piątka dolna${RQ})`,
    korzenie: "1",
    kanaly: "1",
    guzki: "2 (równe) lub 3 (1 policzkowy + 2 językowe)",
    korona: "sześcian pochylony językowo, masywniejszy od 34",
    bruzdy: "Y (przy 3 guzkach) lub + (przy 2 guzkach)",
    funkcja: "rozdrabnianie",
    cecha: "Korona też pochylona językowo; guzek językowy w pełni rozwinięty (odróżnia od 34)",
  },
  {
    fdi: "36 / 46",
    color: COLOR_TRZONOWCE,
    nazwa: `Pierwszy trzonowiec dolny (${LQ}szóstka dolna${RQ})`,
    korzenie: "2 (mezjalny + dystalny)",
    kanaly: "3 (MB + ML + D) — mezjalny korzeń ma 2 kanały",
    guzki: "5 (3 policzkowe + 2 językowe)",
    korona: "prostokąt wydłużony mezjo-dystalnie",
    bruzdy: "Y5 (klasyczna, trójramienna) lub +5",
    funkcja: "miażdżenie pokarmu, główny filar okluzji żuchwy",
    cecha: "JEDYNY ZĄB Z 5 GUZKAMI bez nazwy własnej; otwór ślepy na pow. policzkowej",
  },
  {
    fdi: "37 / 47",
    color: COLOR_TRZONOWCE,
    nazwa: `Drugi trzonowiec dolny (${LQ}siódemka dolna${RQ})`,
    korzenie: "2",
    kanaly: "3",
    guzki: "4 (2 policzkowe + 2 językowe, równe)",
    korona: "kwadratowy",
    bruzdy: "krzyż (+)",
    funkcja: "miażdżenie",
    cecha: "4 równe guzki (w przeciwieństwie do 36 z 5); jedna bruzda z otworem ślepym na policzkowej",
  },
  {
    fdi: "38 / 48",
    color: COLOR_OSMKI,
    nazwa: "Ząb mądrości dolny",
    korzenie: "2 (często zlane)",
    kanaly: "2-3",
    guzki: "4-5",
    korona: "nieregularny",
    bruzdy: "zmienne",
    funkcja: "szczątkowa",
    cecha: "Radix entomolaris (dodatkowy korzeń językowy) u ~3-5% Europejczyków, >30% Azjatów",
  },
];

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
        children: [new TextRun({ text, bold: true, color: COLOR_HEADER_TEXT, size: 18, font: "Arial" })],
      }),
    ],
  });
}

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

const CONTENT_WIDTH = 14400;
const colWidths = [900, 2400, 1200, 1200, 1600, 2000, 1400, 1500, 2200];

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
rows.push(separatorRow("SZCZĘKA — górny łuk (kwadranty 1 i 2)", COLOR_SZCZEKA_HEADER, CONTENT_WIDTH, 9));

zeby.slice(0, 8).forEach((z) => {
  rows.push(new TableRow({
    children: [
      dataCell(z.fdi, colWidths[0], z.color, { bold: true, center: true, size: 20 }),
      dataCell(z.nazwa, colWidths[1], z.color, { bold: true }),
      dataCell(z.korzenie, colWidths[2], z.color),
      dataCell(z.kanaly, colWidths[3], z.color),
      dataCell(z.guzki, colWidths[4], z.color),
      dataCell(z.korona, colWidths[5], z.color),
      dataCell(z.bruzdy, colWidths[6], z.color),
      dataCell(z.funkcja, colWidths[7], z.color),
      dataCell(z.cecha, colWidths[8], z.color),
    ],
  }));
});

rows.push(separatorRow("ŻUCHWA — dolny łuk (kwadranty 3 i 4)", COLOR_ZUCHWA_HEADER, CONTENT_WIDTH, 9));

zeby.slice(8).forEach((z) => {
  rows.push(new TableRow({
    children: [
      dataCell(z.fdi, colWidths[0], z.color, { bold: true, center: true, size: 20 }),
      dataCell(z.nazwa, colWidths[1], z.color, { bold: true }),
      dataCell(z.korzenie, colWidths[2], z.color),
      dataCell(z.kanaly, colWidths[3], z.color),
      dataCell(z.guzki, colWidths[4], z.color),
      dataCell(z.korona, colWidths[5], z.color),
      dataCell(z.bruzdy, colWidths[6], z.color),
      dataCell(z.funkcja, colWidths[7], z.color),
      dataCell(z.cecha, colWidths[8], z.color),
    ],
  }));
});

const mainTable = new Table({
  width: { size: CONTENT_WIDTH, type: WidthType.DXA },
  columnWidths: colWidths,
  rows,
});

// Legenda
const legendWidths = [2500, 11900];
const legendData = [
  { color: COLOR_SIEKACZE, name: "Siekacze (1-2)", desc: "Jednokorzeniowe, brzeg sieczny (brak guzków), funkcja: cięcie pokarmu" },
  { color: COLOR_KLY, name: "Kły (3)", desc: "Najdłuższy korzeń w uzębieniu, 1 guzek sieczny zaostrzony, funkcja: rozrywanie" },
  { color: COLOR_PREMOLARY, name: "Premolary (4-5)", desc: "Przejściowe między kłem a trzonowcem, 2 guzki (policzkowy + językowy/podniebienny), funkcja: rozdrabnianie" },
  { color: COLOR_TRZONOWCE, name: "Trzonowce (6-7)", desc: "Wielokorzeniowe (górne 3, dolne 2), 4-5 guzków, duża powierzchnia żująca, funkcja: miażdżenie" },
  { color: COLOR_OSMKI, name: "Ósemki (8)", desc: "Zęby mądrości, największa zmienność morfologiczna w całym uzębieniu, funkcja szczątkowa" },
];

const legendRows = legendData.map((l) => new TableRow({
  children: [
    new TableCell({
      width: { size: legendWidths[0], type: WidthType.DXA },
      shading: { fill: l.color, type: ShadingType.CLEAR, color: "auto" },
      borders,
      margins: { top: 60, bottom: 60, left: 120, right: 120 },
      children: [new Paragraph({ children: [new TextRun({ text: l.name, bold: true, size: 18, font: "Arial" })] })],
    }),
    new TableCell({
      width: { size: legendWidths[1], type: WidthType.DXA },
      borders,
      margins: { top: 60, bottom: 60, left: 120, right: 120 },
      children: [new Paragraph({ children: [new TextRun({ text: l.desc, size: 18, font: "Arial" })] })],
    }),
  ],
}));

const legendTable = new Table({
  width: { size: 14400, type: WidthType.DXA },
  columnWidths: legendWidths,
  rows: legendRows,
});

const zasadyData = [
  {
    t: "1. Symetria diagonalna",
    b: "Lewa i prawa strona to lustrzane odbicia — uczysz się 8 zębów szczęki + 8 żuchwy = 16 unikalnych typów, a nie 32. Mnemonika: uczę się jednego kwadrantu, reszta leci sama.",
  },
  {
    t: "2. Piramida korzeni",
    b: "Górne: 1-1-1-2-1-3-3-zmienne. Dolne: 1-1-1-1-1-2-2-zmienne. Górne mają więcej korzeni (stołek trójnożny oparty o zatokę szczękową). KILLER-wyjątek: 14/24 to jedyny premolar z 2 korzeniami.",
  },
  {
    t: "3. Kanały = korzenie + wyjątki endo",
    b: "Reguła kciuka: tyle kanałów co korzeni. Dwa wyjątki: 16/26 mają 4 kanały (słynny MB2). 36/46 mają 3 kanały mimo 2 korzeni (korzeń mezjalny ma 2 kanały).",
  },
  {
    t: "4. Guzki rosną z funkcją",
    b: "Siekacze — 0 (brzeg sieczny). Kły — 1 (szpic). Premolary — 2. Trzonowce górne — 4 (+Carabelli u 16/26). Trzonowce dolne pierwsze — 5 (unikat!), dolne drugie — 4. Przednie tną, kły rozrywają, premolary przechodzą, trzonowce miażdżą.",
  },
  {
    t: "5. Bruzdy jak litery",
    b: "H — pierwszy trzonowiec górny (16/26). Y5 — pierwszy trzonowiec dolny z 5 guzkami (36/46). Krzyż + — drugi trzonowiec dolny (37/47). Mnemonika: górne mówią H, dolne pierwsze Y lub +, dolne drugie zawsze +.",
  },
  {
    t: "6. Skośny wałek = górny trzonowiec",
    b: "Oblique ridge łączący guzek mezjalno-podniebienny z dystalno-policzkowym występuje TYLKO na górnych trzonowcach. Widzisz go → 100% ząb szczęki.",
  },
  {
    t: "7. Cechy Mühlreitera (K-K-W)",
    b: "Kąt mezjalny ostry + Korzeń odchylony dystalnie + Wypukłość mezjalnie. Najostrzej spełniają kły (zacznij od nich przy ćwiczeniu rozpoznawania strony). Siekacze dolne — cechy ledwo zaznaczone.",
  },
];

const zasadyParagraphs = [];
zasadyData.forEach((z) => {
  zasadyParagraphs.push(new Paragraph({
    spacing: { before: 180, after: 60 },
    children: [new TextRun({ text: z.t, bold: true, size: 22, font: "Arial", color: "854F0B" })],
  }));
  zasadyParagraphs.push(new Paragraph({
    spacing: { after: 120 },
    children: [new TextRun({ text: z.b, size: 20, font: "Arial" })],
  }));
});

const protokol = [
  { k: "Krok 1 — górny czy dolny? ", o: "Liczba korzeni (3 = górny trzonowiec; 2 rozstawione mezjo-dystalnie = dolny trzonowiec; 2 policzkowo-podniebiennie = górny pierwszy premolar). Kształt korony (łopata → górny siekacz, dłuto → dolny siekacz)." },
  { k: "Krok 2 — która grupa? ", o: "Liczba guzków: 0 = siekacz, 1 = kieł, 2 = premolar, 4-5 = trzonowiec." },
  { k: "Krok 3 — który z grupy? ", o: "Cecha unikalna z tabeli: skośny wałek + H = 16/26; 5 guzków + Y = 36/46; najdłuższy korzeń = kieł górny." },
  { k: "Krok 4 — lewy czy prawy? ", o: "Cechy Mühlreitera: kąt mezjalny ostry wskazuje linię pośrodkową, korzeń odchylony dystalnie." },
  { k: "Krok 5 — numer w trzech systemach. ", o: "FDI (2 cyfry) → Haderup (cyfra + znak kwadrantu: + górne, − dolne; znak po cyfrze = prawa, przed = lewa) → Zsigmondy (cyfra + kątownik kwadrantu)." },
];

const doc = new Document({
  styles: {
    default: { document: { run: { font: "Arial", size: 20 } } },
    paragraphStyles: [
      {
        id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 36, bold: true, font: "Arial", color: "051615" },
        paragraph: { spacing: { before: 240, after: 240 }, outlineLevel: 0 },
      },
      {
        id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, font: "Arial", color: "051615" },
        paragraph: { spacing: { before: 300, after: 150 }, outlineLevel: 1 },
      },
    ],
  },
  sections: [
    {
      properties: {
        page: {
          size: { width: 12240, height: 15840, orientation: PageOrientation.LANDSCAPE },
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
          children: [new TextRun({
            text: "Materiałoznawstwo i elementy protetyki I · ŚUM Zabrze",
            italics: true, size: 20, color: "5F5E5A", font: "Arial",
          })],
        }),
        new Paragraph({
          spacing: { after: 200 },
          children: [new TextRun({
            text: `Lewa i prawa strona łuku to lustrzane odbicia — nie uczysz się 32 zębów, tylko 16 unikalnych typów. Kolory tabeli grupują zęby funkcjonalnie (patrz legenda pod tabelą). Numer FDI w formacie ${LQ}11 / 21${RQ} oznacza, że ten sam ząb występuje po obu stronach łuku górnego; analogicznie ${LQ}31 / 41${RQ} dla łuku dolnego.`,
            size: 20, font: "Arial",
          })],
        }),
        mainTable,
        new Paragraph({ spacing: { before: 240 }, children: [new TextRun("")] }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun({ text: "Legenda kolorów — grupy funkcjonalne" })] }),
        legendTable,
        new Paragraph({ spacing: { before: 240 }, children: [new TextRun("")] }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun({ text: "7 zasad zapamiętywania (zamiast kucia 16 wierszy)" })] }),
        ...zasadyParagraphs,
        new Paragraph({
          spacing: { before: 240, after: 60 },
          children: [new TextRun({ text: "Protokół identyfikacji na ćwiczeniach / OSCE", bold: true, size: 24, font: "Arial", color: "051615" })],
        }),
        new Paragraph({
          spacing: { after: 80 },
          children: [new TextRun({ text: "Gdy trzymasz w ręku nieznany ząb, jedź algorytmem:", size: 20, font: "Arial" })],
        }),
        ...protokol.map((p) => new Paragraph({
          spacing: { after: 60 },
          children: [
            new TextRun({ text: p.k, bold: true, size: 20, font: "Arial" }),
            new TextRun({ text: p.o, size: 20, font: "Arial" }),
          ],
        })),
      ],
    },
  ],
});

Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync("/home/claude/anatomia_zebow.docx", buffer);
  console.log("done");
});
