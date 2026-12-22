# Build it with AI: prompt cards for the Day 13 project
Every project step can be built **by hand** (the manual), **from the ready-made file** (`workflows/`),
or **with AI** (this file). Building with AI is fast, but YOU are still the builder:
open every node, read it, test it, and fix it.

## Three ways to build with AI
| Way | Where | Cost |
|---|---|---|
| **A · n8n Assistant** | Inside n8n: open the Assistant panel and type the prompt | Uses n8n Assistant credits. The free trial has a small one-time amount, so use it for 1 or 2 steps only |
| **B · Any AI chat → paste** | gemini.google.com, ChatGPT or Claude. Copy the JSON it writes, click the empty n8n canvas and press **Ctrl+V** (Mac: **Cmd+V**) | Free |
| **C · Your coding agent** | Antigravity / Cursor / Claude Code with the `day13` folder open. Then in n8n: **… → Import from File** | Free (Antigravity) |

After ANY AI build, check these 4 things:
1. Every node has no red warning. Pick your **Google Gemini** credential in the chat model node.
2. Every Data table node points at the right table (`enquiries`, `tasks`, `orders`, `bookings`).
3. Run it with a test message and read the **Logs** panel: which tools did the agent call?
4. Compare the system message with `agent-instructions.md`. The AI often leaves rules out.

For way B, start every prompt with this line:
```text
Write an n8n workflow as JSON that I can paste onto the n8n canvas (n8n version 3). Output only the JSON, no explanations.
```

---

## Step 1 · Catering enquiry form (no AI in the workflow)
**A / B prompt**
```text
Build an n8n workflow called "Step 1 · Catering enquiry form" for Mama Put Kitchen, a food shop in Wuse 2, Abuja.
1. Start with an "n8n Form Trigger" (On form submission). Title: "Mama Put Kitchen · Catering enquiry".
   Fields: Name (text, required), Phone (text, required), Event date (date, required),
   Guests (number, required), Message (textarea).
   After submitting, show: "Thank you! Mama Put Kitchen will call you within one day."
2. Then a "Data table" node: insert a row into the data table named "enquiries"
   with the columns name, phone, event_date, guests, message, mapped from the form fields.
```
**C prompt (coding agent)**
```text
Read data-tables.md. Write workflows/my-step1.json: an n8n workflow (n8n version 3, importable with
Import from File) with a Form Trigger and a Data table insert node, as described for Step 1 in prompts.md.
Point the Data table node at the table by NAME ("enquiries"). Then explain each node to me in one line.
```

## Step 2 · Ada, the personal assistant
**A / B prompt**
```text
Build an n8n AI agent workflow called "Step 2 · Ada, personal assistant".
- Trigger: "When chat message received" (Chat Trigger).
- AI Agent node with a Google Gemini Chat Model (model: models/gemini-flash-latest) and Simple Memory (10 messages).
- Tool 1 "Add task": a Data table tool that inserts a row into the table "tasks"
  (columns: task = text, due = YYYY-MM-DD text, done = false). Let the AI fill the values.
- Tool 2 "List tasks": a Data table tool that gets all rows from "tasks".
- System message: You are Ada, the personal assistant of Mama, the owner of Mama Put Kitchen in Wuse 2, Abuja.
  Today is {{ $now.format('cccc d LLLL yyyy') }}. Keep Mama's to-do list: use Add task to remember things and
  List tasks to answer "what do I need to do?" as a short numbered list, soonest first.
  Never say a task is saved unless the tool worked. Short, warm, simple answers.
```

