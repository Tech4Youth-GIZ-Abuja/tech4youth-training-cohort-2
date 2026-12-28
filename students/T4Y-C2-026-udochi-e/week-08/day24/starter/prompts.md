# Build it with AI: prompt cards for Day 24
Run the ready notebooks (`day24_face_demo.ipynb` and `day24_self_driving_car.ipynb`), type them from the manual, or build them with AI.

| Way | Where |
|---|---|
| **A · Gemini in Colab** | The Gemini button in Colab, or "Generate" in an empty code cell |
| **B · Any AI chat** | gemini.google.com, ChatGPT or Claude → copy the code into a new Colab code cell |
| **C · Coding agent** | Antigravity / Cursor with the day folder open: "add these cells to the notebook" |

After ANY AI code: run it, read every line, and compare the numbers with the manual.
Start every prompt with:
```text
I am a beginner. I use Google Colab with NumPy, matplotlib and scikit-learn. I am building a tiny 2-D self-driving car
simulation: a closed track (1,500 points along the middle of the road, road width 22) and a car with 5 distance
sensors. Add short comments for a beginner.
```

## Face demo (guided)
```text
With OpenCV, download the YuNet face detector and SFace recognizer ONNX models from github.com/opencv/opencv_zoo, detect
faces in a photo and draw boxes and the 5 landmarks. Then compare two photos with FaceRecognizerSF (cosine score,
threshold 0.363) and print "same person" or "different people".
```
**Then check:** only use your own photos or photos of people who agreed.

## Step 1 · Build the world
```text
Make two closed tracks as parametric curves (track A for training, track B different) with 1,500 points each, and a
draw(track, path, title) function that draws a thick grey road, a dashed middle line and the car's path.
```
**Then check:** both tracks are closed loops and look different.

## Step 2 · Sensors
```text
Write sensors(track, x, y, heading) that returns 5 distances (rays at −60°, −30°, 0°, 30°, 60°) to the road edge, up to
50. A point is off the road when its distance to the nearest middle-line point is more than half the road width.
```
**Then check:** at the start, the left and right readings are similar and the front reading is the biggest.

## Step 3 · Rule driver and recording
```text
Write a rule driver: steer = 0.012 × ((left sensors) − (right sensors)), limited to ±0.25. Write drive(track, driver, steps,
steer_noise, sensor_noise, seed) that moves the car at speed 1.6, records sensors and steering, counts laps and stops
on a crash. Drive track A and record 1,500 steps with steer_noise=0.05.
```
**Then check:** the rule driver finishes laps on both tracks without crashing.

## Step 4 · Learn to drive
```text
Train make_pipeline(StandardScaler(), MLPRegressor(hidden_layer_sizes=(16, 16), max_iter=2000)) on the recorded
sensors → steering. Let it drive track A and track B. Then add mirrored data (sensors reversed, steering negated),
retrain, and test both tracks again.
```
**Then check:** what happened on track B before and after the mirrored data?

## Step 5 · Stress test and ship
```text
Drive track B 3 times at each sensor noise level 0, 3, 6 and 9 and show a table of OK / crashed / turned around. Then make
a GIF animation of one drive with matplotlib's PillowWriter and save the model with joblib.
```
**Then check:** at what noise level does it stop being safe? Would you sit in this car?

## Any time
- **Explain:** "What is behaviour cloning? Why is a model that copies a driver only as good as its training data?"
- **Fix:** "Colab shows this error: (paste it). Explain it simply and fix the code."
- **Think:** "How are real self-driving cars tested before they drive on public roads?"
