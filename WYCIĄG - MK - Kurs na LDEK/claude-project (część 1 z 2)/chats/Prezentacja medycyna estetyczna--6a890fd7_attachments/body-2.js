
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
