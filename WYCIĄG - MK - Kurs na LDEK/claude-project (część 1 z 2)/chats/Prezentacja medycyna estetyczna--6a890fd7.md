# Prezentacja medycyna estetyczna

## Human

Marcelina prosi żeby zrobić tę prezentację mega premium (bo wygląda jak syf. Możesz użyć naszych standardów żeby to wyglądało dobrze. To medycyna estetyczna, a nie gówno

[attachment: ZABIEGI AUTOLOGICZNE_20261114_115951_0000.pptx]

## Assistant

Biorę się za to — najpierw rozbieram obecną prezentację na części, potem przebuduję ją w premium PPTX.

_[Claude used Bash]_

_[Claude used Skill]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used WebSearch]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

**Claude created `build.js`**

```javascript
const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const lu = require("react-icons/lu");
const { applyTheme } = require(process.env.SKILL + "/scripts/apply_theme.js");

const HEX = {
  ink: "2A1D20", ground: "2B1619", white: "FFFFFF", blush: "F7F2F0",
  gold: "C6A15B", wine: "8E1B2C", plasma: "E2AC48", goldInk: "86662B",
  muted: "7B6B6E", line: "E9DFDC", vein: "6C6A9E",
  skinEpi: "F1D9D3", skinDerm: "E6B8B1", skinSub: "F3DC9E", muscle: "B9584F",
  buffy: "F4EEE6", pellet: "C9A9A3", glass: "FFFFFF", glassLine: "CDBFBC",
};

const THEME = {
  name: "Zabiegi autologiczne",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: HEX.ink, lt1: HEX.white, dk2: HEX.ground, lt2: HEX.blush,
    accent1: HEX.gold, accent2: HEX.wine, accent3: HEX.plasma,
    accent4: HEX.goldInk, accent5: HEX.muted, accent6: HEX.line,
    hlink: HEX.wine, folHlink: HEX.goldInk,
  },
};

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5
pres.author = "lek. dent. Marcelina Kalita";
pres.title = "Zabiegi autologiczne";
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
const C = pres.SchemeColor;
// scheme aliases
const S = {
  ink: C.text1, ground: C.text2, white: C.background1, blush: C.background2,
  gold: C.accent1, wine: C.accent2, plasma: C.accent3, goldInk: C.accent4,
  muted: C.accent5, line: C.accent6,
};

const W = 13.333, M = 0.6;

// ---------- icons ----------
async function icon(name, hex, size = 256) {
  const el = React.createElement(lu[name], { color: "#" + hex, size: String(size), strokeWidth: 1.5 });
  const svg = ReactDOMServer.renderToStaticMarkup(el);
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

// ---------- layouts ----------
pres.defineSlideMaster({
  title: "Tresc",
  background: { color: S.white },
  objects: [
    { text: { text: "Zabiegi autologiczne", options: { x: M, y: 6.95, w: 6, h: 0.3, fontSize: 9, color: S.muted, charSpacing: 1, margin: 0 } } },
    { placeholder: { options: { name: "eyebrow", type: "body", x: M, y: 0.42, w: 9, h: 0.3, fontSize: 11, bold: true, color: S.goldInk, charSpacing: 3, margin: 0, valign: "middle" }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: M, y: 0.74, w: W - 2 * M, h: 0.8, fontFace: "Cambria", fontSize: 32, color: S.ink, margin: 0, valign: "top" }, text: "" } },
  ],
  slideNumber: { x: W - M - 0.6, y: 6.95, w: 0.6, h: 0.3, fontSize: 9, color: S.muted, align: "right", margin: 0 },
});
pres.defineSlideMaster({
  title: "Ciemny",
  background: { color: S.ground },
  objects: [],
});

// ---------- helpers ----------
let nameCounter = 0;
const nm = (p) => `${p}-${++nameCounter}`;

function card(slide, x, y, w, h, opts = {}) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x, y, w, h, rectRadius: opts.r ?? 0.14,
    fill: { color: opts.fill ?? S.white },
    line: opts.noLine ? { type: "none" } : { color: opts.lineColor ?? S.line, width: 1 },
    objectName: nm(opts.name ?? "karta"),
  });
}

function text(slide, t, o) {
  slide.addText(t, { isTextBox: true, margin: 0, fontFace: "Calibri", valign: "top", ...o, objectName: nm(o.name ?? "tekst") });
}

/** Test tube drawn with native shapes. layers: bottom→top [{frac, color}] */
function tube(slide, x, y, w, h, layers, opts = {}) {
  const capH = Math.min(0.32, h * 0.14);
  const bodyY = y + capH * 0.6;
  const bodyH = h - capH * 0.6;
  const r = w / 2;
  // glass
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x, y: bodyY, w, h: bodyH, rectRadius: r,
    fill: { color: opts.glass ?? S.white }, line: { color: HEX.glassLine, width: 1 },
    objectName: nm("probowka"),
  });
  const pad = Math.max(0.035, w * 0.07);
  const ix = x + pad, iw = w - 2 * pad;
  const innerBottom = bodyY + bodyH - pad;
  const innerTop = bodyY + capH * 0.6;
  const innerH = innerBottom - innerTop;
  const ir = iw / 2;
  let cur = innerBottom;
  layers.forEach((L, i) => {
    const lh = innerH * L.frac;
    const top = cur - lh;
    if (lh <= 0) return;
    if (i === 0) {
      slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: ix, y: top, w: iw, h: lh, rectRadius: ir, fill: { color: L.color }, line: { type: "none" }, objectName: nm("warstwa") });
      if (lh > ir) slide.addShape(pres.shapes.RECTANGLE, { x: ix, y: top, w: iw, h: lh - ir, fill: { color: L.color }, line: { type: "none" }, objectName: nm("warstwa") });
    } else {
      slide.addShape(pres.shapes.RECTANGLE, { x: ix, y: top, w: iw, h: lh, fill: { color: L.color }, line: { type: "none" }, objectName: nm("warstwa") });
    }
    cur = top;
  });
  // cap
  const capColor = opts.cap ?? S.ink;
  if (opts.capBottom) {
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x - w * 0.08, y: y + h - capH, w: w * 1.16, h: capH, rectRadius: 0.04, fill: { color: capColor }, line: { type: "none" }, objectName: nm("korek") });
  } else {
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x - w * 0.08, y, w: w * 1.16, h: capH, rectRadius: 0.04, fill: { color: capColor }, line: { type: "none" }, objectName: nm("korek") });
  }
}

function eyebrowTitle(slide, eyebrow, title) {
  slide.addText(eyebrow, { placeholder: "eyebrow" });
  slide.addText(title, { placeholder: "title" });
}

(async () => {
  const I = {};
  const need = [
    ["LuTestTube", HEX.wine], ["LuDroplets", HEX.wine], ["LuDna", HEX.wine], ["LuGlassWater", HEX.goldInk],
    ["LuCalendarClock", HEX.goldInk], ["LuTimer", HEX.wine], ["LuSyringe", HEX.wine], ["LuFlaskConical", HEX.wine],
    ["LuWaypoints", HEX.wine], ["LuShieldCheck", HEX.gold], ["LuTrendingUp", HEX.gold], ["LuOrbit", HEX.gold],
    ["LuRotateCw", HEX.goldInk], ["LuChevronRight", HEX.gold], ["LuHourglass", HEX.gold],
  ];
  for (const [n, c] of need) I[n + c] = await icon(n, c);
  const ic = (n, c) => I[n + c];

  // ================= 1. COVER =================
  pres.addSection({ title: "Wstęp" });
  let s = pres.addSlide({ masterName: "Ciemny", sectionTitle: "Wstęp" });
  s.addImage({ path: "cover.jpg", x: W - 6.6, y: 0, w: 6.6, h: 7.5, objectName: "zdjecie-okladka", altText: "Kwiaty eustomy na otwartej książce" });
  text(s, "MEDYCYNA ESTETYCZNA", { x: M + 0.1, y: 1.55, w: 5.6, h: 0.3, fontSize: 12, bold: true, color: S.gold, charSpacing: 4, name: "eyebrow" });
  text(s, "Zabiegi autologiczne", { x: M + 0.1, y: 2.0, w: 5.8, h: 2.1, fontFace: "Cambria", fontSize: 54, color: S.white, lineSpacingMultiple: 0.95, name: "tytul" });
  text(s, "PRP  ·  PRF  ·  technika podania", { x: M + 0.1, y: 4.25, w: 5.8, h: 0.45, fontFace: "Cambria", italic: true, fontSize: 22, color: S.gold, name: "podtytul" });
  text(s, "lek. dent. Marcelina Kalita", { x: M + 0.1, y: 5.85, w: 5.6, h: 0.35, fontSize: 16, color: S.white, name: "autor" });
  text(s, "@dr.m.kalita", { x: M + 0.1, y: 6.22, w: 5.6, h: 0.3, fontSize: 12, color: S.gold, charSpacing: 1, name: "instagram" });

  // ================= divider helper =================
  function divider(num, short, latin, polish, sec, tubeLayers, tubeNote) {
    const d = pres.addSlide({ masterName: "Ciemny", sectionTitle: sec });
    text(d, num, { x: M + 0.1, y: 1.25, w: 3, h: 1.5, fontFace: "Cambria", fontSize: 96, color: S.gold, name: "numer" });
    text(d, short, { x: M + 0.1, y: 2.95, w: 7, h: 1.2, fontFace: "Cambria", fontSize: 72, color: S.white, name: "skrot" });
    text(d, latin, { x: M + 0.1, y: 4.25, w: 7, h: 0.5, fontFace: "Cambria", italic: true, fontSize: 26, color: S.gold, name: "nazwa" });
    text(d, polish, { x: M + 0.1, y: 4.85, w: 7, h: 0.45, fontSize: 20, color: S.white, name: "nazwa-pl" });
    // tube on a light plate
    card(d, 8.75, 0.9, 3.4, 5.7, { fill: S.blush, noLine: true, r: 0.2, name: "plansza" });
    tube(d, 10.05, 1.35, 0.8, 4.3, tubeLayers);
    text(d, tubeNote, { x: 8.95, y: 5.85, w: 3.0, h: 0.5, fontSize: 12, color: S.muted, align: "center", name: "podpis" });
    return d;
  }

  // ================= 2. DIVIDER PRP =================
  pres.addSection({ title: "PRP" });
  divider("01", "PRP", "Platelet-Rich Plasma", "osocze bogatopłytkowe", "PRP",
    [{ frac: 0.42, color: HEX.wine }, { frac: 0.04, color: HEX.buffy }, { frac: 0.44, color: HEX.plasma }],
    "probówka z antykoagulantem po wirowaniu");

  // ================= 3. PRP podstawy =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "PRP" });
  eyebrowTitle(s, "01 · PRP", "Osocze bogatopłytkowe: podstawy");
  card(s, M, 1.85, 4.1, 4.75, { fill: S.ground, noLine: true, name: "karta-stat" });
  text(s, "3–7×", { x: M + 0.4, y: 2.2, w: 3.4, h: 1.2, fontFace: "Cambria", fontSize: 66, color: S.gold, name: "stat" });
  text(s, "wyższe stężenie płytek krwi niż we krwi pełnej", { x: M + 0.4, y: 3.45, w: 2.0, h: 1.3, fontSize: 16, color: S.white, name: "stat-opis" });
  tube(s, M + 2.85, 3.35, 0.55, 2.9, [{ frac: 0.42, color: HEX.wine }, { frac: 0.05, color: HEX.buffy }, { frac: 0.43, color: HEX.plasma }]);

  const rows3 = [
    ["LuTestTube", "Probówka", "plastikowa PET z cytrynianem sodu jako antykoagulantem"],
    ["LuDroplets", "Skład", "skoncentrowane płytki krwi zawieszone w osoczu"],
    ["LuDna", "Mechanizm działania", "uwalnianie czynników wzrostu z ziarnistości α płytek krwi"],
  ];
  rows3.forEach(([ico, h, b], i) => {
    const y = 1.9 + i * 0.95;
    s.addShape(pres.shapes.OVAL, { x: 5.2, y, w: 0.62, h: 0.62, fill: { color: S.blush }, line: { type: "none" }, objectName: nm("kolo") });
    s.addImage({ data: ic(ico, HEX.wine), x: 5.33, y: y + 0.13, w: 0.36, h: 0.36, objectName: nm("ikona") });
    text(s, h, { x: 6.05, y: y - 0.02, w: 6.6, h: 0.32, fontSize: 16, bold: true, color: S.ink });
    text(s, b, { x: 6.05, y: y + 0.3, w: 6.6, h: 0.35, fontSize: 15, color: S.muted });
  });
  const chips = [
    ["LuGlassWater", "Nawodnienie pacjenta", "warunek konieczny przed pobraniem krwi"],
    ["LuCalendarClock", "Seria zabiegów", "minimum 3 zabiegi w odstępach miesięcznych"],
  ];
  chips.forEach(([ico, h, b], i) => {
    const x = 5.2 + i * 3.82;
    card(s, x, 4.95, 3.52, 1.65, { fill: S.blush, noLine: true, name: "zasada" });
    s.addImage({ data: ic(ico, HEX.goldInk), x: x + 0.3, y: 5.2, w: 0.38, h: 0.38, objectName: nm("ikona") });
    text(s, h, { x: x + 0.3, y: 5.68, w: 3.0, h: 0.32, fontSize: 15, bold: true, color: S.ink });
    text(s, b, { x: x + 0.3, y: 5.98, w: 3.0, h: 0.5, fontSize: 13, color: S.muted });
  });

  // ================= 4. Jakość PRP =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "PRP" });
  eyebrowTitle(s, "01 · PRP", "Od czego zależy jakość preparatu");
  const vs = [
    ["METODA", "otwarta", "zamknięta", null],
    ["ODWIROWANIE", "pojedyncze", "podwójne", null],
    ["CERTYFIKACJA ZESTAWU", "laboratoryjna", "medyczna", null],
  ];
  const gw = 3.75, gh = 2.2, gx = M, gy = 1.85, gap = 0.3;
  vs.forEach(([lab, a, b], i) => {
    const x = gx + (i % 2) * (gw + gap), y = gy + Math.floor(i / 2) * (gh + gap);
    card(s, x, y, gw, gh);
    text(s, lab, { x: x + 0.35, y: y + 0.32, w: gw - 0.7, h: 0.3, fontSize: 11, bold: true, color: S.goldInk, charSpacing: 3 });
    text(s, a, { x: x + 0.35, y: y + 0.8, w: gw - 0.7, h: 0.45, fontFace: "Cambria", fontSize: 24, color: S.ink });
    text(s, "vs", { x: x + 0.35, y: y + 1.22, w: 1, h: 0.3, fontFace: "Cambria", italic: true, fontSize: 14, color: S.gold });
    text(s, b, { x: x + 0.35, y: y + 1.5, w: gw - 0.7, h: 0.45, fontFace: "Cambria", fontSize: 24, color: S.ink });
  });
  {
    const x = gx + (gw + gap), y = gy + (gh + gap);
    card(s, x, y, gw, gh, { fill: S.blush, noLine: true });
    text(s, "IGŁA DO POBRANIA", { x: x + 0.35, y: y + 0.32, w: gw - 0.7, h: 0.3, fontSize: 11, bold: true, color: S.goldInk, charSpacing: 3 });
    text(s, "21G lub grubsza", { x: x + 0.35, y: y + 0.8, w: gw - 0.7, h: 0.5, fontFace: "Cambria", fontSize: 24, color: S.wine });
    text(s, "cieńsza igła zwiększa ryzyko hemolizy i przedwczesnej aktywacji płytek", { x: x + 0.35, y: y + 1.35, w: gw - 0.7, h: 0.7, fontSize: 13, color: S.muted });
  }
  // right dark panel
  {
    const x = 9.1, y = 1.85, w = W - M - 9.1, h = 4.7;
    card(s, x, y, w, h, { fill: S.ground, noLine: true });
    text(s, "PODWÓJNE ODWIROWANIE", { x: x + 0.4, y: y + 0.4, w: w - 0.8, h: 0.3, fontSize: 11, bold: true, color: S.gold, charSpacing: 3 });
    [["1000 rpm", "10 min · pierwsze wirowanie"], ["2000 rpm", "10 min · drugie wirowanie"]].forEach(([big, small], i) => {
      const yy = y + 1.0 + i * 1.75;
      text(s, big, { x: x + 0.4, y: yy, w: w - 0.8, h: 0.8, fontFace: "Cambria", fontSize: 40, color: S.white });
      text(s, small, { x: x + 0.4, y: yy + 0.8, w: w - 0.8, h: 0.35, fontSize: 14, color: S.gold });
    });
  }

  // ================= 5. Protokół krok po kroku =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "PRP" });
  eyebrowTitle(s, "01 · PRP", "Podwójne odwirowanie krok po kroku");
  const steps = [
    ["Pobranie", "Krew do probówek z antykoagulantem, kilkukrotne odwrócenie probówki.",
      [{ frac: 0.9, color: HEX.wine }]],
    ["1000 rpm · 10 min", "Pierwsze wirowanie: erytrocyty opadają na dno.",
      [{ frac: 0.42, color: HEX.wine }, { frac: 0.05, color: HEX.buffy }, { frac: 0.43, color: HEX.plasma }]],
    ["Przeniesienie", "Górna warstwa trafia do drugiej probówki (P-PRP albo L-PRP, kolejny slajd).",
      [{ frac: 0.5, color: HEX.plasma }]],
    ["2000 rpm · 10 min", "Drugie wirowanie: płytki tworzą osad na dnie probówki.",
      [{ frac: 0.06, color: HEX.pellet }, { frac: 0.44, color: "F2D58F" }]],
    ["Gotowe PRP", "Usunięcie górnych 2/3 (PPP); dolna 1/3 z zawieszonym osadem to PRP.",
      [{ frac: 0.2, color: "D9822B" }]],
  ];
  const colW = 2.19, colGap = (W - 2 * M - 5 * colW) / 4;
  steps.forEach(([h, b, layers], i) => {
    const x = M + i * (colW + colGap);
    card(s, x, 1.8, colW, 2.35, { fill: S.blush, noLine: true, name: "plansza" });
    tube(s, x + colW / 2 - 0.25, 1.98, 0.5, 2.0, layers);
    if (i < 4) s.addImage({ data: ic("LuChevronRight", HEX.gold), x: x + colW + colGap / 2 - 0.13, y: 2.85, w: 0.26, h: 0.26, objectName: nm("strzalka") });
    text(s, String(i + 1).padStart(2, "0"), { x, y: 4.35, w: colW, h: 0.4, fontFace: "Cambria", fontSize: 22, color: S.gold });
    text(s, h, { x, y: 4.8, w: colW, h: 0.35, fontSize: 15, bold: true, color: S.ink });
    text(s, b, { x, y: 5.18, w: colW, h: 1.4, fontSize: 13, color: S.muted });
  });

  // ================= 6. P-PRP vs L-PRP =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "PRP" });
  eyebrowTitle(s, "01 · PRP", "Co zbierasz po pierwszym wirowaniu");
  // middle plate with labelled tube
  card(s, 4.95, 1.85, 3.45, 4.75, { fill: S.blush, noLine: true, name: "plansza" });
  tube(s, 5.3, 2.1, 0.75, 4.25, [{ frac: 0.42, color: HEX.wine }, { frac: 0.06, color: HEX.buffy }, { frac: 0.44, color: HEX.plasma }]);
  // compute label anchors (approx inner geometry)
  const lab = (t, y) => {
    s.addShape(pres.shapes.LINE, { x: 6.12, y, w: 0.3, h: 0, line: { color: HEX.muted, width: 0.75 }, objectName: nm("odnosnik") });
    text(s, t, { x: 6.48, y: y - 0.2, w: 1.85, h: 0.42, fontSize: 12, color: S.ink, valign: "middle" });
  };
  lab("osocze", 3.35);
  lab("kożuszek leukocytarno-płytkowy (buffy coat)", 4.41);
  lab("erytrocyty", 5.3);
  const opt = [
    [M, "A", "Tylko górna warstwa", "bez kożuszka leukocytarno-płytkowego", "P-PRP", "mniejsze stężenie płytek, mniej białych krwinek"],
    [8.73, "B", "Cały kożuszek", "osocze razem z kożuszkiem leukocytarno-płytkowym", "L-PRP", "większe stężenie płytek, więcej białych krwinek"],
  ];
  opt.forEach(([x, letter, h, sub, res, desc]) => {
    const w = 4.0;
    card(s, x, 1.85, w, 4.75);
    text(s, "WARIANT " + letter, { x: x + 0.4, y: 2.2, w: w - 0.8, h: 0.3, fontSize: 11, bold: true, color: S.goldInk, charSpacing: 3 });
    text(s, h, { x: x + 0.4, y: 2.6, w: w - 0.8, h: 0.5, fontFace: "Cambria", fontSize: 24, color: S.ink });
    text(s, sub, { x: x + 0.4, y: 3.15, w: w - 0.8, h: 0.6, fontSize: 14, color: S.muted });
    text(s, res, { x: x + 0.4, y: 4.2, w: w - 0.8, h: 0.9, fontFace: "Cambria", fontSize: 48, color: S.wine });
    text(s, desc, { x: x + 0.4, y: 5.2, w: w - 0.8, h: 0.8, fontSize: 15, color: S.ink });
  });

  // ================= 7. Modyfikacja =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "PRP" });
  eyebrowTitle(s, "01 · PRP · CIEKAWA MODYFIKACJA", "Pierwsze wirowanie do góry nogami");
  card(s, M, 1.85, 4.6, 4.75, { fill: S.blush, noLine: true, name: "plansza" });
  tube(s, 1.55, 2.25, 0.7, 3.7, [{ frac: 0.42, color: HEX.wine }, { frac: 0.05, color: HEX.buffy }, { frac: 0.43, color: HEX.plasma }]);
  text(s, "standardowo", { x: 1.0, y: 6.05, w: 1.8, h: 0.3, fontSize: 12, color: S.muted, align: "center" });
  s.addImage({ data: ic("LuRotateCw", HEX.goldInk), x: 2.68, y: 3.85, w: 0.45, h: 0.45, objectName: "ikona-obrot" });
  // inverted tube: cap at bottom, layers drawn from cap side
  tube(s, 3.55, 2.25, 0.7, 3.7, [], { capBottom: true });
  {
    // fill inverted tube manually: plasma near the top (rounded end), cells by the cap
    const x = 3.55, w = 0.7, pad = 0.049, ix = x + pad, iw = w - 2 * pad;
    const topInner = 2.25 + pad, capTop = 2.25 + 3.7 - 0.32;
    const total = capTop - 0.08 - topInner;
    const plasmaH = total * 0.47, buffyH = total * 0.05, redH = total * 0.43;
    // red near cap (bottom)
    s.addShape(pres.shapes.RECTANGLE, { x: ix, y: capTop - 0.08 - redH, w: iw, h: redH + 0.08, fill: { color: HEX.wine }, line: { type: "none" }, objectName: nm("warstwa") });
    s.addShape(pres.shapes.RECTANGLE, { x: ix, y: capTop - 0.08 - redH - buffyH, w: iw, h: buffyH, fill: { color: HEX.buffy }, line: { type: "none" }, objectName: nm("warstwa") });
    const pTop = capTop - 0.08 - redH - buffyH - plasmaH;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: ix, y: topInner, w: iw, h: (capTop - 0.08 - redH - buffyH) - topInner, rectRadius: iw / 2, fill: { color: HEX.plasma }, line: { type: "none" }, objectName: nm("warstwa") });
    s.addShape(pres.shapes.RECTANGLE, { x: ix, y: topInner + iw / 2, w: iw, h: (capTop - 0.08 - redH - buffyH) - topInner - iw / 2, fill: { color: HEX.plasma }, line: { type: "none" }, objectName: nm("warstwa") });
    // re-draw cap on top so it sits above layers
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x - w * 0.08, y: 2.25 + 3.7 - 0.32, w: w * 1.16, h: 0.32, rectRadius: 0.04, fill: { color: S.ink }, line: { type: "none" }, objectName: nm("korek") });
  }
  text(s, "do góry nogami", { x: 3.0, y: 6.05, w: 1.8, h: 0.3, fontSize: 12, color: S.goldInk, bold: true, align: "center" });
  text(s, "Probówki ustawione do góry nogami w pierwszym wirowaniu dają dwie korzyści naraz.", { x: 5.75, y: 1.9, w: 6.95, h: 0.8, fontFace: "Cambria", fontSize: 20, color: S.ink });
  const mods = [
    ["LuShieldCheck", "System pozostaje zamknięty", "bez otwierania probówki i ręcznego przenoszenia osocza"],
    ["LuTrendingUp", "Wyższe stężenie płytek", "w gotowym preparacie, przy tym samym pobraniu"],
    ["LuOrbit", "Mechanizm", "efekt wynika z działania sił odśrodkowych podczas wirowania"],
  ];
  mods.forEach(([ico, h, b], i) => {
    const y = 3.0 + i * 1.2;
    s.addShape(pres.shapes.OVAL, { x: 5.75, y, w: 0.62, h: 0.62, fill: { color: S.ground }, line: { type: "none" }, objectName: nm("kolo") });
    s.addImage({ data: ic(ico, HEX.gold), x: 5.88, y: y + 0.13, w: 0.36, h: 0.36, objectName: nm("ikona") });
    text(s, h, { x: 6.6, y: y - 0.02, w: 6.1, h: 0.32, fontSize: 16, bold: true, color: S.ink });
    text(s, b, { x: 6.6, y: y + 0.3, w: 6.1, h: 0.35, fontSize: 14, color: S.muted });
  });

  // ================= 8. DIVIDER PRF =================
  pres.addSection({ title: "PRF" });
  divider("02", "PRF", "Platelet-Rich Fibrin", "fibryna bogatopłytkowa", "PRF",
    [{ frac: 0.45, color: HEX.wine }, { frac: 0.45, color: "EFC774" }],
    "probówka bez antykoagulantu po wirowaniu");

  // ================= 9. PRF podstawy =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "PRF" });
  eyebrowTitle(s, "02 · PRF", "Fibryna bogatopłytkowa: podstawy");
  const prf = [
    ["LuTestTube", "Probówka", "plastikowa PET bez dodatków, bez antykoagulantu"],
    ["LuTimer", "Krzepnięcie", "krótki czas: 5–15 minut"],
    ["LuWaypoints", "Fibryna", "bogata w fibrynę, aktywną formę fibrynogenu"],
    ["LuSyringe", "i-PRF", "w medycynie estetycznej głównie postać do iniekcji"],
    ["LuFlaskConical", "Koncentracja", "ok. 1 ml preparatu z jednej probówki"],
    ["LuDna", "Komórki", "zawiera mezenchymalne komórki macierzyste"],
  ];
  const pw = 2.62, ph = 1.62, pg = 0.25;
  prf.forEach(([ico, h, b], i) => {
    const x = M + (i % 3) * (pw + pg), y = 1.85 + Math.floor(i / 3) * (ph + pg);
    card(s, x, y, pw, ph);
    s.addImage({ data: ic(ico, HEX.wine), x: x + 0.28, y: y + 0.25, w: 0.36, h: 0.36, objectName: nm("ikona") });
    text(s, h, { x: x + 0.28, y: y + 0.7, w: pw - 0.5, h: 0.3, fontSize: 15, bold: true, color: S.ink });
    text(s, b, { x: x + 0.28, y: y + 1.0, w: pw - 0.45, h: 0.55, fontSize: 12.5, color: S.muted });
  });
  [["LuGlassWater", "Nawodnienie pacjenta: warunek konieczny"], ["LuCalendarClock", "Minimum 3 zabiegi co miesiąc"]].forEach(([ico, t], i) => {
    const x = M + i * (4.0 + 0.24), y = 5.6, w = i === 0 ? 4.0 : 4.12;
    card(s, x, y, w, 0.95, { fill: S.blush, noLine: true });
    s.addImage({ data: ic(ico, HEX.goldInk), x: x + 0.28, y: y + 0.29, w: 0.36, h: 0.36, objectName: nm("ikona") });
    text(s, t, { x: x + 0.8, y: y + 0.2, w: w - 1.0, h: 0.55, fontSize: 14, bold: true, color: S.ink, valign: "middle" });
  });
  {
    const x = 9.3, y = 1.85, w = W - M - 9.3, h = 4.7;
    card(s, x, y, w, h, { fill: S.ground, noLine: true });
    s.addImage({ data: ic("LuHourglass", HEX.gold), x: x + 0.4, y: y + 0.4, w: 0.42, h: 0.42, objectName: "ikona-klepsydra" });
    text(s, "do 10 dni", { x: x + 0.4, y: y + 1.0, w: w - 0.8, h: 0.9, fontFace: "Cambria", fontSize: 44, color: S.gold });
    text(s, "uwalniania czynników wzrostu", { x: x + 0.4, y: y + 1.9, w: w - 0.8, h: 0.7, fontSize: 16, color: S.white });
    text(s, "Płytek jest mniej niż w PRP, ale matryca fibrynowa oddaje czynniki wzrostu dłużej i w większej łącznej ilości.", { x: x + 0.4, y: y + 2.75, w: w - 0.8, h: 1.6, fontSize: 13.5, color: "D9CCC9" });
  }

  // ================= 10. PRP vs PRF =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "PRF" });
  eyebrowTitle(s, "02 · PRF", "PRP a PRF w jednym zestawieniu");
  const hdr = (t, al = "left") => ({ text: t, options: { bold: true, color: S.white, fill: { color: S.ground }, fontSize: 14, align: al, charSpacing: 2 } });
  const cell = (t, o = {}) => ({ text: t, options: { fontSize: 14, color: S.ink, ...o } });
  const lbl = (t) => cell(t, { bold: true, color: S.goldInk, fontSize: 13 });
  const rowsCmp = [
    ["Probówka", "PET z cytrynianem sodu", "PET bez dodatków"],
    ["Konsystencja", "pozostaje płynne", "krzepnie w 5–15 min"],
    ["Stężenie płytek", "wyższe: 3–7× względem krwi", "niższe"],
    ["Uwalnianie czynników wzrostu", "krócej, mniejsza łączna ilość", "dłużej (do 10 dni) i więcej"],
    ["Wirowanie", "podwójne: 1000 → 2000 rpm", "zalecana wirówka pozioma"],
    ["Nawodnienie pacjenta", "konieczne", "konieczne"],
    ["Seria", "min. 3 zabiegi co miesiąc", "min. 3 zabiegi co miesiąc"],
  ];
  const tbl = [[hdr("  "), hdr("PRP"), hdr("PRF")]];
  rowsCmp.forEach(([a, b, c], i) => {
    const f = { fill: { color: i % 2 ? S.white : S.blush } };
    tbl.push([{ ...lbl(a), options: { ...lbl(a).options, ...f } }, { ...cell(b), options: { ...cell(b).options, ...f } }, { ...cell(c), options: { ...cell(c).options, ...f } }]);
  });
  s.addTable(tbl, { x: M, y: 1.85, w: W - 2 * M, colW: [3.6, 4.27, 4.26], rowH: 0.57, margin: [0, 0.2, 0, 0.25], valign: "middle", border: { type: "solid", pt: 0.75, color: HEX.line }, fontFace: "Calibri", objectName: "tabela-prp-prf" });

  // ================= 11. Protokoły PRF =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "PRF" });
  eyebrowTitle(s, "02 · PRF", "Protokoły PRF");
  const prot = [
    ["L-PRF", "700 g", "~2700 rpm", "12 min", "Najmniej płytek i białych krwinek; formuje się skrzep."],
    ["A-PRF", "200 g", "~1400 rpm", "12 min", "Właściwości zbliżone do A-PRF+, ale słabsze niemal we wszystkich parametrach."],
    ["A-PRF+", "200 g", "~1400 rpm", "8 min", "Najwięcej płytek i białych krwinek, największa łączna ilość czynników wzrostu."],
    ["i-PRF", "60 g", "~800 rpm", "3 min", "Prosty protokół, bez skrzepu; płytki ×2–3, białe krwinki ×1,5."],
    ["C-PRF", "700 g", "~2700 rpm", "8 min", "Najlepszy płynny PRF do iniekcji. 0,3–0,5 ml; 2–3× więcej czynników wzrostu przez 10 dni niż i-PRF, 4× większa migracja fibroblastów i synteza kolagenu typu I."],
  ];
  const ph2 = (t, al) => ({ text: t, options: { bold: true, color: S.white, fill: { color: S.ground }, fontSize: 12, align: al || "left", charSpacing: 2 } });
  const t2 = [[ph2("PROTOKÓŁ"), ph2("SIŁA"), ph2("OBROTY"), ph2("CZAS"), ph2("CHARAKTERYSTYKA")]];
  prot.forEach((r, i) => {
    const best = r[0] === "C-PRF";
    const f = { fill: { color: best ? "F6EBD6" : (i % 2 ? S.white : S.blush) } };
    t2.push([
      { text: r[0], options: { ...f, fontFace: "Cambria", fontSize: 18, color: best ? S.wine : S.ink } },
      { text: r[1], options: { ...f, fontSize: 14, bold: true, color: S.ink } },
      { text: r[2], options: { ...f, fontSize: 14, color: S.ink } },
      { text: r[3], options: { ...f, fontSize: 14, bold: true, color: S.ink } },
      { text: r[4], options: { ...f, fontSize: 13, color: S.ink } },
    ]);
  });
  s.addTable(t2, { x: M, y: 1.8, w: W - 2 * M, colW: [1.45, 1.1, 1.45, 1.0, 7.13], rowH: [0.45, 0.72, 0.72, 0.72, 0.72, 1.12], margin: [0.04, 0.15, 0.04, 0.22], valign: "middle", border: { type: "solid", pt: 0.75, color: HEX.line }, fontFace: "Calibri", objectName: "tabela-protokoly" });
  text(s, "Podświetlony wiersz: protokół rekomendowany do iniekcji w medycynie estetycznej.", { x: M, y: 6.42, w: 9, h: 0.3, fontSize: 11, italic: true, color: S.muted });

  // ================= 12. Głębokość =================
  pres.addSection({ title: "Technika" });
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Technika" });
  eyebrowTitle(s, "03 · TECHNIKA PODANIA", "Głębokość i kąt wkłucia");
  const sx = M, sw = 7.75, surf = 3.55;
  const bands = [
    ["naskórek", surf, 0.22, HEX.skinEpi],
    ["skóra właściwa", surf + 0.22, 0.85, HEX.skinDerm],
    ["tkanka podskórna", surf + 1.07, 1.0, HEX.skinSub],
    ["mięsień", surf + 2.07, 0.95, HEX.muscle],
  ];
  card(s, sx, 1.8, sw, 4.85, { fill: S.blush, noLine: true, name: "plansza" });
  bands.forEach(([n, y, h, col], i) => {
    s.addShape(pres.shapes.RECTANGLE, { x: sx, y, w: sw, h, fill: { color: col }, line: { type: "none" }, objectName: nm("warstwa-skory") });
  });
  // vein
  s.addShape(pres.shapes.OVAL, { x: 5.35, y: surf + 1.0, w: 1.35, h: 0.3, fill: { color: HEX.vein }, line: { type: "none" }, objectName: "naczynie" });
  // band labels (right-aligned at right edge of plate)
  bands.forEach(([n, y, h], i) => {
    if (i === 0) return;
    text(s, n, { x: sx + sw - 2.3, y: y + h - 0.32, w: 2.15, h: 0.28, fontSize: 11, color: i === 3 ? S.white : S.ink, align: "right", bold: true });
  });
  text(s, "naskórek", { x: sx + sw - 2.3, y: surf - 0.3, w: 2.15, h: 0.26, fontSize: 11, color: S.muted, align: "right", bold: true });
  // needles: [entry x, angle deg, tip depth (y), barrel color, label]
  const needles = [
    [1.55, 90, surf + 2.55, HEX.wine, "90°"],
    [2.75, 45, surf + 1.55, HEX.gold, "45°"],
    [3.95, 25, surf + 1.12, HEX.vein, "25°"],
    [5.45, 12, surf + 0.6, HEX.plasma, "10–15°"],
  ];
  needles.forEach(([ex, ang, tipY, col, label]) => {
    const a = ang * Math.PI / 180, cx = Math.cos(a), cy = Math.sin(a);
    const depth = tipY - surf;
    const tipDx = ang === 90 ? 0 : depth / Math.tan(a);
    const shaftOut = 0.28, barrel = 0.95, plunger = 0.18;
    const p0 = [ex - cx * (shaftOut + barrel + plunger), surf - cy * (shaftOut + barrel + plunger)];
    const p1 = [ex - cx * (shaftOut + barrel), surf - cy * (shaftOut + barrel)];
    const p2 = [ex - cx * shaftOut, surf - cy * shaftOut];
    const tip = [ex + tipDx, tipY];
    const seg = (A, B, color, width, nmn) => s.addShape(pres.shapes.LINE, { x: A[0], y: A[1], w: Math.max(B[0] - A[0], 0), h: B[1] - A[1], line: { color, width }, objectName: nm(nmn) });
    seg(p0, p1, HEX.ink, 3, "tlok");
    seg(p1, p2, col, 11, "cylinder");
    seg(p2, tip, HEX.ink, 1.5, "igla");
    text(s, label, { x: ex + 0.08, y: surf - 0.62, w: 1.0, h: 0.3, fontFace: "Cambria", fontSize: 15, color: S.ink });
  });
  // legend
  const leg = [
    [HEX.plasma, "10–15°", "Śródskórnie", "skóra właściwa"],
    [HEX.vein, "25°", "Dożylnie", "naczynie żylne"],
    [HEX.gold, "45°", "Podskórnie", "tkanka podskórna"],
    [HEX.wine, "90°", "Domięśniowo", "mięsień"],
  ];
  leg.forEach(([col, ang, h, b], i) => {
    const x = 8.75, y = 1.85 + i * 1.2;
    card(s, x, y, W - M - x, 1.05);
    s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: y + 0.43, w: 0.2, h: 0.2, fill: { color: col }, line: { type: "none" }, objectName: nm("kropka") });
    text(s, ang, { x: x + 0.65, y: y + 0.22, w: 1.35, h: 0.6, fontFace: "Cambria", fontSize: 22, color: S.ink, valign: "middle" });
    text(s, h, { x: x + 2.05, y: y + 0.2, w: 1.9, h: 0.32, fontSize: 15, bold: true, color: S.ink });
    text(s, b, { x: x + 2.05, y: y + 0.52, w: 1.9, h: 0.32, fontSize: 13, color: S.muted });
  });

  // ================= 13. THANK YOU =================
  pres.addSection({ title: "Zakończenie" });
  s = pres.addSlide({ masterName: "Ciemny", sectionTitle: "Zakończenie" });
  text(s, "Dziękuję za uwagę", { x: M + 0.1, y: 2.3, w: 7.2, h: 2.0, fontFace: "Cambria", fontSize: 60, color: S.white, lineSpacingMultiple: 0.95 });
  text(s, "lek. dent. Marcelina Kalita", { x: M + 0.1, y: 4.55, w: 6.5, h: 0.45, fontFace: "Cambria", italic: true, fontSize: 22, color: S.gold });
  text(s, "Zeskanuj kod, żeby obserwować na Instagramie", { x: M + 0.1, y: 5.15, w: 6.5, h: 0.35, fontSize: 14, color: "D9CCC9" });
  card(s, 8.85, 1.35, 3.6, 4.8, { fill: S.white, noLine: true, r: 0.2, name: "karta-qr" });
  s.addImage({ path: "qr.png", x: 9.15, y: 1.65, w: 3.0, h: 3.0 * 476 / 437, objectName: "kod-qr", altText: "Kod QR do profilu na Instagramie @dr.m.kalita" });

  await pres.writeFile({ fileName: "ZABIEGI_AUTOLOGICZNE_premium.pptx" });
  await applyTheme("ZABIEGI_AUTOLOGICZNE_premium.pptx", THEME);
  console.log("ok");
})();

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

[attachment: build.js]

## Human

Jak skończysz - wygeneruj to jako pdf też. Ten tablecik Marceliny może chujowo renderować pptx

## Assistant

_[Claude used Bash]_

**Claude shared: ZABIEGI_AUTOLOGICZNE_premium.pptx, ZABIEGI_AUTOLOGICZNE_premium.pdf**

Prezentacja jest gotowa w dwóch plikach: ZABIEGI_AUTOLOGICZNE_premium.pptx do edycji i ZABIEGI_AUTOLOGICZNE_premium.pdf na tablet. Na tablecie niech Marcelina otwiera PDF, bo wygląda wszędzie tak samo.

**Co się zmieniło**
- **Wygląd:** ciemne okładki w kolorze głębokiego wina, białe slajdy z treścią, złoto użyte oszczędnie i szeryfowe tytuły. Wziąłem zasady z naszego brandbooka (np. etykiety nad tytułem, cienkie ikony, zero emoji), ale bez zieleni Kursu na LDEK, bo to jest jej prezentacja. Zdjęcie z kwiatami zostało na okładce. Marmurowe tło i ozdobniki z kropek wyleciały.
- **Ryciny:** wszystkie są narysowane od nowa, po polsku. Angielski schemat z probówkami to teraz 5 kroków podwójnego odwirowania, zrzut ekranu z czarnym tekstem to osobny slajd „P-PRP czy L-PRP”, a hiszpańska grafika „Tipos de inyecciones” to przekrój skóry z kątami wkłucia i legendą.
- **Nowe slajdy:** okładki działów PRP i PRF, tabela porównawcza PRP i PRF zrobiona tylko z jej własnych danych oraz tabela protokołów PRF z wyróżnionym C-PRF.
- **Tekst:** poprawiłem polskie znaki i błąd z dyktowania: „czynników szóstej z ziarnistości Alfa” to teraz „czynników wzrostu z ziarnistości α”. Usunąłem wykrzykniki.

**Trzy rzeczy, które Marcelina powinna sprawdzić przed wystąpieniem.** Tych danych nie zmieniałem, bo to jej wykład:
- **C-PRF** ma w tabeli te same parametry co L-PRF (700 g, około 2700 rpm), różni się tylko czasem. W publikacji, która wprowadziła C-PRF, zbiera się warstwę 0,3–0,5 ml z kożuszka leukocytarno-płytkowego po protokole L-PRF, czyli 2700 rpm przez 12 minut. W późniejszych pracach były to protokoły 2000 g lub 3000 g przez 8 minut. Warto sprawdzić, skąd jest jej wiersz.
- **„Zawiera mezenchymalne komórki macierzyste”** to dyskusyjne twierdzenie w odniesieniu do PRF. Ktoś na sali może o to dopytać.
- **Ten sam zapis „700 g ≈ 2700 rpm”** jest i przy L-PRF, i przy C-PRF. Przeliczenie obrotów na siłę g zależy od promienia wirnika, więc lepiej podać dane dla jej wirówki.

Sources:
- [Miron et al. 2019, C-PRF (Clinical Oral Investigations)](https://boris.unibe.ch/137267/1/Miron2019_Article_ANovelMethodForHarvestingConce.pdf)
- [Fujioka-Kobayashi et al. 2020, C-PRF a i-PRF](https://springerlink.bibliotecabuap.elogim.com/10.1007/s00784-020-03303-7)
- [Thieme 2025, protokół C-PRF 2000 g / 8 min](https://www.thieme-connect.com/products/ejournals/html/10.1055/s-0045-1812112)

## Human

Klasa. Teraz to. Można wziąć jakieś schematy klasycznie z neta i podpisać

[attachment: MEZOTERAPIA IGŁOWA .pptx]

## Assistant

Biorę mezoterapię tym samym torem: najpierw rozbieram plik, potem przebudowa w tym samym stylu co PRP/PRF.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used WebSearch]_

_[Claude used Bash]_

**Claude created `figure.js`**

```javascript
// Stylised front-view figure with numbered treatment zones -> PNG
const sharp = require("sharp");
const line = "#B9A9A6", fill = "#F7F2F0", zone = "#C6A15B", ink = "#2B1619";
const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 820" width="800" height="1640">
  <g fill="${fill}" stroke="${line}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
    <!-- legs -->
    <path d="M142 440 C140 560 150 680 160 790 L196 790 C198 680 200 560 200 470 Z"/>
    <path d="M258 440 C260 560 250 680 240 790 L204 790 C202 680 200 560 200 470 Z"/>
    <!-- arms -->
    <path d="M118 200 C96 260 88 340 84 430 L104 432 C110 350 122 280 140 230 Z"/>
    <path d="M282 200 C304 260 312 340 316 430 L296 432 C290 350 278 280 260 230 Z"/>
    <!-- torso -->
    <path d="M120 196 C150 182 178 178 200 178 C222 178 250 182 280 196 C276 260 262 320 256 380 C262 410 264 430 262 452 L138 452 C136 430 138 410 144 380 C138 320 124 260 120 196 Z"/>
    <!-- neck -->
    <path d="M184 140 L184 182 L216 182 L216 140 Z"/>
    <!-- head -->
    <ellipse cx="200" cy="92" rx="47" ry="58"/>
    <!-- hands -->
    <ellipse cx="94" cy="456" rx="17" ry="28"/>
    <ellipse cx="306" cy="456" rx="17" ry="28"/>
  </g>
  <!-- zones -->
  <g fill="${zone}" fill-opacity="0.38" stroke="none">
    <path d="M155 70 C160 36 180 32 200 32 C220 32 240 36 245 70 C232 56 168 56 155 70 Z"/>           <!-- scalp -->
    <ellipse cx="200" cy="104" rx="36" ry="38"/>                                                      <!-- face -->
    <rect x="186" y="146" width="28" height="34" rx="6"/>                                            <!-- neck -->
    <path d="M150 198 C175 188 225 188 250 198 C246 228 226 244 200 246 C174 244 154 228 150 198 Z"/> <!-- decollete -->
    <ellipse cx="94" cy="456" rx="13" ry="22"/><ellipse cx="306" cy="456" rx="13" ry="22"/>          <!-- hands -->
    <path d="M160 330 C180 322 220 322 240 330 L246 410 C220 418 180 418 154 410 Z"/>                 <!-- abdomen -->
    <path d="M150 470 C165 478 185 478 196 474 L194 590 C180 594 166 594 154 590 Z"/>                 <!-- thigh L -->
    <path d="M250 470 C235 478 215 478 204 474 L206 590 C220 594 234 594 246 590 Z"/>                 <!-- thigh R -->
  </g>
  <!-- markers -->
  ${[[200, 48, 4], [200, 104, 1], [200, 164, 2], [200, 222, 3], [94, 456, 5], [200, 372, 6]].map(([x, y, n]) => `
  <circle cx="${x}" cy="${y}" r="15" fill="${ink}"/>
  <text x="${x}" y="${y + 6}" text-anchor="middle" font-family="DejaVu Serif, serif" font-size="17" fill="#FFFFFF">${n}</text>`).join("")}
  <circle cx="200" cy="532" r="15" fill="${ink}"/><text x="200" y="538" text-anchor="middle" font-family="DejaVu Serif, serif" font-size="17" fill="#FFFFFF">6</text>
