const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const { FaRocket, FaCheckCircle } = require("react-icons/fa");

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
  const NAVY = "0B1120";
  const GOLD = "CBAE5D";
  const WHITE = "FFFFFF";
  const GRAY = "8899AA";
  const DARK_CARD = "161E30";
  const HEADLINE = "Georgia";
  const BODY = "Calibri";

  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9";
  pres.author = "Zenit Labs";
  pres.title = "Zenit Labs — The Ask";

  let s = pres.addSlide();
  s.background = { color: NAVY };

  // Top gold line
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: GOLD } });

  // Category label
  s.addText("THE ASK", {
    x: 0.8, y: 0.3, w: 3, h: 0.3,
    fontFace: BODY, fontSize: 10, color: GOLD, charSpacing: 4, bold: true, margin: 0
  });

  // Headline
  s.addText("AccelBoost grant: up to 400,000 PLN", {
    x: 0.8, y: 0.55, w: 8, h: 0.6,
    fontFace: HEADLINE, fontSize: 28, color: WHITE, bold: true, margin: 0
  });

  // ---- LEFT SIDE: Budget breakdown ----
  const budgetX = 0.8;
  const budgetY = 1.5;
  const budgetW = 4.5;

  // Budget card
  s.addShape(pres.shapes.RECTANGLE, {
    x: budgetX, y: budgetY, w: budgetW, h: 3.0,
    fill: { color: DARK_CARD }
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: budgetX, y: budgetY, w: 0.05, h: 3.0,
    fill: { color: GOLD }
  });

  s.addText("BUDGET ALLOCATION", {
    x: budgetX + 0.25, y: budgetY + 0.15, w: 3, h: 0.25,
    fontFace: BODY, fontSize: 9, color: GOLD, charSpacing: 3, bold: true, margin: 0
  });

  const items = [
    { amount: "125,000 PLN", label: "Product & technology", desc: "Platform scaling, developer hire, infrastructure" },
    { amount: "95,000 PLN", label: "Content & expert validation", desc: "LDEK question bank, faculty review process" },
    { amount: "50,000 PLN", label: "Team & operations", desc: "Company registration, core team compensation" },
    { amount: "69,000 PLN", label: "Growth & expansion", desc: "Ambassador network, social media, university partnerships" }
  ];

  for (let i = 0; i < items.length; i++) {
    const iy = budgetY + 0.55 + i * 0.6;
    const item = items[i];

    // Amount
    s.addText(item.amount, {
      x: budgetX + 0.25, y: iy, w: 1.4, h: 0.25,
      fontFace: BODY, fontSize: 13, color: GOLD, bold: true, margin: 0, valign: "middle"
    });

    // Label
    s.addText(item.label, {
      x: budgetX + 1.7, y: iy, w: 2.5, h: 0.25,
      fontFace: BODY, fontSize: 11, color: WHITE, bold: true, margin: 0, valign: "middle"
    });

    // Description
    s.addText(item.desc, {
      x: budgetX + 1.7, y: iy + 0.22, w: 2.5, h: 0.22,
      fontFace: BODY, fontSize: 8.5, color: GRAY, margin: 0
    });

    // Separator line (except last)
    if (i < items.length - 1) {
      s.addShape(pres.shapes.RECTANGLE, {
        x: budgetX + 0.25, y: iy + 0.5, w: budgetW - 0.5, h: 0.005,
        fill: { color: "2A3550" }
      });
    }
  }

  // ---- RIGHT SIDE: Post-grant milestones ----
  const milX = 5.6;
  const milY = 1.5;
  const milW = 3.8;

  s.addShape(pres.shapes.RECTANGLE, {
    x: milX, y: milY, w: milW, h: 3.0,
    fill: { color: DARK_CARD }
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: milX, y: milY, w: milW, h: 0.05,
    fill: { color: GOLD }
  });

  const rocketIcon = await iconToBase64Png(FaRocket, GOLD, 256);
  s.addImage({ data: rocketIcon, x: milX + 0.2, y: milY + 0.2, w: 0.25, h: 0.25 });

  s.addText("POST-GRANT MILESTONES", {
    x: milX + 0.55, y: milY + 0.15, w: 3, h: 0.3,
    fontFace: BODY, fontSize: 9, color: GOLD, charSpacing: 3, bold: true, margin: 0, valign: "middle"
  });

  const checkIcon = await iconToBase64Png(FaCheckCircle, GOLD, 256);

  const milestones = [
    { date: "Sep 2026", text: "Kurs na LDEK national launch" },
    { date: "Sep 2026", text: "First profitable month (base scenario)" },
    { date: "Jul 2027", text: "Full investment payback" },
    { date: "Sep 2027", text: "50% LDEK market penetration\n~900 active subscribers" }
  ];

  for (let i = 0; i < milestones.length; i++) {
    const my = milY + 0.6 + i * 0.58;
    const m = milestones[i];

    s.addImage({ data: checkIcon, x: milX + 0.2, y: my + 0.03, w: 0.2, h: 0.2 });

    s.addText(m.date, {
      x: milX + 0.5, y: my, w: 1.1, h: 0.25,
      fontFace: BODY, fontSize: 10, color: GOLD, bold: true, margin: 0, valign: "middle"
    });

    s.addText(m.text, {
      x: milX + 1.6, y: my, w: 2.0, h: 0.45,
      fontFace: BODY, fontSize: 10, color: WHITE, margin: 0, valign: "top"
    });

    if (i < milestones.length - 1) {
      s.addShape(pres.shapes.RECTANGLE, {
        x: milX + 0.2, y: my + 0.48, w: milW - 0.4, h: 0.005,
        fill: { color: "2A3550" }
      });
    }
  }

  // Bottom insight line
  s.addText("Pre-seed need: 291,000 PLN. AccelBoost covers this fully + provides runway for accelerated IPA development.", {
    x: 0.8, y: 4.75, w: 8.4, h: 0.4,
    fontFace: BODY, fontSize: 10.5, color: GRAY, italic: true, margin: 0
  });

  // Bottom gold line
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.585, w: 10, h: 0.04, fill: { color: GOLD } });

  await pres.writeFile({ fileName: "/home/claude/ZenitLabs_TheAsk.pptx" });
  console.log("Done");
}

main().catch(e => { console.error(e); process.exit(1); });
