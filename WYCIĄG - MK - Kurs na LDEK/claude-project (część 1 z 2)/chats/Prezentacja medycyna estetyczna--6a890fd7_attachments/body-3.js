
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
