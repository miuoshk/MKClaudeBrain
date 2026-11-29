const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const { FaExclamationTriangle, FaFlask, FaUserMd, FaClock, FaArrowRight, FaDatabase, FaBrain, FaChartLine, FaHandshake, FaCogs } = require("react-icons/fa");

function renderIconSvg(IconComponent, color, size = 256) {
  return ReactDOMServer.renderToStaticMarkup(
    React.createElement(IconComponent, { color, size: String(size) })
  );
}

async function iconToBase64Png(IconComponent, color, size = 256) {
  const svg = renderIconSvg(IconComponent, color, size);
  const pngBuffer = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + pngBuffer.toString("base64");
}

async function main() {
  // Brand colors
  const NAVY = "0B1120";
  const NAVY_LIGHT = "131B2E";
  const GOLD = "CBAE5D";
  const WHITE = "FFFFFF";
  const GRAY = "8899AA";
  const DARK_CARD = "161E30";
  const RED_ACCENT = "E74C3C";
  const GREEN_ACCENT = "2ECC71";

  // Fonts
  const HEADLINE = "Georgia";
  const BODY = "Calibri";

  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9";
  pres.author = "Zenit Labs";
  pres.title = "Zenit Labs — AccelBoost Pitch Deck";

  // Helper for consistent shadow
  const makeShadow = () => ({ type: "outer", blur: 8, offset: 3, angle: 135, color: "000000", opacity: 0.3 });

  // ================================================================
  // SLIDE 1 — TITLE
  // ================================================================
  let s1 = pres.addSlide();
  s1.background = { color: NAVY };

  // Subtle gold accent line at top
  s1.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: GOLD } });

  // Main title — "Zenit Labs" in gold
  s1.addText("Zenit\nLabs", {
    x: 0.8, y: 0.8, w: 5, h: 2.8,
    fontFace: HEADLINE, fontSize: 72, color: GOLD, bold: true,
    lineSpacingMultiple: 0.85, align: "left", valign: "top", margin: 0
  });

  // Subline
  s1.addText("Training competent dentists\nfor Poland's healthcare system.", {
    x: 0.8, y: 3.5, w: 5, h: 1,
    fontFace: BODY, fontSize: 20, color: WHITE, align: "left", valign: "top", margin: 0
  });

  // Bottom left — AccelBoost info
  s1.addText([
    { text: "AccelBoost 7th Batch", options: { bold: true, breakLine: true, fontSize: 11 } },
    { text: "Technology Recipient Path — Aigorithmics Sp. z o.o.", options: { fontSize: 10 } }
  ], {
    x: 0.8, y: 4.8, w: 4, h: 0.6,
    fontFace: BODY, color: GRAY, align: "left", valign: "bottom", margin: 0
  });

  // Right side — EEC badge area (card style)
  s1.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 6.2, y: 3.6, w: 3.3, h: 1.0,
    fill: { color: DARK_CARD }, rectRadius: 0.08
  });
  s1.addText([
    { text: "EEC STARTUP CHALLENGE 2026", options: { bold: true, fontSize: 10, breakLine: true, color: GOLD } },
    { text: "Semifinalist — Top 80 startups in Poland", options: { fontSize: 9, color: GRAY } }
  ], {
    x: 6.4, y: 3.65, w: 2.9, h: 0.9,
    fontFace: BODY, align: "left", valign: "middle", margin: 0
  });

  // Right side — decorative vertical gold bar
  s1.addShape(pres.shapes.RECTANGLE, { x: 6.0, y: 3.6, w: 0.06, h: 1.0, fill: { color: GOLD } });

  // Bottom gold line
  s1.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.585, w: 10, h: 0.04, fill: { color: GOLD } });


  // ================================================================
  // SLIDE 2 — THREE CRISES (Problem)
  // ================================================================
  let s2 = pres.addSlide();
  s2.background = { color: NAVY };
  s2.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: GOLD } });

  // Category label
  s2.addText("PROBLEM", {
    x: 0.8, y: 0.3, w: 3, h: 0.3,
    fontFace: BODY, fontSize: 10, color: GOLD, charSpacing: 4, bold: true, margin: 0
  });

  // Headline
  s2.addText("Three crises are converging\nin Polish dental education.", {
    x: 0.8, y: 0.55, w: 8, h: 0.9,
    fontFace: HEADLINE, fontSize: 28, color: WHITE, bold: true, margin: 0
  });

  // Three crisis cards
  const crisisY = 1.7;
  const cardW = 2.7;
  const cardH = 2.0;
  const cardGap = 0.15;

  const crises = [
    { num: "01", title: "The exam is changing.", body: "Project UD384 (March 2026):\nLDEK moves to 100% secret\nquestions. The memorization\nera is over.", icon: FaFlask },
    { num: "02", title: "Clinical exposure collapsed.", body: "3rd-year dental students now\ntreat as few as 2 patients\nper academic year.", icon: FaUserMd },
    { num: "03", title: "Internship safety net cut.", body: "Post-graduation internship\ncut from 12 to 6 months\n(UD384). Savings: 683M PLN.", icon: FaClock }
  ];

  const icons = {};
  for (const c of crises) {
    icons[c.num] = await iconToBase64Png(c.icon, GOLD, 256);
  }

  for (let i = 0; i < 3; i++) {
    const cx = 0.8 + i * (cardW + cardGap);
    const c = crises[i];

    // Card background
    s2.addShape(pres.shapes.RECTANGLE, {
      x: cx, y: crisisY, w: cardW, h: cardH,
      fill: { color: DARK_CARD }
    });

    // Gold left accent
    s2.addShape(pres.shapes.RECTANGLE, {
      x: cx, y: crisisY, w: 0.05, h: cardH,
      fill: { color: GOLD }
    });

    // Icon
    s2.addImage({ data: icons[c.num], x: cx + 0.2, y: crisisY + 0.15, w: 0.3, h: 0.3 });

    // Number
    s2.addText(c.num, {
      x: cx + 0.6, y: crisisY + 0.15, w: 0.5, h: 0.3,
      fontFace: BODY, fontSize: 12, color: GOLD, bold: true, margin: 0, valign: "middle"
    });

    // Crisis title
    s2.addText(c.title, {
      x: cx + 0.2, y: crisisY + 0.55, w: cardW - 0.4, h: 0.35,
      fontFace: BODY, fontSize: 13, color: WHITE, bold: true, margin: 0
    });

    // Crisis body
    s2.addText(c.body, {
      x: cx + 0.2, y: crisisY + 0.9, w: cardW - 0.4, h: 1.0,
      fontFace: BODY, fontSize: 10, color: GRAY, margin: 0
    });
  }

  // Right side — stat callouts
  const statX = 8.9;

  // Stat card 1
  s2.addShape(pres.shapes.RECTANGLE, {
    x: statX - 0.05, y: crisisY, w: 1.3, h: 0.9,
    fill: { color: DARK_CARD }
  });
  s2.addText("77%", {
    x: statX, y: crisisY + 0.0, w: 1.1, h: 0.45,
    fontFace: HEADLINE, fontSize: 30, color: GOLD, bold: true, align: "center", margin: 0
  });
  s2.addText("report psychological\ndifficulties", {
    x: statX - 0.05, y: crisisY + 0.45, w: 1.2, h: 0.4,
    fontFace: BODY, fontSize: 7.5, color: GRAY, align: "center", margin: 0
  });

  // Stat card 2
  s2.addShape(pres.shapes.RECTANGLE, {
    x: statX - 0.05, y: crisisY + 1.05, w: 1.3, h: 0.9,
    fill: { color: DARK_CARD }
  });
  s2.addText("93%", {
    x: statX, y: crisisY + 1.05, w: 1.1, h: 0.45,
    fontFace: HEADLINE, fontSize: 30, color: GOLD, bold: true, align: "center", margin: 0
  });
  s2.addText("report severe\nexam stress", {
    x: statX - 0.05, y: crisisY + 1.5, w: 1.2, h: 0.4,
    fontFace: BODY, fontSize: 7.5, color: GRAY, align: "center", margin: 0
  });

  // Source
  s2.addText("Fundacja Polki w Medycynie, 2025, n=726", {
    x: 0.8, y: 5.15, w: 5, h: 0.3,
    fontFace: BODY, fontSize: 8, color: GRAY, italic: true, margin: 0
  });

  s2.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.585, w: 10, h: 0.04, fill: { color: GOLD } });


  // ================================================================
  // SLIDE 3 — TIMING & MARKET (Why now)
  // ================================================================
  let s3 = pres.addSlide();
  s3.background = { color: NAVY };
  s3.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: GOLD } });

  s3.addText("TIMING", {
    x: 0.8, y: 0.3, w: 3, h: 0.3,
    fontFace: BODY, fontSize: 10, color: GOLD, charSpacing: 4, bold: true, margin: 0
  });

  s3.addText("The regulatory window is open —\nand closing for incumbents.", {
    x: 0.8, y: 0.55, w: 8, h: 0.9,
    fontFace: HEADLINE, fontSize: 28, color: WHITE, bold: true, margin: 0
  });

  // Timeline
  const tlY = 1.8;
  const tlH = 2.4;

  // Vertical timeline line
  s3.addShape(pres.shapes.RECTANGLE, {
    x: 1.6, y: tlY, w: 0.03, h: tlH,
    fill: { color: GOLD }
  });

  const timelineItems = [
    { date: "MAR 2026", text: "Project UD384 published — 100% secret\nquestions for LEK/LDEK confirmed", highlight: true },
    { date: "Q2 2026", text: "UD384 adoption by Council of Ministers\nexpected", highlight: false },
    { date: "SEP 2026", text: "Kurs na LDEK launches — first cohort", highlight: true },
    { date: "2027+", text: "Internship cut to 6 months takes effect.\nOld prep tools become obsolete.", highlight: false }
  ];

  for (let i = 0; i < timelineItems.length; i++) {
    const item = timelineItems[i];
    const iy = tlY + i * (tlH / 4) + 0.05;

    // Dot on timeline
    s3.addShape(pres.shapes.OVAL, {
      x: 1.48, y: iy + 0.05, w: 0.27, h: 0.27,
      fill: { color: item.highlight ? GOLD : DARK_CARD },
      line: { color: GOLD, width: 1.5 }
    });

    // Date label
    s3.addText(item.date, {
      x: 0.3, y: iy, w: 1.1, h: 0.35,
      fontFace: BODY, fontSize: 10, color: item.highlight ? GOLD : GRAY,
      bold: true, align: "right", valign: "middle", margin: 0
    });

    // Description
    s3.addText(item.text, {
      x: 2.0, y: iy, w: 4.0, h: 0.5,
      fontFace: BODY, fontSize: 10.5, color: WHITE, valign: "middle", margin: 0
    });
  }

  // Right side — Market size card
  const mktX = 6.5;
  const mktY = 1.8;

  s3.addShape(pres.shapes.RECTANGLE, {
    x: mktX, y: mktY, w: 3.0, h: 2.6,
    fill: { color: DARK_CARD }
  });
  s3.addShape(pres.shapes.RECTANGLE, {
    x: mktX, y: mktY, w: 0.05, h: 2.6,
    fill: { color: GOLD }
  });

  s3.addText("MARKET SIZE", {
    x: mktX + 0.3, y: mktY + 0.15, w: 2.5, h: 0.25,
    fontFace: BODY, fontSize: 9, color: GOLD, charSpacing: 3, bold: true, margin: 0
  });

  // LDEK
  s3.addText("~3,500", {
    x: mktX + 0.3, y: mktY + 0.5, w: 2.5, h: 0.45,
    fontFace: HEADLINE, fontSize: 32, color: WHITE, bold: true, margin: 0
  });
  s3.addText("LDEK candidates / year", {
    x: mktX + 0.3, y: mktY + 0.95, w: 2.5, h: 0.25,
    fontFace: BODY, fontSize: 10, color: GRAY, margin: 0
  });

  // Divider
  s3.addShape(pres.shapes.RECTANGLE, {
    x: mktX + 0.3, y: mktY + 1.3, w: 2.3, h: 0.01,
    fill: { color: GRAY }
  });

  // LEK
  s3.addText("20,000+", {
    x: mktX + 0.3, y: mktY + 1.45, w: 2.5, h: 0.45,
    fontFace: HEADLINE, fontSize: 32, color: WHITE, bold: true, margin: 0
  });
  s3.addText("LEK candidates / year\n(expansion target)", {
    x: mktX + 0.3, y: mktY + 1.9, w: 2.5, h: 0.4,
    fontFace: BODY, fontSize: 10, color: GRAY, margin: 0
  });

  // Bottom insight
  s3.addText("Every existing competitor was built for the question-bank model.\nWe are launching as that model becomes obsolete.", {
    x: 0.8, y: 4.6, w: 8, h: 0.6,
    fontFace: BODY, fontSize: 11, color: WHITE, italic: true, margin: 0
  });

  s3.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.585, w: 10, h: 0.04, fill: { color: GOLD } });


  // ================================================================
  // SLIDE 4 — AIGORITHMICS COLLABORATION
  // ================================================================
  let s4 = pres.addSlide();
  s4.background = { color: NAVY };
  s4.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: GOLD } });

  s4.addText("ACCELBOOST — TECHNOLOGY RECIPIENT PATH", {
    x: 0.8, y: 0.3, w: 8, h: 0.3,
    fontFace: BODY, fontSize: 10, color: GOLD, charSpacing: 3, bold: true, margin: 0
  });

  s4.addText("Proposed collaboration\nwith Aigorithmics.", {
    x: 0.8, y: 0.55, w: 8, h: 0.9,
    fontFace: HEADLINE, fontSize: 28, color: WHITE, bold: true, margin: 0
  });

  // Aigorithmics requirement quote
  s4.addShape(pres.shapes.RECTANGLE, {
    x: 0.8, y: 1.55, w: 8.4, h: 0.65,
    fill: { color: DARK_CARD }
  });
  s4.addShape(pres.shapes.RECTANGLE, {
    x: 0.8, y: 1.55, w: 0.05, h: 0.65,
    fill: { color: GOLD }
  });
  s4.addText("\"Development of intelligent systems to support educational processes using data analysis of\nparticipant activity and progress in digital environments to optimize teaching effectiveness.\"", {
    x: 1.1, y: 1.55, w: 7.9, h: 0.65,
    fontFace: BODY, fontSize: 10, color: GRAY, italic: true, valign: "middle", margin: 0
  });
  s4.addText("— Aigorithmics, AccelBoost partner requirement", {
    x: 7.0, y: 2.05, w: 2.5, h: 0.2,
    fontFace: BODY, fontSize: 7, color: GRAY, align: "right", margin: 0
  });

  // Two columns: Phase 1 and Phase 2
  const colY = 2.5;
  const colW = 3.9;
  const colH = 2.3;

  // Phase 1 card
  s4.addShape(pres.shapes.RECTANGLE, {
    x: 0.8, y: colY, w: colW, h: colH,
    fill: { color: DARK_CARD }
  });
  s4.addShape(pres.shapes.RECTANGLE, {
    x: 0.8, y: colY, w: colW, h: 0.05,
    fill: { color: GOLD }
  });

  const dbIcon = await iconToBase64Png(FaCogs, GOLD, 256);
  s4.addImage({ data: dbIcon, x: 1.0, y: colY + 0.2, w: 0.28, h: 0.28 });

  s4.addText("Phase 1 — Product Development", {
    x: 1.4, y: colY + 0.15, w: 3.0, h: 0.35,
    fontFace: BODY, fontSize: 12, color: GOLD, bold: true, margin: 0, valign: "middle"
  });

  s4.addText("Months 1-3", {
    x: 1.0, y: colY + 0.5, w: 3.0, h: 0.25,
    fontFace: BODY, fontSize: 9, color: GRAY, margin: 0
  });

  s4.addText([
    { text: "Integrate ML pipeline with 790k+\ninteraction dataset", options: { bullet: true, breakLine: true } },
    { text: "", options: { breakLine: true, fontSize: 4 } },
    { text: "Build predictive models:\npass/fail probability, personalized\nreview scheduling, weak-point\ndetection", options: { bullet: true, breakLine: true } },
    { text: "", options: { breakLine: true, fontSize: 4 } },
    { text: "Deliverable: working ML models\nin staging environment", options: { bullet: true } }
  ], {
    x: 1.0, y: colY + 0.8, w: 3.4, h: 1.4,
    fontFace: BODY, fontSize: 9.5, color: WHITE, margin: 0
  });

  // Phase 2 card
  s4.addShape(pres.shapes.RECTANGLE, {
    x: 5.3, y: colY, w: colW, h: colH,
    fill: { color: DARK_CARD }
  });
  s4.addShape(pres.shapes.RECTANGLE, {
    x: 5.3, y: colY, w: colW, h: 0.05,
    fill: { color: GOLD }
  });

  const chartIcon = await iconToBase64Png(FaChartLine, GOLD, 256);
  s4.addImage({ data: chartIcon, x: 5.5, y: colY + 0.2, w: 0.28, h: 0.28 });

  s4.addText("Phase 2 — Product Testing / PoC", {
    x: 5.9, y: colY + 0.15, w: 3.0, h: 0.35,
    fontFace: BODY, fontSize: 12, color: GOLD, bold: true, margin: 0, valign: "middle"
  });

  s4.addText("Months 4-6", {
    x: 5.5, y: colY + 0.5, w: 3.0, h: 0.25,
    fontFace: BODY, fontSize: 9, color: GRAY, margin: 0
  });

  s4.addText([
    { text: "Deploy ML-enhanced ANTARES\nto live LDEK cohort (Sept 2026)", options: { bullet: true, breakLine: true } },
    { text: "", options: { breakLine: true, fontSize: 4 } },
    { text: "Measure: prediction accuracy,\nengagement impact, pass rate\ndelta vs. control group", options: { bullet: true, breakLine: true } },
    { text: "", options: { breakLine: true, fontSize: 4 } },
    { text: "Deliverable: documented PoC,\npublishable case study,\nproduction-ready ML integration", options: { bullet: true } }
  ], {
    x: 5.5, y: colY + 0.8, w: 3.4, h: 1.4,
    fontFace: BODY, fontSize: 9.5, color: WHITE, margin: 0
  });

  // Mutual value bar at bottom
  s4.addShape(pres.shapes.RECTANGLE, {
    x: 0.8, y: 4.95, w: 8.4, h: 0.5,
    fill: { color: DARK_CARD }
  });

  const hsIcon = await iconToBase64Png(FaHandshake, GOLD, 256);
  s4.addImage({ data: hsIcon, x: 1.0, y: 5.03, w: 0.3, h: 0.3 });

  s4.addText("Aigorithmics: proven AI use case in EdTech ($20B+ market)    |    Zenit Labs: predictive learning engine no competitor can replicate", {
    x: 1.5, y: 4.95, w: 7.5, h: 0.5,
    fontFace: BODY, fontSize: 9.5, color: WHITE, valign: "middle", margin: 0
  });

  s4.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.585, w: 10, h: 0.04, fill: { color: GOLD } });


  // ================================================================
  // WRITE FILE
  // ================================================================
  await pres.writeFile({ fileName: "/home/claude/ZenitLabs_AccelBoost_Slides.pptx" });
  console.log("Done: ZenitLabs_AccelBoost_Slides.pptx");
}

main().catch(e => { console.error(e); process.exit(1); });
