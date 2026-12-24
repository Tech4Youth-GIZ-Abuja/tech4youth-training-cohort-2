# Week 6 Homework — Supervised vs. Unsupervised Learning

## Task 2: Bespoke Tailoring Turnaround Prediction (`tailoring_orders.csv`)
- **Dataset:** 24 rows (`garment_type`, `embroidery_hours`, `rush_order`, `fittings_count`, `turnaround_days`)
- **Model:** `Ridge(alpha=1.0)` with a 75/25 train/test split (`random_state=42`)
- **Result:** Test MAE **0.54 days**

## Task 3: Supervised vs. Unsupervised Learning
- **Supervised learning** trains a model on **labeled data**—examples where both the inputs (features) and the correct output (target) are already known—so it can predict that target for new data.
  - *My examples:*
    - **Jollof demand (`mama_sales.csv`):** Using `day_of_week`, `month`, `salary_week`, `rain`, `temperature`, and `promo` to predict `jollof_plates` (regression).
    - **Bespoke tailoring (`tailoring_orders.csv`):** Using `garment_type`, `embroidery_hours`, `rush_order`, and `fittings_count` to predict `turnaround_days` (regression).
- **Unsupervised learning** trains on **unlabeled data** with no target column. The model looks for hidden structure, natural groups, or unusual patterns on its own.
  - *My examples:*
    - **Customer segmentation:** Grouping fashion shoppers by order frequency, fabric preference, and average spend to discover groups like *occasional promo buyers* vs. *repeat custom-fitting clients* (clustering).
    - **Anomaly detection:** Flagging unusual daily sales or order-volume spikes in a store log without previously labeling days as "normal" or "weird."

## 3 Things I Learned from Today's Videos

### *Machine Learning Explained in 27 Minutes*
1. **ML learns rules from data instead of hand-coded if/else logic:** You feed examples (features and labels) into a mathematical model whose parameters adjust to minimize a loss function.
2. **Turning real-world inputs into numbers matters:** Everything—categories, text, or images—has to be represented numerically before an algorithm like linear regression or gradient descent can train on it.
3. **Overfitting vs. underfitting is the core tradeoff:** An overfitted model memorizes training data and fails on new examples, while an underfitted model misses the real trend.

### *How to learn Machine Learning like a GENIUS and not waste time (Tech With Tim)*
1. **Focus on practical foundations first:** You don't need to memorize every algorithm up front—build fluency with Python, NumPy, Pandas, and core math/statistics concepts as you need them.
2. **Prioritize building projects over endless tutorials:** Watching videos alone gives false confidence; real understanding comes from coding, failing, debugging, and shipping small end-to-end projects.
3. **Learn in a focused order and stay consistent:** Progress steadily from fundamentals to data handling, classical ML models, and eventually deeper topics rather than jumping between random courses.