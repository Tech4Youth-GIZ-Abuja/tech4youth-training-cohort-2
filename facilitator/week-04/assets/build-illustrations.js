// Week 4 Excalidraw-style illustrations: rough.js + hand-drawn font, rendered to transparent PNGs with Playwright.
// Run: NODE_PATH=<folder with playwright + roughjs>/node_modules node week-04/assets/build-illustrations.js [name ...]
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
const OUT = path.join(__dirname, "illustrations");
fs.mkdirSync(OUT, { recursive: true });
const ROUGH = fs.readFileSync(require.resolve("roughjs/bundled/rough.js"), "utf8");
const C = { ink: "#272727", yellow: "#FFE17C", purple: "#6C4BD8", lilac: "#C9BCF5", mint: "#9ED9B4", coral: "#FF9B85", blue: "#8EC5FF", grey: "#8A8A8A", cream: "#FFF1B8", red: "#E5484D", green: "#1F8A4C" };

const ILL = {
  // Autocomplete -> chat -> agent
  "ai-help-levels": [1800, 760, () => {
    const cols = [
      ["1 · Autocomplete", "finishes the line", "you type, it guesses", C.cream, ["total = price *", "      qty ▌"]],
      ["2 · Chat", "answers questions", "you copy & paste", C.blue, ["You: how do I", "add a button?", "AI: use <button>…"]],
      ["3 · Agent", "does the whole task", "you plan & review", C.mint, ["✓ read 3 files", "✓ made a plan", "✓ edited 2 files", "✓ ran & checked"]],
    ];
    cols.forEach(([t, a, b, col, lines], i) => {
      const x = 60 + i * 590;
      box(x, 60, 500, 520, { fill: col });
      text(x + 250, 135, t, { size: 46, weight: 700 });
      box(x + 40, 175, 420, 230, { fill: "#FFFFFF", fillStyle: "solid" });
      lines.forEach((l, j) => text(x + 70, 230 + j * 48, l, { size: 30, font: "mono", anchor: "start" }));
      text(x + 250, 470, a, { size: 36, weight: 700 });
      text(x + 250, 525, b, { size: 32, color: C.grey });
      if (i < 2) arrow(x + 510, 320, x + 580, 320, { head: 16 });
    });
    arrow(140, 660, 1660, 660, { head: 20, color: C.purple });
    text(900, 720, "more power for the AI  =  more checking for YOU", { size: 38, weight: 700, color: C.purple });
  }],

  // The agent loop
  "agent-loop": [1800, 900, () => {
    box(650, 340, 500, 220, { fill: C.yellow });
    text(900, 420, "🧑🏾‍💻 YOU", { size: 46, weight: 700 });
    text(900, 475, "give the goal,", { size: 32 });
    text(900, 520, "approve & review", { size: 32 });
    const nodes = [
      [900, 120, "1 · READ", "files, AGENTS.md, errors", C.blue],
      [1490, 450, "2 · PLAN", "list the steps", C.lilac],
      [900, 780, "3 · ACT", "edit files, run commands", C.mint],
      [310, 450, "4 · CHECK", "test, browser, fix", C.coral],
    ];
    nodes.forEach(([x, y, t, s, col]) => {
      box(x - 230, y - 85, 460, 170, { fill: col });
      text(x, y - 15, t, { size: 44, weight: 700 });
      text(x, y + 40, s, { size: 30 });
    });
    arrow(1140, 150, 1420, 350, { head: 20, curve: -40 });
    arrow(1440, 540, 1140, 760, { head: 20, curve: 40 });
    arrow(660, 760, 380, 545, { head: 20, curve: 40 });
    arrow(380, 360, 660, 150, { head: 20, curve: -40 });
    text(1580, 700, "repeat until", { size: 32, color: C.purple, weight: 700 });
    text(1580, 745, "the task is done", { size: 32, color: C.purple, weight: 700 });
    text(220, 700, "you can stop it", { size: 32, color: C.red, weight: 700 });
    text(220, 745, "any time (Esc)", { size: 32, color: C.red, weight: 700 });
  }],

  // Beginner -> advanced workflow ladder
  "workflow-ladder": [1800, 900, () => {
    const st = [
      ["1", "Clear prompt", "goal + details", "+ done-when", C.cream],
      ["2", "Rules file", "AGENTS.md or", "CLAUDE.md", C.blue],
      ["3", "Plan first", "plan mode,", "then build", C.lilac],
      ["4", "Small steps", "review each", "change + Git", C.mint],
      ["5", "Tools (MCP)", "connect apps", "and data", C.coral],
      ["6", "Skills & teams", "skills, sub-agents,", "AI employees", C.yellow],
    ];
    st.forEach(([n, t, a, b, col], i) => {
      const x = 30 + i * 292, y = 600 - i * 100;
      box(x, y, 275, 250, { fill: col });
      ell(x + 45, y + 45, 60, 60, { fill: "#FFFFFF" });
      text(x + 45, y + 57, n, { size: 34, weight: 700 });
      text(x + 137, y + 125, t, { size: 34, weight: 700 });
      text(x + 137, y + 175, a, { size: 27 });
      text(x + 137, y + 212, b, { size: 27 });
    });
    arrow(120, 880, 1700, 880, { head: 18, color: C.purple });
    text(165, 470, "BEGINNER", { size: 40, weight: 700, color: C.green });
    text(165, 520, "start here today", { size: 30, color: C.grey });
    text(950, 110, "ADVANCED", { size: 40, weight: 700, color: C.purple });
    text(950, 160, "this week: Tuesday & Friday", { size: 30, color: C.grey });
  }],

  // N x M problem vs MCP
  "mcp-usb": [1800, 860, () => {
    const apps = ["Antigravity", "Claude", "Cursor"], tools = ["Google Drive", "Database", "GitHub", "Your shop"];
    // left: tangle
    text(420, 60, "WITHOUT MCP", { size: 42, weight: 700, color: C.red });
    apps.forEach((a, i) => { box(40, 120 + i * 210, 250, 120, { fill: C.lilac }); text(165, 192 + i * 210, a, { size: 32, weight: 700 }); });
    tools.forEach((t, j) => { box(550, 100 + j * 165, 260, 110, { fill: C.cream }); text(680, 167 + j * 165, t, { size: 30, weight: 700 }); });
    apps.forEach((a, i) => tools.forEach((t, j) => line(290, 180 + i * 210, 550, 155 + j * 165, { color: C.grey, width: 2 })));
    text(420, 800, "3 apps × 4 tools = 12 custom connectors 😩", { size: 32, weight: 700 });
    line(900, 60, 900, 820, { dash: true, color: C.grey });
    // right: MCP hub
    text(1380, 60, "WITH MCP", { size: 42, weight: 700, color: C.green });
    apps.forEach((a, i) => { box(960, 120 + i * 210, 250, 120, { fill: C.lilac }); text(1085, 192 + i * 210, a, { size: 32, weight: 700 }); arrow(1210, 180 + i * 210, 1300, 400, { head: 12 }); });
    box(1300, 300, 200, 200, { fill: C.yellow, fillStyle: "solid" });
    text(1400, 390, "MCP", { size: 54, weight: 700 }); text(1400, 445, "🔌 one plug", { size: 28 });
    tools.forEach((t, j) => { box(1560, 100 + j * 165, 220, 110, { fill: C.cream }); text(1670, 167 + j * 165, t, { size: 28, weight: 700 }); line(1500, 400, 1560, 155 + j * 165, { width: 2.6 }); });
    text(1380, 800, "build each connector ONCE, use it everywhere", { size: 32, weight: 700 });
  }],

  // Host, clients, local + remote servers
  "mcp-architecture": [1800, 900, () => {
    box(40, 140, 620, 640, { fill: C.lilac });
    text(350, 205, "MCP HOST", { size: 44, weight: 700 });
    text(350, 252, "the AI app: Antigravity, Claude, Cursor", { size: 26 });
    box(90, 290, 520, 140, { fill: "#FFFFFF", fillStyle: "solid" });
    text(350, 350, "🤖 AI model", { size: 38, weight: 700 }); text(350, 398, "decides which tool to use", { size: 26, color: C.grey });
    box(90, 460, 520, 95, { fill: C.cream }); text(350, 520, "client 1", { size: 32, weight: 700 });
    box(90, 580, 520, 95, { fill: C.cream }); text(350, 640, "client 2", { size: 32, weight: 700 });
    text(350, 722, "one client per server (made for you)", { size: 26, color: C.purple, weight: 700 });
    // local
    arrow(615, 505, 1080, 260, { head: 18, color: C.green });
    text(800, 250, "stdio  ·  LOCAL", { size: 34, weight: 700, color: C.green });
    text(800, 292, "same laptop", { size: 28, color: C.grey });
    box(1090, 70, 680, 320, { fill: C.mint });
    text(1430, 130, "LOCAL MCP SERVER", { size: 38, weight: 700 });
    text(1430, 178, "python kitchen_server.py", { size: 28, font: "mono" });
    [["🛠 tools", "actions"], ["📄 resources", "info to read"], ["💬 prompts", "ready instructions"]].forEach(([a, b], i) => {
      box(1115 + i * 220, 215, 205, 145, { fill: "#FFFFFF", fillStyle: "solid" });
      text(1217 + i * 220, 275, a, { size: 28, weight: 700 }); text(1217 + i * 220, 320, b, { size: 24, color: C.grey });
    });
    // remote
    arrow(615, 630, 1080, 640, { head: 18, color: C.purple });
    cloud(860, 690, 260, 150, C.blue); text(860, 700, "internet", { size: 32, weight: 700 });
    text(860, 820, "Streamable HTTP  ·  REMOTE", { size: 34, weight: 700, color: C.purple });
    box(1090, 500, 680, 300, { fill: C.coral });
    text(1430, 565, "REMOTE MCP SERVER", { size: 38, weight: 700 });
    text(1430, 615, "https://…/mcp", { size: 30, font: "mono" });
    text(1430, 680, "runs on another computer", { size: 28 });
    text(1430, 725, "many users · needs login (OAuth)", { size: 28, color: C.ink });
  }],

  // Skill folder + progressive disclosure
  "skill-folder": [1800, 900, () => {
    box(40, 60, 700, 780, { fill: C.cream });
    text(390, 125, "A SKILL = A FOLDER", { size: 42, weight: 700 });
    folder(90, 170, true); text(250, 255, "whatsapp-reply/", { size: 34, font: "mono", anchor: "start" });
    const rows = [["📄 SKILL.md", "required: name + description + steps", 360], ["📁 scripts/", "optional: code it can run", 500], ["📁 references/", "optional: extra notes", 620], ["📁 assets/", "optional: templates, images", 740]];
    rows.forEach(([a, b, y]) => { line(130, 320, 130, y - 10, { width: 2 }); line(130, y - 10, 180, y - 10, { width: 2 }); text(195, y, a, { size: 32, font: "mono", anchor: "start", weight: 700 }); text(195, y + 42, b, { size: 26, color: C.grey, anchor: "start" }); });
    text(1260, 95, "LOADED ONLY WHEN NEEDED", { size: 40, weight: 700, color: C.purple });
    const lv = [["Level 1 · always", "name + description", "≈100 tokens per skill: the AI knows the skill exists", C.mint, 140], ["Level 2 · when it fits", "the body of SKILL.md", "the steps load when your request matches", C.blue, 380], ["Level 3 · if used", "scripts/ & references/", "read or run only when a step needs them", C.lilac, 620]];
    lv.forEach(([a, b, c, col, y]) => {
      box(820, y, 940, 200, { fill: col });
      text(1290, y + 60, a, { size: 36, weight: 700 }); text(1290, y + 110, b, { size: 32, font: "mono" }); text(1290, y + 160, c, { size: 27 });
      if (y < 600) arrow(1290, y + 205, 1290, y + 235, { head: 12 });
    });
  }],

  // Anatomy of an AI employee
  "ai-employee": [1800, 920, () => {
    ell(900, 460, 420, 300, { fill: C.yellow, fillStyle: "solid" });
    text(900, 430, "🤖 Tolu", { size: 56, weight: 700 }); text(900, 490, "AI Sales Assistant", { size: 32 }); text(900, 535, "Mama Put Kitchen", { size: 28, color: C.grey });
    const cards = [
      [230, 140, "📝 Job description", "AGENTS.md: role, rules, tone", C.cream],
      [900, 90, "📚 Knowledge", "menu.json, orders.json", C.blue],
      [1570, 140, "🧰 Skills", ".agents/skills/: how to do tasks", C.lilac],
      [230, 780, "🔌 Tools", "MCP server: menu, orders", C.mint],
      [900, 830, "⏰ Shift trigger", "“start shift”, a schedule", C.cream],
      [1570, 780, "🧑🏾‍💼 Manager", "a human checks & approves", C.coral],
    ];
    cards.forEach(([x, y, t, s, col]) => {
      box(x - 220, y - 70, 440, 140, { fill: col });
      text(x, y - 8, t, { size: 34, weight: 700 }); text(x, y + 40, s, { size: 25 });
      line(x + (900 - x) * 0.3, y + (460 - y) * 0.3, x + (900 - x) * 0.62, y + (460 - y) * 0.62, { dash: true, color: C.grey });
    });
  }],

  // Day 13: an n8n workflow = trigger → nodes → result, and automation vs agent
  "n8n-workflow": [1800, 900, () => {
    text(900, 70, "AN n8n WORKFLOW", { size: 44, weight: 700 });
    const st = [
      [60, "⚡ TRIGGER", "what starts it", "a form is sent", C.yellow],
      [500, "🔧 NODE", "does one job", "tidy the data", C.blue],
      [940, "🔧 NODE", "does one job", "save to a table", C.mint],
      [1380, "✅ RESULT", "the work is done", "row in “enquiries”", C.lilac],
    ];
    st.forEach(([x, t, a, b, col], i) => {
      box(x, 130, 360, 250, { fill: col });
      text(x + 180, 205, t, { size: 40, weight: 700 }); text(x + 180, 260, a, { size: 30 }); text(x + 180, 330, b, { size: 28, color: C.purple, weight: 700 });
      if (i < 3) arrow(x + 365, 255, x + 435, 255, { head: 16 });
    });
    text(900, 440, "data flows from left to right as JSON “items”", { size: 30, color: C.grey });
    line(60, 485, 1740, 485, { dash: true, color: C.grey });
    box(60, 530, 800, 330, { fill: C.cream });
    text(460, 595, "AUTOMATION", { size: 40, weight: 700 });
    text(460, 645, "the same steps every time", { size: 30 });
    text(460, 700, "form → save → email", { size: 30, font: "mono" });
    text(460, 770, "fast · cheap · predictable", { size: 30, color: C.green, weight: 700 });
    text(460, 820, "Step 1 today", { size: 28, color: C.grey });
    box(940, 530, 800, 330, { fill: C.coral });
    text(1340, 595, "AI AGENT", { size: 40, weight: 700 });
    text(1340, 645, "decides the steps itself", { size: 30 });
    text(1340, 700, "chat → think → pick tools", { size: 30, font: "mono" });
    text(1340, 770, "flexible · talks like a person", { size: 30, color: C.purple, weight: 700 });
    text(1340, 820, "Steps 2–5 today", { size: 28, color: C.grey });
  }],

  // Day 13: the n8n AI Agent node and its sub-nodes
  "n8n-agent": [1800, 900, () => {
    box(40, 330, 330, 200, { fill: C.yellow });
    text(205, 405, "💬 Chat", { size: 40, weight: 700 }); text(205, 455, "a message comes in", { size: 27 });
    arrow(375, 430, 555, 430, { head: 18 });
    box(560, 250, 680, 360, { fill: C.lilac });
    text(900, 325, "🤖 AI AGENT", { size: 48, weight: 700 });
    text(900, 380, "System message = the job description", { size: 28 });
    text(900, 425, "reads → thinks → calls tools → answers", { size: 28, color: C.purple, weight: 700 });
    box(610, 470, 580, 100, { fill: "#FFFFFF", fillStyle: "solid" });
    text(900, 532, "“You are Tolu, the sales assistant…”", { size: 28, font: "mono2" });
    arrow(1245, 430, 1420, 430, { head: 18 });
    box(1425, 330, 335, 200, { fill: C.mint });
    text(1592, 405, "✅ Reply", { size: 40, weight: 700 }); text(1592, 455, "+ saved order", { size: 27 });
    const subs = [
      [330, "🧠 CHAT MODEL", "the brain", "Google Gemini", C.blue],
      [900, "📒 MEMORY", "remembers the chat", "Simple Memory", C.cream],
      [1470, "🧰 TOOLS", "hands to do things", "Data table · Calculator", C.coral],
    ];
    subs.forEach(([x, t, a, b, col]) => {
      box(x - 250, 690, 500, 180, { fill: col });
      text(x, 750, t, { size: 36, weight: 700 }); text(x, 800, a, { size: 28 }); text(x, 845, b, { size: 27, font: "mono" });
      line(x, 688, x < 900 ? 700 : x > 900 ? 1100 : 900, 615, { dash: true, color: C.grey, width: 3 });
    });
    text(900, 120, "THE AI AGENT NODE", { size: 44, weight: 700 });
    text(900, 175, "one node in the middle, three helpers plugged in underneath", { size: 30, color: C.grey });
  }],

  // Day 13: a Vapi voice call that uses an n8n tool
  "voice-agent": [1800, 900, () => {
    text(900, 65, "A VOICE AGENT CALL", { size: 44, weight: 700 });
    box(40, 300, 300, 260, { fill: C.yellow });
    text(190, 380, "📞 Caller", { size: 40, weight: 700 }); text(190, 430, "phone or", { size: 28 }); text(190, 470, "browser", { size: 28 });
    box(440, 150, 860, 560, { fill: C.lilac });
    text(870, 215, "VAPI  (the voice platform)", { size: 38, weight: 700 });
    const parts = [
      [520, "👂 1 · LISTEN", "speech → text", C.blue],
      [790, "🧠 2 · THINK", "AI model + prompt", C.mint],
      [1060, "🗣️ 3 · SPEAK", "text → voice", C.cream],
    ];
    parts.forEach(([x, t, s, col], i) => {
      box(x - 20, 270, 230, 190, { fill: col });
      text(x + 95, 345, t, { size: 29, weight: 700 }); text(x + 95, 400, s, { size: 25 });
      if (i < 2) arrow(x + 215, 365, x + 245, 365, { head: 12 });
    });
    arrow(345, 390, 475, 390, { head: 16, color: C.green });
    arrow(475, 480, 345, 480, { head: 16, color: C.green });
    text(870, 545, "needs facts? → the AI calls a TOOL", { size: 30, color: C.purple, weight: 700 });
    text(870, 600, "get_menu", { size: 34, font: "mono", weight: 700 });
    box(1440, 380, 330, 300, { fill: C.coral });
    text(1605, 450, "⚡ n8n", { size: 40, weight: 700 }); text(1605, 510, "Webhook →", { size: 28, font: "mono" }); text(1605, 555, "Code →", { size: 28, font: "mono" }); text(1605, 600, "Respond", { size: 28, font: "mono" });
    arrow(1305, 470, 1435, 470, { head: 16, color: C.purple });
    text(1370, 445, "ask", { size: 24, color: C.purple, weight: 700 });
    arrow(1435, 600, 1305, 600, { head: 16, color: C.green });
    text(1370, 650, "JSON", { size: 24, color: C.green, weight: 700 });
    text(900, 800, "speech in → text → AI (+ tools) → text → speech out", { size: 32, weight: 700 });
    text(900, 850, "every word is also written in the call transcript", { size: 28, color: C.grey });
  }],
};

