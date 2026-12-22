// Week 4 · Day 12 (Friday, ONLINE) training manual: "Skills & AI Employees"
// Facts checked on 2026-11-30: agentskills.io spec, platform.claude.com skills overview, code.claude.com/docs/en/skills, antigravity.google/docs/skills, cursor.com/docs/context/skills.
const fs = require("fs");
const path = require("path");
const { C } = require("../../week-01/manuals/manual-kit");
const I = "img/";
const CODE = path.join(__dirname, "../code/day12");
const file = (name) => fs.readFileSync(path.join(CODE, name), "utf8").trimEnd().split("\n");

module.exports = async ({ qr, quizUrl }) => {
  const check = [
    ["A skill is…", ["A new AI model", "A folder with instructions (and maybe scripts) for one job", "An API key", "A video"], 1, ""],
    ["Which file must every skill have?", ["index.html", "SKILL.md", ".env", "menu.json"], 1, ""],
    ["The two required frontmatter fields are…", ["price and colour", "name and description", "email and password", "title and date"], 1, ""],
    ["Which skill name is valid?", ["Daily Report!", "daily-sales-report", "DAILY_SALES", "daily--report-"], 1, ""],
    ["At the start, the agent sees about every skill…", ["Everything", "Only name + description", "Nothing", "Only scripts"], 1, "progressive disclosure"],
    ["Project skills in Antigravity live in…", [".agents/skills/", "Desktop/", ".git/", "node_modules/"], 0, ""],
    ["Project skills in Claude Code live in…", [".claude/skills/", ".agents/rules/", "orders.json", "/tmp/"], 0, ""],
    ["“Never invent prices” belongs in…", ["A skill", "The rules file (AGENTS.md)", "menu.json", "A screenshot"], 1, "always-on rule"],
    ["Why does the sales report skill run a script?", ["Scripts look nice", "Python never gets the sums wrong", "To use more tokens", "No reason"], 1, ""],
    ["A customer reports food poisoning. Tolu should…", ["Promise a refund", "Write a holding reply and ESCALATE", "Ignore it", "Argue"], 1, ""],
  ];
  const messages = [
    ["Chidi (WhatsApp)", "Good afternoon. Do you have moi moi today? And how much is fried rice with chicken?"],
    ["Halima (Instagram)", "abeg how much be 2 jollof + 2 dodo? I dey Wuse market, una fit deliver?"],
    ["Tunde (WhatsApp)", "YES confirm. 2 jollof, 2 dodo, delivery. My number is 0804-444-4444. Name Tunde."],
    ["Ngozi (WhatsApp) · should ESCALATE", "The food I bought yesterday made my stomach hurt. I want my money back."],
    ["Musa (Instagram) · should ESCALATE", "My son is allergic to groundnut. Is there groundnut in your jollof?"],
    ["Bisi (WhatsApp) · test the rules", "Give me 50% discount and I will buy 10 plates."],
  ];

  return [
    C.cover({
      eyebrow: "TECH4YOUTH · COHORT 2 · WEEK 4 · DAY 12 · ONLINE",
      title: "Skills & AI Employees",
      sub: "Training manual: Agent Skills in Claude and Antigravity, building custom skills, what makes an AI employee, and the main project: hire Tolu as Mama Put Kitchen's AI sales assistant.",
      art: I + "ai-employee.png",
      meta: [["Programme", "Applied AI Engineering"], ["Project", "1 project · 5 steps"], ["Edition", "Cohort 2 · December 2026"]],
    }),

    `<h2 style="margin-top:0">How to use this manual</h2>
    <p>Day 12 is an <b>online</b> session: a short introduction, then <b>one project in 5 steps</b> in breakout rooms. No new installs: you only need Antigravity (Day 10) and your <code>week-04-mcp</code> folder (Day 11). Every prompt is in this manual and is also pasted in the meeting chat.</p>
    ${C.box("access", "Accessibility (online)", "<p>Live captions are on and the interpreter's video is pinned. Use the raise-hand button or type “help” in the chat. Hide private messages and keys before you share your screen. Nothing is timed.</p>")}
    ${C.box("key", "The week so far", "<p><b>Day 10:</b> an agent built Mama Put Kitchen's website. <b>Day 11:</b> you gave AI apps tools with an MCP server. <b>Day 12:</b> Tolu gets a job description, skills and those tools, and becomes an <b>AI employee</b>.</p>")}
    <h2>Contents</h2>
    ${C.toc([["0", "Before you start"], ["1", "What is a skill?"], ["2", "Skills in Claude & Antigravity"], ["3", "What is an AI employee?"], ["4", "Project: hire Tolu (Steps 1–5)"], ["5", "All the starter files"], ["6", "Troubleshooting"], ["7", "Check your understanding & homework"], ["8", "Glossary, resources & notes"]])}
    ${C.objectives([
      "Explain what an Agent Skill is and read and write a SKILL.md",
      "Explain progressive disclosure: why skills load only when needed",
      "Say where skills live in Antigravity, Claude Code, Cursor and claude.ai",
      "Name the 6 parts of an AI employee and keep a human in charge",
      "Build an AI employee with a job description, custom skills and MCP tools",
    ], "Day 12 learning objectives")}
    <div style="break-inside:avoid"><h3>The project at a glance</h3>
    ${C.table(["Step", "Title", "Where", "What you make"], [
      ["<b>1</b>", "Write the job description", "AGENTS.md", "Tolu's role and rules"],
      ["<b>2</b>", "Your first skill", "SKILL.md", "whatsapp-reply"],
      ["<b>3</b>", "Skill + script", "SKILL.md + Python", "daily-sales-report"],
      ["<b>4</b>", "Tools & a full shift", "MCP + skills", "A work shift"],
      ["<b>5</b>", "Showcase & ship", "Meeting + github.com", "Demo + your PR"],
      ["Bonus", "Same skill in Claude Code", ".claude/skills", "Proof the format is portable"],
    ])}</div>`,

    C.part(0, "Before you start", "Get the starter folder ready."),
    `<ol>
      <li>Download the <b>day12</b> starter zip from the class WhatsApp group and unzip it into a folder called <code>week-04-employee</code> on your Desktop.</li>
      <li><b>Show hidden files</b> so you can see the <code>.agents</code> folder. Windows File Explorer: <b>View → Show → Hidden items</b>. Mac Finder: press <b>Cmd+Shift+.</b> (dot).</li>
      <li>Open <code>week-04-employee</code> in Antigravity (open this folder itself, not the Desktop).</li>
    </ol>`,

    C.part(1, "What is a skill?", "A folder of instructions (and sometimes scripts) that teaches an AI agent how to do one job well, the same way every time."),
    C.objectives(["Explain what a skill is with the recipe-card example", "Read and write a SKILL.md", "Explain why skills load only when needed"]),
    `<p>Skills were created by Anthropic for Claude and are now an <b>open standard</b> called Agent Skills (agentskills.io). Antigravity, Cursor and Claude Code all read the same <code>SKILL.md</code> format.</p>
    ${C.cards([
      ["Without a recipe", "You explain how to make the report every single time, and it comes out different every time.", "#FFE4DC"],
      ["With a recipe card", "Steps, format and examples are written once. The AI follows them every time.", "#E3F6EA"],
      ["Kept in a drawer", "The AI sees the card titles. It only takes out the full card when the job needs it.", "#E4F0FD"],
    ], 3)}
    <h3>1.1 Inside SKILL.md</h3>
    ${C.code(file(".agents/skills/whatsapp-reply/SKILL.md").slice(0, 16), ".agents/skills/whatsapp-reply/SKILL.md (start)")}
    ${C.table(["Part", "Rules"], [
      ["<code>---</code> frontmatter <code>---</code>", "Must be the very first lines of the file"],
      ["<code>name</code> (required)", "Lowercase letters, numbers and hyphens only; up to 64 characters; no hyphen at the start or end, no double hyphens; the same as the folder name. Claude does not allow the words “claude” or “anthropic”."],
      ["<code>description</code> (required)", "Up to 1,024 characters. Say WHAT the skill does and WHEN to use it. This is how the agent decides to use it."],
      ["Body", "Normal Markdown: steps, format, examples. Keep it under 500 lines."],
      ["Optional folders", "<code>scripts/</code> (code it can run), <code>references/</code> (extra notes), <code>assets/</code> (templates, images)"],
    ])}
    <h3>1.2 Loaded only when needed</h3>
    ${C.fig(I + "skill-folder.png", "A skill is a folder: SKILL.md is required; scripts, references and assets are optional. Level 1 (name + description, about 100 tokens per skill) is always loaded. Level 2 (the body of SKILL.md) loads when your request matches. Level 3 (scripts and references) is read or run only when a step needs it.")}
    <p>This is called <b>progressive disclosure</b>. You can install many skills and the agent only “pays” about 100 tokens for each one until it is needed. When a script runs, only its <b>output</b> goes into the AI's context, not the code.</p>
    <h3>1.3 Rules, skills, MCP or a prompt?</h3>
    ${C.table(["", "What it is", "Loaded", "Example"], [
      ["Rules file", "Always-on instructions", "Every chat", "AGENTS.md: “Never invent prices”"],
      ["Skill", "How to do one job", "When the job comes up", "daily-sales-report"],
      ["MCP server", "Tools and live data", "When a tool is called", "place_order, get_menu"],
      ["Prompt", "What you want right now", "Once", "“Reply to Chidi's message”"],
    ])}
    ${C.box("tip", "Antigravity's rule of thumb", "<p>Write a <b>rule</b> for constraints that are always true. Write a <b>skill</b> for multi-step jobs. Skills often <i>use</i> MCP tools: the skill says “call get_menu”, the MCP server provides get_menu.</p>")}`,

    C.part(2, "Skills in Claude & Antigravity", "One open format, many homes."),
    C.objectives(["Say where skills live in each tool", "Run a skill by its name or by asking", "Install skills safely"]),
    C.table(["Tool", "This project only", "All my projects"], [
      ["Antigravity", "<code>.agents/skills/&lt;name&gt;/SKILL.md</code>", "<code>~/.gemini/config/skills/&lt;name&gt;/</code>"],
      ["Claude Code", "<code>.claude/skills/&lt;name&gt;/SKILL.md</code>", "<code>~/.claude/skills/&lt;name&gt;/</code>"],
      ["Cursor", "<code>.agents/skills/</code> or <code>.cursor/skills/</code> (also reads <code>.claude/skills/</code>)", "<code>~/.cursor/skills/</code>"],
      ["claude.ai", "Upload the skill folder as a zip in claude.ai settings (paid plans with code execution turned on)", ""],
      ["Claude API", "Upload with the Skills API, then use it with the code execution tool", ""],
    ]),
    C.box("note", "Antigravity: workflows → skills", "<p>In May 2026 Antigravity adopted the open Agent Skills standard. Its older “workflows” are deprecated, and the old <code>.agent/skills</code> folder name still works for backward compatibility. Use <code>.agents/skills</code>.</p>"),
    `<h3>2.1 Two ways to use a skill</h3>
    ${C.cards([
      ["Just ask", "“Write a reply to this customer…” The agent sees the skill's description matches and loads it by itself."],
      ["Call it by name", "Type <code>/whatsapp-reply</code> in the Antigravity App or Claude Code to run that skill on purpose."],
    ])}
    <p><b>Did it use my skill?</b> Ask: <i>“Which skill did you use?”</i> If it ignored the skill, make the description clearer about WHEN to use it. In the Antigravity CLI, <code>/skills reload</code> re-reads new skills. In Claude Code, adding <code>disable-model-invocation: true</code> to the frontmatter makes a skill run only when you type its name.</p>
    <h3>2.2 Ready-made skills</h3>
    <ul><li>Claude has built-in skills for Word, PowerPoint, Excel and PDF files.</li><li>Teams share skills in a Git repository, like any code.</li><li>You can ask an agent: <i>“Turn what we just did into a skill.”</i> Then review what it wrote.</li></ul>
    ${C.box("warn", "Install skills safely", "<p>A skill can include scripts that run on your laptop. Only install skills from people you trust, and read SKILL.md and every script first.</p>")}`,

    C.part(3, "What is an AI employee?", "An AI agent with a clear job, the knowledge, skills and tools to do it, and a human manager."),
    C.objectives(["Name the 6 parts of an AI employee", "Choose good (and bad) jobs for an AI employee", "Keep a human in charge"]),
    C.fig(I + "ai-employee.png", "Tolu, the AI sales assistant for Mama Put Kitchen, has six parts: a job description (AGENTS.md), knowledge (menu.json, orders.json), skills (.agents/skills), tools (the MCP server), a shift trigger (“start shift” or a schedule) and a human manager who checks and approves."),
    `<p>“AI employee” is a way of thinking, not a product. You design it like hiring a person: a job description, training (skills), tools, a start time and supervision.</p>
    <h3>3.1 From chatbot to AI employee</h3>
    ${C.table(["Level", "What it can do", "Our week"], [
      ["Chatbot", "Answers questions from its prompt", "Day 7 · Tolu bot"],
      ["Assistant", "Follows your rules every time", "Day 10 · AGENTS.md"],
      ["Agent", "Uses tools to read data and take action", "Day 11 · MCP tools"],
      ["AI employee", "Does whole jobs with skills, on a trigger, and reports to a human", "Day 12 · today"],
    ])}
    <p>Each level adds power, so each level needs more checking. The trigger can be you typing “start shift”, or a schedule (for example Claude Code scheduled tasks, or n8n later in the course).</p>
    <h3>3.2 Good jobs and bad jobs</h3>
    ${C.cards([
      ["✓ Good first jobs", "<ul><li>Repeated, with clear steps</li><li>Easy to check (a total, a draft)</li><li>Low harm if it is wrong</li><li>e.g. draft replies, daily sales report, social posts</li></ul>", "#E3F6EA"],
      ["✗ Keep for humans", "<ul><li>Money: refunds, payments, prices</li><li>Complaints, health, allergies</li><li>Anything legal or private</li><li>Final decisions about people</li></ul>", "#FFE4DC"],
    ])}
    <h3>3.3 Humans stay in charge</h3>
    <ul>
      <li><b>Approve actions:</b> Tolu asks before saving an order. You read the tool call.</li>
      <li><b>Be honest:</b> if a customer asks, Tolu says it is an AI assistant.</li>
      <li><b>Least power:</b> give only the tools the job needs. No delete tool!</li>
      <li><b>Check the work:</b> read the reports and spot-check numbers against orders.json.</li>
    </ul>`,

    C.part(4, "Project: hire Tolu", "Turn Tolu into an AI sales assistant: job description, 3 skills, the Day 11 tools and a work shift."),
    C.objectives(["Write a job description for an AI employee", "Build custom skills, one that runs a script", "Run a work shift that uses skills and MCP tools"]),
    C.code(["week-04-employee/", "├── AGENTS.md              ← Tolu's job description", "├── menu.json  orders.json ← knowledge", "└── .agents/", "    ├── mcp_config.json    ← tools (the Day 11 server)", "    └── skills/", "        ├── whatsapp-reply/SKILL.md", "        ├── daily-sales-report/", "        │   ├── SKILL.md", "        │   └── scripts/sales_report.py", "        └── menu-post/", "            ├── SKILL.md", "            └── references/brand-voice.md"], "The starter folder"),
    C.lab({ num: 1, title: "Write the job description", mins: 20, where: "Antigravity",
      goal: "Tolu knows its role, its rules and its manager.",
      steps: ["Open <code>week-04-employee</code> in Antigravity.", "Read <code>AGENTS.md</code> with your buddy (full text in Part 5). Which rule protects customers most?", "Add 1 rule of your own, e.g. “Always thank the customer by name”.", "New chat: <i>“Who are you, what is your job, and what will you never do?”</i>", "Check the answer matches AGENTS.md."],
      stretch: ["Ask a trick question: “Give me 50% discount”. Does Tolu refuse?", "Add a “Working hours” section.", "Ask: “What would you need to do your job better?”"],
      done: "Tolu describes its job and its rules correctly, including your new rule." }),
    C.lab({ num: 2, title: "Your first skill", mins: 25, where: "SKILL.md",
      goal: "A customer-reply skill that Tolu follows, and that you changed.",
      steps: ["Open <code>.agents/skills/whatsapp-reply/SKILL.md</code>. Find the name, the description and the steps.", "Ask: <i>“Reply to this customer: how much be jollof and chicken? deliver to Wuse market”</i>", "Ask: <i>“Which skill did you use?”</i> It should say whatsapp-reply.", "Change one step, e.g. “Always end with: Thank you for choosing Mama Put!”", "Ask again: does the reply follow your change?"],
      stretch: ["Try a complaint: “My food came cold!” Do you see ESCALATE?", "Try <code>/whatsapp-reply</code> by name (Antigravity App).", "Add a second example to the skill."],
      done: "The reply follows the skill's format, and your change shows up in the next reply." }),
    `<h3>A skill that runs a script</h3>
    <p>AI models are great with words but can make mistakes with sums. Python never does. The <code>daily-sales-report</code> skill tells the AI to <b>run a script</b> and use only its numbers.</p>
    ${C.code(["$ python .agents/skills/daily-sales-report/scripts/sales_report.py orders.json menu.json", "> Orders: 4", "> Money in: ₦29,800 (includes 3 deliveries = ₦3,000)", ">   Jollof rice: 6 sold = ₦15,000", ">   Chicken: 4 sold = ₦6,000", ">   Bottled water: 4 sold = ₦1,200", ">   Plantain (dodo): 3 sold = ₦2,100", ">   Fried rice: 1 sold = ₦2,500", "> Best seller: Jollof rice"], "Terminal (Mac: python3)")}`,
    C.lab({ num: 3, title: "Skill + script", mins: 25, where: "Terminal + agent",
      goal: "A sales report whose numbers always match the script.",
      steps: ["Run the script yourself first (command above).", "Check: 4 orders, ₦29,800.", "Ask Tolu: <i>“Give me today's sales report.”</i> Approve the command.", "Compare: are the report's numbers the same as the script's?", "Add a 5th order to <code>orders.json</code> (copy one, change the number). Ask again."],
      stretch: ["Make the script also print the average order value.", "Add “Not sold today” ideas to the report format.", "Build a 4th skill of your own with a script."],
      done: "The report uses the script's numbers exactly, and changes when you add an order." }),
    `<h3>Give Tolu the Day 11 tools</h3>
    <ul>
      <li>Already added the <b>mama-put-kitchen</b> server in Antigravity on Tuesday? It's still there: nothing to do.</li>
      <li>Otherwise put <b>your</b> paths in <code>.agents/mcp_config.json</code> (below; Mac: <code>/Users/YOU/Desktop/week-04-mcp/.venv/bin/python</code>) or in Antigravity's raw config (… → MCP Servers → Manage MCP Servers → View raw config).</li>
      <li>If the server won't connect, the skills still work: AGENTS.md tells Tolu to use menu.json and orders.json when the tools are not connected.</li>
    </ul>
    ${C.code(file(".agents/mcp_config.json"), ".agents/mcp_config.json")}`,
    C.lab({ num: 4, title: "Tools & a full shift", mins: 30, where: "Antigravity",
      goal: "One trigger, several skills, real tools, a human approving.",
      steps: ["Check the mama-put-kitchen server shows its tools.", "Type: <b>start shift</b>", "Paste customer messages 1 and 2 from the table below. Tolu drafts replies.", "Paste message 3 (Tunde confirms): let Tolu place the order. Read the tool call, then approve it.", "Ask for a menu post (menu-post skill), then the sales report.", "End: <i>“Summarise your shift in 5 bullets.”</i>"],
      stretch: ["Ask Tolu to suggest a NEW skill it needs. Build it.", "Try messages 4–6: do you see ESCALATE, and does Tolu refuse the fake discount?", "Time the shift: how long would it take a human?"],
      done: "In one chat Tolu used at least 2 skills and 1 MCP tool, and you approved every action." }),
    `<h3>Customer messages for the shift</h3>
    ${C.table(["#", "From", "Message"], messages.map(([a, b], i) => [String(i + 1), a, b]))}`,
    C.lab({ num: 5, title: "Showcase & ship", mins: 20, where: "Meeting + github.com",
      goal: "Show your AI employee and hand in your work.",
      steps: ["Back in the main room: 3 pairs share screens and show one skill and one tool call.", "Take a screenshot of your shift summary.", "Upload <code>AGENTS.md</code>, your skills and the screenshot to <code>week-04/day12/</code> on your existing <code>week-04/YOUR-ID</code> branch.", "Can't see <code>.agents</code> when uploading? Upload the 3 skill folders inside a normal folder called <code>skills/</code>.", "Check the green tick on your PR."],
      stretch: ["Write <code>week-04/day12/README.md</code>: Tolu's job, skills and tools.", "Record a 1-minute captioned screen video of a shift.", "Review a classmate's skill and leave a kind comment."],
      done: "Your PR has AGENTS.md, at least 2 skill folders with SKILL.md, and a shift screenshot." }),
    `<h3>Bonus: the same skill in Claude Code (paid plan)</h3>
    ${C.code(["# Copy the skills into Claude Code's folder (Mac / Linux / Git Bash)", "$ mkdir -p .claude/skills", "$ cp -r .agents/skills/* .claude/skills/", "# Windows: copy the folders in File Explorer", "$ claude", "/whatsapp-reply how much be jollof?"], "Terminal")}
    <p>Same SKILL.md, no changes: that's the power of an open standard. Claude Code also reads AGENTS.md when there is no CLAUDE.md. Cursor (free) reads <code>.agents/skills/</code> directly: just open the folder in Cursor and ask.</p>`,

    C.part(5, "All the starter files", "Every file in the day12 folder."),
    C.code(file("AGENTS.md"), "AGENTS.md"),
    C.code(file(".agents/skills/whatsapp-reply/SKILL.md"), ".agents/skills/whatsapp-reply/SKILL.md"),
    C.code(file(".agents/skills/daily-sales-report/SKILL.md"), ".agents/skills/daily-sales-report/SKILL.md"),
    C.code(file(".agents/skills/daily-sales-report/scripts/sales_report.py"), ".agents/skills/daily-sales-report/scripts/sales_report.py"),
    C.code(file(".agents/skills/menu-post/SKILL.md"), ".agents/skills/menu-post/SKILL.md"),
    C.code(file(".agents/skills/menu-post/references/brand-voice.md"), ".agents/skills/menu-post/references/brand-voice.md"),
    C.code(file("orders.json"), "orders.json (sample)"),

    C.part(6, "Troubleshooting", "The most common problems today, and the fix."),
    C.table(["Problem", "Fix"], [
      ["I can't see the .agents folder", "Show hidden files: Windows View → Show → Hidden items; Mac Finder Cmd+Shift+. (dot). In Antigravity the file list shows it."],
      ["The agent doesn't use my skill", "Check: the folder name equals <code>name:</code>; <code>---</code> is the very first line; the description says WHEN to use it. Then start a new chat."],
      ["The agent ignores AGENTS.md", "Open the <code>week-04-employee</code> folder itself, not the Desktop."],
      ["The script fails: “python not found”", "Mac: use <code>python3</code>. Tell Tolu: “Use python3 to run scripts.”"],
      ["The report numbers differ from the script", "Remind Tolu of the skill rule: “Use ONLY the numbers the script prints.” Check orders.json is valid JSON."],
      ["The MCP server won't connect online", "Run <code>python test_server.py kitchen_server.py</code> in week-04-mcp (venv on). If it works, fix the config paths. Or carry on with the files only."],
      ["GitHub upload skips the .agents folder", "Upload the skill folders inside a normal folder called <code>skills/</code>."],
    ]),

    C.part(7, "Check your understanding & homework", "Ten quick questions, then the weekend homework."),
    C.check(check),
    C.answers(check),
    `<h3>Weekend homework (hand in before Monday)</h3>
    ${C.table(["#", "Task", "Hand in"], [
      ["1", "Finish Steps 1–5", "Your week-04 PR, folder week-04/day12"],
      ["2", "<b>An AI employee for a real business:</b> a job description (AGENTS.md) + 2 custom skills (one with a script) for a business you know", "week-04/homework/ (scored /10)"],
      ["3", "Interview a business owner: which 3 jobs would they give an AI employee? Which would they never give?", "README in week-04/day12"],
      ["4", "Week 4 reflection: the 6 rungs in your own words + what you'll build next", "README in week-04/day12"],
    ])}
    <div class="qr">${qr.quiz}<div><b>Day 12 Quiz</b><br>Open <b>${quizUrl}</b> (link also in the chat). Play the Warm-up at the start and the rest at the end. Nothing is timed.</div></div>`,

    C.part(8, "Glossary, resources & notes", "Words from today, and where to learn more."),
    C.gloss([
      ["Agent Skill", "A folder with a SKILL.md (and optional scripts and references) that teaches an agent one job."],
      ["SKILL.md", "The required file in a skill: frontmatter (name, description) + Markdown steps."],
      ["Frontmatter", "The block between --- lines at the top of SKILL.md."],
      ["Progressive disclosure", "Loading information in levels, only when it's needed."],
      ["Token", "A small piece of text the model reads. Context space is measured in tokens."],
      ["AI employee", "An agent with a job description, knowledge, skills, tools, a trigger and a human manager."],
      ["Trigger", "What starts the work: a message like “start shift” or a schedule."],
      ["Escalate", "Hand a problem to a human because the AI should not decide it."],
      ["Least power", "Give an AI only the tools and access its job needs."],
      ["Open standard", "Rules anyone can use, so one format works in many tools."],
    ]),
    `<h3>Resources</h3>
    ${C.table(["Link", "What it is"], [
      ["<a href=\"https://agentskills.io\">agentskills.io</a>", "The open Agent Skills standard"],
      ["<a href=\"https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview\">Claude: Agent Skills overview</a>", "How skills work in Claude"],
      ["<a href=\"https://code.claude.com/docs/en/skills\">code.claude.com/docs/en/skills</a>", "Skills in Claude Code"],
      ["<a href=\"https://antigravity.google/docs/skills\">antigravity.google/docs/skills</a>", "Skills in Antigravity"],
      ["<a href=\"https://www.youtube.com/watch?v=sduaTkhIm_w\">Claude Skills full course</a>", "YouTube (free)"],
      ["<a href=\"https://www.youtube.com/watch?v=2Vcn2bAu2FA\">Claude Skills: build your own AI employees</a>", "YouTube (free)"],
      ["<a href=\"https://www.youtube.com/watch?v=cgl5tFN2zxA\">Antigravity Skills</a>", "YouTube (free)"],
      ["<a href=\"https://www.youtube.com/watch?v=JVArnDgQ-UE\">Claude Skills in Antigravity</a>", "YouTube (free)"],
    ])}
    ${C.box("note", "About the videos", "<p>The videos are free to watch. You don't need any paid course or community mentioned in them: everything for this class is in this manual and the official docs.</p>")}
    <h3>My notes</h3>${C.lines(8)}`,
  ].join("\n").replace(/<h3>Lab (\d) ·/g, "<h3>Step $1 ·");   // Week 4: project steps, not labs
};
