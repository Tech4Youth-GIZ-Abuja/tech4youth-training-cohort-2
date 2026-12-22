// Builds: week-04/Day13-n8n-AI-Agents.pptx   (Week 4 · Day 13, in class)
// Short introduction to n8n (automations + AI agents), then ONE project in 5 steps: Mama Put Kitchen's AI team
// (personal assistant, sales agent, AI receptionist, voice agent with Vapi). Every step can also be built with AI (code/day13/prompts.md).
// Facts checked 2026-12-02: docs.n8n.io (AI Agent, Chat Trigger, Data tables, n8n Assistant, free trial, import/export),
// n8n.io/pricing, docs.vapi.ai (dashboard quickstart, n8n integration, free telephony). Workflows tested on n8nio/n8n:3.4.1.
// Run:  NODE_PATH=<folder with pptxgenjs, react, react-dom, react-icons, sharp, qrcode, @resvg/resvg-js>/node_modules node week-04/build-day13-deck.js
const path = require("path");
const lu = require("react-icons/lu");
const si = require("react-icons/si");
const { makeDeck, HEX } = require("./deck-kit");

const OUT = path.join(__dirname, "Day13-n8n-AI-Agents.pptx");
const SECTIONS = [["n8n", "n8n"], ["AI agents", "Agents"], ["Project", "Project"]];
const OUTCOMES = {
  "01": ["Explain automation vs AI agent", "Use n8n words: workflow, node, trigger, execution", "Build by hand, from a file, or with AI"],
  "02": ["Name the parts of the AI Agent node", "Explain how a voice agent works", "Choose a workflow or an agent for a job"],
  "03": ["Build a personal assistant, a sales agent and an AI receptionist", "Connect a Vapi voice agent to n8n", "Save data in n8n data tables and hand in your work"],
};
const K = makeDeck({
  title: "Day 13: n8n: AI Agents That Work for You",
  footer: "Tech4Youth · Cohort 2 · Applied AI Engineering · Week 4 · Day 13",
  sections: SECTIONS, outcomes: OUTCOMES, session: "day13", totalLabs: 5, labWord: "Project step",
});
const { pres, card, txt, iconCircle, pill, content, divider, ill, code, numbered, bullets, lab, iconCards, quizQrCard, steps4, rows, labGrid, table, closing, resources, icon } = K;
const WR = "Wrap-up";
const P = "Project";
const N8N = "n8n";
const A = "AI agents";

// "Build it with AI" slide: prompt on the left, the three ways + checks on the right.
function aiSlide(num, title, prompt, notes) {
  const s = content(`Step ${num} · build it with AI`, P, `Project step ${num} · ${title} · with AI`);
  code(s, prompt, 0.5, 1.2, 5.6, 3.8, 10, "Prompt · full text in prompts.md");
  card(s, "ways", 6.3, 1.2, 3.2, 2.0, HEX.lilac);
  txt(s, "3 WAYS", { x: 6.5, y: 1.32, w: 2.9, h: 0.3, fontSize: 10.5, bold: true, color: HEX.purple, charSpacing: 1.5 });
  bullets(s, [
    { text: "A · n8n Assistant (uses trial credits)", options: {} },
    { text: "B · Gemini / ChatGPT / Claude writes JSON → click canvas → Ctrl+V", options: {} },
    { text: "C · Antigravity writes a .json → … → Import from File", options: {} },
  ], { x: 6.5, y: 1.65, w: 2.9, h: 1.5, fontSize: 10.5 });
  card(s, "check", 6.3, 3.35, 3.2, 1.65, HEX.cream);
  txt(s, "THEN CHECK", { x: 6.5, y: 3.45, w: 2.9, h: 0.3, fontSize: 10.5, bold: true, color: HEX.green, charSpacing: 1.5 });
  bullets(s, ["No red warnings", "Right credential & table", "Test it, read the Logs", "Rules match the manual"], { x: 6.5, y: 3.78, w: 2.9, h: 1.2, fontSize: 11 });
  s.addNotes(notes);
  return s;
}

