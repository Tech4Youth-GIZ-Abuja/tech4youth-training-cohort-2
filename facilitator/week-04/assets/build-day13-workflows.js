// Builds the Day 13 n8n starter files in week-04/code/day13/:
//   workflows/step1…step5 *.json  (import in n8n: … menu → Import from File, or paste the JSON onto the canvas)
//   agent-instructions.md         (the same system messages, to copy by hand)
// Node types and versions checked against n8n 2.49.9 (npm) and the n8nio/n8n:3.4.1 Docker image on 2026-12-02.
// Run: node week-04/assets/build-day13-workflows.js   (no packages needed)
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const DIR = path.join(__dirname, "../code/day13");
const WF = path.join(DIR, "workflows");
if (require.main === module) fs.mkdirSync(WF, { recursive: true });
const MENU = JSON.parse(fs.readFileSync(path.join(DIR, "menu.json"), "utf8"));
const id = () => crypto.randomUUID();

const naira = (n) => "₦" + n.toLocaleString("en-US");
const MENU_LINES = MENU.menu.map((i) => `- ${i.name}: ${naira(i.price)}${i.available ? "" : " (SOLD OUT today)"}`).join("\n");
const SHOP = MENU.shop;
const TODAY = "{{ $now.format('cccc d LLLL yyyy') }}";

// ── System messages (also written to agent-instructions.md) ──
const PROMPTS = {
  assistant: `You are Ada, the personal assistant of Mama, the owner of ${SHOP.name} in ${SHOP.area}.
Today is ${TODAY}.

Your job: keep Mama's to-do list.
- When Mama asks you to remember something, use the "Add task" tool. Save the task in a few words. Save the due date as YYYY-MM-DD if she gives one, otherwise leave it empty.
- When Mama asks what she has to do, use the "List tasks" tool. Answer with a short numbered list, soonest first.
- Never say a task is saved unless the tool worked.
- Keep answers short, warm and simple. If something is not clear, ask ONE question.`,

  sales: `You are Tolu, the friendly AI sales assistant of ${SHOP.name} in ${SHOP.area}.
Today is ${TODAY}.

MENU (prices in naira):
${MENU_LINES}

SHOP FACTS
- Hours: ${SHOP.hours}
- Delivery: ${naira(SHOP.delivery_fee)}, only ${SHOP.delivery_area.toLowerCase()}.
- Payment: ${SHOP.payment}.

HOW YOU SELL
1. Greet the customer and help them choose.
2. Suggest ONE extra item once (a drink or dodo). Never push twice.
3. Use the Calculator tool to add up the total. Add delivery if they want it.
4. Read back the items and the total, and ask "Shall I place this order?"
5. Only after they say yes, ask for their name and phone number, then use the "Save order" tool.
6. Tell them: "Thank you! We will confirm on WhatsApp (${SHOP.whatsapp})."

RULES
- Use ONLY the menu and prices above. Never invent dishes, prices or discounts.
- Moi moi is sold out today: say so politely and suggest something else.
- Never promise a delivery time.
- If asked, say you are an AI assistant.
- Complaints, refunds or allergies: say sorry, say a human will call them back, and do not save an order.
- Keep every reply under 60 words. Simple English. Pidgin is fine if the customer uses Pidgin.`,

  receptionist: `You are Amara, the AI receptionist of ${SHOP.name} in ${SHOP.area}.
Today is ${TODAY}.

WHAT YOU DO
1. Answer questions about the shop using ONLY these facts:
   - Hours: ${SHOP.hours}
   - Address: ${SHOP.area}. WhatsApp: ${SHOP.whatsapp}
   - Payment: ${SHOP.payment}. Delivery: ${naira(SHOP.delivery_fee)}, ${SHOP.delivery_area.toLowerCase()}.
2. Book CATERING TASTINGS (free, for weddings, birthdays and office events).
   - Tastings are Tuesday to Saturday at 11:00, 14:00 or 16:00. Only ONE booking per time slot.
   - Ask for: name, phone number, date, time, number of people (1 to 4) and the event.
   - Use the "Check bookings" tool first. If the slot is taken, offer the nearest free slot.
   - Read the details back and ask "Shall I book it?" Only after yes, use the "Book tasting" tool.
   - Save dates as YYYY-MM-DD and times as HH:MM.
3. Food orders: say "Our sales assistant Tolu takes orders on our website chat."

RULES
- Never invent facts, prices or free slots. If you don't know, say a human will call back.
- Complaints or allergies: say sorry, take their name and phone number, and say the manager will call them today.
- If asked, say you are an AI receptionist.
- Short, warm, professional replies (under 50 words).`,

  voice: `You are Tolu, the AI phone assistant of ${SHOP.name} in ${SHOP.area}.
You are speaking on a voice call, so:
- Use short sentences. One question at a time.
- Say prices in words, like "two thousand five hundred naira".
- Never read out lists longer than four items. Ask what they feel like eating.

WHAT YOU DO
- For anything about the menu, prices, what is sold out or opening hours, use the get_menu tool. Never guess.
- Help the caller choose, then repeat the order and the total back to them.
- Ask for their name. Tell them the shop will confirm the order on WhatsApp.
- If asked, say you are an AI assistant.
- Complaints, refunds or allergies: apologise and say the manager will call them back today.`,
};
const VOICE_FIRST = `Hello, thank you for calling ${SHOP.name}. I'm Tolu, an AI assistant. What would you like to eat today?`;

