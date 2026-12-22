# Day 12 project: Hire Tolu

Tolu is a practice AI sales and customer-care assistant for Mama Put Kitchen.
This project uses the Day 11 MCP server, a sample menu, and three skills:

- `whatsapp-reply` drafts short customer replies and asks the customer to confirm before saving an order.
- `daily-sales-report` runs a Python script to calculate sales from the sample orders.
- `menu-post` drafts social posts using the menu and the brand voice.

The `.agents/mcp_config.json` file connects this workspace to the Day 11 `mama-put-kitchen` server. Its tools include `get_menu`, `calculate_order`, `place_order`, and `list_orders`. `list_orders` reads live Day 11 orders, so Tolu is instructed not to call it during this sample shift. Review tool calls before approving them. Do not approve `place_order` for the training example; it writes to the Day 11 orders file.

## Important demo data notes

- `orders.json` contains synthetic sample records with customer contact details redacted. Do not replace these with real customer records in public homework.
- The WhatsApp number in `menu.json` is a placeholder (`0800-000-0000`). Do not publish it; ask the shop manager for a verified number first.
- Menu prices and shop details are course training data. Confirm them with the business before using them with real customers.

## Check the sales-report skill

From the repository root, run:

```powershell
.\.venv\Scripts\python.exe .\students\T4Y-C2-030-aishat-o\week-04\day12\.agents\skills\daily-sales-report\scripts\sales_report.py .\students\T4Y-C2-030-aishat-o\week-04\day12\orders.json .\students\T4Y-C2-030-aishat-o\week-04\day12\menu.json
```

The original four records total ₦29,800, including ₦3,000 delivery. This folder adds a fifth synthetic order (2 jollof and 1 chicken, delivery), so the final report should show 5 orders and ₦37,300 in sales, including ₦4,000 delivery.

## Try a safe practice shift

In Antigravity, open this `day12` folder and ask Tolu to:

1. `start shift`
2. Draft a reply to the Chidi and Halima examples in the Day 12 manual.
3. Calculate Halima's example order: 2 jollof, 2 dodo, with delivery.
4. Draft a daily sales report from the sample files.
5. Draft menu posts, but do not publish them until the WhatsApp number is verified.
6. Summarize the shift in five bullets.

This practice shift uses only the sanitized local sample orders and does not place an order or read live orders. Capture a screenshot of Tolu's summary for the Day 12 submission.