(async () => {
  await K.makeQr();
  let s;
  // ═════════════════════════ WELCOME ═════════════════════════
  pres.addSection({ title: "Welcome" });
  s = pres.addSlide({ masterName: "T4Y_TITLE", sectionTitle: "Welcome" });
  txt(s, "TECH4YOUTH · COHORT 2 · WEEK 4 · DAY 13", { x: 0.6, y: 1.0, w: 8.5, h: 0.4, fontSize: 14, bold: true, color: HEX.yellow, charSpacing: 3 });
  s.addText("n8n: AI Agents That Work for You", { placeholder: "title" });
  s.addText("Automations & agents in n8n · Project: Mama Put Kitchen's AI team: personal assistant, sales agent, AI receptionist and a voice agent with Vapi", { placeholder: "body" });
  txt(s, "In class · laptop + phone · every step can also be built with AI", { x: 0.6, y: 4.35, w: 7.5, h: 0.35, fontSize: 13, color: "BBBBBB" });
  s.addImage({ data: await icon(si.SiN8N, HEX.yellow), x: 8.3, y: 4.2, w: 0.9, h: 0.9, altText: "n8n logo", objectName: "title icon" });
  s.addNotes("Before class: share week-04/code/day13 (workflows/, prompts.md, agent-instructions.md, data-tables.md, menu.json). Learners need: an email they can open in class (n8n trial and Vapi sign-up), their Gemini API key from Day 7 (aistudio.google.com), a phone for the public chat. Sign up for your own n8n trial and Vapi account the day before and run all 5 steps. Check the free-trial and Vapi credit terms have not changed.");

  s = content("How today works", "Welcome");
  await iconCards(s, [
    [lu.LuCaptions, "Interpreter & text", "Every word said is also on the slide. Voice calls have a written transcript.", HEX.sky],
    [lu.LuMessageSquareText, "Everything in writing", "All steps are on the slides AND in the Day 13 manual.", HEX.cream],
    [lu.LuHand, "Raise a hand", "Stuck? A helper comes to your desk.", HEX.mint],
    [lu.LuSparkles, "Build with AI too", "Every step has a ready prompt. You still check every node.", HEX.coral],
    [lu.LuUsers, "Pair up", "Swap who clicks at every project step.", HEX.lilac],
    [lu.LuSmile, "Nothing is timed", "The manual has every step and every fix.", HEX.yellow],
  ], 3, 0.5, 1.2, 2.87, 1.75, 0.2, 0.2);
  s.addNotes("Same format as this week: short introduction, then one project in 5 steps.");

  s = content("This week → today", "Welcome");
  await iconCards(s, [
    [lu.LuGlobe, "Day 10", "An AI agent built Mama Put Kitchen's website.", HEX.mint],
    [lu.LuPlug, "Day 11", "Our MCP server gave AI apps the menu and orders.", HEX.sky],
    [lu.LuIdCard, "Day 12", "We hired Tolu as an AI employee with skills.", HEX.lilac],
    [lu.LuWorkflow, "Day 13", "Agents that work 24/7 in the cloud: they chat, sell, book and even answer the phone.", HEX.yellow],
  ], 4, 0.5, 1.2, 2.1, 2.5, 0.2, 0.2, 14, 12);
  card(s, "q", 0.5, 3.9, 9.0, 1.1, HEX.surface);
  txt(s, [{ text: "Quick check: ", options: { bold: true } }, { text: "Tolu worked only while your laptop was on. What if a customer messages at midnight? Today Tolu moves to the cloud." }], { x: 0.75, y: 3.9, w: 8.5, h: 1.1, fontSize: 14, valign: "middle" });
  s.addNotes("The hook: on Day 12, Tolu lived in Antigravity on your laptop. n8n runs in the cloud all day, with a chat link customers can open on their phones.");

  s = content("Today's agenda", "Welcome");
  await rows(s, [
    [lu.LuWorkflow, "What is n8n?", "Automation vs agent, n8n words, where to run it, building with AI", "Intro", HEX.sky],
    [lu.LuBot, "AI agents in n8n", "The AI Agent node, four agents for one shop, voice agents", "Intro", HEX.cream],
    [lu.LuUsers, "Main project", "Mama Put Kitchen's AI team: assistant, sales, receptionist, voice", "Steps 1–5", HEX.yellow],
    [lu.LuPartyPopper, "Show & tell", "Demo, quiz, homework", "", HEX.lilac],
  ], 1.15, 0.85);
  s.addNotes("About a quarter of the day for the introduction, the rest for the project.");

  s = content("Today's project in 5 steps", "Welcome", "Welcome · main project");
  labGrid(s, [
    ["STEP 1", "First automation", "n8n Cloud", "Form → data table", HEX.sky],
    ["STEP 2", "Ada, the assistant", "AI Agent", "A to-do list in chat", HEX.lilac],
    ["STEP 3", "Tolu, the sales agent", "AI Agent", "Public chat that takes orders", HEX.mint],
    ["STEP 4", "Amara, the receptionist", "AI Agent", "Answers & books tastings", HEX.coral],
    ["STEP 5", "Tolu's voice", "Vapi + n8n", "A voice call that reads YOUR menu", HEX.yellow],
    ["BONUS", "Your own agent", "Any", "An agent you design", HEX.cream],
  ]);
  s.addNotes("Step scores work like labs: 1 point per working step. Every step can be built by hand, from the ready-made file, or with an AI prompt.");

  s = content("What you need today", "Welcome", "Welcome · checklist");
  table(s, ["You need", "Where", "Cost"], [
    ["An n8n account", "n8n.io → Start free trial (14 days, Pro features)", "Free trial, no card"],
    ["Your Gemini API key", "aistudio.google.com (from Day 7)", "Free tier"],
    ["A Vapi account (Step 5)", "dashboard.vapi.ai", "Uses Vapi credits: short test calls only"],
    ["The day13 folder", "Class WhatsApp group", "Free"],
    ["Your phone", "To open your public chat link", "Free"],
  ], 0.5, 1.2, [2.3, 4.3, 2.4], 12.5, 0.52);
  txt(s, "The trial deletes your n8n workspace when it ends: download your workflows before then (… → Download).", { x: 0.5, y: 4.5, w: 9.0, h: 0.45, fontSize: 12, bold: true });
  s.addNotes("n8n's docs: the trial is 14 days of Pro features with 1,000 executions; if you don't upgrade, the instance is deleted (you can still download workflows for 90 days). Self-hosting is free forever (Docker), see the manual.");

  s = content("Warm-up: Day 13 Quiz", "Welcome", "Welcome · on your phone");
  steps4(s, [
    ["Scan the QR code", "Or type the link into your phone's browser"],
    ["Pick “Day 13 Quiz”", "Same first name as before"],
    ["Play the Warm-up world now", "Quick questions on Days 11–12"],
    ["Finish the rest at the end", "Your progress is saved. Nothing is timed"],
  ]);
  quizQrCard(s, "Day 13 Quiz");
  s.addNotes("Before class: open /host, pick 'Day 13 Quiz' and check it is Open.");

  // ═════════════════════════ 01 n8n ═════════════════════════
  pres.addSection({ title: N8N });
  await divider("01", "What is n8n?", "A visual tool to connect apps and AI, so work happens by itself.", lu.LuWorkflow, N8N,
    "Say it: 'n-eight-n' (short for nodemation). It's like building with blocks: each block does one job, you join them with lines.");

  s = content("n8n in one slide", N8N);
  await iconCards(s, [
    [lu.LuMousePointerClick, "Visual", "Drag blocks (nodes) onto a canvas and join them. Little or no code.", HEX.sky],
    [lu.LuBlocks, "Connects apps", "Gmail, Google Sheets, WhatsApp Business, Slack, websites and many more.", HEX.mint],
    [lu.LuBot, "AI built in", "An AI Agent node with chat models, memory and tools.", HEX.lilac],
    [lu.LuServer, "Cloud or your own", "Use n8n Cloud, or run it free on your own computer or server.", HEX.cream],
  ], 2, 0.5, 1.2, 4.4, 1.7, 0.2, 0.2, 15, 12.5);
  s.addNotes("n8n is 'fair-code': the source is open and self-hosting the Community Edition is free; n8n Cloud is the paid hosted version with a free trial.");

  s = content("Automation or AI agent?", N8N);
  await ill(s, "n8n-workflow", 0.5, 1.1, 9.0, 3.95, "An n8n workflow: a trigger starts it, nodes each do one job, and the result is saved. Below: automation runs the same steps every time; an AI agent decides the steps itself and picks tools.");
  s.addNotes("Rule of thumb: if you can draw the steps as a fixed list, use an automation (cheaper, predictable). If the steps depend on what a person says, use an agent.");

  s = content("n8n words you need", N8N);
  table(s, ["Word", "Meaning", "Example today"], [
    ["Workflow", "A set of connected nodes that does a job", "Step 3 · Tolu, sales agent"],
    ["Node", "One block that does one thing", "Data table, AI Agent"],
    ["Trigger", "The node that starts the workflow", "On form submission, chat message"],
    ["Execution", "One run of a workflow", "Every chat message = 1 execution"],
    ["Credential", "A saved key or login, kept safe by n8n", "Your Gemini API key"],
    ["Data table", "A simple table inside n8n to save data", "orders, bookings"],
    ["Test vs Publish", "Test runs while you build; Publish makes it live", "Public chat link works after Publish"],
  ], 0.5, 1.2, [1.8, 4.0, 3.2], 11.5, 0.47);
  s.addNotes("n8n 3 says 'Publish' (older videos say 'Activate'). Test URLs only work while you click 'Execute'; Production URLs work after Publish.");

  s = content("Where to run n8n", N8N);
  table(s, ["", "n8n Cloud (today)", "Self-host with Docker", "npx n8n"], [
    ["Setup", "Sign up, done", "Install Docker, one command", "Needs Node.js 24"],
    ["Cost", "14-day free trial, then paid", "Free (your computer)", "Free"],
    ["Version", "Newest (3.x)", "Newest (3.x)", "Last 2.x only"],
    ["Public links", "Yes: chats, forms, webhooks", "Only with a tunnel or server", "Only with a tunnel"],
    ["Best for", "Class, quick start", "After the trial, real projects", "Quick tests"],
  ], 0.5, 1.2, [1.6, 2.5, 2.5, 2.4], 12, 0.52);
  txt(s, "Vapi (Step 5) must reach n8n over the internet, so today we use n8n Cloud.", { x: 0.5, y: 4.5, w: 9.0, h: 0.5, fontSize: 12.5, bold: true });
  s.addNotes("From the n8n docs: n8n 3.0 and later is not published to npm; npx n8n gives the last 2.x and needs a recent Node.js. Docker: docker run -it --rm -p 5678:5678 -v n8n_data:/home/node/.n8n n8nio/n8n, then open http://localhost:5678. The manual has the full self-host steps.");

  s = content("Three ways to build every step", N8N);
  await iconCards(s, [
    [lu.LuHand, "By hand", "Follow the steps on the slides and in the manual. Best for learning.", HEX.mint],
    [lu.LuFileJson, "From the file", "workflows/stepN-….json → … menu → Import from File. Best when stuck.", HEX.sky],
    [lu.LuSparkles, "With AI", "Paste a prompt from prompts.md into the n8n Assistant or any AI chat.", HEX.lilac],
  ], 3, 0.5, 1.2, 2.87, 2.3, 0.2, 0.2, 15, 12.5);
  card(s, "rule", 0.5, 3.7, 9.0, 1.3, HEX.yellow);
  txt(s, [{ text: "Golden rule: ", options: { bold: true } }, { text: "AI builds fast but makes mistakes. Open every node, pick your own credential and tables, test it, and read the Logs. If you can't explain a node, ask the AI to explain it." }], { x: 0.75, y: 3.7, w: 8.5, h: 1.3, fontSize: 13.5, valign: "middle" });
  s.addNotes("The n8n Assistant can plan, build and test a workflow from a chat; on the trial it has a small one-time credit allowance, so learners should use free route B (any AI chat writes JSON, paste on canvas) for most steps.");

  // ═════════════════════════ 02 AI AGENTS ═════════════════════════
  pres.addSection({ title: A });
  await divider("02", "AI agents in n8n", "One AI Agent node, three helpers, and many jobs.", lu.LuBot, A,
    "Connect to Day 10: an agent = a model + tools + a loop. In n8n you build the same thing with nodes.");

  s = content("The AI Agent node", A);
  await ill(s, "n8n-agent", 0.5, 1.1, 9.0, 3.95, "A chat message goes into the AI Agent node, which has a system message (the job description). Under it plug in a chat model (Google Gemini), memory (Simple Memory) and tools (Data table, Calculator). It replies and can save data.");
  s.addNotes("System message = Day 12's job description. Memory = it remembers the last messages of THIS chat. Tools = the same idea as MCP tools on Day 11: name + description + inputs, the model decides when to call them.");

  s = content("What it looks like in n8n", A);
  s.addImage({ path: path.join(__dirname, "assets/illustrations/shot-n8n-agent.png"), x: 0.5, y: 1.15, w: 4.75, h: 3.8, altText: "Screenshot of the n8n canvas: When chat message received connects to AI Agent; under it Google Gemini Chat Model, Simple Memory, Calculator and Save order.", objectName: "n8n agent screenshot" });
  numbered(s, [
    "Chat trigger: “When chat message received”",
    "AI Agent: the system message lives in its Options",
    "Chat Model: Google Gemini + your key",
    "Memory: Simple Memory (last 10 messages)",
    "Tools: Calculator and “Save order” (Data table)",
    "“Open chat” at the bottom to test",
  ], 5.45, 1.2, 4.05, 0.62, 12, HEX.surface);
  s.addNotes("Real screenshot from n8n 3.4 (the Step 3 workflow). The red warning on the Gemini node means 'pick your credential'.");

  s = content("Four agents, one shop", A);
  await iconCards(s, [
    [lu.LuNotebookPen, "Ada · assistant", "Mama's to-do list: “Remind me to buy rice on Friday.”", HEX.sky],
    [lu.LuShoppingBasket, "Tolu · sales", "Helps customers choose, adds up the total, saves orders.", HEX.mint],
    [lu.LuCalendarCheck, "Amara · receptionist", "Answers shop questions and books catering tastings.", HEX.coral],
    [lu.LuPhone, "Tolu · voice", "Answers a call and reads YOUR menu from n8n.", HEX.yellow],
  ], 4, 0.5, 1.2, 2.1, 2.55, 0.2, 0.2, 13, 12);
  card(s, "same", 0.5, 3.95, 9.0, 1.05, HEX.lilac);
  txt(s, [{ text: "Same recipe every time: ", options: { bold: true } }, { text: "trigger + AI Agent + chat model + memory + tools + a clear system message. Only the job and the tools change." }], { x: 0.75, y: 3.95, w: 8.5, h: 1.05, fontSize: 13.5, valign: "middle" });
  s.addNotes("This is what AI automation agencies sell to small businesses. Steps 2–4 are the same pattern three times, so learners get faster each time.");

  s = content("How a voice agent works", A);
  await ill(s, "voice-agent", 0.5, 1.1, 9.0, 3.95, "A caller speaks on the phone or in the browser. Vapi listens (speech to text), thinks (AI model and prompt) and speaks (text to voice). When the AI needs facts it calls a tool, get_menu, which asks an n8n webhook; n8n sends the menu back as JSON. Every word is also in the call transcript.");
  s.addNotes("Vapi is a platform for voice agents: it handles the phone line, speech-to-text, the AI model and text-to-speech. n8n gives it tools through webhooks. Deaf learners: the call log transcript shows every word; pair work for the speaking part.");

  s = content("Workflow or agent?", A);
  table(s, ["Job", "Use", "Why"], [
    ["Save every catering form in a table", "Workflow", "Same steps every time"],
    ["Send the sales report every night at 9pm", "Workflow", "A Schedule trigger, fixed steps"],
    ["Answer customers and take orders", "Agent", "Every customer says something different"],
    ["Book a tasting in a free slot", "Agent", "Needs to check, ask and confirm"],
    ["Answer the phone", "Voice agent", "Same agent idea, with speech"],
  ], 0.5, 1.2, [4.0, 1.6, 3.4], 12.5, 0.52);
  txt(s, "Start with the simplest thing that works. Agents cost more and can make mistakes.", { x: 0.5, y: 4.5, w: 9.0, h: 0.5, fontSize: 12.5, bold: true });
  s.addNotes("Ask the class for one job from their own life and decide together: workflow or agent?");

  s = content("Stay safe, stay within limits", A);
  await iconCards(s, [
    [lu.LuGauge, "Count executions", "The trial has 1,000. Every chat message is 1. Test, don't spam.", HEX.cream],
    [lu.LuKeyRound, "Keys in credentials", "Paste keys only into n8n credentials, never into a node or a chat.", HEX.mint],
    [lu.LuGlobe, "Public = anyone", "A public chat or webhook has no password. Unpublish it after class.", HEX.coral],
    [lu.LuUserCheck, "Human in charge", "Agents confirm before saving, say they are AI, and pass complaints to a human.", HEX.lilac],
  ], 2, 0.5, 1.2, 4.4, 1.7, 0.2, 0.2, 15, 12.5);
  s.addNotes("Vapi calls also use credits: 2–3 short test calls per pair. Exported workflow JSON contains credential names, not the keys, but never paste keys into a Code or HTTP node.");

  // ═════════════════════════ 03 PROJECT ═════════════════════════
  pres.addSection({ title: P });
  await divider("03", "Project: Mama Put Kitchen's AI team", "Four agents for one shop, built in n8n, plus a voice on the phone.", lu.LuUsers, P,
    "Everyone builds the same team so helpers can support everyone. Homework: an agent for a real business near you.", "5 PROJECT STEPS");

  s = content("First: make 4 data tables", P);
  table(s, ["Table", "Columns", "Step"], [
    ["enquiries", "name, phone, event_date, guests (number), message", "1"],
    ["tasks", "task, due, done (boolean)", "2"],
    ["orders", "customer, phone, items, total (number), delivery (boolean), status", "3, 5"],
    ["bookings", "name, phone, date, time, people (number), event", "4"],
  ], 0.5, 1.2, [1.5, 6.6, 0.9], 12, 0.44);
  s.addImage({ path: path.join(__dirname, "assets/illustrations/shot-n8n-table.png"), x: 0.5, y: 3.5, w: 9.0, h: 9.0 * 260 / 2110, altText: "Screenshot of the orders data table in n8n with one row: Amina, 2 x Jollof rice, 1 x Chicken, total 7500, delivery ticked.", objectName: "data table screenshot" });
  txt(s, "Overview → Data tables → Create. Use these exact names (lower case): the ready-made workflows find tables by name. Other columns are text (String).", { x: 0.5, y: 4.68, w: 9.0, h: 0.35, fontSize: 11, color: HEX.muted });
  s.addNotes("Do this together on the projector before Step 1. Column types: String unless marked. n8n adds id, createdAt and updatedAt by itself.");

  await lab({
    section: P, num: 1, title: "First automation", mins: 20, where: "n8n Cloud",
    everyone: [
      "Sign up at n8n.io → Start free trial. Open your workspace",
      "Make the 4 data tables (previous slide)",
      "New workflow → trigger “On form submission”. Add the 5 fields",
      "Add a Data table node: Insert row into enquiries, map each field",
      "Execute workflow, fill in the form, then open the enquiries table",
    ],
    stretch: ["Import workflows/step1-catering-form.json and compare", "Publish it and open the form link on your phone", "Add a Gmail node that emails you each enquiry"],
    done: "Your test enquiry is a new row in the enquiries table.",
    fs: 12,
    notes: "Mapping: drag a field from the INPUT panel on the left into the column box ({{ $json.Name }}). 'Execute workflow' opens a TEST form; the production form link works after Publish. Trial sign-up emails can take a minute: check spam.",
  });
  aiSlide(1, "First automation", [
    "Write an n8n workflow as JSON that I can paste",
    "onto the n8n canvas (n8n version 3).",
    "",
    "1. An n8n Form Trigger. Title: “Mama Put",
    "   Kitchen · Catering enquiry”. Fields: Name,",
    "   Phone (required text), Event date (date),",
    "   Guests (number), Message (textarea).",
    "2. A Data table node that inserts a row into",
    "   the table named “enquiries”: name, phone,",
    "   event_date, guests, message.",
    "",
    "Output only the JSON.",
  ], "Route B in class: gemini.google.com is free. Click an empty spot on the canvas before Ctrl+V. If the paste does nothing, the AI wrote invalid JSON: ask it to 'output valid JSON only'.");

  await lab({
    section: P, num: 2, title: "Ada, the personal assistant", mins: 25, where: "n8n",
    everyone: [
      "New workflow → trigger “When chat message received”",
      "Add an AI Agent. Under it: Google Gemini Chat Model (your key) + Simple Memory",
      "Paste Ada's system message (agent-instructions.md) into Options → System Message",
      "Tools: Data table “Add task” (insert into tasks; the AI fills each column) and “List tasks” (get rows)",
      "Open chat: “Remind me to buy rice on Friday”, then “What do I need to do?”",
    ],
    stretch: ["Add a tool that marks a task done (Update row)", "Ask in Pidgin: does Ada still understand?", "Add Google Calendar as a tool (sign in with Google)"],
    done: "Ada saves your task in the tasks table and lists it back.",
    fs: 11.5,
    notes: "AI fills each column = click the sparkle button 'Let the model define this parameter' next to each column. Credential: Create new → Google Gemini (PaLM) API → paste the key from aistudio.google.com. Rename the tool nodes: the node name is the tool name the AI sees. Read the Logs panel to see each tool call.",
  });
  aiSlide(2, "Ada", [
    "Build an n8n AI agent workflow “Step 2 · Ada”.",
    "- Chat Trigger → AI Agent",
    "- Google Gemini Chat Model",
    "  (models/gemini-flash-latest) + Simple Memory",
    "- Tool “Add task”: Data table tool, insert into",
    "  “tasks” (task, due YYYY-MM-DD, done=false),",
    "  values filled by the AI",
    "- Tool “List tasks”: get all rows from “tasks”",
    "- System message: You are Ada, the personal",
    "  assistant of Mama, owner of Mama Put Kitchen…",
    "  (full text: agent-instructions.md, Step 2)",
  ], "Show route A once on the projector with the n8n Assistant, so learners see it plan, build and test. Then remind them the trial credits are limited.");

  await lab({
    section: P, num: 3, title: "Tolu, the sales agent", mins: 30, where: "n8n + phone",
    everyone: [
      "New agent workflow: chat trigger, AI Agent, Gemini, Simple Memory",
      "Paste Tolu's system message (menu, prices and rules)",
      "Tools: Calculator + Data table “Save order” (insert into orders; the AI fills each column)",
      "Order: 2 jollof + 1 chicken with delivery. Is it ₦7,500?",
      "Say yes, give a name and phone. Check the orders table",
      "Chat trigger → Make Chat Publicly Available → Publish. Open the Chat URL on your phone",
    ],
    stretch: ["Ask for moi moi (sold out) and pizza", "Try to get a discount: is Tolu polite but firm?", "Swap chat links with another pair and order from them"],
    done: "A confirmed order with the right total is in orders, placed from your phone.",
    fs: 11,
    notes: "Hosted Chat mode gives a link anyone can open. Every message is 1 execution. Unpublish after class. If the total is wrong, check the agent used the Calculator (Logs).",
  });
  aiSlide(3, "Tolu", [
    "Build an n8n AI agent workflow “Step 3 · Tolu”.",
    "- Chat Trigger: public, Hosted Chat, title",
    "  “Mama Put Kitchen”, first message “Hi! I'm",
    "  Tolu. What would you like to eat today?”",
    "- AI Agent + Google Gemini + Simple Memory",
    "- Tools: Calculator, and “Save order”: Data",
    "  table tool, insert into “orders” (customer,",
    "  phone, items, total, delivery, status=new)",
    "- System message: the Step 3 block in",
    "  agent-instructions.md (menu + rules: upsell",
    "  once, read back, save ONLY after yes)",
  ], "Common AI mistake: it forgets 'save only after yes', so Tolu saves orders too early. Ask learners to test exactly that and fix the system message.");

  await lab({
    section: P, num: 4, title: "Amara, the AI receptionist", mins: 25, where: "n8n",
    everyone: [
      "New agent workflow: chat trigger, AI Agent, Gemini, Simple Memory",
      "Paste Amara's system message (shop facts + tasting slots)",
      "Tools: “Check bookings” (get rows from bookings) + “Book tasting” (insert)",
      "Ask: “What time do you open on Saturday?”",
      "Book a tasting for Saturday 11:00. Check the bookings table",
      "New chat: ask for the SAME slot. Does Amara offer another time?",
    ],
    stretch: ["Add a tool to cancel a booking (Delete row)", "Ask about allergies: does she pass it to a human?", "Connect Cal.com with the MCP Client Tool (Day 11!)"],
    done: "One booking is saved, and the same slot asked again gets a different time.",
    fs: 11,
    notes: "The double-booking test is the point: the agent must call Check bookings BEFORE Book tasting. If it doesn't, make the system message stronger ('ALWAYS use Check bookings first').",
  });
  aiSlide(4, "Amara", [
    "Build an n8n AI agent workflow “Step 4 · Amara”.",
    "- Chat Trigger → AI Agent + Google Gemini",
    "  + Simple Memory",
    "- Tool “Check bookings”: Data table tool, get",
    "  all rows from “bookings”",
    "- Tool “Book tasting”: Data table tool, insert",
    "  into “bookings” (name, phone, date",
    "  YYYY-MM-DD, time HH:MM, people, event)",
    "- System message: the Step 4 block in",
    "  agent-instructions.md (tastings Tue–Sat at",
    "  11:00, 14:00, 16:00, one per slot)",
  ], "Then test like a real customer with the 3 test messages in prompts.md.");

  s = content("Tolu's voice: Vapi in 6 moves", P, "Project · Step 5 setup");
  numbered(s, [
    "n8n: import workflows/step5-voice-tools.json and Publish it",
    "Open “Vapi asks for the menu” → Production URL → copy. Paste it in your browser: you see the menu as JSON",
    "Sign up at dashboard.vapi.ai. Assistants → create “Tolu Voice” (blank)",
    "Paste the first message and system prompt from agent-instructions.md",
    "Tools: make an API Request tool “get_menu”: GET + your Production URL. Add it to the assistant, then Publish",
    "Click Talk, allow the microphone, ask “What's on the menu today?”",
  ], 0.5, 1.2, 5.6, 0.63, 12, HEX.surface);
  card(s, "access", 6.3, 1.2, 3.2, 3.8, HEX.cream);
  txt(s, "GOOD TO KNOW", { x: 6.5, y: 1.33, w: 2.9, h: 0.3, fontSize: 10.5, bold: true, color: HEX.purple, charSpacing: 1.5 });
  bullets(s, [
    "Talk = a call in the browser. No phone number needed",
    "Calls use Vapi credits: keep them short",
    "Free Vapi numbers are US, inbound only",
    "Logs → Calls shows the transcript: every word in writing",
    "Pairs: one speaks, both read",
  ], { x: 6.5, y: 1.7, w: 2.9, h: 3.2, fontSize: 11.5 });
  s.addNotes("From docs.vapi.ai: the n8n integration uses an API Request tool pointed at the n8n Production URL (not the Test URL, which only works while n8n is listening). Webhook must use 'Respond to Webhook' and return JSON. Menus in the Vapi dashboard move: if a button has moved, search the docs for 'n8n'. If credits run out, the facilitator demos on the projector.");

  await lab({
    section: P, num: 5, title: "Tolu's voice with Vapi", mins: 30, where: "n8n + Vapi",
    everyone: [
      "Import step5-voice-tools.json and Publish it",
      "Open the menu Production URL in your browser: menu JSON?",
      "Create the Vapi assistant “Tolu Voice” with the prompt",
      "Add the get_menu API Request tool, then Publish",
      "Talk: ask about the menu and a sold-out item",
      "Open Logs → Calls: find the get_menu call in the transcript",
    ],
    stretch: ["Add a save_order tool (POST to the order webhook)", "Change Tolu's voice and first message", "Change a price in the Code node: does Tolu say the new price?"],
    done: "In a call, Tolu says YOUR menu prices, and the log shows the get_menu tool call.",
    fs: 11.5,
    notes: "Hand in: screenshots of the n8n execution and of the Vapi call log. Unpublish both n8n webhooks after class. Deaf learners: the transcript in the call log is the evidence; a hearing partner can speak the questions.",
  });
  aiSlide(5, "Voice", [
    "Write a system prompt for a VOICE phone",
    "assistant called Tolu for Mama Put Kitchen.",
    "It speaks on calls, so: short sentences, one",
    "question at a time, prices in words, never",
    "more than 4 items at once. It must call the",
    "get_menu tool for any menu, price or hours",
    "question. It repeats the order and total,",
    "asks the caller's name, says the shop will",
    "confirm on WhatsApp, and says it is an AI if",
    "asked. Also write a first message under 25",
    "words.",
  ], "The n8n side of Step 5 also has an A/B prompt in prompts.md. Here AI helps with the part that matters most for voice: the prompt.");

  s = content("Bonus: design your own agent", P, "Project · bonus");
  await iconCards(s, [
    [lu.LuMoon, "Night report", "A Schedule trigger at 9pm: count today's orders and write a summary.", HEX.sky],
    [lu.LuMessageCircle, "Follow-up", "An agent that writes a thank-you message for every new order.", HEX.cream],
    [lu.LuPackage, "Stock keeper", "A stock table + an agent that warns when rice is running low.", HEX.mint],
  ], 3, 0.5, 1.2, 2.87, 2.0, 0.2, 0.2, 15, 12.5);
  card(s, "recipe", 0.5, 3.4, 9.0, 1.6, HEX.yellow);
  txt(s, [{ text: "Recipe: ", options: { bold: true } }, { text: "1) workflow or agent? 2) which trigger? 3) which tables and tools? 4) write the system message with rules, 5) test with 3 real messages. Use a prompt from prompts.md to build it with AI, then check every node." }], { x: 0.75, y: 3.4, w: 8.5, h: 1.6, fontSize: 13.5, valign: "middle" });
  s.addNotes("Fast pairs only; otherwise homework.");

  // ═════════════════════════ WRAP-UP ═════════════════════════
  pres.addSection({ title: WR });
  s = content("Show & tell", WR);
  await iconCards(s, [
    [lu.LuMonitor, "Live demo", "2 pairs: order from Tolu's public chat on the projector, and 1 voice call.", HEX.yellow],
    [lu.LuBug, "Best AI mistake", "What did the AI get wrong when it built a step, and how did you fix it?", HEX.coral],
    [lu.LuLightbulb, "Big idea", "Which business near you needs which agent: assistant, sales or receptionist?", HEX.mint],
  ], 3, 0.5, 1.2, 2.87, 3.8, 0.2, 0.2, 15, 13);
  s.addNotes("Collect the business ideas: they become homework topics and possible final projects.");

  s = content("Finish the Day 13 Quiz & reflection", WR, "Wrap-up · on your phone");
  steps4(s, [
    ["Open the Day 13 Quiz again", "Your Warm-up progress is saved"],
    ["Play the remaining worlds", "n8n, AI agents, voice & safety"],
    ["Reflect on today", "What was the hardest part?"],
    ["Your answers shape the next days", "Class results only. Nobody sees your name"],
  ]);
  quizQrCard(s, "Day 13 Quiz");
  s.addNotes("Share the class results on screen (never individual names).");

  s = content("Homework", WR);
  const hw = [
    [lu.LuGitPullRequest, "Finish & hand in", "Download each workflow (… → Download) + screenshots into week-04/day13 in your PR.", HEX.yellow],
    [lu.LuStore, "Agent for a real business", "An assistant, sales or receptionist agent for a business near you: 1 table, 2 tools, clear rules. → week-04/homework", HEX.mint],
    [lu.LuSparkles, "Build one with AI", "Build any step with a prompt, then write 3 things the AI got wrong and how you fixed them.", HEX.sky],
    [lu.LuNotebookPen, "Explain it", "README: automation vs AI agent in 5 sentences, for a business owner.", HEX.lilac],
  ];
  for (let i = 0; i < hw.length; i++) {
    const x = 0.5 + i * 2.3;
    card(s, hw[i][1], x, 1.2, 2.1, 3.0, hw[i][3]);
    await iconCircle(s, hw[i][0], x + 0.2, 1.4, 0.6, HEX.white, HEX.ink, hw[i][1]);
    txt(s, hw[i][1], { x: x + 0.2, y: 2.15, w: 1.75, h: 0.55, fontSize: 13.5, bold: true });
    txt(s, hw[i][2], { x: x + 0.2, y: 2.75, w: 1.75, h: 1.4, fontSize: 11 });
  }
  card(s, "trial", 0.5, 4.35, 9.0, 0.65, HEX.surface);
  txt(s, "Your n8n trial lasts 14 days: download every workflow before it ends. Unpublish public chats and webhooks today.", { x: 0.75, y: 4.35, w: 8.5, h: 0.65, fontSize: 12.5, valign: "middle", bold: true });
  s.addNotes("The 'agent for a real business' is the Day 13 assignment (scored /10). Exported workflows contain credential names, not the keys.");

  s = content("Resources", WR);
  resources(s, [
    ["Official docs", HEX.mint, [["docs.n8n.io", "n8n documentation", "https://docs.n8n.io"], ["AI Agent node", "n8n docs", "https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/"], ["Data tables", "n8n docs", "https://docs.n8n.io/data/data-tables/"]]],
    ["Voice", HEX.sky, [["docs.vapi.ai", "Vapi documentation", "https://docs.vapi.ai"], ["Vapi + n8n", "Official integration guide", "https://docs.vapi.ai/tools/integrations/n8n"], ["Day 13 manual", "Every step and error fix"]]],
    ["Watch", HEX.yellow, [["n8n course (Nate Herk)", "YouTube · free", "https://www.youtube.com/watch?v=e3OV3LnrS7o"], ["@nateherk", "YouTube channel · free", "https://www.youtube.com/@nateherk"], ["prompts.md", "Build every step with AI"]]],
  ]);
  s.addNotes("Post the links in the class WhatsApp group. YouTube videos are free; we don't share paid community links.");

  await closing("DAY 13 · COMPLETE ✓", "You built an AI team.", "Ada keeps the to-do list, Tolu sells and answers the phone, Amara books tastings: all running in the cloud while you sleep.", lu.LuPartyPopper,
    "Thank everyone. Remind them to unpublish public chats and webhooks, and to download their workflows.", WR);

  await pres.writeFile({ fileName: OUT });
  console.log("Wrote", OUT);
})().catch(e => { console.error(e); process.exit(1); });
