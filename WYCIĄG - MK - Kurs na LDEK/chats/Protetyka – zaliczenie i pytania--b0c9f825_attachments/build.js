const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, AlignmentType, BorderStyle, Footer, PageNumber } = require('docx');
const { S1, S2, S3, Q } = require('./questions.js');
const LAURA = new Set(['pro-12-040','pro-12-008','pro-12-006','pro-23-014','pro-12-015','pro-13-045','zac-14-14-108','zac-14-14-125','pro-08-012','pro-11-013','pro-11-020']);
if (Q.length !== 30) throw new Error('count ' + Q.length);

const FONT = 'Calibri';
const p = (text, o = {}) => new Paragraph({ spacing: { after: o.after ?? 60, before: o.before ?? 0 }, alignment: o.align, keepNext: o.keepNext, indent: o.indent,
  children: [new TextRun({ text, bold: o.bold, size: o.size ?? 22, font: FONT, color: o.color, italics: o.italics })] });
const rule = () => new Paragraph({ spacing: { after: 160 }, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: '999999', space: 1 } }, children: [] });
const footer = (label) => new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [
  new TextRun({ text: label + ' · str. ', size: 16, font: FONT, color: '777777' }),
  new TextRun({ children: [PageNumber.CURRENT], size: 16, font: FONT, color: '777777' })] })] });
const page = { size: { width: 11906, height: 16838 }, margin: { top: 1000, bottom: 1000, left: 1100, right: 1100 } };

// ---------- TEST ----------
const kids = [];
kids.push(p('ZALICZENIE — PROTETYKA STOMATOLOGICZNA', { bold: true, size: 32, align: AlignmentType.CENTER, after: 120 }));
kids.push(p('Imię i nazwisko: ……………………………………………    Grupa: ………    Data: ……………', { after: 120, align: AlignmentType.CENTER }));
kids.push(p('Zakres materiału:', { bold: true, after: 40 }));
[S1, S2, S3].forEach(s => kids.push(p('– ' + s, { after: 20, indent: { left: 200 } })));
kids.push(p('30 pytań jednokrotnego wyboru. Każde pytanie ma dokładnie jedną prawidłową odpowiedź — zakreśl jej literę.', { italics: true, before: 100, after: 60 }));
kids.push(rule());

let cur = null;
Q.forEach(([id, sec, stem, opts], i) => {
  if (sec !== cur) { cur = sec; kids.push(p(sec.toUpperCase(), { bold: true, size: 20, color: '444444', before: 200, after: 120, keepNext: true })); }
  kids.push(new Paragraph({ spacing: { before: 160, after: 60 }, keepNext: true, keepLines: true,
    children: [new TextRun({ text: `${i + 1}. `, bold: true, size: 22, font: FONT }), new TextRun({ text: stem[0], size: 22, font: FONT })] }));
  stem.slice(1).forEach(s => kids.push(p(s, { indent: { left: 400 }, keepNext: true, after: 20 })));
  opts.forEach((o, j) => kids.push(p(`${'ABCDE'[j]}. ${o}`, { indent: { left: 400, hanging: 300 }, keepNext: j < 4, after: 20 })));
});

const test = new Document({ styles: { default: { document: { run: { font: FONT, size: 22 } } } },
  sections: [{ properties: { page }, footers: { default: footer('Zaliczenie z protetyki') }, children: kids }] });

// ---------- KEY ----------
const W = [900, 1100, 2000, 5600];
const cell = (t, w, o = {}) => new TableCell({ width: { size: w, type: WidthType.DXA },
  shading: o.fill ? { type: ShadingType.CLEAR, color: 'auto', fill: o.fill } : undefined,
  margins: { top: 60, bottom: 60, left: 100, right: 100 },
  children: [new Paragraph({ alignment: o.center ? AlignmentType.CENTER : AlignmentType.LEFT, children: [new TextRun({ text: t, bold: o.bold, size: 20, font: FONT })] })] });
const short = { [S1]: 'Retrakcja / wyciski', [S2]: 'Uzupełnienia tymczasowe', [S3]: 'Wkłady / licówki' };
const rows = [new TableRow({ tableHeader: true, children: ['Nr', 'Odp.', 'ID w bazie', 'Temat'].map((t, k) => cell(t, W[k], { bold: true, fill: 'D9E2F3', center: k < 2 })) })];
Q.forEach(([id, sec, , , key], i) => rows.push(new TableRow({ children: [
  cell(String(i + 1), W[0], { center: true }), cell(key.toUpperCase(), W[1], { center: true, bold: true }),
  cell(id.toUpperCase() + (LAURA.has(id) ? ' *' : ''), W[2]), cell(short[sec], W[3])] })));

const dist = {}; Q.forEach(q => dist[q[4]] = (dist[q[4]] || 0) + 1);
const keyDoc = new Document({ styles: { default: { document: { run: { font: FONT, size: 22 } } } },
  sections: [{ properties: { page }, footers: { default: footer('Klucz — zaliczenie z protetyki') }, children: [
    p('KLUCZ ODPOWIEDZI — ZALICZENIE Z PROTETYKI', { bold: true, size: 30, align: AlignmentType.CENTER, after: 80 }),
    p('Dokument dla prowadzącego — nie rozdawać studentom.', { italics: true, align: AlignmentType.CENTER, color: 'AA0000', after: 200 }),
    new Table({ width: { size: 9600, type: WidthType.DXA }, columnWidths: W, rows }),
    p('* pytania wskazane przez Laurę (11).', { italics: true, size: 18, before: 120 }),
    p('Rozkład odpowiedzi: ' + 'abcde'.split('').map(l => `${l.toUpperCase()} – ${dist[l] || 0}`).join(', ') + '.', { size: 18 }),
    p('Szybki klucz: ' + Q.map((q, i) => `${i + 1}${q[4].toUpperCase()}`).join(' '), { size: 18, before: 120 }),
  ] }] });

Promise.all([Packer.toBuffer(test), Packer.toBuffer(keyDoc)]).then(([a, b]) => {
  fs.writeFileSync('Zaliczenie_protetyka.docx', a);
  fs.writeFileSync('Zaliczenie_protetyka_KLUCZ.docx', b);
  console.log(JSON.stringify(dist));
});