</svg>`;
sharp(Buffer.from(svg)).png().toFile("figure.png").then(() => console.log("ok"));

```

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `body.js`**

```javascript

HEX.ok = "2E6B4F"; HEX.okBg = "E3EFE8"; HEX.bad = "A8432A"; HEX.badBg = "F6E3DE"; HEX.tint = "F6EBD6";

function skinBands(slide, x, w, surf, list) {
  let y = surf;
  list.forEach(([h, col]) => {
    slide.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: col }, line: { type: "none" }, objectName: nm("warstwa-skory") });
    y += h;
  });
}
function seg(slide, A, B, color, width, n) {
  slide.addShape(pres.shapes.LINE, { x: A[0], y: A[1], w: Math.max(B[0] - A[0], 0), h: Math.max(B[1] - A[1], 0), line: { color, width }, objectName: nm(n) });
}
function needle(slide, ex, surf, ang, tipY, col, sizes = {}) {
  const a = ang * Math.PI / 180, cx = Math.cos(a), cy = Math.sin(a);
  const tipDx = ang === 90 ? 0 : (tipY - surf) / Math.tan(a);
  const so = sizes.shaftOut ?? 0.2, br = sizes.barrel ?? 0.7, pl = sizes.plunger ?? 0.15, bw = sizes.barrelW ?? 11;
  const p0 = [ex - cx * (so + br + pl), surf - cy * (so + br + pl)];
  const p1 = [ex - cx * (so + br), surf - cy * (so + br)];
  const p2 = [ex - cx * so, surf - cy * so];
  const tip = [ex + tipDx, tipY];
  seg(slide, p0, p1, HEX.ink, 3, "tlok");
  seg(slide, p1, p2, col, bw, "cylinder");
  seg(slide, p2, tip, HEX.ink, 1.5, "igla");
  return { p0, tip };
}

(async () => {
  const I = {};
  const ic = async (n, c) => (I[n + c] ??= await icon(n, c));

  // ================= 1. COVER =================
  pres.addSection({ title: "Wstęp" });
  let s = pres.addSlide({ masterName: "Ciemny", sectionTitle: "Wstęp" });
  s.addImage({ path: "cover.jpg", x: W - 6.6, y: 0, w: 6.6, h: 7.5, objectName: "zdjecie-okladka", altText: "Kwiaty eustomy na otwartej książce" });
  text(s, "MEDYCYNA ESTETYCZNA", { x: M + 0.1, y: 1.55, w: 5.6, h: 0.3, fontSize: 12, bold: true, color: S.gold, charSpacing: 4 });
  text(s, "Mezoterapia igłowa", { x: M + 0.1, y: 2.0, w: 5.8, h: 2.1, fontFace: "Cambria", fontSize: 54, color: S.white, lineSpacingMultiple: 0.95 });
  text(s, "biostymulacja skóry krok po kroku", { x: M + 0.1, y: 4.25, w: 5.8, h: 0.45, fontFace: "Cambria", italic: true, fontSize: 22, color: S.gold });
  text(s, "lek. dent. Marcelina Kalita", { x: M + 0.1, y: 5.85, w: 5.6, h: 0.35, fontSize: 16, color: S.white });
  text(s, "@dr.m.kalita", { x: M + 0.1, y: 6.22, w: 5.6, h: 0.3, fontSize: 12, color: S.gold, charSpacing: 1 });

  // ================= 2. DEFINICJA =================
  pres.addSection({ title: "Podstawy" });
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Podstawy" });
  eyebrowTitle(s, "01 · PODSTAWY", "Czym jest mezoterapia igłowa");
  text(s, "Zabieg, w którym substancje czynne podaje się igłą bezpośrednio do skóry właściwej.", { x: M, y: 1.9, w: 6.2, h: 1.3, fontFace: "Cambria", fontSize: 24, color: S.ink });
  text(s, "Cel: poprawa jakości skóry i stymulacja procesów regeneracyjnych.", { x: M, y: 3.25, w: 6.2, h: 0.7, fontSize: 16, color: S.muted });
  text(s, "SUBSTANCJE CZYNNE", { x: M, y: 4.35, w: 6, h: 0.3, fontSize: 11, bold: true, color: S.goldInk, charSpacing: 3 });
  const subs = [["witaminy", 1.45], ["kwas hialuronowy", 2.3], ["aminokwasy", 1.7], ["krzemionka organiczna", 2.75], ["sole mineralne", 2.0]];
  let cx0 = M, cy0 = 4.8;
  subs.forEach(([t, w]) => {
    if (cx0 + w > M + 6.3) { cx0 = M; cy0 += 0.65; }
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: cx0, y: cy0, w, h: 0.48, rectRadius: 0.24, fill: { color: S.blush }, line: { type: "none" }, objectName: nm("chip") });
    s.addShape(pres.shapes.OVAL, { x: cx0 + 0.2, y: cy0 + 0.19, w: 0.1, h: 0.1, fill: { color: S.gold }, line: { type: "none" }, objectName: nm("kropka") });
    text(s, t, { x: cx0 + 0.4, y: cy0, w: w - 0.5, h: 0.48, fontSize: 14, color: S.ink, valign: "middle" });
    cx0 += w + 0.15;
  });
  {
    const px = 7.35, pw = W - M - px, surf = 3.3;
    card(s, px, 1.85, pw, 4.75, { fill: S.blush, noLine: true, name: "plansza" });
    skinBands(s, px, pw, surf, [[0.25, HEX.skinEpi], [1.35, HEX.skinDerm], [1.75, HEX.skinSub]]);
    needle(s, 8.35, surf, 15, surf + 0.85, HEX.gold, { barrel: 0.9 });
    const tipX = 8.35 + 0.85 / Math.tan(15 * Math.PI / 180);
    s.addShape(pres.shapes.OVAL, { x: tipX - 0.22, y: surf + 0.85 - 0.16, w: 0.5, h: 0.32, fill: { color: S.gold, transparency: 15 }, line: { type: "none" }, objectName: "depozyt" });
    text(s, "naskórek", { x: px + 0.25, y: surf - 0.33, w: 2, h: 0.28, fontSize: 11, bold: true, color: S.muted });
    text(s, "skóra właściwa", { x: px + 0.25, y: surf + 1.25, w: 2.4, h: 0.28, fontSize: 11, bold: true, color: S.ink });
    text(s, "tkanka podskórna", { x: px + 0.25, y: surf + 2.95, w: 2.4, h: 0.28, fontSize: 11, bold: true, color: S.ink });
    text(s, "depozyt preparatu", { x: tipX + 0.35, y: surf + 0.72, w: 1.6, h: 0.28, fontSize: 11, bold: true, color: S.ink });
  }

  // ================= 3. PODWÓJNE DZIAŁANIE =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Podstawy" });
  eyebrowTitle(s, "01 · PODSTAWY", "Podwójne działanie: dwie drogi do jednego efektu");
  const node = (x, y, w, h, title, sub, style) => {
    const dark = style === "dark", tint = style === "tint";
    card(s, x, y, w, h, { fill: dark ? S.ground : tint ? S.blush : S.white, noLine: dark || tint, name: "wezel" });
    text(s, title, { x: x + 0.3, y: y + (sub ? 0.25 : 0), w: w - 0.6, h: sub ? 0.45 : h, fontFace: "Cambria", fontSize: 20, color: dark ? S.white : S.ink, valign: sub ? "top" : "middle" });
    if (sub) text(s, sub, { x: x + 0.3, y: y + 0.72, w: w - 0.6, h: h - 0.85, fontSize: 13, color: dark ? S.gold : S.muted });
  };
  const arrow = (A, B) => {
    const up = B[1] < A[1];
    s.addShape(pres.shapes.LINE, { x: A[0], y: Math.min(A[1], B[1]), w: B[0] - A[0], h: Math.abs(B[1] - A[1]), flipV: up, line: { color: HEX.gold, width: 1.75, endArrowType: "triangle" }, objectName: nm("strzalka") });
  };
  const rowY = [2.0, 4.6], nh = 1.3;
  node(M, 3.3, 2.3, nh, "Iniekcja igłą", "jeden zabieg", "dark");
  node(3.55, rowY[0], 3.0, nh, "Substancja czynna", "wstrzykiwany preparat");
  node(3.55, rowY[1], 3.0, nh, "Mikronakłucia", "kontrolowane nakłucia skóry");
  node(7.2, rowY[0], 2.85, nh, "Biostymulacja", "działanie preparatu", "tint");
  node(7.2, rowY[1], 2.85, nh, "Biorestrukturyzacja", "gojenie skóry", "tint");
  node(10.7, 3.3, W - M - 10.7, nh, "Lepsza jakość skóry", "regeneracja", "dark");
  arrow([2.9, 3.95], [3.55, rowY[0] + nh / 2]);
  arrow([2.9, 3.95], [3.55, rowY[1] + nh / 2]);
  arrow([6.55, rowY[0] + nh / 2], [7.2, rowY[0] + nh / 2]);
  arrow([6.55, rowY[1] + nh / 2], [7.2, rowY[1] + nh / 2]);
  arrow([10.05, rowY[0] + nh / 2], [10.7, 3.95]);
  arrow([10.05, rowY[1] + nh / 2], [10.7, 3.95]);
  [["1", rowY[0]], ["2", rowY[1]]].forEach(([n, y]) => {
    s.addShape(pres.shapes.OVAL, { x: 3.33, y: y - 0.2, w: 0.42, h: 0.42, fill: { color: S.gold }, line: { type: "none" }, objectName: nm("numer") });
    text(s, n, { x: 3.33, y: y - 0.2, w: 0.42, h: 0.42, fontFace: "Cambria", fontSize: 14, color: S.ground, align: "center", valign: "middle" });
  });

  // ================= 4. EFEKTY =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Podstawy" });
  eyebrowTitle(s, "01 · PODSTAWY", "Efekty zabiegu");
  const groups4 = [
    ["LuDna", "Komórki i macierz", ["stymulacja metabolizmu komórek", "stymulacja fibroblastów do produkcji kolagenu, elastyny i macierzy międzykomórkowej"]],
    ["LuSparkles", "Wygląd skóry", ["poprawa jędrności", "wyrównanie kolorytu", "dogłębne nawilżenie i odżywienie"]],
    ["LuHeartPulse", "Krążenie i profilaktyka", ["poprawa mikrokrążenia", "profilaktyka przeciwstarzeniowa"]],
  ];
  const g3w = (W - 2 * M - 0.6) / 3;
  for (let i = 0; i < 3; i++) {
    const [ico, h, items] = groups4[i];
    const x = M + i * (g3w + 0.3);
    card(s, x, 1.85, g3w, 4.75);
    s.addShape(pres.shapes.OVAL, { x: x + 0.35, y: 2.2, w: 0.66, h: 0.66, fill: { color: S.ground }, line: { type: "none" }, objectName: nm("kolo") });
    s.addImage({ data: await ic(ico, HEX.gold), x: x + 0.49, y: 2.34, w: 0.38, h: 0.38, objectName: nm("ikona") });
    text(s, h, { x: x + 0.35, y: 3.1, w: g3w - 0.7, h: 0.5, fontFace: "Cambria", fontSize: 22, color: S.ink });
    text(s, items.map((t, k) => ({ text: t, options: { bullet: { indent: 16 }, breakLine: k < items.length - 1, paraSpaceAfter: 10 } })),
      { x: x + 0.35, y: 3.75, w: g3w - 0.7, h: 2.6, fontSize: 15, color: S.ink });
  }

  // ================= list-with-icons helper (5, 6) =================
  async function iconGroups(slide, groups, iconName, iconHex, circleColor) {
    for (let i = 0; i < groups.length; i++) {
      const [h, items] = groups[i];
      const x = M + i * (g3w + 0.3);
      card(slide, x, 1.85, g3w, 4.75);
      text(slide, h.toUpperCase(), { x: x + 0.35, y: 2.15, w: g3w - 0.7, h: 0.3, fontSize: 11, bold: true, color: S.goldInk, charSpacing: 3 });
      for (let k = 0; k < items.length; k++) {
        const y = 2.65 + k * 0.72;
        slide.addShape(pres.shapes.OVAL, { x: x + 0.35, y: y + 0.02, w: 0.36, h: 0.36, fill: { color: circleColor }, line: { type: "none" }, objectName: nm("kolo") });
        slide.addImage({ data: await ic(iconName, iconHex), x: x + 0.43, y: y + 0.1, w: 0.2, h: 0.2, objectName: nm("ikona") });
        text(slide, items[k], { x: x + 0.88, y: y - 0.02, w: g3w - 1.2, h: 0.65, fontSize: 15, color: S.ink });
      }
    }
  }

  // ================= 5. WSKAZANIA =================
  pres.addSection({ title: "Kwalifikacja" });
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Kwalifikacja" });
  eyebrowTitle(s, "02 · KWALIFIKACJA", "Wskazania");
  await iconGroups(s, [
    ["Twarz, szyja, dekolt", ["rewitalizacja i odmłodzenie skóry", "zwiotczała skóra", "fotostarzenie", "drobne zmarszczki", "przebarwienia"]],
    ["Ciało", ["blizny", "rozstępy", "cellulit"]],
    ["Skóra głowy", ["łysienie telogenowe", "łysienie androgenowe"]],
  ], "LuCheck", HEX.ok, HEX.okBg);

  // ================= 6. PRZECIWWSKAZANIA =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Kwalifikacja" });
  eyebrowTitle(s, "02 · KWALIFIKACJA", "Przeciwwskazania");
  await iconGroups(s, [
    ["Ciąża i laktacja", ["ciąża", "karmienie piersią"]],
    ["Choroby ogólne", ["choroby nowotworowe", "nieustabilizowane choroby autoimmunologiczne", "nieustabilizowana cukrzyca", "zaburzenia krzepnięcia"]],
    ["Skóra w miejscu zabiegu", ["opryszczka", "miejscowe stany zapalne", "infekcje grzybicze, bakteryjne i wirusowe"]],
  ], "LuX", HEX.bad, HEX.badBg);

  // ================= 7. OBSZARY =================
  pres.addSection({ title: "Technika" });
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Technika" });
  eyebrowTitle(s, "03 · TECHNIKA", "Obszary zabiegowe");
  card(s, M, 1.85, 4.6, 4.75, { fill: S.blush, noLine: true, name: "plansza" });
  { const fh = 4.4, fw = fh * 400 / 820; s.addImage({ path: "figure.png", x: M + 2.3 - fw / 2, y: 2.03, w: fw, h: fh, objectName: "sylwetka", altText: "Schemat sylwetki z zaznaczonymi obszarami zabiegowymi" }); }
  const areas = [["1", "Twarz", ""], ["2", "Szyja", ""], ["3", "Dekolt", ""], ["4", "Skóra głowy", ""], ["5", "Dłonie", ""], ["6", "Ciało", "uda, brzuch, pośladki"]];
  const aw = (W - M - 5.6 - 0.3) / 2, ah = 1.42;
  areas.forEach(([n, h, d], i) => {
    const x = 5.6 + (i % 2) * (aw + 0.3), y = 1.85 + Math.floor(i / 2) * (ah + 0.24);
    card(s, x, y, aw, ah);
    s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: y + ah / 2 - 0.25, w: 0.5, h: 0.5, fill: { color: S.ground }, line: { type: "none" }, objectName: nm("numer") });
    text(s, n, { x: x + 0.3, y: y + ah / 2 - 0.25, w: 0.5, h: 0.5, fontFace: "Cambria", fontSize: 16, color: S.white, align: "center", valign: "middle" });
    text(s, h, { x: x + 1.05, y: y + (d ? 0.32 : 0), w: aw - 1.3, h: d ? 0.45 : ah, fontFace: "Cambria", fontSize: 22, color: S.ink, valign: d ? "top" : "middle" });
    if (d) text(s, d, { x: x + 1.05, y: y + 0.78, w: aw - 1.3, h: 0.35, fontSize: 14, color: S.muted });
  });

  // ================= 8. GŁĘBOKOŚĆ =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Technika" });
  eyebrowTitle(s, "03 · TECHNIKA", "Głębokość i kąt wkłucia");
  {
    const sx = M, sw = 7.75, surf = 3.55;
    card(s, sx, 1.8, sw, 4.85, { fill: S.blush, noLine: true, name: "plansza" });
    const bands = [["naskórek", 0.22, HEX.skinEpi], ["skóra właściwa", 0.85, HEX.skinDerm], ["tkanka podskórna", 1.0, HEX.skinSub], ["mięsień", 0.95, HEX.muscle]];
    let y = surf;
    bands.forEach(([n, h, col], i) => {
      s.addShape(pres.shapes.RECTANGLE, { x: sx, y, w: sw, h, fill: { color: col }, line: { type: "none" }, objectName: nm("warstwa-skory") });
      if (i > 0) text(s, n, { x: sx + sw - 2.3, y: y + h - 0.32, w: 2.15, h: 0.28, fontSize: 11, color: i === 3 ? S.white : S.ink, align: "right", bold: true });
      y += h;
    });
    text(s, "naskórek", { x: sx + sw - 2.3, y: surf - 0.3, w: 2.15, h: 0.26, fontSize: 11, color: S.muted, align: "right", bold: true });
    s.addShape(pres.shapes.OVAL, { x: 5.65, y: surf + 0.97, w: 1.3, h: 0.3, fill: { color: HEX.vein }, line: { type: "none" }, objectName: "naczynie" });
    [[1.3, 90, surf + 2.5, HEX.wine, "90°"], [2.5, 45, surf + 1.5, HEX.gold, "45°"], [3.9, 25, surf + 1.12, HEX.vein, "25°"], [5.0, 12, surf + 0.5, HEX.plasma, "10–15°"]]
      .forEach(([ex, ang, tipY, col, label]) => {
        const { p0 } = needle(s, ex, surf, ang, tipY, col);
        text(s, label, { x: p0[0] - 0.1, y: p0[1] - 0.4, w: 0.95, h: 0.3, fontFace: "Cambria", fontSize: 15, color: S.ink });
      });
  }
  [[HEX.plasma, "10–15°", "Śródskórnie", "skóra właściwa", true],
   [HEX.vein, "25°", "Dożylnie", "naczynie żylne", false],
   [HEX.gold, "45°", "Podskórnie", "tkanka podskórna", true],
   [HEX.wine, "90°", "Domięśniowo", "mięsień", false]].forEach(([col, ang, h, b, meso], i) => {
    const x = 8.75, y = 1.85 + i * 1.2, w = W - M - x;
    card(s, x, y, w, 1.05, meso ? { fill: HEX.tint, noLine: true } : {});
    s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: y + 0.43, w: 0.2, h: 0.2, fill: { color: col }, line: { type: "none" }, objectName: nm("kropka") });
    text(s, ang, { x: x + 0.65, y: y + 0.22, w: 1.35, h: 0.6, fontFace: "Cambria", fontSize: 22, color: S.ink, valign: "middle" });
    text(s, h, { x: x + 2.05, y: y + 0.2, w: 1.9, h: 0.32, fontSize: 15, bold: true, color: S.ink });
    text(s, meso ? b + (i === 2 ? " (płytko)" : "") : b, { x: x + 2.05, y: y + 0.52, w: 1.9, h: 0.32, fontSize: 13, color: S.muted });
  });
  text(s, "Podświetlone: głębokości stosowane w mezoterapii igłowej.", { x: 8.75, y: 6.62, w: 4.0, h: 0.28, fontSize: 11, italic: true, color: S.muted });

  // ================= 9. PRZEBIEG =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Technika" });
  eyebrowTitle(s, "03 · TECHNIKA", "Przebieg zabiegu");
  const st = [["LuSprayCan", "Dezynfekcja skóry"], ["LuSyringe", "Iniekcje igłą"], ["LuClipboardList", "Zalecenia pozabiegowe"]];
  const sw3 = (W - 2 * M - 2 * 0.6) / 3;
  for (let i = 0; i < 3; i++) {
    const x = M + i * (sw3 + 0.6);
    card(s, x, 1.85, sw3, 4.75, i === 1 ? { fill: S.ground, noLine: true } : {});
    const dark = i === 1;
    text(s, "0" + (i + 1), { x: x + 0.45, y: 2.2, w: 2, h: 1.2, fontFace: "Cambria", fontSize: 72, color: S.gold });
    s.addShape(pres.shapes.OVAL, { x: x + sw3 - 1.35, y: 2.35, w: 0.9, h: 0.9, fill: { color: dark ? S.white : S.blush }, line: { type: "none" }, objectName: nm("kolo") });
    s.addImage({ data: await ic(st[i][0], HEX.wine), x: x + sw3 - 1.13, y: 2.57, w: 0.46, h: 0.46, objectName: nm("ikona") });
    text(s, st[i][1], { x: x + 0.45, y: 4.85, w: sw3 - 0.9, h: 1.1, fontFace: "Cambria", fontSize: 26, color: dark ? S.white : S.ink, valign: "bottom" });
    if (i < 2) s.addImage({ data: await ic("LuArrowRight", HEX.gold), x: x + sw3 + 0.15, y: 4.05, w: 0.3, h: 0.3, objectName: nm("strzalka") });
  }

  // ================= 10. TECHNIKA =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Technika" });
  eyebrowTitle(s, "03 · TECHNIKA", "Technika zabiegowa");
  const mini = (x, title, desc, kind) => {
    const y = 1.85, w = 3.25, h = 2.6, surf = y + 1.25;
    card(s, x, y, w, h, { fill: S.blush, noLine: true, name: "plansza" });
    skinBands(s, x, w, surf, [[0.12, HEX.skinEpi], [0.65, HEX.skinDerm], [h - 1.25 - 0.77, HEX.skinSub]]);
    if (kind === "depot") {
      needle(s, x + 1.3, surf, 15, surf + 0.42, HEX.gold, { barrel: 0.6, plunger: 0.12, shaftOut: 0.15, barrelW: 9 });
      const tx = x + 1.3 + 0.42 / Math.tan(15 * Math.PI / 180);
      s.addShape(pres.shapes.OVAL, { x: tx - 0.2, y: surf + 0.42 - 0.13, w: 0.42, h: 0.26, fill: { color: S.gold }, line: { type: "none" }, objectName: nm("depozyt") });
      s.addShape(pres.shapes.OVAL, { x: tx - 0.3, y: surf - 0.08, w: 0.62, h: 0.16, fill: { color: HEX.skinEpi }, line: { type: "none" }, objectName: nm("grudka") });
    } else {
      for (let k = 0; k < 5; k++) {
        const ex = x + 0.55 + k * 0.5;
        seg(s, [ex - 0.12, surf - 0.12], [ex + 0.1, surf + 0.1], HEX.ink, 1.25, "naklucie");
        s.addShape(pres.shapes.OVAL, { x: ex + 0.04, y: surf + 0.06, w: 0.12, h: 0.1, fill: { color: S.gold }, line: { type: "none" }, objectName: nm("kropla") });
      }
      needle(s, x + 2.55, surf, 35, surf + 0.1, HEX.gold, { barrel: 0.55, plunger: 0.12, shaftOut: 0.12, barrelW: 9 });
    }
    text(s, title, { x, y: y + h + 0.2, w, h: 0.4, fontFace: "Cambria", fontSize: 20, color: S.ink });
    text(s, desc, { x, y: y + h + 0.62, w, h: 0.6, fontSize: 13, color: S.muted });
  };
  mini(M, "Technika depozytowa", "punktowe depozyty preparatu w skórze", "depot");
  mini(M + 3.55, "Nappage", "seria płytkich mikrowkłuć pokrywających obszar", "nappage");
  const rules = [
    ["LuLayers", "Śródskórnie lub płytko podskórnie", "głębokość zgodnie z zaleceniem producenta preparatu"],
    ["LuMapPin", "Głębokość zależy od obszaru", "inna na twarzy, inna na skórze głowy czy ciele"],
    ["LuGrid3X3", "Liczba i gęstość wkłuć", "dobierane indywidualnie do pacjenta"],
  ];
  for (let i = 0; i < 3; i++) {
    const y = 1.9 + i * 1.12, x = 8.1;
    s.addShape(pres.shapes.OVAL, { x, y, w: 0.6, h: 0.6, fill: { color: S.blush }, line: { type: "none" }, objectName: nm("kolo") });
    s.addImage({ data: await ic(rules[i][0], HEX.wine), x: x + 0.13, y: y + 0.13, w: 0.34, h: 0.34, objectName: nm("ikona") });
    text(s, rules[i][1], { x: x + 0.8, y: y - 0.02, w: W - M - x - 0.8, h: 0.32, fontSize: 15, bold: true, color: S.ink });
    text(s, rules[i][2], { x: x + 0.8, y: y + 0.3, w: W - M - x - 0.8, h: 0.6, fontSize: 13, color: S.muted });
  }
  card(s, 8.1, 5.35, W - M - 8.1, 1.25, { fill: S.ground, noLine: true });
  text(s, "Nie ma jednego uniwersalnego schematu.", { x: 8.4, y: 5.35, w: W - M - 8.7, h: 1.25, fontFace: "Cambria", fontSize: 20, color: S.gold, valign: "middle" });

  // ================= 11. PREPARATY =================
  pres.addSection({ title: "Preparaty" });
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Preparaty" });
  eyebrowTitle(s, "04 · PREPARATY", "Przykładowe preparaty");
  const prods = [["p10.png", 299, 527, "FILORGA", "NCTF 135 HA"], ["p11.png", 378, 421, "NEAUVIA", "Hydro Deluxe"], ["p12.png", 372, 600, "MESOESTETIC", "mesohyal NCTC 109"], ["p13.png", 314, 675, "TEOXANE", "Teosyal Redensity 1"]];
  const pw4 = (W - 2 * M - 3 * 0.3) / 4;
  prods.forEach(([f, iw, ih, brand, name], i) => {
    const x = M + i * (pw4 + 0.3), y = 1.85, ph4 = 3.35;
    card(s, x, y, pw4, ph4);
    const maxW = pw4 - 0.6, maxH = ph4 - 0.5, sc = Math.min(maxW / iw, maxH / ih);
    s.addImage({ path: f, x: x + (pw4 - iw * sc) / 2, y: y + (ph4 - ih * sc) / 2, w: iw * sc, h: ih * sc, objectName: nm("produkt"), altText: `${brand} ${name}` });
    text(s, brand, { x, y: y + ph4 + 0.25, w: pw4, h: 0.28, fontSize: 11, bold: true, color: S.goldInk, charSpacing: 3 });
    text(s, name, { x, y: y + ph4 + 0.55, w: pw4, h: 0.45, fontFace: "Cambria", fontSize: 19, color: S.ink });
  });
  text(s, "Głębokość i technika podania zawsze według ulotki konkretnego preparatu.", { x: M, y: 6.3, w: 10, h: 0.3, fontSize: 13, italic: true, color: S.muted });

  // ================= 12. THANK YOU =================
  pres.addSection({ title: "Zakończenie" });
  s = pres.addSlide({ masterName: "Ciemny", sectionTitle: "Zakończenie" });
  text(s, "Dziękuję za uwagę", { x: M + 0.1, y: 2.3, w: 7.2, h: 2.0, fontFace: "Cambria", fontSize: 60, color: S.white, lineSpacingMultiple: 0.95 });
  text(s, "lek. dent. Marcelina Kalita", { x: M + 0.1, y: 4.55, w: 6.5, h: 0.45, fontFace: "Cambria", italic: true, fontSize: 22, color: S.gold });
  text(s, "Zeskanuj kod, żeby obserwować na Instagramie", { x: M + 0.1, y: 5.15, w: 6.5, h: 0.35, fontSize: 14, color: "D9CCC9" });
  card(s, 8.85, 1.35, 3.6, 4.8, { fill: S.white, noLine: true, r: 0.2, name: "karta-qr" });
  s.addImage({ path: "qr.png", x: 9.15, y: 1.65, w: 3.0, h: 3.0 * 476 / 437, objectName: "kod-qr", altText: "Kod QR do profilu na Instagramie @dr.m.kalita" });

  await pres.writeFile({ fileName: "MEZOTERAPIA_IGLOWA_premium.pptx" });
  await applyTheme("MEZOTERAPIA_IGLOWA_premium.pptx", THEME);
  console.log("ok");
})();

```

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

