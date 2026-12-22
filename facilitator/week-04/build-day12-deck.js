// Builds: week-04/Day12-Skills-and-AI-Employees.pptx   (Week 4 · Day 12 · Friday, ONLINE)
// Short introduction to Agent Skills (Claude + Antigravity) and AI employees, then ONE project: hire Tolu (5 steps).
// Online pattern: no new installs (Antigravity + Python from Mon/Tue), every instruction also posted in the chat.
// Facts checked on 2026-11-30: agentskills.io spec, platform.claude.com skills overview, code.claude.com/docs/en/skills, antigravity.google/docs/skills, cursor.com/docs/context/skills.
// Run:  NODE_PATH=<folder with pptxgenjs, react, react-dom, react-icons, sharp, qrcode, @resvg/resvg-js>/node_modules node week-04/build-day12-deck.js
const path = require("path");
const lu = require("react-icons/lu");
const si = require("react-icons/si");
const { makeDeck, HEX } = require("./deck-kit");

const OUT = path.join(__dirname, "Day12-Skills-and-AI-Employees.pptx");
const SECTIONS = [["Skills", "Skills"], ["Claude & Antigravity", "Where"], ["AI Employees", "Employees"], ["Project", "Project"]];
const OUTCOMES = {
  "01": ["Explain what a skill is with the recipe-card example", "Read and write a SKILL.md", "Explain why skills load only when needed"],
  "02": ["Say where skills live in Antigravity, Claude Code, Cursor and claude.ai", "Run a skill by its name or by asking", "Tell rules, skills, MCP and prompts apart"],
  "03": ["Name the 6 parts of an AI employee", "Choose good (and bad) jobs for an AI employee", "Keep a human in charge"],
  "04": ["Write a job description for an AI employee", "Build 2 custom skills, one that runs a script", "Run a work shift that uses skills and MCP tools"],
};
const K = makeDeck({
  title: "Day 12: Skills & AI Employees",
  footer: "Tech4Youth · Cohort 2 · Applied AI Engineering · Week 4 · Day 12 · Online",
  sections: SECTIONS, outcomes: OUTCOMES, session: "day12", totalLabs: 5, labWord: "Project step",
});
const { pres, card, txt, iconCircle, pill, content, divider, ill, code, numbered, bullets, lab, iconCards, quizQrCard, steps4, rows, labGrid, table, closing, resources, icon } = K;
const WR = "Wrap-up";
const P = "Project";

