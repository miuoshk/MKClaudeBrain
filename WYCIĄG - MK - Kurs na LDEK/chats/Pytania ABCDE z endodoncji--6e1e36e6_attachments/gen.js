const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, AlignmentType, PageBreak,
  HeadingLevel, BorderStyle, Table, TableRow, TableCell, WidthType, ShadingType, VerticalAlign
} = require("docx");

// ── DANE ──
const questions = [
  ["Środkiem płuczącym o najsilniejszej zdolności rozpuszczania tkanki organicznej w kanale jest:",
    ["nadtlenek wodoru","podchloryn sodu","kwas cytrynowy","chlorheksydyna","wersenian sodu (EDTA)"]],
  ["Wskaż środek, który nie rozpuszcza warstwy mazistej, lecz działa wyłącznie przeciwbakteryjnie i osuszająco:",
    ["chlorheksydyna","kwas cytrynowy","podchloryn sodu","nadtlenek wodoru","wersenian sodu (EDTA)"]],
  ["Mniej toksyczny dla tkanki okołowierzchołkowej, zalecany do płukania kanałów z nieukształtowanym wierzchołkiem, jest:",
    ["nadtlenek wodoru","kwas cytrynowy 40%","podchloryn sodu 5,25%","wersenian sodu (EDTA)","paramonochlorfenol kamforowany"]],
  ["Spośród chelatorów, alternatywą dla EDTA o porównywalnym działaniu, lecz krótszym czasie usuwania warstwy mazistej, jest:",
    ["wodorotlenek wapnia","podchloryn sodu","chlorheksydyna","nadtlenek wodoru","kwas cytrynowy"]],
  ["Mechanizm działania związków chelatujących na zębinę polega na:",
    ["wydzielaniu wolnego tlenu w kanale","alkalizacji środowiska kanału","wiązaniu zębinowych jonów wapnia","denaturacji białek bakteryjnych","utlenianiu błony komórkowej bakterii"]],
  ["Który środek wytrąca toksyczny i karcynogenny osad parachloroaniliny po zmieszaniu z podchlorynem sodu?",
    ["kwas cytrynowy","gliceryna","wersenian sodu (EDTA)","chlorheksydyna","nadtlenek wodoru"]],
  ["Połączenie podchlorynu sodu z nadtlenkiem wodoru skutkuje przede wszystkim:",
    ["wzajemną dezaktywacją jonów oksydacyjnych","utrwaleniem tkanki organicznej w kanaliku","agresywną erozją zębiny korzeniowej","wytrąceniem osadu parachloroaniliny","osłabieniem zdolności rozpuszczania tkanek"]],
  ["Cechą chlorheksydyny odpowiadającą za jej wielodniowe działanie przeciwbakteryjne jest:",
    ["substantywność","lotność i krystalizacja w kanalikach","chelatacja zębinowych jonów wapnia","silne działanie utleniające","obniżanie napięcia powierzchniowego"]],
  ["Mechanizm działania związków fenolowych (ChKM) polega na:",
    ["wiązaniu zębinowych jonów wapnia","selektywnym działaniu na beztlenowce","alkalizacji środowiska kanału","denaturacji białka bakteryjnego","wydzielaniu wolnego jodu"]],
  ["Najczęściej stosowanym związkiem fenolowym w endodoncji jest:",
    ["jodoform","trójkrezolformalina","glutaraldehyd","paramonochlorfenol","formokrezol"]],
  ["Za potencjalnie karcynogenne i o właściwościach utrwalających tkankę uznawane są:",
    ["preparaty jodowe","związki fenolowe kamforowane","formaldehyd i jego pochodne","pochodne chlorheksydyny","preparaty na bazie Ca(OH)\u2082"]],
  ["Środek o szerokim spektrum (bakterio-, grzybo- i przeciwwirusowym), wymagający wywiadu w kierunku alergii, to:",
    ["wodorotlenek wapnia","paramonochlorfenol","płyn Lugola (jod)","chlorheksydyna","metronidazol"]],
  ["Wybiórczo na bakterie bezwzględnie beztlenowe, z alkalizacją środowiska i bez reakcji alergicznych, działa:",
    ["płyn Lugola","metronidazol","glutaraldehyd","paramonochlorfenol","nadtlenek wodoru"]],
  ["Składnikiem hamującym mechanizmy obronne miazgi i ozębnej, obecnym w preparacie Ledermix, jest:",
    ["paramonochlorfenol","wodorotlenek wapnia","jodoform","metronidazol","kortykosteroid"]],
  ["Złotym standardem opatrunku międzywizytowego, dającym środowisko silnie zasadowe, jest:",
    ["glutaraldehyd","paramonochlorfenol kamforowany","metronidazol w paście","wodorotlenek wapnia","formokrezol"]],
  ["Najskuteczniejszą kombinacją eliminującą Enterococcus faecalis jest Ca(OH)\u2082 z dodatkiem:",
    ["gliceryny","nadtlenku wodoru","wersenianu sodu (EDTA)","kwasu cytrynowego","chlorheksydyny"]],
  ["Wodorotlenek wapnia wymaga wymiany opatrunku co 2\u20133 tygodnie, ponieważ z czasem:",
    ["ulega utlenieniu pod wpływem tlenu","krystalizuje w kanalikach zębinowych","wytrąca osad parachloroaniliny","wiąże jony wapnia i twardnieje","jego pH spada do około 8"]],
  ["Jony OH\u207B uwalniane z Ca(OH)\u2082 w tkankach okołowierzchołkowych powodują:",
    ["wytrącanie soli wapniowych w miazdze","obniżenie ciśnienia tlenu i wzrost pH","zakwaszenie sprzyjające resorpcji kości","zahamowanie aktywności fosfatazy zasadowej","wzrost ciśnienia tlenu i spadek pH"]],
  ["Prawidłowa kolejność etapów złotego standardu protokołu płukania to:",
    ["EDTA, NaOCl, alkohol, NaOCl","NaOCl, EDTA, NaOCl, alkohol","NaOCl, alkohol, NaOCl, EDTA","EDTA, alkohol, NaOCl, NaOCl","alkohol, EDTA, NaOCl, NaOCl"]],
  ["Aby uzyskać optymalną czystość części przywierzchołkowej, kanał należy poszerzyć co najmniej do rozmiaru:",
    ["ISO 30\u201335","ISO 15\u201320","ISO 20\u201325","ISO 40\u201345","ISO 50\u201355"]],
  ["W technice płukania kluczowe znaczenie dla bezpieczeństwa i skuteczności ma to, że:",
    ["igłę zaklinowuje się w części przywierzchołkowej","płyn podaje się pod wysokim ciśnieniem","płyn wymienia się dopiero po opracowaniu","objętość płynu jest ważniejsza niż jego stężenie","stężenie płynu jest ważniejsze niż jego objętość"]],
  ["Efekt płuczący przy zastosowaniu igły endodontycznej powstaje:",
    ["dokładnie w świetle otworu fizjologicznego","kilka milimetrów poniżej końca igły","kilka milimetrów powyżej końca igły","na całej długości części pracującej igły","wyłącznie w ujściu komorowym kanału"]],
  ["Płukanie ultradźwiękowe kanałów odbywa się przy częstotliwości rzędu:",
    ["12 000\u201315 000 Hz","500\u20131000 Hz","1500\u20132000 Hz","25 000 Hz","3000\u20138000 Hz"]],
  ["Miazga zęba jest tkanką:",
    ["łączną zbitą o utkaniu blaszkowatym","łączną siateczkowatą szpiku","łączną typu embrionalnego","nabłonkową gruczołową","łączną tłuszczową jednopęcherzykową"]],
  ["Splot nerwowy Raszkowa oraz włókna Korffa znajdują się w warstwie miazgi:",
    ["okołowierzchołkowej mieszanej","środkowej właściwej","pośredniej (Weila)","obwodowej (odontoblastów)","podstawnej cementu"]],
  ["Komórki zębinotwórcze ułożone warstwowo w kilka rzędów tworzą warstwę miazgi:",
    ["środkową właściwą","obwodową (odontoblastów)","mieszaną miazgowo-ozębnową","pośrednią (Weila)","podstawną przydziąsłową"]],
  ["Zgodnie z teorią hydrodynamiczną Brännströma ostry, krótki ból zębinowy wywołuje:",
    ["ruch płynu w kanalikach zębinowych","skurcz mięśniówki gładkiej naczyń miazgi","denaturacja białek odontoblastów","bezpośredni ucisk pulpolitów na nerwy","odkładanie zębiny wtórnej patologicznej"]],
  ["Zębina wtórna patologiczna (obronna) powstaje:",
    ["w sposób ciągły przez całe życie","jedynie w obrębie warstwy Weila","w odpowiedzi na działający bodziec","w czasie rozwoju zęba przed wyrznięciem","wyłącznie w zębach pozbawionych miazgi"]],
  ["Typ I w klasyfikacji systemów kanałowych wg Vertucciego to:",
    ["kanał dzielący się z jednego na dwa","dwa oddzielne kanały na całej długości","kanał łączący się z dwóch w jeden","trzy oddzielne kanały na całej długości","jeden kanał na całej długości korzenia"]],
  ["Najdłuższym zębem stałego uzębienia, w ok. 99,9% jednokorzeniowym, jest:",
    ["kieł szczęki","kieł żuchwy","pierwszy przedtrzonowiec szczęki","siekacz boczny żuchwy","siekacz przyśrodkowy szczęki"]],
];