**Claude shared: MEZOTERAPIA_IGLOWA_premium.pptx, MEZOTERAPIA_IGLOWA_premium.pdf**

Mezoterapia jest gotowa w tym samym stylu co PRP/PRF: MEZOTERAPIA_IGLOWA_premium.pptx do edycji i MEZOTERAPIA_IGLOWA_premium.pdf na tablet.

**Schematy narysowałem sam, zamiast brać z netu.** Z tego miejsca nie pobiorę obrazków z większości stron. Poza tym grafiki z sieci mają zwykle angielskie albo hiszpańskie podpisy (jak to „Tipos de inyecciones”), znaki wodne i niejasną licencję. Moje są po polsku, w kolorach prezentacji i Marcelina może je edytować w PowerPoincie. Narysowałem:
- **Gdzie trafia preparat:** przekrój skóry z depozytem w skórze właściwej, obok substancje czynne jako etykiety.
- **Podwójne działanie:** schemat dwóch ścieżek. Substancja czynna prowadzi do biostymulacji, a mikronakłucia do biorestrukturyzacji, czyli gojenia skóry. Obie kończą się lepszą jakością skóry.
- **Obszary zabiegowe:** sylwetka z sześcioma ponumerowanymi strefami i legendą obok.
- **Głębokość:** ten sam schemat kątów co w PRP. Podświetliłem wkłucie śródskórne i podskórne jako głębokości używane w mezoterapii.
- **Technika depozytowa i nappage:** dwa małe przekroje skóry, jeden obok drugiego.

