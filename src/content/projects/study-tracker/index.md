---
title: Study Tracker
summary: A full-stack web app I built and use every day to track the amount of time I spend studying/working.
order: 2
cover: ./cover.png
coverAlt: The Study Tracker calendar, with each day colored by hours studied (sample data)
youtube: "9pk5rLZ0pXE"
year: "June – Aug. 2026"
status: Completed, in daily use
tools: [Python, FastAPI, SQLAlchemy, SQLite, JavaScript, HTML/CSS]
links:
  - label: Code
    url: https://github.com/faroukshoucair/study-tracker
---

## What it does

I time my study/work sessions with a stopwatch and log them with one click. A calendar then colors each day by how long I studied, and hovering over a day shows the exact hours and minutes.

## Why I built it

I've tracked my study hours each day since I started college. At first I used pen and paper, coloring each
calender box with a certain color that corresponds to the amount of time I spent studying that day.
Since I was using a stopwatch then coloring the box in manually, I thought it would be cool to digitalize the
process and have a tracker that automatically fills in the boxes for me. At the time I couldn't find a website that does this so I decided to build it from scratch.


## How it works

1. **Time the session.** The stopwatch runs in the browser, in plain JavaScript.
2. **Log it.** The page sends the session length to a FastAPI backend.
3. **Store it.** SQLAlchemy saves each session with its date in a SQLite database.
4. **Show it.** The calendar page fetches the sessions, adds up the total for each day and picks one of five color levels, from no studying to more than eight hours. Transparent represents no time spent studying, green represents less than or equal to 3 hours of study time, yellow represents less than or equal to 6 hours of study time, blue represents less than or equal to 8 hours of study time, and red represents more than 8 hours spend studying.

## Design choices

### Storing sessions, not totals

Each session is saved separately and added up when the calendar loads. I can study several times a day without overwriting anything.

### Using my local date

The server sets each session's date in US Central time, so a late-night session doesn't land on the wrong day.

## What's next

- Release for public use