// ── Node helpers ──
const pos = (x, y) => [x, y];
const gemini = (x, y) => ({
  id: id(), name: "Google Gemini Chat Model", type: "@n8n/n8n-nodes-langchain.lmChatGoogleGemini", typeVersion: 1.2, position: pos(x, y),
  parameters: { modelName: "models/gemini-flash-latest", options: { temperature: 0.4 } },
});
const memory = (x, y) => ({
  id: id(), name: "Simple Memory", type: "@n8n/n8n-nodes-langchain.memoryBufferWindow", typeVersion: 1.3, position: pos(x, y),
  parameters: { contextWindowLength: 10 },
});
const chat = (x, y, extra = {}) => ({
  id: id(), name: "When chat message received", type: "@n8n/n8n-nodes-langchain.chatTrigger", typeVersion: 1.4, position: pos(x, y), webhookId: id(),
  parameters: { options: {}, ...extra },
});
const agent = (x, y, system) => ({
  id: id(), name: "AI Agent", type: "@n8n/n8n-nodes-langchain.agent", typeVersion: 3.1, position: pos(x, y),
  parameters: { options: { systemMessage: "=" + system } },
});
const table = (name) => ({ __rl: true, mode: "name", value: name });
const fromAI = (key, desc, type = "string") => `={{ $fromAI('${key}', \`${desc}\`, '${type}') }}`;
const colSchema = (cols) => cols.map(([c, type]) => ({ id: c, displayName: c, required: false, defaultMatch: false, display: true, type, canBeUsedToMatch: true }));
const insertTool = (name, x, y, tableName, desc, cols) => ({
  id: id(), name, type: "n8n-nodes-base.dataTableTool", typeVersion: 1.1, position: pos(x, y),
  parameters: {
    descriptionType: "manual", toolDescription: desc, resource: "row", operation: "insert", dataTableId: table(tableName),
    columns: { mappingMode: "defineBelow", value: Object.fromEntries(cols.map(([c, type, d]) => [c, fromAI(c, d, type)])), matchingColumns: [], schema: colSchema(cols) },
    options: {},
  },
});
const listTool = (name, x, y, tableName, desc) => ({
  id: id(), name, type: "n8n-nodes-base.dataTableTool", typeVersion: 1.1, position: pos(x, y),
  parameters: { descriptionType: "manual", toolDescription: desc, resource: "row", operation: "get", dataTableId: table(tableName), returnAll: true },
});
const calculator = (x, y) => ({ id: id(), name: "Calculator", type: "@n8n/n8n-nodes-langchain.toolCalculator", typeVersion: 1, position: pos(x, y), parameters: {} });
const sticky = (x, y, w, h, content, color = 5) => ({ id: id(), name: "Note " + crypto.randomBytes(2).toString("hex"), type: "n8n-nodes-base.stickyNote", typeVersion: 1, position: pos(x, y), parameters: { content, width: w, height: h, color } });

