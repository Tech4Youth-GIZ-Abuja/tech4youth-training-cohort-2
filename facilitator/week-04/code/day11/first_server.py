# Project step 2 · Your first MCP server: 1 tool, about 15 lines.
# Run the tester:  python test_server.py first_server.py
import json
from pathlib import Path

from mcp.server import MCPServer

HERE = Path(__file__).parent          # the folder this file is in
mcp = MCPServer("mama-put-kitchen")   # the server's name


@mcp.tool()
def get_menu() -> str:
    """Get today's menu at Mama Put Kitchen, with prices in naira."""
    data = json.loads((HERE / "menu.json").read_text(encoding="utf-8"))
    lines = [f"{item['name']}: ₦{item['price']:,}" for item in data["menu"]]
    return "\n".join(lines)


if __name__ == "__main__":
    mcp.run(transport="stdio")       # stdio = a LOCAL server on your laptop
