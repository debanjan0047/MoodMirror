# MoodMirror — AI-Powered Emotional Journaling & Insight Companion

MoodMirror is a secure emotional journaling platform that helps users
record daily journal entries, track mood patterns over time, and interact
with a supportive AI companion. This repository covers the **ST-II
milestone**: requirement analysis, system design, and a working frontend UI.

## Team & Module Ownership

| Member | Module |
|---|---|
| _Name 1_ | Login / Register UI |
| _Name 2_ | Journal Entry UI |
| _Name 3_ | Mood Insights (chart) + AI Chat Companion UI |

> Replace the names above and make sure each member's commits are pushed
> under their own GitHub account — contribution marks are individual.

## Repository Structure

```
MoodMirror/
├── frontend/       # React.js UI (this phase's main deliverable)
├── backend/        # FastAPI + MongoDB backend (next milestone)
├── docs/
│   ├── phase1-requirement-analysis.md
│   └── phase2-system-design.md
└── README.md
```

## Tech Stack

- **Frontend:** React.js, Vite, Recharts
- **Backend (planned):** FastAPI, REST APIs
- **Database (planned):** MongoDB
- **Auth & Security (planned):** JWT, bcrypt password hashing
- **AI/ML (planned):** Emotion analysis model, AI reflection service

## Running the Frontend

```bash
cd frontend
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Current Status (ST-II)

- ✅ Requirement analysis complete — see `docs/phase1-requirement-analysis.md`
- ✅ System design complete — see `docs/phase2-system-design.md`
- ✅ Frontend UI complete: login/register, journal entries, mood insights
  chart, and AI chat companion (all using local/mock data for now)
- ⏳ Backend (FastAPI + MongoDB + JWT auth) — planned for next milestone
- ⏳ Real emotion-analysis and AI reflection service — planned for next
  milestone

## Screenshots

_Add 2–3 screenshots of the running app here before submission._
