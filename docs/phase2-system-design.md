# Phase 2: System Design — MoodMirror

## 1. Architecture Overview

MoodMirror follows a **three-tier architecture**:

```
┌────────────────────┐      REST API (HTTPS)      ┌──────────────────────┐      ┌─────────────────┐
│   Frontend          │ ──────────────────────────▶ │   Backend             │ ───▶ │   Database        │
│   React.js (Vite)   │ ◀────────────────────────── │   FastAPI              │ ◀─── │   MongoDB          │
│                      │        JSON responses        │   JWT auth, CRUD logic │      │   Users, Journals  │
└────────────────────┘                              └──────────────────────┘      └─────────────────┘
                                                                │
                                                                ▼
                                                    ┌──────────────────────┐
                                                    │  AI / Emotion Layer   │
                                                    │  (future milestone)   │
                                                    └──────────────────────┘
```

- **Frontend (React.js):** login/register, journal entry management, mood
  insights dashboard, AI chat companion UI.
- **Backend (FastAPI):** authentication, journal CRUD, REST API layer,
  future integration point for the AI/emotion-analysis service.
- **Database (MongoDB):** stores users, journal entries, chat history, and
  (future) AI-generated reflections. Document structure fits journaling
  data well since entries can have optional/variable fields.
- **Security:** JWT-based authentication; passwords hashed with bcrypt,
  never stored in plain text.

## 2. Database Schema (MongoDB collections)

### `users`
```json
{
  "_id": "ObjectId",
  "name": "string",
  "email": "string (unique)",
  "passwordHash": "string",
  "createdAt": "datetime"
}
```

### `journalEntries`
```json
{
  "_id": "ObjectId",
  "userId": "ObjectId (ref: users)",
  "text": "string",
  "mood": "string (happy | calm | sad | anxious | angry)",
  "aiReflection": "string | null",
  "createdAt": "datetime"
}
```

### `chatMessages` (future milestone)
```json
{
  "_id": "ObjectId",
  "userId": "ObjectId (ref: users)",
  "sender": "string (user | ai)",
  "text": "string",
  "createdAt": "datetime"
}
```

## 3. REST API Endpoints (planned)

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Create a new user account |
| POST | `/api/auth/login` | Authenticate and return a JWT |
| GET | `/api/journal` | Get all journal entries for the logged-in user |
| POST | `/api/journal` | Create a new journal entry |
| PUT | `/api/journal/{id}` | Update a journal entry |
| DELETE | `/api/journal/{id}` | Delete a journal entry |
| GET | `/api/insights` | Get aggregated mood trend data |
| POST | `/api/chat` | Send a message to the AI companion |

## 4. Frontend Component Structure

```
src/
├── App.jsx                 # Top-level layout + navigation state
└── components/
    ├── Auth.jsx             # Login / Register
    ├── Journal.jsx          # Entry form + entry list
    ├── Insights.jsx         # Mood trend chart (Recharts) + stats
    └── ChatCompanion.jsx    # AI chat UI
```

## 5. Design Notes

- Authentication state and journal entries are currently held in React
  state (`App.jsx`) — this will be replaced by API calls to the FastAPI
  backend once it's implemented.
- The Insights and Chat screens are built to accept real backend data
  without a structural rewrite — they already expect the same shape the
  planned API will return.
