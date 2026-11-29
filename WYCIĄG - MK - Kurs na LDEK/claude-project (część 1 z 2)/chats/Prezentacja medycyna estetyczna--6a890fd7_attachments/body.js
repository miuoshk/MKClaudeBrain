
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
