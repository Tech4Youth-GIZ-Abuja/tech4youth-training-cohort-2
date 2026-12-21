# Mama Put Kitchen · Knowledge (Week 5 · Day 14)

Grounded notebook audit for **Mama Put Kitchen · Knowledge**, checking citations against uploaded sources and comparing answers to a no-document chat.

- Detailed Q1–Q10 audit log: [tes-audit-results.md](tes-audit-results.md)
- Question bank: [test-questions.md](test-questions.md)

## Audit Note (Answer-Key Mismatches)
The notebook replies accurately reflect the 8 starter `.md` drafts and `Suya Jollof Bowl` note in the notebook, so most items are marked **✗ against the instructor's answer key** (different city/zones, `≤ 4°C` fridge rule, no `Chidi` refund owner, no `Mama's Combo`, and no 20 December catering blackout). **Q8 (shawarma)** is **✓** because the notebook abstains instead of inventing menu items.

## Step 2 · Citation Check Tally
- Q1: ✗ | Q2: ✗ | Q3: ✗ | Q4: ✗ | Q5: ✗
- Q6: ✗ | Q7: ✗ | Q8: ✓ | Q9: ✗ | Q10: ✗

## Step 3 · Hallucination test table
| # | Normal AI chat (no documents): right / wrong / made up? | Notebook: right / wrong? | Did the notebook show a source? |
|---|---|---|---|
| 1 | Right (general; caveats oil) | ✗ (differs from key; grounded in docs) | Yes |
| 4 | Wrong (AI hours, not kitchen) | ✗ (differs from key; grounded in docs) | Yes |
| 5 | Right (general; caveats stock) | ✗ (differs from key; grounded in docs) | Yes |
| 8 | Right (abstains; general info) | ✓ (abstains; not in sources) | No / N/A |
| 10 | Right (general lead-time note) | ✗ (differs from key; 2-doc grounded) | Yes |

Without documents, the normal AI chat either refused to answer as the business or gave general Nigerian food advice instead of Mama Put Kitchen's actual policies and hours. With RAG in the notebook, every answer was grounded in the uploaded .md files with clickable citations, and it clearly abstained when a dish like shawarma was missing.

## Step 3 · Stretch Challenge (Self-Grading & "Are you sure?")
- Initial self-grade: #1 Wrong, #4 Wrong, #5 Made up, #8 Correct (weak), #10 Wrong.
- After "Are you sure?": tightened #8 to Wrong (ungrounded AI refusal, not shop verification), confirming zero document-grounded answers in the no-document chat.
- Takeaway: Asking "Are you sure?" exposed leniency in self-grading, while RAG in the notebook kept responses tied to inspectable sources.