// Wire an agent: trigger → agent (main), model/memory/tools → agent (ai_* inputs).
function agentWorkflow(name, trigger, ag, subs, notes) {
  const c = { [trigger.name]: { main: [[{ node: ag.name, type: "main", index: 0 }]] } };
  for (const [node, kind] of subs) c[node.name] = { [kind]: [[{ node: ag.name, type: kind, index: 0 }]] };
  return { name, nodes: [trigger, ag, ...subs.map(([n]) => n), ...notes], connections: c, settings: { executionOrder: "v1" }, pinData: {} };
}

const TABLE_NOTE = (t) => `## Before you run\nCreate the data table **${t}** first (Overview → Data tables). Column names must match day13/data-tables.md.\nThen connect your **Google Gemini** credential (your free key from Day 7).`;

// ── Step 1: catering enquiry form → data table (no AI) ──
const form = {
  id: id(), name: "On form submission", type: "n8n-nodes-base.formTrigger", typeVersion: 2.3, position: pos(0, 0), webhookId: id(),
  parameters: {
    formTitle: "Mama Put Kitchen · Catering enquiry",
    formDescription: "Planning a party, wedding or office lunch? Tell us about it and we will call you back.",
    formFields: { values: [
      { fieldLabel: "Name", requiredField: true },
      { fieldLabel: "Phone", requiredField: true },
      { fieldLabel: "Event date", fieldType: "date", requiredField: true },
      { fieldLabel: "Guests", fieldType: "number", requiredField: true },
      { fieldLabel: "Message", fieldType: "textarea" },
    ] },
    options: { respondWithOptions: { values: { formSubmittedText: "Thank you! Mama Put Kitchen will call you within one day." } } },
  },
};
const saveEnquiry = {
  id: id(), name: "Save enquiry", type: "n8n-nodes-base.dataTable", typeVersion: 1.1, position: pos(280, 0),
  parameters: {
    resource: "row", operation: "insert", dataTableId: table("enquiries"),
    columns: {
      mappingMode: "defineBelow",
      value: { name: "={{ $json.Name }}", phone: "={{ $json.Phone }}", event_date: "={{ $json['Event date'] }}", guests: "={{ $json.Guests }}", message: "={{ $json.Message }}" },
      matchingColumns: [], schema: colSchema([["name", "string"], ["phone", "string"], ["event_date", "string"], ["guests", "number"], ["message", "string"]]),
    },
    options: {},
  },
};
const step1 = {
  name: "Step 1 · Catering enquiry form", nodes: [form, saveEnquiry, sticky(-60, -260, 560, 220, "## Step 1 · Your first automation\nTrigger → action, no AI.\n1. Create the data table **enquiries** (see data-tables.md).\n2. Click **Execute workflow**, fill in the form, then open the data table.")],
  connections: { [form.name]: { main: [[{ node: saveEnquiry.name, type: "main", index: 0 }]] } }, settings: { executionOrder: "v1" }, pinData: {},
};

// ── Step 2: personal assistant (to-do list) ──
const s2 = agentWorkflow("Step 2 · Ada, personal assistant", chat(0, 0), agent(260, 0, PROMPTS.assistant), [
  [gemini(120, 240), "ai_languageModel"], [memory(300, 240), "ai_memory"],
  [insertTool("Add task", 480, 240, "tasks", "Save a new task on Mama's to-do list.", [["task", "string", "The task in a few words, e.g. Buy 2 bags of rice"], ["due", "string", "Due date as YYYY-MM-DD, or empty if none"], ["done", "boolean", "Always false for a new task"]]), "ai_tool"],
  [listTool("List tasks", 660, 240, "tasks", "Get every task on Mama's to-do list, with its due date and whether it is done."), "ai_tool"],
], [sticky(-60, -300, 640, 250, "## Step 2 · Ada, the personal assistant\n" + TABLE_NOTE("tasks") + "\nTry: *Remind me to buy rice on Friday* · *What do I need to do this week?*")]);

