# Test your MCP server WITHOUT an AI: lists its tools and calls them.
#   Local server:   python test_server.py kitchen_server.py
#   Remote server:  python test_server.py http://127.0.0.1:8000/mcp
import asyncio
import sys

from mcp import Client, StdioServerParameters

target = sys.argv[1] if len(sys.argv) > 1 else "kitchen_server.py"
if target.startswith("http"):
    server = target                                                   # remote: just the URL
else:
    server = StdioServerParameters(command=sys.executable, args=[target])  # local: start the file


def show(result):
    for block in result.content:
        print("   ", getattr(block, "text", block).replace("\n", "\n    "))


async def main():
    async with Client(server) as client:
        tools = (await client.list_tools()).tools
        print(f"✅ Connected. The server has {len(tools)} tool(s):")
        for t in tools:
            print(f"  • {t.name}: {(t.description or '').splitlines()[0]}")
        names = [t.name for t in tools]

        print("\n▶ get_menu()")
        show(await client.call_tool("get_menu", {}))

        if "calculate_order" in names:
            print('\n▶ calculate_order({"jollof": 2, "chicken": 1}, delivery=True)')
            show(await client.call_tool("calculate_order", {"items": {"jollof": 2, "chicken": 1}, "delivery": True}))
            print('\n▶ calculate_order({"pizza": 1})   # should give a friendly error')
            show(await client.call_tool("calculate_order", {"items": {"pizza": 1}}))

        if "suggest_meal" in names:
            print("\n▶ suggest_meal(budget=3000)")
            show(await client.call_tool("suggest_meal", {"budget": 3000}))

        resources = (await client.list_resources()).resources
        if resources:
            print(f"\n📄 Resources: {', '.join(str(r.uri) for r in resources)}")
            info = await client.read_resource(str(resources[0].uri))
            for part in info.contents:
                print("   ", getattr(part, "text", "").replace("\n", "\n    "))
        prompts = (await client.list_prompts()).prompts
        if prompts:
            print(f"\n💬 Prompts: {', '.join(p.name for p in prompts)}")


asyncio.run(main())
