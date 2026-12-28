# Build it with AI: prompt cards for the Day 17 project
Every step can be run **from the ready notebook** (`day17_mama_sales_ml.ipynb`), typed **by hand** from the manual, or built **with AI**.

| Way | Where | Cost |
|---|---|---|
| **A · Gemini in Colab** | In Colab, click the ✨ Gemini button (or "Generate" in an empty code cell) and type the prompt | Free with a Google account (limits apply) |
| **B · Any AI chat** | gemini.google.com, ChatGPT or Claude → copy the code into a new Colab code cell | Free |
| **C · Coding agent** | Antigravity / Cursor with the day17 folder open: "add these cells to day17_mama_sales_ml.ipynb" | Free (Antigravity) |

Start every prompt with this context line:
```text
I am a beginner. I use Google Colab with pandas, matplotlib and scikit-learn. My data is mama_sales.csv
(columns: date, day_of_week, month, salary_week, rain, temperature, promo, jollof_plates) and customers.csv
(customer_id, visits_per_month, avg_spend, delivery_share). Add short comments for a beginner.
```
After ANY AI code: run it, read every line, and check the numbers make sense (plates are between about 30 and 120).

---

## Warm-up · Colab and scikit-learn
Notebook: `day17_warmup_colab_sklearn.ipynb` (no data files needed). Use these prompts in an empty notebook (File → New notebook in Drive).
```text
I am a beginner in Google Colab. Write 3 tiny code cells I can run one by one: print a greeting,
calculate the seconds in a day and store it in a variable, then use that variable in the next cell.
Explain the difference between a code cell and a text cell in 2 sentences.
```
```text
Using scikit-learn, load the iris dataset, split it 80% / 20% with train_test_split(random_state=42,
stratify=y), train a KNeighborsClassifier and print the test accuracy as a percentage. Then predict the
species of a new flower with measurements 5.0, 3.4, 1.5, 0.2. Add a short comment on every line.
```
**Then check:** the accuracy is tested on the 20% the model never saw (30 flowers), and the new flower is a real species name (setosa, versicolor or virginica).


## Step 1 · Explore the data
```text
Load mama_sales.csv with pandas. Show the first 5 rows and a summary. Then show the average jollof_plates
for each day of the week (Mon to Sat, in that order) as a yellow bar chart, and the average for rain vs no rain.
```
**Then check:** Saturday and Friday sell the most; rainy days sell less.

## Step 2 · First model (linear regression)
```text
Predict jollof_plates with scikit-learn LinearRegression using day_of_week, salary_week, rain, temperature and promo.
Turn day_of_week into 0/1 columns with pd.get_dummies. Print how many plates each feature adds or removes.
Then predict one day: Saturday, salary week, no rain, 31 degrees, no promo.
```
**Then check:** salary week and promo add plates; rain removes plates.

## Step 3 · Test fairly and compare
```text
Split the data into 80% training and 20% test with train_test_split(random_state=42).
Train LinearRegression and RandomForestRegressor(n_estimators=200, random_state=42).
Print the mean absolute error of each on the test set and say which model wins. Plot predicted vs real plates.
```
**Then check:** the model is tested on days it never saw. The winner is the one with the smaller error.

## Step 4 · Customer groups (unsupervised)
```text
Load customers.csv. Scale visits_per_month, avg_spend and delivery_share with StandardScaler, then find 4 groups
with KMeans(n_clusters=4, n_init=10, random_state=42). Show the average of each fact per group and a scatter plot
of visits_per_month vs avg_spend coloured by group. Suggest a name and a marketing idea for each group.
```
**Then check:** the AI's group names match the numbers in YOUR table (it can't see your data unless you paste it).

## Step 5 · Next week's cooking plan
```text
Make a table for next week (Mon to Sat) with my weather forecast and promos. Use my best model to predict the plates
for each day, add 10% as a safety margin, and show the table. Then save the model with joblib.
```
**Then check:** the columns match the training columns (use reindex with fill_value=0), and rainy days get fewer plates.

---
## Any time
- **Explain:** "Explain this cell line by line for a beginner: (paste the code)."
- **Fix an error:** "I ran this cell in Colab and got this error: (paste all the red text). What does it mean and how do I fix it?"
- **Improve:** "My test error is X plates. Suggest ONE new feature or setting to try, and explain why."
