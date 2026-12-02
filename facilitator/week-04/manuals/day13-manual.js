// Week 4 · Day 13 (in class) training manual: "n8n: AI Agents That Work for You"
// Facts checked 2026-12-02: docs.n8n.io (AI Agent, Chat Trigger, Data tables, n8n Assistant, free trial, import/export, npm install),
// n8n.io/pricing, docs.vapi.ai (dashboard quickstart, n8n integration, free telephony). Workflows tested on n8nio/n8n:3.4.1.
// System messages come from week-04/assets/build-day13-workflows.js and prompts from code/day13/prompts.md, so the manual matches the files.
const fs = require("fs");
const path = require("path");
const { C } = require("../../week-01/manuals/manual-kit");
const { PROMPTS, VOICE_FIRST } = require("../assets/build-day13-workflows");
const I = "img/";
const CODE = path.join(__dirname, "../code/day13");
const file = (name) => fs.readFileSync(path.join(CODE, name), "utf8").trimEnd().split("\n");

// First ```text block under a "## <heading>" in prompts.md
const PMD = fs.readFileSync(path.join(CODE, "prompts.md"), "utf8");
function prompt(heading, nth = 0) {
  const start = PMD.indexOf("## " + heading);
  if (start < 0) throw new Error("prompts.md: no heading " + heading);
  const next = PMD.indexOf("\n## ", start + 3);
  const part = PMD.slice(start, next < 0 ? undefined : next);
  const blocks = [...part.matchAll(/```text\n([\s\S]*?)```/g)].map((m) => m[1].trimEnd().split("\n"));
  if (!blocks[nth]) throw new Error("prompts.md: no block " + nth + " under " + heading);
  return blocks[nth];
}
const sysLines = (t) => t.split("\n");
const aiBox = (lines, extra = "") => C.box("tip", "Build it with AI", `<p>Paste this prompt into the <b>n8n Assistant</b> (way A) or into any AI chat such as gemini.google.com (way B: start with “Write an n8n workflow as JSON that I can paste onto the n8n canvas (n8n version 3). Output only the JSON.”, then click the empty canvas and press <b>Ctrl+V</b>). Then check every node. ${extra}</p>`) + C.code(lines, "Prompt · prompts.md");

