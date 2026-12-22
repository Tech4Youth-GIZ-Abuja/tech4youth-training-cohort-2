# Cyhara Fashion — Customer Care (`tolu_bot.py`)

## Assistant Identity & Scope
- Bot script: `tolu_bot.py` (multi-turn Python customer-care assistant using OpenAI Python SDK / OpenRouter API)
- Languages: English and Nigerian Pidgin support
- Hours of operation: 7:00 AM – 5:00 PM (NGN pricing)

## Guardrails & Grounding Rules
- Preserve conversation history memory across turns while strictly enforcing catalog pricing rules.
- Never invent discounts, delivery promises, or prices not present in the catalog/source files.
- Route complex custom tailoring, sizing exceptions, or disputes to human review rather than guessing.