// Wspólny builder prezentacji (pptxgenjs)
import pptxgen from 'pptxgenjs';
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import { imageSize } from './imgsize.mjs';

// użycie: node tools/build.mjs partX/content.mjs partX/out/Nazwa.pptx
const CONTENT = path.resolve(process.argv[2]);
const OUT = path.resolve(process.argv[3]);
const BASE = path.dirname(CONTENT);
const { slides, deck } = await import(pathToFileURL(CONTENT).href);
const P = (pt) => pt / 72; // punkty → cale (płótno 960 × 540 pt)
const C = {
  green: '002A27', cream: 'E8E0D0', gold: 'C9A84C', sage: '367368', white: 'FFFFFF',
  paper: 'F4F0E8', mutedLight: '647E75', mutedDark: 'A6B9AB', line: 'B9CCC3',
};
const SERIF = 'DM Serif Display';
const SANS = 'DM Sans';
const THEMES = {
  dark: { bg: C.green, label: C.mutedDark, title: C.cream, text: C.cream, foot: C.mutedDark, head: C.gold },
  light: { bg: C.paper, label: C.sage, title: C.green, text: C.green, foot: C.mutedLight, head: C.sage },
  white: { bg: C.white, label: C.sage, title: C.green, text: C.green, foot: C.mutedLight, head: C.sage },
};

// ---------- czas: skalowanie do 3600 s dla części wykładowej ----------
const main = slides.filter((s) => !s.annex && s.type !== 'biblio');
const raw = main.reduce((a, s) => a + s.time, 0);
const TOTAL = (deck.minutes || 60) * 60;
const k = TOTAL / raw;
main.forEach((s) => { s.t = Math.max(20, Math.round((s.time * k) / 5) * 5); });
let diff = TOTAL - main.reduce((a, s) => a + s.t, 0);
for (const s of [...main].sort((a, b) => b.t - a.t)) { if (!diff) break; const st = diff > 0 ? 5 : -5; s.t += st; diff -= st; }

// ---------- pomiar tekstu (szacunek do doboru rozmiaru czcionki) ----------
const CHAR_W = 0.5; // średnia szerokość znaku DM Sans jako ułamek rozmiaru
function lineCount(text, sizePt, widthPt, indentPt = 0) {
  const perLine = Math.max(8, Math.floor((widthPt - indentPt) / (sizePt * CHAR_W)));
  const words = text.split(/\s+/); let lines = 1, cur = 0;
  for (const w of words) { const l = w.length + (cur ? 1 : 0); if (cur + l > perLine) { lines++; cur = w.length; } else cur += l; }
  return lines;
}
function fitSize(items, widthPt, heightPt, sizes, spacing = 1.25, gapFactor = 0.55, indent = 20) {
  for (const s of sizes) {
    const lines = items.reduce((a, t) => a + lineCount(t, s, widthPt, indent), 0);
    const h = lines * s * spacing + items.length * s * gapFactor;
    if (h <= heightPt) return s;
  }
  return sizes[sizes.length - 1];
}

const nb = (t) => t.replace(/(^|\s)([aiouwzAIOUWZ])\s/g, '$1$2\u00A0').replace(/(\d)\s(mm|cm|cm³|Ncm|%|tygodni|tygodnia|tydzień|miesiące|miesięcy|miesiąca|lat|lata|sekund|min|HU|implantów|implanty|punktu)(?=[\s.,;:)]|$)/g, '$1\u00A0$2');
function bulletRuns(items, size, color, gapPt) {
  return items.map((t) => ({
    text: nb(t),
    options: { bullet: { indent: 18 }, fontFace: SANS, fontSize: size, color, paraSpaceAfter: gapPt, breakLine: true },
  }));
}

const pptx = new pptxgen();
pptx.layout = 'LAYOUT_WIDE'; // 13,333 × 7,5 cala = 960 × 540 pt
pptx.author = deck.author || deck.footer || deck.coverTop || 'Prezentacja';
pptx.title = deck.title;