## Step 3 · Tolu, the sales agent
**A / B prompt**
```text
Build an n8n AI agent workflow called "Step 3 · Tolu, sales agent" for Mama Put Kitchen.
- Trigger: Chat Trigger, made publicly available as a Hosted Chat, title "Mama Put Kitchen",
  first message "Hi! I'm Tolu from Mama Put Kitchen. What would you like to eat today?"
- AI Agent with Google Gemini Chat Model (models/gemini-flash-latest), Simple Memory and these tools:
  1. Calculator
  2. "Save order": a Data table tool that inserts a row into "orders"
     (customer, phone, items, total = number, delivery = true/false, status = "new"). Let the AI fill the values.
- System message: paste the "Step 3" block from agent-instructions.md.
  (It has the menu, the prices and the rules: upsell once, read back the total, save ONLY after the customer says yes.)
```
**Make the system message with AI**
```text
Write a system message for an AI sales agent called Tolu for my food shop. Use ONLY this menu: [paste menu.json].
Rules: greet, help choose, suggest one extra item once, use the Calculator tool for the total, add ₦1,000 delivery
within Wuse, read back the order and ask to confirm, only then save it with the "Save order" tool.
Never invent prices. Moi moi is sold out. Under 60 words per reply. Simple English, Pidgin is OK.
```

## Step 4 · Amara, the AI receptionist
**A / B prompt**
```text
Build an n8n AI agent workflow called "Step 4 · Amara, AI receptionist" for Mama Put Kitchen.
- Trigger: Chat Trigger. AI Agent with Google Gemini Chat Model (models/gemini-flash-latest) and Simple Memory.
- Tool "Check bookings": a Data table tool that gets all rows from the table "bookings".
- Tool "Book tasting": a Data table tool that inserts a row into "bookings"
  (name, phone, date as YYYY-MM-DD, time as HH:MM, people = number, event). Let the AI fill the values.
- System message: paste the "Step 4" block from agent-instructions.md.
  (Tastings: Tuesday to Saturday at 11:00, 14:00 or 16:00, one booking per slot. Check first, confirm, then book.)
```
**Test it like a real customer (paste into the chat, one at a time)**
```text
Good morning! What time do you open on Saturday?
I want a tasting for my wedding. Can I come on Saturday at 11?
My name is Bola, 0802-222-2222, 2 people, wedding on 20 December.
```
Then start a NEW chat and ask for the SAME slot: Amara should offer another time.

## Step 5 · Tolu's voice with Vapi
**A / B prompt (the n8n side)**
```text
Build an n8n workflow called "Step 5 · Tools for the voice agent" with two parts.
Part 1: a Webhook node (GET, path "mama-put-menu", respond using a "Respond to Webhook" node) →
a Code node that returns ONE item with: shop, hours, delivery, payment, menu (available items as
"Name: price naira; ..."), sold_out_today. Use this menu: [paste menu.json] →
Respond to Webhook (respond with JSON: the Code node's output).
Part 2: a Webhook (POST, path "mama-put-order", respond with a Respond to Webhook node) →
Data table insert into "orders" (customer, phone, items, total, delivery from the request body, status "phone") →
Respond to Webhook with JSON {"saved": true, "message": "Order saved. The shop will confirm on WhatsApp."}
```
**The Vapi side: write the voice assistant's prompt with AI**
```text
Write a system prompt for a VOICE phone assistant called Tolu for Mama Put Kitchen, a food shop in Wuse 2, Abuja.
It speaks on calls, so: short sentences, one question at a time, prices in words ("two thousand five hundred naira"),
never read more than 4 items. It must call the get_menu tool for any menu, price or opening-hours question.
It repeats the order and total, asks for the caller's name and says the shop will confirm on WhatsApp.
It says it is an AI if asked. Complaints and allergies: apologise, the manager will call back today.
Also write a friendly first message under 25 words.
```

---

## Prompts that help at every step
**Explain a workflow** (paste the JSON: select all nodes, Ctrl+C)
```text
Explain this n8n workflow to a beginner. Go node by node, one sentence each, then tell me what to test.
[paste JSON]
```
**Fix an error** (copy the red error text from the node)
```text
My n8n workflow shows this error in the "[node name]" node: [paste error].
The node is set up like this: [describe or paste JSON]. What does the error mean and how do I fix it? Step by step, simple words.
```
**Improve an agent**
```text
Here is my AI agent's system message: [paste]. In my test, the agent [what it did wrong].
Rewrite the system message so it [what it should do]. Keep everything else the same.
```
