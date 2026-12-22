// Shared slide kit for the Week 4 decks (copied from Week 3; labs are called "project steps" here) (same modern flat style as Week 1: no shadows, no outlines, soft tinted cards).
// Needs pptxgenjs, react, react-dom, react-icons, sharp, qrcode and @resvg/resvg-js on NODE_PATH.
const path = require("path");
const pptxgen = require("pptxgenjs");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const sharp = require("sharp");

const HEX = { ink: "272727", yellow: "FFE17C", cream: "FFF6CC", purple: "6C4BD8", white: "FFFFFF", muted: "5A5A5A", lilac: "EFEAFB", mint: "E3F6EA", surface: "F3F3F0", line: "E2E2DE", violet: "C9BCF5", coral: "FFE4DC", red: "C0392B", green: "1F8A4C", sky: "E4F0FD" };
const MONO = "Courier New";
const BASE = "https://t4y-discovery-quest.clintjeez.workers.dev";
const ILL = path.join(__dirname, "assets", "illustrations");

// ── Badge images (needs @resvg/resvg-js on NODE_PATH) ──
const { Resvg } = require("@resvg/resvg-js");
const PX = 300;                       // pixels per inch: sharp on projectors and when zoomed
const CAP = 0.716;                    // Arial cap height as a share of the font size
const RSVG = { font: { loadSystemFonts: true, defaultFontFamily: "Arial" } };
const xml = (t) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const badgeCache = new Map();
function textWidth(t, fs, weight) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.ceil(fs * t.length + 40)}" height="${Math.ceil(fs * 2)}"><text x="10" y="${fs * 1.4}" font-family="Arial" font-weight="${weight}" font-size="${fs}">${xml(t)}</text></svg>`;
  const bb = new Resvg(svg, RSVG).innerBBox();
  return bb ? bb.width : 0;
}
function badgePng(text, w, h, fill, color, fontSize, shape, bold) {
  const key = [text, w, h, fill, color, fontSize, shape, bold].join("|");
  if (badgeCache.has(key)) return badgeCache.get(key);
  const W = Math.round(w * PX), H = Math.round(h * PX), weight = bold ? 700 : 400;
  const pad = shape === "circle" ? W * 0.14 : Math.min(H * 0.42, W * 0.1);
  let fs = (fontSize / 72) * PX;
  while (fs > 6 && textWidth(text, fs, weight) > W - 2 * pad) fs *= 0.95;
  const bg = shape === "circle"
    ? `<ellipse cx="${W / 2}" cy="${H / 2}" rx="${W / 2}" ry="${H / 2}" fill="#${fill}"/>`
    : `<rect width="${W}" height="${H}" rx="${Math.min(W, H) / 2}" fill="#${fill}"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${bg}<text x="${W / 2}" y="${(H / 2 + (CAP * fs) / 2).toFixed(1)}" text-anchor="middle" font-family="Arial" font-weight="${weight}" font-size="${fs.toFixed(1)}" fill="#${color}">${xml(text)}</text></svg>`;
  const data = "image/png;base64," + new Resvg(svg, RSVG).render().asPng().toString("base64");
  badgeCache.set(key, data);
  return data;
}

