# Day 13 — Mama Put Kitchen Automation Suite (n8n + Vapi)

## 1. Workflows Finished (Steps 1–5)
All five workflows for **Mama Put Kitchen** were built, fixed, published on n8n Cloud, and verified with screenshots and downloaded `.json` exports in this folder:

* **Step 1 — Catering Enquiry Form:** Form Trigger (`https://cindy7.app.n8n.cloud/form/0176b039-03ef-464c-8e7c-6b4a70dcb47c`) → inserts into `enquiries` data table → sends confirmation via Gmail OAuth2.
* **Step 2 — Ada (Personal To-Do Assistant):** Google Gemini agent with Simple Memory that adds, lists, and marks tasks as `done` in the `tasks` data table.
* **Step 3 — Tolu (Order-Taking Chatbot):** Google Gemini agent that takes food orders, calculates totals, and saves confirmed rows to the `orders` data table.
* **Step 4 — Amara (Receptionist & Booking Agent):** Google Gemini (`models/gemini-3.5-flash-lite`) agent that answers opening-hours questions, checks availability, books tastings, and refuses double-bookings using the `bookings` data table.
* **Step 5 — Voice Tools + Vapi (`Tolu Voice`):** Published `GET /webhook/mama-put-menu` and `POST /webhook/mama-put-order` webhooks connected to the **Tolu Voice** assistant's `get_menu` tool in Vapi.

### Files Included in `week-04/day13/`
* Downloaded workflow JSONs (Steps 1–5, via `… → Download` in n8n)
* Screenshots of the catering form, Ada/Tolu/Amara chats, `enquiries`/`tasks`/`orders`/`bookings` data tables, published Step 5 workflow, and the Vapi call log

---

## 3. Build One with AI — 3 Things the AI Got Wrong & How I Fixed Them
When using the n8n AI assistant to troubleshoot and wire up the workflows, here are three real mistakes/issues that came up and how I fixed them:

1. **Pointed Data Table nodes to missing tables from another project**
   * *What went wrong:* The `Save order` (Tolu), `Check bookings` / `Book tasting` / `Cancel booking` (Amara), and `Insert row` (Step 1) nodes referenced old table IDs that did not exist in my project, causing writes to fail.
   * *How I fixed it:* Created fresh project-local `orders`, `bookings`, and `enquiries` data tables with the exact matching columns and repointed every Data Table node to the new table IDs.

2. **Picked a deprecated / unavailable Gemini model (`gemini-2.5-flash` & `gemini-2.0-flash-lite`)**
   * *What went wrong:* After hitting the 20/day free-tier quota (`429 Too Many Requests`) on `models/gemini-flash-latest`, switching to `gemini-2.5-flash` returned a `404` because Google no longer serves it to new users, and `gemini-2.0-flash-lite` was unavailable on my API key.
   * *How I fixed it:* Listed the models supported by my Gemini API key and switched Amara to `models/gemini-3.5-flash-lite`, then republished and verified it with a live chat test.

3. **Left broken/unused nodes and mismatched webhook methods**
   * *What went wrong:* Step 1 had an invalid, disconnected Gmail node stub (v2.3); Amara still had an unauthenticated Cal.com `MCP Client` node causing execution failures; and Vapi's `get_menu` tool pointed to the `POST` (`mama-put-order`) URL instead of the `GET` (`mama-put-menu`) URL, returning a `404`.
   * *How I fixed it:* Upgraded the Step 1 Gmail node to v2.2 and connected OAuth2 + recipient; removed the unused Cal.com node from Amara; and updated Vapi's `get_menu` tool to the `GET` Production URL for `mama-put-menu`.

---

## 4. Automation vs. AI Agent (For a Business Owner)
An automation follows a strict, step-by-step recipe where the same trigger always produces the exact same action, like saving a catering form straight into a spreadsheet and sending a confirmation email. An AI agent, on the other hand, can read what a customer actually says in plain language, decide which tool to use, and adapt its reply on the fly. For example, an automation just records an order you already typed into a form, while an AI agent like Tolu or Amara can chat with a customer, check if a Saturday 11:00 slot is free, refuse a double-booking, and calculate a total price. Use automations for predictable, repetitive tasks that never change, and use AI agents for customer conversations where people ask unpredictable questions. Combining both gives your business reliable record-keeping behind the scenes and a helpful, 24/7 digital receptionist up front.

---

## Security Check
* No API keys, OAuth tokens, or `.env` secrets are included in screenshots, JSON exports, or this README.