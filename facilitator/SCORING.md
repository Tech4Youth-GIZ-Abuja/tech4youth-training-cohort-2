# Scoring system: Applied AI Engineering, Cohort 2

Every student gets one overall score out of 100% at the end of the 8 weeks. It is made of four parts.

| Part | Weight | How it's scored | Who enters it |
|---|---|---|---|
| 🧪 Labs | **35%** | One score per class day: how many of that day's labs work | Facilitator, on the dashboard |
| 📬 Assignments | **30%** | Each homework out of 10, using the rubric below | Facilitator, on the dashboard |
| 🏁 Final project | **20%** | Out of 20 at the Week 8 demo, using the rubric below | Facilitator, on the dashboard |
| 🎯 Quizzes | **15%** | Automatic: % correct in each class quiz | The quiz app |

Labs and assignments carry the most weight because they show what a student can **build**. Quizzes are low-stakes: they are untimed, there's an “I'm not sure yet” answer, and they're there to help us teach.

## Labs (35%)

- One lab item per class day. Its maximum is the number of labs that day (Day 5 has 11 labs, so it's scored out of 11).
- A lab counts when it **works**: the file runs, the project opens, or the screenshot shows the result. Labs are checked in the student's weekly pull request, or seen in class.
- Labs done in class without a hand-in (for example Day 2 Labs 1–4 in claude.ai) count if the facilitator saw them, or if they are in the student's repo.
- Half points (for example 6.5) are allowed for a lab that is almost working.

## Assignments (30%)

One assignment per homework, scored **out of 10**:

| Criterion | Points | What earns full points |
|---|---|---|
| Done all parts | 4 | Every task in the homework is there |
| It works or is correct | 3 | The code runs, the answer is right, or the diagram makes sense |
| Own idea or real life | 2 | Uses the student's own life, work, business or community, not a copy of the example |
| Handed in the right way | 1 | Right week folder, in a pull request, no API keys |

## Final project (20%)

Each student (or pair) builds one small AI tool for a real person or business, and demos it in Week 8. Scored **out of 20**:

| Criterion | Points |
|---|---|
| Solves a real problem for a real person or business | 4 |
| It works in the demo | 6 |
| Uses what we learned (prompting, Python, an AI API, agents or automation) | 4 |
| Explained clearly: what it does, how it works, what's next | 4 |
| Handed in on GitHub with a README and no keys | 2 |

Demos can be spoken, signed (with the interpreter) or written on slides. All three get the same marks.

## Quizzes (15%)

- Quiz % = correct answers ÷ all scored questions in that quiz.
- The quiz average uses every quiz the student answered at least one question in.
- The **Discovery Quest** (first day) is a starting-point check. It is shown but **not counted**.

## Overall score and bands

Overall % = (Labs × 35 + Assignments × 30 + Final project × 20 + Quizzes × 15) ÷ 100.

During the course, a part with no scores yet (for example the final project before Week 8) is left out and the other weights are scaled up. That way the score shown on the dashboard is always a fair “so far” score.

| Band | Overall |
|---|---|
| 🥇 Distinction | 85% and above |
| 🥈 Merit | 70–84% |
| ✅ Pass | 50–69% |
| 🌱 Not yet | below 50% |

**Certificate:** Pass or higher **and** a final project handed in.

## Fairness rules

- **Late work is accepted until the last day of the course**, with no penalty. Some learners have limited laptop, power or internet access.
- **Resubmissions:** when you ask for changes on a pull request and the student fixes it, the new score replaces the old one.
- **Missed class:** the student can do the labs from the training manual at home and hand them in like homework.
- **Accessibility:** a student is never marked down for how they communicate (spoken, signed or written), or for needing more time.
- **Unscored ≠ zero:** on the dashboard, work you haven't scored yet is left out. Before the final results, enter a **0** for any work that was never handed in.

## Schedule of scored work

| Week | Labs | Assignment | Quiz |
|---|---|---|---|
| 1 | Day 2 labs (/8) · Day 3 labs (/6) | Day 2 homework · Day 3 weekend homework | Day 1, 2, 3 |
| 2 | Day 5 labs (/11) | Day 5 homework | Day 5 |
| 3 | Day 7 labs (/6) | Day 7 homework | Day 7 |
| 4–7 | One lab item per class day, added as each day is built | One per homework | One per class day |
| 8 | **Final project demo (/20)** | | |

Weeks 1–3 and the final project are already set up on the dashboard. For each new class day, open the dashboard → 📋 Scores → **Add a lab or assignment**.

## Where it lives

- Dashboard: https://t4y-discovery-quest.clintjeez.workers.dev/host.html#scores (shows names, so don't project it).
- **⬇ Download scores (CSV)** on that tab gives the full gradebook for the organisers.
- The weights and bands are in `SCORING` in `quiz-app/worker/index.js`. The Week 1–3 items come from `quiz-app/migrations/0005_scoring_items.sql`; Week 4 items (one project per day, max 5 steps, plus one homework per day) from `0006_week4_items.sql`.