function makeDeck({ title, footer, sections, outcomes, session, totalLabs, labWord = "Lab" }) {
  const QUIZ_URL = `${BASE}/?s=${session}`;
  const QUIZ_QR = path.join(__dirname, "assets", `quiz-qr-${session}.png`);
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9"; // 10 x 5.625 in
  pres.author = "Tech4Youth Cohort 2 Facilitator";
  pres.title = title;
  pres.theme = { headFontFace: "Arial", bodyFontFace: "Arial" };

  async function icon(Comp, color = HEX.ink, size = 256) {
    if (!Comp) throw new Error("Missing icon component");
    const svg = renderToStaticMarkup(React.createElement(Comp, { color: "#" + color, size: String(size) }));
    const buf = await sharp(Buffer.from(svg)).png().toBuffer();
    return "image/png;base64," + buf.toString("base64");
  }

  pres.defineSlideMaster({
    title: "T4Y_TITLE", background: { color: HEX.ink },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 1.45, w: 8.8, h: 1.65, fontSize: 42, bold: true, color: HEX.yellow, valign: "bottom", align: "left", margin: 0 }, text: "" } },
      { placeholder: { options: { name: "body", type: "body", x: 0.6, y: 3.25, w: 8.8, h: 0.9, fontSize: 17, color: HEX.white, valign: "top", margin: 0 }, text: "" } },
    ],
  });
  pres.defineSlideMaster({
    title: "T4Y_DIVIDER", background: { color: HEX.ink },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 1.45, w: 5.0, h: 1.6, fontSize: 36, bold: true, color: HEX.yellow, valign: "bottom", align: "left", margin: 0 }, text: "" } },
      { placeholder: { options: { name: "body", type: "body", x: 0.6, y: 3.2, w: 5.0, h: 1.2, fontSize: 16, color: "DDDDDD", valign: "top", margin: 0 }, text: "" } },
      { text: { text: footer, options: { x: 0.6, y: 5.12, w: 7, h: 0.3, fontSize: 10, color: "BBBBBB", margin: 0 } } },
    ],
    slideNumber: { x: 9.0, y: 5.12, w: 0.5, h: 0.3, fontSize: 10, color: "BBBBBB", align: "right" },
  });
  pres.defineSlideMaster({
    title: "T4Y_CONTENT", background: { color: HEX.white },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.5, w: 9.0, h: 0.55, fontSize: 26, bold: true, color: HEX.ink, valign: "middle", align: "left", margin: 0 }, text: "" } },
      { text: { text: footer, options: { x: 0.5, y: 5.2, w: 7, h: 0.25, fontSize: 9, color: HEX.muted, margin: 0 } } },
    ],
    slideNumber: { x: 9.0, y: 5.2, w: 0.5, h: 0.25, fontSize: 9, color: HEX.muted, align: "right" },
  });

  const K = { pres, HEX, MONO, QUIZ_URL, icon };
  K.card = (s, name, x, y, w, h, fill = HEX.surface) => {
    if (fill === HEX.white) fill = HEX.surface;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.14, fill: { color: fill }, line: { type: "none" }, objectName: name });
  };
  K.txt = (s, text, o) => s.addText(text, { isTextBox: true, margin: 0, color: HEX.ink, fontSize: 14, valign: "top", ...o });
  K.iconCircle = async (s, Comp, x, y, d, bg = HEX.yellow, fg = HEX.ink, name = "icon") => {
    s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: bg }, line: { type: "none" }, objectName: name + " circle" });
    const p = d * 0.22;
    s.addImage({ data: await icon(Comp, fg), x: x + p, y: y + p, w: d - 2 * p, h: d - 2 * p, altText: name, objectName: name });
  };
  // Pills, tags and number circles are drawn as images: PowerPoint, Keynote, Google Slides and LibreOffice each place
  // text inside small shapes differently, so a text-in-shape label never looks centred everywhere. The image centres
  // the text on Arial's cap height, shrinks long labels to fit, and keeps the label as alt text for screen readers.
  K.badge = (s, text, { x, y, w, h, fill, color = HEX.ink, fontSize = 11, shape = "pill", name = "badge", bold = true }) => {
    s.addImage({ data: badgePng(String(text), w, h, fill, color, fontSize, shape, bold), x, y, w, h, altText: String(text), objectName: name });
  };
  K.pill = (s, text, x, y, w, fill = HEX.yellow, color = HEX.ink, h = 0.32) => K.badge(s, text, { x, y, w, h, fill, color, fontSize: 11, name: "pill " + text });
  // Progress tracker (top right): where we are in today's class.
  // Long decks (8+ sections) get narrower pills so the tracker leaves room for the eyebrow.
  const many = sections.length > 7;
  const TW = many ? 0.6 : sections.length > 5 ? 0.74 : 0.82, TG = many ? 0.04 : 0.05;
  const TX0 = 9.5 - sections.length * (TW + TG) + TG;
  K.tracker = (s, section) => {
    const idx = sections.findIndex(x => x[0] === section);
    if (idx < 0) return;
    sections.forEach(([, short], i) => {
      const fill = i === idx ? HEX.ink : i < idx ? HEX.violet : HEX.surface;
      const color = i === idx ? HEX.yellow : i < idx ? HEX.ink : "9A9A9A";
      K.badge(s, short, { x: TX0 + i * (TW + TG), y: 0.24, w: TW, h: 0.24, fill, color, fontSize: many ? 7.5 : 8, name: "progress " + short });
    });
  };
  K.content = (title, section, eyebrow) => {
    const s = pres.addSlide({ masterName: "T4Y_CONTENT", sectionTitle: section });
    K.txt(s, (eyebrow || section).toUpperCase(), { x: 0.5, y: 0.24, w: Math.min(4.4, TX0 - 0.65), h: 0.24, fontSize: many ? 9 : 10, bold: true, color: HEX.purple, charSpacing: many ? 1.5 : 2, valign: "middle", fit: "shrink", objectName: "eyebrow" });
    K.tracker(s, section);
    s.addText(title, { placeholder: "title" });
    return s;
  };
  K.labTag = (s, text) => { const w = 0.5 + text.length * 0.075; K.pill(s, text, 9.5 - w, 0.62, w, HEX.yellow, HEX.ink, 0.32); };
  K.estLines = (t, w, fs) => {
    const cpl = Math.max(6, Math.floor((w * 72) / (fs * 0.47)));
    return String(t).split("\n").reduce((n, p) => n + Math.max(1, Math.ceil(p.length / cpl)), 0);
  };
  K.divider = async (num, title, sub, Comp, section, notes, tag) => {
    const s = pres.addSlide({ masterName: "T4Y_DIVIDER", sectionTitle: section });
    await K.iconCircle(s, Comp, 0.6, 0.75, 0.62, HEX.yellow, HEX.ink, title + " icon");
    K.txt(s, "SECTION " + num, { x: 1.4, y: 0.75, w: 3, h: 0.62, fontSize: 13, bold: true, color: HEX.yellow, charSpacing: 4, valign: "middle" });
    s.addText(title, { placeholder: "title" });
    s.addText(sub, { placeholder: "body" });
    const out = outcomes[num] || [];
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.0, y: 0.75, w: 3.5, h: 3.95, rectRadius: 0.14, fill: { color: "363636" }, line: { type: "none" }, objectName: "outcomes panel" });
    K.txt(s, "YOU WILL BE ABLE TO", { x: 6.25, y: 0.95, w: 3.05, h: 0.4, fontSize: 9.5, bold: true, color: HEX.yellow, charSpacing: 1.5 });
    const fs = 13, lh = fs * 1.2 / 72;
    const hs = out.map(t => K.estLines(t, 2.55, fs) * lh);
    const gap = Math.min(0.4, Math.max(0.15, (3.05 - hs.reduce((a, b) => a + b, 0)) / Math.max(1, out.length)));
    let yy = 1.5;
    out.forEach((t, i) => {
      K.badge(s, "✓", { x: 6.25, y: yy - 0.02, w: 0.26, h: 0.26, fill: HEX.yellow, fontSize: 10, shape: "circle", name: "outcome " + (i + 1) });
      K.txt(s, t, { x: 6.65, y: yy - 0.03, w: 2.65, h: hs[i] + 0.05, fontSize: fs, color: HEX.white });
      yy += hs[i] + gap;
    });
    if (tag) K.pill(s, tag, 0.6, 4.5, 0.4 + tag.length * 0.085, HEX.yellow, HEX.ink, 0.36);
    s.addNotes(notes);
    return s;
  };
  K.chips = (s, list, x, y, maxX, fill = HEX.surface) => {
    let cx = x, cy = y;
    for (const t of list) {
      const w = 0.24 + t.length * 0.072;
      if (cx + w > maxX) { cx = x; cy += 0.42; }
      K.pill(s, t, cx, cy, w, fill, HEX.ink, 0.33);
      cx += w + 0.08;
    }
    return cy + 0.42;
  };
  K.ill = async (s, name, x, y, w, h, alt) => {
    const file = path.join(ILL, name + ".png");
    const m = await sharp(file).metadata();
    const r = m.width / m.height;
    let iw = w, ih = w / r;
    if (ih > h) { ih = h; iw = h * r; }
    s.addImage({ path: file, x: x + (w - iw) / 2, y: y + (h - ih) / 2, w: iw, h: ih, altText: alt || name, objectName: "illustration " + name });
  };
  // Dark code / terminal block. "$ cmd" yellow, "# note" grey, "> out" green, other white.
  K.code = (s, lines, x, y, w, h, fs = 12, title = "Terminal") => {
    K.card(s, "code block", x, y, w, h, HEX.ink);
    K.txt(s, title.toUpperCase(), { x: x + 0.2, y: y + 0.12, w: w - 0.4, h: 0.2, fontSize: 8.5, bold: true, color: "9A9A9A", charSpacing: 2 });
    const runs = [];
    lines.forEach((l, i) => {
      let color = "F2F2F2", t = l;
      if (l.startsWith("$ ")) color = HEX.yellow;
      else if (/^\s*# /.test(l)) color = "9A9A9A";
      else if (l.startsWith("> ")) { color = "9ED9B4"; t = l.slice(2); }
      runs.push({ text: t.replace(/^ +/, m => " ".repeat(m.length)) || " ", options: { color, breakLine: i < lines.length - 1 } });
    });
    s.addText(runs, { isTextBox: true, x: x + 0.2, y: y + 0.38, w: w - 0.4, h: h - 0.5, fontFace: MONO, fontSize: fs, valign: "top", margin: 0, paraSpaceAfter: 2 });
  };
  K.numbered = (s, items, x, y, w, rowH, fs = 12.5, dotFill = HEX.white) => {
    const tw = w - 0.45;
    const fitsAt = (f) => items.every(t => K.estLines(t, tw, f) * f * 1.25 / 72 <= rowH - 0.04);
    while (fs > 9.5 && !fitsAt(fs)) fs -= 0.5;
    items.forEach((t, i) => {
      const yy = y + i * rowH;
      K.badge(s, i + 1, { x, y: yy + (rowH - 0.3) / 2, w: 0.3, h: 0.3, fill: dotFill, fontSize: 11, shape: "circle", name: "step " + (i + 1) });
      K.txt(s, t, { x: x + 0.45, y: yy, w: tw, h: rowH, fontSize: fs, valign: "middle" });
    });
  };
  K.bullets = (s, list, o) => s.addText(list.map((t, i) => (typeof t === "string" ? { text: t, options: { bullet: { indent: 12 }, breakLine: i < list.length - 1 } } : { ...t, options: { bullet: { indent: 12 }, breakLine: i < list.length - 1, ...t.options } })),
    { isTextBox: true, margin: 0, color: HEX.ink, valign: "top", paraSpaceAfter: 6, fontSize: 12.5, ...o });
  K.lab = async ({ section, num, title, mins, where, everyone, stretch, done, notes, fs = 12.5 }) => {
    const s = K.content(`${labWord === "Lab" ? "Lab" : "Step"} ${num} · ${title}`, section, many ? `${labWord} ${num} of ${totalLabs} · hands-on` : `${labWord} ${num} of ${totalLabs} · ${section} · hands-on`);
    K.labTag(s, `${mins} min · ${where}`);
    K.card(s, "everyone track", 0.5, 1.2, 5.65, 3.8, HEX.mint);
    K.pill(s, "EVERYONE TRACK", 0.7, 1.38, 1.75, HEX.green, HEX.white, 0.28);
    K.numbered(s, everyone, 0.7, 1.9, 5.25, 2.95 / everyone.length, fs);
    K.card(s, "stretch track", 6.35, 1.2, 3.15, 2.55, HEX.lilac);
    K.pill(s, "STRETCH CHALLENGE", 6.55, 1.38, 1.95, HEX.purple, HEX.white, 0.28);
    K.bullets(s, stretch, { x: 6.55, y: 1.85, w: 2.8, h: 1.82, fontSize: 11.5 });
    K.card(s, "done when", 6.35, 3.9, 3.15, 1.1, HEX.cream);
    K.txt(s, "✓ DONE WHEN…", { x: 6.55, y: 3.98, w: 2.8, h: 0.22, fontSize: 10, bold: true, color: HEX.green, charSpacing: 1 });
    K.txt(s, done, { x: 6.55, y: 4.24, w: 2.8, h: 0.7, fontSize: 11.5 });
    s.addNotes(notes);
    return s;
  };
  K.iconCards = async (s, items, cols, x0, y0, w, h, gapX = 0.2, gapY = 0.2, fsT = 14, fsB = 11.5) => {
    for (let i = 0; i < items.length; i++) {
      const [Ic, t, b, fill] = items[i];
      const x = x0 + (i % cols) * (w + gapX), y = y0 + Math.floor(i / cols) * (h + gapY);
      K.card(s, t, x, y, w, h, fill || HEX.surface);
      await K.iconCircle(s, Ic, x + 0.18, y + 0.18, 0.5, fill === HEX.yellow ? HEX.white : HEX.yellow, HEX.ink, t);
      K.txt(s, t, { x: x + 0.82, y: y + 0.18, w: w - 1.0, h: 0.5, fontSize: fsT, bold: true, valign: "middle" });
      K.txt(s, b, { x: x + 0.18, y: y + 0.78, w: w - 0.36, h: h - 0.9, fontSize: fsB });
    }
  };
  K.makeQr = async () => {
    const QRCode = require("qrcode");
    await QRCode.toFile(QUIZ_QR, QUIZ_URL, { margin: 1, width: 600, color: { dark: "#272727", light: "#FFFFFF" } });
  };
  K.quizQrCard = (s, label) => {
    K.card(s, "quiz qr card", 5.85, 1.15, 3.65, 3.85, HEX.yellow);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.55, y: 1.35, w: 2.25, h: 2.25, rectRadius: 0.1, fill: { color: HEX.white }, line: { type: "none" }, objectName: "quiz qr backing" });
    s.addImage({ path: QUIZ_QR, x: 6.65, y: 1.45, w: 2.05, h: 2.05, altText: `QR code that opens the ${label}`, objectName: "quiz QR code", hyperlink: { url: QUIZ_URL, tooltip: "Open the " + label } });
    K.txt(s, "Scan with your phone camera", { x: 6.0, y: 3.72, w: 3.35, h: 0.3, fontSize: 13, bold: true, align: "center" });
    K.txt(s, "or type this link:", { x: 6.0, y: 4.0, w: 3.35, h: 0.25, fontSize: 11, align: "center", color: HEX.muted });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.0, y: 4.27, w: 3.35, h: 0.62, rectRadius: 0.1, fill: { color: HEX.white }, line: { type: "none" }, objectName: "quiz url pill" });
    K.txt(s, [{ text: "t4y-discovery-quest", options: { hyperlink: { url: QUIZ_URL }, color: HEX.ink, breakLine: true } }, { text: `.clintjeez.workers.dev/?s=${session}`, options: { hyperlink: { url: QUIZ_URL }, color: HEX.ink } }],
      { x: 6.05, y: 4.27, w: 3.25, h: 0.62, fontSize: 11.5, bold: true, align: "center", valign: "middle" });
  };
  K.steps4 = (s, list, y0 = 1.2, dy = 0.92) => {
    list.forEach(([a, b], i) => {
      const y = y0 + i * dy;
      K.badge(s, i + 1, { x: 0.5, y, w: 0.6, h: 0.6, fill: HEX.yellow, fontSize: 20, shape: "circle", name: "step " + (i + 1) });
      K.txt(s, a, { x: 1.3, y: y - 0.02, w: 4.3, h: 0.32, fontSize: 16, bold: true });
      K.txt(s, b, { x: 1.3, y: y + 0.3, w: 4.3, h: 0.5, fontSize: 12.5, color: HEX.muted });
    });
  };
  // Rows of [icon, title, text, tag, fill] (agenda style).
  K.rows = async (s, rows, y0 = 1.15, dy = 0.66) => {
    for (let i = 0; i < rows.length; i++) {
      const [Ic, a, b, tag, fill] = rows[i], y = y0 + i * dy, h = dy - 0.1;
      K.card(s, a, 0.5, y, 9.0, h, fill);
      await K.iconCircle(s, Ic, 0.65, y + (h - 0.44) / 2, 0.44, HEX.white, HEX.ink, a);
      K.txt(s, a, { x: 1.3, y, w: 2.7, h, fontSize: 14.5, bold: true, valign: "middle" });
      K.txt(s, b, { x: 4.0, y, w: 4.0, h, fontSize: 12.5, valign: "middle" });
      if (tag) K.pill(s, tag, 8.15, y + (h - 0.32) / 2, 1.2, HEX.white, HEX.ink, 0.32);
    }
  };
  // Grid of lab cards: [n, title, tool, make, fill].
  K.labGrid = (s, labs) => {
    labs.forEach(([n, t, tool, make, fill], i) => {
      const x = 0.5 + (i % 3) * 3.05, y = 1.15 + Math.floor(i / 3) * 1.62;
      K.card(s, n, x, y, 2.9, 1.5, fill);
      K.pill(s, n, x + 0.18, y + 0.16, 0.82, HEX.ink, HEX.yellow, 0.32);
      K.txt(s, tool, { x: x + 1.1, y: y + 0.16, w: 1.6, h: 0.32, fontSize: 10.5, color: HEX.muted, align: "right", valign: "middle" });
      K.txt(s, t, { x: x + 0.18, y: y + 0.55, w: 2.55, h: 0.5, fontSize: 13.5, bold: true, valign: "middle" });
      K.txt(s, make, { x: x + 0.18, y: y + 1.05, w: 2.55, h: 0.32, fontSize: 11.5, color: HEX.muted, valign: "middle" });
    });
    K.card(s, "how labs work", 0.5, 4.45, 9.0, 0.6, HEX.surface);
    K.txt(s, [{ text: labWord === "Lab" ? "Every lab has an " : "Every project step has an " }, { text: "Everyone track", options: { bold: true, color: HEX.green } }, { text: " (do this first, it is enough) and a " }, { text: "Stretch challenge", options: { bold: true, color: HEX.purple } }, { text: " for people who finish early." }],
      { x: 0.7, y: 4.45, w: 8.6, h: 0.6, fontSize: 12.5, valign: "middle" });
  };
  // Simple table: header row + rows. widths in inches.
  K.table = (s, head, rows, x, y, widths, fs = 11.5, rowH = 0.42) => {
    const hdr = head.map(h => ({ text: h, options: { bold: true, color: HEX.yellow, fill: { color: HEX.ink }, fontSize: fs } }));
    const body = rows.map((r, i) => r.map((c, j) => ({ text: c, options: { fontSize: fs, color: HEX.ink, bold: j === 0, fill: { color: i % 2 ? HEX.white : HEX.surface } } })));
    s.addTable([hdr, ...body], { x, y, colW: widths, rowH, fontFace: "Arial", border: { type: "none" }, margin: [3, 6, 3, 6], valign: "middle" });
  };
  K.closing = async (eyebrow, title, body, Comp, notes, section) => {
    const s = pres.addSlide({ masterName: "T4Y_TITLE", sectionTitle: section });
    K.txt(s, eyebrow, { x: 0.6, y: 1.0, w: 8, h: 0.4, fontSize: 14, bold: true, color: HEX.yellow, charSpacing: 3 });
    s.addText(title, { placeholder: "title" });
    s.addText(body, { placeholder: "body" });
    s.addImage({ data: await icon(Comp, HEX.yellow), x: 8.3, y: 4.2, w: 0.9, h: 0.9, altText: "icon", objectName: "closing icon" });
    s.addNotes(notes);
    return s;
  };
  K.resources = (s, res) => {
    for (let i = 0; i < res.length; i++) {
      const x = 0.5 + i * 3.075;
      K.card(s, res[i][0], x, 1.2, 2.85, 3.8, res[i][1]);
      K.txt(s, res[i][0], { x: x + 0.2, y: 1.35, w: 2.5, h: 0.35, fontSize: 15, bold: true });
      res[i][2].forEach(([link, desc, href], j) => {
        const y = 1.9 + j * 1.0;
        s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.15, y, w: 2.55, h: 0.88, rectRadius: 0.08, fill: { color: HEX.white }, line: { type: "none" }, objectName: "resource" });
        K.txt(s, href ? [{ text: link, options: { hyperlink: { url: href } } }] : link, { x: x + 0.28, y: y + 0.08, w: 2.3, h: 0.42, fontSize: 11.5, bold: true, color: HEX.purple, valign: "middle" });
        K.txt(s, desc, { x: x + 0.28, y: y + 0.5, w: 2.3, h: 0.32, fontSize: 11, color: HEX.muted });
      });
    }
  };
  return K;
}

module.exports = { makeDeck, HEX };
