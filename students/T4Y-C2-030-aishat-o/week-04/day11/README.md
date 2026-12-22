# Mama Put Kitchen MCP server

This Python MCP server lets an AI app read the Mama Put Kitchen menu, calculate an order, save a confirmed order, and list saved orders.

## What the server provides

- Tools: `get_menu`, `suggest_meal`, `calculate_order`, `place_order`, and `list_orders`
- Read-only resource: `kitchen://info`
- Ready-made prompt: `daily-report`

## MCP explained to a business owner

MCP is a standard way for an AI app to connect to a business's data and services. An MCP server acts like a helper that offers the app approved tools and information. Mama Put Kitchen's server can show the menu, calculate prices, and share shop details. The AI app can use those tools to answer questions using the business's information. The business should review important actions, such as saving an order, before allowing them.

## Test locally

From the repository root, activate the virtual environment and test the server:

```powershell
.\.venv\Scripts\Activate.ps1
$env:PYTHONIOENCODING = "utf-8"
python .\students\T4Y-C2-030-aishat-o\week-04\day11\test_server.py .\students\T4Y-C2-030-aishat-o\week-04\day11\kitchen_server.py
```

The tester lists the tools, reads the shop information, and checks that 2 jollof rice + 1 chicken + delivery totals ₦7,500.

## Test over HTTP

In the first terminal, start the HTTP server and leave it running:

```powershell
python .\students\T4Y-C2-030-aishat-o\week-04\day11\kitchen_server.py --http
```

In a second terminal, activate the same virtual environment and run:

```powershell
$env:PYTHONIOENCODING = "utf-8"
python .\students\T4Y-C2-030-aishat-o\week-04\day11\test_server.py http://127.0.0.1:8000/mcp
```

Stop the server with Ctrl+C when finished.

## Connect with Antigravity

The local server entry is in `configs/antigravity-local.json`, and an Antigravity user-level MCP configuration was created. Restart Antigravity to load it, then check **Customizations → Installed → MCP Servers** for `mama-put-kitchen`. The connection still needs to be confirmed in the app.

Review each tool call before approving it. `place_order` writes confirmed orders to `orders.json`.

## Example order for homework

`orders.example.json` contains a redacted sample order for learning and demonstration. Real orders are saved in `orders.json`, which is ignored by Git so customer names and phone numbers are not uploaded.
