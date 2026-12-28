# Mama Sales — Jollof Demand Model & Cooking Plan

## Dataset (`mama_sales.csv`)
- 280 Mon–Sat rows across 8 columns: `date`, `day_of_week`, `month`, `salary_week`, `rain`, `temperature`, `promo`, `jollof_plates`.
- Observed mean: **66.6 plates/day** (range: 32–119; peak `2026-02-28` with 119, low `2026-07-06` with 32).
- Day-of-week averages: Mon 53.9, Tue 55.5, Wed 58.0, Thu 61.3, Fri 78.4, Sat 92.1.

## Model (`jollof_model`)
- Pipeline: `ColumnTransformer` with `OneHotEncoder(drop="first")` on `day_of_week` (3-letter codes: `Mon`–`Sat`) + `Ridge(alpha=1.0)`, `80/20` split (`random_state=42`).
- Reported metrics: **MAE: 4.43**, **R²: 0.894**.

## Cooking Plan (`jollof_cooking_plan.csv`)
Buffers used in the forecast cell: **5%** when `rain == 1`, **12%** otherwise.

| Day | Rain | Promo | Salary Week | Forecast Plates | Cook Target |
| --- | ---: | ---: | ---: | ---: | ---: |
| Mon | 0 | 0 | 0 | 55.9 | 63 |
| Tue | 0 | 0 | 0 | 57.0 | 64 |
| Wed | 1 | 0 | 0 | 47.7 | 51 |
| Thu | 0 | 1 | 0 | 70.8 | 80 |
| Fri | 0 | 1 | 0 | 86.3 | 97 |
| Sat | 0 | 1 | 0 | 99.5 | 112 |

## Screenshots Checklist (Manual)
- [x] `jollof_model` cell + output (`MAE: 4.43`, `R2: 0.894`)
- [x] Cooking plan cell + output (`upcoming` + Mon–Sat table)