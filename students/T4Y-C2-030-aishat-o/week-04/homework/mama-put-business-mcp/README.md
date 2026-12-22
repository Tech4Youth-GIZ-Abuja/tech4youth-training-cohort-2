# Mama Put Kitchen business-data MCP homework

This is a separate, read-only MCP server with two tools: `get_menu` and `calculate_order`.

The area is set to Gwarinpa, Abuja as provided by the student. Menu items and prices come from the Day 11 training menu and are sample data only; they have not been verified as current prices for a real Gwarinpa business. Replace them with a real business's publicly confirmed menu before presenting them as factual.

## Test

From the repository root, run:

```powershell
$env:PYTHONIOENCODING = "utf-8"
.\.venv\Scripts\python.exe .\students\T4Y-C2-030-aishat-o\week-04\day11\test_server.py .\students\T4Y-C2-030-aishat-o\week-04\homework\mama-put-business-mcp\business_server.py
```

The tester should list two tools, show the sample menu, and calculate 2 jollof rice + 1 chicken + delivery as ₦7,500. This server does not save customer orders.
