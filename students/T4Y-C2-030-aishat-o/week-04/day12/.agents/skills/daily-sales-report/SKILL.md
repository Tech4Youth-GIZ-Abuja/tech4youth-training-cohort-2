---
name: daily-sales-report
description: Writes the end-of-day sales report for Mama Put Kitchen from the saved orders. Use when the manager asks for a sales report, today's sales, money made or the best seller.
---

# Daily sales report

## Steps
1. Run the script to add up the orders. Never do the sums yourself:
   `python .agents/skills/daily-sales-report/scripts/sales_report.py orders.json menu.json`
   (If the MCP server is connected, you may call `list_orders` to read the orders too.)
2. Use ONLY the numbers the script prints.
3. Write the report in this format.
4. Never include customer names or phone numbers in the report.

## Report format
**Mama Put Kitchen · Sales report · (today's date)**
- Orders: …
- Money in: ₦…
- Best seller: …
- Not sold today: …
- One idea to sell more tomorrow: (one sentence, based on the numbers)

Keep it under 120 words. Simple English.
