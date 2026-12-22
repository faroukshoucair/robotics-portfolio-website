---
title: TurtleBot navigation
summary: A simulated robot that drives itself to a goal while keeping its speed under a set limit.
order: 2
draft: true # hidden from the live site; change to false when the robot reaches its goal and the [brackets] are filled in
cover: ./cover.png
coverAlt: Drawing of a TurtleBot driving toward a flag
# youtube: "VIDEO_ID"
year: "2026"
role: "[Speed monitoring, plus the parts you add]"
team: "[Team size]"
status: "[Working in simulation]"
tools: [ROS 2, Gazebo, Python]
# links:
#   - label: Code
#     url: https://github.com/faroukshoucair/your-repo
---

## What it does

A TurtleBot drives itself to a goal in the Gazebo simulator. While it moves, a separate module checks that it stays under a set speed limit.

## What I did

This began as a team project. I wrote the speed monitoring module, and later [the parts you finished yourself]. My teammates wrote [their parts].

## How it works

1. **Read the robot's motion.** My node subscribes to `/odom`, which reports the robot's position and velocity.
2. **Check the speed.** It calculates the linear speed and compares it with a limit set in the configuration.
3. **[What happens above the limit.]** [Does it slow the robot down, stop it or report it?]
4. **[Reach the goal.]** [How the robot steers to the goal, and how it knows it has arrived.]

## What went wrong

The hardest part was getting everyone's code to work together. [What was failing, and how you fixed it.]

## Results

[For example: runs that reached the goal, and the top speed compared with the limit.]
