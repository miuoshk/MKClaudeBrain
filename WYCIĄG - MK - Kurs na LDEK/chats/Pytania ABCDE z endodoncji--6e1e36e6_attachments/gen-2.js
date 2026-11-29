const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
        AlignmentType, BorderStyle, WidthType, ShadingType, PageBreak,
        HeadingLevel } = require('docx');

const L = ['A','B','C','D','E'];

// [stem, [A,B,C,D,E]]
const Q = [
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

const KEY = ['B','A','A','E','C','D','E','A','D','D','C','C','B','E','D','E','E','B','B','A','D','B','D','C','C','B','A','C','E','A'];

const GOLD = "C9A84C";
const DARK = "002A27";

const children = [];

// Nagłówek
children.push(new Paragraph({
  spacing: { after: 60 },
  children: [new TextRun({ text: "Kurs na LDEK", bold: true, size: 20, color: GOLD, font: "Arial" })]
}));
children.push(new Paragraph({
  heading: HeadingLevel.HEADING_1,
  spacing: { after: 40 },
  children: [new TextRun({ text: "Endodoncja — test sprawdzający", bold: true, size: 32, color: DARK, font: "Arial" })]
}));
children.push(new Paragraph({
  spacing: { after: 40 },
  children: [new TextRun({ text: "Chemiczne opracowanie kanałów korzeniowych · Budowa i fizjologia miazgi · Anatomia komór i kanałów", italics: true, size: 18, color: "555555", font: "Arial" })]
}));
children.push(new Paragraph({
  border: { bottom: { style: BorderStyle.SINGLE, size: 10, color: GOLD, space: 4 } },
  spacing: { after: 120 },
  children: [new TextRun({ text: "30 pytań jednokrotnego wyboru (A–E)        Imię i nazwisko: ……………………………        Data: …………", size: 18, color: "555555", font: "Arial" })]
}));

// Pytania
Q.forEach((q, i) => {
  children.push(new Paragraph({
    spacing: { before: 140, after: 40 },
    keepNext: true,
    children: [new TextRun({ text: `${i+1}. `, bold: true, size: 22, font: "Arial" }),
               new TextRun({ text: q[0], size: 22, font: "Arial" })]
  }));
  q[1].forEach((opt, j) => {
    children.push(new Paragraph({
      indent: { left: 360 },
      spacing: { after: 20 },
      children: [new TextRun({ text: `${L[j]}. `, bold: true, size: 22, font: "Arial" }),
                 new TextRun({ text: opt, size: 22, font: "Arial" })]
    }));
  });
});

// Strona z kluczem
children.push(new Paragraph({ children: [new PageBreak()] }));
children.push(new Paragraph({
  heading: HeadingLevel.HEADING_1,
  spacing: { after: 160 },
  children: [new TextRun({ text: "Klucz odpowiedzi", bold: true, size: 32, color: DARK, font: "Arial" })]
}));

// Tabela klucza: 6 wierszy po 5 par (nr | litera)
const border = { style: BorderStyle.SINGLE, size: 4, color: "CCCCCC" };
const borders = { top: border, bottom: border, left: border, right: border };
const colW = [624, 624, 624, 624, 624, 624, 624, 624, 624, 624]; // 10 kolumn, suma 6240
const tableW = 6240;

function cell(text, head=false) {
  return new TableCell({
    borders,
    width: { size: 624, type: WidthType.DXA },
    shading: head ? { fill: DARK, type: ShadingType.CLEAR } : { fill: "FFFFFF", type: ShadingType.CLEAR },
    margins: { top: 60, bottom: 60, left: 80, right: 80 },
    children: [new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text, bold: true, size: 20, font: "Arial",
        color: head ? "FFFFFF" : "000000" })]
    })]
  });
}

const rows = [];
for (let r = 0; r < 6; r++) {
  const cells = [];
  for (let c = 0; c < 5; c++) {
    const idx = r*5 + c;
    cells.push(cell(String(idx+1)));
    cells.push(cell(KEY[idx]));
  }
  rows.push(new TableRow({ children: cells }));
}

children.push(new Table({
  width: { size: tableW, type: WidthType.DXA },
  columnWidths: colW,
  rows
}));

children.push(new Paragraph({
  spacing: { before: 200 },
  children: [new TextRun({ text: "Rozkład odpowiedzi: A×6, B×6, C×6, D×6, E×6.", italics: true, size: 18, color: "555555", font: "Arial" })]
}));

const doc = new Document({
  styles: {
    default: { document: { run: { font: "Arial", size: 22 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 32, bold: true, font: "Arial" },
        paragraph: { spacing: { before: 120, after: 120 }, outlineLevel: 0 } },
    ]
  },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 },
      margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } },
    children
  }]
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync("/home/claude/endodoncja_test.docx", buf);
  console.log("OK");
});
