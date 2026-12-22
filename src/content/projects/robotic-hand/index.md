---
title: Robotic hand
summary: A 3D-printed hand that copies my hand movements in real time using a webcam.
order: 1
cover: ./cover.png
coverAlt: Illustration of the 21 hand landmarks the software tracks
youtube: q1gdQnROxeQ
year: "Dec. 2026"
status: Completed
tools: [Python, MediaPipe, OpenCV, C++, Arduino]
results:
  - label: Actuated DOF
    value: "5"
  - label: Servos
    value: 4 MG996R, 1 SG90
links:
  - label: Code
    url: https://github.com/faroukshoucair/robotic-hand
model: models/robotic-hand.glb
modelNote: The cords and wiring are left out for simplicity.
---

## What it does

I built a robotic hand that mimics my hand movements through a webcam. When I hold my hand up to the laptop webcam  the robotic hand copies it, finger by finger. The software also counts how many fingers I'm holding up and shows the number on the video.

## How it works

1. **Track the hand.** The MediaPipe hand-tracker finds 21 landmarks on my hand in every webcam frame.
2. **Measure each finger's bend.** The landmarks become bone vectors, and I add up the angles between neighboring bones to get each finger's total bend.
3. **Calibrate.** Every finger has a different range, so I map each one from its own measured open and closed angles to a common scale: 0 is open and 100 is closed.
4. **Send it to the Arduino.** Python sends the five values over USB serial at 115200 baud, one line per frame.
5. **Move the servos.** The Arduino checks and limits the values, converts them to calibrated servo angles, and drives the servos through a PCA9685 board.

## Design choices

### Measuring shape, not position

I use MediaPipe's 3D world landmarks instead of the 2D points on the image. The bend then depends on the shape of my hand, not on where it is in the frame, how far away it is or how it's turned.

### Protecting the servos

A partly received message could make a finger jerk, so the Arduino ignores any line that doesn't have all five values. It also limits every value to 0–100, and I chose open and closed angles that don't strain the servos.

### Steady signals and separate power

The PCA9685 generates the servo pulses in hardware, so they stay steady while the Arduino handles serial data. The servos run from their own 5 V, 5 A supply, not from the Uno.

### Six movements from five servos

Each finger is pulled closed by a fishing-line tendon and pulled open by shock cord. The ring and pinky fingers share one servo, which follows the average of the two. A fifth servo swings the thumb across the palm as it curls, as a real fist would do.

## What's next

- Track thumb rotation directly, so it moves independently of the thumb's bend
- Add easing on the Arduino for smoother, more human-like motion
- Control it wirelessly with an ESP32
- Recognize more gestures than finger counts

## Credits

The printed parts are from the [Humanoid Robotic Hand by grossrc](https://www.thingiverse.com/thing:2269115) on Thingiverse. Hand tracking uses Google's [MediaPipe Hand Landmarker](https://developers.google.com/edge/mediapipe/solutions/vision/hand_landmarker).
