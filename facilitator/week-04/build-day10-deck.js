// Builds: week-04/Day10-AI-Coding-Agents.pptx   (Week 4 · Day 10 · Monday, in class)
// Format from Week 4 on: a short introduction, then ONE main project (5 project steps).
// Run:  NODE_PATH=<folder with pptxgenjs, react, react-dom, react-icons, sharp, qrcode, @resvg/resvg-js>/node_modules node week-04/build-day10-deck.js
const path = require("path");
const lu = require("react-icons/lu");
const si = require("react-icons/si");
const { makeDeck, HEX } = require("./deck-kit");

const OUT = path.join(__dirname, "Day10-AI-Coding-Agents.pptx");
const SECTIONS = [["AI Agents", "Agents"], ["The 3 Tools", "Tools"], ["Pro Workflow", "Workflow"], ["Project", "Project"]];
const OUTCOMES = {
  "01": ["Tell autocomplete, chat and an agent apart", "Explain the agent loop: read, plan, act, check", "Say what YOU still do when an agent codes"],
  "02": ["Name what Claude Code, Antigravity and Cursor are good at", "Know which ones are free and which are paid", "Install Antigravity and open a project folder"],
  "03": ["Write a clear prompt with a done-when", "Write a rules file (AGENTS.md)", "Plan first, build in small steps, review and commit"],
  "04": ["Build a real website with an AI agent from a client brief", "Fix bugs by describing what you see", "Review the work and hand it in on GitHub"],
};
const K = makeDeck({
  title: "Day 10: AI Coding Agents: Claude Code, Antigravity & Cursor",
  footer: "Tech4Youth · Cohort 2 · Applied AI Engineering · Week 4 · Day 10",
  sections: SECTIONS, outcomes: OUTCOMES, session: "day10", totalLabs: 5, labWord: "Project step",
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
  txt(s, "TECH4YOUTH · COHORT 2 · WEEK 4 · DAY 10", { x: 0.6, y: 1.0, w: 8.5, h: 0.4, fontSize: 14, bold: true, color: HEX.yellow, charSpacing: 3 });
  s.addText("AI Coding Agents", { placeholder: "title" });
  s.addText("Claude Code · Google Antigravity · Cursor · from beginner to pro workflow · Project: build a real website with an agent", { placeholder: "body" });
  txt(s, "In class · bring your laptop and charger", { x: 0.6, y: 4.35, w: 7.5, h: 0.35, fontSize: 13, color: "BBBBBB" });
  s.addImage({ data: await icon(lu.LuWandSparkles, HEX.yellow), x: 8.3, y: 4.2, w: 0.9, h: 0.9, altText: "Magic wand icon", objectName: "title icon" });
  s.addNotes("Before class: install Antigravity on the class laptops and test one prompt (antigravity.google/download). Share the week-04/code/day10 folder in the WhatsApp group (AGENTS.md, PROJECT-BRIEF.md, menu.json, prompts.md). Keep the reference/ folder to yourself until the end. Check today's free models in Antigravity: model names change often (some were retired on 30 Nov 2026).");

  s = content("How today works", "Welcome");
  await iconCards(s, [
    [lu.LuCaptions, "Interpreter & text", "Our interpreter is at the front. Every word said is also on the slide.", HEX.sky],
    [lu.LuMessageSquareText, "Everything in writing", "Every step and every prompt is on the slide AND in the Day 10 manual.", HEX.cream],
    [lu.LuHand, "Raise a hand", "Stuck? Raise your hand and a helper comes to your desk.", HEX.mint],
    [lu.LuShieldAlert, "You are the boss", "The agent asks before it acts. Read before you click Accept.", HEX.coral],
    [lu.LuUsers, "Pair up", "Sit with a buddy. Swap who types at every project step.", HEX.lilac],
    [lu.LuSmile, "Nothing is timed", "Go at your pace. The manual has every step.", HEX.yellow],
  ], 3, 0.5, 1.2, 2.87, 1.75, 0.2, 0.2);
  s.addNotes("New format from this week: a short introduction, then ONE big project for the rest of the day. The project is split into 5 steps; each step is scored like a lab.");

  s = content("This week: Mama Put Kitchen gets an AI team", "Welcome", "Welcome · week 4 story");
  await iconCards(s, [
    [lu.LuGlobe, "Mon · Day 10", "AI coding agents build the shop's WEBSITE: menu, basket, order on WhatsApp.", HEX.yellow],
    [lu.LuPlug, "Tue · Day 11", "We build an MCP SERVER so any AI app can read the menu and save orders.", HEX.mint],
    [lu.LuIdCard, "Fri · Day 12", "We hire Tolu as an AI EMPLOYEE with a job description and custom skills.", HEX.lilac],
  ], 3, 0.5, 1.2, 2.87, 2.25, 0.2, 0.2, 15, 13);
  card(s, "recap", 0.5, 3.7, 9.0, 1.3, HEX.surface);
  await iconCircle(s, lu.LuBotMessageSquare, 0.75, 3.95, 0.8, HEX.white, HEX.ink, "Day 7 recap");
  txt(s, [{ text: "Remember Day 7? ", options: { bold: true } }, { text: "You built Tolu, a chatbot for Mama Put Kitchen in Wuse 2. This week the same shop gets a website, a tool server and an AI employee. Same menu all week: menu.json." }],
    { x: 1.8, y: 3.7, w: 7.5, h: 1.3, fontSize: 14, valign: "middle" });
  s.addNotes("One business through the whole week makes every new idea concrete. Ask: who showed their Tolu bot to a real business owner? What did they say?");

  s = content("Today's agenda", "Welcome");
  await rows(s, [
    [lu.LuBot, "AI coding agents", "Autocomplete vs chat vs agent, the agent loop", "Intro", HEX.sky],
    [lu.LuLaptop, "The 3 tools", "Claude Code, Antigravity, Cursor: setup", "Intro", HEX.cream],
    [lu.LuRoute, "The pro workflow", "Prompt, rules file, plan, small steps, Git", "Intro", HEX.mint],
    [lu.LuStore, "Main project", "Build Mama Put Kitchen's website with an agent", "Steps 1–5", HEX.yellow],
    [lu.LuPartyPopper, "Show & tell", "Demo, quiz, homework", "", HEX.lilac],
  ], 1.15, 0.76);
  s.addNotes("Keep the introduction short (about a third of the day). Most of the time goes to the project.");

  s = content("Today's project in 5 steps", "Welcome", "Welcome · main project");
  labGrid(s, [
    ["STEP 1", "Set up the workspace", "Antigravity", "A project folder + AGENTS.md", HEX.sky],
    ["STEP 2", "Plan first", "Agent · plan", "An approved plan", HEX.lilac],
    ["STEP 3", "Build & preview", "Agent + browser", "Website version 1", HEX.mint],
    ["STEP 4", "Improve & fix", "Agent + browser", "3 upgrades, 1 bug fixed", HEX.coral],
    ["STEP 5", "Review & ship", "github.com", "Your site in your PR", HEX.yellow],
    ["BONUS", "Same project, new tool", "Cursor / Claude Code", "Compare 2 agents", HEX.cream],
  ]);
  s.addNotes("Each step has an Everyone track (enough to pass) and a Stretch challenge. The Bonus is for fast pairs, or homework.");

  s = content("Warm-up: Day 10 Quiz", "Welcome", "Welcome · on your phone");
  steps4(s, [
    ["Scan the QR code", "Or type the link into your phone's browser"],
    ["Pick “Day 10 Quiz”", "Same first name as before"],
    ["Play the Warm-up world now", "Quick questions on Day 7"],
    ["Finish the rest at the end", "Your progress is saved. Nothing is timed"],
  ]);
  quizQrCard(s, "Day 10 Quiz");
  s.addNotes("Before class: open /host, pick 'Day 10 Quiz' and check it is Open.");

  // ═════════════════════════ 01 AGENTS ═════════════════════════
  pres.addSection({ title: "AI Agents" });
  await divider("01", "From chatbot to coding agent", "An AI that does not just answer: it reads your files, makes a plan, writes the code and checks it.", lu.LuBot, "AI Agents",
    "On Day 7 we called an AI model from Python. Today the AI drives the computer for us, and we become the manager.");

  s = content("Three ways AI helps you code", "AI Agents");
  await ill(s, "ai-help-levels", 0.5, 1.1, 9.0, 3.95, "Autocomplete finishes the line you are typing; chat answers questions and you copy and paste; an agent does the whole task while you plan and review. More power for the AI means more checking for you.");
  s.addNotes("All three tools today can do all three levels. We focus on level 3: the agent. Ask: which level did we use on Day 2 when we asked Claude for code and pasted it? (Chat.)");

  s = content("What makes it an “agent”?", "AI Agents");
  await iconCards(s, [
    [lu.LuBrain, "A model", "The brain: Gemini, Claude, GPT. It thinks and writes.", HEX.lilac],
    [lu.LuWrench, "Tools", "Hands: read files, edit files, run commands, open a browser.", HEX.mint],
    [lu.LuRefreshCw, "A loop", "It keeps going: try, check the result, fix, until the task is done.", HEX.sky],
    [lu.LuFileText, "Context", "What it knows: your files, your rules file, your messages.", HEX.cream],
  ], 2, 0.5, 1.2, 4.4, 1.7, 0.2, 0.2, 15, 13);
  s.addNotes("Agent = model + tools + a loop. A chatbot only has the model. That's why an agent can build a whole website: it can create files and test them.");

  s = content("The agent loop", "AI Agents");
  await ill(s, "agent-loop", 0.5, 1.1, 9.0, 3.95, "The agent loop: 1 read files and rules, 2 plan the steps, 3 act by editing files and running commands, 4 check by testing and fixing, then repeat. You sit in the middle: you give the goal, approve and review, and you can stop it any time.");
  s.addNotes("Walk the loop with a real example: 'add a basket to the website'. Read: it opens index.html. Plan: 3 steps. Act: edits script.js. Check: opens the browser, sees an error, fixes it. Esc stops Claude Code; every tool has a Stop button.");

  s = content("You are still the engineer", "AI Agents");
  card(s, "you do", 0.5, 1.2, 4.4, 3.8, HEX.mint);
  txt(s, "✓ YOUR JOB", { x: 0.7, y: 1.35, w: 4, h: 0.3, fontSize: 13, bold: true, color: HEX.green });
  bullets(s, ["Decide WHAT to build (the brief)", "Give context: files, rules, examples", "Read the plan before you approve it", "Test in the browser: does it really work?", "Understand the code you hand in", "Keep secrets out (keys, passwords)"], { x: 0.7, y: 1.8, w: 4.0, h: 3.1, fontSize: 13 });
  card(s, "agent does", 5.1, 1.2, 4.4, 3.8, HEX.lilac);
  txt(s, "THE AGENT'S JOB", { x: 5.3, y: 1.35, w: 4, h: 0.3, fontSize: 13, bold: true, color: HEX.purple });
  bullets(s, ["Type the code fast", "Find files and read them", "Run commands and tests", "Explain code in simple words", "Suggest ideas and fixes"], { x: 5.3, y: 1.8, w: 4.0, h: 2.2, fontSize: 13 });
  txt(s, "Agents make mistakes and sound sure. Trust, but check.", { x: 5.3, y: 4.1, w: 4.0, h: 0.75, fontSize: 12.5, bold: true });
  s.addNotes("'Vibe coding' (accepting everything without reading) is fine for a quick toy. For anything real, you read, test and understand. Employers hire people who can check the AI's work.");

  // ═════════════════════════ 02 TOOLS ═════════════════════════
  pres.addSection({ title: "The 3 Tools" });
  await divider("02", "Claude Code, Antigravity & Cursor", "Three popular AI coding agents. Same idea, different homes and prices.", lu.LuLaptop, "The 3 Tools",
    "Learn the ideas, not the buttons. Buttons change every month; plan, review and rules files work in every tool.");

  s = content("Meet the three agents", "The 3 Tools");
  await iconCards(s, [
    [si.SiClaude, "Claude Code", "By Anthropic. Lives in the terminal, VS Code, a desktop app and the web. Very strong agent. Needs a PAID Claude plan or API credit.", HEX.coral],
    [si.SiGoogle, "Google Antigravity", "By Google. Agent-first app and IDE with a built-in browser. FREE plan with a weekly limit. Our class tool today.", HEX.mint],
    [si.SiCursor, "Cursor", "A code editor built on VS Code, with Tab autocomplete and an Agent. FREE plan with limited agent requests.", HEX.sky],
  ], 3, 0.5, 1.2, 2.87, 3.8, 0.2, 0.2, 15, 12.5);
  s.addNotes("Prices and limits change often: check claude.com/pricing, antigravity.google/pricing and cursor.com/pricing before class. As of Nov 2026: Claude Code is not in the free Claude plan; Antigravity has a $0 individual plan with a weekly quota; Cursor has a Free plan with limited agent requests.");

  s = content("Side by side", "The 3 Tools");
  table(s, ["", "Claude Code", "Antigravity", "Cursor"], [
    ["Made by", "Anthropic", "Google", "Anysphere (Cursor)"],
    ["Looks like", "Terminal + VS Code panel", "Desktop app / IDE", "VS Code with AI"],
    ["Free?", "No: paid plan or API", "Yes: weekly quota", "Yes: limited"],
    ["Plan first", "Shift+Tab → plan mode", "Planning → Implementation Plan", "Shift+Tab → Plan mode"],
    ["Rules file", "CLAUDE.md (or AGENTS.md)", "AGENTS.md or GEMINI.md", "AGENTS.md or .cursor/rules"],
    ["Best for", "Big, careful tasks", "Free building + browser testing", "Editing with AI beside you"],
  ], 0.5, 1.2, [1.5, 2.5, 2.5, 2.5], 11.5, 0.52);
  s.addNotes("Big lesson: AGENTS.md works in all three, so you can switch tools without rewriting your rules. Claude Code reads AGENTS.md when there is no CLAUDE.md.");

  s = content("Set up Antigravity (our class tool)", "The 3 Tools", "The 3 Tools · setup");
  steps4(s, [
    ["Download", "antigravity.google/download → Windows, Mac or Linux"],
    ["Sign in with Google", "Use a personal Gmail (school/work accounts may not work)"],
    ["Open a folder", "Make week-04-site on your Desktop and open it"],
    ["Say hello", "Ask the agent: “What can you do in this folder?”"],
  ]);
  card(s, "two versions", 5.85, 1.15, 3.65, 3.85, HEX.mint);
  txt(s, "TWO WAYS TO USE IT", { x: 6.05, y: 1.3, w: 3.3, h: 0.3, fontSize: 10, bold: true, color: HEX.green, charSpacing: 1.5 });
  txt(s, [{ text: "Antigravity IDE", options: { bold: true, breakLine: true } }, { text: "An editor like VS Code with an agent panel on the right (Ctrl+L / Cmd+L). Best for today.", options: { breakLine: true } }, { text: " ", options: { breakLine: true } },
    { text: "Antigravity App", options: { bold: true, breakLine: true } }, { text: "A command centre to run and review many agents at once. Try it later." }], { x: 6.05, y: 1.7, w: 3.3, h: 3.2, fontSize: 12.5 });
  s.addNotes("The download page lists the App and the standalone IDE. For beginners the IDE feels like the VS Code they already know. Both use the same agent and the same free quota. Personal Google accounts only for the AI Pro/Ultra plans; workspace accounts may be blocked.");

  s = content("Antigravity: a quick tour", "The 3 Tools");
  await iconCards(s, [
    [lu.LuFolderTree, "Files", "Your project's files on the left, just like VS Code.", HEX.cream],
    [lu.LuBotMessageSquare, "Agent panel", "Type tasks on the right. Pick the model under the box.", HEX.lilac],
    [lu.LuListTodo, "Artifacts", "The agent shows its plan, the changes and a walkthrough you can comment on.", HEX.mint],
    [lu.LuShieldCheck, "Permissions", "Choose how much it may do alone: Request Review is the safest.", HEX.coral],
    [lu.LuGlobe, "Browser", "It can open your site in a built-in browser to test it.", HEX.sky],
    [lu.LuGauge, "Quota", "Free plan = weekly limit. Short, clear prompts save it.", HEX.yellow],
  ], 3, 0.5, 1.2, 2.87, 1.75, 0.2, 0.2, 14, 12);
  s.addNotes("Permission presets in Antigravity: Request Review (always ask), Default (sandbox, asks outside it), Auto, and Turbo (no limits). Today everyone uses Request Review or Default. Never Turbo on a laptop with important files.");

  s = content("Options 2 and 3: Cursor and Claude Code", "The 3 Tools", "The 3 Tools · setup");
  card(s, "cursor", 0.5, 1.2, 4.4, 3.8, HEX.sky);
  txt(s, "CURSOR (FREE PLAN)", { x: 0.7, y: 1.35, w: 4, h: 0.3, fontSize: 12, bold: true, color: HEX.purple, charSpacing: 1 });
  numbered(s, ["Download from cursor.com/download", "Sign up (free) and open your folder", "Open Agent: Cmd+I (Mac) / Ctrl+I", "Shift+Tab in the chat box = Plan mode", "It reads AGENTS.md automatically"], 0.7, 1.75, 4.0, 0.62, 12);
  code(s, [
    "# Claude Code (paid plan)",
    "# Mac / Linux:",
    "$ curl -fsSL https://claude.ai/install.sh | bash",
    "# Windows PowerShell:",
    "$ irm https://claude.ai/install.ps1 | iex",
    "",
    "$ cd week-04-site",
    "$ claude",
    "> /init     # makes a CLAUDE.md for you",
  ], 5.1, 1.2, 4.4, 3.8, 11, "Terminal");
  s.addNotes("Claude Code needs a Pro, Max, Team or Enterprise plan or a Console (API) account: the free claude.ai plan does not include it. Facilitator demo only unless a learner already pays. There is also a VS Code extension: search 'Claude Code' in Extensions.");

  s = content("Claude Code cheat sheet (demo)", "The 3 Tools");
  table(s, ["Type or press", "What it does"], [
    ["claude", "Start Claude Code in the current folder"],
    ["Shift+Tab", "Switch mode: ask before edits → accept edits → plan mode"],
    ["/init", "Write a starter CLAUDE.md about your project"],
    ["/plan  add a basket", "Plan only: reads files, changes nothing"],
    ["Esc", "Stop the agent right now"],
    ["/clear   /compact", "Start fresh / shrink a long chat to save context"],
    ["/rewind", "Go back to an earlier point (undo)"],
    ["/mcp", "See connected MCP servers (Day 11)"],
  ], 0.5, 1.2, [3.0, 6.0], 11.5, 0.42);
  s.addNotes("Show these live in a terminal. Every tool has the same ideas with different keys: stop, plan, undo, fresh chat.");

  // ═════════════════════════ 03 WORKFLOW ═════════════════════════
  pres.addSection({ title: "Pro Workflow" });
  await divider("03", "The pro workflow", "Six habits that take you from beginner to advanced, in any tool.", lu.LuRoute, "Pro Workflow",
    "Today we climb rungs 1 to 4. Rung 5 (MCP) is tomorrow, rung 6 (skills and AI employees) is Friday.");

  s = content("From beginner to advanced", "Pro Workflow");
  await ill(s, "workflow-ladder", 0.5, 1.1, 9.0, 3.95, "Six rungs: 1 clear prompt, 2 rules file, 3 plan first, 4 small steps with review and Git, 5 tools with MCP, 6 skills, sub-agents and AI employees.");
  s.addNotes("Most beginners stay on rung 1 and wonder why the agent makes a mess. Pros live on rungs 2 to 4 every day.");

  s = content("Rung 1 · A clear prompt", "Pro Workflow");
  code(s, ["make me a website for", "a restaurant"], 0.5, 1.2, 4.0, 1.5, 14, "✗ Vague");
  txt(s, "The agent must guess everything: which food? which colours? which files? It guesses wrong.", { x: 0.5, y: 2.85, w: 4.0, h: 1.0, fontSize: 12.5, color: HEX.muted });
  code(s, [
    "Build a one-page site for Mama Put",
    "Kitchen using menu.json.",
    "Show each dish and its price in ₦.",
    "Add + and − buttons and a total.",
    "Plain HTML, CSS, JS. Mobile first.",
    "Done when: I can double-click",
    "index.html and order 2 jollof.",
  ], 4.7, 1.2, 4.8, 2.9, 12, "✓ Clear");
  card(s, "formula", 0.5, 4.25, 9.0, 0.75, HEX.yellow);
  txt(s, [{ text: "Formula: ", options: { bold: true } }, { text: "Goal + context (files) + details + rules + “Done when…”. Same as Day 2 prompting!" }], { x: 0.75, y: 4.25, w: 8.5, h: 0.75, fontSize: 13.5, valign: "middle" });
  s.addNotes("'Done when' is the magic line: it tells the agent when to stop and gives you a test.");

  s = content("Rung 2 · A rules file the agent always reads", "Pro Workflow");
  code(s, [
    "# Rules for any AI agent in this folder",
    "## Project",
    "A website for Mama Put Kitchen.",
    "Read PROJECT-BRIEF.md first.",
    "## About me",
    "I am a beginner. Explain changes simply.",
    "## Tech rules",
    "- Plain HTML, CSS, JS. No frameworks.",
    "- Buttons at least 44px. Text 16px+.",
    "## How to work",
    "- Plan first, wait for my OK.",
  ], 0.5, 1.2, 4.8, 3.8, 11, "AGENTS.md");
  table(s, ["File", "Read by"], [
    ["AGENTS.md", "Antigravity, Cursor, Claude Code*"],
    ["CLAUDE.md", "Claude Code"],
    ["GEMINI.md", "Antigravity"],
    [".cursor/rules/*.mdc", "Cursor"],
  ], 5.5, 1.2, [1.7, 2.3], 11, 0.5);
  txt(s, "* Claude Code reads AGENTS.md when there is no CLAUDE.md. Write it once: every new chat starts with your rules.", { x: 5.5, y: 3.85, w: 4.0, h: 1.1, fontSize: 11.5, color: HEX.muted });
  s.addNotes("Without a rules file you repeat yourself in every chat. The full AGENTS.md is in the starter folder and the manual.");

  s = content("Rung 3 · Plan first, then build", "Pro Workflow");
  numbered(s, [
    "Ask for a PLAN only: “Make a plan. Don't write code yet.”",
    "Read it. Is anything missing or wrong? Comment on it.",
    "Approve it, then let the agent build.",
    "Compare the result with the plan.",
  ], 0.5, 1.2, 4.6, 0.62, 13);
  card(s, "why", 0.5, 3.85, 4.6, 1.15, HEX.cream);
  txt(s, "A mistake in the plan costs 10 seconds to fix. In 300 lines of code it costs an hour.", { x: 0.7, y: 3.85, w: 4.2, h: 1.15, fontSize: 13, valign: "middle", bold: true });
  table(s, ["Tool", "How to plan"], [
    ["Antigravity", "Planning → Implementation Plan (comment on it)"],
    ["Cursor", "Shift+Tab in the chat → Plan mode"],
    ["Claude Code", "Shift+Tab → plan mode, or /plan"],
  ], 5.3, 1.2, [1.3, 2.9], 11.5, 0.6);
  s.addNotes("Plan mode is read-only: the agent looks around but changes nothing. Great for big changes and for learning.");

  s = content("Rung 4 · Small steps, review, commit", "Pro Workflow");
  await iconCards(s, [
    [lu.LuTarget, "One change at a time", "“Add the basket” then “add delivery”. Not 10 features in one prompt.", HEX.sky],
    [lu.LuEye, "Read every change", "Look at the diff (green = added, red = removed) before you Accept.", HEX.lilac],
    [lu.LuGlobe, "Test it yourself", "Open the page. Click every button. Try it on a phone size.", HEX.mint],
    [lu.LuSave, "Commit when it works", "A Git commit is a save point. Broken later? Go back to it.", HEX.yellow],
  ], 2, 0.5, 1.2, 4.4, 1.7, 0.2, 0.2, 15, 12.5);
  s.addNotes("Undo options: Claude Code /rewind, Antigravity and Cursor let you reject or revert changes, and Git always works: git restore <file> or go back to the last commit.");

  s = content("Safety: the agent can run commands", "Pro Workflow");
  await iconCards(s, [
    [lu.LuShieldCheck, "Ask-first mode", "Start with “Request Review” (Antigravity) or the default ask mode. Approve each command.", HEX.mint],
    [lu.LuFolderOpen, "One project folder", "Open only the project folder, never your whole Desktop or Documents.", HEX.sky],
    [lu.LuKeyRound, "No secrets", "Never paste API keys or passwords into the chat. Keys stay in .env.", HEX.coral],
    [lu.LuCircleHelp, "Don't understand? Ask", "“What does this command do?” before you click Run.", HEX.cream],
  ], 2, 0.5, 1.2, 4.4, 1.7, 0.2, 0.2, 15, 12.5);
  s.addNotes("Real story pattern: people who switched on 'run everything' modes have lost files. Commands like rm, del, format or anything with sudo deserve a second look.");

  s = content("Save your free quota (and your context)", "Pro Workflow");
  await iconCards(s, [
    [lu.LuMessageCircle, "New chat per task", "Long chats get slow, confused and use more quota.", HEX.sky],
    [lu.LuFileText, "Point to files", "“Look at script.js” beats “look at everything”.", HEX.cream],
    [lu.LuCpu, "Pick the right model", "Fast models for small edits, strong models for planning.", HEX.lilac],
    [lu.LuGauge, "Know your limits", "Free plans refresh weekly (Antigravity) or are “limited” (Cursor).", HEX.mint],
  ], 2, 0.5, 1.2, 4.4, 1.7, 0.2, 0.2, 15, 12.5);
  s.addNotes("Context = everything the model can see right now. Too much and it forgets the rules at the top. Claude Code: /clear and /compact.");

  // ═════════════════════════ 04 PROJECT ═════════════════════════
  pres.addSection({ title: P });
  await divider("04", "Project: Mama Put Kitchen website", "From a client brief to a working website, with an AI agent doing the typing and you doing the engineering.", lu.LuStore, P,
    "Everyone builds the same project today, so helpers can support everyone. Homework: build one for a real business.", "5 PROJECT STEPS");

  s = content("The client brief", P);
  card(s, "brief", 0.5, 1.2, 5.6, 3.8, HEX.cream);
  txt(s, "MUST HAVE (VERSION 1)", { x: 0.7, y: 1.35, w: 5.2, h: 0.3, fontSize: 10.5, bold: true, color: HEX.purple, charSpacing: 1.5 });
  numbered(s, ["Header: shop name + welcome line", "Menu from menu.json, prices in ₦, sold-out greyed", "Basket: + / − buttons, total, delivery tick box (₦1,000)", "“Order on WhatsApp” button with the order typed in", "Hours, area, payment, WhatsApp number"], 0.7, 1.75, 5.2, 0.6, 12.5, HEX.white);
  await ill(s, "site-phone-top", 6.3, 1.15, 3.2, 3.9, "Phone screenshot of a finished version: dark header with Mama Put Kitchen in yellow, menu cards with prices and plus and minus buttons");
  s.addNotes("Read PROJECT-BRIEF.md together. The screenshot is ONE possible result: theirs will look different, and that's fine. Rules: plain HTML/CSS/JS, mobile first, big buttons, brand colours charcoal and yellow.");

  await lab({
    section: P, num: 1, title: "Set up the workspace", mins: 15, where: "Antigravity",
    everyone: [
      "Make a folder week-04-site on your Desktop",
      "Copy in AGENTS.md, PROJECT-BRIEF.md and menu.json from the starter files",
      "Open Antigravity → open the week-04-site folder",
      "Open AGENTS.md: change “About me” to describe YOU",
      "Set permissions to Request Review (or Default)",
      "Ask: “Read AGENTS.md and tell me the rules in 3 bullets.”",
    ],
    stretch: ["Add a rule: “Explain every new word you use”", "Ask the agent which model it is using", "Open the same folder in Cursor: does it find AGENTS.md?"],
    done: "The agent repeats your rules back to you correctly.",
    fs: 11.5,
    notes: "If a learner cannot install Antigravity, pair them with a buddy. Common issue: they opened the wrong folder (e.g. Downloads). The folder name must show at the top of the file list.",
  });

  await lab({
    section: P, num: 2, title: "Plan first", mins: 20, where: "Agent · plan",
    everyone: [
      "Start a new chat. Choose Planning (or plan mode)",
      "Paste the Step 2 prompt from prompts.md",
      "Read the plan: which files? which features?",
      "Compare it with the brief: is anything missing?",
      "Ask for one change, e.g. “Also add the WhatsApp number in the footer”",
      "Approve the plan when it is right",
    ],
    stretch: ["Ask: “What could go wrong with this plan?”", "Ask the agent to draw the page layout in text", "Ask it to estimate how many lines of code"],
    done: "You have a plan that lists index.html, style.css and script.js and covers all 5 must-haves.",
    fs: 11.5,
    notes: "Insist on reading the plan. Ask 2 pairs to read their plan aloud (interpreter signs) and compare: plans differ, that's normal.",
  });

  code(s = content("The Step 2 and Step 3 prompts", P, "Project · prompt cards"), [
    "STEP 2 · PLAN",
    "Read AGENTS.md, PROJECT-BRIEF.md and menu.json.",
    "Make a step-by-step plan to build version 1",
    "of the website. List the files you will create",
    "and what each one does. Do not write code yet.",
    "",
    "STEP 3 · BUILD",
    "The plan looks good. Build version 1 now,",
    "following the plan. When you finish, tell me",
    "how to open it and what to check.",
  ], 0.5, 1.2, 9.0, 3.8, 13, "prompts.md");
  s.addNotes("All prompts are in prompts.md and the manual so nobody has to copy from the screen.");

  await lab({
    section: P, num: 3, title: "Build & preview", mins: 30, where: "Agent + browser",
    everyone: [
      "Send the Step 3 prompt",
      "Watch the agent work. Approve file changes after a quick look",
      "Double-click index.html to open it in Chrome",
      "Phone view: right-click → Inspect → phone icon (Ctrl+Shift+M)",
      "Click + and −. Tick delivery. Is the total right?",
      "Click “Order on WhatsApp”: is the message correct?",
    ],
    stretch: ["Ask the agent to test the page in its own browser", "Check the total by hand: 2 jollof + 1 chicken + delivery = ₦7,500", "Make a Git commit: “Version 1 works”"],
    done: "Your site opens, shows the menu and the total for 2 jollof + 1 chicken + delivery is ₦7,500.",
    fs: 11.5,
    notes: "Expected total check: 2 × 2,500 + 1,500 + 1,000 = 7,500. If it's wrong, that's a great Step 4 bug. Moi moi is sold out in menu.json: its buttons should be disabled.",
  });

  s = content("When something breaks: talk like a tester", P);
  card(s, "bad", 0.5, 1.2, 4.4, 1.6, HEX.coral);
  txt(s, "✗ “It's not working. Fix it.”", { x: 0.7, y: 1.3, w: 4.0, h: 0.4, fontSize: 13.5, bold: true, color: HEX.red });
  txt(s, "The agent must guess what you saw, and may change the wrong thing.", { x: 0.7, y: 1.75, w: 4.0, h: 0.9, fontSize: 12.5 });
  card(s, "good", 5.1, 1.2, 4.4, 1.6, HEX.mint);
  txt(s, "✓ Say what you DID, SAW and EXPECTED", { x: 5.3, y: 1.3, w: 4.0, h: 0.4, fontSize: 13.5, bold: true, color: HEX.green });
  txt(s, "“I ticked delivery, then removed all items. The total shows ₦1,000. It should be ₦0.”", { x: 5.3, y: 1.75, w: 4.0, h: 0.9, fontSize: 12.5 });
  await iconCards(s, [
    [lu.LuClipboardCheck, "Paste the error", "Copy red text from the browser Console (F12).", HEX.sky],
    [lu.LuMonitor, "Add a screenshot", "Most agents accept images: drag it into the chat.", HEX.cream],
    [lu.LuUndo2, "Still broken?", "Undo to your last commit and try a smaller step.", HEX.lilac],
  ], 3, 0.5, 3.0, 2.87, 2.0, 0.2, 0.2, 14, 12);
  s.addNotes("This is the most important skill of the day. Same as reporting a bug to a human developer.");

  await lab({
    section: P, num: 4, title: "Improve & fix", mins: 35, where: "Agent + browser",
    everyone: [
      "Send ONE improvement prompt from prompts.md. Test it",
      "Send a second improvement. Test it",
      "Find a bug (or use the delivery bug) and describe it: did / saw / expected",
      "Ask: “Explain script.js to me like I am new to JavaScript”",
      "Commit after each change that works",
    ],
    stretch: ["Add the “Today's special” banner", "Add dark mode or a search box", "Ask the agent to check colour contrast and button sizes"],
    done: "Two upgrades and one bug fix work, and you can explain what one function in script.js does.",
    fs: 12,
    notes: "Go round and ask each learner: 'Show me one function and tell me what it does.' That is the understanding check for the step score.",
  });

  s = content("Version control while you build", P);
  code(s, [
    "# In the Antigravity / Cursor terminal (or ask the agent)",
    "$ git init",
    "$ git add .",
    "$ git commit -m \"Version 1: menu and basket work\"",
    "# ...more changes...",
    "$ git commit -am \"Add today's special banner\"",
    "# Made a mess? Go back to the last save point:",
    "$ git restore .",
  ], 0.5, 1.2, 5.6, 3.8, 12, "Terminal");
  card(s, "or ask", 6.3, 1.2, 3.2, 3.8, HEX.cream);
  txt(s, "OR ASK THE AGENT", { x: 6.5, y: 1.35, w: 2.9, h: 0.3, fontSize: 10.5, bold: true, color: HEX.purple, charSpacing: 1.5 });
  txt(s, "“Commit everything with a short message that says what changed.”\n\nYou learned Git on Day 2. Agents speak Git too, and you check what they did with git log.", { x: 6.5, y: 1.75, w: 2.85, h: 3.1, fontSize: 12.5 });
  s.addNotes("Git is the safety net that makes agents safe to use. Commit every time something works.");

  await lab({
    section: P, num: 5, title: "Review & ship", mins: 20, where: "github.com",
    everyone: [
      "Send the Step 5 review prompt. Fix anything missing",
      "Take a phone-size screenshot of your site",
      "Class repo → students → your folder → Add file → Upload files",
      "Upload index.html, style.css, script.js, AGENTS.md + screenshot into week-04/day10/",
      "Create a new branch week-04/YOUR-ID → Propose changes → Create pull request",
      "Check the green tick on your PR",
    ],
    stretch: ["Write week-04/day10/README.md: what you built and 1 thing the agent got wrong", "Publish the site free with GitHub Pages", "Ask a classmate to test your site on their phone"],
    done: "Your PR shows the 3 site files, AGENTS.md and a screenshot. The green tick is there.",
    fs: 11,
    notes: "Same hand-in flow as Week 3: branch week-04/<ID>, one PR for the whole week (add Day 11 and Day 12 later). The folder-guard bot comments on every PR.",
  });

  s = content("Bonus: same project, different agent", P, "Project · bonus");
  table(s, ["Question", "Agent 1: ______", "Agent 2: ______"], [
    ["Did it follow AGENTS.md?", "", ""],
    ["How good was the plan? (1–5)", "", ""],
    ["Did version 1 work first time?", "", ""],
    ["How many bugs did you fix?", "", ""],
    ["Which explained code best?", "", ""],
  ], 0.5, 1.2, [3.6, 2.7, 2.7], 12, 0.46);
  txt(s, "Copy your week-04-site folder, open the copy in Cursor (free) or Claude Code, and send the same prompts. Fill the table in your README.", { x: 0.5, y: 4.5, w: 9.0, h: 0.55, fontSize: 12.5, bold: true });
  s.addNotes("This teaches the main idea of the day: tools change, the workflow stays.");

  // ═════════════════════════ WRAP-UP ═════════════════════════
  pres.addSection({ title: WR });
  s = content("Show & tell", WR);
  await iconCards(s, [
    [lu.LuMonitor, "Show your site", "2–3 pairs show their site on the projector (no keys on screen).", HEX.yellow],
    [lu.LuBug, "Best bug story", "What went wrong, and how did you describe it to the agent?", HEX.coral],
    [lu.LuLightbulb, "One lesson", "Each pair: one thing you will always do with agents from now on.", HEX.mint],
  ], 3, 0.5, 1.2, 2.87, 3.8, 0.2, 0.2, 15, 13);
  s.addNotes("Celebrate the bug stories as much as the pretty sites: debugging with an agent is the real skill.");

  s = content("Finish the Day 10 Quiz & reflection", WR, "Wrap-up · on your phone");
  steps4(s, [
    ["Open the Day 10 Quiz again", "Your Warm-up progress is saved"],
    ["Play the remaining worlds", "Agents, the 3 tools, the workflow"],
    ["Reflect on today", "How did it feel to manage an agent?"],
    ["Your answers shape Day 11", "Class results only. Nobody sees your name"],
  ]);
  quizQrCard(s, "Day 10 Quiz");
  s.addNotes("Share the class results on screen (never individual names).");

  s = content("Homework", WR);
  const hw = [
    [lu.LuGitPullRequest, "Finish & hand in", "Steps 1–5 in your week-04 PR (folder week-04/day10).", HEX.yellow],
    [lu.LuStore, "A site for a real business", "Change the brief and menu.json for a real shop near you. Build it with the agent. → week-04/homework", HEX.mint],
    [lu.LuScale, "Agent taste test", "Do the Bonus table with 2 agents. Who won and why? → README", HEX.sky],
    [lu.LuNotebookPen, "Your own AGENTS.md", "Write the rules YOU want every agent to follow. Keep it for all projects.", HEX.lilac],
  ];
  for (let i = 0; i < hw.length; i++) {
    const x = 0.5 + i * 2.3;
    card(s, hw[i][1], x, 1.2, 2.1, 3.0, hw[i][3]);
    await iconCircle(s, hw[i][0], x + 0.2, 1.4, 0.6, HEX.white, HEX.ink, hw[i][1]);
    txt(s, hw[i][1], { x: x + 0.2, y: 2.15, w: 1.75, h: 0.55, fontSize: 14, bold: true });
    txt(s, hw[i][2], { x: x + 0.2, y: 2.75, w: 1.75, h: 1.4, fontSize: 11.5 });
  }
  card(s, "share", 0.5, 4.35, 9.0, 0.65, HEX.surface);
  txt(s, "Bring your laptop tomorrow with Python and your venv working: we build an MCP server.", { x: 0.75, y: 4.35, w: 8.5, h: 0.65, fontSize: 13, valign: "middle", bold: true });
  s.addNotes("The real-business site is the assignment for Day 10 (scored /10 with the usual rubric).");

  s = content("Resources", WR);
  resources(s, [
    ["Official docs", HEX.mint, [["antigravity.google/docs", "Antigravity docs", "https://antigravity.google/docs"], ["code.claude.com/docs", "Claude Code docs", "https://code.claude.com/docs/en/overview"], ["cursor.com/docs", "Cursor docs", "https://cursor.com/docs"]]],
    ["Watch (free)", HEX.sky, [["Learn Claude Code", "YouTube · 1-video course", "https://www.youtube.com/watch?v=3TwbE7gv6qo"], ["Antigravity masterclass", "YouTube · 2-hour build", "https://www.youtube.com/watch?v=sGzMloTFPyU"], ["Day 10 manual", "Every step and prompt"]]],
    ["Pricing (check often)", HEX.yellow, [["antigravity.google/pricing", "Free plan + limits", "https://antigravity.google/pricing"], ["claude.com/pricing", "Plans with Claude Code", "https://claude.com/pricing"], ["cursor.com/pricing", "Free plan + limits", "https://cursor.com/pricing"]]],
  ]);
  s.addNotes("Post these links in the class WhatsApp group after the session. The videos are free on YouTube; skip any paid community links mentioned inside them.");

  await closing("DAY 10 · COMPLETE ✓", "You managed an AI agent.", "Brief → plan → build → test → fix → ship. That is the job. Tomorrow we give AI apps new tools with MCP.", lu.LuPartyPopper,
    "Thank everyone. Stay a few minutes for anyone whose PR has a red cross or whose Antigravity didn't install.", WR);

  await pres.writeFile({ fileName: OUT });
  console.log("Wrote", OUT);
})().catch(e => { console.error(e); process.exit(1); });
