 I took that to mean the minute numbers in the time split (10 / 35 / 15), so I replaced them with a plain-words column. Here is the updated version to copy:

````markdown
# Lab 2: Prompt for a real situation

**Scenario:** D, a 2-week plan to learn Python at 1 hour a day, as a table
**Goal:** Automate everyday tasks, starting with organizing and renaming files

---

## Prompt v1

```
ROLE: You are a patient Python tutor who specializes in teaching absolute beginners.

TASK: Create a 2-week (14-day) plan for learning Python at 1 hour per day.

CONTEXT: I have never written code before. I'll practice on a laptop or desktop computer. I want Python to automate everyday tasks, and my first real goal is a script that organizes and renames files in a folder.

AUDIENCE: Me, a complete beginner. Explain any jargon in plain words the first time it appears.

FORMAT: A table with these columns: Day | Topic | What to do (hands-on) | Mini-goal for the day. After the table, add 2 lines describing my final project.

CONSTRAINTS: Each day must fit in 1 hour. Introduce no more than one new concept per day. Use only free tools. Make Day 7 a review day. Days 13 and 14 must build the file organizer. Keep every cell to one or two short sentences.
```

## Refinement 1 (follow-up message)

```
Add a column called "How to spend the hour" that describes in words how to split each session between learning, practice, and review. Do not use minutes or any numbers in that column.
```

## Refinement 2 (follow-up message)

```
Add a final column called "Self-check" with one question I can answer at the end of each day to confirm I understood.
```

---

## Best final prompt (copy this one)

```
ROLE: You are a patient Python tutor who specializes in teaching absolute beginners.

TASK: Create a 2-week (14-day) plan for learning Python at 1 hour per day.

CONTEXT: I have never written code before. I'll practice on a laptop or desktop computer. I want Python to automate everyday tasks, and my first real goal is a script that organizes and renames files in a folder.

AUDIENCE: Me, a complete beginner. Explain any jargon in plain words the first time it appears.

FORMAT: A table with these columns: Day | Topic | What to do (hands-on) | How to spend the hour (in words only, no minutes or numbers) | Mini-goal for the day | Self-check (one question I can answer at the end of the day). After the table, add 2 lines describing my final project.

CONSTRAINTS: Each day must fit in 1 hour. Introduce no more than one new concept per day. Use only free tools. Make Day 7 a review day. Days 13 and 14 must build the file organizer. Keep every cell to one or two short sentences.
```

## Claude's answer to the final prompt

| Day | Topic | What to do (hands-on) | How to spend the hour | Mini-goal | Self-check |
|---|---|---|---|---|---|
| 1 | Setup and first program | Install Python and VS Code (a free code editor). Run a script that uses `print()`. | Mostly setup, then a short practice run. | Run your first program. | What does `print()` do? |
| 2 | Variables and input | Store text and numbers in variables. Use `input()` to ask the user a question. | A short explanation, then mostly practice. | A script that asks your name and greets you. | What is a variable? |
| 3 | Text (strings) | Practice `f-strings`, `.lower()` and `.replace()`. | A short explanation, then mostly practice. | Turn "My Holiday Photo.JPG" into "my_holiday_photo.jpg". | What does `.replace(" ", "_")` do? |
| 4 | Lists and `for` loops | Make a list of names and loop through it. | A short explanation, then mostly practice. | Print every item in a list with a number in front. | How many times does a loop run over a list of five items? |
| 5 | Decisions with `if/else` | Write conditions to check text and numbers. | A short explanation, then mostly practice. | Check whether a filename ends in ".jpg". | When does the `else` part run? |
| 6 | Functions | Wrap code in a function you can reuse. | A short explanation, then mostly practice. | A function that cleans up any filename you give it. | Why use a function instead of copying code? |
| 7 | Review day | Redo Days 3 to 6 from memory without notes. | Almost all practice, with a quick look back at the end. | Clean a list of messy filenames. | Which day felt hardest, and why? |
| 8 | Reading and writing files | Use `open()` to write and read a text file. | A short explanation, then mostly practice. | Save a list of names to a file and read it back. | What happens if you open an existing file in write mode? |
| 9 | Folders and paths | Use `pathlib` (Python's built-in file tool) to list files in a folder. | A short explanation, then mostly practice. | Print every file name in a test folder. | What is a path? |
| 10 | Renaming one file | Use `.rename()` and `.suffix` (the file extension) on a single file. | A short explanation, then mostly practice. | Rename one file in a practice folder. | What does `.suffix` return for "photo.jpg"? |
| 11 | Renaming many files | Combine loops and `if` to rename several files. Print the plan first, then do it. | A short explanation, then mostly practice. | Rename a batch of files with a "preview first" step. | Why print the plan before renaming? |
| 12 | Handling errors | Use `try/except` so the script doesn't crash. Always test on a copy of the folder. | A short explanation, then mostly practice. | A rename script that skips bad files and keeps going. | What does `except` catch? |
| 13 | Build: file organizer | Sort files into folders by type (Images, Documents, Other). | Mostly building, with a quick review at the end. | Organize a messy test folder in one run. | How does the script decide where each file goes? |
| 14 | Finish and polish | Add a date prefix to filenames, test again, and save the script for reuse. | Mostly testing and polishing, then a short look back. | A finished script you can run on your real Downloads folder. | What would you add to it next? |

**Final project:** A script that scans a folder, sorts each file into a folder by type, and renames files with a clean, consistent pattern.
It previews every change before making it, so you never lose a file by mistake.

## Why this prompt worked

- The context block (never coded, laptop, file-organizing goal) shaped the whole plan around one real project.
- The constraints (one concept per day, review on Day 7, build on Days 13 and 14) controlled the pacing.
- The follow-ups added structure (a plain-words hour breakdown and self-checks) without rewriting the prompt.
````

If you meant something else, such as removing the day numbers or every number in the table, tell me which and I'll adjust it.