const key = ["B","A","A","E","C","D","E","A","D","D","C","C","B","E","D","E","E","B","B","A","D","B","D","C","C","B","A","C","E","A"];
const letters = ["A","B","C","D","E"];

// ── BUDOWA DOKUMENTU ──
const children = [];

// Tytuł
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 60 },
  children: [new TextRun({ text: "Endodoncja \u2014 test sprawdzający", bold: true, size: 32 })],
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 40 },
  children: [new TextRun({ text: "Chemiczne opracowanie kanałów korzeniowych \u00b7 Miazga i anatomia komór i kanałów", size: 20, color: "555555" })],
}));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 240 },
  children: [new TextRun({ text: "30 pytań jednokrotnego wyboru (A\u2013E)", size: 20, italics: true, color: "555555" })],
}));

// Linia pod nagłówkiem
children.push(new Paragraph({
  spacing: { after: 200 },
  border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "2E75B6", space: 1 } },
  children: [new TextRun("")],
}));

// Pytania
questions.forEach((q, i) => {
  children.push(new Paragraph({
    spacing: { before: 160, after: 60 },
    keepNext: true,
    children: [new TextRun({ text: `${i + 1}. `, bold: true, size: 22 }), new TextRun({ text: q[0], size: 22 })],
  }));
  q[1].forEach((opt, j) => {
    children.push(new Paragraph({
      indent: { left: 360 },
      spacing: { after: 20 },
      children: [new TextRun({ text: `${letters[j]}. `, bold: true, size: 22 }), new TextRun({ text: opt, size: 22 })],
    }));
  });
});

