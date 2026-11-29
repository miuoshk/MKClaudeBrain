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