**Co jeszcze się zmieniło:**
- Wskazania i przeciwwskazania są pogrupowane: twarz / ciało / skóra głowy oraz ciąża i laktacja / choroby ogólne / skóra w miejscu zabiegu. Zamiast clip-artu z zielonym ptaszkiem i czerwonym krzyżykiem są małe ikony.
- Zdjęcia preparatów są na białych kartach z nazwą marki i produktu.
- „Czytać co pisze na preparacie!!!!” to teraz „głębokość zgodnie z zaleceniem producenta preparatu” oraz osobny dopisek pod zdjęciami preparatów.

**Jedna rzecz do sprawdzenia:** w literaturze „nappage” nie jest nazwą jednoznaczną. W jednym źródle to technika z grudką na granicy naskórka i skóry właściwej, na głębokości 1–2 mm, nazywana też picotage. W innych mezoterapia ma trzy poziomy: epidermalny, skórno-naskórkowy nazywany „papula” oraz śródskórny nazywany „nappage”. Opisałem nappage neutralnie, jako serię płytkich mikrowkłuć pokrywających obszar. Jeśli Marcelina używa tej nazwy inaczej, wystarczy zmienić ten jeden podpis.

Sources:
- [Micheels & Goodman, Injection Depth in Intradermal Therapy (JDD 2018)](https://jddonline.com/articles/dermatology/S1545961618P0088X)
- [The applications of mesotherapy in aesthetic medicine (PMFA Journal)](https://www.thepmfajournal.com/features/post/the-applications-of-mesotherapy-in-aesthetic-medicine)

[attachment: figure.js]

[attachment: body.js]

## Human

W prezce zamień na przedostatnim slajdzie preparat na ten ze zdjęcia (wejdź sobie na stronę, ściągnij, zmień, zapisz, raz jeszcze zaprezentuj pliki)

[attachment: att.QJs9WmrW9gvmetWA9KFBYbchDH4RNz2RbrammGvXa_0]

## Assistant

Sprawdzam, czy pliki roboczy mezoterapii jeszcze są, i próbuję pobrać zdjęcie produktu ze sklepu.

_[Claude used Bash]_

**Claude asked:** Na slajdzie „Przykładowe preparaty” są 4 produkty (NCTF 135 HA, Neauvia Hydro Deluxe, mesohyal NCTC 109, Teosyal Redensity 1). Który zamienić na INFINI Premium Meso M 532?
- Wszystkie 4 → tylko INFINI: Slajd pokaże jeden preparat, duże zdjęcie
- NCTF 135 HA (Filorga)
- Teosyal Redensity 1
- Dodaj jako 5. produkt

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

**Claude shared: MEZOTERAPIA_IGLOWA_premium.pptx, MEZOTERAPIA_IGLOWA_premium.pdf**

Na slajdzie „Przykładowe preparaty” w miejscu mesoestetic mesohyal NCTC 109 jest teraz INFINI Premium Meso M 532. Podpis to „INFINI / Premium Meso M 532”, a pozostałe trzy preparaty zostały bez zmian.

Zdjęcie pobrałem w pełnej rozdzielczości ze strony produktu na estetik.pl. Obciąłem tylko puste białe tło, żeby fiolka i pudełko były w karcie tej samej wielkości co sąsiednie produkty. Zaktualizowałem oba pliki: MEZOTERAPIA_IGLOWA_premium.pptx i MEZOTERAPIA_IGLOWA_premium.pdf.

## Human

podpinam folder. Każdą prezkę zapisujesz jako PPTX w dedykowanym jej folderze w tego obrębie. 

Od marceliny:
Wolumetria jest niedokończona , czy twój mądry robot umie też ją dokończyć na podstawie pubmed i dodać ładne rysunki?
To chce żeby było w wolumetrii przy temacie wolumetrii skroni

[attachment: Unknown-6.jpg]

## Assistant

Najpierw zaglądam do podpiętego folderu i szukam prezentacji o wolumetrii.

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used WebFetch]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

**Claude created `svgs.js`**

```javascript
// Schematic illustrations for the volumetry deck -> PNG (labels are added natively in PPTX via numbered markers)
const sharp = require("sharp");
const LINE = "#B9A9A6", FILL = "#F7F2F0", GOLD = "#C6A15B", INK = "#2B1619", WINE = "#8E1B2C", VEIN = "#6C6A9E", MUTED = "#7B6B6E";

const marker = (x, y, n, col = INK) => `<circle cx="${x}" cy="${y}" r="13" fill="${col}"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-family="DejaVu Serif, serif" font-size="15" fill="#FFFFFF">${n}</text>`;
const svgWrap = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * 3}" height="${h * 3}">${body}</svg>`;
const render = (name, svg) => sharp(Buffer.from(svg)).png().toFile(name);

// ---------- faces ----------
const youngFace = "M150 30 C210 30 252 72 252 140 C252 192 244 228 224 266 C204 308 180 344 150 350 C120 344 96 308 76 266 C56 228 48 192 48 140 C48 72 90 30 150 30 Z";
const oldFace = "M150 34 C208 34 248 74 248 140 C248 184 246 214 244 248 C242 292 226 330 194 344 C176 352 162 356 150 356 C138 356 124 352 106 344 C74 330 58 292 56 248 C54 214 52 184 52 140 C52 74 92 34 150 34 Z";
const features = (aged) => `
  <g fill="none" stroke="${LINE}" stroke-width="2.5" stroke-linecap="round">
    <path d="M92 128 C104 120 120 120 132 126"/><path d="M168 126 C180 120 196 120 208 128"/>
    <path d="M98 150 C108 143 122 143 130 150 C122 156 108 156 98 150 Z"/><path d="M170 150 C178 143 192 143 202 150 C192 156 178 156 170 150 Z"/>
    <path d="M150 158 L146 206 C148 212 152 212 156 210"/>
    <path d="M124 248 C138 ${aged ? 252 : 256} 162 ${aged ? 252 : 256} 176 248"/>
    ${aged ? `<path d="M132 196 C120 214 114 230 116 246"/><path d="M168 196 C180 214 186 230 184 246"/>
    <path d="M118 256 C112 274 108 292 112 310"/><path d="M182 256 C188 274 192 292 188 310"/>
    <path d="M98 160 C104 168 116 172 128 170"/><path d="M202 160 C196 168 184 172 172 170"/>` : ""}
  </g>`;

const triangle = svgWrap(640, 380, `
  <g transform="translate(10,10)">
    <path d="${youngFace}" fill="${FILL}" stroke="${LINE}" stroke-width="3"/>${features(false)}
    <path d="M58 172 L242 172 L150 336 Z" fill="${GOLD}" fill-opacity="0.16" stroke="${GOLD}" stroke-width="3.5" stroke-linejoin="round"/>
  </g>
  <g fill="none" stroke="${GOLD}" stroke-width="3" stroke-linecap="round"><path d="M300 190 L336 190"/><path d="M326 180 L338 190 L326 200"/></g>
  <g transform="translate(330,10)">
    <path d="${oldFace}" fill="${FILL}" stroke="${LINE}" stroke-width="3"/>${features(true)}
    <path d="M72 318 L228 318 L150 150 Z" fill="${GOLD}" fill-opacity="0.16" stroke="${GOLD}" stroke-width="3.5" stroke-linejoin="round"/>
  </g>`);

const facemap = svgWrap(300, 380, `
  <path d="${youngFace}" fill="${FILL}" stroke="${LINE}" stroke-width="3"/>${features(false)}
  <g fill="${GOLD}" fill-opacity="0.34">
    <ellipse cx="62" cy="112" rx="14" ry="30"/><ellipse cx="238" cy="112" rx="14" ry="30"/>
    <ellipse cx="72" cy="182" rx="22" ry="12" transform="rotate(-12 72 182)"/><ellipse cx="228" cy="182" rx="22" ry="12" transform="rotate(12 228 182)"/>
    <ellipse cx="104" cy="200" rx="20" ry="16"/><ellipse cx="196" cy="200" rx="20" ry="16"/>
    <ellipse cx="150" cy="330" rx="26" ry="15"/>
    <ellipse cx="80" cy="282" rx="12" ry="22" transform="rotate(30 80 282)"/><ellipse cx="220" cy="282" rx="12" ry="22" transform="rotate(-30 220 282)"/>
  </g>
  ${marker(238, 112, 1)}${marker(228, 182, 2)}${marker(196, 200, 3)}${marker(150, 330, 4)}${marker(220, 282, 5)}`);

// half-face (patient's left) with mid-cheek safety lines and facial artery
const cheek = svgWrap(300, 380, `
  <path d="${youngFace}" fill="${FILL}" stroke="${LINE}" stroke-width="3"/>${features(false)}
  <path d="M150 168 L170 168 C196 166 236 160 250 150 L252 196 C240 196 214 198 196 204 C186 196 176 186 170 176 Z" fill="${GOLD}" fill-opacity="0.32"/>
  <path d="M164 176 C176 196 190 214 206 226" fill="none" stroke="${MUTED}" stroke-width="2.5" stroke-dasharray="6 5"/>
  <path d="M190 204 C214 198 236 196 252 196" fill="none" stroke="${MUTED}" stroke-width="2.5" stroke-dasharray="6 5"/>
  <path d="M220 300 C214 280 204 262 192 246 C182 232 172 222 166 212 C160 200 158 190 158 184" fill="none" stroke="${WINE}" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="176" cy="182" r="5.5" fill="${WINE}"/>
  ${marker(228, 176, 1, GOLD)}${marker(214, 228, 2, MUTED)}${marker(232, 296, 3, WINE)}${marker(184, 168, 4, WINE)}`);

// ---------- mandible ----------
const mandibleFront = svgWrap(320, 260, `
  <path d="M40 40 C40 120 62 180 104 214 C124 230 138 236 160 236 C182 236 196 230 216 214 C258 180 280 120 280 40 L250 40 C250 110 232 160 200 186 C186 196 174 200 160 200 C146 200 134 196 120 186 C88 160 70 110 70 40 Z" fill="${FILL}" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
  <g stroke="${MUTED}" stroke-width="1.5" stroke-dasharray="5 5"><path d="M103 20 L103 250"/><path d="M217 20 L217 250"/></g>
  <circle cx="103" cy="166" r="18" fill="${WINE}" fill-opacity="0.18"/><circle cx="217" cy="166" r="18" fill="${WINE}" fill-opacity="0.18"/>
  <circle cx="103" cy="166" r="5" fill="${WINE}"/><circle cx="217" cy="166" r="5" fill="${WINE}"/>
  <path d="M132 168 C140 160 180 160 188 168 L184 200 C170 206 150 206 136 200 Z" fill="${MUTED}" fill-opacity="0.15"/>
  <circle cx="160" cy="222" r="9" fill="${GOLD}"/>
  ${marker(160, 248, 1, GOLD)}${marker(240, 166, 2, WINE)}${marker(160, 150, 3, MUTED)}`);

function mandibleLat(r) {
  // r = gonial corner radius
  return `M58 120 L232 128 C236 104 240 78 248 56 C256 70 264 82 274 86 C284 78 294 62 306 58 C318 62 316 76 308 86 C302 130 300 ${226 - r} 298 ${226 - r * 0.2}
  C296 ${232 + r * 0.1} ${296 - r} 240 ${282 - r} 240 C262 240 248 236 234 232 C220 238 204 242 184 242 L96 244 C76 244 64 234 60 218 C56 196 54 160 58 120 Z`;
}
const jaw = svgWrap(380, 300, `
  <path d="${mandibleLat(22)}" fill="${FILL}" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M244 96 L300 96 L296 228 C286 236 262 238 240 232 Z" fill="${WINE}" fill-opacity="0.10" stroke="${WINE}" stroke-opacity="0.35" stroke-width="1.5"/>
  <path d="M312 90 C334 110 340 170 326 220 L304 222 C306 170 308 120 312 90 Z" fill="${VEIN}" fill-opacity="0.16"/>
  <path d="M226 290 C228 270 232 252 234 236 C236 222 230 206 218 190 C204 172 186 160 168 150" fill="none" stroke="${WINE}" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="290" cy="226" r="8" fill="${GOLD}"/>
  ${marker(290, 262, 1, GOLD)}${marker(206, 262, 2, WINE)}${marker(270, 140, 3, INK)}${marker(346, 154, 4, VEIN)}`);
const jawTypes = svgWrap(660, 280, `
  <g transform="translate(0,0)"><path d="${mandibleLat(46)}" fill="${FILL}" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/></g>
  <g transform="translate(330,0)"><path d="${mandibleLat(6)}" fill="${FILL}" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/></g>`);

// ---------- temple side view ----------
const temple = svgWrap(420, 320, `
  <path d="M20 300 C30 180 70 70 170 36 C250 12 340 24 400 70 L400 300 Z" fill="${FILL}" stroke="none"/>
  <path d="M40 300 C48 200 82 100 170 58" fill="none" stroke="${LINE}" stroke-width="2"/>
  <path d="M330 36 C300 80 300 140 320 190" fill="none" stroke="${LINE}" stroke-width="2.5" stroke-dasharray="2 6" stroke-linecap="round"/>
  <path d="M96 150 C80 170 74 200 82 228 C88 244 100 252 112 254" fill="none" stroke="${LINE}" stroke-width="7" stroke-linecap="round"/>
  <path d="M100 140 C120 100 170 74 240 64" fill="none" stroke="${MUTED}" stroke-width="2.5" stroke-dasharray="7 5"/>
  <path d="M112 254 C160 252 250 250 330 248" fill="none" stroke="${LINE}" stroke-width="12" stroke-linecap="round"/>
  <path d="M352 210 C376 200 398 222 396 254 C394 290 372 300 356 290 C346 282 346 262 352 250 C344 242 342 222 352 210 Z" fill="${FILL}" stroke="${LINE}" stroke-width="3"/>
  <path d="M220 236 C214 214 222 196 236 180" fill="none" stroke="${GOLD}" stroke-width="2" stroke-dasharray="3 4"/>
  <path d="M206 272 C214 250 214 238 222 222 C228 210 224 196 232 182" fill="none" stroke="${MUTED}" stroke-width="2.5" stroke-dasharray="1 5" stroke-linecap="round"/>
  <path d="M332 290 C330 250 326 210 312 170 C298 132 266 104 220 92 C190 86 160 92 140 102" fill="none" stroke="${WINE}" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="200" cy="170" rx="70" ry="54" fill="${GOLD}" fill-opacity="0.18"/>
  <circle cx="132" cy="122" r="7" fill="${GOLD}"/>
  <circle cx="290" cy="247" r="7" fill="${INK}"/>
  ${marker(150, 104, 1, GOLD)}${marker(290, 222, 2, INK)}${marker(228, 270, 3, MUTED)}${marker(316, 196, 4, WINE)}${marker(206, 52, 5, MUTED)}${marker(74, 192, 6, MUTED)}`);

(async () => {
  await Promise.all([
    render("triangle.png", triangle), render("facemap.png", facemap), render("cheek.png", cheek),
    render("chin.png", mandibleFront), render("jaw.png", jaw), render("jawtypes.png", jawTypes), render("temple.png", temple),
  ]);
  console.log("ok");
})();

```

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

**Claude created `body.js`**

```javascript

HEX.ok = "2E6B4F"; HEX.bad = "A8432A"; HEX.badBg = "F6E3DE"; HEX.tint = "F6EBD6";
const I = {};
const ic = async (n, c) => (I[n + c] ??= await icon(n, c));
const img = (slide, path, x, y, w, h, alt) => slide.addImage({ path, x, y, w, h, objectName: nm("rycina"), altText: alt });
/** fit image of size (iw, ih) into box, centered */
const fit = (slide, path, iw, ih, bx, by, bw, bh, alt) => {
  const sc = Math.min(bw / iw, bh / ih), w = iw * sc, h = ih * sc;
  img(slide, path, bx + (bw - w) / 2, by + (bh - h) / 2, w, h, alt);
};
const numDot = (slide, x, y, n, fill = S.ground, size = 0.34, fs = 12) => {
  slide.addShape(pres.shapes.OVAL, { x, y, w: size, h: size, fill: { color: fill }, line: { type: "none" }, objectName: nm("numer") });
  text(slide, String(n), { x, y, w: size, h: size, fontFace: "Cambria", fontSize: fs, color: S.white, align: "center", valign: "middle" });
};
const src = (slide, t) => text(slide, t, { x: M, y: 6.62, w: W - 2 * M - 0.8, h: 0.28, fontSize: 9.5, italic: true, color: S.muted });
/** legend rows: [color, n, title, desc] */
const legend = (slide, x, y, w, rows, rowH = 0.72) => rows.forEach(([col, n, t, d], i) => {
  const yy = y + i * rowH;
  numDot(slide, x, yy + 0.02, n, col);
  text(slide, t, { x: x + 0.5, y: yy - 0.02, w: w - 0.5, h: 0.3, fontSize: 14, bold: true, color: S.ink });
  if (d) text(slide, d, { x: x + 0.5, y: yy + 0.27, w: w - 0.5, h: rowH - 0.3, fontSize: 12, color: S.muted });
});
const bullets = (slide, items, o) => text(slide, items.map((t, k) => ({ text: t, options: { bullet: { indent: 16 }, breakLine: k < items.length - 1, paraSpaceAfter: 9 } })), { fontSize: 15, color: S.ink, ...o });

(async () => {
  // ================= 1. COVER =================
  pres.addSection({ title: "Wstęp" });
  let s = pres.addSlide({ masterName: "Ciemny", sectionTitle: "Wstęp" });
  s.addImage({ path: "cover.jpg", x: W - 6.6, y: 0, w: 6.6, h: 7.5, objectName: "zdjecie-okladka", altText: "Kwiaty eustomy na otwartej książce" });
  text(s, "MEDYCYNA ESTETYCZNA", { x: M + 0.1, y: 1.55, w: 5.6, h: 0.3, fontSize: 12, bold: true, color: S.gold, charSpacing: 4 });
  text(s, "Wolumetria", { x: M + 0.1, y: 2.0, w: 5.8, h: 1.2, fontFace: "Cambria", fontSize: 58, color: S.white });
  text(s, "kwas hialuronowy: anatomia, technika, bezpieczeństwo", { x: M + 0.1, y: 3.35, w: 5.6, h: 0.9, fontFace: "Cambria", italic: true, fontSize: 22, color: S.gold });
  text(s, "lek. dent. Marcelina Kalita", { x: M + 0.1, y: 5.85, w: 5.6, h: 0.35, fontSize: 16, color: S.white });
  text(s, "@dr.m.kalita", { x: M + 0.1, y: 6.22, w: 5.6, h: 0.3, fontSize: 12, color: S.gold, charSpacing: 1 });

  function divider(num, title, sec, items, image) {
    const d = pres.addSlide({ masterName: "Ciemny", sectionTitle: sec });
    text(d, num, { x: M + 0.1, y: 1.0, w: 3, h: 1.4, fontFace: "Cambria", fontSize: 96, color: S.gold });
    text(d, title, { x: M + 0.1, y: 2.55, w: 7.4, h: 1.5, fontFace: "Cambria", fontSize: 44, color: S.white, valign: "top" });
    items.forEach((t, i) => {
      const y = 4.35 + i * 0.42;
      text(d, (image ? `${i + 1}   ` : "—   ") + t, { x: M + 0.1, y, w: 7, h: 0.36, fontSize: 16, color: "D9CCC9" });
    });
    if (image) {
      card(d, 8.75, 0.75, 3.98, 6.0, { fill: S.blush, noLine: true, r: 0.2, name: "plansza" });
      fit(d, image[0], image[1], image[2], 8.95, 0.95, 3.58, 5.6, image[3]);
    }
    return d;
  }

  // ================= 2. DIVIDER 01 =================
  pres.addSection({ title: "Starzenie" });
  divider("01", "Dlaczego twarz traci objętość", "Starzenie", ["kości: resorpcja w określonych miejscach", "tłuszcz: deflacja i opadanie", "trójkąt młodości"]);

  // ================= 3. KOŚCI =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Starzenie" });
  eyebrowTitle(s, "01 · STARZENIE", "Kości: gdzie zachodzi resorpcja");
  card(s, M, 1.85, 4.9, 4.65, { fill: S.white });
  fit(s, "skull.png", 594, 596, M + 0.2, 1.95, 4.5, 4.45, "Czaszka ze strzałkami pokazującymi kierunki resorpcji kości twarzy");
  const bone = [
    ["Oczodół", "Poszerza się. Najbardziej cofa się brzeg górno-przyśrodkowy i dolno-boczny; dolno-boczny zmienia się wcześniej, już w średnim wieku."],
    ["Szczęka i otwór gruszkowaty", "Środkowe piętro twarzy cofa się także u osób z pełnym uzębieniem."],
    ["Żuchwa", "Resorpcja w okolicy przedżuchwowej (prejowl) pogłębia linię żuchwy."],
  ];
  bone.forEach(([h, d], i) => {
    const y = 1.85 + i * 1.6;
    card(s, 5.85, y, W - M - 5.85, 1.45);
    numDot(s, 6.15, y + 0.3, i + 1, S.wine);
    text(s, h, { x: 6.7, y: y + 0.24, w: 5.8, h: 0.4, fontFace: "Cambria", fontSize: 20, color: S.ink });
    text(s, d, { x: 6.7, y: y + 0.66, w: 5.75, h: 0.7, fontSize: 13.5, color: S.muted });
  });
  src(s, "Mendelson B, Wong CH. Aesthetic Plast Surg 2012;36:753–760");

  // ================= 4. ŁAŃCUCH =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Starzenie" });
  eyebrowTitle(s, "01 · STARZENIE", "Od kości do bruzdy: łańcuch przyczyn");
  const chain = [
    ["Resorpcja kości", "oczodół, szczęka, żuchwa"],
    ["Mniej podparcia", "tkanki miękkie tracą rusztowanie"],
    ["Deflacja głębokiego tłuszczu", "głębokie przedziały tracą objętość"],
    ["Opadanie tłuszczu powierzchownego", "powierzchowne przedziały się obsuwają"],
    ["Cienie i bruzdy", "utrata konturu, zmęczony wygląd"],
  ];
  const cw = 2.15, cg = (W - 2 * M - 5 * cw) / 4;
  for (let i = 0; i < 5; i++) {
    const x = M + i * (cw + cg), dark = i === 4;
    card(s, x, 2.3, cw, 2.6, dark ? { fill: S.ground, noLine: true } : { fill: i % 2 ? S.blush : S.white, noLine: i % 2 === 1 });
    text(s, "0" + (i + 1), { x: x + 0.25, y: 2.5, w: 1, h: 0.5, fontFace: "Cambria", fontSize: 22, color: S.gold });
    text(s, chain[i][0], { x: x + 0.25, y: 3.05, w: cw - 0.45, h: 0.95, fontFace: "Cambria", fontSize: 17, color: dark ? S.white : S.ink });
    text(s, chain[i][1], { x: x + 0.25, y: 4.0, w: cw - 0.45, h: 0.75, fontSize: 12.5, color: dark ? "D9CCC9" : S.muted });
    if (i < 4) s.addImage({ data: await ic("LuArrowRight", HEX.gold), x: x + cw + cg / 2 - 0.13, y: 3.47, w: 0.26, h: 0.26, objectName: nm("strzalka") });
  }
  card(s, M, 5.3, W - 2 * M, 1.05, { fill: S.blush, noLine: true });
  s.addImage({ data: await ic("LuLightbulb", HEX.goldInk), x: M + 0.3, y: 5.6, w: 0.42, h: 0.42, objectName: "ikona-wniosek" });
  text(s, "Wniosek dla wolumetrii: najpierw odbudowujesz rusztowanie (kość, głęboki tłuszcz), dopiero potem pracujesz płytko.", { x: M + 0.95, y: 5.3, w: W - 2 * M - 1.2, h: 1.05, fontSize: 15, color: S.ink, valign: "middle" });
  src(s, "Rohrich RJ, Pessa JE. Plast Reconstr Surg 2007;119:2219–2227 · Wu GT i wsp. Facial Plast Surg Clin North Am 2022;30:301–308");

  // ================= 5. TRÓJKĄT =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Starzenie" });
  eyebrowTitle(s, "01 · STARZENIE", "Trójkąt młodości się odwraca");
  card(s, M, 1.85, 7.4, 4.65, { fill: S.blush, noLine: true, name: "plansza" });
  fit(s, "triangle.png", 1920, 1140, M + 0.3, 2.0, 6.8, 4.1, "Schemat: trójkąt młodości w młodej twarzy i odwrócony trójkąt w starzejącej się twarzy");
  text(s, "młoda twarz", { x: M + 0.3, y: 6.05, w: 3.2, h: 0.3, fontSize: 12, color: S.muted, align: "center" });
  text(s, "twarz starzejąca się", { x: M + 3.9, y: 6.05, w: 3.2, h: 0.3, fontSize: 12, color: S.muted, align: "center" });
  [["Młodość", "Szeroka linia kości jarzmowych, wąska broda: trójkąt ma podstawę u góry, wierzchołek przy brodzie."],
   ["Starzenie", "Środkowe piętro traci objętość, ciężar przesuwa się w dół. Podstawa trójkąta ląduje przy linii żuchwy."],
   ["Cel wolumetrii", "Przywrócić podstawę trójkąta u góry: odbudować łuki jarzmowe i policzki, zamiast wypełniać bruzdy."]].forEach(([h, d], i) => {
    const y = 1.85 + i * 1.6, x = 8.35;
    card(s, x, y, W - M - x, 1.45, i === 2 ? { fill: S.ground, noLine: true } : {});
    text(s, h, { x: x + 0.3, y: y + 0.2, w: 4, h: 0.4, fontFace: "Cambria", fontSize: 19, color: i === 2 ? S.gold : S.ink });
    text(s, d, { x: x + 0.3, y: y + 0.62, w: W - M - x - 0.55, h: 0.75, fontSize: 12.5, color: i === 2 ? S.white : S.muted });
  });

  // ================= 6. CELE =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Starzenie" });
  eyebrowTitle(s, "01 · STARZENIE", "Wolumetria kwasem hialuronowym");
  const goals = [["LuSparkles", "Kamuflaż", "maskowanie objawów starzenia"], ["LuLayers", "Objętość", "dodanie objętości tam, gdzie jej ubyło"], ["LuBone", "Rusztowanie", "uzupełnienie braków kości i poduszeczek tłuszczowych"]];
  const gw = (W - 2 * M - 0.6) / 3;
  for (let i = 0; i < 3; i++) {
    const x = M + i * (gw + 0.3);
    card(s, x, 1.95, gw, 4.4, i === 2 ? { fill: S.ground, noLine: true } : {});
    s.addShape(pres.shapes.OVAL, { x: x + 0.4, y: 2.35, w: 0.8, h: 0.8, fill: { color: i === 2 ? S.white : S.ground }, line: { type: "none" }, objectName: nm("kolo") });
    s.addImage({ data: await ic(goals[i][0], i === 2 ? HEX.wine : HEX.gold), x: x + 0.6, y: 2.55, w: 0.4, h: 0.4, objectName: nm("ikona") });
    text(s, goals[i][1], { x: x + 0.4, y: 4.3, w: gw - 0.8, h: 0.6, fontFace: "Cambria", fontSize: 28, color: i === 2 ? S.white : S.ink });
    text(s, goals[i][2], { x: x + 0.4, y: 4.95, w: gw - 0.8, h: 1.0, fontSize: 15, color: i === 2 ? S.gold : S.muted });
  }

  // ================= 7. DIVIDER 02 =================
  pres.addSection({ title: "Preparaty i zasady" });
  divider("02", "Preparaty i zasady", "Preparaty i zasady", ["przegląd marek", "czym różnią się preparaty", "zasady podania"]);

  // ================= 8. PREPARATY =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Preparaty i zasady" });
  eyebrowTitle(s, "02 · PREPARATY", "Preparaty kwasu hialuronowego");
  const brands = [["TEOXANE", "Teosyal"], ["FILLMED", "Art Filler"], ["NEAUVIA", "Neauvia"], ["MERZ", "Belotero"], ["VIVACY", "Stylage"], ["GALDERMA", "Restylane"]];
  const bw = (W - 2 * M - 0.6) / 3, bh = 1.95;
  brands.forEach(([p, n], i) => {
    const x = M + (i % 3) * (bw + 0.3), y = 1.9 + Math.floor(i / 3) * (bh + 0.3);
    card(s, x, y, bw, bh);
    text(s, p, { x: x + 0.4, y: y + 0.45, w: bw - 0.8, h: 0.3, fontSize: 11, bold: true, color: S.goldInk, charSpacing: 3 });
    text(s, n, { x: x + 0.4, y: y + 0.85, w: bw - 0.8, h: 0.7, fontFace: "Cambria", fontSize: 30, color: S.ink });
  });
  text(s, "Każda marka ma linie o różnej twardości: dobierasz konkretny preparat do okolicy i głębokości, nie do logo.", { x: M, y: 6.2, w: W - 2 * M, h: 0.35, fontSize: 13, italic: true, color: S.muted });

  // ================= 9. RÓŻNICE =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Preparaty i zasady" });
  eyebrowTitle(s, "02 · PREPARATY", "Czym się różnią preparaty");
  const diffs = [
    ["Substancja sieciująca", "BDDE (najczęściej) lub PEG"],
    ["Stopień usieciowania", "wpływa na twardość żelu (G′)"],
    ["Czystość", "stopień oczyszczenia z resztek bakteryjnych"],
    ["Reologia", "G′: sprężystość i opór przed odkształceniem; kohezyjność: spójność żelu"],
    ["Dodatki", "np. lidokaina"],
  ];
  diffs.forEach(([h, d], i) => {
    const y = 1.9 + i * 0.92;
    numDot(s, M, y + 0.04, i + 1, S.ground);
    text(s, h, { x: M + 0.55, y, w: 6.6, h: 0.32, fontSize: 16, bold: true, color: S.ink });
    text(s, d, { x: M + 0.55, y: y + 0.33, w: 6.6, h: 0.5, fontSize: 13.5, color: S.muted });
  });
  {
    const x = 8.0, w = W - M - x, y0 = 1.85;
    card(s, x, y0, w, 4.65, { fill: S.blush, noLine: true });
    text(s, "DOBÓR WEDŁUG GŁĘBOKOŚCI", { x: x + 0.35, y: y0 + 0.3, w: w - 0.7, h: 0.3, fontSize: 11, bold: true, color: S.goldInk, charSpacing: 3 });
    const lv = [["Skóra, płytko", "niski G′: miękki, lepiej się integruje", "F3D9D3"], ["Tkanka podskórna", "średni G′", "F1C9A6"], ["Głęboki tłuszcz", "wyższy G′", "E2AC48"], ["Nadokostnowo", "wysoki G′: twardy, unosi tkanki", "8E1B2C"]];
    lv.forEach(([h, d, col], i) => {
      const y = y0 + 0.85 + i * 0.92;
      s.addShape(pres.shapes.RECTANGLE, { x: x + 0.35, y, w: 0.32, h: 0.82, fill: { color: col }, line: { type: "none" }, objectName: nm("skala") });
      text(s, h, { x: x + 0.85, y: y + 0.05, w: w - 1.1, h: 0.3, fontSize: 14, bold: true, color: S.ink });
      text(s, d, { x: x + 0.85, y: y + 0.36, w: w - 1.1, h: 0.4, fontSize: 12, color: S.muted });
    });
  }
  src(s, "Fundarò SP i wsp. Int J Mol Sci 2022;23:10518 · Wu GT i wsp. Facial Plast Surg Clin North Am 2022;30:301–308");

  // ================= 10. ZASADY =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Preparaty i zasady" });
  eyebrowTitle(s, "02 · ZASADY", "Zasady podania");
  const rules = [["LuArmchair", "Ocena w pozycji siedzącej"], ["LuArrowDown", "Od góry do dołu twarzy"], ["LuPenLine", "Rysujesz miejsca wkłucia"], ["LuShieldAlert", "Hialuronidaza ZAWSZE w gabinecie"]];
  for (let i = 0; i < 4; i++) {
    const y = 1.9 + i * 0.9, last = i === 3;
    s.addShape(pres.shapes.OVAL, { x: M, y, w: 0.6, h: 0.6, fill: { color: last ? S.wine : S.blush }, line: { type: "none" }, objectName: nm("kolo") });
    s.addImage({ data: await ic(rules[i][0], last ? "FFFFFF" : HEX.wine), x: M + 0.14, y: y + 0.14, w: 0.32, h: 0.32, objectName: nm("ikona") });
    text(s, rules[i][1], { x: M + 0.8, y, w: 5.6, h: 0.6, fontSize: 16, bold: last, color: last ? S.wine : S.ink, valign: "middle" });
  }
  card(s, M, 5.6, 6.0, 0.95, { fill: S.ground, noLine: true });
  text(s, "Zawsze zaczynasz od podania głębokiego.", { x: M + 0.3, y: 5.6, w: 5.5, h: 0.95, fontFace: "Cambria", fontSize: 19, color: S.gold, valign: "middle" });
  {
    const x = 7.0, w = W - M - x, top = 1.85;
    card(s, x, top, w, 4.7, { fill: S.blush, noLine: true, name: "plansza" });
    const layers = [["skóra", 0.4, HEX.skinDerm], ["tłuszcz powierzchowny", 0.85, HEX.skinSub], ["mięśnie i SMAS", 0.55, "D7A39C"], ["głębokie poduszeczki tłuszczowe", 0.85, "EFCB7A"], ["okostna i kość", 0.6, "DDD5CF"]];
    let y = top + 0.9;
    const ys = [];
    layers.forEach(([n, h, col], i) => {
      s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: col }, line: { type: "none" }, objectName: nm("warstwa") });
      text(s, n, { x: x + w - 3.0, y: y + h / 2 - 0.15, w: 2.8, h: 0.3, fontSize: 11, bold: true, color: S.ink, align: "right" });
      ys.push([y, h]); y += h;
    });
    // depots
    const d1y = ys[3][0] + ys[3][1] + 0.05, d2y = ys[1][0] + ys[1][1] / 2;
    s.addShape(pres.shapes.OVAL, { x: x + 0.8, y: d1y - 0.3, w: 0.75, h: 0.42, fill: { color: S.gold }, line: { type: "none" }, objectName: "depozyt-gleboki" });
    s.addShape(pres.shapes.OVAL, { x: x + 2.0, y: d2y - 0.12, w: 0.45, h: 0.24, fill: { color: S.gold, transparency: 20 }, line: { type: "none" }, objectName: "depozyt-plytki" });
    numDot(s, x + 1.0, d1y - 0.26, 1, S.ground, 0.34, 12);
    numDot(s, x + 2.05, d2y - 0.17, 2, S.ground, 0.34, 12);
    text(s, "1  głęboko: nadokostnowo lub do głębokich poduszeczek → statyka", { x: x + 0.3, y: top + 0.2, w: w - 0.5, h: 0.3, fontSize: 12.5, bold: true, color: S.ink });
    text(s, "2  płytko → statyka i dynamika", { x: x + 0.3, y: top + 0.5, w: w - 0.5, h: 0.3, fontSize: 12.5, bold: true, color: S.ink });
  }

  // ================= 11. DIVIDER 03 =================
  pres.addSection({ title: "Bezpieczeństwo" });
  divider("03", "Bezpieczeństwo", "Bezpieczeństwo", ["podział powikłań", "okluzja naczyniowa krok po kroku", "hialuronidaza: protokół HDPH"]);

  // ================= 12. POWIKŁANIA =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Bezpieczeństwo" });
  eyebrowTitle(s, "03 · BEZPIECZEŃSTWO", "Powikłania: dwa sposoby podziału");
  const hw = (W - 2 * M - 0.3) / 2;
  [["NACZYNIOWE", "Okluzja naczynia", "zator lub ucisk naczynia przez preparat; stan nagły", S.ground, S.white, S.gold],
   ["NIENACZYNIOWE", "Grudki, ziarniniaki, efekt Tyndalla", "efekt Tyndalla: niebieskawe prześwitywanie zbyt płytko podanego żelu", S.white, S.ink, S.goldInk]].forEach(([e, h, d, fill, tc, ec], i) => {
    const x = M + i * (hw + 0.3);
    card(s, x, 1.85, hw, 1.95, fill === S.white ? {} : { fill, noLine: true });
    text(s, e, { x: x + 0.4, y: 2.1, w: hw - 0.8, h: 0.3, fontSize: 11, bold: true, color: ec, charSpacing: 3 });
    text(s, h, { x: x + 0.4, y: 2.45, w: hw - 0.8, h: 0.5, fontFace: "Cambria", fontSize: 22, color: tc });
    text(s, d, { x: x + 0.4, y: 3.0, w: hw - 0.8, h: 0.6, fontSize: 13, color: fill === S.white ? S.muted : "D9CCC9" });
  });
  text(s, "WEDŁUG CZASU WYSTĄPIENIA", { x: M, y: 4.1, w: 6, h: 0.3, fontSize: 11, bold: true, color: S.goldInk, charSpacing: 3 });
  const tl = [["Wczesne", "do 14 dni", "siniak, obrzęk, okluzja naczyniowa, efekt Tyndalla", "F1D9D3"], ["Późne", "14 dni – 1 rok", "grudki i guzki zapalne, biofilm", "E6B8B1"], ["Opóźnione", "powyżej 1 roku", "ziarniniaki", "C98F8A"]];
  const tw = (W - 2 * M - 0.2) / 3;
  tl.forEach(([h, t, d, col], i) => {
    const x = M + i * (tw + 0.1);
    s.addShape(pres.shapes.RECTANGLE, { x, y: 4.5, w: tw, h: 0.16, fill: { color: col }, line: { type: "none" }, objectName: nm("os-czasu") });
    text(s, h, { x, y: 4.82, w: tw - 0.2, h: 0.4, fontFace: "Cambria", fontSize: 20, color: S.ink });
    text(s, t, { x, y: 5.22, w: tw - 0.2, h: 0.3, fontSize: 13, bold: true, color: S.wine });
    text(s, d, { x, y: 5.55, w: tw - 0.3, h: 0.8, fontSize: 13, color: S.muted });
  });
  src(s, "Podział czasowy wg Rohricha (wczesne <14 dni, późne 14 dni–1 rok, opóźnione >1 rok) · Hong GW i wsp. Diagnostics 2024;14:1640");

  // ================= 13. OKLUZJA =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Bezpieczeństwo" });
  eyebrowTitle(s, "03 · BEZPIECZEŃSTWO", "Okluzja naczyniowa: jak ją rozpoznać");
  const phases = [
    ["Ból", "natychmiast", "nieproporcjonalny do zabiegu; znieczulenie może go zamaskować", "8E1B2C"],
    ["Blanszowanie", "natychmiast", "zblednięcie skóry, czasem przemijające", "F4F0EE"],
    ["Livedo reticularis", "minuty – godziny", "siateczkowate, sino-czerwone przebarwienie", "A0587A"],
    ["Faza sino-szara", "godziny", "utrzymujące się niedotlenienie", "6E7B8E"],
    ["Pęcherze, martwica", "po 1–2 dniach", "krosty, pęcherze, a w końcu złuszczenie tkanki", "3A2326"],
  ];
  const pw = (W - 2 * M - 4 * 0.2) / 5;
  phases.forEach(([h, t, d, col], i) => {
    const x = M + i * (pw + 0.2);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.9, w: pw, h: 1.0, rectRadius: 0.14, fill: { color: col }, line: i === 1 ? { color: HEX.line, width: 1 } : { type: "none" }, objectName: nm("faza") });
    text(s, "0" + (i + 1), { x: x + 0.2, y: 2.1, w: 1, h: 0.6, fontFace: "Cambria", fontSize: 26, color: i === 1 ? S.goldInk : S.white });
    text(s, h, { x, y: 3.1, w: pw - 0.1, h: 0.65, fontFace: "Cambria", fontSize: 17, color: S.ink });
    text(s, t, { x, y: 3.75, w: pw - 0.1, h: 0.3, fontSize: 12.5, bold: true, color: S.wine });
    text(s, d, { x, y: 4.1, w: pw - 0.1, h: 1.0, fontSize: 12.5, color: S.muted });
  });
  card(s, M, 5.35, W - 2 * M, 1.1, { fill: S.ground, noLine: true });
  s.addImage({ data: await ic("LuTimer", HEX.gold), x: M + 0.35, y: 5.67, w: 0.46, h: 0.46, objectName: "ikona-crt" });
  text(s, [{ text: "Czas powrotu kapilarnego > 3 s", options: { bold: true, color: S.gold } }, { text: "  to sygnał niedokrwienia. Przerwij podanie i działaj od razu.", options: { color: S.white } }],
    { x: M + 1.05, y: 5.35, w: W - 2 * M - 1.3, h: 1.1, fontSize: 16, valign: "middle" });
  src(s, "DeLorenzi C. Aesthet Surg J 2014;34:584–600 · J Clin Aesthet Dermatol 2020;13(1):E53–E58");

  // ================= 14. HDPH =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Bezpieczeństwo" });
  eyebrowTitle(s, "03 · BEZPIECZEŃSTWO", "Hialuronidaza: protokół HDPH (DeLorenzi)");
  {
    const x = M, w = 4.6;
    card(s, x, 1.85, w, 4.65, { fill: S.ground, noLine: true });
    text(s, "DAWKOWANIE", { x: x + 0.4, y: 2.1, w: w - 0.8, h: 0.3, fontSize: 11, bold: true, color: S.gold, charSpacing: 3 });
    [["500 j.", "jedna okolica (dawka standardowa)"], ["1000 j./h", "dwie okolice"], ["1500 j./h", "trzy okolice"], ["× okolice", "warga, nos i czoło liczysz jako osobne okolice (mnożniki)"]].forEach(([big, d], i) => {
      const y = 2.55 + i * 0.95;
      text(s, big, { x: x + 0.4, y, w: w - 0.8, h: 0.5, fontFace: "Cambria", fontSize: 26, color: S.white });
      text(s, d, { x: x + 0.4, y: y + 0.5, w: w - 0.8, h: 0.35, fontSize: 12, color: "D9CCC9" });
    });
  }
  const proto = [
    ["LuRepeat", "Co 60–90 minut", "powtarzasz podanie, aż kolor skóry i czas powrotu kapilarnego wrócą do normy"],
    ["LuHand", "Masaż", "przepycha żel do cieńszych tętniczek i zwiększa jego kontakt z enzymem"],
    ["LuClock", "W ciągu 72 h", "od początku objawów kończysz leczenie, wtedy szansa na pełne ustąpienie jest największa"],
    ["LuUserCheck", "Obserwacja w gabinecie", "do poprawy powrotu kapilarnego, zwykle 3 sesje w ciągu ok. 3 godzin"],
    ["LuBan", "Nitrogliceryna dopiero w 2.–3. dobie", "po rozpuszczeniu żelu; wcześniej rozszerzone naczynia mogą przesunąć zator w stronę oczodołu"],
  ];
  for (let i = 0; i < proto.length; i++) {
    const y = 1.9 + i * 0.93, x = 5.55;
    s.addShape(pres.shapes.OVAL, { x, y, w: 0.56, h: 0.56, fill: { color: i === 4 ? HEX.badBg : S.blush }, line: { type: "none" }, objectName: nm("kolo") });
    s.addImage({ data: await ic(proto[i][0], i === 4 ? HEX.bad : HEX.wine), x: x + 0.13, y: y + 0.13, w: 0.3, h: 0.3, objectName: nm("ikona") });
    text(s, proto[i][1], { x: x + 0.75, y: y - 0.02, w: W - M - x - 0.75, h: 0.3, fontSize: 15, bold: true, color: i === 4 ? S.wine : S.ink });
    text(s, proto[i][2], { x: x + 0.75, y: y + 0.28, w: W - M - x - 0.75, h: 0.55, fontSize: 12.5, color: S.muted });
  }
  src(s, "DeLorenzi C. New High Dose Pulsed Hyaluronidase Protocol. Aesthet Surg J 2017;37(7):814–825");

  // ================= 15. DIVIDER 04 =================
  pres.addSection({ title: "Okolice" });
  divider("04", "Okolice zabiegowe", "Okolice", ["łuki jarzmowe", "policzki", "broda", "kąt żuchwy", "skronie"], ["facemap.png", 900, 1140, "Mapa twarzy z zaznaczonymi okolicami zabiegowymi"]);

  // ================= 16. ŁUKI =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Okolice" });
  eyebrowTitle(s, "04 · OKOLICE · 1", "Łuki jarzmowe");
  bullets(s, ["jedna z najczęściej wykonywanych okolic wolumetrycznych, szczególnie u młodych kobiet", "przywrócenie trójkąta młodości u kobiet", "redukcja drobnych zmarszczek przy uśmiechu (tych, które nie wynikają z pracy m. okrężnego oka)", "malar bags: najpierw próba masowania"],
    { x: M, y: 1.95, w: 6.4, h: 3.6, fontSize: 16 });
  card(s, 7.35, 1.85, W - M - 7.35, 4.65, { fill: S.white });
  fit(s, "profile.png", 669, 579, 7.5, 2.0, W - M - 7.65, 4.35, "Profil kobiety z zaznaczonymi punktami podania w okolicy łuku jarzmowego");

  // ================= 17. POLICZKI =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Okolice" });
  eyebrowTitle(s, "04 · OKOLICE · 2", "Policzki");
  bullets(s, ["jedna z najczęściej wykonywanych okolic wolumetrycznych, szczególnie u starszych kobiet albo przy „ozempic face”", "zawsze najpierw podanie głębokie, ewentualnie później powierzchowne"], { x: M, y: 1.95, w: 5.6, h: 1.9, fontSize: 16 });
  legend(s, M, 4.0, 5.6, [
    [S.gold, 1, "Strefa względnie bezpieczna", "bocznie od linii środkowej policzka i powyżej linii jarzmowej"],
    [S.muted, 2, "Linie bezpieczeństwa", "środkowa linia policzka i linia jarzmowa"],
    [S.wine, 3, "Tętnica twarzowa", "biegnie przyśrodkowo, w stronę skrzydełka nosa"],
  ], 0.78);
  card(s, 6.6, 1.85, W - M - 6.6, 4.65, { fill: S.blush, noLine: true, name: "plansza" });
  fit(s, "cheek.png", 900, 1140, 6.8, 2.0, W - M - 7.0, 4.35, "Schemat twarzy: strefa bezpieczna policzka, linie bezpieczeństwa i przebieg tętnicy twarzowej");
  text(s, "4  otwór podoczodołowy", { x: 6.85, y: 6.1, w: 3, h: 0.3, fontSize: 11, color: S.muted });
  src(s, "Tailored injection techniques in the mid- and lower face using a multilayering approach. EMJ Dermatol 2021");

  // ================= 18. BRODA =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Okolice" });
  eyebrowTitle(s, "04 · OKOLICE · 3", "Broda");
  bullets(s, ["brodę oceniasz z profilu", "zawsze wcześniej toksyna botulinowa: m. bródkowy może przemieścić preparat", "maskowanie wad ortodontycznych i ortognatycznych", "najczęściej w największej wypukłości brody (pogonion)"], { x: M, y: 1.95, w: 5.6, h: 2.6, fontSize: 16 });
  legend(s, M, 4.65, 5.6, [
    [S.gold, 1, "Pogonion", "najbardziej wysunięty punkt brody"],
    [S.wine, 2, "Otwór bródkowy: strefa ryzyka", "w linii środkowej źrenicy, okolica 2. przedtrzonowca"],
  ], 0.8);
  card(s, 6.6, 1.85, W - M - 6.6, 4.65, { fill: S.blush, noLine: true, name: "plansza" });
  fit(s, "chin.png", 900, 1140, 6.8, 2.0, W - M - 7.0, 4.35, "Schemat twarzy: pogonion, otwory bródkowe w linii źrenicy, okolica mięśnia bródkowego");
  text(s, "3  m. bródkowy", { x: 6.85, y: 6.1, w: 3, h: 0.3, fontSize: 11, color: S.muted });
  src(s, "Alcantara i wsp. Cureus 2025 · przebieg naczyń i otworu bródkowego wg przeglądów anatomii brody");

  // ================= 19. KĄT ŻUCHWY =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Okolice" });
  eyebrowTitle(s, "04 · OKOLICE · 4", "Kąt żuchwy");
  card(s, M, 1.85, 6.6, 4.65, { fill: S.blush, noLine: true, name: "plansza" });
  fit(s, "jaw.png", 1140, 900, M + 0.2, 1.95, 6.2, 4.45, "Schemat żuchwy z boku: kąt żuchwy, tętnica twarzowa, mięsień żwacz, ślinianka przyuszna");
  legend(s, 7.55, 1.95, W - M - 7.55, [
    [S.gold, 1, "Kąt żuchwy (gonion)", "podanie nadokostnowe"],
    [S.wine, 2, "Tętnica twarzowa", "przechodzi przez brzeg żuchwy tuż przed m. żwaczem"],
    [S.ground, 3, "Mięsień żwacz", null],
    [HEX.vein, 4, "Ślinianka przyuszna", "za gałęzią żuchwy"],
  ], 0.68);
  [["jaw_f.png", "Kobiety", "kąt bardziej zaokrąglony"], ["jaw_m.png", "Mężczyźni", "kąt ostry, wyraźnie zarysowany"]].forEach(([f, h, d], i) => {
    const x = 7.55 + i * 2.65, y = 4.75, w = 2.5;
    card(s, x, y, w, 1.75);
    fit(s, f, 990, 840, x + 0.15, y + 0.1, w - 0.3, 1.0, `Zarys żuchwy: ${h.toLowerCase()}`);
    text(s, h, { x: x + 0.2, y: y + 1.1, w: w - 0.3, h: 0.3, fontSize: 13, bold: true, color: S.ink });
    text(s, d, { x: x + 0.2, y: y + 1.38, w: w - 0.3, h: 0.3, fontSize: 11, color: S.muted });
  });
  src(s, "Alcantara i wsp. Cureus 2025 · przegląd technik linii żuchwy");

  // ================= 20. SKRONIE: WPROWADZENIE =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Okolice" });
  eyebrowTitle(s, "04 · OKOLICE · 5", "Skronie");
  text(s, "Starzenie skroni widać jako", { x: M, y: 1.9, w: 6, h: 0.35, fontSize: 11, bold: true, color: S.goldInk, charSpacing: 3 });
  bullets(s, ["utratę objętości (zapadnięcie dołu skroniowego)", "widoczną linię skroniową", "widoczne naczynia skroniowe", "uwydatniony boczny brzeg oczodołu i górny brzeg łuku jarzmowego"], { x: M, y: 2.35, w: 6.0, h: 2.3, fontSize: 16 });
  card(s, M, 4.85, 6.0, 1.65, { fill: S.blush, noLine: true });
  text(s, "Efekt na całą twarz", { x: M + 0.35, y: 5.05, w: 5.3, h: 0.35, fontFace: "Cambria", fontSize: 19, color: S.ink });
  text(s, "Wolumetria skroni poprawia też brew, boczny brzeg oczodołu i środkowe piętro twarzy.", { x: M + 0.35, y: 5.45, w: 5.3, h: 0.9, fontSize: 13.5, color: S.muted });
  {
    const x = 7.0, w = W - M - x;
    card(s, x, 1.85, w, 4.65, { fill: S.ground, noLine: true });
    text(s, "DWIE DROGI", { x: x + 0.4, y: 2.15, w: w - 0.8, h: 0.3, fontSize: 11, bold: true, color: S.gold, charSpacing: 3 });
    [["Gunshot", "igła 27G prostopadle do kości, depozyt nadokostnowy (technika „one up, one over”)"], ["Kaniula", "22G, podskórnie albo międzypowięziowo, wsteczne nitki"]].forEach(([h, d], i) => {
      const y = 2.65 + i * 1.75;
      text(s, h, { x: x + 0.4, y, w: w - 0.8, h: 0.65, fontFace: "Cambria", fontSize: 32, color: S.white });
      text(s, d, { x: x + 0.4, y: y + 0.7, w: w - 0.8, h: 0.8, fontSize: 14, color: "D9CCC9" });
    });
  }
  src(s, "Cotofana S i wsp. J Cosmet Dermatol 2020;19:1570–1579 · Casabona G i wsp. J Cosmet Dermatol 2020");

  // ================= 21. 10 WARSTW: TABELA =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Okolice" });
  eyebrowTitle(s, "04 · OKOLICE · 5 · SKRONIE", "10 warstw skroni");
  const hd = (t) => ({ text: t, options: { bold: true, color: S.white, fill: { color: S.ground }, fontSize: 11, charSpacing: 2 } });
  const L10 = [
    ["1", "S", "Skin", "Skin", "Skóra"],
    ["2", "C", "Subcutaneous tissue", "Lateral cheek fat", "Tkanka podskórna"],
    ["3", "A", "Musculoaponeurotic", "STF: superficial temporal fascia", "Powierzchowna powięź skroniowa"],
    ["4", "L", "Loose connective tissue", "Innominate fascia, UTC i LTC", "Górny i dolny przedział skroni"],
    ["5", "", "", "DTF: superficial lamina", "Powierzchowna blaszka powięzi głębokiej"],
    ["6", "", "", "Superficial temporal fat pad", "Powierzchowna poduszeczka tłuszczowa"],
    ["7", "", "", "DTF: deep lamina", "Głęboka blaszka powięzi głębokiej"],
    ["8", "", "", "Deep temporal fat pad", "Głęboka poduszeczka tłuszczowa"],
    ["9", "", "", "Temporalis muscle", "Mięsień skroniowy"],
    ["10", "P", "Periosteum", "Periosteum", "Okostna"],
  ];
  const t10 = [[hd("NR"), hd("SCALP"), hd("LAYER"), hd("TERMS AT TEMPLE AREA"), hd("NAZWA POLSKA")]];
  L10.forEach((r, i) => {
    const f = { fill: { color: i % 2 ? S.white : S.blush } };
    t10.push([
      { text: r[0], options: { ...f, fontFace: "Cambria", fontSize: 15, color: S.wine } },
      { text: r[1], options: { ...f, fontFace: "Cambria", fontSize: 15, bold: true, color: S.goldInk } },
      { text: r[2], options: { ...f, fontSize: 12.5, color: S.muted } },
      { text: r[3], options: { ...f, fontSize: 12.5, color: S.ink } },
      { text: r[4], options: { ...f, fontSize: 13, bold: true, color: S.ink } },
    ]);
  });
  s.addTable(t10, { x: M, y: 1.75, w: W - 2 * M, colW: [0.7, 0.95, 2.75, 3.7, 4.03], rowH: 0.42, margin: [0, 0.15, 0, 0.18], valign: "middle", border: { type: "solid", pt: 0.75, color: HEX.line }, fontFace: "Calibri", objectName: "tabela-10-warstw" });
  src(s, "Warstwy 5–7 tworzą powięź skroniową głęboką (DTF) · UTC/LTC: górny i dolny przedział skroni · wg Cotofana S i wsp. 2020");

  // ================= 22. PRZEKRÓJ =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Okolice" });
  eyebrowTitle(s, "04 · OKOLICE · 5 · SKRONIE", "Przekrój skroni: naczynia i płaszczyzny podania");
  {
    const dx = 3.75, dw = 4.4, top = 2.55;
    const L = [["Skóra", 0.32, HEX.skinDerm], ["Tkanka podskórna", 0.5, HEX.skinSub], ["Powierzchowna powięź skroniowa", 0.22, "D9C4C0"], ["Tkanka łączna luźna", 0.32, "F6EFE8"], ["Powierzchowna blaszka DTF", 0.1, "B9A9A6"],
      ["Powierzchowna poduszeczka tłuszczowa", 0.42, "EFCB7A"], ["Głęboka blaszka DTF", 0.1, "B9A9A6"], ["Głęboka poduszeczka tłuszczowa", 0.36, "E5B65C"], ["Mięsień skroniowy", 0.85, HEX.muscle], ["Okostna", 0.1, "E8DCC8"]];
    card(s, dx - 0.05, 1.85, dw + 0.1, 4.75, { fill: S.blush, noLine: true, name: "plansza" });
    let y = top; const centers = [];
    L.forEach(([n, h, col]) => {
      s.addShape(pres.shapes.RECTANGLE, { x: dx, y, w: dw, h, fill: { color: col }, line: { type: "none" }, objectName: nm("warstwa") });
      centers.push(y + h / 2); y += h;
    });
    s.addShape(pres.shapes.RECTANGLE, { x: dx, y, w: dw, h: 6.55 - y, fill: { color: "DDD5CF" }, line: { type: "none" }, objectName: "kosc" });
    text(s, "kość", { x: dx + dw - 1.2, y: y + 0.05, w: 1.1, h: 0.25, fontSize: 10, color: S.muted, align: "right" });
    // labels column
    L.forEach(([n], i) => {
      const ly = 1.95 + i * 0.465;
      numDot(s, M, ly, i + 1, S.ground, 0.3, 11);
      text(s, n, { x: M + 0.38, y: ly - 0.03, w: 2.6, h: 0.36, fontSize: 11, color: S.ink, valign: "middle" });
      s.addShape(pres.shapes.LINE, { x: 3.3, y: Math.min(ly + 0.15, centers[i]), w: dx - 3.3, h: Math.abs(centers[i] - (ly + 0.15)), flipV: centers[i] < ly + 0.15, line: { color: HEX.muted, width: 0.6 }, objectName: nm("odnosnik") });
    });
    // vessels
    s.addShape(pres.shapes.OVAL, { x: dx + 1.0, y: centers[2] - 0.11, w: 0.22, h: 0.22, fill: { color: S.wine }, line: { color: "FFFFFF", width: 1 }, objectName: "tetnica-skroniowa-pow" });
    s.addShape(pres.shapes.OVAL, { x: dx + 2.6, y: centers[5] - 0.11, w: 0.34, h: 0.22, fill: { color: HEX.vein }, line: { color: "FFFFFF", width: 1 }, objectName: "zyla-skroniowa-srodkowa" });
    s.addShape(pres.shapes.OVAL, { x: dx + 3.6, y: centers[9] - 0.2, w: 0.2, h: 0.2, fill: { color: S.wine }, line: { color: "FFFFFF", width: 1 }, objectName: "tetnica-skroniowa-gleboka" });
    // techniques: A subdermal cannula (layer 2), B interfascial (layer 4), C needle to bone
    const cannula = (cy, label, nameObj) => {
      s.addShape(pres.shapes.LINE, { x: dx + 1.7, y: cy, w: dw - 1.7 + 0.25, h: 0, line: { color: "6B6062", width: 3.5 }, objectName: nameObj });
      numDot(s, dx + 1.45, cy - 0.15, label, S.gold, 0.3, 11);
    };
    cannula(centers[1], "A", "kaniula-podskorna");
    cannula(centers[3], "B", "kaniula-miedzypowieziowa");
    s.addShape(pres.shapes.LINE, { x: dx + 0.55, y: 2.15, w: 0, h: centers[9] - 2.15, line: { color: HEX.ink, width: 1.5 }, objectName: "igla" });
    s.addShape(pres.shapes.LINE, { x: dx + 0.55, y: 1.92, w: 0, h: 0.28, line: { color: HEX.gold, width: 9 }, objectName: "strzykawka" });
    s.addShape(pres.shapes.OVAL, { x: dx + 0.36, y: centers[9] - 0.2, w: 0.38, h: 0.22, fill: { color: S.gold }, line: { type: "none" }, objectName: "depozyt" });
    numDot(s, dx + 0.75, 1.95, "C", S.gold, 0.3, 11);
  }
  {
    const x = 8.5, w = W - M - x;
    const tech = [
      ["A", "Kaniula podskórnie", "warstwa 2", "omijasz: tętnicę i żyłę skroniową powierzchowną"],
      ["B", "Kaniula międzypowięziowo", "warstwa 4, między STF a DTF", "omijasz: naczynia skroniowe powierzchowne, żyłę skroniową środkową, żyłę wartowniczą"],
      ["C", "Igła nadokostnowo", "warstwa 10, „one up, one over”", "omijasz: przednią tętnicę skroniową głęboką"],
    ];
    tech.forEach(([n, h, pl, av], i) => {
      const y = 1.85 + i * 1.3;
      card(s, x, y, w, 1.18);
      numDot(s, x + 0.2, y + 0.2, n, S.gold, 0.32, 11);
      text(s, h, { x: x + 0.65, y: y + 0.14, w: w - 0.8, h: 0.32, fontSize: 14, bold: true, color: S.ink });
      text(s, pl, { x: x + 0.65, y: y + 0.44, w: w - 0.8, h: 0.26, fontSize: 11.5, bold: true, color: S.wine });
      text(s, av, { x: x + 0.65, y: y + 0.7, w: w - 0.8, h: 0.45, fontSize: 10.5, color: S.muted });
    });
    const vy = 5.8;
    [[S.wine, "tętnice: skroniowa powierzchowna (3), skroniowe głębokie (10)"], [HEX.vein, "żyła skroniowa środkowa (6)"]].forEach(([c, t], i) => {
      s.addShape(pres.shapes.OVAL, { x, y: vy + i * 0.36 + 0.06, w: 0.16, h: 0.16, fill: { color: c }, line: { type: "none" }, objectName: nm("kropka") });
      text(s, t, { x: x + 0.28, y: vy + i * 0.36, w: w - 0.3, h: 0.3, fontSize: 10.5, color: S.ink });
    });
  }
  src(s, "Cotofana S i wsp. J Cosmet Dermatol 2020;19:1570–1579 · Diagnostics 2024;14:1718 (USG skroni, czoła i gładzizny)");

  // ================= 23. PUNKTY ORIENTACYJNE =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Okolice" });
  eyebrowTitle(s, "04 · OKOLICE · 5 · SKRONIE", "Gunshot czy kaniula: punkty orientacyjne");
  card(s, M, 1.85, 6.6, 4.65, { fill: S.blush, noLine: true, name: "plansza" });
  fit(s, "temple.png", 1260, 960, M + 0.2, 1.95, 6.2, 4.45, "Schemat skroni z boku: punkt one up one over, wejście kaniuli, gałąź skroniowa nerwu twarzowego, tętnica skroniowa powierzchowna");
  legend(s, 7.55, 1.9, W - M - 7.55, [
    [S.gold, 1, "Gunshot: „one up, one over”", "ok. 1 cm nad brzegiem oczodołu i 1 cm bocznie od linii skroniowej; igła 27G do kości, długa aspiracja, powolne podanie"],
    [S.ground, 2, "Wejście kaniuli (22G, 50 mm)", "tylna 1/3 łuku jarzmowego; kaniula prowadzona ku górze"],
    [S.muted, 3, "Gałąź skroniowa n. VII", "krzyżuje środek łuku jarzmowego: tu nie wchodzisz"],
    [S.wine, 4, "Tętnica skroniowa powierzchowna", "gałąź czołowa biegnie ku przodowi"],
    [S.muted, 5, "Linia skroniowa", null],
    [S.muted, 6, "Boczny brzeg oczodołu", null],
  ], 0.75);
  src(s, "Diagnostics 2024;14:1718 · Cotofana S i wsp. J Cosmet Dermatol 2020;19:1570–1579");

  // ================= 24. PIŚMIENNICTWO =================
  pres.addSection({ title: "Zakończenie" });
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Zakończenie" });
  eyebrowTitle(s, "PIŚMIENNICTWO", "Źródła");
  const refs = [
    "Mendelson B, Wong CH. Changes in the facial skeleton with aging. Aesthetic Plast Surg. 2012;36(4):753–760.",
    "Rohrich RJ, Pessa JE. The fat compartments of the face. Plast Reconstr Surg. 2007;119(7):2219–2227.",
    "Wu GT, Kam J, Bloom JD. Hyaluronic acid basics and rheology. Facial Plast Surg Clin North Am. 2022;30(3):301–308.",
    "Fundarò SP i wsp. The rheology and physicochemical characteristics of hyaluronic acid fillers. Int J Mol Sci. 2022;23:10518.",
    "DeLorenzi C. Complications of injectable fillers, part 2: vascular complications. Aesthet Surg J. 2014;34(4):584–600.",
    "DeLorenzi C. New high dose pulsed hyaluronidase protocol for HA filler vascular adverse events. Aesthet Surg J. 2017;37(7):814–825.",
    "Hong GW i wsp. Review of the adverse effects associated with dermal filler treatments, part I. Diagnostics. 2024;14:1640.",
    "Cotofana S i wsp. The six different injection techniques for the temple. J Cosmet Dermatol. 2020;19(7):1570–1579.",
    "Casabona G i wsp. Full-face effects of temporal volumizing and temporal lifting techniques. J Cosmet Dermatol. 2020.",
    "Ultrasound-guided filler injections: temples, forehead and glabella. Diagnostics. 2024;14:1718.",
    "Tailored injection techniques in the mid- and lower face using a multilayering approach. EMJ Dermatol. 2021.",
    "Alcantara i wsp. Anatomically guided HA filler technique for chin and jawline. Cureus. 2025.",
  ];
  text(s, refs.map((t, k) => ({ text: t, options: { bullet: { type: "number" }, breakLine: k < refs.length - 1, paraSpaceAfter: 4 } })), { x: M, y: 1.85, w: W - 2 * M, h: 4.75, fontSize: 12, color: S.ink });

  // ================= 25. THANK YOU =================
  s = pres.addSlide({ masterName: "Ciemny", sectionTitle: "Zakończenie" });
  text(s, "Dziękuję za uwagę", { x: M + 0.1, y: 2.3, w: 7.2, h: 2.0, fontFace: "Cambria", fontSize: 60, color: S.white, lineSpacingMultiple: 0.95 });
  text(s, "lek. dent. Marcelina Kalita", { x: M + 0.1, y: 4.55, w: 6.5, h: 0.45, fontFace: "Cambria", italic: true, fontSize: 22, color: S.gold });
  text(s, "Zeskanuj kod, żeby obserwować na Instagramie", { x: M + 0.1, y: 5.15, w: 6.5, h: 0.35, fontSize: 14, color: "D9CCC9" });
  card(s, 8.85, 1.35, 3.6, 4.8, { fill: S.white, noLine: true, r: 0.2, name: "karta-qr" });
  s.addImage({ path: "qr.png", x: 9.15, y: 1.65, w: 3.0, h: 3.0 * 476 / 437, objectName: "kod-qr", altText: "Kod QR do profilu na Instagramie @dr.m.kalita" });

  await pres.writeFile({ fileName: "WOLUMETRIA_premium.pptx" });
  await applyTheme("WOLUMETRIA_premium.pptx", THEME);
  console.log("ok");
})();

