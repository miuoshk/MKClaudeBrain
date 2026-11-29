const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const {
  FaUsers,
  FaLaptopCode,
  FaFileContract,
  FaShieldAlt,
  FaCheckCircle,
  FaExclamationTriangle,
  FaArrowRight,
  FaChartLine,
  FaGraduationCap,
  FaLock,
} = require("react-icons/fa");

// ============ BRAND COLORS (Zenit Labs) ============
const BG = "002A27"; // główne tło
const BG_CARD = "0A2322"; // karty
const BG_DEEP = "051615"; // najgłębsze tło
const GOLD = "C9A84C"; // główny akcent
const SAGE = "367368"; // secondary interactive
const CREAM = "F5EBD0"; // kontrastowy tekst
const WHITE = "FFFFFF";
const MUTED = "8FA5A1"; // muted text
const DANGER = "B8594A"; // warning red-ish (mellowed)
const GREEN_OK = "5E9C7F"; // low risk

// ============ ICON HELPERS ============
function renderIconSvg(IconComponent, color = "#000000", size = 256) {
  return ReactDOMServer.renderToStaticMarkup(
    React.createElement(IconComponent, { color, size: String(size) })
  );
}

async function iconPng(IconComponent, color = "#C9A84C", size = 256) {
  const svg = renderIconSvg(IconComponent, color, size);
  const pngBuffer = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + pngBuffer.toString("base64");
}

