---
title: WiFi-Controlled Robotic Hand
summary: Coming soon. A robotic hand that copies my gestures by sensing them through WiFi signals, with no camera.
order: 5
cover: ./cover.png
coverAlt: Drawing of a WiFi router sending signals toward a hand
status: In progress
---

## Coming soon

I'm currently working on this project, and I'll add photos, videos and results as it comes together.

## The goal

A robotic hand that recognizes my gestures from WiFi signals alone and makes the same gesture itself. In plain terms:

- **Sensing:** my hand changes the WiFi signals around it as it moves, and those changes can be measured without a camera.
- **Recognition:** a machine learning model is trained to tell my gestures apart: the numbers one to five, an open hand and a closed fist.
- **Action:** the robotic hand performs the gesture the model recognized.

## Why WiFi

My first [robotic hand](../robotic-hand/) follows a webcam, so it needs good light and a clear view of my hand. WiFi sensing works in the dark and doesn't record any video.
