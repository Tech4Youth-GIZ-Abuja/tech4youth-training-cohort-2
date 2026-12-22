// Week 4 · Day 10 (Monday, in class) training manual: "AI Coding Agents: Claude Code, Antigravity & Cursor"
const fs = require("fs");
const path = require("path");
const { C } = require("../../week-01/manuals/manual-kit");
const I = "img/";
const CODE = path.join(__dirname, "../code/day10");
const file = (name) => fs.readFileSync(path.join(CODE, name), "utf8").trimEnd().split("\n");

module.exports = async ({ qr, quizUrl }) => {
  const check = [
    ["Which one can do a whole task by itself: read files, edit them, run commands and check?", ["Autocomplete", "Chat", "An agent", "A spell checker"], 2, ""],
    ["The agent loop is…", ["Read → Plan → Act → Check", "Plan → Delete → Run", "Act → Sleep → Act", "Check → Buy → Sell"], 0, ""],
    ["Which tool needs a PAID plan?", ["Google Antigravity", "Cursor Free", "Claude Code", "None"], 2, ""],
    ["Which rules file do Antigravity, Cursor and Claude Code all read?", ["README.md", "AGENTS.md", "menu.json", ".env"], 1, ""],
    ["Why plan before code?", ["Plans use less paper", "A wrong plan is cheap to fix; wrong code is expensive", "Agents need rest", "It's the law"], 1, ""],
    ["Which prompt is best?", ["make a website", "fix it", "Build a one-page site from menu.json… Done when I can order 2 jollof", "do the thing"], 2, ""],
    ["The best bug report says…", ["It's broken", "What I did, what I saw, what I expected", "Nothing", "Use capital letters"], 1, ""],
    ["Safest Antigravity permission setting for beginners?", ["Turbo", "Request Review", "Delete all", "None"], 1, ""],
    ["When should you commit with Git?", ["Every time something works", "Never", "Once a year", "Only when it's broken"], 0, ""],
    ["Paste your API key into the agent chat?", ["Yes", "Only short keys", "No: keys stay in .env", "Only in Cursor"], 2, ""],
  ];

  return [
    C.cover({
      eyebrow: "TECH4YOUTH · COHORT 2 · WEEK 4 · DAY 10",
      title: "AI Coding Agents",
      sub: "Training manual: Claude Code, Google Antigravity and Cursor, the agent loop, the beginner-to-advanced workflow, and the main project: build Mama Put Kitchen's website with an AI agent.",
      art: I + "agent-loop.png",
      meta: [["Programme", "Applied AI Engineering"], ["Project", "1 project · 5 steps"], ["Edition", "Cohort 2 · November 2026"]],
    }),

    `<h2 style="margin-top:0">How to use this manual</h2>
    <p>From Week 4 every class day has the same shape: <b>a short introduction</b>, then <b>one main project</b> split into 5 steps. Each step has an <b>Everyone track</b> (enough to pass) and a <b>Stretch challenge</b>. This manual has every step and every prompt, so you can follow along, catch up later or repeat the project at home.</p>
    ${C.box("access", "Accessibility", "<p>Everything said in class is also written here and on the slides. Our sign interpreter is at the front. Stuck? Raise your hand and a helper comes to your desk. Nothing is timed.</p>")}
    ${C.box("key", "This week's story: Mama Put Kitchen gets an AI team", "<p><b>Day 10 (Mon):</b> an AI agent builds the shop's website. <b>Day 11 (Tue):</b> we build an MCP server so any AI app can read the menu and save orders. <b>Day 12 (Fri, online):</b> we hire Tolu as an AI employee with custom skills. It's the same shop as your Day 7 Tolu bot, and the same <code>menu.json</code> all week.</p>")}
    <h2>Contents</h2>
    ${C.toc([["0", "Before you start"], ["1", "From chatbot to coding agent"], ["2", "The 3 tools: Claude Code, Antigravity & Cursor"], ["3", "The pro workflow (beginner → advanced)"], ["4", "Project: Mama Put Kitchen website (Steps 1–5)"], ["5", "Troubleshooting"], ["6", "Check your understanding & homework"], ["7", "Glossary, resources & notes"]])}
    ${C.objectives([
      "Tell autocomplete, chat and an AI agent apart, and explain the agent loop",
      "Say what Claude Code, Antigravity and Cursor are good at, and which are free",
      "Write a clear prompt and a rules file (AGENTS.md)",
      "Plan first, build in small steps, review changes and commit with Git",
      "Build and ship a real website with an AI agent from a client brief",
    ], "Day 10 learning objectives")}
    <div style="break-inside:avoid"><h3>The project at a glance</h3>
    ${C.table(["Step", "Title", "Where", "What you make"], [
      ["<b>1</b>", "Set up the workspace", "Antigravity", "A project folder with AGENTS.md"],
      ["<b>2</b>", "Plan first", "Agent (plan)", "An approved plan"],
      ["<b>3</b>", "Build & preview", "Agent + browser", "Website version 1"],
      ["<b>4</b>", "Improve & fix", "Agent + browser", "2 upgrades and 1 bug fixed"],
      ["<b>5</b>", "Review & ship", "github.com", "Your site in your week-04 PR"],
      ["Bonus", "Same project, new tool", "Cursor / Claude Code", "A comparison of 2 agents"],
    ])}</div>`,

    // ── Part 0
    C.part(0, "Before you start", "What you need today."),
    C.table(["You need", "Check", "If not"], [
      ["A laptop with internet", "You can open google.com", "Pair with a buddy"],
      ["A personal Google account", "You can sign in to Gmail", "Make one at accounts.google.com (school/work accounts may be blocked)"],
      ["Google Antigravity", "antigravity.google/download", "Install it now (Part 2). Or use Cursor Free"],
      ["Chrome or Edge", "To preview your site", "Any modern browser works"],
      ["Your GitHub login", "You can open the class repo", "Ask a helper"],
      ["The day10 starter files", "AGENTS.md, PROJECT-BRIEF.md, menu.json, prompts.md", "Download from the class WhatsApp group"],
    ]),

    // ── Part 1
    C.part(1, "From chatbot to coding agent", "An AI that does not just answer: it reads your files, makes a plan, writes the code and checks it."),
    C.objectives(["Tell autocomplete, chat and an agent apart", "Explain the agent loop: read, plan, act, check", "Say what YOU still do when an agent codes"]),
    `<h3>1.1 Three ways AI helps you code</h3>
    ${C.fig(I + "ai-help-levels.png", "Autocomplete finishes the line you are typing. Chat answers questions and you copy and paste. An agent does the whole task while you plan and review. More power for the AI means more checking for you.")}
    <p>On Day 2 we used <b>chat</b>: we asked Claude for code and pasted it. Today we use <b>agents</b>: the AI works inside our project folder.</p>
    <h3>1.2 What makes it an agent?</h3>
    ${C.cards([
      ["🧠 A model", "The brain (Gemini, Claude, GPT). It thinks and writes."],
      ["🛠️ Tools", "Hands: read files, edit files, run commands, open a browser."],
      ["🔁 A loop", "It keeps going: try, check the result, fix, until the task is done."],
      ["📄 Context", "What it knows right now: your files, your rules file, your messages."],
    ])}
    <h3>1.3 The agent loop</h3>
    ${C.fig(I + "agent-loop.png", "The agent loop: 1 read files and rules, 2 plan the steps, 3 act by editing files and running commands, 4 check by testing and fixing, then repeat. You sit in the middle: you give the goal, approve and review, and you can stop it at any time.", 88)}
    <h3>1.4 You are still the engineer</h3>
    ${C.table(["Your job", "The agent's job"], [
      ["Decide WHAT to build (the brief)", "Type the code fast"],
      ["Give context: files, rules, examples", "Find files and read them"],
      ["Read the plan before you approve it", "Run commands and tests"],
      ["Test in the browser: does it really work?", "Explain code in simple words"],
      ["Understand the code you hand in", "Suggest ideas and fixes"],
      ["Keep secrets out (keys, passwords)", ""],
    ])}
    ${C.box("warn", "Trust, but check", "<p>Agents make mistakes and sound very sure. Accepting everything without reading (sometimes called “vibe coding”) is fine for a toy. For real work you read, test and understand. Employers hire people who can check the AI's work.</p>")}`,

    // ── Part 2
    C.part(2, "The 3 tools: Claude Code, Antigravity & Cursor", "Same idea, different homes and prices. Learn the ideas, not the buttons: buttons change every month."),
    C.objectives(["Name what each tool is good at", "Know which ones are free and which are paid", "Install Antigravity and open a project folder"]),
    C.table(["", "Claude Code", "Google Antigravity", "Cursor"], [
      ["Made by", "Anthropic", "Google", "Anysphere"],
      ["Looks like", "Terminal, VS Code panel, desktop app, web", "Desktop App and an IDE (editor) with an agent panel", "A code editor built on VS Code"],
      ["Free?", "<b>No.</b> Needs a paid Claude plan (Pro and up) or API credit", "<b>Yes.</b> Free plan with a weekly limit", "<b>Yes.</b> Free plan with limited agent requests"],
      ["Plan first", "Shift+Tab → plan mode, or <code>/plan</code>", "Planning → an Implementation Plan you can comment on", "Shift+Tab in the chat box → Plan mode"],
      ["Rules file", "CLAUDE.md (or AGENTS.md)", "AGENTS.md or GEMINI.md", "AGENTS.md or .cursor/rules/*.mdc"],
      ["Best for", "Big, careful tasks", "Free building and browser testing", "Editing with AI beside you"],
    ]),
    C.box("note", "Prices change often", "<p>Checked on 30 November 2026. Always check <b>antigravity.google/pricing</b>, <b>claude.com/pricing</b> and <b>cursor.com/pricing</b> before you pay for anything.</p>"),
    `<h3>2.1 Set up Antigravity (our class tool)</h3>
    <ol>
      <li>Go to <b>antigravity.google/download</b> and download the version for Windows, Mac or Linux.</li>
      <li>Install it and sign in with your <b>personal</b> Google account.</li>
      <li>Make a folder called <code>week-04-site</code> on your Desktop and open it in Antigravity.</li>
      <li>In the agent panel, ask: <i>“What can you do in this folder?”</i></li>
    </ol>
    ${C.cards([
      ["Antigravity IDE", "<p>An editor like VS Code with an <b>agent panel</b> on the right (press <b>Ctrl+L</b>, or <b>Cmd+L</b> on Mac). Best for today.</p>"],
      ["Antigravity App", "<p>A command centre to run and review many agents at once. Try it later.</p>"],
    ])}
    <h3>2.2 A quick tour of Antigravity</h3>
    ${C.table(["Part", "What it does"], [
      ["Files", "Your project's files on the left, like VS Code"],
      ["Agent panel", "Type tasks on the right. Pick the model under the message box"],
      ["Artifacts", "The agent shows its plan, the changes and a walkthrough. You can comment on them"],
      ["Permissions", "Request Review (always ask, safest), Default, Auto, Turbo (no limits: never on an important laptop)"],
      ["Browser", "It can open your site in a built-in browser to test it"],
      ["Quota", "The free plan has a weekly limit. Short, clear prompts save it"],
    ])}
    <h3>2.3 Option 2: Cursor (free plan)</h3>
    <ol><li>Download from <b>cursor.com/download</b>, sign up (free) and open your folder.</li><li>Open the Agent: <b>Cmd+I</b> on Mac (Ctrl+I on Windows).</li><li>Press <b>Shift+Tab</b> in the chat box to switch to Plan mode.</li><li>Cursor reads AGENTS.md automatically.</li></ol>
    <h3>2.4 Option 3: Claude Code (paid plan, facilitator demo)</h3>
    ${C.code(["# Mac / Linux", "$ curl -fsSL https://claude.ai/install.sh | bash", "# Windows PowerShell", "$ irm https://claude.ai/install.ps1 | iex", "", "$ cd week-04-site", "$ claude", "# inside Claude Code:", "/init      makes a CLAUDE.md about your project"], "Terminal")}
    ${C.table(["Type or press", "What it does"], [
      ["<code>claude</code>", "Start Claude Code in the current folder"],
      ["<b>Shift+Tab</b>", "Switch mode: ask before edits → accept edits → plan mode"],
      ["<code>/init</code>", "Write a starter CLAUDE.md about your project"],
      ["<code>/plan add a basket</code>", "Plan only: reads files, changes nothing"],
      ["<b>Esc</b>", "Stop the agent right now"],
      ["<code>/clear</code> · <code>/compact</code>", "Start fresh · shrink a long chat to save context"],
      ["<code>/rewind</code>", "Go back to an earlier point (undo)"],
      ["<code>/mcp</code>", "See connected MCP servers (Day 11)"],
    ])}
    ${C.box("tip", "There's also a VS Code extension", "<p>In VS Code (or Cursor) open Extensions and search “Claude Code”. It still needs a paid Claude plan.</p>")}`,

    // ── Part 3
    C.part(3, "The pro workflow (beginner → advanced)", "Six habits that work in every tool. Today we climb rungs 1 to 4."),
    C.objectives(["Write a clear prompt with a done-when", "Write a rules file (AGENTS.md)", "Plan first, build in small steps, review and commit"]),
    C.fig(I + "workflow-ladder.png", "Six rungs from beginner to advanced: 1 clear prompt, 2 rules file, 3 plan first, 4 small steps with review and Git, 5 tools with MCP (Day 11), 6 skills, sub-agents and AI employees (Day 12)."),
    `<h3>Rung 1 · A clear prompt</h3>
    ${C.cards([
      ["✗ Vague", "<p><code>make me a website for a restaurant</code></p><p>The agent must guess: which food? which colours? which files? It guesses wrong.</p>", "#FFE4DC"],
      ["✓ Clear", "<p><code>Build a one-page site for Mama Put Kitchen using menu.json. Show each dish and its price in ₦. Add + and − buttons and a total. Plain HTML, CSS, JS. Mobile first. Done when: I can double-click index.html and order 2 jollof.</code></p>", "#E3F6EA"],
    ])}
    ${C.box("key", "The formula", "<p><b>Goal + context (files) + details + rules + “Done when…”</b>. The same prompting you learned on Day 2. “Done when” tells the agent when to stop and gives you a test.</p>")}
    <h3>Rung 2 · A rules file the agent always reads</h3>
    <p>A rules file holds instructions for every chat, so you never repeat yourself. Here is the starter <code>AGENTS.md</code>:</p>
    ${C.code(file("AGENTS.md"), "AGENTS.md")}
    ${C.table(["File", "Read by"], [["AGENTS.md", "Antigravity, Cursor, and Claude Code (when there is no CLAUDE.md)"], ["CLAUDE.md", "Claude Code"], ["GEMINI.md", "Antigravity"], [".cursor/rules/*.mdc", "Cursor"]])}
    <h3>Rung 3 · Plan first, then build</h3>
    <ol><li>Ask for a PLAN only: <i>“Make a plan. Don't write code yet.”</i></li><li>Read it. Is anything missing or wrong? Comment on it.</li><li>Approve it, then let the agent build.</li><li>Compare the result with the plan.</li></ol>
    <p>A mistake in the plan costs 10 seconds to fix. The same mistake in 300 lines of code costs an hour.</p>
    <h3>Rung 4 · Small steps, review, commit</h3>
    ${C.cards([
      ["One change at a time", "“Add the basket”, then “add delivery”. Not 10 features in one prompt."],
      ["Read every change", "Look at the diff (green = added, red = removed) before you click Accept."],
      ["Test it yourself", "Open the page. Click every button. Try a phone-size screen."],
      ["Commit when it works", "A Git commit is a save point. Broken later? Go back to it."],
    ])}
    <h3>Safety: the agent can run commands</h3>
    <ul>
      <li>Start in an <b>ask-first</b> mode (Antigravity: Request Review). Approve each command after reading it.</li>
      <li>Open <b>only the project folder</b>, never your whole Desktop or Documents.</li>
      <li><b>Never</b> paste API keys or passwords into the chat. Keys stay in <code>.env</code>.</li>
      <li>Don't understand a command? Ask: <i>“What does this command do?”</i> before you click Run. Commands with <code>rm</code>, <code>del</code>, <code>format</code> or <code>sudo</code> deserve a second look.</li>
    </ul>
    <h3>Save your free quota (and your context)</h3>
    <ul><li><b>New chat per task:</b> long chats get slow and confused, and use more quota.</li><li><b>Point to files:</b> “look at script.js” beats “look at everything”.</li><li><b>Pick the right model:</b> fast models for small edits, strong models for planning.</li><li><b>Know your limits:</b> Antigravity's free quota refreshes weekly; Cursor Free is “limited”.</li></ul>`,

    // ── Part 4
    C.part(4, "Project: Mama Put Kitchen website", "From a client brief to a working website: the agent does the typing, you do the engineering."),
    C.objectives(["Build a real website with an AI agent from a client brief", "Fix bugs by describing what you see", "Review the work and hand it in on GitHub"]),
    `<h3>The client brief</h3>
    ${C.code(file("PROJECT-BRIEF.md"), "PROJECT-BRIEF.md")}
    <h3>The data: menu.json</h3>
    ${C.code(file("menu.json"), "menu.json")}
    <div class="grid2"><div>${C.fig(I + "site-phone-top.png", "One possible version 1 on a phone: header, menu with prices, + and − buttons. Yours will look different, and that's fine.", 80)}</div><div>${C.fig(I + "site-phone-basket.png", "The basket: 2 jollof + 1 chicken + delivery = ₦7,500, and the Order on WhatsApp button.", 80)}</div></div>`,
    C.lab({ num: 1, title: "Set up the workspace", mins: 15, where: "Antigravity",
      goal: "A project folder the agent understands.",
      steps: ["Make a folder <code>week-04-site</code> on your Desktop.", "Copy in <code>AGENTS.md</code>, <code>PROJECT-BRIEF.md</code> and <code>menu.json</code> from the starter files.", "Open Antigravity and open the <code>week-04-site</code> folder.", "Open AGENTS.md and change the “About me” section to describe YOU.", "Set permissions to <b>Request Review</b> (or Default).", "Ask: <i>“Read AGENTS.md and tell me the rules in 3 bullets.”</i>"],
      stretch: ["Add a rule: “Explain every new word you use”.", "Ask the agent which model it is using.", "Open the same folder in Cursor: does it find AGENTS.md?"],
      done: "The agent repeats your rules back to you correctly." }),
    C.lab({ num: 2, title: "Plan first", mins: 20, where: "Agent · plan",
      goal: "An approved plan before any code is written.",
      steps: ["Start a new chat. Choose Planning (or plan mode).", "Paste the Step 2 prompt (below).", "Read the plan: which files? which features?", "Compare it with the brief: is anything missing?", "Ask for one change, e.g. <i>“Also add the WhatsApp number in the footer.”</i>", "Approve the plan when it is right."],
      stretch: ["Ask: “What could go wrong with this plan?”", "Ask the agent to draw the page layout in text.", "Ask it to estimate how many lines of code."],
      done: "Your plan lists index.html, style.css and script.js and covers all 5 must-haves." }),
    `<h3>All the prompts (prompts.md)</h3>${C.code(file("prompts.md"), "prompts.md")}`,
    C.lab({ num: 3, title: "Build & preview", mins: 30, where: "Agent + browser",
      goal: "Website version 1, working in your browser.",
      steps: ["Send the Step 3 prompt.", "Watch the agent work. Approve file changes after a quick look.", "Double-click <code>index.html</code> to open it in Chrome.", "Phone view: right-click → Inspect → phone icon (<b>Ctrl+Shift+M</b>).", "Click + and −. Tick delivery. Is the total right?", "Click “Order on WhatsApp”: is the message correct?"],
      stretch: ["Ask the agent to test the page in its own browser.", "Check the total by hand: 2 × ₦2,500 + ₦1,500 + ₦1,000 = ₦7,500.", "Make a Git commit: “Version 1 works”."],
      done: "Your site opens and shows the menu, and 2 jollof + 1 chicken + delivery = ₦7,500." }),
    `<h3>When something breaks: talk like a tester</h3>
    ${C.cards([
      ["✗ “It's not working. Fix it.”", "The agent must guess what you saw, and may change the wrong thing.", "#FFE4DC"],
      ["✓ Did · saw · expected", "“I ticked delivery, then removed all items. The total shows ₦1,000. It should be ₦0.”", "#E3F6EA"],
    ])}
    <ul><li><b>Paste the error:</b> press F12 → Console, copy the red text into the chat.</li><li><b>Add a screenshot:</b> most agents accept images: drag it into the chat.</li><li><b>Still broken?</b> Undo to your last commit and try a smaller step.</li></ul>`,
    C.lab({ num: 4, title: "Improve & fix", mins: 35, where: "Agent + browser",
      goal: "Two upgrades, one bug fixed, and you can explain the code.",
      steps: ["Send ONE improvement prompt from prompts.md. Test it.", "Send a second improvement. Test it.", "Find a bug (or use the delivery bug) and describe it: did / saw / expected.", "Ask: <i>“Explain script.js to me like I am new to JavaScript.”</i>", "Commit after each change that works."],
      stretch: ["Add the “Today's special” banner.", "Add dark mode or a search box.", "Ask the agent to check colour contrast and button sizes."],
      done: "Two upgrades and one bug fix work, and you can explain what one function in script.js does." }),
    `<h3>Version control while you build</h3>
    ${C.code(["# In the Antigravity or Cursor terminal (or ask the agent to do it)", "$ git init", "$ git add .", "$ git commit -m \"Version 1: menu and basket work\"", "# ...more changes...", "$ git commit -am \"Add today's special banner\"", "# Made a mess? Go back to the last save point:", "$ git restore ."], "Terminal")}
    <p>Or ask the agent: <i>“Commit everything with a short message that says what changed.”</i> Then check what it did with <code>git log</code>.</p>`,
    C.lab({ num: 5, title: "Review & ship", mins: 20, where: "github.com",
      goal: "Your website in your week-04 pull request.",
      steps: ["Send the Step 5 review prompt. Fix anything missing.", "Take a phone-size screenshot of your site.", "Open the class repo → <code>students</code> → your folder → <b>Add file → Upload files</b>.", "Upload <code>index.html</code>, <code>style.css</code>, <code>script.js</code>, <code>AGENTS.md</code> and the screenshot into <code>week-04/day10/</code> (type the folder path in the file name box).", "Choose <b>Create a new branch</b>: <code>week-04/YOUR-ID</code> → Propose changes → Create pull request.", "Check the green tick on your PR."],
      stretch: ["Write <code>week-04/day10/README.md</code>: what you built and 1 thing the agent got wrong.", "Publish the site free with GitHub Pages.", "Ask a classmate to test your site on their phone."],
      done: "Your PR shows the 3 site files, AGENTS.md and a screenshot, with a green tick." }),
    `<h3>Bonus: same project, different agent</h3>
    <p>Copy your <code>week-04-site</code> folder, open the copy in Cursor (free) or Claude Code, and send the same prompts. Fill in this table in your README:</p>
    ${C.table(["Question", "Agent 1: ________", "Agent 2: ________"], [["Did it follow AGENTS.md?", "", ""], ["How good was the plan? (1–5)", "", ""], ["Did version 1 work first time?", "", ""], ["How many bugs did you fix?", "", ""], ["Which one explained code best?", "", ""]])}
    ${C.box("think", "Facilitator reference", "<p>A finished version 1 is in the facilitator's <code>reference/</code> folder (index.html, style.css, script.js). It is shared after the class, so you can compare your agent's work with another solution.</p>")}`,

    // ── Part 5
    C.part(5, "Troubleshooting", "The most common problems today, and the fix."),
    C.table(["Problem", "Fix"], [
      ["Antigravity won't sign in", "Use a personal Gmail. School or work accounts may be blocked."],
      ["The agent ignores AGENTS.md", "Check the file is in the folder you opened (not in a sub-folder) and is called exactly AGENTS.md."],
      ["“Quota reached” / limit message", "Wait for the reset, switch to a smaller model, or use Cursor Free. Keep prompts short."],
      ["The page is blank", "Press F12 → Console. Copy the red error into the chat (did / saw / expected)."],
      ["The menu doesn't show", "Browsers block reading menu.json from a double-clicked file. Ask: “Put the menu data inside script.js so it works without a server.”"],
      ["The agent changed the wrong file", "Reject the change, or <code>git restore .</code> to your last commit. Then give a smaller, clearer task."],
      ["Upload to GitHub: no folder option", "Type <code>week-04/day10/</code> in front of the file name, or drag the files onto the page."],
      ["Red cross on the PR", "Read the bot's comment: usually the files are outside your own student folder."],
    ]),

    // ── Part 6
    C.part(6, "Check your understanding & homework", "Ten quick questions, then the homework."),
    C.check(check),
    C.answers(check),
    `<h3>Homework (hand in before Tuesday's class)</h3>
    ${C.table(["#", "Task", "Hand in"], [
      ["1", "Finish Steps 1–5", "Your week-04 PR, folder week-04/day10"],
      ["2", "<b>A site for a real business:</b> change PROJECT-BRIEF.md and menu.json for a real shop near you, and build it with the agent", "week-04/homework/ (scored /10)"],
      ["3", "Agent taste test: do the Bonus table with 2 agents", "README in week-04/day10"],
      ["4", "Write your own AGENTS.md with the rules YOU want every agent to follow", "Keep it for all your projects"],
    ])}
    <div class="qr">${qr.quiz}<div><b>Day 10 Quiz</b><br>Scan or open <b>${quizUrl}</b>. Play the Warm-up at the start of class and the rest at the end. Nothing is timed.</div></div>`,

    // ── Part 7
    C.part(7, "Glossary, resources & notes", "Words from today, and where to learn more."),
    C.gloss([
      ["AI coding agent", "An AI that reads your files, plans, edits code, runs commands and checks the result."],
      ["Agent loop", "Read → plan → act → check, repeated until the task is done."],
      ["Autocomplete", "The AI finishes the line you are typing."],
      ["Context", "Everything the model can see right now: files, rules, messages."],
      ["Rules file", "A file the agent reads at the start of every chat (AGENTS.md, CLAUDE.md, GEMINI.md)."],
      ["Plan mode", "The agent looks around and makes a plan, but changes nothing."],
      ["Diff", "The list of changes: green lines added, red lines removed."],
      ["Commit", "A save point in Git."],
      ["Artifact", "In Antigravity: something the agent shows you, like a plan or a walkthrough."],
      ["Quota", "How much you can use a free or paid plan in a time period."],
      ["Permission mode", "How much the agent may do without asking you."],
      ["Mobile first", "Design for a phone screen first, then a laptop."],
    ]),
    `<h3>Resources</h3>
    ${C.table(["Link", "What it is"], [
      ["<a href=\"https://antigravity.google/docs\">antigravity.google/docs</a>", "Official Antigravity docs"],
      ["<a href=\"https://code.claude.com/docs/en/overview\">code.claude.com/docs</a>", "Official Claude Code docs"],
      ["<a href=\"https://cursor.com/docs\">cursor.com/docs</a>", "Official Cursor docs"],
      ["<a href=\"https://www.youtube.com/watch?v=3TwbE7gv6qo\">Learn Claude Code in one video</a>", "YouTube (free)"],
      ["<a href=\"https://www.youtube.com/watch?v=sGzMloTFPyU\">Antigravity 2-hour masterclass</a>", "YouTube (free)"],
    ])}
    ${C.box("note", "About the videos", "<p>The videos are free to watch. You don't need any paid course or community mentioned in them: everything for this class is in this manual and the official docs.</p>")}
    <h3>My notes</h3>${C.lines(8)}`,
  ].join("\n").replace(/<h3>Lab (\d) ·/g, "<h3>Step $1 ·");   // Week 4: project steps, not labs
};