// ============ BUILD DECK ============
async function build() {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE"; // 13.3" x 7.5" — więcej miejsca
  pres.author = "Zenit Labs";
  pres.title = "Zenit Labs — Propozycja inwestycyjna";

  const W = 13.333;
  const H = 7.5;

  // Pre-render icons
  const iconUsersGold = await iconPng(FaUsers, "#C9A84C", 256);
  const iconLaptopGold = await iconPng(FaLaptopCode, "#C9A84C", 256);
  const iconContractGold = await iconPng(FaFileContract, "#C9A84C", 256);
  const iconShieldGold = await iconPng(FaShieldAlt, "#C9A84C", 256);
  const iconCheckGold = await iconPng(FaCheckCircle, "#C9A84C", 256);
  const iconCheckSage = await iconPng(FaCheckCircle, "#367368", 256);
  const iconArrow = await iconPng(FaArrowRight, "#C9A84C", 256);
  const iconChart = await iconPng(FaChartLine, "#C9A84C", 256);
  const iconWarn = await iconPng(FaExclamationTriangle, "#C9A84C", 256);
  const iconLock = await iconPng(FaLock, "#C9A84C", 256);
  const iconGrad = await iconPng(FaGraduationCap, "#C9A84C", 256);

  // ====================================================================
  // SLAJD 1 — NA CO IDZIE 60 000 PLN
  // ====================================================================
  const s1 = pres.addSlide();
  s1.background = { color: BG };

  // Top strip — brand mark
  s1.addText("ZENIT LABS", {
    x: 0.5, y: 0.35, w: 6, h: 0.35,
    fontFace: "Cambria", fontSize: 11, bold: true,
    color: GOLD, charSpacing: 8, margin: 0,
  });

  s1.addText("1 / 3", {
    x: W - 1.5, y: 0.35, w: 1, h: 0.35,
    fontFace: "Calibri", fontSize: 11,
    color: MUTED, align: "right", margin: 0,
  });

  // Title
  s1.addText("Na co idzie 60 000 PLN", {
    x: 0.5, y: 0.8, w: 10, h: 0.8,
    fontFace: "Cambria", fontSize: 38, bold: true,
    color: CREAM, margin: 0,
  });

  // Subtitle
  s1.addText("Kwiecień–sierpień 2026   ·   5 miesięcy do startu sprzedaży LDEK", {
    x: 0.5, y: 1.65, w: 11, h: 0.4,
    fontFace: "Calibri", fontSize: 15, italic: true,
    color: GOLD, margin: 0,
  });

  // === 4 FILARY w grid 2x2 ===
  const cardY1 = 2.3;
  const cardY2 = 5.0;
  const cardH = 2.5;
  const cardW = 6.1;
  const gapX = 0.25;
  const leftX = 0.5;
  const rightX = leftX + cardW + gapX;

  function pillar(x, y, iconData, title, total, percent, lines) {
    // Card background
    s1.addShape(pres.shapes.RECTANGLE, {
      x, y, w: cardW, h: cardH,
      fill: { color: BG_CARD },
      line: { color: SAGE, width: 0.75 },
    });

    // Icon circle
    s1.addShape(pres.shapes.OVAL, {
      x: x + 0.3, y: y + 0.3, w: 0.7, h: 0.7,
      fill: { color: BG_DEEP },
      line: { color: GOLD, width: 1 },
    });
    s1.addImage({
      data: iconData,
      x: x + 0.48, y: y + 0.48, w: 0.34, h: 0.34,
    });

    // Filar name
    s1.addText(title, {
      x: x + 1.15, y: y + 0.28, w: cardW - 2.5, h: 0.35,
      fontFace: "Cambria", fontSize: 15, bold: true,
      color: CREAM, margin: 0,
    });
    s1.addText(percent, {
      x: x + 1.15, y: y + 0.6, w: cardW - 2.5, h: 0.3,
      fontFace: "Calibri", fontSize: 10,
      color: MUTED, margin: 0, charSpacing: 2,
    });

    // Total amount (big, right side)
    s1.addText(total, {
      x: x + cardW - 2.3, y: y + 0.25, w: 2.0, h: 0.8,
      fontFace: "Cambria", fontSize: 28, bold: true,
      color: GOLD, align: "right", valign: "top", margin: 0,
    });

    // Divider
    s1.addShape(pres.shapes.LINE, {
      x: x + 0.3, y: y + 1.15, w: cardW - 0.6, h: 0,
      line: { color: SAGE, width: 0.5 },
    });

    // Line items
    const lineY0 = y + 1.32;
    lines.forEach((ln, i) => {
      const ly = lineY0 + i * 0.28;
      s1.addText(ln.label, {
        x: x + 0.35, y: ly, w: cardW - 2.0, h: 0.25,
        fontFace: "Calibri", fontSize: 12,
        color: CREAM, margin: 0,
      });
      s1.addText(ln.amount, {
        x: x + cardW - 1.8, y: ly, w: 1.5, h: 0.25,
        fontFace: "Calibri", fontSize: 12, bold: true,
        color: GOLD, align: "right", margin: 0,
      });
    });
  }

  // Filar 1 — LUDZIE I TREŚCI
  pillar(leftX, cardY1, iconUsersGold, "Ludzie i treści", "36 000 PLN", "60% budżetu", [
    { label: "Walidatorki merytoryczne (Kasia + Laura)", amount: "15 000" },
    { label: "Zarząd + HR + IT (Miłosz, Darek, Marcin)", amount: "15 000" },
    { label: "Konsultacje z wykładowcami akademickimi", amount: "4 000" },
    { label: "Materiały referencyjne i podręczniki", amount: "2 000" },
  ]);

  // Filar 2 — TECHNOLOGIA
  pillar(rightX, cardY1, iconLaptopGold, "Technologia", "12 500 PLN", "21% budżetu", [
    { label: "Infrastruktura chmurowa (Supabase, Vercel)", amount: "3 000" },
    { label: "Silnik AI ANTARES (Claude API)", amount: "7 500" },
    { label: "Narzędzia deweloperskie (Cursor)", amount: "2 000" },
  ]);

  // Filar 3 — FORMALNOŚCI
  pillar(leftX, cardY2, iconContractGold, "Formalności", "7 500 PLN", "13% budżetu", [
    { label: "Założenie sp. z o.o. (notariusz, KRS)", amount: "5 000" },
    { label: "Biuro rachunkowe (5 miesięcy)", amount: "2 500" },
  ]);

  // Filar 4 — REZERWA
  pillar(rightX, cardY2, iconShieldGold, "Rezerwa operacyjna", "4 000 PLN", "6% budżetu", [
    { label: "Bufor na nieprzewidziane koszty", amount: "4 000" },
  ]);

  // ====================================================================
  // SLAJD 2 — JAK ODDAJEMY
  // ====================================================================
  const s2 = pres.addSlide();
  s2.background = { color: BG };

  s2.addText("ZENIT LABS", {
    x: 0.5, y: 0.35, w: 6, h: 0.35,
    fontFace: "Cambria", fontSize: 11, bold: true,
    color: GOLD, charSpacing: 8, margin: 0,
  });
  s2.addText("2 / 3", {
    x: W - 1.5, y: 0.35, w: 1, h: 0.35,
    fontFace: "Calibri", fontSize: 11,
    color: MUTED, align: "right", margin: 0,
  });

  s2.addText("Jak oddajemy 60 000 PLN", {
    x: 0.5, y: 0.8, w: 11, h: 0.8,
    fontFace: "Cambria", fontSize: 38, bold: true,
    color: CREAM, margin: 0,
  });

  s2.addText("Dwa scenariusze + bonus lojalnościowy przez 24 miesiące", {
    x: 0.5, y: 1.65, w: 12, h: 0.4,
    fontFace: "Calibri", fontSize: 15, italic: true,
    color: GOLD, margin: 0,
  });

  // === DWIE KOLUMNY SCENARIUSZY ===
  const scY = 2.3;
  const scH = 3.2;
  const scW = 6.1;

  function scenario(x, y, badge, badgeColor, title, subtitle, bullets, outcome) {
    // Card
    s2.addShape(pres.shapes.RECTANGLE, {
      x, y, w: scW, h: scH,
      fill: { color: BG_CARD },
      line: { color: SAGE, width: 0.75 },
    });

    // Badge pill
    s2.addShape(pres.shapes.RECTANGLE, {
      x: x + 0.35, y: y + 0.35, w: 1.8, h: 0.4,
      fill: { color: BG_DEEP },
      line: { color: badgeColor, width: 1 },
    });
    s2.addText(badge, {
      x: x + 0.35, y: y + 0.35, w: 1.8, h: 0.4,
      fontFace: "Cambria", fontSize: 11, bold: true,
      color: badgeColor, align: "center", valign: "middle",
      charSpacing: 4, margin: 0,
    });

    // Title
    s2.addText(title, {
      x: x + 0.35, y: y + 0.85, w: scW - 0.7, h: 0.45,
      fontFace: "Cambria", fontSize: 19, bold: true,
      color: CREAM, margin: 0,
    });

    // Subtitle
    s2.addText(subtitle, {
      x: x + 0.35, y: y + 1.28, w: scW - 0.7, h: 0.35,
      fontFace: "Calibri", fontSize: 12, italic: true,
      color: MUTED, margin: 0,
    });

    // Bullets
    bullets.forEach((b, i) => {
      s2.addText("▸", {
        x: x + 0.35, y: y + 1.75 + i * 0.38, w: 0.25, h: 0.3,
        fontFace: "Calibri", fontSize: 14, bold: true,
        color: GOLD, margin: 0,
      });
      s2.addText(b, {
        x: x + 0.65, y: y + 1.75 + i * 0.38, w: scW - 1.0, h: 0.35,
        fontFace: "Calibri", fontSize: 12.5,
        color: CREAM, margin: 0,
      });
    });

    // Outcome pill at bottom
    s2.addShape(pres.shapes.RECTANGLE, {
      x: x + 0.35, y: y + scH - 0.7, w: scW - 0.7, h: 0.45,
      fill: { color: BG_DEEP },
      line: { color: GOLD, width: 0.75 },
    });
    s2.addText(outcome, {
      x: x + 0.35, y: y + scH - 0.7, w: scW - 0.7, h: 0.45,
      fontFace: "Calibri", fontSize: 11.5, bold: true,
      color: GOLD, align: "center", valign: "middle", margin: 0,
    });
  }

  scenario(
    0.5, scY,
    "SCENARIUSZ  A", GREEN_OK,
    "Grant AccelBoost wchodzi",
    "Decyzja Komitetu ~czerwiec/lipiec 2026",
    [
      "Grant do 400 000 PLN pokrywa cały budżet",
      "Zwrot 60 000 PLN w całości",
      "Termin: natychmiast po wpływie środków",
    ],
    "Pełny zwrot do lipca 2026"
  );

  scenario(
    6.85, scY,
    "SCENARIUSZ  B", DANGER,
    "Grant nie wchodzi",
    "Spłata z przychodów operacyjnych",
    [
      "50% zysku netto z sesji letniej LDEK (wrzesień)",
      "Kontynuacja z kolejnych sesji aż do spłaty",
      "Przy 200 userach ≈ 2–3 sesje i po sprawie",
    ],
    "Spłata: horyzont 6–12 miesięcy"
  );

  // === PANEL BONUSOWY NA DOLE ===
  const bonusY = 5.7;
  const bonusH = 1.35;

  s2.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: bonusY, w: W - 1.0, h: bonusH,
    fill: { color: BG_CARD },
    line: { color: GOLD, width: 1.5 },
  });

  // Gold accent left bar
  s2.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: bonusY, w: 0.15, h: bonusH,
    fill: { color: GOLD },
    line: { type: "none" },
  });

  s2.addText("BONUS  LOJALNOŚCIOWY", {
    x: 0.85, y: bonusY + 0.2, w: 4, h: 0.3,
    fontFace: "Cambria", fontSize: 11, bold: true,
    color: GOLD, charSpacing: 6, margin: 0,
  });

  s2.addText("Po spłacie długu — niezależnie od scenariusza", {
    x: 0.85, y: bonusY + 0.5, w: 7, h: 0.4,
    fontFace: "Cambria", fontSize: 18, bold: true,
    color: CREAM, margin: 0,
  });

  s2.addText("10% zysku netto miesięcznie przez 24 miesiące", {
    x: 0.85, y: bonusY + 0.88, w: 7, h: 0.35,
    fontFace: "Calibri", fontSize: 13.5, italic: true,
    color: MUTED, margin: 0,
  });

  // Right side — equity reminder
  s2.addShape(pres.shapes.RECTANGLE, {
    x: 9.3, y: bonusY + 0.25, w: 3.4, h: bonusH - 0.5,
    fill: { color: BG_DEEP },
    line: { color: SAGE, width: 0.5 },
  });
  s2.addText("+ 10% UDZIAŁÓW W SPÓŁCE", {
    x: 9.3, y: bonusY + 0.32, w: 3.4, h: 0.3,
    fontFace: "Cambria", fontSize: 10.5, bold: true,
    color: GOLD, align: "center", charSpacing: 2, margin: 0,
  });
  s2.addText("niezależnie od spłaty", {
    x: 9.3, y: bonusY + 0.62, w: 3.4, h: 0.3,
    fontFace: "Calibri", fontSize: 11, italic: true,
    color: MUTED, align: "center", margin: 0,
  });

  // ====================================================================
  // SLAJD 3 — RISK MATRIX
  // ====================================================================
  const s3 = pres.addSlide();
  s3.background = { color: BG };

  s3.addText("ZENIT LABS", {
    x: 0.5, y: 0.35, w: 6, h: 0.35,
    fontFace: "Cambria", fontSize: 11, bold: true,
    color: GOLD, charSpacing: 8, margin: 0,
  });
  s3.addText("3 / 3", {
    x: W - 1.5, y: 0.35, w: 1, h: 0.35,
    fontFace: "Calibri", fontSize: 11,
    color: MUTED, align: "right", margin: 0,
  });

  s3.addText("Ryzyka i jak je redukujemy", {
    x: 0.5, y: 0.8, w: 11, h: 0.8,
    fontFace: "Cambria", fontSize: 38, bold: true,
    color: CREAM, margin: 0,
  });

  s3.addText("Co może pójść nie tak — i dlaczego masz spokojnie spać", {
    x: 0.5, y: 1.65, w: 12, h: 0.4,
    fontFace: "Calibri", fontSize: 15, italic: true,
    color: GOLD, margin: 0,
  });

  // === TABELA RYZYK (4 wiersze + nagłówek) ===
  const tableX = 0.5;
  const tableY = 2.4;
  const rowH = 1.02;
  const colW_risk = 3.3;
  const colW_prob = 2.2;
  const colW_impact = 2.2;
  const colW_mitig = W - 1.0 - colW_risk - colW_prob - colW_impact;

  // Header
  const hY = tableY;
  s3.addText("RYZYKO", {
    x: tableX, y: hY, w: colW_risk, h: 0.42,
    fontFace: "Cambria", fontSize: 11, bold: true,
    color: GOLD, charSpacing: 4, margin: 0,
  });
  s3.addText("PRAWDOPODOBIEŃSTWO", {
    x: tableX + colW_risk, y: hY, w: colW_prob, h: 0.42,
    fontFace: "Cambria", fontSize: 11, bold: true,
    color: GOLD, align: "center", charSpacing: 4, margin: 0,
  });
  s3.addText("WPŁYW", {
    x: tableX + colW_risk + colW_prob, y: hY, w: colW_impact, h: 0.42,
    fontFace: "Cambria", fontSize: 11, bold: true,
    color: GOLD, align: "center", charSpacing: 4, margin: 0,
  });
  s3.addText("JAK REDUKUJEMY", {
    x: tableX + colW_risk + colW_prob + colW_impact, y: hY, w: colW_mitig, h: 0.42,
    fontFace: "Cambria", fontSize: 11, bold: true,
    color: GOLD, charSpacing: 4, margin: 0,
  });

  // Divider under header
  s3.addShape(pres.shapes.LINE, {
    x: tableX, y: hY + 0.45, w: W - 1.0, h: 0,
    line: { color: SAGE, width: 1 },
  });

  const risks = [
    {
      risk: "Grant AccelBoost nie wchodzi",
      prob: "ŚREDNIE",
      probColor: GOLD,
      impact: "ŚREDNI",
      impactColor: GOLD,
      mitig: "Plan B w pełni rozpisany: 50% zysku netto z sesji LDEK pokrywa spłatę w 2–3 cyklach",
    },
    {
      risk: "Za mało studentów kupuje subskrypcję",
      prob: "NISKIE",
      probColor: GREEN_OK,
      impact: "WYSOKI",
      impactColor: DANGER,
      mitig: "444 aktywnych userów i 790k odpowiedzi to dowód popytu. Cena startowa 149 PLN i sieć ambasadorów obniżają barierę wejścia",
    },
    {
      risk: "Konkurencja wchodzi w niszę dentystyczną",
      prob: "NISKIE",
      probColor: GREEN_OK,
      impact: "ŚREDNI",
      impactColor: GOLD,
      mitig: "Jesteśmy jedyni dedykowani stomatologom. Duzi gracze budują pod lekarzy — koszt pivotu byłby dla nich zaporowy",
    },
    {
      risk: "Zmiana regulacji LDEK",
      prob: "MINIMALNE",
      probColor: GREEN_OK,
      impact: "NISKI",
      impactColor: GREEN_OK,
      mitig: "UD384 już podpisane i w mocy. LDEK to ustawa — stabilność prawa jest po naszej stronie",
    },
  ];

  const rowY0 = hY + 0.6;
  risks.forEach((r, i) => {
    const y = rowY0 + i * rowH;

    // Alternating background for even rows (subtle)
    if (i % 2 === 0) {
      s3.addShape(pres.shapes.RECTANGLE, {
        x: tableX, y: y - 0.05, w: W - 1.0, h: rowH - 0.05,
        fill: { color: BG_CARD, transparency: 30 },
        line: { type: "none" },
      });
    }

    // Risk name
    s3.addText(r.risk, {
      x: tableX + 0.1, y: y, w: colW_risk - 0.2, h: rowH - 0.1,
      fontFace: "Cambria", fontSize: 14, bold: true,
      color: CREAM, valign: "middle", margin: 0,
    });

    // Probability badge
    s3.addShape(pres.shapes.RECTANGLE, {
      x: tableX + colW_risk + 0.3, y: y + 0.25, w: colW_prob - 0.6, h: 0.42,
      fill: { color: BG_DEEP },
      line: { color: r.probColor, width: 1 },
    });
    s3.addText(r.prob, {
      x: tableX + colW_risk + 0.3, y: y + 0.25, w: colW_prob - 0.6, h: 0.42,
      fontFace: "Cambria", fontSize: 10.5, bold: true,
      color: r.probColor, align: "center", valign: "middle",
      charSpacing: 3, margin: 0,
    });

    // Impact badge
    s3.addShape(pres.shapes.RECTANGLE, {
      x: tableX + colW_risk + colW_prob + 0.3, y: y + 0.25, w: colW_impact - 0.6, h: 0.42,
      fill: { color: BG_DEEP },
      line: { color: r.impactColor, width: 1 },
    });
    s3.addText(r.impact, {
      x: tableX + colW_risk + colW_prob + 0.3, y: y + 0.25, w: colW_impact - 0.6, h: 0.42,
      fontFace: "Cambria", fontSize: 10.5, bold: true,
      color: r.impactColor, align: "center", valign: "middle",
      charSpacing: 3, margin: 0,
    });

    // Mitigation text
    s3.addText(r.mitig, {
      x: tableX + colW_risk + colW_prob + colW_impact + 0.15, y: y + 0.05,
      w: colW_mitig - 0.15, h: rowH - 0.1,
      fontFace: "Calibri", fontSize: 11.5,
      color: CREAM, valign: "middle", margin: 0,
    });

    // Row divider
    if (i < risks.length - 1) {
      s3.addShape(pres.shapes.LINE, {
        x: tableX, y: y + rowH - 0.05, w: W - 1.0, h: 0,
        line: { color: SAGE, width: 0.3, transparency: 60 },
      });
    }
  });

  // Bottom takeaway bar
  const takeY = 6.75;
  s3.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: takeY, w: W - 1.0, h: 0.5,
    fill: { color: BG_DEEP },
    line: { color: GOLD, width: 0.75 },
  });
  s3.addText(
    "Produkt już działa. Rynek już kupuje. Legislacja już po naszej stronie. To nie jest loteria — to domykanie tego co już się kręci.",
    {
      x: 0.5, y: takeY, w: W - 1.0, h: 0.5,
      fontFace: "Calibri", fontSize: 12, italic: true,
      color: CREAM, align: "center", valign: "middle", margin: 0,
    }
  );

  // Save
  await pres.writeFile({ fileName: "/home/claude/Zenit_Labs_Romek_Plansze.pptx" });
  console.log("OK: file written");
}

build().catch((e) => {
  console.error(e);
  process.exit(1);
});