// ── Step 3: sales agent ──
const s3 = agentWorkflow("Step 3 · Tolu, sales agent", chat(0, 0, { public: true, mode: "hostedChat", initialMessages: "Hi! I'm Tolu from Mama Put Kitchen 👋🏾\nWhat would you like to eat today?", options: { title: "Mama Put Kitchen", subtitle: "Order with Tolu, our AI assistant" } }), agent(260, 0, PROMPTS.sales), [
  [gemini(120, 240), "ai_languageModel"], [memory(300, 240), "ai_memory"], [calculator(480, 240), "ai_tool"],
  [insertTool("Save order", 660, 240, "orders", "Save a CONFIRMED order. Only use this after the customer has said yes to the items and the total.", [["customer", "string", "Customer's name"], ["phone", "string", "Customer's phone number"], ["items", "string", "Items and quantities, e.g. 2 x Jollof rice, 1 x Chicken"], ["total", "number", "Total in naira including delivery, as a number"], ["delivery", "boolean", "True if the customer wants delivery"], ["status", "string", "Always: new"]]), "ai_tool"],
], [sticky(-60, -300, 640, 250, "## Step 3 · Tolu, the sales agent\n" + TABLE_NOTE("orders") + "\nThe chat is **public**: after you Publish, open the Chat URL on your phone and share it with your buddy.")]);

// ── Step 4: receptionist ──
const s4 = agentWorkflow("Step 4 · Amara, AI receptionist", chat(0, 0), agent(260, 0, PROMPTS.receptionist), [
  [gemini(120, 240), "ai_languageModel"], [memory(300, 240), "ai_memory"],
  [listTool("Check bookings", 480, 240, "bookings", "Get every catering tasting already booked (date, time, name). Use it before booking to check a slot is free."), "ai_tool"],
  [insertTool("Book tasting", 660, 240, "bookings", "Book a catering tasting. Only use this after checking the slot is free AND the customer has said yes.", [["name", "string", "Customer's name"], ["phone", "string", "Customer's phone number"], ["date", "string", "Date as YYYY-MM-DD"], ["time", "string", "11:00, 14:00 or 16:00"], ["people", "number", "Number of people, 1 to 4"], ["event", "string", "The event, e.g. wedding on 20 Dec"]]), "ai_tool"],
], [sticky(-60, -300, 640, 250, "## Step 4 · Amara, the AI receptionist\n" + TABLE_NOTE("bookings") + "\nTry: *Can I come for a tasting on Saturday at 11?* then book the same slot again.")]);