```

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

**Claude shared: WOLUMETRIA_premium.pptx, WOLUMETRIA_premium.pdf**

Wolumetria jest gotowa: 25 slajdów w tym samym stylu co PRP i mezoterapia. Każda prezentacja ma teraz swój folder w „Estetyczne prezentacje”:
- **Zabiegi autologiczne/** – PPTX i PDF
- **Mezoterapia igłowa/** – PPTX i PDF, już z INFINI
- **Wolumetria/** – PPTX i PDF

Oryginalne pliki WOLUMETRIA.pptx i STYMULATORY TKANKOWE.pptx zostały nietknięte.

**Co dopisałem w wolumetrii**
- **Starzenie (nowa część):**
  - gdzie zanika kość – jej czaszka plus opis oczodołu, szczęki i żuchwy;
  - schemat przyczyn od resorpcji kości do bruzdy;
  - trójkąt młodości narysowany od nowa.
- **Preparaty:** wyjaśnione kryteria, którymi różnią się preparaty (sieciowanie, G′, kohezyjność) oraz schemat doboru twardości do głębokości.
- **Powikłania:**
  - podział naczyniowe / nienaczyniowe;
  - podział według czasu: wczesne do 14 dni, późne do roku, opóźnione powyżej roku;
  - pięć faz okluzji z kolorami;
  - powrót kapilarny dłuższy niż 3 s jako sygnał alarmowy.
- **Hialuronidaza:** jej angielska tabelka DeLorenziego przepisana po polsku jako dawkowanie i 5 kroków protokołu.
- **Okolice:** mapa twarzy oraz ryciny do policzków (strefa bezpieczna, tętnica twarzowa), brody (pogonion, otwory bródkowe) i kąta żuchwy (tętnica twarzowa przy żwaczu, porównanie kobieta/mężczyzna).
- **Skronie – zamiast samego „Gunshot lub kaniula” są 4 slajdy:**
  - wprowadzenie;
  - tabela 10 warstw ze zdjęcia, gdzie przy okazji poprawiłem literówkę „Supersicial”;
  - przekrój warstw z naczyniami i trzema płaszczyznami podania;
  - punkty orientacyjne z „one up, one over”.
- **Źródła:** osobny slajd z 12 pozycjami, a pod slajdami merytorycznymi krótkie przypisy.

**Do sprawdzenia przez Marcelinę**
- **HDPH, trzy okolice:** w jej tabelce jest „1500 IU per area”, a dwie okolice to „1000 IU per hour”. Wygląda na literówkę w źródle, więc wpisałem 1500 j./h. Wiadomo tylko, że protokół HDPH zakłada minimum 500 IU hialuronidazy na niedokrwioną okolicę.
- **Numeracja warstw skroni:** zostawiłem tę z jej zdjęcia. W publikacjach numeracja się różni, np. w jednej powierzchowna powięź skroniowa zawiera tętnicę skroniową powierzchowną i odpowiada SMAS (tam warstwy 3 i 4). Naczynia na przekroju przypisałem do jej numeracji.
- **„Próba masowania malar bags”:** nie byłem pewien, co miała na myśli. Zapisałem to jako „malar bags: najpierw próba masowania”.
- **Zdjęcie profilu z punktami** na slajdzie o łukach jarzmowych zostało z jej wersji. Wygląda na stockowe, więc jeśli ma własne zdjęcie, lepiej je podmienić.

[attachment: svgs.js]

[attachment: body.js]

## Human

w tym samym stylu - stymulartory tkankowe jeszcze. też tam leza

## Assistant

Biorę stymulatory tkankowe tym samym torem: pobieram plik z folderu i rozkładam go na treść i ryciny.

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

**Claude created `body.js`**

```javascript

