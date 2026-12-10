---
title: A line-following robot with PID steering
date: 2026-05-20
summary: A two-wheeled robot that follows a taped track at 0.8 m/s, built for a second-year mechatronics module. I tuned a PID controller until it stopped overshooting the corners.
tags: [robotics, embedded, c++]
cover: ./covers/line-following-robot.jpg
coverAlt: Illustration of a small blue robot following a curved track on a grid.
links:
  github: https://github.com/your-username/line-follower
  video: https://www.youtube.com/watch?v=YOUR_VIDEO_ID
---

This is an **example project**. Replace the text, or delete this file once you've added your own.

## The brief

Teams of three had six weeks to build a robot that could complete an unseen track as fast as possible. We had a budget of £60, an Arduino Nano, and whatever we could laser-cut.

## What I did

I owned the sensing and control side:

- Designed the sensor bar: five IR reflectance sensors spaced 12 mm apart
- Wrote the firmware in C++ with a fixed 2 ms control loop
- Tuned the PID gains, first by hand and then with a small Python script that replayed logged runs

```cpp
float error = weightedLinePosition(readings);
float output = kp * error + ki * integral + kd * (error - lastError);
setMotors(baseSpeed - output, baseSpeed + output);
```

## Results

| Version  | Lap time | Notes                         |
| -------- | -------- | ----------------------------- |
| P only   | 14.2 s   | Oscillated on long straights  |
| PD       | 9.8 s    | Overshot tight corners        |
| PID + FF | 7.1 s    | Fastest in the cohort         |

> The biggest improvement came from logging data, not from guessing gains.

## What I'd do differently

Start logging on day one. We lost a week tuning by feel before I wrote the logger.
