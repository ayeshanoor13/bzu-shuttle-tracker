# BZU Transport Live — Multan

A lightweight, mobile-friendly campus shuttle and bus schedule tracker for **Bahauddin Zakariya University (BZU), Multan**, built around the official Monday–Friday transport timetable (w.e.f. 24-08-2026).

## Problem Statement
Students rely on static timetable posters and WhatsApp screenshots to figure out when buses leave, where specific shuttles start, or whether a bus has already departed or been delayed.

## Solution
**BZU Transport Live** brings all major university routes into one interactive web app:
- **New Campus ↔ Chungi No. 09** (Morning & Afternoon schedules)
- **Shuttle & Coaster Service for Chowk Kumharan Wala** (including Sahu Chowk shuttle notes)
- **City Routes (1–28)** with instant search and Friday/special timing notes
- **Live Corridor Checkpoints:** One-tap student crowd check-ins and a PIN-protected Driver/Monitor mode (`1234`) to update shuttle location and +10 min traffic delays in real time.

## Tech Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **State Persistence:** Browser `localStorage`
- **Hosting:** Vercel / GitHub Pages

## Folder Structure
```text
bzu-shuttle-tracker/
├── index.html
├── style.css
├── app.js
└── README.md