(async () => {
  // ================= 1. COVER =================
  pres.addSection({ title: "Wstęp" });
  let s = pres.addSlide({ masterName: "Ciemny", sectionTitle: "Wstęp" });
  s.addImage({ path: "cover.jpg", x: W - 6.6, y: 0, w: 6.6, h: 7.5, objectName: "zdjecie-okladka", altText: "Kwiaty eustomy na otwartej książce" });
  text(s, "MEDYCYNA ESTETYCZNA", { x: M + 0.1, y: 1.55, w: 5.6, h: 0.3, fontSize: 12, bold: true, color: S.gold, charSpacing: 4 });
  text(s, "Stymulatory tkankowe", { x: M + 0.1, y: 2.0, w: 5.8, h: 2.1, fontFace: "Cambria", fontSize: 54, color: S.white, lineSpacingMultiple: 0.95 });
  text(s, "podział, anatomia, preparaty", { x: M + 0.1, y: 4.25, w: 5.8, h: 0.45, fontFace: "Cambria", italic: true, fontSize: 22, color: S.gold });
  text(s, "lek. dent. Marcelina Kalita", { x: M + 0.1, y: 5.85, w: 5.6, h: 0.35, fontSize: 16, color: S.white });
  text(s, "@dr.m.kalita", { x: M + 0.1, y: 6.22, w: 5.6, h: 0.3, fontSize: 12, color: S.gold, charSpacing: 1 });

  function divider(num, title, sec, items) {
    const d = pres.addSlide({ masterName: "Ciemny", sectionTitle: sec });
    text(d, num, { x: M + 0.1, y: 1.0, w: 3, h: 1.4, fontFace: "Cambria", fontSize: 96, color: S.gold });
    text(d, title, { x: M + 0.1, y: 2.55, w: 9, h: 1.5, fontFace: "Cambria", fontSize: 44, color: S.white, valign: "top" });
    items.forEach((t, i) => text(d, "—   " + t, { x: M + 0.1, y: 4.35 + i * 0.42, w: 9, h: 0.36, fontSize: 16, color: "D9CCC9" }));
    return d;
  }

  // ================= 2. DIVIDER 01 =================
  pres.addSection({ title: "Podstawy" });
  divider("01", "Podstawy", "Podstawy", ["definicja i zamieszanie wokół stymulatorów", "efekty", "podział: miękkie i twarde", "przeciwwskazania"]);

  // ================= 3. DEFINICJA =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Podstawy" });
  eyebrowTitle(s, "01 · PODSTAWY", "Definicja");
  card(s, M, 1.95, W - 2 * M, 2.9, { fill: S.ground, noLine: true });
  s.addImage({ data: await ic("LuQuote", HEX.gold), x: M + 0.5, y: 2.3, w: 0.55, h: 0.55, objectName: "ikona-cytat" });
  text(s, "Stymulatorem tkankowym jest wszystko, co pobudza skórę do regeneracji.", { x: M + 0.5, y: 3.0, w: W - 2 * M - 1.0, h: 1.5, fontFace: "Cambria", fontSize: 32, color: S.white });
  card(s, M, 5.15, W - 2 * M, 1.3, { fill: S.blush, noLine: true });
  s.addImage({ data: await ic("LuCircleAlert", HEX.wine), x: M + 0.4, y: 5.57, w: 0.46, h: 0.46, objectName: "ikona-uwaga" });
  text(s, "Nie istnieje jedna oficjalna definicja stymulatorów tkankowych.", { x: M + 1.15, y: 5.15, w: W - 2 * M - 1.5, h: 1.3, fontSize: 18, color: S.ink, valign: "middle" });

  // ================= 4. ZAMIESZANIE =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Podstawy" });
  eyebrowTitle(s, "01 · PODSTAWY", "Zamieszanie wokół stymulatorów");
  const conf = [["LuShuffle", "Ogromne różnice", "między produktami: skład, działanie, wskazania"], ["LuMegaphone", "Dużo marketingu", "mało wiarygodnych badań naukowych"], ["LuRuler", "Brak standardów", "nie ma standaryzowanych technik podania"]];
  const gw = (W - 2 * M - 0.6) / 3;
  for (let i = 0; i < 3; i++) {
    const x = M + i * (gw + 0.3);
    card(s, x, 1.95, gw, 4.4);
    s.addShape(pres.shapes.OVAL, { x: x + 0.4, y: 2.35, w: 0.8, h: 0.8, fill: { color: S.ground }, line: { type: "none" }, objectName: nm("kolo") });
    s.addImage({ data: await ic(conf[i][0], HEX.gold), x: x + 0.6, y: 2.55, w: 0.4, h: 0.4, objectName: nm("ikona") });
    text(s, conf[i][1], { x: x + 0.4, y: 4.3, w: gw - 0.8, h: 0.6, fontFace: "Cambria", fontSize: 26, color: S.ink });
    text(s, conf[i][2], { x: x + 0.4, y: 4.95, w: gw - 0.8, h: 1.0, fontSize: 15, color: S.muted });
  }

  // ================= 5. EFEKTY =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Podstawy" });
  eyebrowTitle(s, "01 · PODSTAWY", "Efekty");
  const eff = [
    ["LuDna", "Komórki i macierz", ["stymulacja metabolizmu komórek", "stymulacja fibroblastów do produkcji kolagenu, elastyny i macierzy międzykomórkowej", "uruchomienie procesów naprawczych i neokolagenezy"]],
    ["LuSparkles", "Wygląd skóry", ["poprawa jędrności", "wyrównanie kolorytu", "dogłębne nawilżenie i odżywienie"]],
    ["LuHeartPulse", "Krążenie i profilaktyka", ["poprawa mikrokrążenia", "profilaktyka przeciwstarzeniowa"]],
  ];
  for (let i = 0; i < 3; i++) {
    const [icn, h, items] = eff[i], x = M + i * (gw + 0.3);
    card(s, x, 1.85, gw, 4.7);
    s.addShape(pres.shapes.OVAL, { x: x + 0.35, y: 2.2, w: 0.66, h: 0.66, fill: { color: S.ground }, line: { type: "none" }, objectName: nm("kolo") });
    s.addImage({ data: await ic(icn, HEX.gold), x: x + 0.49, y: 2.34, w: 0.38, h: 0.38, objectName: nm("ikona") });
    text(s, h, { x: x + 0.35, y: 3.1, w: gw - 0.7, h: 0.5, fontFace: "Cambria", fontSize: 24, color: S.ink });
    bullets(s, items, { x: x + 0.35, y: 3.8, w: gw - 0.7, h: 2.6, fontSize: 16 });
  }

  // ================= 6. PODZIAŁ =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Podstawy" });
  eyebrowTitle(s, "01 · PODSTAWY", "Podział: miękkie i twarde");
  const hw = (W - 2 * M - 0.3) / 2;
  const kinds = [
    ["MIĘKKIE", "szybko ulegają degradacji", ["minimalny stan zapalny", "konieczna seria zabiegów"], ["kolagen", "polinukleotydy", "aminokwasy", "kwas hialuronowy", "HA stabilizowany termicznie"], false],
    ["TWARDE", "powoli ulegają biodegradacji", ["wywołują kontrolowany stan zapalny"], ["hydroksyapatyt wapnia", "kwas polimlekowy", "polikaprolakton"], true],
  ];
  kinds.forEach(([lab, h, props, subs, dark], i) => {
    const x = M + i * (hw + 0.3);
    card(s, x, 1.85, hw, 4.15, dark ? { fill: S.ground, noLine: true } : {});
    text(s, lab, { x: x + 0.4, y: 2.15, w: hw - 0.8, h: 0.3, fontSize: 12, bold: true, color: dark ? S.gold : S.goldInk, charSpacing: 4 });
    text(s, h, { x: x + 0.4, y: 2.5, w: hw - 0.8, h: 0.5, fontFace: "Cambria", fontSize: 24, color: dark ? S.white : S.ink });
    bullets(s, props, { x: x + 0.4, y: 3.1, w: hw - 0.8, h: 0.8, fontSize: 15, color: dark ? "D9CCC9" : S.muted });
    let cx = x + 0.4, cy = 4.15;
    subs.forEach((t) => {
      const w = 0.35 + t.length * 0.105;
      if (cx + w > x + hw - 0.3) { cx = x + 0.4; cy += 0.6; }
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: cx, y: cy, w, h: 0.46, rectRadius: 0.23, fill: { color: dark ? "3D2629" : S.blush }, line: { type: "none" }, objectName: nm("chip") });
      text(s, t, { x: cx, y: cy, w, h: 0.46, fontSize: 13.5, color: dark ? S.white : S.ink, align: "center", valign: "middle" });
      cx += w + 0.12;
    });
  });
  // degradation axis
  s.addShape(pres.shapes.LINE, { x: M, y: 6.35, w: W - 2 * M, h: 0, line: { color: HEX.gold, width: 1.75, beginArrowType: "none", endArrowType: "triangle" }, objectName: "os-degradacji" });
  text(s, "szybka degradacja", { x: M, y: 6.42, w: 3, h: 0.28, fontSize: 11, color: S.muted });
  text(s, "powolna biodegradacja", { x: W - M - 3, y: 6.42, w: 3, h: 0.28, fontSize: 11, color: S.muted, align: "right" });

  // ================= 7. PRZECIWWSKAZANIA =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Podstawy" });
  eyebrowTitle(s, "01 · PODSTAWY", "Przeciwwskazania");
  const cgroups = [
    ["Ciąża i laktacja", ["ciąża", "karmienie piersią"]],
    ["Choroby ogólne", ["choroby nowotworowe", "nieustabilizowane choroby autoimmunologiczne", "nieustabilizowana cukrzyca", "zaburzenia krzepnięcia"]],
    ["Skóra w miejscu zabiegu", ["opryszczka", "miejscowe stany zapalne", "infekcje grzybicze, bakteryjne i wirusowe"]],
  ];
  for (let i = 0; i < 3; i++) {
    const [h, items] = cgroups[i], x = M + i * (gw + 0.3);
    card(s, x, 1.85, gw, 4.75);
    text(s, h.toUpperCase(), { x: x + 0.35, y: 2.15, w: gw - 0.7, h: 0.3, fontSize: 11, bold: true, color: S.goldInk, charSpacing: 3 });
    for (let k = 0; k < items.length; k++) {
      const y = 2.65 + k * 0.72;
      s.addShape(pres.shapes.OVAL, { x: x + 0.35, y: y + 0.02, w: 0.36, h: 0.36, fill: { color: HEX.badBg }, line: { type: "none" }, objectName: nm("kolo") });
      s.addImage({ data: await ic("LuX", HEX.bad), x: x + 0.43, y: y + 0.1, w: 0.2, h: 0.2, objectName: nm("ikona") });
      text(s, items[k], { x: x + 0.88, y: y - 0.02, w: gw - 1.2, h: 0.65, fontSize: 15, color: S.ink });
    }
  }

  // ================= 8. DIVIDER 02 =================
  pres.addSection({ title: "Anatomia" });
  divider("02", "Na co działamy: anatomia starzenia", "Anatomia", ["grubość skóry i tkanki podskórnej", "kości", "trójkąt młodości", "przedziały tłuszczowe"]);

  // ================= 9. GRUBOŚĆ SKÓRY =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Anatomia" });
  eyebrowTitle(s, "02 · ANATOMIA", "Grubość skóry i tkanki podskórnej");
  const regions = ["Czoło", "Nasada i grzbiet nosa", "Okolica nadoczodołowa", "Okolica podoczodołowa", "Okolica okołoustna", "Skronie", "Policzki"];
  const skin = [1.70, 1.51, 1.67, 1.97, 1.82, 1.65, 1.85], fat = [1.99, 1.61, 1.82, 4.93, 5.14, 2.58, 4.54];
  s.addChart(pres.charts.BAR, [{ name: "Skóra", labels: regions, values: skin }, { name: "Podskórna tkanka tłuszczowa", labels: regions, values: fat }], {
    x: M, y: 1.75, w: 8.3, h: 4.85, barDir: "bar", barGrouping: "clustered", barGapWidthPct: 60,
    chartColors: [HEX.wine, HEX.gold], showLegend: true, legendPos: "t", legendFontSize: 12, legendFontFace: "+mn-lt", legendColor: HEX.ink,
    showValue: true, dataLabelPosition: "outEnd", dataLabelFontSize: 10, dataLabelFontFace: "+mn-lt", dataLabelColor: HEX.ink, dataLabelFormatCode: "0.00",
    catAxisLabelColor: HEX.ink, catAxisLabelFontSize: 11.5, catAxisLabelFontFace: "+mn-lt", catAxisOrientation: "maxMin",
    valAxisLabelColor: HEX.muted, valAxisLabelFontSize: 10, valAxisLabelFontFace: "+mn-lt", valAxisMaxVal: 6, valAxisMajorUnit: 1, valAxisLabelFormatCode: "0",
    valGridLine: { color: HEX.line, size: 0.75 }, catGridLine: { style: "none" },
    showTitle: false, objectName: "wykres-grubosc",
  });
  {
    const x = 9.25, w = W - M - x;
    card(s, x, 1.85, w, 2.05, { fill: S.ground, noLine: true });
    text(s, "~1,5–2 mm", { x: x + 0.35, y: 2.05, w: w - 0.6, h: 0.7, fontFace: "Cambria", fontSize: 30, color: S.gold });
    text(s, "skóra jest podobnie gruba w całej twarzy (średnio 1,51–1,97 mm)", { x: x + 0.35, y: 2.8, w: w - 0.6, h: 0.9, fontSize: 13, color: S.white });
    card(s, x, 4.1, w, 2.45);
    text(s, "do 5 mm", { x: x + 0.35, y: 4.3, w: w - 0.6, h: 0.7, fontFace: "Cambria", fontSize: 30, color: S.wine });
    text(s, "tkanka podskórna różni się kilkukrotnie: najgrubsza okołoustnie, podoczodołowo i na policzkach", { x: x + 0.35, y: 5.05, w: w - 0.6, h: 1.3, fontSize: 13, color: S.muted });
  }
  src(s, "Średnie wartości w mm; dane z tabeli w materiale wykładowym (SD pominięto na wykresie)");

  // ================= 10. KOŚCI =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Anatomia" });
  eyebrowTitle(s, "02 · ANATOMIA", "Kości: gdzie zachodzi resorpcja");
  card(s, M, 1.85, 4.9, 4.65, { fill: S.white });
  fit(s, "skull.png", 594, 596, M + 0.2, 1.95, 4.5, 4.45, "Czaszka ze strzałkami pokazującymi kierunki resorpcji kości twarzy");
  [["Oczodół", "Poszerza się. Najbardziej cofa się brzeg górno-przyśrodkowy i dolno-boczny; dolno-boczny zmienia się wcześniej, już w średnim wieku."],
   ["Szczęka i otwór gruszkowaty", "Środkowe piętro twarzy cofa się także u osób z pełnym uzębieniem."],
   ["Żuchwa", "Resorpcja w okolicy przedżuchwowej (prejowl) pogłębia linię żuchwy."]].forEach(([h, d], i) => {
    const y = 1.85 + i * 1.6;
    card(s, 5.85, y, W - M - 5.85, 1.45);
    numDot(s, 6.15, y + 0.3, i + 1, S.wine);
    text(s, h, { x: 6.7, y: y + 0.24, w: 5.8, h: 0.4, fontFace: "Cambria", fontSize: 20, color: S.ink });
    text(s, d, { x: 6.7, y: y + 0.66, w: 5.75, h: 0.7, fontSize: 13.5, color: S.muted });
  });
  src(s, "Mendelson B, Wong CH. Aesthetic Plast Surg 2012;36:753–760");

  // ================= 11. TRÓJKĄT =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Anatomia" });
  eyebrowTitle(s, "02 · ANATOMIA", "Trójkąt młodości się odwraca");
  card(s, M, 1.85, 7.4, 4.65, { fill: S.blush, noLine: true, name: "plansza" });
  fit(s, "triangle.png", 1920, 1140, M + 0.3, 2.0, 6.8, 4.1, "Schemat: trójkąt młodości w młodej twarzy i odwrócony trójkąt w starzejącej się twarzy");
  text(s, "młoda twarz", { x: M + 0.3, y: 6.05, w: 3.2, h: 0.3, fontSize: 12, color: S.muted, align: "center" });
  text(s, "twarz starzejąca się", { x: M + 3.9, y: 6.05, w: 3.2, h: 0.3, fontSize: 12, color: S.muted, align: "center" });
  [["Młodość", "Szeroka linia kości jarzmowych, wąska broda: trójkąt ma podstawę u góry, wierzchołek przy brodzie."],
   ["Starzenie", "Środkowe piętro traci objętość, ciężar przesuwa się w dół. Podstawa trójkąta ląduje przy linii żuchwy."],
   ["Rola stymulatorów", "Poprawiają jakość i jędrność tkanek; brakującą objętość uzupełnia wolumetria."]].forEach(([h, d], i) => {
    const y = 1.85 + i * 1.6, x = 8.35;
    card(s, x, y, W - M - x, 1.45, i === 2 ? { fill: S.ground, noLine: true } : {});
    text(s, h, { x: x + 0.3, y: y + 0.2, w: 4, h: 0.4, fontFace: "Cambria", fontSize: 19, color: i === 2 ? S.gold : S.ink });
    text(s, d, { x: x + 0.3, y: y + 0.62, w: W - M - x - 0.55, h: 0.75, fontSize: 12.5, color: i === 2 ? S.white : S.muted });
  });

  // ================= 12. PRZEDZIAŁY =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Anatomia" });
  eyebrowTitle(s, "02 · ANATOMIA", "Powierzchowne przedziały tłuszczowe");
  card(s, M, 1.85, 3.7, 4.75, { fill: S.white });
  fit(s, "img12.png", 292, 396, M + 0.2, 1.95, 3.3, 4.55, "Głowa z ponumerowanymi powierzchownymi przedziałami tłuszczowymi twarzy");
  const comp = ["środkowej części czoła", "boczno-środkowej części czoła", "w okolicy nasady nosa", "skroniowo-policzkowy boczny (część górna)", "skroniowy dolny (boczno-oczodołowy)", "oczodołowy górny", "oczodołowy dolny (podoczodołowy)",
    "policzkowy przyśrodkowy", "bruzdy nosowo-wargowej", "dolnej części policzka (część górna)", "dolnej części policzka (część dolna)", "środkowej części policzka", "skroniowo-policzkowy boczny (część dolna)", "bródkowy"];
  comp.forEach((t, i) => {
    const col = i < 7 ? 0 : 1, row = i % 7, x = 4.65 + col * 4.1, y = 1.95 + row * 0.66;
    numDot(s, x, y + 0.04, i + 1, i % 2 ? S.wine : S.ground, 0.32, 11);
    text(s, "Tłuszcz " + t, { x: x + 0.45, y, w: 3.55, h: 0.6, fontSize: 13, color: S.ink, valign: "top" });
  });
  src(s, "Rohrich RJ, Pessa JE. The fat compartments of the face. Plast Reconstr Surg 2007;119:2219–2227");

  // ================= 13. STARZENIE PRZEDZIAŁÓW =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Anatomia" });
  eyebrowTitle(s, "02 · ANATOMIA", "Jak starzeją się przedziały tłuszczowe");
  card(s, M, 1.85, 6.05, 3.95, { fill: S.white });
  fit(s, "img15c.png", 442, 252, M + 0.15, 1.95, 5.75, 3.75, "Trzy modele twarzy pokazujące zmiany przedziałów tłuszczowych z wiekiem");
  card(s, M + 6.35, 1.85, W - 2 * M - 6.35, 3.95, { fill: S.white });
  fit(s, "img16.png", 586, 374, M + 6.5, 1.95, W - 2 * M - 6.65, 3.75, "Porównanie przedziałów tłuszczowych twarzy u osoby 25-letniej i 85-letniej");
  card(s, M, 6.0, W - 2 * M, 0.6, { fill: S.ground, noLine: true });
  text(s, [{ text: "Głębokie przedziały tracą objętość, ", options: { color: S.gold, bold: true } }, { text: "a powierzchowne opadają: twarz traci kontur, pojawiają się bruzdy i cienie.", options: { color: S.white } }],
    { x: M + 0.3, y: 6.0, w: W - 2 * M - 0.6, h: 0.6, fontSize: 14, valign: "middle" });

  // ================= 14. DIVIDER 03 =================
  pres.addSection({ title: "Preparaty" });
  divider("03", "Preparaty", "Preparaty", ["Profhilo i Profhilo Structura", "Baby Glow", "polinukleotydy", "aminokwasy + HA", "kolagen"]);

  // ================= 15. PROFHILO =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Preparaty" });
  eyebrowTitle(s, "03 · PREPARATY", "Profhilo: bioremodelowanie");
  card(s, M, 1.85, 4.3, 4.7, { fill: S.ground, noLine: true });
  text(s, "PROFHILO", { x: M + 0.4, y: 2.15, w: 3.5, h: 0.3, fontSize: 11, bold: true, color: S.gold, charSpacing: 3 });
  text(s, "produkt do bioremodelowania", { x: M + 0.4, y: 2.55, w: 3.5, h: 1.3, fontFace: "Cambria", fontSize: 28, color: S.white });
  text(s, "działa na środowisko międzykomórkowe: podnosi elastyczność i stabilność substancji międzykomórkowej", { x: M + 0.4, y: 4.3, w: 3.5, h: 1.8, fontSize: 14, color: "D9CCC9" });
  const pro = [
    ["LuSprout", "Środowisko dla komórek", "zapewnia odpowiednie warunki do życia fibroblastom, keratynocytom i adipocytom"],
    ["LuGitBranch", "Różnicowanie komórek macierzystych", "HA zawarty w Profhilo pobudza różnicowanie komórek macierzystych tkanki tłuszczowej w fibroblasty i adipocyty"],
    ["LuShieldCheck", "Stabilna macierz", "większa elastyczność i stabilność substancji międzykomórkowej"],
  ];
  for (let i = 0; i < 3; i++) {
    const y = 1.95 + i * 1.5, x = 5.3;
    s.addShape(pres.shapes.OVAL, { x, y, w: 0.66, h: 0.66, fill: { color: S.blush }, line: { type: "none" }, objectName: nm("kolo") });
    s.addImage({ data: await ic(pro[i][0], HEX.wine), x: x + 0.15, y: y + 0.15, w: 0.36, h: 0.36, objectName: nm("ikona") });
    text(s, pro[i][1], { x: x + 0.9, y: y - 0.02, w: W - M - x - 0.9, h: 0.35, fontSize: 17, bold: true, color: S.ink });
    text(s, pro[i][2], { x: x + 0.9, y: y + 0.36, w: W - M - x - 0.9, h: 0.75, fontSize: 14, color: S.muted });
  }

  // ================= 16. PROFHILO STRUCTURA =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Preparaty" });
  eyebrowTitle(s, "03 · PREPARATY", "Profhilo Structura: regeneracja tkanki tłuszczowej");
  bullets(s, ["preparat dedykowany odbudowie tkanki tłuszczowej twarzy", "protokoły zabiegowe dla 2 typów starzenia: sinker i sagger"], { x: M, y: 1.95, w: 5.6, h: 1.3, fontSize: 16 });
  [["Sinker", "typ „zapadający się”"], ["Sagger", "typ „opadający”"]].forEach(([h, d], i) => {
    const x = M + i * 2.85;
    card(s, x, 3.45, 2.7, 1.3);
    text(s, h, { x: x + 0.3, y: 3.6, w: 2.2, h: 0.5, fontFace: "Cambria", fontSize: 24, color: S.ink });
    text(s, d, { x: x + 0.3, y: 4.15, w: 2.2, h: 0.4, fontSize: 13, color: S.muted });
  });
  card(s, M, 5.0, 5.55, 1.55, { fill: S.ground, noLine: true });
  text(s, "4,5%", { x: M + 0.35, y: 5.1, w: 2.0, h: 0.8, fontFace: "Cambria", fontSize: 40, color: S.gold });
  text(s, "90 mg HA w 2 ml (45 mg H-HA + 45 mg L-HA)", { x: M + 0.35, y: 5.9, w: 5.0, h: 0.5, fontSize: 14, color: S.white });
  {
    const x = 6.55, w = W - M - x;
    card(s, x, 1.85, w, 4.7, { fill: S.blush, noLine: true });
    text(s, "SKŁAD: HCC, HYBRYDOWY KOMPLEKS KWASÓW HIALURONOWYCH", { x: x + 0.35, y: 2.1, w: w - 0.7, h: 0.3, fontSize: 11, bold: true, color: S.goldInk, charSpacing: 2 });
    [["H-HA", "wysokocząsteczkowy", "1100–1400 kDa", "45 mg", 1.75, S.wine], ["L-HA", "niskocząsteczkowy", "80–100 kDa", "45 mg", 1.0, S.gold]].forEach(([n, d, kda, mg, size, col], i) => {
      const cx = x + 0.55 + i * 2.95, cy = 2.75;
      const big = 1.9;
      s.addShape(pres.shapes.OVAL, { x: cx + (big - size) / 2, y: cy + (big - size) / 2, w: size, h: size, fill: { color: col }, line: { type: "none" }, objectName: nm("czasteczka") });
      text(s, n, { x: cx - 0.3, y: cy + big + 0.2, w: big + 0.6, h: 0.45, fontFace: "Cambria", fontSize: 24, color: S.ink, align: "center" });
      text(s, d, { x: cx - 0.3, y: cy + big + 0.65, w: big + 0.6, h: 0.3, fontSize: 13, color: S.muted, align: "center" });
      text(s, kda, { x: cx - 0.3, y: cy + big + 0.95, w: big + 0.6, h: 0.3, fontSize: 14, bold: true, color: S.wine, align: "center" });
      text(s, mg, { x: cx - 0.3, y: cy + big + 1.25, w: big + 0.6, h: 0.3, fontSize: 13, color: S.ink, align: "center" });
    });
  }

  // ================= 17. BABY GLOW =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Preparaty" });
  eyebrowTitle(s, "03 · PREPARATY", "Baby Glow");
  card(s, M, 1.85, 6.4, 3.0, { fill: S.ground, noLine: true });
  text(s, "TEOXANE", { x: M + 0.45, y: 2.2, w: 5, h: 0.3, fontSize: 11, bold: true, color: S.gold, charSpacing: 3 });
  text(s, "Redensity I", { x: M + 0.45, y: 2.6, w: 5.5, h: 0.9, fontFace: "Cambria", fontSize: 44, color: S.white });
  text(s, "3 ml", { x: M + 0.45, y: 3.6, w: 5, h: 0.6, fontFace: "Cambria", italic: true, fontSize: 24, color: S.gold });
  card(s, M, 5.1, 6.4, 1.45, { fill: S.blush, noLine: true });
  s.addImage({ data: await ic("LuRuler", HEX.wine), x: M + 0.4, y: 5.55, w: 0.46, h: 0.46, objectName: "ikona-linie" });
  text(s, "Technika opiera się na 4 liniach orientacyjnych, wyznaczanych po obu stronach twarzy; prowadzą one podanie i zapewniają równomierne rozprowadzenie.", { x: M + 1.1, y: 5.1, w: 5.1, h: 1.45, fontSize: 13.5, color: S.ink, valign: "middle" });
  card(s, 7.3, 1.85, W - M - 7.3, 4.7, { fill: S.white });
  fit(s, "img17.jpeg", 896, 1120, 7.4, 1.95, W - M - 7.5, 4.5, "Materiał producenta: twarz z czterema liniami orientacyjnymi techniki Baby Glow");

  // ================= 18. POLINUKLEOTYDY =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Preparaty" });
  eyebrowTitle(s, "03 · PREPARATY", "Polinukleotydy");
  card(s, M, 1.85, 4.3, 4.7, { fill: S.ground, noLine: true });
  s.addImage({ data: await ic("LuFish", HEX.gold), x: M + 0.4, y: 2.2, w: 0.5, h: 0.5, objectName: "ikona-ryba" });
  text(s, "Pozyskiwane zwykle z mleczka rybiego", { x: M + 0.4, y: 2.9, w: 3.5, h: 1.0, fontFace: "Cambria", fontSize: 22, color: S.white });
  text(s, "łosoś, pstrąg", { x: M + 0.4, y: 3.9, w: 3.5, h: 0.35, fontSize: 14, color: S.gold });
  ["regeneracyjne", "przeciwzapalne", "antyoksydacyjne"].forEach((t, i) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M + 0.4, y: 4.55 + i * 0.55, w: 2.6, h: 0.44, rectRadius: 0.22, fill: { color: "3D2629" }, line: { type: "none" }, objectName: nm("chip") });
    text(s, "działanie " + t, { x: M + 0.4, y: 4.55 + i * 0.55, w: 2.6, h: 0.44, fontSize: 13, color: S.white, align: "center", valign: "middle" });
  });
  text(s, "WSKAZANIA W MEDYCYNIE ESTETYCZNEJ", { x: 5.3, y: 1.9, w: 7, h: 0.3, fontSize: 11, bold: true, color: S.goldInk, charSpacing: 3 });
  const pnInd = ["wiotkość skóry", "zmarszczki powierzchowne i głębsze", "odwodnienie i suchość skóry", "utrata elastyczności i blasku", "fotostarzenie", "blizny i rozstępy", "okolica oka: cienie, drobne zmarszczki", "wypadanie włosów"];
  for (let i = 0; i < pnInd.length; i++) {
    const col = i % 2, row = Math.floor(i / 2), x = 5.3 + col * 3.75, y = 2.4 + row * 0.75;
    s.addShape(pres.shapes.OVAL, { x, y: y + 0.02, w: 0.36, h: 0.36, fill: { color: "E3EFE8" }, line: { type: "none" }, objectName: nm("kolo") });
    s.addImage({ data: await ic("LuCheck", HEX.ok), x: x + 0.08, y: y + 0.1, w: 0.2, h: 0.2, objectName: nm("ikona") });
    text(s, pnInd[i], { x: x + 0.5, y: y - 0.02, w: 3.2, h: 0.62, fontSize: 14.5, color: S.ink });
  }
  text(s, "PRZYKŁADY", { x: 5.3, y: 5.55, w: 3, h: 0.3, fontSize: 11, bold: true, color: S.goldInk, charSpacing: 3 });
  ["Croma PhilArt", "Nucleofill", "Rejuran"].forEach((t, i) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 5.3 + i * 2.15, y: 5.95, w: 2.0, h: 0.5, rectRadius: 0.25, fill: { color: S.blush }, line: { type: "none" }, objectName: nm("chip") });
    text(s, t, { x: 5.3 + i * 2.15, y: 5.95, w: 2.0, h: 0.5, fontSize: 14, color: S.ink, align: "center", valign: "middle" });
  });

  // ================= 19. AMINOKWASY + HA =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Preparaty" });
  eyebrowTitle(s, "03 · PREPARATY", "Aminokwasy + HA: bioregeneracja");
  const node = (x, y, w, h, t, sub, style) => {
    const dark = style === "dark", tint = style === "tint";
    card(s, x, y, w, h, { fill: dark ? S.ground : tint ? S.blush : S.white, noLine: dark || tint });
    text(s, t, { x: x + 0.3, y: y + 0.2, w: w - 0.6, h: 0.45, fontFace: "Cambria", fontSize: 19, color: dark ? S.white : S.ink });
    text(s, sub, { x: x + 0.3, y: y + 0.68, w: w - 0.6, h: h - 0.8, fontSize: 12.5, color: dark ? S.gold : S.muted });
  };
  const arrow = (A, B) => {
    const up = B[1] < A[1];
    s.addShape(pres.shapes.LINE, { x: A[0], y: Math.min(A[1], B[1]), w: B[0] - A[0], h: Math.abs(B[1] - A[1]), flipV: up, line: { color: HEX.gold, width: 1.75, endArrowType: "triangle" }, objectName: nm("strzalka") });
  };
  node(M, 1.95, 3.3, 1.35, "Aminokwasy", "substraty do syntezy kolagenu i elastyny, podane do skóry właściwej");
  node(M, 3.75, 3.3, 1.35, "Kwas hialuronowy", "nawilżenie, ujędrnienie, sprężystość");
  node(4.6, 1.95, 3.2, 1.35, "Fibroblasty", "pobudzone do pracy", "tint");
  node(4.6, 3.75, 3.2, 1.35, "Środowisko", "sprzyjające regeneracji tkanek", "tint");
  node(8.6, 2.85, W - M - 8.6, 1.35, "Odbudowa macierzy", "pozakomórkowej i lepsze nawilżenie", "dark");
  arrow([3.9, 2.62], [4.6, 2.62]); arrow([3.9, 4.42], [4.6, 4.42]);
  arrow([7.8, 2.62], [8.6, 3.52]); arrow([7.8, 4.42], [8.6, 3.52]);
  card(s, M, 5.4, 8.5, 1.15, { fill: S.blush, noLine: true });
  s.addImage({ data: await ic("LuCalendarClock", HEX.goldInk), x: M + 0.35, y: 5.75, w: 0.44, h: 0.44, objectName: "ikona-jalupro" });
  text(s, "Jalupro: przygotowanie przed innymi zabiegami estetycznymi, terapia wspomagająca po zabiegach albo przedłużenie ich efektów.", { x: M + 1.05, y: 5.4, w: 7.25, h: 1.15, fontSize: 14, color: S.ink, valign: "middle" });
  text(s, "PRZYKŁADY", { x: 9.4, y: 5.4, w: 3, h: 0.3, fontSize: 11, bold: true, color: S.goldInk, charSpacing: 3 });
  ["Sunekos", "Jalupro"].forEach((t, i) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 9.4 + i * 1.7, y: 5.8, w: 1.55, h: 0.5, rectRadius: 0.25, fill: { color: S.blush }, line: { type: "none" }, objectName: nm("chip") });
    text(s, t, { x: 9.4 + i * 1.7, y: 5.8, w: 1.55, h: 0.5, fontSize: 14, color: S.ink, align: "center", valign: "middle" });
  });

  // ================= 20. KOLAGEN =================
  s = pres.addSlide({ masterName: "Tresc", sectionTitle: "Preparaty" });
  eyebrowTitle(s, "03 · PREPARATY", "Kolagen");
  card(s, M, 1.85, 4.3, 4.7, { fill: S.ground, noLine: true });
  text(s, "FORMA", { x: M + 0.4, y: 2.15, w: 3.5, h: 0.3, fontSize: 11, bold: true, color: S.gold, charSpacing: 3 });
  text(s, "Tropokolagen", { x: M + 0.4, y: 2.6, w: 3.6, h: 0.8, fontFace: "Cambria", fontSize: 34, color: S.white });
  text(s, "podstawowa jednostka budulcowa włókien kolagenowych", { x: M + 0.4, y: 3.5, w: 3.5, h: 1.0, fontSize: 14, color: "D9CCC9" });
  ["MD-Tissue", "MD-Matrix", "MD-Muscle"].forEach((t, i) => {
    const y = 1.85 + i * 1.6, x = 5.3;
    card(s, x, y, W - M - x, 1.45);
    text(s, "GUNA", { x: x + 0.4, y: y + 0.28, w: 3, h: 0.28, fontSize: 11, bold: true, color: S.goldInk, charSpacing: 3 });
    text(s, t, { x: x + 0.4, y: y + 0.6, w: 6, h: 0.6, fontFace: "Cambria", fontSize: 28, color: S.ink });
  });

  // ================= 21. THANK YOU =================
  pres.addSection({ title: "Zakończenie" });
  s = pres.addSlide({ masterName: "Ciemny", sectionTitle: "Zakończenie" });
  text(s, "Dziękuję za uwagę", { x: M + 0.1, y: 2.3, w: 7.2, h: 2.0, fontFace: "Cambria", fontSize: 60, color: S.white, lineSpacingMultiple: 0.95 });
  text(s, "lek. dent. Marcelina Kalita", { x: M + 0.1, y: 4.55, w: 6.5, h: 0.45, fontFace: "Cambria", italic: true, fontSize: 22, color: S.gold });
  text(s, "Zeskanuj kod, żeby obserwować na Instagramie", { x: M + 0.1, y: 5.15, w: 6.5, h: 0.35, fontSize: 14, color: "D9CCC9" });
  card(s, 8.85, 1.35, 3.6, 4.8, { fill: S.white, noLine: true, r: 0.2, name: "karta-qr" });
  s.addImage({ path: "qr.png", x: 9.15, y: 1.65, w: 3.0, h: 3.0 * 476 / 437, objectName: "kod-qr", altText: "Kod QR do profilu na Instagramie @dr.m.kalita" });

  await pres.writeFile({ fileName: "STYMULATORY_TKANKOWE_premium.pptx" });
  await applyTheme("STYMULATORY_TKANKOWE_premium.pptx", THEME);
  console.log("ok");
})();

