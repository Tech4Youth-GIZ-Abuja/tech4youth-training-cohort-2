# Tech4Youth Cohort 2: Applied AI Engineering

8 weeks · Monday & Tuesday in class · Friday online.

## Folders
| Folder | What's in it |
|---|---|
| `week-01/` | Day 1 deck (`Day1-Intro-to-Applied-AI.pptx`), Day 2 deck (`Day2-Prompting-and-Builder-Toolkit.pptx`) and Day 3 online deck (`Day3-GitHub-Teamwork-and-Scratch.pptx`), the scripts that build them, and assets. Day 2 assets are in `assets/day2/`: website screenshots (`shots/`, taken with Playwright) and hand-drawn illustrations (`illustrations/`, made with `build-illustrations.js`). Day 3 assets are in `assets/day3/`: Scratch screenshots, illustrations, and Scratch block images (`blocks/`, made with `build-blocks.js`) |
| `week-01/Day1-Training-Manual.pdf`, `Day2-Training-Manual.pdf`, `Day3-Training-Manual.pdf` | Detailed student manuals (built from `week-01/manuals/`) |
| `week-02/` | Day 5 deck (`Day5-How-Apps-Work-and-Python.pptx`, in class), built by `build-day5-deck.js` with the shared `deck-kit.js`. Manual `Day5-Training-Manual.pdf` (built from `week-02/manuals/`). Hand-drawn illustrations in `assets/illustrations/` (made with `assets/build-illustrations.js`, which also draws the Day 7 chatbot illustrations). Starter code for learners in `code/day5` (18 Python lessons + solutions + lab programs, following the Datalumina course order) |
| `week-03/` | Day 7 deck (`Day7-APIs-and-Your-First-AI-Chatbot.pptx`, in class; moved from the Week 2 Day 6 online session), built by `build-day7-deck.js` with its own copy of `deck-kit.js`. Manual `Day7-Training-Manual.pdf` (built from `week-03/manuals/`). Illustrations in `assets/illustrations/`. Starter code in `code/day7` (Gemini, OpenRouter, OpenAI, chatbot) |
| `week-04/` | Days 10–12 decks (`Day10-AI-Coding-Agents.pptx`, `Day11-MCP-Servers.pptx`, `Day12-Skills-and-AI-Employees.pptx`), built by `build-day10/11/12-deck.js` with their own `deck-kit.js`. Manuals `Day10/11/12-Training-Manual.pdf` (built from `week-04/manuals/`). Illustrations drawn by `assets/build-illustrations.js`. Starter code in `code/day10` (website project), `code/day11` (MCP server), `code/day12` (AI employee skills) |
| `tech4youth-training-cohort-2/` | The class GitHub repo (github.com/Tech4Youth-GIZ-Abuja/tech4youth-training-cohort-2) where students hand in work (folder per student, branch + pull request, folder-guard check). Facilitator guide: `INSTRUCTOR-SETUP.md`. Introduced to students on Day 3 |
| `quiz-app/` | **Tech4Youth Quests**: one gamified quiz per class session (Discovery Quest, Day 1 Review, Day 2, 3, 5 and 7 Quizzes) for students' phones + live class dashboard, on Cloudflare |

## Tech4Youth Quests (live on Cloudflare)

| Page | URL | Who sees it |
|---|---|---|
| Student app (home: pick a session) | https://t4y-discovery-quest.clintjeez.workers.dev | Students (phones) |
| Straight into one session | `/?s=discovery`, `/?s=day1`, `/?s=day2`, `/?s=day3`, `/?s=day5`, `/?s=day7` | Students |
| Join screen (QR) for a session | `/join?s=day2` (default: Discovery Quest) | Projector |
| Dashboard | https://t4y-discovery-quest.clintjeez.workers.dev/host | You. Enter the host key (it's in `quiz-app/.dev.vars`) |

The link is permanent and runs on Cloudflare, so your laptop does not need to stay on.

**Stack:** Cloudflare Workers (API in `worker/index.js`) · Workers Static Assets (`public/`: plain HTML/CSS/JS) · Cloudflare D1 (SQLite database `t4y-discovery-quest`, schema in `migrations/`).