let motifIdx = 0;
const MOTIF_TYPES = new Set(['bullets', 'compare', 'case', 'summary', 'agenda', 'steps']);
function addMotif(slide, s, theme) {
  const m = deck.motifs;
  if (!m || s.motif === false || !MOTIF_TYPES.has(s.type) || !(theme === 'dark' || theme === 'light')) return;
  const list = m[theme] || [];
  if (!list.length) return;
  const file = s.motif || list[motifIdx++ % list.length];
  const { width, height } = imageSize(file);
  const H = 400, W = Math.min(520, (width / height) * H), h = W * height / width;
  slide.addImage({ path: file, x: P(960 - W - 10), y: P(540 - h - 8), w: P(W), h: P(h) });
}
function frame(slide, s, theme, num) {
  const T = THEMES[theme];
  slide.background = { color: T.bg };
  addMotif(slide, s, theme);
  if (s.section) slide.addText(s.section, { x: P(48), y: P(21), w: P(825), h: P(17), fontFace: SANS, fontSize: 12, color: T.label, margin: 0, charSpacing: 0.5 });
  if (s.title) slide.addText(s.title, { x: P(48), y: P(46), w: P(864), h: P(69), fontFace: SERIF, fontSize: 36, color: T.title, margin: 0, valign: 'middle' });
  if (deck.footer) slide.addText(deck.footer, { x: P(48), y: P(508), w: P(210), h: P(15), fontFace: SANS, fontSize: 11, color: T.foot, margin: 0 });
  slide.addText(String(num).padStart(2, '0'), { x: P(855), y: P(503), w: P(59), h: P(24), fontFace: SERIF, fontSize: 17, color: C.gold, align: 'right', margin: 0 });
}

function notes(s) {
  const head = s.annex || s.type === 'biblio' ? 'Aneks do powtórki, poza czasem wykładu.' : `Orientacyjny czas: ${s.t} sekund.`;
  let n = `${head}\n\n${s.note || ''}`;
  if (s.ref) n += `\n\nPIŚMIENNICTWO I RYCINY\n${s.ref}`;
  return n;
}

function addImageFit(slide, file, x, y, w, h, align = 'center', valign = 'middle') {
  const p = file.startsWith('/') ? file : `${BASE}/assets/${file}`;
  const { width, height } = imageSize(p);
  const r = Math.min(w / width, h / height);
  const iw = width * r, ih = height * r;
  const ix = align === 'center' ? x + (w - iw) / 2 : align === 'right' ? x + w - iw : x;
  const iy = valign === 'middle' ? y + (h - ih) / 2 : valign === 'bottom' ? y + h - ih : y;
  slide.addImage({ path: p, x: P(ix), y: P(iy), w: P(iw), h: P(ih) });
  return { x: ix, y: iy, w: iw, h: ih };
}

let compareCount = 0, caseCount = 0;
const report = [];