```

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

**Claude shared: STYMULATORY_TKANKOWE_premium.pptx, STYMULATORY_TKANKOWE_premium.pdf**

Stymulatory tkankowe są gotowe: 21 slajdów w tym samym stylu co pozostałe prezentacje. PPTX i PDF zapisałem w folderze **Stymulatory tkankowe/**, a oryginał leży nietknięty.

**Co się zmieniło**
- **Układ:** prezentacja ma trzy działy: Podstawy, Anatomia starzenia i Preparaty. Usunąłem dwa zdublowane slajdy („Podział” i „Polinukleotydy” były w oryginale po dwa razy) oraz ukryty pod zdjęciem schemat PRP, który został tam z innej prezentacji.
- **Grubość skóry:** tabelka zrobiona ze zrzutu ekranu jest teraz wykresem słupkowym (skóra i tkanka podskórna dla 7 okolic) z dwoma wnioskami obok. Skóra ma wszędzie około 1,5–2 mm, a tkanka podskórna różni się nawet kilkukrotnie.
- **Podział na miękkie i twarde:** dwie karty z substancjami jako etykietami i osią od szybkiej do powolnej degradacji.
- **Przedziały tłuszczowe:** lista 14 przedziałów, wcześniej wklejona jako czarny obrazek, jest teraz zwykłym tekstem obok jej ryciny głowy.
- **Profhilo Structura:** skład pokazany na schemacie: H-HA i L-HA z masą cząsteczkową, razem 90 mg w 2 ml, czyli 4,5%. Obok są typy starzenia sinker i sagger.
- **Aminokwasy + HA:** opis zamieniłem na schemat przyczyn: aminokwasy pobudzają fibroblasty, HA tworzy środowisko, a efektem jest odbudowa macierzy.
- **Kości i trójkąt młodości:** te same ryciny i opisy co w wolumetrii, żeby obie prezentacje mówiły to samo.
- **Literówki:** poprawione m.in. „konieczna seria zabiegoów”, „stabilizowamy”, „kwa polimlekowy”, „Potączenie”, „materiat”. Oczywiste błędy w nazwach preparatów też: „PhillArt” to Croma PhilArt, a „Nucleofil” to Nucleofill.

**Do sprawdzenia przez Marcelinę**
- **Zdanie o Jalupro:** w oryginale było niezrozumiałe słowo „tulowy”. Zostawiłem wersję „przygotowanie przed innymi zabiegami, terapia wspomagająca po zabiegach albo przedłużenie ich efektów”. Jeśli chodziło o konkretny zabieg, np. laser, trzeba to dopisać.
- **Dane o grubości skóry** wziąłem z jej tabelki, ale nie było przy niej źródła. Pod wykresem napisałem, skąd są liczby. Jeśli wie, z jakiej to pracy, warto wpisać autorów.
- **Puste slajdy:** Kolagen (same nazwy produktów) i Baby Glow (sam preparat i zdjęcie) nadal są bardzo krótkie. Do kart MD-Tissue, MD-Matrix i MD-Muscle dopisałem producenta (GUNA) i jedno zdanie o tropokolagenie. Na tych dwóch slajdach nie ma jednak nic o mechanizmie, wskazaniach ani technice. Mogę je uzupełnić z PubMed tak samo jak wolumetrię.

[attachment: body.js]