### Sessions
- Each class session is one file in `quiz-app/public/quizzes/` (`discovery.js`, `day1.js`, `day2.js`, `day3.js`, `day5.js`, `day7.js`; Day 4 was a practical catch-up day with no quiz; the Day 6 quiz became `day7.js`). To add a new day: copy `day3.js`, change `id`, `order`, `label`, titles and questions, then add a `<script>` line for it in `index.html`, `join.html` and `host.html`, and an `import` in `worker/index.js`.
- Students enter their first name once; the same profile is used for every session. Progress is saved per session.
- On the dashboard, pick the session at the top. The ⚙︎ tab lets you **Open/Close** each session (closed = 🔒 for students who haven't started), shows the join link, and exports or resets **only that session**.
- Database: `attempts` table (one row per student per session). The original `responses` table is kept untouched; migration `0002_sessions.sql` copied its rows in as the `discovery` session.

### Common tasks (run inside `quiz-app/`)
| Task | Command |
|---|---|
| Deploy changes (e.g. edited questions in `public/quizzes/`) | `npm run deploy` |
| Run locally / offline on the classroom Wi-Fi | `npm run dev` → http://localhost:8787 (local database; students use `http://<your-laptop-IP>:8787`) |
| Change the dashboard key | `npx wrangler secret put HOST_KEY` (and update `.dev.vars` for local) |
| Look at raw data | `npx wrangler d1 execute t4y-discovery-quest --remote --command "SELECT session, name, xp, completed FROM attempts"` |
| Add a database change | new file in `migrations/`, then `npm run db:migrate` |

- Individual answers (first names) are only in the dashboard's **⚙︎ tab → Download CSV/JSON**, never on the projected screens.
- **Reset** (⚙︎ tab) copies the chosen session into the `attempts_backup` table before clearing it, so nothing is lost.
- Free Cloudflare plan limits (100k requests/day, 5M D1 reads/day) are far above what a class uses.

## Rebuilding the decks after edits
Edit `week-01/build-day1-deck.js`, `build-day2-deck.js` or `build-day3-deck.js` and run it with Node (needs `pptxgenjs`, `react`, `react-dom`, `react-icons`, `sharp`), or simply edit the `.pptx` in PowerPoint, Keynote or Google Slides.

To redraw a Day 3 illustration or Scratch block image, edit `week-01/assets/day3/build-illustrations.js` or `build-blocks.js` and run it with Node (needs `playwright`, `roughjs` and `scratchblocks`); `annotate-editor.js` redraws the numbered editor screenshot and the Day 3 quiz QR.

To redraw a Day 2 illustration, edit `week-01/assets/day2/build-illustrations.js` and run it with Node (needs `playwright` and `roughjs`). It writes PNGs to an `ill/` folder next to the script; copy them into `illustrations/`.

## Rebuilding the training manuals
Edit `week-01/manuals/day1-manual.js`, `day2-manual.js` or `day3-manual.js` (shared styles and components are in `manual-kit.js`), then run `node week-01/manuals/build-manuals.js` (needs `playwright`, `sharp` and `qrcode`). It writes the three PDFs into `week-01/`. The QR codes in the manuals point to `/?s=day1`, `/?s=day2` and `/?s=day3`.

## Week 2 materials
Day numbers count across the course (they match the organisers' 20-day track): Day 4 (Mon) was a catch-up day for the Week 1 practicals, Day 5 (Tue) was in class. The planned Day 6 (Fri, online) APIs & chatbot session moved to Week 3 as Day 7.

| Rebuild | Command (NODE_PATH = a node_modules with pptxgenjs, react, react-dom, react-icons, sharp, qrcode, playwright, roughjs, @resvg/resvg-js) |
|---|---|
| Deck | `node week-02/build-day5-deck.js` |
| Manuals | `node week-02/manuals/build-manuals.js` (code listings and their outputs are read from `week-02/code/` by running the files with python3, so edit the code there) |
| Illustrations | `node week-02/assets/build-illustrations.js [name]` |

## Week 3 materials
Day 7 (Mon, in class) = APIs, SDKs, OpenAI (demo), Gemini + OpenRouter (hands-on, free), chatbot. Students hand in on a `week-03/<ID>` branch.

| Rebuild | Command (same NODE_PATH as Week 2) |
|---|---|
| Deck | `node week-03/build-day7-deck.js` |
| Manual | `node week-03/manuals/build-manuals.js` (code listings are read from `week-03/code/day7/`) |
| Illustrations | Redraw with `node week-02/assets/build-illustrations.js [name]`, then copy the PNG into `week-03/assets/illustrations/` |

**Before Day 7:** AI model names change often. Test your own keys with `week-03/code/day7/list_models.py` and update the defaults in `.env.example` if a model has gone. Defaults on 2026-11-17: `gemini-flash-latest`, `openrouter/free`, `gpt-6-luna`.

## Week 4 materials
New format from Week 4: each class day = a short introduction + ONE main project in 5 steps (each step scored like a lab). One business runs through the week: Mama Put Kitchen (Wuse 2, Abuja), same `menu.json` in every folder.
- Day 10 (Mon, in class) = AI coding agents: Claude Code (paid, demo), Google Antigravity (free, class tool), Cursor (free plan). Project: the shop website with an agent (AGENTS.md → plan → build → fix → ship).
- Day 11 (Tue, in class) = MCP: host/client/server, tools/resources/prompts, stdio vs Streamable HTTP. Project: `kitchen_server.py` (Python SDK `mcp` 2.x, `MCPServer`), tested with `test_server.py`, connected to Antigravity, then run remotely with `--http`.
- Day 12 (Fri, online) = Agent Skills (SKILL.md, `.agents/skills` / `.claude/skills`) and AI employees. Project: hire Tolu (job description + 3 skills + Day 11 tools + a shift).
Students hand in all three days on one `week-04/<ID>` branch (folders `week-04/day10`, `day11`, `day12`). Quizzes `day10`, `day11`, `day12`; scoring items in `quiz-app/migrations/0006_week4_items.sql`.

| Rebuild | Command (same NODE_PATH as Week 2) |
|---|---|
| Decks | `node week-04/build-day10-deck.js` (and `day11`, `day12`) |
| Manuals | `node week-04/manuals/build-manuals.js [10 11 12]` (code listings are read from `week-04/code/`) |
| Illustrations | `node week-04/assets/build-illustrations.js [name]` (phone screenshots `site-phone-*.png` are taken from `code/day10/reference/`) |

**Before Week 4:** check tool prices and free limits (antigravity.google/pricing, cursor.com/pricing, claude.com/pricing), the Antigravity MCP menu path (agent panel … → MCP Servers), and run `python week-04/code/day11/test_server.py week-04/code/day11/kitchen_server.py` in a venv with `pip install -r week-04/code/day11/requirements.txt`. Facts checked 2026-11-30 (MCP protocol 2026-07-28, `mcp` 2.3.0).
