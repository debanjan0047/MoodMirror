# Phase 1: Requirement Analysis — MoodMirror

## 1. Problem Statement

Understanding and managing one's emotions can be challenging, especially
when individuals are unable to identify emotional patterns or regularly
reflect on their thoughts and feelings. Most traditional journaling
applications allow users to write and store daily experiences but provide
limited support for secure journal management, emotion analysis,
personalized reflections, and meaningful emotional insights.

MoodMirror aims to overcome these limitations by providing a secure,
intelligent emotional journaling platform that combines journal management
with AI-powered emotional insight.

## 2. Objectives

- Develop a secure backend system for managing emotional journal data.
- Implement REST APIs for user and journal management.
- Design an efficient database structure for storing user and journal
  information.
- Implement authentication and authorization mechanisms.
- Integrate emotion analysis and AI-based services (future milestone).
- Create a scalable and maintainable backend architecture.

## 3. Functional Requirements

| ID | Requirement |
|---|---|
| FR-1 | User can register a new account with name, email, and password. |
| FR-2 | User can log in with email and password. |
| FR-3 | User can create a new journal entry with text and a mood tag. |
| FR-4 | User can view a list of their past journal entries. |
| FR-5 | User can view a chart of their mood trend over time. |
| FR-6 | User can interact with an AI chat companion for supportive conversation. |
| FR-7 | (Future) System analyzes journal text to detect emotion automatically. |
| FR-8 | (Future) System generates AI-based personalized reflections. |

## 4. Non-Functional Requirements

| ID | Requirement |
|---|---|
| NFR-1 | Passwords must be securely hashed (bcrypt) before storage. |
| NFR-2 | Sessions must be authenticated using JWT tokens. |
| NFR-3 | The UI must be responsive across desktop and mobile screen sizes. |
| NFR-4 | The system should be built on a scalable three-tier architecture. |
| NFR-5 | Journal data must remain private to the authenticated user. |

## 5. Use Cases

1. **Register** — New user creates an account.
2. **Login** — Returning user authenticates to access their journal.
3. **Add Journal Entry** — User writes an entry and tags a mood.
4. **View Insights** — User views mood trend and summary statistics.
5. **Chat with AI Companion** — User has a supportive conversation.

## 6. Target Users

Individuals who want a private, low-friction way to track their emotional
well-being over time — students, working professionals, or anyone
practicing regular self-reflection.

## 7. Constraints

- Emotion-analysis and AI reflection services are proposed features and are
  not implemented in this milestone — the UI is built to accommodate them
  once the backend is ready.
- No mobile app or offline support is in scope for this milestone.
