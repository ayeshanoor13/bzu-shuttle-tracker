# BZU Transport Live — Multan

A lightweight, mobile-friendly campus shuttle and bus schedule tracker for **Bahauddin Zakariya University (BZU), Multan**, built around the official Monday–Friday transport timetable (w.e.f. 24-08-2026).

- **Live Demo (Vercel):** https://bzu-shuttle-tracker.vercel.app
- **GitHub Repository:** https://github.com/ayeshanoor13/bzu-shuttle-tracker
- **Driver / Monitor Demo PIN:** `1234`

## Problem Statement
Students and daily commuters rely on static timetable posters and WhatsApp screenshots to figure out when buses leave, where shuttles start, or whether a vehicle has already departed, is running on time, or is delayed along the route.

## Solution
**BZU Transport Live** brings BZU transport schedules and live trip updates into one interactive web application:
- **New Campus ↔ Chungi No. 09** (Morning & Afternoon schedules)
- **Shuttle & Coaster Service for Chowk Kumharan Wala** (including Sahu Chowk shuttle notes)
- **City Routes (1–28)** with instant search and Friday/special timing notes
- **Real-Time Corridor & Status Sync:** One-tap student check-ins and a PIN-protected Driver / Monitor mode (`1234`) to start trips, toggle `+10m` delays, update checkpoints, or reset routes to scheduled/idle—synced in real time via Firebase Cloud Firestore with `localStorage` fallback.

## Tech Stack
- **Frontend:** HTML5, CSS3, Modular ES6 JavaScript
- **Real-Time Database & Persistence:** Firebase Cloud Firestore (`routeStatuses` collection) + browser `localStorage` fallback
- **Hosting & Version Control:** GitHub (`main`), Vercel, and GitHub Pages

## Folder Structure
```text
bzu-shuttle-tracker/
├── index.html
├── style.css
├── app.js
└── README.md