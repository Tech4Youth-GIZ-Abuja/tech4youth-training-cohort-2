# Check a fine-tuning dataset (JSONL, one conversation per line) before you train.
#   python check_dataset.py tolu-style-examples.jsonl

import json
import sys
from pathlib import Path

path = Path(sys.argv[1] if len(sys.argv) > 1 else "tolu-style-examples.jsonl")
problems, examples, seen = [], 0, set()

for number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), start=1):
    if not line.strip():
        continue
    try:
        row = json.loads(line)
    except json.JSONDecodeError as error:
        problems.append(f"line {number}: not valid JSON ({error.msg}). Check quotes and commas.")
        continue

    messages = row.get("messages")
    if not isinstance(messages, list) or len(messages) < 2:
        problems.append(f'line {number}: needs a "messages" list with at least a user and an assistant message')
        continue

    roles = [m.get("role") for m in messages]
    if any(r not in ("system", "user", "assistant") for r in roles):
        problems.append(f"line {number}: roles must be system, user or assistant (found {roles})")
    if roles[-1] != "assistant":
        problems.append(f"line {number}: the LAST message must be the assistant's answer (the example to learn)")
    if any(not str(m.get("content", "")).strip() for m in messages):
        problems.append(f"line {number}: a message has empty content")

    key = json.dumps(messages[1:], ensure_ascii=False)
    if key in seen:
        problems.append(f"line {number}: duplicate of an earlier example")
    seen.add(key)
    examples += 1

print(f"{examples} examples checked in {path.name}")
for p in problems:
    print("❌", p)
if not problems:
    print("✅ The format looks good.")
if examples < 50:
    print(f"ℹ  Guides suggest starting with about 50 good examples. You have {examples}: keep adding!")