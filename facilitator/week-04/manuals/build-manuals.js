// Builds week-04/Day10-, Day11-, Day12- and Day13-Training-Manual.pdf
// Needs playwright, sharp and qrcode:  NODE_PATH=<folder>/node_modules node week-04/manuals/build-manuals.js [10 11 12 13]
// Shared styles and components come from week-01/manuals/manual-kit.js; code listings are read from week-04/code/.
const fs = require("fs");
const path = require("path");
const { qrSvg, renderPdf } = require("../../week-01/manuals/manual-kit");

const BASE = "https://t4y-discovery-quest.clintjeez.workers.dev";
const HERE = __dirname;
const OUT = path.join(HERE, "..");

// Web-sized copies of the illustrations, so the PDFs stay small enough to share on WhatsApp.
async function prepareImages() {
  const sharp = require("sharp");
  const IMG = path.join(HERE, "img"), ILL = path.join(HERE, "../assets/illustrations");
  fs.mkdirSync(IMG, { recursive: true });
  for (const f of fs.readdirSync(ILL)) await sharp(path.join(ILL, f)).resize({ width: 1600, withoutEnlargement: true }).flatten({ background: "#ffffff" }).png({ palette: true, quality: 90 }).toFile(path.join(IMG, f));
}

(async () => {
  await prepareImages();
  const only = process.argv.slice(2).map(Number);
  const days = [
    { n: 10, content: require("./day10-manual"), session: "day10", label: "Day 10" },
    { n: 11, content: require("./day11-manual"), session: "day11", label: "Day 11" },
    { n: 12, content: require("./day12-manual"), session: "day12", label: "Day 12 · Online" },
    { n: 13, content: require("./day13-manual"), session: "day13", label: "Day 13" },
  ].filter((d) => !only.length || only.includes(d.n));
  for (const d of days) {
    const quizUrl = `${BASE}/?s=${d.session}`;
    const html = await d.content({ qr: { quiz: await qrSvg(quizUrl) }, quizUrl: quizUrl.replace("https://", "") });
    const pdfFile = path.join(OUT, `Day${d.n}-Training-Manual.pdf`);
    await renderPdf({ html, htmlFile: path.join(HERE, `day${d.n}-manual.html`), pdfFile, footer: `Tech4Youth · Cohort 2 · Applied AI Engineering · Week 4 · ${d.label} Training Manual` });
    console.log("Wrote", pdfFile);
  }
})().catch((e) => { console.error(e); process.exit(1); });
