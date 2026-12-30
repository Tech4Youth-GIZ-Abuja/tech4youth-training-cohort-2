# Day 24 · Self-Driving Car — Prompts Log

## Step 1 & 2 · Tracks & Sensors
- Build parametric tracks A, B, and custom track C, and plot them.
- Add 5 lidar-style sensor rays (`-60°` to `+60°`, `MAX_DIST = 50`) and check readings at the start of Track A.
- Stretch: expand to 7 rays (`-90°` to `+90°`, `MAX_DIST = 80`) and plot the rays on top of Track A.

## Step 3 · Rule Driver
Write a rule driver: steer = 0.012 × ((left sensors) − (right sensors)), limited to ±0.25. Write `drive(track, driver, steps, steer_noise, sensor_noise, seed)` that moves the car at speed 1.6, records sensors and steering, counts laps and stops on a crash. Drive track A and record 1,500 steps with `steer_noise=0.05`.

## Step 4 · AI Driver & Mirror Augmentation
Train `make_pipeline(StandardScaler(), MLPRegressor(hidden_layer_sizes=(16, 16), max_iter=2000))` on the recorded sensors → steering. Let it drive track A and track B. Then add mirrored data (sensors reversed, steering negated), retrain, and test both tracks again.

## Step 4 Stretch Challenges
- Test AI driver 2 on custom Track C.
- Train and test a larger network with `hidden_layer_sizes=(32, 32)`.
- Train and test using only the first 300 recorded moments (plus mirrors).

## Step 5 · Stress Test & Ship
Drive track B 3 times at each sensor noise level 0, 3, 6 and 9 and show a table of OK / crashed / turned around. Then make a GIF animation of one drive with Matplotlib's `PillowWriter` and save the model with `joblib`.

## Step 5 Stretch Challenge
Add an adaptive speed rule to slow down (from `1.6` to `0.8`) if the front sensor is below `12`, then test sensor noise levels `0, 3, 6, 9, 12, 15`.