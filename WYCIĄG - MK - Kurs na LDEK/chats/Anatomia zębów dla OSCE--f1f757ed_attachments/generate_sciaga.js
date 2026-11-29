const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun,
  HeadingLevel, AlignmentType, PageOrientation,
} = require('docx');

// Format: nazwa (numer) — bold, potem: kk[korzenie]-[kanały], guzki, kształt korony, kształt bruzdy
const zeby = [
  { nazwa: "Siekacz centralny górny", nr: "11", kk: "kk1-1", guzki: "brzeg sieczny + 3 mamelony u młodych", korona: "łopata, wypukła pow. wargowa", bruzda: "brak" },
  { nazwa: "Siekacz boczny górny", nr: "12", kk: "kk1-1", guzki: "brzeg sieczny ukośny", korona: "smuklejsza łopata", bruzda: "brak; listewki brzeżne w kształcie Y + foramen caecum" },
  { nazwa: "Kieł górny", nr: "13", kk: "kk1-1", guzki: "1 guzek sieczny zaostrzony", korona: "pięciokąt z wyraźnym szpicem", bruzda: "brak; 3 wałki na pow. podniebiennej" },
  { nazwa: "Pierwszy przedtrzonowiec górny", nr: "14", kk: "kk2-2", guzki: "2 (policzkowy WYŻSZY, podniebienny niższy)", korona: "sześcian, trapezoidalna pow. żująca, wcięcie na kła mezjalnie", bruzda: "pojedyncza przednio-tylna" },
  { nazwa: "Drugi przedtrzonowiec górny", nr: "15", kk: "kk1-1", guzki: "2 równe wysokością", korona: "symetryczny sześcian, owalna pow. żująca, bez wcięcia na kła", bruzda: "pojedyncza przednio-tylna" },
  { nazwa: "Pierwszy trzonowiec górny", nr: "16", kk: "kk3-4 (MB1+MB2+DB+P)", guzki: "4 + guzek Carabellego u ~25%", korona: "romboidalny/czworokątny, SKOŚNY WAŁEK MP-DB", bruzda: "litera H" },
  { nazwa: "Drugi trzonowiec górny", nr: "17", kk: "kk3-3 (czasem 4)", guzki: "3-4 wg Zuckerkandla", korona: "czworokąt/trójkąt/owal — 3 warianty", bruzda: "H spłaszczona lub trójkątna" },
  { nazwa: "Ząb mądrości górny", nr: "18", kk: "kk1-3 zmienne, często zlane", guzki: "3-8 ogromna zmienność", korona: "nieregularny, soplowaty", bruzda: "promieniste, zbiegające się centralnie" },
  { nazwa: "Siekacz centralny dolny", nr: "31", kk: "kk1-1 (czasem 2 kanały)", guzki: "brzeg sieczny prosty, prostopadły do osi", korona: "dłuto — NAJMNIEJSZY ząb w uzębieniu", bruzda: "brak" },
  { nazwa: "Siekacz boczny dolny", nr: "32", kk: "kk1-1 (czasem 2 kanały)", guzki: "brzeg sieczny lekko skośny 2-3°", korona: "dłuto, nieco większy od 31", bruzda: "brak" },
  { nazwa: "Kieł dolny", nr: "33", kk: "kk1-1", guzki: "1 guzek", korona: "pięciokąt smuklejszy niż górny, korzeń krótszy od 13", bruzda: "brak" },
  { nazwa: "Pierwszy przedtrzonowiec dolny", nr: "34", kk: "kk1-1", guzki: "2 (DUŻY policzkowy + MAŁY prawie szczątkowy językowy)", korona: "skośny sześcian — spad językowy, NAJMNIEJSZY premolar, korona pochylona językowo", bruzda: "przednio-tylna skrócona" },
  { nazwa: "Drugi przedtrzonowiec dolny", nr: "35", kk: "kk1-1", guzki: "2 równe lub 3 (1 policzkowy + 2 językowe)", korona: "sześcian pochylony językowo, masywniejszy od 34, guzek językowy w pełni rozwinięty", bruzda: "Y (przy 3 guzkach) lub + (przy 2)" },
  { nazwa: "Pierwszy trzonowiec dolny", nr: "36", kk: "kk2-3 (MB+ML+D, korzeń mezjalny ma 2 kanały)", guzki: "5 (3 policzkowe + 2 językowe) — JEDYNY z 5 guzkami", korona: "prostokąt wydłużony mezjo-dystalnie, otwór ślepy na pow. policzkowej", bruzda: "Y5 klasyczna lub +5" },
  { nazwa: "Drugi trzonowiec dolny", nr: "37", kk: "kk2-3", guzki: "4 (2 policzkowe + 2 językowe, równe)", korona: "kwadratowy", bruzda: "krzyż +" },
  { nazwa: "Ząb mądrości dolny", nr: "38", kk: "kk2-zmienne, często zlane", guzki: "4-5", korona: "nieregularny; radix entomolaris u ~3-5% Europejczyków", bruzda: "zmienne" },
];

const paragraphs = zeby.map((z) => new Paragraph({
  spacing: { before: 0, after: 60, line: 240 },
  children: [
    new TextRun({ text: `${z.nazwa} (${z.nr})`, bold: true, size: 20, font: "Arial" }),
    new TextRun({ text: ` — ${z.kk}; ${z.guzki}; ${z.korona}; bruzdy: ${z.bruzda}.`, size: 20, font: "Arial" }),
  ],
}));

const doc = new Document({
  styles: {
    default: { document: { run: { font: "Arial", size: 20 } } },
  },
  sections: [
    {
      properties: {
        page: {
          size: { width: 11906, height: 16838 }, // A4 portret
          margin: { top: 720, right: 720, bottom: 720, left: 720 }, // 0.5" marginesy
        },
      },
      children: [
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 120 },
          children: [new TextRun({ text: "Ściąga: anatomia zębów — kwadranty 1 (górny prawy) i 3 (dolny lewy)", bold: true, size: 22, font: "Arial" })],
        }),
        ...paragraphs,
      ],
    },
  ],
});

Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync("/home/claude/sciaga_zeby.docx", buffer);
  console.log("done");
});