module.exports = async ({ qr, quizUrl }) => {
  const check = [
    ["n8n is…", ["A visual tool to connect apps and AI into workflows", "A phone brand", "A programming language", "A video app"], 0, ""],
    ["What starts a workflow?", ["A trigger", "A credential", "A sticky note", "The Logs panel"], 0, ""],
    ["Saving every form in a table, the same way every time, is best as…", ["An automation (workflow)", "An AI agent", "A voice call", "A spreadsheet formula"], 0, ""],
    ["Which three helpers plug into the AI Agent node?", ["Chat model, memory, tools", "Mouse, keyboard, screen", "Form, email, PDF", "Host, client, server"], 0, ""],
    ["Where does the agent's job description go?", ["The system message (Options)", "The node name", "The credential", "The data table"], 0, ""],
    ["Every message in an n8n chat uses…", ["One execution", "Nothing", "One gigabyte", "One credential"], 0, ""],
    ["A Test URL works…", ["Only while n8n is listening (Execute)", "Forever", "Only on Sunday", "Only on phones"], 0, ""],
    ["Vapi does three things in a call:", ["Listen, think, speak", "Print, scan, fax", "Buy, sell, pay", "Draw, paint, save"], 0, ""],
    ["How does Tolu's voice get the real menu?", ["It calls a tool: an n8n webhook", "It guesses", "It reads your mind", "From the phone's contacts"], 0, ""],
    ["You built a step with AI. What next?", ["Open every node, pick your credential and tables, test and read the Logs", "Nothing, AI is always right", "Delete it", "Publish it without testing"], 0, ""],
  ];

  return [
    C.cover({
      eyebrow: "TECH4YOUTH · COHORT 2 · WEEK 4 · DAY 13",
      title: "n8n: AI Agents That Work for You",
      sub: "Training manual: automations and AI agents in n8n, the AI Agent node, voice agents with Vapi, and the main project: Mama Put Kitchen's AI team (a personal assistant, a sales agent, an AI receptionist and a voice agent). Every step can also be built with AI.",
      art: I + "n8n-agent.png",
      meta: [["Programme", "Applied AI Engineering"], ["Project", "1 project · 5 steps"], ["Edition", "Cohort 2 · December 2026"]],
    }),

    `<h2 style="margin-top:0">How to use this manual</h2>
    <p>Day 13 is an <b>in-class</b> session: a short introduction to n8n, then <b>one project in 5 steps</b>. Every step can be built three ways: <b>by hand</b> (the steps here), <b>from the ready-made file</b> in <code>day13/workflows/</code>, or <b>with AI</b> (the prompt under each step, and <code>day13/prompts.md</code>).</p>
    ${C.box("access", "Accessibility", "<p>Everything said in class is also written here and on the slides. Our sign interpreter is at the front. In Step 5 (voice), every word of the call is also written in the call transcript; pairs share the speaking. Stuck? Raise your hand. Nothing is timed.</p>")}
    ${C.box("key", "This week → today", "<p>Day 10: an AI agent built Mama Put Kitchen's website. Day 11: our MCP server gave AI apps the menu. Day 12: we hired Tolu as an AI employee, but Tolu only worked while your laptop was on. Today Tolu and two new colleagues move to <b>n8n in the cloud</b>, with a chat link customers can open on their phones, and Tolu even answers voice calls.</p>")}
    <h2>Contents</h2>
    ${C.toc([["0", "Before you start"], ["1", "What is n8n?"], ["2", "AI agents in n8n"], ["3", "Project: Mama Put Kitchen's AI team (Steps 1–5)"], ["4", "Files: data tables, agent instructions, code"], ["5", "Troubleshooting"], ["6", "Check your understanding & homework"], ["7", "Glossary, resources & notes"]])}
    ${C.objectives([
      "Explain the difference between an automation and an AI agent",
      "Use n8n words: workflow, node, trigger, execution, credential, data table",
      "Build a personal assistant, a sales agent and an AI receptionist with the AI Agent node",
      "Connect a Vapi voice agent to an n8n webhook",
      "Build workflows with AI prompts, then check and fix what the AI made",
    ], "Day 13 learning objectives")}
    <div style="break-inside:avoid"><h3>The project at a glance</h3>
    ${C.table(["Step", "Title", "Where", "What you make"], [
      ["<b>1</b>", "First automation", "n8n Cloud", "A catering form that saves to a data table"],
      ["<b>2</b>", "Ada, the personal assistant", "AI Agent", "A to-do list you manage by chat"],
      ["<b>3</b>", "Tolu, the sales agent", "AI Agent + phone", "A public chat that takes and saves orders"],
      ["<b>4</b>", "Amara, the AI receptionist", "AI Agent", "Answers questions and books tastings"],
      ["<b>5</b>", "Tolu's voice", "Vapi + n8n", "A voice call that reads your menu from n8n"],
      ["Bonus", "Your own agent", "Any", "An agent you design"],
    ])}</div>`,

    C.part(0, "Before you start", "Accounts and keys for today."),
    C.table(["You need", "Where", "Notes"], [
      ["An n8n account", "<b>n8n.io → Start free trial</b>", "14 days of Pro features, 1,000 executions, no credit card. When the trial ends, the workspace is deleted (you can download workflows for 90 days)."],
      ["Your Gemini API key", "<b>aistudio.google.com</b> → Get API key (from Day 7)", "Free tier. You paste it into an n8n credential, never into a node."],
      ["A Vapi account (Step 5)", "<b>dashboard.vapi.ai</b>", "Calls use Vapi credits. Keep test calls short (2–3 per pair)."],
      ["The day13 folder", "Class WhatsApp group", "workflows/, prompts.md, agent-instructions.md, data-tables.md, menu.json"],
      ["Your phone", "—", "To open your public chat link in Step 3"],
    ]),

    C.part(1, "What is n8n?", "A visual tool to connect apps and AI, so work happens by itself."),
    C.objectives(["Explain automation vs AI agent", "Use n8n words: workflow, node, trigger, execution", "Build by hand, from a file, or with AI"]),
    `<p><b>n8n</b> (say “n-eight-n”) lets you build <b>workflows</b> by joining blocks called <b>nodes</b> on a canvas. Each node does one job: start the workflow, read a form, save a row, ask an AI, send a message. It connects to many apps (Gmail, Google Sheets, WhatsApp Business, Slack and more) and has AI built in. You can use <b>n8n Cloud</b>, or run it free on your own computer or server.</p>
    ${C.fig(I + "n8n-workflow.png", "An n8n workflow: a trigger starts it, nodes each do one job, and the result is saved. An automation runs the same steps every time; an AI agent decides the steps itself and picks tools.")}
    <h3>1.1 n8n words you need</h3>
    ${C.table(["Word", "Meaning", "Example today"], [
      ["<b>Workflow</b>", "A set of connected nodes that does a job", "Step 3 · Tolu, sales agent"],
      ["<b>Node</b>", "One block that does one thing", "Data table, AI Agent"],
      ["<b>Trigger</b>", "The node that starts the workflow", "On form submission, When chat message received"],
      ["<b>Execution</b>", "One run of a workflow", "Every chat message = 1 execution"],
      ["<b>Credential</b>", "A saved key or login, kept safe by n8n", "Your Google Gemini API key"],
      ["<b>Data table</b>", "A simple table inside n8n to save data", "orders, bookings"],
      ["<b>Test vs Publish</b>", "Test runs while you build. Publish makes it live", "The public chat link works after Publish"],
      ["<b>Expression</b>", "A formula in <code>{{ }}</code> that uses data from earlier nodes", "<code>{{ $json.Name }}</code>"],
    ])}
    <p class="small muted">n8n 3 uses the word <b>Publish</b>. Older videos say “Activate”: it's the same thing.</p>
    <h3>1.2 Where to run n8n</h3>
    ${C.table(["", "n8n Cloud (today)", "Self-host with Docker", "npx n8n"], [
      ["Setup", "Sign up, done", "Install Docker Desktop, one command", "Needs Node.js 24"],
      ["Cost", "14-day free trial, then paid", "Free (your computer)", "Free"],
      ["Version", "Newest (3.x)", "Newest (3.x)", "Last 2.x only (3.x is not on npm)"],
      ["Public links", "Yes: chats, forms, webhooks", "Only with a tunnel or a server", "Only with a tunnel"],
    ])}
    ${C.box("note", "After the trial: run n8n free with Docker", "<p>Install Docker Desktop, then in a terminal:</p>")}
    ${C.code(["$ docker volume create n8n_data", "$ docker run -it --rm --name n8n -p 5678:5678 -v n8n_data:/home/node/.n8n n8nio/n8n", "# then open http://localhost:5678 and make your owner account", "# your workflows and data tables are kept in the n8n_data volume"], "Terminal")}
    <p class="small muted">Vapi (Step 5) must reach n8n over the internet. A Docker n8n on your laptop can't be reached from outside without a tunnel or a server, so in class we use n8n Cloud.</p>
    <h3>1.3 Three ways to build every step</h3>
    ${C.table(["Way", "How", "Best for"], [
      ["<b>By hand</b>", "Follow the steps in this manual", "Learning how it works"],
      ["<b>From the file</b>", "In a workflow: <b>…</b> (top right) → <b>Import from File</b> → <code>workflows/stepN-….json</code>", "When you're stuck, or to compare"],
      ["<b>With AI</b>", "A: the <b>n8n Assistant</b> inside n8n (uses trial credits, a small one-time amount). B: any AI chat writes the workflow JSON; click the empty canvas and press <b>Ctrl+V</b> (Mac: Cmd+V). C: your coding agent (Antigravity) writes a .json file, then Import from File", "Building fast, then checking"],
    ])}
    ${C.box("warn", "Golden rule for AI-built workflows", "<p>AI builds fast but makes mistakes. After every AI build: 1) no red warnings, pick your own Gemini credential, 2) every Data table node points at the right table, 3) run a test and read the <b>Logs</b> panel, 4) compare the system message with <code>agent-instructions.md</code>: the AI often leaves rules out.</p>")}`,

    C.part(2, "AI agents in n8n", "One AI Agent node, three helpers, and many jobs."),
    C.objectives(["Name the parts of the AI Agent node", "Explain how a voice agent works", "Choose a workflow or an agent for a job"]),
    C.fig(I + "n8n-agent.png", "A chat message goes into the AI Agent node, which has a system message (the job description). Under it plug in a chat model (Google Gemini), memory (Simple Memory) and tools (Data table, Calculator)."),
    C.table(["Part", "What it is", "Today"], [
      ["<b>Trigger</b>", "What starts the agent", "When chat message received (Chat Trigger)"],
      ["<b>System message</b>", "The job description and rules (like Day 12's AGENTS.md)", "AI Agent → Options → System Message"],
      ["<b>Chat model</b>", "The AI brain", "Google Gemini Chat Model + your key"],
      ["<b>Memory</b>", "Remembers the last messages of this chat", "Simple Memory (10 messages)"],
      ["<b>Tools</b>", "Actions the agent can call, like MCP tools on Day 11", "Data table (insert / get rows), Calculator"],
    ]),
    C.fig(I + "shot-n8n-agent.png", "The Step 3 workflow in n8n 3.4: the chat trigger connects to the AI Agent; under it the Google Gemini Chat Model, Simple Memory, Calculator and the Save order tool. The red warning on Gemini means: pick your credential.", 70),
    `<h3>2.1 Four agents, one shop</h3>
    ${C.cards([
      ["Ada · personal assistant", "Keeps Mama's to-do list: “Remind me to buy rice on Friday.”"],
      ["Tolu · sales agent", "Helps customers choose, adds up the total and saves confirmed orders."],
      ["Amara · AI receptionist", "Answers shop questions and books catering tastings in free slots."],
      ["Tolu · voice agent", "Answers a voice call and reads the real menu from n8n."],
    ])}
    <p>Same recipe every time: <b>trigger + AI Agent + chat model + memory + tools + a clear system message</b>. Only the job and the tools change.</p>
    <h3>2.2 How a voice agent works</h3>
    ${C.fig(I + "voice-agent.png", "Vapi listens (speech to text), thinks (AI model and prompt) and speaks (text to voice). When the AI needs facts it calls the get_menu tool, which asks an n8n webhook; n8n sends the menu back as JSON.")}
    <p><b>Vapi</b> is a platform for voice agents. It handles the call, turns speech into text, sends it to an AI model with your prompt, and turns the answer back into speech. When the AI needs facts, it calls a <b>tool</b>. Our tool is an n8n <b>webhook</b>: a web address that starts a workflow.</p>
    <h3>2.3 Workflow or agent?</h3>
    ${C.table(["Job", "Use", "Why"], [
      ["Save every catering form in a table", "Workflow", "Same steps every time"],
      ["Send the sales report every night at 9pm", "Workflow", "A Schedule trigger, fixed steps"],
      ["Answer customers and take orders", "Agent", "Every customer says something different"],
      ["Book a tasting in a free slot", "Agent", "Needs to check, ask and confirm"],
      ["Answer the phone", "Voice agent", "Same agent idea, with speech"],
    ])}
    <h3>2.4 Stay safe, stay within limits</h3>
    <ul>
      <li><b>Count executions:</b> the trial has 1,000. Every chat message is 1. Test, don't spam.</li>
      <li><b>Keys in credentials:</b> paste keys only into n8n credentials, never into a node, a Code node or a chat.</li>
      <li><b>Public = anyone:</b> a public chat or webhook has no password. Unpublish it after class.</li>
      <li><b>Human in charge:</b> agents confirm before saving, say they are AI if asked, and pass complaints and allergies to a human.</li>
    </ul>`,

    C.part(3, "Project: Mama Put Kitchen's AI team", "Four agents for one shop, built in n8n, plus a voice on the phone."),
    C.objectives(["Build a personal assistant, a sales agent and an AI receptionist", "Connect a Vapi voice agent to n8n", "Save data in n8n data tables and hand in your work"]),
    `<h3>First: make 4 data tables</h3>
    <p>In n8n: <b>Overview → Data tables → Create data table</b>. Use these exact names (lower case): the ready-made workflows find the tables by name. Columns are text (String) unless marked.</p>
    ${C.table(["Table", "Columns", "Step"], [
      ["<code>enquiries</code>", "name, phone, event_date, guests (Number), message", "1"],
      ["<code>tasks</code>", "task, due, done (Boolean)", "2"],
      ["<code>orders</code>", "customer, phone, items, total (Number), delivery (Boolean), status", "3, 5"],
      ["<code>bookings</code>", "name, phone, date, time, people (Number), event", "4"],
    ])}
    ${C.fig(I + "shot-n8n-table.png", "The orders data table in n8n with one saved order.")}`,

    C.lab({ num: 1, title: "First automation", mins: 20, where: "n8n Cloud",
      goal: "A catering enquiry form that saves every answer in a data table. No AI yet.",
      steps: ["Go to <b>n8n.io → Start free trial</b>, sign up and open your workspace.", "Make the 4 data tables (above).", "<b>Create workflow</b> → <b>Add first step</b> → search <b>On form submission</b> (n8n Form Trigger). Title: “Mama Put Kitchen · Catering enquiry”. Add fields: Name, Phone (text, required), Event date (date), Guests (number), Message (textarea).", "Click <b>+</b> after the form → <b>Data table</b> → <b>Insert row</b>. Table: <code>enquiries</code>. For each column, drag the matching field from the INPUT panel on the left (it becomes <code>{{ $json.Name }}</code>).", "Click <b>Execute workflow</b>, fill in the test form, then open <b>Data tables → enquiries</b>."],
      stretch: ["Import <code>workflows/step1-catering-form.json</code> and compare it with yours.", "<b>Publish</b> it and open the production form link on your phone.", "Add a Gmail node that emails you each enquiry."],
      done: "Your test enquiry is a new row in the enquiries table." }),
    C.fig(I + "shot-n8n-form.png", "The catering enquiry form that n8n makes from the Form Trigger node.", 38),
    aiBox(prompt("Step 1")),

    C.lab({ num: 2, title: "Ada, the personal assistant", mins: 25, where: "n8n",
      goal: "An AI assistant that keeps a to-do list in the tasks table.",
      steps: ["New workflow → <b>Add first step</b> → <b>On chat message</b> (When chat message received).", "Click <b>+</b> → <b>AI Agent</b>. Under the agent click <b>Chat Model +</b> → <b>Google Gemini Chat Model</b> → Credential: <b>Create new</b> → paste your Gemini key. Model: <code>models/gemini-flash-latest</code>. Then <b>Memory +</b> → <b>Simple Memory</b>.", "Open the AI Agent → <b>Add Option → System Message</b> → paste Ada's system message (below).", "Under <b>Tool +</b> add <b>Data table</b> twice. Tool 1: rename it “Add task”, Insert row into <code>tasks</code>; for each column click the sparkle button (<b>Let the model define this parameter</b>). Tool 2: rename it “List tasks”, Get row(s) from <code>tasks</code>, Return All on.", "Click <b>Open chat</b>: “Remind me to buy rice on Friday”, then “What do I need to do?”"],
      stretch: ["Add a third tool that marks a task done (Update row).", "Ask in Pidgin: does Ada still understand?", "Add Google Calendar as a tool (sign in with Google)."],
      done: "Ada saves your task in the tasks table and lists it back to you." }),
    C.code(sysLines(PROMPTS.assistant), "System message · Ada (agent-instructions.md)"),
    C.box("tip", "The node name is the tool name", "<p>The AI sees each tool's <b>name</b> and <b>description</b>, just like MCP tools on Day 11. Rename tools clearly (“Add task”, not “Data table1”). Open the <b>Logs</b> panel after each message to see which tools the agent called.</p>"),
    aiBox(prompt("Step 2")),

    C.lab({ num: 3, title: "Tolu, the sales agent", mins: 30, where: "n8n + phone",
      goal: "A public chat that helps customers order and saves confirmed orders.",
      steps: ["New agent workflow: chat trigger, AI Agent, Google Gemini (same credential), Simple Memory.", "Paste Tolu's system message (below): it has the menu, prices and sales rules.", "Tools: <b>Calculator</b>, and a <b>Data table</b> tool renamed “Save order”: Insert row into <code>orders</code>, the model defines each column.", "Order like a customer: 2 jollof + 1 chicken with delivery. Is the total ₦7,500?", "Say yes, give a name and phone number. Open the orders table.", "Open the chat trigger → turn on <b>Make Chat Publicly Available</b> (Mode: Hosted Chat) → <b>Publish</b>. Copy the <b>Chat URL</b> and open it on your phone."],
      stretch: ["Ask for moi moi (sold out) and for pizza.", "Try to get a discount: is Tolu polite but firm?", "Swap chat links with another pair and order from their Tolu."],
      done: "A confirmed order with the right total is in orders, placed from your phone." }),
    C.code(sysLines(PROMPTS.sales), "System message · Tolu (agent-instructions.md)"),
    C.box("warn", "Test the rules, not just the happy path", "<p>Does Tolu save the order <b>before</b> the customer says yes? Does it invent a discount? If so, make the rule stronger in the system message and test again. Remember to <b>unpublish</b> the public chat after class: anyone with the link can use it.</p>"),
    aiBox(prompt("Step 3"), "Or ask an AI to write the system message: the second prompt in prompts.md, Step 3."),

    C.lab({ num: 4, title: "Amara, the AI receptionist", mins: 25, where: "n8n",
      goal: "A receptionist that answers questions and books catering tastings without double-booking.",
      steps: ["New agent workflow: chat trigger, AI Agent, Google Gemini, Simple Memory.", "Paste Amara's system message (below).", "Tools: a Data table tool “Check bookings” (Get row(s) from <code>bookings</code>, Return All on) and one “Book tasting” (Insert row into <code>bookings</code>, the model defines each column).", "Ask: “What time do you open on Saturday?”", "Book a tasting for Saturday at 11:00. Open the bookings table.", "Start a <b>new chat</b> and ask for the same slot. Does Amara offer another time?"],
      stretch: ["Add a tool that cancels a booking (Delete row).", "Ask about allergies: does Amara pass it to a human?", "Connect Cal.com's MCP server with the <b>MCP Client Tool</b> node (Day 11)."],
      done: "One booking is saved, and the same slot asked for again gets a different time." }),
    C.code(sysLines(PROMPTS.receptionist), "System message · Amara (agent-instructions.md)"),
    aiBox(prompt("Step 4")),
    C.code(prompt("Step 4", 1), "Test messages · paste one at a time"),

    `<h3>Step 5 setup: Tolu's voice with Vapi</h3>
    <p>The voice agent lives in <b>Vapi</b>. It gets the menu from <b>n8n</b> through a webhook. Do the n8n side first, then Vapi.</p>
    <ol>
      <li>In n8n: import <code>workflows/step5-voice-tools.json</code> (… → Import from File) and click <b>Publish</b>.</li>
      <li>Open the node <b>Vapi asks for the menu</b> → <b>Production URL</b> → copy it. Paste it in your browser: you should see the menu as JSON (below). Use the Production URL, not the Test URL: the Test URL only works while n8n is listening.</li>
      <li>Sign up at <b>dashboard.vapi.ai</b>. Go to <b>Assistants</b> and create an assistant called “Tolu Voice” (blank template).</li>
      <li>Paste the <b>first message</b> and the <b>system prompt</b> (below).</li>
      <li>Make an <b>API Request</b> tool called <code>get_menu</code>: method <b>GET</b>, URL = your Production URL. Add the tool to the assistant, then <b>Publish</b> the assistant.</li>
      <li>Click <b>Talk</b>, allow the microphone, and ask “What's on the menu today?”</li>
    </ol>
    ${C.code(['{"shop":"Mama Put Kitchen","hours":"8am to 9pm, Monday to Saturday. Closed on Sunday.",', ' "delivery":"1000 naira, Within Wuse","payment":"Transfer or cash on delivery",', ' "menu":"Jollof rice: 2500 naira; Fried rice: 2500 naira; Chicken: 1500 naira; Plantain (dodo): 700 naira; Bottled water: 300 naira",', ' "sold_out_today":"Moi moi"}'], "What the menu webhook returns (tested)")}
    ${C.code([VOICE_FIRST], "First message · Tolu Voice")}
    ${C.code(sysLines(PROMPTS.voice), "System prompt · Tolu Voice (agent-instructions.md)")}
    ${C.box("access", "Voice and accessibility", "<p><b>Talk</b> makes a call in the browser: no phone number needed. After the call, <b>Logs → Calls</b> shows the transcript: every word in writing, plus the tool calls. Pairs: one person speaks, both read the transcript.</p>")}
    ${C.box("note", "Credits and phone numbers", "<p>Calls use Vapi credits, so keep test calls short. A free Vapi phone number has a US area code and takes inbound calls only: calling it from Nigeria is an international call, so use <b>Talk</b> in class.</p>")}`,
    C.lab({ num: 5, title: "Tolu's voice with Vapi", mins: 30, where: "n8n + Vapi",
      goal: "A voice call where Tolu reads the real menu from your n8n workflow.",
      steps: ["Import <code>step5-voice-tools.json</code> and Publish it.", "Open the menu Production URL in your browser: do you see the menu JSON?", "Create the Vapi assistant “Tolu Voice” with the first message and system prompt.", "Add the <code>get_menu</code> API Request tool (GET + your URL), then Publish the assistant.", "Click Talk: ask about the menu and a sold-out item.", "Open <b>Logs → Calls</b>: find the get_menu tool call in the transcript."],
      stretch: ["Add a <code>save_order</code> tool: POST to the order webhook (<code>…/webhook/mama-put-order</code>) with customer, phone, items, total and delivery.", "Change Tolu's voice and first message.", "Change a price in the <b>Build menu answer</b> Code node and Publish: does Tolu say the new price?"],
      done: "In a call, Tolu says your menu prices, and the call log shows the get_menu tool call." }),
    aiBox(prompt("Step 5", 1), "The n8n side of Step 5 also has a prompt: the first one in prompts.md, Step 5."),
    `<h3>Bonus: design your own agent</h3>
    ${C.cards([["Night report", "A Schedule trigger at 9pm: count today's orders and write a summary."], ["Follow-up", "An agent that writes a thank-you message for every new order."], ["Stock keeper", "A stock table and an agent that warns when rice is running low."]], 3)}
    <p><b>Recipe:</b> 1) workflow or agent? 2) which trigger? 3) which tables and tools? 4) write the system message with rules, 5) test with 3 real messages. Build it with a prompt from <code>prompts.md</code>, then check every node.</p>`,

    C.part(4, "Files: data tables, agent instructions, code", "From the day13 starter folder. Workflows tested on n8n 3.4.1 on 2 December 2026."),
    `<h3>Starter folder</h3>
    ${C.table(["File", "Use"], [
      ["<code>workflows/step1-catering-form.json</code>", "Step 1 · Form → data table"],
      ["<code>workflows/step2-personal-assistant.json</code>", "Step 2 · Ada"],
      ["<code>workflows/step3-sales-agent.json</code>", "Step 3 · Tolu (public chat)"],
      ["<code>workflows/step4-receptionist.json</code>", "Step 4 · Amara"],
      ["<code>workflows/step5-voice-tools.json</code>", "Step 5 · webhooks for Vapi (menu + order)"],
      ["<code>agent-instructions.md</code>", "Every system message, to copy by hand"],
      ["<code>prompts.md</code>", "Build-with-AI prompts for every step"],
      ["<code>data-tables.md</code>", "The 4 tables and their columns"],
      ["<code>menu.json</code>", "Same menu as all week"],
    ])}
    <p>After importing a workflow: pick your Gemini credential in the chat model node. The Data table nodes find your tables by name.</p>`,
    C.code(JSON.parse(fs.readFileSync(path.join(CODE, "workflows/step5-voice-tools.json"), "utf8")).nodes.find((n) => n.type === "n8n-nodes-base.code").parameters.jsCode.split("\n"), "Step 5 · Code node “Build menu answer”"),
    C.code(prompt("Prompts that help at every step"), "Prompt · explain a workflow"),
    C.code(prompt("Prompts that help at every step", 1), "Prompt · fix an error"),
    C.code(prompt("Prompts that help at every step", 2), "Prompt · improve an agent"),

    C.part(5, "Troubleshooting", "The most common problems today, and the fix."),
    C.table(["Problem", "Fix"], [
      ["The Gemini node has a red warning", "Pick (or create) your <b>Google Gemini</b> credential and paste your key from aistudio.google.com."],
      ["“The resource you are requesting could not be found” / model error", "Check the model name: <code>models/gemini-flash-latest</code>. Pick another Flash model from the list if it changed."],
      ["Error 429 / quota exceeded", "The free Gemini tier has a per-minute limit. Wait a minute, send fewer messages."],
      ["Data table node: table not found", "The table name must match exactly (lower case): enquiries, tasks, orders, bookings. Or pick it from the list."],
      ["The agent says it saved, but the table is empty", "Open the Logs: did it call the tool? Make the rule stronger: “Never say saved unless the tool worked.” Check every column uses the sparkle (model defines)."],
      ["Wrong total", "Check the agent used the Calculator (Logs). Add “Use the Calculator tool for every total” to the system message."],
      ["Pasting AI JSON on the canvas does nothing", "The AI wrote invalid JSON or added text around it. Ask: “Output only valid n8n workflow JSON.” Click the empty canvas first."],
      ["The public chat link says not found", "Turn on Make Chat Publicly Available and click <b>Publish</b>."],
      ["Vapi says the tool failed / 404", "Use the <b>Production URL</b> and Publish the n8n workflow. Open the URL in your browser to test it."],
      ["Vapi gets no menu data", "The webhook must respond with the <b>Respond to Webhook</b> node and JSON (the ready-made file does this)."],
      ["“You have reached your execution limit”", "The trial has 1,000 executions. Unpublish public chats; test with fewer messages."],
    ]),

    C.part(6, "Check your understanding & homework", "Ten quick questions, then the homework."),
    C.check(check),
    C.answers(check),
    `<h3>Homework</h3>
    ${C.table(["#", "Task", "Hand in"], [
      ["1", "Finish Steps 1–5. Download each workflow (<b>…</b> → <b>Download</b>) and take screenshots of the chats, tables and the Vapi call log", "Your week-04 PR, folder week-04/day13"],
      ["2", "<b>Agent for a real business:</b> an assistant, sales or receptionist agent for a business near you, with 1 data table, at least 2 tools and clear rules", "week-04/homework/ (scored /10)"],
      ["3", "<b>Build one with AI:</b> build any step with a prompt from prompts.md, then write 3 things the AI got wrong and how you fixed them", "week-04/day13/README.md"],
      ["4", "Explain it: automation vs AI agent in 5 sentences, for a business owner", "week-04/day13/README.md"],
    ])}
    ${C.box("key", "Before your trial ends", "<p>Your n8n trial lasts 14 days. Download every workflow before it ends. Exported workflows contain credential <i>names</i>, not your keys, but check you never typed a key into a node. Unpublish public chats and webhooks today.</p>")}
    <div class="qr">${qr.quiz}<div><b>Day 13 Quiz</b><br>Scan or open <b>${quizUrl}</b>. Play the Warm-up at the start of class and the rest at the end. Nothing is timed.</div></div>`,

    C.part(7, "Glossary, resources & notes", "Words from today, and where to learn more."),
    C.gloss([
      ["n8n", "A visual tool to build workflows that connect apps and AI."],
      ["Workflow", "Connected nodes that do a job together."],
      ["Node", "One block in a workflow that does one thing."],
      ["Trigger", "The node that starts a workflow: a form, a chat message, a schedule, a webhook."],
      ["Execution", "One run of a workflow."],
      ["Credential", "A key or login saved safely in n8n."],
      ["Data table", "A simple table inside n8n to save data between runs."],
      ["AI Agent node", "The n8n node that uses a chat model, memory and tools to do a job."],
      ["System message", "The agent's job description and rules."],
      ["Webhook", "A web address that starts a workflow when something calls it."],
      ["Publish", "Make a workflow live, so its chat, form or webhook works for everyone."],
      ["Vapi", "A platform for voice agents: listen, think, speak."],
      ["Transcript", "The written words of a call."],
      ["n8n Assistant", "The AI inside n8n that can build and fix workflows from a chat."],
    ]),
    `<h3>Resources</h3>
    ${C.table(["Link", "What it is"], [
      ["<a href=\"https://docs.n8n.io\">docs.n8n.io</a>", "Official n8n documentation"],
      ["<a href=\"https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/\">AI Agent node</a>", "n8n docs"],
      ["<a href=\"https://docs.n8n.io/data/data-tables/\">Data tables</a>", "n8n docs"],
      ["<a href=\"https://docs.n8n.io/build/manage-workflows/export-and-import/\">Export and import workflows</a>", "n8n docs"],
      ["<a href=\"https://docs.vapi.ai\">docs.vapi.ai</a>", "Official Vapi documentation"],
      ["<a href=\"https://docs.vapi.ai/tools/integrations/n8n\">Vapi + n8n</a>", "Official integration guide"],
      ["<a href=\"https://www.youtube.com/watch?v=e3OV3LnrS7o\">n8n course by Nate Herk</a>", "YouTube (free)"],
      ["<a href=\"https://www.youtube.com/@nateherk\">youtube.com/@nateherk</a>", "More n8n agent builds (free)"],
    ])}
    <h3>My notes</h3>${C.lines(8)}`,
  ].join("\n").replace(/<h3>Lab (\d) ·/g, "<h3>Step $1 ·");   // Week 4: project steps, not labs
};