// ── STRONA Z KLUCZEM ──
children.push(new Paragraph({ children: [new PageBreak()] }));
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 240 },
  children: [new TextRun({ text: "KLUCZ ODPOWIEDZI", bold: true, size: 32 })],
}));

const headerFill = "2E75B6";
const border = { style: BorderStyle.SINGLE, size: 1, color: "AAAAAA" };
const borders = { top: border, bottom: border, left: border, right: border };

function keyTable(start) {
  const numRow = new TableRow({
    children: Array.from({ length: 10 }, (_, k) =>
      new TableCell({
        borders,
        width: { size: 936, type: WidthType.DXA },
        shading: { fill: headerFill, type: ShadingType.CLEAR },
        verticalAlign: VerticalAlign.CENTER,
        margins: { top: 60, bottom: 60, left: 60, right: 60 },
        children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: String(start + k), bold: true, color: "FFFFFF", size: 22 })] })],
      })
    ),
  });
  const ansRow = new TableRow({
    children: Array.from({ length: 10 }, (_, k) =>
      new TableCell({
        borders,
        width: { size: 936, type: WidthType.DXA },
        verticalAlign: VerticalAlign.CENTER,
        margins: { top: 60, bottom: 60, left: 60, right: 60 },
        children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: key[start + k - 1], bold: true, size: 22 })] })],
      })
    ),
  });
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: Array(10).fill(936),
    rows: [numRow, ansRow],
  });
}

[1, 11, 21].forEach((s) => {
  children.push(keyTable(s));
  children.push(new Paragraph({ spacing: { after: 120 }, children: [new TextRun("")] }));
});

children.push(new Paragraph({
  spacing: { before: 240 },
  children: [new TextRun({ text: "Rozkład odpowiedzi: A\u00d76, B\u00d76, C\u00d76, D\u00d76, E\u00d76.", size: 18, italics: true, color: "555555" })],
}));

const doc = new Document({
  styles: { default: { document: { run: { font: "Arial", size: 22 } } } },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
    children,
  }],
});

Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync("/home/claude/endodoncja_test.docx", buf);
  console.log("OK");
});
