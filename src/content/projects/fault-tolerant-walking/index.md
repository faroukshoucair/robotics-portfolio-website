---
title: Fault-Tolerant Humanoid Walking
summary: Coming soon. Training a simulated humanoid to keep walking when a leg motor weakens or fails.
order: 4
cover: ./cover.png
coverAlt: Drawing of a humanoid robot walking with one knee motor marked as failed
status: In progress
---

## Coming soon

I'm currently working on this project, and I'll add photos, videos and results as it comes together.

## The goal

Use reinforcement learning to train a simulated Unitree G1 humanoid to keep its balance, and keep walking where possible, when one of its leg motors loses strength.

- **Walk:** the robot learns to walk steadily with every motor working.
- **Lose strength:** a hip, knee or ankle motor weakens or fails without warning, and the robot isn't told which one.
- **Adapt:** the robot changes how it uses its other joints to stay upright.

## How I'll test it

I'll compare it with a standard walking policy across all 12 leg motors and different levels of weakness, then repeat the tests in a second simulator.

## Why it matters

Walking on two legs depends on many motors working together, so losing strength in just one can cause a fall. A robot that can cope is safer around people and less likely to damage itself.
