# Week 8 · Day 24 — Self-Driving Car

A simulated 2D self-driving car trained to steer from lidar-style distance sensors using a rule-based teacher, mirror data augmentation, and a scikit-learn `MLPRegressor`.

![Self-driving car driving Track B](my_self_driving_car.gif)

## Files in This Folder
- `day24_self_driving_car.ipynb` — Full Colab notebook (Steps 1–5 + stretch challenges)
- `my_self_driving_car.gif` — Animation of AI driver 2 completing Track B
- `ai_driver.joblib` — Saved `StandardScaler` + `MLPRegressor` pipeline
- `prompts.md` — Prompts used during the lab

## Key Results

### Step 3 · Rule Driver & Data Recording
- **Track A (clean):** `OK, 2.1 laps`
- **Track A (recording, `steer_noise=0.05`):** `1500` moments recorded (`OK, 4.0 laps`)
- **Track B (unseen):** `CRASHED, 0.7 laps`

Why add steering noise while recording? A clean rule driver stays near the center line, so the model never learns how to recover when off-center. Adding `steer_noise=0.05` creates recovery examples.

### Step 4 · AI Driver Comparison
- **AI Driver 1 (`(16, 16)`, no mirroring, `R² = 0.88`):**
  - Track A: `OK, 2.13 laps`
  - Track B: `CRASHED, 0.16 laps`
- **AI Driver 2 (`(16, 16)`, with mirrored data `X[:, ::-1]`, `-y`):**
  - Track A: `OK, 2.12 laps`
  - Track B: `OK, 2.12 laps`
  - Track C (custom): `OK, 2.08 laps`

Why does mirroring help? Flipping the left/right sensors and negating steering doubles the dataset and balances left and right turns so the model generalizes to unseen tracks.

#### Step 4 Stretch Results
| Experiment | Track A | Track B | Track C |
| :--- | :---: | :---: | :---: |
| `(32, 32)` hidden layers | OK (2.13 laps) | OK (2.17 laps) | OK (2.09 laps) |
| 300 recorded moments (+ mirrors) | OK (2.13 laps) | OK (2.10 laps) | OK (2.09 laps) |

### Step 5 · Stress Test on Track B (3 drives per noise level)

#### Standard Speed (`1.6`)
| sensor noise | finished OK | crashed | turned around |
| :---: | :---: | :---: | :---: |
| 0 | 3 | 0 | 0 |
| 3 | 3 | 0 | 0 |
| 6 | 3 | 0 | 0 |
| 9 | 1 | 2 | 0 |

It stops being reliably safe at **sensor noise `9`** (`2/3` crashed).

#### Stretch: Slow Down to `0.8` When Front Sensor `< 12`
| sensor noise | finished OK | crashed | turned around |
| :---: | :---: | :---: | :---: |
| 0 | 3 | 0 | 0 |
| 3 | 3 | 0 | 0 |
| 6 | 2 | 0 | 1 |
| 9 | 3 | 0 | 0 |
| 12 | 2 | 1 | 0 |
| 15 | 0 | 3 | 0 |

## Would I Sit in This Car?
No:
- **Fails under heavy noise:** Crashed `3/3` times at sensor noise `15`, and turned around once at noise `6` with the slow-down rule.
- **Too few tests:** 3 drives per noise level is nowhere near enough to prove real-world safety across weather, lighting, pedestrians, or obstacles.
- **No redundancy:** The car only sees 5 simple distance rays to a flat road edge—no backup sensors, emergency braking, or human override.