const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, AlignmentType } = require('docx');

const FONT = "Calibri";

function p(texts, opts = {}) {
  const children = texts.map(t => {
    if (typeof t === 'string') return new TextRun({ text: t, font: FONT, size: 22 });
    return new TextRun({ font: FONT, size: 22, ...t });
  });
  return new Paragraph({ children, spacing: { after: 120 }, ...opts });
}

function empty() {
  return new Paragraph({ children: [], spacing: { after: 120 } });
}

const doc = new Document({
  styles: {
    default: {
      document: { run: { font: FONT, size: 22 } }
    }
  },
  sections: [{
    properties: {
      page: {
        size: { width: 11906, height: 16838 },
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
      }
    },
    children: [
      // Title
      new Paragraph({
        children: [new TextRun({ text: "DECLARATION OF INTENT TO ESTABLISH A COMPANY", font: FONT, size: 28, bold: true })],
        alignment: AlignmentType.CENTER,
        spacing: { after: 80 }
      }),
      new Paragraph({
        children: [new TextRun({ text: "in connection with the application to the AccelBoost 7th Batch", font: FONT, size: 22, italics: true })],
        alignment: AlignmentType.CENTER,
        spacing: { after: 80 }
      }),
      new Paragraph({
        children: [new TextRun({ text: "(Technology Recipient Path — Aigorithmics Sp. z o.o.)", font: FONT, size: 22, italics: true })],
        alignment: AlignmentType.CENTER,
        spacing: { after: 400 }
      }),

      // Personal data
      p([{ text: "I, the undersigned,", bold: true }]),
      empty(),
      p(["Miłosz Stanisław Krysiak"]),
      p(["Date of birth: 24 October 1997"]),
      p(["Place of birth: Poznań, Poland"]),
      p(["Address: ul. Staromiejska 58d/4, 41-800 Zabrze, Poland"]),
      p(["PESEL: 97102404812"]),
      p(["Email: milosz.krysiak@icloud.com"]),
      empty(),

      p([{ text: "hereby declare that:", bold: true }]),
      empty(),

      // Point 1
      p([{ text: "1. ", bold: true }, "I intend to establish and register a limited liability company (spółka z ograniczoną odpowiedzialnością) under Polish law on the territory of the Republic of Poland, under the working name ", { text: "ZENIT LABS Sp. z o.o.", bold: true }, ", no later than the date of conclusion of the grant agreement (Umowa o powierzenie grantu) with Accelpoint Sp. z o.o. within the AccelBoost project."]),
      empty(),

      // Point 2
      p([{ text: "2. ", bold: true }, "The planned ownership structure of the company is as follows:"]),
      empty(),
      p(["     — Miłosz Stanisław Krysiak — 90% of shares, CEO (Prezes Zarządu)"]),
      p(["     — Romuald Bernard Krysiak — 10% of shares, Shareholder (Wspólnik)"]),
      empty(),

      // Point 3
      p([{ text: "3. ", bold: true }, "The company's management board (Zarząd) will consist of:"]),
      empty(),
      p(["     — Miłosz Stanisław Krysiak — CEO (Prezes Zarządu)"]),
      empty(),

      // Point 4
      p([{ text: "4. ", bold: true }, "The company will meet all criteria specified in §3 of the AccelBoost regulations, including but not limited to:"]),
      empty(),
      p(["     a) qualifying as a micro or small enterprise (mikroprzedsiębiorca lub mały przedsiębiorca) within the meaning of Annex I to Commission Regulation (EU) No 651/2014;"]),
      p(["     b) not being listed on a stock exchange;"]),
      p(["     c) not having distributed profits;"]),
      p(["     d) not having been created as a result of a merger;"]),
      p(["     e) possessing exclusive rights to the product and technology submitted in the application;"]),
      p(["     f) not being linked, either personally or through capital, with the Accelerator (Accelpoint Sp. z o.o.) or the Technology Recipient (Aigorithmics Sp. z o.o.)."]),
      empty(),

      // Point 5
      p([{ text: "5. ", bold: true }, "I confirm that the company will be eligible to receive de minimis aid in accordance with Commission Regulation (EU) 2023/2831, and that neither I nor any affiliated entity has received de minimis aid that would cause the total amount to exceed the EUR 300,000 threshold over the relevant three-year fiscal period."]),
      empty(),

      // Point 6
      p([{ text: "6. ", bold: true }, "I confirm that all information provided in the AccelBoost application and in this declaration is true, accurate, and not misleading."]),
      empty(),

      // Point 7
      p([{ text: "7. ", bold: true }, "I commit to providing all documents required for the conclusion of the grant agreement, including but not limited to: KRS registration, articles of association (umowa spółki), tax clearance certificates (US, ZUS), criminal record certificates of board members, and de minimis aid certificates, within the timeframe specified by the Accelerator."]),
      empty(),
      empty(),
      empty(),

      // Signature block
      p(["Place and date: Zabrze, 27 March 2026"]),
      empty(),
      empty(),
      empty(),
      p(["Signature: ________________________________________"]),
      new Paragraph({
        children: [new TextRun({ text: "Miłosz Stanisław Krysiak", font: FONT, size: 22 })],
        spacing: { after: 120 },
        indent: { left: 720 }
      }),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("/home/claude/Zenit_Labs_Declaration.docx", buffer);
  console.log("Done");
});
