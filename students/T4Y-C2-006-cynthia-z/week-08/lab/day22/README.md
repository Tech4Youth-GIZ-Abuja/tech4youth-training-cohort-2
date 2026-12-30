# Day 22 · Fake News Detective
## Overview

In this lab, I trained a `LogisticRegression` classifier with `TfidfVectorizer` on **8,267 news articles** (labeled `fake` or `real`) to investigate whether high accuracy means a model actually detects *truth*—or just relies on *shortcuts* and *writing style*.

---

## Results Summary

| Experiment | Test Accuracy | What It Showed |
| :--- | :---: | :--- |
| **Baseline** (title + full text) | **96.7%** | Relied heavily on source shortcuts (`reuters`, `getty`, `featured image`, weekdays). |
| **Shortcuts removed** (`SHORTCUTS` regex) | **95.8%** | Shifted to writing style and topic (`spokesman`, `statement` vs. `just`, `like`, `https`). |
| **3 more shortcuts removed** (`https`, `read`, `just`) | **95.5%** | Still high accuracy using remaining style and phrasing clues. |
| **First 200 characters only** | **93.9%** | Can guess from just the headline and opening sentence. |
| **Without shouting titles** (4+ capital letters) | **92.4%** | Imbalanced dataset (3,873 real vs. 906 fake, or 81% real). |

### Shouting Titles (4+ Capital Letters in a Word)

| Label | Calm (`False`) | Shouting (`True`) |
| :--- | :---: | :---: |
| **fake** | 906 | 3,378 |
| **real** | 3,873 | 110 |

---

## Step 5 · Headline Testing

### 5 Made-Up Headlines
* **65% real** · Government announces new budget for road repairs, officials say
* **15% real** · SHOCKING!!! Doctors don't want you to know this one simple trick
* **62% real** · Central bank keeps interest rate unchanged, says inflation easing
* **31% real** · You won't BELIEVE what this celebrity said about the president!!!
* **42% real** · WASHINGTON (Reuters) - Aliens land in the White House garden

### 3 Custom Headlines
* **70% real** · Ministry of Finance confirms all road tolls will be removed permanently, officials say
* **40% real** · BREAKING: UNBELIEVABLE drop in fuel prices leaves drivers STUNNED across the country!!!
* **35% real** · Share this immediately before it gets deleted: new bank policy starts tomorrow morning

![day22_step5_results](day22_step5_results.png)

---

## My Verdict: Why Style ≠ Truth

1. **A calm lie can fool the model:** My completely false headline about the Ministry of Finance removing all road tolls scored **70% real** just because it used polite, formal phrasing (`Ministry`, `confirms`, `officials say`).
2. **True stories can sound dramatic:** Real breaking news or urgent alerts often use emotional or ALL-CAPS words, which causes a style-based model to unfairly flag them as `fake`.
3. **Models don't understand context or time:** This model was trained on US political news from 2015–2017. It cannot verify facts, check sources, or reliably judge modern Nigerian news and WhatsApp messages.

---

## Bonus: Would This Work on Nigerian News?

No—for three reasons:
* **Wrong region & vocabulary:** Trained on US politics (`hillary`, `obama`, `gop`, `senate`), not Nigerian terms, agencies, or Pidgin.
* **Wrong era:** Learned from 2015–2017 articles, nearly a decade old.
* **Wrong platform & style:** Formal US wire-service vs. blog style is very different from how breaking news and viral rumors spread on WhatsApp and X.

### 4-Step Human Fact-Checking Plan
1. **Stop:** Don't forward immediately—strong urgency or emotion is a sign to slow down.
2. **Source:** Check who published it (name, date, official link).
3. **Search:** Verify with trusted news outlets or **Google Fact Check Explorer**.
4. **Picture:** Use **Google Lens** reverse image search to check if photos are old or recycled.