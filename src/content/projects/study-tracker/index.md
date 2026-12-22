---
title: Study Tracker
summary: A full-stack web app I built and use every day to time my studying and see it on a calendar.
order: 3
cover: ./cover.png
coverAlt: The Study Tracker calendar, with each day colored by hours studied (sample data)
year: "June – Aug. 2026"
status: In daily use
tools: [Python, FastAPI, SQLAlchemy, SQLite, JavaScript, HTML/CSS]
links:
  - label: Code
    url: https://github.com/faroukshoucair/study-tracker
---

## What it does

I time my study sessions with a stopwatch and log them with one click. A calendar then colors each day by how long I studied, and hovering over a day shows the exact hours and minutes. The calendar pictured here uses sample data.

## Why I built it

I've tracked my study hours since I started college, first with pen and paper. I looked for a website that tracked time the way I wanted, couldn't find one, and built my own.

## How it works

1. **Time the session.** The stopwatch runs in the browser, in plain JavaScript.
2. **Log it.** The page sends the session length to a FastAPI backend.
3. **Store it.** SQLAlchemy saves each session with its date in a SQLite database.
4. **Show it.** The calendar page fetches the sessions, adds up the total for each day and picks one of five color levels, from no studying to more than eight hours.

## Design choices

### Keeping accurate time

Browser timers can run late, so counting ticks would slowly drift. The stopwatch saves its start time and works out the elapsed time from the computer's clock on every update.

### Storing sessions, not totals

Each session is saved separately and added up when the calendar loads. I can study several times a day without overwriting anything.

### Using my local date

The server sets each session's date in US Central time, so a late-night session doesn't land on the wrong day.

## What's next

- Finish user accounts, so other people can use it too
- Put it online, as it currently runs on my own computer