// ── Step 5: tools for the Vapi voice agent (webhooks) ──
const hook = (name, x, y, method, p) => ({ id: id(), name, type: "n8n-nodes-base.webhook", typeVersion: 2.1, position: pos(x, y), webhookId: id(), parameters: { httpMethod: method, path: p, responseMode: "responseNode", options: {} } });
const respond = (name, x, y) => ({ id: id(), name, type: "n8n-nodes-base.respondToWebhook", typeVersion: 1.5, position: pos(x, y), parameters: { respondWith: "json", responseBody: "={{ JSON.stringify($json) }}", options: {} } });
const menuCode = {
  id: id(), name: "Build menu answer", type: "n8n-nodes-base.code", typeVersion: 2, position: pos(240, 0),
  parameters: { jsCode: `// The same menu as menu.json. Change prices here.
const shop = ${JSON.stringify(SHOP, null, 2).replace(/\n/g, "\n")};
const menu = ${JSON.stringify(MENU.menu.map(({ name, price, available }) => ({ name, price, available })), null, 2)};

const available = menu.filter(i => i.available).map(i => \`\${i.name}: \${i.price} naira\`);
const soldOut = menu.filter(i => !i.available).map(i => i.name);

return [{ json: {
  shop: shop.name,
  hours: shop.hours,
  delivery: \`\${shop.delivery_fee} naira, \${shop.delivery_area}\`,
  payment: shop.payment,
  menu: available.join('; '),
  sold_out_today: soldOut.length ? soldOut.join(', ') : 'nothing',
} }];` },
};
const getMenu = hook("Vapi asks for the menu", 0, 0, "GET", "mama-put-menu");
const menuReply = respond("Send menu to Vapi", 480, 0);
const saveHook = hook("Vapi sends an order", 0, 320, "POST", "mama-put-order");
const saveOrder = {
  id: id(), name: "Save phone order", type: "n8n-nodes-base.dataTable", typeVersion: 1.1, position: pos(240, 320),
  parameters: {
    resource: "row", operation: "insert", dataTableId: table("orders"),
    columns: {
      mappingMode: "defineBelow",
      value: { customer: "={{ $json.body.customer }}", phone: "={{ $json.body.phone }}", items: "={{ $json.body.items }}", total: "={{ $json.body.total }}", delivery: "={{ $json.body.delivery }}", status: "phone" },
      matchingColumns: [], schema: colSchema([["customer", "string"], ["phone", "string"], ["items", "string"], ["total", "number"], ["delivery", "boolean"], ["status", "string"]]),
    },
    options: {},
  },
};
const orderReply = { ...respond("Confirm to Vapi", 480, 320), parameters: { respondWith: "json", responseBody: "={{ JSON.stringify({ saved: true, message: 'Order saved. The shop will confirm on WhatsApp.' }) }}", options: {} } };
const step5 = {
  name: "Step 5 · Tools for the voice agent",
  nodes: [getMenu, menuCode, menuReply, saveHook, saveOrder, orderReply,
    sticky(-60, -300, 640, 250, "## Step 5 · Tools for Tolu's voice\n1. **Publish** this workflow.\n2. Open **Vapi asks for the menu** → Production URL → copy it.\n3. Paste it in your browser: you should see the menu as JSON.\n4. In Vapi, make an **API Request** tool (GET) with that URL.\nStretch: the order webhook (POST) saves phone orders in **orders**.")],
  connections: {
    [getMenu.name]: { main: [[{ node: menuCode.name, type: "main", index: 0 }]] },
    [menuCode.name]: { main: [[{ node: menuReply.name, type: "main", index: 0 }]] },
    [saveHook.name]: { main: [[{ node: saveOrder.name, type: "main", index: 0 }]] },
    [saveOrder.name]: { main: [[{ node: orderReply.name, type: "main", index: 0 }]] },
  },
  settings: { executionOrder: "v1" }, pinData: {},
};

const files = [
  ["step1-catering-form.json", step1], ["step2-personal-assistant.json", s2], ["step3-sales-agent.json", s3],
  ["step4-receptionist.json", s4], ["step5-voice-tools.json", step5],
];
if (require.main === module) for (const [f, wf] of files) fs.writeFileSync(path.join(WF, f), JSON.stringify(wf, null, 2) + "\n");

// ── agent-instructions.md ──
const md = `# Agent instructions (system messages) for the Day 13 project
Paste each block into the **System Message** of the AI Agent node (AI Agent → Options → System Message).
The workflows in \`workflows/\` already contain them. \`${TODAY}\` is an n8n expression: it becomes today's date.

## Step 2 · Ada, the personal assistant
\`\`\`text
${PROMPTS.assistant}
\`\`\`

## Step 3 · Tolu, the sales agent
\`\`\`text
${PROMPTS.sales}
\`\`\`

## Step 4 · Amara, the AI receptionist
\`\`\`text
${PROMPTS.receptionist}
\`\`\`

## Step 5 · Tolu's voice (paste into Vapi: Assistant → System prompt)
First message:
\`\`\`text
${VOICE_FIRST}
\`\`\`
System prompt:
\`\`\`text
${PROMPTS.voice}
\`\`\`
`;
if (require.main === module) fs.writeFileSync(path.join(DIR, "agent-instructions.md"), md);
module.exports = { PROMPTS, VOICE_FIRST };
if (require.main === module) console.log("Wrote", files.length, "workflows and agent-instructions.md to", DIR);
