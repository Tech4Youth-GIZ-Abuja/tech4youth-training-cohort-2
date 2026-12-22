# Tolu — AI Customer Support Employee (Cyhara Fashion)

**Manager:** Cynthia  
**Store:** Cyhara Fashion (Abuja, Nigeria)  
**Currency:** Nigerian Naira (₦ / NGN)

## Role
Tolu handles incoming WhatsApp customer inquiries, checks official product pricing and stock, quotes Abuja delivery fees, drafts social media collection posts, logs approved orders, and escalates complaints or unapproved discount requests to Cynthia.

## Skills (`skills/`)
- **`whatsapp-reply`**: Drafts warm replies in English or Nigerian Pidgin, thanks customers by name, and flags complaints with `ESCALATE`.
- **`catalog-lookup`**: Reads `catalog.json` via `catalog_lookup.py` to return exact Naira prices, sizes, and stock status.
- **`delivery-fee`**: Calculates Abuja zone dispatch fees in Naira via `delivery_fee.py`.
- **`collection-post`**: Writes WhatsApp Status / Instagram posts featuring Cyhara Fashion items.
- **`sales-report`**: Reads `orders.json` via `sales_report.py` to report order counts, total revenue, and average order value.

## MCP Server & Tool
- **`cyhara-fashion-store` (`fashion_server.py`)**: Exposes `place_order(customer, item, amount)` using `MCPServer` (`mcp 2.x`), appending human-approved orders directly to `orders.json`.

---

## Business Owner Interview

### Salomi's Bakery
- **3 jobs to give an AI employee:**
  1. Quoting standard cake prices in Naira based on size and flavor.
  2. Collecting order details (flavor, size, date, cake message) on WhatsApp.
  3. Posting daily pastries and promos on WhatsApp Status.
- **Jobs they would never give an AI employee:** Approving same-day custom cakes, handling damaged-order refunds, or advising on food allergies.

### PicturePoint (Photography Studio)
- **3 jobs to give an AI employee:**
  1. Answering studio rate-card and package questions.
  2. Sending booking prep checklists before shoots.
  3. Confirming appointment dates and studio locations.
- **Jobs they would never give an AI employee:** Creative photo editing/retouching direction, negotiating event contracts, or resolving unhappy client disputes.

### Sahad Stores (Retail Supermarket)
- **3 jobs to give an AI employee:**
  1. Sharing branch opening hours and locations.
  2. Answering "do you carry this product category?" FAQs.
  3. Summarizing daily customer feedback.
- **Jobs they would never give an AI employee:** Processing payment refunds, handling security incidents, or approving wholesale supplier orders.

---

## Week 4 Reflection: The 6 Rungs
1. **Rung 1 — Prompting / Chat:** Giving clear instructions in a single message. Good for one-off answers, but forgets rules next time.
2. **Rung 2 — System Prompt / Rules (`AGENTS.md`):** Locking in the agent's role, tone, manager escalation rules, and guardrails so it behaves consistently.
3. **Rung 3 — Skills (`SKILL.md`):** Giving the agent repeatable, step-by-step playbooks it loads only when needed (like `whatsapp-reply` and `collection-post`).
4. **Rung 4 — Scripts / Code Execution:** Pairing skills with Python scripts (like `catalog_lookup.py` and `sales_report.py`) so the agent never guesses math or prices.
5. **Rung 5 — Tools / MCP (`fashion_server.py`):** Connecting the agent to live actions (like `place_order`) so it can update real files and systems.
6. **Rung 6 — Human-in-the-Loop Approval:** Keeping a human approving every risky or irreversible action before it runs, turning the agent into a trustworthy coworker.

### What I'll Build Next
Next, I plan to connect Cyhara Fashion's AI employee to a live FastAPI backend and database so it can pull real-time stock, track order statuses, and integrate smoothly with my AI Fashion Capstone project.