const page = (w, h, fnSrc) => `<!doctype html><html><head>
<link href="https://fonts.googleapis.com/css2?family=Kalam:wght@400;700&family=Patrick+Hand&family=Space+Mono:wght@400;700&display=block" rel="stylesheet">
<style>html,body{margin:0;background:transparent} svg{display:block}</style>
<script>${ROUGH}</script></head><body>
<svg id="s" xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"></svg>
<script>
const C = ${JSON.stringify(C)};
const svg = document.getElementById('s'); const rc = rough.svg(svg);
let seed = 7;
const base = (o={}) => ({ roughness: 1.1, bowing: 1, strokeWidth: 2.6, stroke: o.stroke === 'none' ? 'transparent' : (o.stroke || C.ink), fill: o.fill, fillStyle: o.fillStyle || 'solid', hachureGap: 9, fillWeight: 2.2, seed: seed++ });
function add(n, o={}) { if (o.opacity != null) n.setAttribute('opacity', o.opacity); svg.appendChild(n); return n; }
function box(x,y,w,h,o={}) { return add(rc.rectangle(x,y,w,h,base(o)), o); }
function ell(cx,cy,w,h,o={}) { return add(rc.ellipse(cx,cy,w,h,base(o)), o); }
function path(d,o={}) { return add(rc.path(d,base(o)), o); }
function line(x1,y1,x2,y2,o={}) { const b = base({stroke:o.color}); b.strokeWidth = o.width || 2.6; if (o.dash) b.strokeLineDash = [14,12]; return add(rc.line(x1,y1,x2,y2,b)); }
function arrow(x1,y1,x2,y2,o={}) {
  const h = o.head || 18, col = o.color || C.ink; const b = base({stroke: col}); b.strokeWidth = 3;
  let ang;
  if (o.curve) { const mx=(x1+x2)/2, my=(y1+y2)/2 + o.curve; add(rc.curve([[x1,y1],[mx,my],[x2,y2]], b)); ang = Math.atan2(y2-my, x2-mx); }
  else { add(rc.line(x1,y1,x2,y2,b)); ang = Math.atan2(y2-y1, x2-x1); }
  [0.5,-0.5].forEach(d => add(rc.line(x2,y2, x2 - h*Math.cos(ang-d), y2 - h*Math.sin(ang-d), b)));
}
function cloud(cx,cy,w,h,col) { const pts=[]; const n=10; for(let i=0;i<n;i++){const a=i/n*2*Math.PI; pts.push([cx+Math.cos(a)*w*0.38, cy+Math.sin(a)*h*0.34]);} pts.forEach(([x,y])=>add(rc.circle(x,y,Math.min(w,h)*0.42,{...base({fill:col, fillStyle:'solid'}), stroke: C.ink}))); add(rc.ellipse(cx,cy,w*0.8,h*0.72,{...base({fill:col, fillStyle:'solid'}), stroke:'transparent'})); }
function folder(x,y,hi) { path(\`M \${x} \${y+20} L \${x} \${y+140} L \${x+130} \${y+140} L \${x+130} \${y+20} L \${x+60} \${y+20} L \${x+45} \${y} L \${x} \${y} Z\`, { fill: hi ? C.blue : C.yellow, fillStyle: 'solid' }); }
function text(x,y,str,o={}) {
  const t = document.createElementNS('http://www.w3.org/2000/svg','text');
  t.setAttribute('x',x); t.setAttribute('y',y); t.setAttribute('text-anchor', o.anchor==='start'?'start':o.anchor==='end'?'end':'middle');
  const fam = o.font==='mono' ? "'Space Mono', monospace" : o.font==='mono2' ? "'Patrick Hand', 'Kalam', cursive" : "'Kalam', cursive";
  t.setAttribute('font-family', fam); t.setAttribute('font-size', o.size||32); t.setAttribute('font-weight', o.weight||400); t.setAttribute('fill', o.color||C.ink);
  t.setAttribute('xml:space','preserve'); t.textContent = str; svg.appendChild(t); return t;
}
document.fonts.ready.then(() => { (${fnSrc})(); document.body.setAttribute('data-done','1'); });
</script></body></html>`;

(async () => {
  const only = process.argv.slice(2);
  const b = await chromium.launch();
  
  for (const [name, [w, h, fn]] of Object.entries(ILL)) {
    if (only.length && !only.includes(name)) continue;
    const p = await b.newPage({ deviceScaleFactor: 1.5, viewport: { width: w, height: h } }); p.on("pageerror", e => console.log("PAGEERR", e.message));
    await p.setContent(page(w, h, fn.toString()), { waitUntil: "networkidle" });
    await p.waitForSelector("body[data-done]", { state: "attached", timeout: 10000 });
    await p.waitForTimeout(300);
    // overflow check: any text outside canvas?
    const over = await p.evaluate(([W, H]) => [...document.querySelectorAll("text")].filter(t => { const r = t.getBBox(); return r.x < 0 || r.y < 0 || r.x + r.width > W || r.y + r.height > H; }).map(t => t.textContent), [w, h]);
    await p.locator("#s").screenshot({ path: path.join(OUT, name + ".png"), omitBackground: true });
    await p.close();
    console.log("ok", name, over.length ? "OVERFLOW: " + over.join(" | ") : "");
  }
  await b.close();
})();