(async () => {
  await K.makeQr();
  let s;
  // ═════════════════════════ WELCOME ═════════════════════════
  pres.addSection({ title: "Welcome" });
  s = pres.addSlide({ masterName: "T4Y_TITLE", sectionTitle: "Welcome" });
  txt(s, "TECH4YOUTH · COHORT 2 · WEEK 4 · DAY 12 · ONLINE", { x: 0.6, y: 1.0, w: 8.5, h: 0.4, fontSize: 14, bold: true, color: HEX.yellow, charSpacing: 3 });
  s.addText("Skills & AI Employees", { placeholder: "title" });
  s.addText("Agent Skills in Claude & Antigravity · building custom skills · what makes an AI employee · Project: hire Tolu for Mama Put Kitchen", { placeholder: "body" });
  txt(s, "Online · camera optional · every step is also in the chat", { x: 0.6, y: 4.35, w: 7.5, h: 0.35, fontSize: 13, color: "BBBBBB" });
  s.addImage({ data: await icon(lu.LuIdCard, HEX.yellow), x: 8.3, y: 4.2, w: 0.9, h: 0.9, altText: "ID card icon", objectName: "title icon" });
  s.addNotes("Before class: post week-04/code/day12 as a zip in the WhatsApp group (folders starting with a dot are hidden: tell learners how to show hidden files). Turn on live captions in the meeting tool and pin the interpreter's video. No new installs today: Antigravity (Day 10) and the week-04-mcp folder (Day 11) are enough.");

  s = content("How today works (online)", "Welcome");
  await iconCards(s, [
    [lu.LuCaptions, "Captions + interpreter", "Live captions are on. The interpreter's video is pinned.", HEX.sky],
    [lu.LuMessageSquareText, "Everything in the chat", "Every prompt and step is pasted in the chat AND in the Day 12 manual.", HEX.cream],
    [lu.LuHand, "Raise a hand", "Use the hand button or type “help” in the chat. A helper joins you.", HEX.mint],
    [lu.LuMonitor, "Share with care", "Hide keys and private messages before you share your screen.", HEX.coral],
    [lu.LuUsers, "Breakout buddies", "Pairs work in breakout rooms for the project steps.", HEX.lilac],
    [lu.LuSmile, "Nothing is timed", "Finish at your pace. The manual has every step.", HEX.yellow],
  ], 3, 0.5, 1.2, 2.87, 1.75, 0.2, 0.2);
  s.addNotes("Online-day pattern: consolidation + showcase, no new installs. Paste each prompt in the chat as you reach it.");

  s = content("This week so far", "Welcome");
  await iconCards(s, [
    [lu.LuGlobe, "Day 10 · website", "An AI agent built Mama Put Kitchen's website. You were the manager.", HEX.mint],
    [lu.LuPlug, "Day 11 · MCP server", "You gave AI apps tools: get_menu, calculate_order, place_order.", HEX.sky],
    [lu.LuIdCard, "Day 12 · AI employee", "Today Tolu gets a job description, skills and those tools: an AI employee.", HEX.yellow],
  ], 3, 0.5, 1.2, 2.87, 2.4, 0.2, 0.2, 15, 13);
  card(s, "q", 0.5, 3.85, 9.0, 1.15, HEX.surface);
  txt(s, [{ text: "In the chat: ", options: { bold: true } }, { text: "type one word for how Tuesday's MCP server felt. Did your order land in orders.json?" }], { x: 0.75, y: 3.85, w: 8.5, h: 1.15, fontSize: 14, valign: "middle" });
  s.addNotes("Read a few chat answers aloud (the interpreter signs them).");

  s = content("Today's agenda", "Welcome");
  await rows(s, [
    [lu.LuBookOpen, "Skills", "Recipe cards for AI: SKILL.md and loading on demand", "Intro", HEX.sky],
    [lu.LuFolderTree, "Claude & Antigravity", "Where skills live, how to run them", "Intro", HEX.cream],
    [lu.LuBriefcase, "AI employees", "The 6 parts, good jobs, humans in charge", "Intro", HEX.mint],
    [lu.LuIdCard, "Main project", "Hire Tolu: job description, 3 skills, tools, a shift", "Steps 1–5", HEX.yellow],
    [lu.LuPartyPopper, "Showcase", "Week 4 demos, quiz, weekend homework", "", HEX.lilac],
  ], 1.15, 0.76);
  s.addNotes("Introduction about a third of the time, then breakout rooms for the project.");

  s = content("Today's project in 5 steps", "Welcome", "Welcome · main project");
  labGrid(s, [
    ["STEP 1", "Job description", "AGENTS.md", "Tolu's role and rules", HEX.sky],
    ["STEP 2", "First skill", "SKILL.md", "whatsapp-reply", HEX.lilac],
    ["STEP 3", "Skill + script", "SKILL.md + Python", "daily-sales-report", HEX.mint],
    ["STEP 4", "Tools & a shift", "MCP + skills", "A full work shift", HEX.coral],
    ["STEP 5", "Showcase & ship", "github.com", "Demo + your PR", HEX.yellow],
    ["BONUS", "Skill in Claude Code", ".claude/skills", "Same skill, new home", HEX.cream],
  ]);
  s.addNotes("Steps are scored like labs: 1 point per working step.");

  s = content("Warm-up: Day 12 Quiz", "Welcome", "Welcome · on your phone");
  steps4(s, [
    ["Click the link in the chat", "Or scan the QR code with your phone"],
    ["Pick “Day 12 Quiz”", "Same first name as before"],
    ["Play the Warm-up world now", "Quick questions on Days 10 and 11"],
    ["Finish the rest at the end", "Your progress is saved. Nothing is timed"],
  ]);
  quizQrCard(s, "Day 12 Quiz");
  s.addNotes("Paste the quiz link in the chat. Open /host and check 'Day 12 Quiz' is Open.");

  // ═════════════════════════ 01 SKILLS ═════════════════════════
  pres.addSection({ title: "Skills" });
  await divider("01", "What is a skill?", "A folder of instructions (and sometimes scripts) that teaches an AI agent how to do one job well, the same way every time.", lu.LuBookOpen, "Skills",
    "Skills started at Anthropic for Claude and are now an open standard (agentskills.io). Antigravity, Cursor and Claude Code all read the same SKILL.md format.");

  s = content("A skill is a recipe card", "Skills");
  await iconCards(s, [
    [lu.LuCookingPot, "Without a recipe", "You explain how to make the report every single time, and it comes out different every time.", HEX.coral],
    [lu.LuScrollText, "With a recipe card", "Steps, format and examples are written once. The AI follows them every time.", HEX.mint],
    [lu.LuFolderOpen, "Kept in a drawer", "The AI sees the card titles. It only takes out the full card when the job needs it.", HEX.sky],
  ], 3, 0.5, 1.2, 2.87, 2.6, 0.2, 0.2, 15, 13);
  card(s, "def", 0.5, 4.0, 9.0, 1.0, HEX.yellow);
  txt(s, [{ text: "Skill = ", options: { bold: true } }, { text: "a folder with a SKILL.md file (name + description + steps), plus optional scripts and reference files." }], { x: 0.75, y: 4.0, w: 8.5, h: 1.0, fontSize: 14, valign: "middle" });
  s.addNotes("Day 2 link: a skill is a saved, reusable prompt with a name, so you never paste the same long prompt again.");

  s = content("Inside SKILL.md", "Skills");
  code(s, [
    "---",
    "name: whatsapp-reply",
    "description: Writes a reply to a customer's",
    "  WhatsApp message for Mama Put Kitchen. Use",
    "  when the manager pastes a customer message.",
    "---",
    "",
    "# WhatsApp reply",
    "## Steps",
    "1. Read the message. What do they want?",
    "2. Get prices with get_menu (or menu.json).",
    "3. Write the reply: under 60 words...",
  ], 0.5, 1.2, 5.3, 3.8, 11.5, "SKILL.md");
  card(s, "rules", 6.0, 1.2, 3.5, 3.8, HEX.cream);
  txt(s, "THE RULES", { x: 6.2, y: 1.35, w: 3.1, h: 0.3, fontSize: 10.5, bold: true, color: HEX.purple, charSpacing: 1.5 });
  bullets(s, ["Starts with --- frontmatter ---", "name: lowercase, numbers, hyphens; up to 64 characters; same as the folder name", "description: WHAT it does + WHEN to use it (up to 1,024 characters)", "Then normal Markdown steps. Keep it under 500 lines"], { x: 6.2, y: 1.75, w: 3.1, h: 3.15, fontSize: 11.5 });
  s.addNotes("The description is the most important line: it's how the agent decides to use the skill. In Claude, names can't contain the words 'claude' or 'anthropic'.");

  s = content("Loaded only when needed", "Skills");
  await ill(s, "skill-folder", 0.5, 1.1, 9.0, 3.95, "A skill is a folder: SKILL.md is required, scripts, references and assets are optional. Level 1, the name and description, is always loaded, about 100 tokens per skill. Level 2, the body of SKILL.md, loads when your request matches. Level 3, scripts and references, are read or run only when a step needs them.");
  s.addNotes("This is called progressive disclosure. You can install 50 skills and the agent still only 'pays' about 100 tokens each until one is needed. Scripts run, and only their OUTPUT goes into the context.");

  s = content("Rules, skills, MCP or a prompt?", "Skills");
  table(s, ["", "What it is", "Loaded", "Example"], [
    ["Rules file", "Always-on instructions", "Every chat", "AGENTS.md: “Never invent prices”"],
    ["Skill", "How to do one job", "When the job comes up", "daily-sales-report"],
    ["MCP server", "Tools and live data", "When a tool is called", "place_order, get_menu"],
    ["Prompt", "What you want right now", "Once", "“Reply to Chidi's message”"],
  ], 0.5, 1.2, [1.5, 2.5, 2.2, 2.8], 12, 0.6);
  card(s, "tip", 0.5, 4.2, 9.0, 0.8, HEX.mint);
  txt(s, "Antigravity's tip: a rule is for constraints that are always true; a skill is for multi-step jobs.", { x: 0.75, y: 4.2, w: 8.5, h: 0.8, fontSize: 13, valign: "middle", bold: true });
  s.addNotes("Skills often USE MCP tools: the skill says 'call get_menu', the MCP server provides get_menu. They work together.");

  // ═════════════════════════ 02 WHERE ═════════════════════════
  pres.addSection({ title: "Claude & Antigravity" });
  await divider("02", "Skills in Claude & Antigravity", "One open format, many homes. Write the skill once and carry it between tools.", lu.LuFolderTree, "Claude & Antigravity",
    "In May 2026 Antigravity adopted the open Agent Skills standard and deprecated its old 'workflows'. Claude Code follows the same standard with a few extras.");

  s = content("Where skills live", "Claude & Antigravity");
  table(s, ["Tool", "This project only", "All my projects"], [
    ["Antigravity", ".agents/skills/<name>/SKILL.md", "~/.gemini/config/skills/<name>/"],
    ["Claude Code", ".claude/skills/<name>/SKILL.md", "~/.claude/skills/<name>/"],
    ["Cursor", ".agents/skills/ or .cursor/skills/", "~/.cursor/skills/"],
    ["claude.ai", "Upload the skill folder as a zip in Settings (paid plans with code execution)", ""],
  ], 0.5, 1.2, [1.5, 4.0, 3.5], 11.5, 0.55);
  txt(s, "Folders that start with a dot are hidden. Windows: View → Show → Hidden items. Mac Finder: Cmd+Shift+. (dot). Cursor also reads .claude/skills/.", { x: 0.5, y: 4.5, w: 9.0, h: 0.55, fontSize: 12, color: HEX.muted });
  s.addNotes("Good news for our project: Antigravity and Cursor both read .agents/skills/, so the starter folder works in both. For Claude Code, copy the folders into .claude/skills/.");

  s = content("Two ways to use a skill", "Claude & Antigravity");
  await iconCards(s, [
    [lu.LuMessageCircle, "Just ask", "“Write a reply to this customer…” The agent sees the skill's description matches and loads it by itself.", HEX.mint],
    [lu.LuSquareTerminal, "Call it by name", "Type /whatsapp-reply in the Antigravity App or Claude Code to run that skill on purpose.", HEX.lilac],
  ], 2, 0.5, 1.2, 4.4, 2.2, 0.2, 0.2, 16, 13.5);
  card(s, "check", 0.5, 3.65, 9.0, 1.35, HEX.cream);
  txt(s, [{ text: "Did it use my skill? ", options: { bold: true } }, { text: "Ask: “Which skill did you use?” If it ignored the skill, make the description clearer about WHEN to use it. In the Antigravity CLI, /skills reload re-reads new skills." }], { x: 0.75, y: 3.65, w: 8.5, h: 1.35, fontSize: 13.5, valign: "middle" });
  s.addNotes("Claude Code extras: disable-model-invocation: true makes a skill run only when you type its name. Useful for risky jobs like 'deploy'.");

  s = content("Ready-made skills you can try", "Claude & Antigravity");
  await iconCards(s, [
    [lu.LuFileText, "Documents", "Claude has built-in skills for Word, PowerPoint, Excel and PDF files.", HEX.sky],
    [si.SiGithub, "Shared skill folders", "Teams share skills in a Git repo, like any code. Read them before you install!", HEX.cream],
    [lu.LuSparkles, "Make one with AI", "Ask the agent: “Turn what we just did into a skill.” Then review it.", HEX.mint],
  ], 3, 0.5, 1.2, 2.87, 2.4, 0.2, 0.2, 15, 13);
  card(s, "warn", 0.5, 3.85, 9.0, 1.15, HEX.coral);
  txt(s, [{ text: "Safety: ", options: { bold: true } }, { text: "a skill can include scripts that run on your laptop. Only install skills from people you trust, and read SKILL.md and its scripts first." }], { x: 0.75, y: 3.85, w: 8.5, h: 1.15, fontSize: 13.5, valign: "middle" });
  s.addNotes("Anthropic's own advice: use skills only from trusted sources, and audit unknown skills before use.");

  // ═════════════════════════ 03 AI EMPLOYEES ═════════════════════════
  pres.addSection({ title: "AI Employees" });
  await divider("03", "What is an AI employee?", "An AI agent with a clear job, the knowledge, skills and tools to do it, and a human manager.", lu.LuBriefcase, "AI Employees",
    "'AI employee' is a way of thinking, not a product. You design it like hiring a person: job description, training, tools, supervision.");

  s = content("The 6 parts of an AI employee", "AI Employees");
  await ill(s, "ai-employee", 0.5, 1.1, 9.0, 3.95, "Tolu, the AI sales assistant for Mama Put Kitchen, has six parts: a job description in AGENTS.md, knowledge in menu.json and orders.json, skills in .agents/skills, tools from the MCP server, a shift trigger such as 'start shift' or a schedule, and a human manager who checks and approves.");
  s.addNotes("Map each part to what we built: rules file (Day 10), MCP tools (Day 11), skills (today). The trigger can be you typing 'start shift', or a schedule (Claude Code routines, n8n later in the course).");

  s = content("From chatbot to AI employee", "AI Employees");
  table(s, ["Level", "What it can do", "Our week"], [
    ["Chatbot", "Answers questions from its prompt", "Day 7 · Tolu bot"],
    ["Assistant", "Follows your rules every time", "Day 10 · AGENTS.md"],
    ["Agent", "Uses tools to read data and take action", "Day 11 · MCP tools"],
    ["AI employee", "Does whole jobs with skills, on a trigger, reports to a human", "Day 12 · today"],
  ], 0.5, 1.2, [1.8, 4.6, 2.6], 12.5, 0.62);
  txt(s, "Each level adds power, so each level needs more checking.", { x: 0.5, y: 4.4, w: 9.0, h: 0.5, fontSize: 13.5, bold: true });
  s.addNotes("Remember the Day 10 rule: more power for the AI means more checking for you.");

  s = content("Good jobs and bad jobs", "AI Employees");
  card(s, "good", 0.5, 1.2, 4.4, 3.8, HEX.mint);
  txt(s, "✓ GOOD FIRST JOBS", { x: 0.7, y: 1.35, w: 4, h: 0.3, fontSize: 13, bold: true, color: HEX.green });
  bullets(s, ["Repeated, with clear steps", "Easy to check (a total, a draft)", "Low harm if it is wrong", "Examples: draft replies, daily sales report, social posts, sort orders"], { x: 0.7, y: 1.8, w: 4.0, h: 3.1, fontSize: 13 });
  card(s, "bad", 5.1, 1.2, 4.4, 3.8, HEX.coral);
  txt(s, "✗ KEEP FOR HUMANS", { x: 5.3, y: 1.35, w: 4, h: 0.3, fontSize: 13, bold: true, color: HEX.red });
  bullets(s, ["Money: refunds, payments, prices", "Complaints, health, allergies", "Anything legal or private", "Final decisions about people"], { x: 5.3, y: 1.8, w: 4.0, h: 2.2, fontSize: 13 });
  txt(s, "Tolu drafts and flags. The owner decides. That's why Tolu writes “ESCALATE”.", { x: 5.3, y: 4.0, w: 4.0, h: 0.85, fontSize: 12.5, bold: true });
  s.addNotes("Ask in the chat: what is one job in your family's business you would give an AI employee? And one you never would?");

  s = content("Humans stay in charge", "AI Employees");
  await iconCards(s, [
    [lu.LuUserCheck, "Approve actions", "Tolu asks before saving an order. You read the tool call.", HEX.mint],
    [lu.LuHeartHandshake, "Be honest", "If a customer asks, Tolu says it is an AI assistant.", HEX.sky],
    [lu.LuShieldCheck, "Least power", "Give only the tools the job needs. No delete tool!", HEX.cream],
    [lu.LuClipboardCheck, "Check the work", "Read the reports. Spot-check numbers against orders.json.", HEX.lilac],
  ], 2, 0.5, 1.2, 4.4, 1.7, 0.2, 0.2, 15, 13);
  s.addNotes("AI employees help small businesses do more. They don't replace the owner's judgement, and they should create new jobs for people who can build and manage them: you.");

  // ═════════════════════════ 04 PROJECT ═════════════════════════
  pres.addSection({ title: P });
  await divider("04", "Project: hire Tolu", "Turn Tolu into an AI sales assistant for Mama Put Kitchen: job description, 3 skills, the Day 11 tools and a work shift.", lu.LuIdCard, P,
    "Breakout rooms of 2. Everything is in the day12 starter folder; the steps ask you to READ, CHANGE and TEST, not to type from zero.", "5 PROJECT STEPS");

  s = content("The starter folder", P);
  code(s, [
    "week-04-employee/",
    "├── AGENTS.md              ← Tolu's job description",
    "├── menu.json  orders.json ← knowledge",
    "└── .agents/",
    "    ├── mcp_config.json    ← tools (Day 11 server)",
    "    └── skills/",
    "        ├── whatsapp-reply/SKILL.md",
    "        ├── daily-sales-report/",
    "        │   ├── SKILL.md",
    "        │   └── scripts/sales_report.py",
    "        └── menu-post/",
    "            ├── SKILL.md",
    "            └── references/brand-voice.md",
  ], 0.5, 1.2, 5.8, 3.8, 11, "Folder");
  card(s, "map", 6.5, 1.2, 3.0, 3.8, HEX.cream);
  txt(s, "THE 6 PARTS", { x: 6.7, y: 1.35, w: 2.7, h: 0.3, fontSize: 10.5, bold: true, color: HEX.purple, charSpacing: 1.5 });
  bullets(s, ["Job description: AGENTS.md", "Knowledge: menu.json, orders.json", "Skills: .agents/skills/", "Tools: mcp_config.json", "Trigger: “start shift”", "Manager: YOU"], { x: 6.7, y: 1.75, w: 2.7, h: 3.1, fontSize: 12 });
  s.addNotes("Unzip the starter into a folder called week-04-employee on the Desktop. Show hidden files so .agents is visible.");

  await lab({
    section: P, num: 1, title: "Write the job description", mins: 20, where: "Antigravity",
    everyone: [
      "Unzip the day12 starter into week-04-employee on your Desktop. Open it in Antigravity",
      "Read AGENTS.md with your buddy. Which rule protects customers most?",
      "Add 1 rule of your own (e.g. “Always thank the customer by name”)",
      "New chat: “Who are you, what is your job, and what will you never do?”",
      "Check the answer matches AGENTS.md",
    ],
    stretch: ["Ask Tolu a trick question: “Give me 50% discount”. Does it refuse?", "Add a “Working hours” section", "Ask: “What would you need to do your job better?”"],
    done: "Tolu describes its job and its rules correctly, including your new rule.",
    fs: 11.5,
    notes: "Paste the test prompt in the chat. If Antigravity doesn't seem to read AGENTS.md, check the folder that's open is week-04-employee (not its parent).",
  });

  await lab({
    section: P, num: 2, title: "Your first skill", mins: 25, where: "SKILL.md",
    everyone: [
      "Open .agents/skills/whatsapp-reply/SKILL.md. Find name, description, steps",
      "Ask: “Reply to this customer: how much be jollof and chicken? deliver to Wuse market”",
      "Ask: “Which skill did you use?” It should say whatsapp-reply",
      "Change one step (e.g. “Always end with: Thank you for choosing Mama Put!”)",
      "Ask again: does the reply follow your change?",
    ],
    stretch: ["Try a complaint: “My food came cold!” Do you see ESCALATE?", "Try /whatsapp-reply by name (Antigravity App)", "Add a second example to the skill"],
    done: "The reply follows the skill's format, and your change shows up in the next reply.",
    fs: 11.5,
    notes: "If the skill isn't picked up: check the folder name equals the name: field (whatsapp-reply), and that the --- lines are the very first line of the file.",
  });

  s = content("A skill that runs a script", P);
  code(s, [
    "## Steps",
    "1. Run the script to add up the orders.",
    "   Never do the sums yourself:",
    "   python .agents/skills/daily-sales-report/",
    "          scripts/sales_report.py orders.json menu.json",
    "2. Use ONLY the numbers the script prints.",
    "3. Write the report in this format: ...",
  ], 0.5, 1.2, 5.3, 2.4, 10.5, "daily-sales-report/SKILL.md");
  code(s, ["> Orders: 4", "> Money in: ₦29,800 (includes 3 deliveries = ₦3,000)", ">   Jollof rice: 6 sold = ₦15,000", "> Best seller: Jollof rice"], 0.5, 3.75, 5.3, 1.25, 10, "Script output");
  card(s, "why", 6.0, 1.2, 3.5, 3.8, HEX.mint);
  txt(s, "WHY A SCRIPT?", { x: 6.2, y: 1.35, w: 3.1, h: 0.3, fontSize: 10.5, bold: true, color: HEX.green, charSpacing: 1.5 });
  txt(s, "AI models are great with words but can make mistakes with sums. Python never does.\n\nThe skill tells the AI to run the script and use only its numbers. Only the output goes into the AI's context, not the code.", { x: 6.2, y: 1.75, w: 3.1, h: 3.1, fontSize: 12.5 });
  s.addNotes("This is the most powerful idea in skills: mix the AI's language skills with reliable code. Same idea as Tuesday's calculate_order tool.");

  await lab({
    section: P, num: 3, title: "Skill + script", mins: 25, where: "Terminal + agent",
    everyone: [
      "Run the script yourself first: python .agents/skills/daily-sales-report/scripts/sales_report.py orders.json menu.json",
      "Check: 4 orders, ₦29,800",
      "Ask Tolu: “Give me today's sales report.” Approve the command",
      "Compare: are the report's numbers the same as the script's?",
      "Add a 5th order to orders.json (copy one, change the number). Ask again",
    ],
    stretch: ["Make the script also print the average order value", "Add “Not sold today” ideas to the report format", "Build a 4th skill of your own with a script"],
    done: "The report uses the script's numbers exactly, and changes when you add an order.",
    fs: 11,
    notes: "Mac users type python3 if python is not found. The command runs in the terminal: learners must approve it (Request Review mode).",
  });

  s = content("Give Tolu the Day 11 tools", P);
  code(s, [
    "{",
    "  \"mcpServers\": {",
    "    \"mama-put-kitchen\": {",
    "      \"command\": \"C:\\\\Users\\\\YOU\\\\Desktop\\\\week-04-mcp\\\\.venv\\\\Scripts\\\\python.exe\",",
    "      \"args\": [\"C:\\\\Users\\\\YOU\\\\Desktop\\\\week-04-mcp\\\\kitchen_server.py\"]",
    "    }",
    "  }",
    "}",
  ], 0.5, 1.2, 9.0, 2.3, 10.5, ".agents/mcp_config.json (or your global config from Tuesday)");
  numbered(s, [
    "Already added the server on Tuesday? It's still there: nothing to do",
    "Otherwise: put YOUR paths in .agents/mcp_config.json (Mac: …/.venv/bin/python)",
    "Then type “start shift”: Tolu checks the menu and orders with the tools",
  ], 0.5, 3.6, 9.0, 0.47, 12, HEX.surface);
  s.addNotes("If the MCP server won't connect online, the skills still work with the menu.json and orders.json files: AGENTS.md says to use the files when the tools are not connected.");

  await lab({
    section: P, num: 4, title: "Tools & a full shift", mins: 30, where: "Antigravity",
    everyone: [
      "Check the mama-put-kitchen server shows its tools",
      "Type: start shift",
      "Paste 2 customer messages from the manual. Tolu drafts replies",
      "One customer confirms: let Tolu place the order (approve the tool call)",
      "Ask for a menu post (menu-post skill), then the sales report",
      "End: “Summarise your shift in 5 bullets”",
    ],
    stretch: ["Ask Tolu to suggest a NEW skill it needs. Build it", "Try one of the 3 messages that should ESCALATE", "Time the shift: how long would it take a human?"],
    done: "In one chat Tolu used at least 2 skills and 1 MCP tool, and you approved every action.",
    fs: 11,
    notes: "This is the 'AI employee' moment: one trigger, several skills, real tools, a human approving. Ask 2 breakout rooms to be ready to demo.",
  });

  await lab({
    section: P, num: 5, title: "Showcase & ship", mins: 20, where: "Meeting + github.com",
    everyone: [
      "Back in the main room. 3 pairs share screens: one skill + one tool call",
      "Take a screenshot of your shift summary",
      "Upload AGENTS.md, your skills folder and the screenshot to week-04/day12/ in your week-04 PR",
      "Can't see .agents when uploading? Upload the 3 skill folders inside a folder called skills/",
      "Check the green tick on your PR",
    ],
    stretch: ["Write week-04/day12/README.md: Tolu's job, skills and tools", "Record a 1-minute captioned screen video of a shift", "Review a classmate's skill and comment"],
    done: "Your PR has AGENTS.md, at least 2 skill folders with SKILL.md, and a shift screenshot.",
    fs: 11,
    notes: "Same week-04/<ID> branch and PR as Days 10 and 11. Review all week-04 PRs before Monday.",
  });

  s = content("Bonus: the same skill in Claude Code", P, "Project · bonus");
  code(s, [
    "# Copy the skills into Claude Code's folder",
    "$ mkdir -p .claude/skills",
    "$ cp -r .agents/skills/* .claude/skills/",
    "# (Windows: copy the folders in File Explorer)",
    "$ claude",
    "> /whatsapp-reply how much be jollof?",
  ], 0.5, 1.2, 5.6, 3.0, 11.5, "Terminal · paid Claude plan");
  card(s, "same", 6.3, 1.2, 3.2, 3.0, HEX.cream);
  txt(s, "Same SKILL.md, no changes. That's the power of an open standard. Claude Code also reads AGENTS.md when there is no CLAUDE.md.", { x: 6.5, y: 1.3, w: 2.85, h: 2.8, fontSize: 12.5, valign: "middle" });
  txt(s, "Cursor (free) reads .agents/skills/ directly: just open the folder in Cursor and ask.", { x: 0.5, y: 4.4, w: 9.0, h: 0.55, fontSize: 13, bold: true });
  s.addNotes("Facilitator demo if no learner has a paid Claude plan.");

  // ═════════════════════════ WRAP-UP ═════════════════════════
  pres.addSection({ title: WR });
  s = content("Week 4 in one picture", WR);
  await ill(s, "workflow-ladder", 0.5, 1.1, 9.0, 3.95, "The six rungs from beginner to advanced. This week you climbed all six: clear prompts, a rules file, plan first, small steps with Git, tools with MCP, and skills and AI employees.");
  s.addNotes("This week you climbed the whole ladder. Ask in the chat: which rung felt hardest?");

  s = content("Finish the Day 12 Quiz & reflection", WR, "Wrap-up · on your phone");
  steps4(s, [
    ["Open the Day 12 Quiz again", "Your Warm-up progress is saved"],
    ["Play the remaining worlds", "Skills, where they live, AI employees"],
    ["Reflect on the week", "What will you build with this?"],
    ["Your answers shape Week 5", "Class results only. Nobody sees your name"],
  ]);
  quizQrCard(s, "Day 12 Quiz");
  s.addNotes("Share the class results on screen (never individual names).");

  s = content("Weekend homework", WR);
  const hw = [
    [lu.LuGitPullRequest, "Finish & hand in", "Steps 1–5 in your week-04 PR (folder week-04/day12).", HEX.yellow],
    [lu.LuIdCard, "An AI employee for a real business", "Job description + 2 custom skills (1 with a script) for a business you know. → week-04/homework", HEX.mint],
    [lu.LuMessageCircle, "Interview the owner", "Ask a business owner which 3 jobs they'd give an AI employee. Write it down.", HEX.sky],
    [lu.LuNotebookPen, "Week 4 reflection", "README: the 6 rungs in your own words + what you'll build next.", HEX.lilac],
  ];
  for (let i = 0; i < hw.length; i++) {
    const x = 0.5 + i * 2.3;
    card(s, hw[i][1], x, 1.2, 2.1, 3.0, hw[i][3]);
    await iconCircle(s, hw[i][0], x + 0.2, 1.4, 0.6, HEX.white, HEX.ink, hw[i][1]);
    txt(s, hw[i][1], { x: x + 0.2, y: 2.15, w: 1.75, h: 0.55, fontSize: 13.5, bold: true });
    txt(s, hw[i][2], { x: x + 0.2, y: 2.75, w: 1.75, h: 1.4, fontSize: 11.5 });
  }
  card(s, "share", 0.5, 4.35, 9.0, 0.65, HEX.surface);
  txt(s, "Hand in before Monday. Need help? Comment on your pull request.", { x: 0.75, y: 4.35, w: 8.5, h: 0.65, fontSize: 13, valign: "middle", bold: true });
  s.addNotes("The real-business AI employee is the Day 12 assignment (scored /10). It is also a strong start for a final project.");

  s = content("Resources", WR);
  resources(s, [
    ["Official docs", HEX.mint, [["agentskills.io", "The open Skills standard", "https://agentskills.io"], ["Claude skills", "code.claude.com/docs/en/skills", "https://code.claude.com/docs/en/skills"], ["Antigravity skills", "antigravity.google/docs/skills", "https://antigravity.google/docs/skills"]]],
    ["Watch (free)", HEX.sky, [["Claude Skills full course", "YouTube", "https://www.youtube.com/watch?v=sduaTkhIm_w"], ["Claude Skills: AI employees", "YouTube", "https://www.youtube.com/watch?v=2Vcn2bAu2FA"], ["Antigravity Skills", "YouTube", "https://www.youtube.com/watch?v=cgl5tFN2zxA"]]],
    ["More", HEX.yellow, [["Skills + Antigravity", "YouTube · Claude skills in Antigravity", "https://www.youtube.com/watch?v=JVArnDgQ-UE"], ["Skills overview", "platform.claude.com", "https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview"], ["Day 12 manual", "Every step + messages"]]],
  ]);
  s.addNotes("Post the links in the chat. The videos are free; skip any paid community or course links mentioned inside them.");

  await closing("WEEK 4 · COMPLETE ✓", "You hired an AI employee.", "Website, MCP server, skills and an AI employee in one week. Next week we go further with agents. Have a great weekend!", lu.LuPartyPopper,
    "Thank everyone. Stay online a few minutes for anyone whose skill or server didn't work.", WR);

  await pres.writeFile({ fileName: OUT });
  console.log("Wrote", OUT);
})().catch(e => { console.error(e); process.exit(1); });