slides.forEach((s, i) => {
  const num = i + 1;
  const slide = pptx.addSlide();
  let theme = 'white';
  switch (s.type) {
    case 'cover': {
      slide.background = { color: C.white };
      slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: P(960), h: P(12), fill: { color: C.green }, line: { color: C.green } });
      if (deck.coverTop || deck.footer) slide.addText(deck.coverTop || deck.footer, { x: P(48), y: P(42), w: P(450), h: P(34), fontFace: SERIF, fontSize: 24, color: C.green, margin: 0 });
      slide.addText(s.label, { x: P(49), y: P(121), w: P(480), h: P(22), fontFace: SANS, fontSize: 15, color: C.sage, margin: 0 });
      slide.addText(s.title, { x: P(45), y: P(160), w: P(585), h: P(160), fontFace: SERIF, fontSize: s.titleSize || 50, color: C.green, margin: 0, valign: 'top', lineSpacingMultiple: 0.95 });
      slide.addText(bulletRuns(s.bullets, 18, C.green, 8), { x: P(49), y: P(345), w: P(500), h: P(90), margin: 0, valign: 'top' });
      slide.addText(s.bottom, { x: P(50), y: P(472), w: P(480), h: P(24), fontFace: SANS, fontSize: 17, color: C.sage, margin: 0 });
      slide.addShape(pptx.ShapeType.rect, { x: P(640), y: P(12), w: P(320), h: P(528), fill: { color: C.green }, line: { color: C.green } });
      if (s.coverImg) {
        addImageFit(slide, s.coverImg, 656, 36, 288, 478);
      } else {
        slide.addShape(pptx.ShapeType.line, { x: P(680), y: P(165), w: 0, h: P(270), line: { color: C.gold, width: 1.5 } });
        (s.panel || []).forEach((t, j) => {
          slide.addText(t, { x: P(700), y: P(165 + j * 54), w: P(240), h: P(40), fontFace: SERIF, fontSize: 22, color: j % 2 ? C.cream : C.gold, margin: 0, valign: 'middle' });
        });
      }
      slide.addNotes(notes(s));
      report.push([num, s.type]);
      return;
    }
    case 'agenda': {
      theme = 'dark'; frame(slide, s, theme, num);
      const n = s.items.length, top = 128, step = Math.min(62, 370 / n);
      s.items.forEach(([L, t, m], j) => {
        const y = top + j * step;
        slide.addText(L, { x: P(48), y: P(y), w: P(70), h: P(step - 6), fontFace: SERIF, fontSize: 30, color: C.gold, margin: 0, valign: 'middle' });
        slide.addText(t, { x: P(130), y: P(y), w: P(640), h: P(step - 6), fontFace: SERIF, fontSize: 23, color: C.cream, margin: 0, valign: 'middle' });
        slide.addText(m, { x: P(792), y: P(y), w: P(120), h: P(step - 6), fontFace: SANS, fontSize: 17, color: C.mutedDark, margin: 0, valign: 'middle', align: 'right' });
      });
      break;
    }
    case 'bullets': {
      theme = s.theme || 'dark'; frame(slide, s, theme, num);
      const size = fitSize(s.bullets, 850, 340, [24, 23, 22, 21, 20, 19, 18]);
      slide.addText(bulletRuns(s.bullets, size, THEMES[theme].text, Math.round(size * 0.55)), { x: P(48), y: P(140), w: P(864), h: P(350), margin: 0, valign: 'top' });
      report.push([num, s.type, size]);
      break;
    }
    case 'case': {
      theme = caseCount++ % 2 === 0 ? 'light' : 'dark'; frame(slide, s, theme, num);
      slide.addText(s.sub, { x: P(48), y: P(128), w: P(500), h: P(22), fontFace: SANS, fontSize: 15, color: theme === 'dark' ? C.gold : C.sage, margin: 0, bold: true });
      const size = fitSize(s.bullets, 850, 320, [23, 22, 21, 20, 19, 18]);
      slide.addText(bulletRuns(s.bullets, size, THEMES[theme].text, Math.round(size * 0.55)), { x: P(48), y: P(162), w: P(864), h: P(328), margin: 0, valign: 'top' });
      report.push([num, s.type, size]);
      break;
    }
    case 'compare': {
      theme = compareCount++ % 2 === 0 ? 'light' : 'dark'; frame(slide, s, theme, num);
      const T = THEMES[theme];
      const all = [...s.left.b, ...s.right.b];
      const size = fitSize(all.length ? s.left.b.length >= s.right.b.length ? s.left.b : s.right.b : [], 400, 280, [21, 20, 19, 18, 17, 16]);
      const sizeR = fitSize(s.right.b, 400, 280, [21, 20, 19, 18, 17, 16]);
      const sz = Math.min(size, sizeR, fitSize(s.left.b, 400, 280, [21, 20, 19, 18, 17, 16]));
      [[s.left, 48], [s.right, 498]].forEach(([col, x]) => {
        slide.addText(col.h, { x: P(x), y: P(138), w: P(414), h: P(40), fontFace: SERIF, fontSize: 25, color: theme === 'dark' ? C.gold : C.sage, margin: 0, valign: 'middle' });
        slide.addShape(pptx.ShapeType.line, { x: P(x), y: P(184), w: P(390), h: 0, line: { color: theme === 'dark' ? C.sage : C.line, width: 1 } });
        slide.addText(bulletRuns(col.b, sz, T.text, Math.round(sz * 0.5)), { x: P(x), y: P(198), w: P(414), h: P(292), margin: 0, valign: 'top' });
      });
      report.push([num, s.type, sz]);
      break;
    }
    case 'steps': {
      theme = s.theme || 'light'; frame(slide, s, theme, num);
      const T = THEMES[theme];
      const n = s.steps.length, gap = 14, w = (864 - gap * (n - 1)) / n;
      const bodies = s.steps.map((x) => x[1]);
      const bsz = Math.min(...bodies.map((b) => fitSize([b], w - 20, 210, [19, 18, 17, 16, 15, 14], 1.25, 0)));
      s.steps.forEach(([h, b], j) => {
        const x = 48 + j * (w + gap);
        slide.addShape(pptx.ShapeType.rect, { x: P(x), y: P(140), w: P(w), h: P(4), fill: { color: C.gold }, line: { color: C.gold } });
        slide.addText(String(j + 1), { x: P(x), y: P(152), w: P(w), h: P(40), fontFace: SERIF, fontSize: 30, color: C.gold, margin: 0 });
        slide.addText(h, { x: P(x), y: P(194), w: P(w), h: P(56), fontFace: SERIF, fontSize: n > 4 ? 18 : 21, color: T.title, margin: 0, valign: 'top' });
        slide.addText(nb(b), { x: P(x), y: P(256), w: P(w), h: P(224), fontFace: SANS, fontSize: bsz, color: T.text, margin: 0, valign: 'top' });
      });
      report.push([num, s.type, bsz]);
      break;
    }
    case 'summary': {
      theme = 'dark'; frame(slide, s, theme, num);
      s.pairs.forEach(([h, t], j) => {
        const col = j % 2, row = Math.floor(j / 2);
        const x = 48 + col * 450, y = 138 + row * 116;
        slide.addText(h, { x: P(x), y: P(y), w: P(414), h: P(32), fontFace: SERIF, fontSize: 24, color: C.gold, margin: 0, valign: 'middle' });
        slide.addText(t, { x: P(x), y: P(y + 36), w: P(414), h: P(60), fontFace: SANS, fontSize: 19, color: C.cream, margin: 0, valign: 'top' });
      });
      break;
    }
    case 'figure': {
      theme = 'white'; frame(slide, s, theme, num);
      const IW = s.imgW || 406, GAP = 34, TW = 864 - IW - GAP;
      const imgX = s.side === 'left' ? 48 : 912 - IW, txtX = s.side === 'left' ? 48 + IW + GAP : 48;
      const box = addImageFit(slide, s.img, imgX, 134, IW, 330);
      slide.addText(s.caption, { x: P(imgX), y: P(box.y + box.h + 8), w: P(IW), h: P(30), fontFace: SANS, fontSize: 12, color: C.mutedLight, margin: 0, valign: 'top', align: 'center' });
      const size = fitSize(s.bullets, TW - 12, 345, [21, 20, 19, 18, 17, 16]);
      slide.addText(bulletRuns(s.bullets, size, C.green, Math.round(size * 0.5)), { x: P(txtX), y: P(142), w: P(TW), h: P(350), margin: 0, valign: 'top' });
      report.push([num, s.type, size]);
      break;
    }
    case 'widefig': {
      theme = 'white'; frame(slide, s, theme, num);
      const box = addImageFit(slide, s.img, 48, 124, 864, 214);
      slide.addText(s.caption, { x: P(48), y: P(box.y + box.h + 4), w: P(864), h: P(18), fontFace: SANS, fontSize: 12, color: C.mutedLight, margin: 0, align: 'center' });
      const half = Math.ceil(s.bullets.length / 2);
      [[s.bullets.slice(0, half), 48], [s.bullets.slice(half), 498]].forEach(([arr, x]) => {
        slide.addText(bulletRuns(arr, 18, C.green, 8), { x: P(x), y: P(372), w: P(414), h: P(120), margin: 0, valign: 'top' });
      });
      break;
    }
    case 'twofig': {
      theme = 'white'; frame(slide, s, theme, num);
      const tsz = Math.min(...s.texts.map((t) => fitSize(t, 400, 66, [18, 17, 16])));
      [0, 1].forEach((j) => {
        const x = j === 0 ? 48 : 498;
        addImageFit(slide, s.imgs[j], x, 122, 414, 262);
        slide.addText(s.heads[j], { x: P(x), y: P(392), w: P(414), h: P(30), fontFace: SERIF, fontSize: 22, color: C.green, margin: 0, valign: 'middle' });
        slide.addText(bulletRuns(s.texts[j].map(nb), tsz, C.green, 4), { x: P(x), y: P(426), w: P(414), h: P(72), margin: 0, valign: 'top' });
      });
      report.push([num, s.type, tsz]);
      break;
    }
    case 'table': {
      theme = 'white'; frame(slide, s, theme, num);
      const W = 864;
      const colW = s.colW.map((f) => P(W * f));
      const longest = s.rows.reduce((a, r) => a + Math.max(...r.map((c, ci) => lineCount(c, 15, W * s.colW[ci] - 16))), 0);
      let fs = 16;
      const est = (f) => s.rows.reduce((a, r) => a + Math.max(...r.map((c, ci) => lineCount(c, f, W * s.colW[ci] - 16))) * f * 1.22 + 16, 0) + f * 1.22 * Math.max(...s.head.map((c, ci) => lineCount(c, f, W * s.colW[ci] - 16))) + 14;
      for (const f of [20, 19, 18, 17, 16, 15, 14]) { fs = f; if (est(f) <= 335) break; }
      if (s.fs) fs = s.fs;
      const bdr = [{ type: 'none' }, { type: 'none' }, { pt: 0.75, color: C.line }, { type: 'none' }];
      const head = s.head.map((h) => ({ text: h, options: { bold: true, color: C.white, fill: { color: C.green }, fontFace: SANS, fontSize: fs, valign: 'middle', border: [{ type: 'none' }, { type: 'none' }, { type: 'none' }, { type: 'none' }] } }));
      const rows = s.rows.map((r) => r.map((c, ci) => ({ text: nb(c), options: { color: C.green, fontFace: SANS, fontSize: fs, valign: 'middle', bold: ci === 0, border: bdr } })));
      slide.addTable([head, ...rows], { x: P(48), y: P(133), w: P(W), colW, margin: [6, 8, 6, 8], autoPage: false });
      report.push([num, s.type, fs, Math.round(est(fs))]);
      break;
    }
    case 'biblio': {
      theme = 'light'; frame(slide, s, theme, num);
      const size = fitSize(s.items, 850, 345, [15, 14, 13, 12, 11], 1.2, 0.5);
      slide.addText(s.items.map((t) => ({ text: t, options: { fontFace: SANS, fontSize: size, color: C.green, paraSpaceAfter: 6, breakLine: true } })), { x: P(48), y: P(135), w: P(864), h: P(360), margin: 0, valign: 'top' });
      report.push([num, s.type, size]);
      break;
    }
    default: throw new Error('Nieznany typ ' + s.type);
  }
  slide.addNotes(notes(s));
});

fs.mkdirSync(path.dirname(OUT), { recursive: true });
await pptx.writeFile({ fileName: OUT });
console.log('zapisano', OUT, 'slajdy:', slides.length, 'czas główny:', main.reduce((a, s) => a + s.t, 0));
const sec = {};
main.forEach((s) => { const key = (s.section || '').split(' ')[0]; sec[key] = (sec[key] || 0) + s.t; });
console.log(JSON.stringify(sec));
console.log(report.map((r) => r.join(':')).join('  '));
