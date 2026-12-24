# PulseLog — Service Incident & Runbook Tracker

PulseLog is a full-stack MERN application built for engineering and DevOps teams to log production incidents, attach quick runbook mitigation notes, track resolution progress, and monitor service health metrics in one place.

## Features

- **Incident Logging**: Create incidents with title, affected service, severity (`low`, `medium`, `high`, `critical`), description, and runbook mitigation notes.
- **Lifecycle Management**: Transition incidents across `open`, `investigating`, and `resolved` states with automatic `resolvedAt` timestamp tracking.
- **Live Filtering & Metrics**: Filter incidents by status, severity, or keyword search, and view aggregate counts and average resolution time.
- **Validation & Error Handling**: Structured Express middleware for request validation, invalid ObjectId handling, and clean JSON error responses.
- **API Health Indicator**: Real-time frontend indicator showing backend connectivity.

## Tech Stack

- **Frontend**: React 18, Vite, CSS3
- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas with Mongoose ODM
- **Testing**: Node.js built-in test runner (`node:test`, `node:assert`)

## Architecture

```text
pr/
├── client/                  # React + Vite frontend
│   └── src/
│       ├── api/             # Fetch wrapper for /api/incidents
│       └── components/      # Header, StatsBar, IncidentForm, IncidentList
└── server/                  # Express + Mongoose backend
    ├── config/              # MongoDB connection setup
    ├── controllers/         # Incident CRUD & stats handlers
    ├── middleware/          # Validation and centralized error handling
    ├── models/              # Mongoose Incident schema
    ├── routes/              # /api/incidents router
    └── tests/               # API integration tests
```

## Setup & Installation

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd pr
```

### 2. Configure the backend

```bash
cd server
npm install
cp .env.example .env
```

Edit `server/.env` and replace `<db_password>` with your MongoDB Atlas database user password:

```env
PORT=5000
MONGO_URI=mongodb+srv://ns24492449_db_user:<db_password>@cluster0.xr6ddiw.mongodb.net/pulselog?retryWrites=true&w=majority
CLIENT_ORIGIN=http://localhost:5173
```

### 3. Configure the frontend

```bash
cd ../client
npm install
```

## Running the Application

Start the backend server (from `server/`):

```bash
npm run dev
```

Start the frontend dev server (from `client/`):

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

### Running Tests

From `server/`:

```bash
npm test
```

## Screenshots / Demo

_Add 2–3 screenshots of the running application here (dashboard, creating an incident, filtered view) before submitting._

## AI Development Experience (Code0)

During development, the **Code0 VS Code Extension** (`frigga.code0`) was used to implement and test key middle-layer features:

1. **Incident Statistics Aggregation (`server/controllers/incidentController.js`)**
   - *How Code0 helped*: Implemented `getIncidentStats` to query MongoDB for total, open, investigating, resolved, critical-open counts, and average resolution time in minutes.
   - *Independent verification*: Tested `/api/incidents/stats` against sample open and resolved documents and verified the math.
   - *Outcome*: Live metrics endpoint powering the dashboard summary cards.

2. **Request Validation Middleware (`server/middleware/validateIncident.js`)**
   - *How Code0 helped*: Added pre-controller validation for required fields (`title`, `service`) and enum checks (`severity`, `status`).
   - *Independent verification*: Sent malformed `POST` and `PATCH` payloads and confirmed `400 Bad Request` responses with clear error details.
   - *Outcome*: Clean, predictable API error handling before database writes.

3. **Stats Summary & Filter Bar UI (`client/src/components/StatsBar.jsx`)**
   - *How Code0 helped*: Built the responsive 4-card summary grid and search/status/severity filter controls wired to `App.jsx`.
   - *Independent verification*: Verified that typing in search and changing dropdowns triggers filtered `/api/incidents` queries and updates the list.
   - *Outcome*: Fast, interactive incident triage workflow.

4. **API Integration Tests (`server/tests/incidents.test.js`)**
   - *How Code0 helped*: Generated integration tests using `node:test` and `node:assert/strict` covering health check, validation errors, and full CRUD lifecycle.
   - *Independent verification*: Executed `npm test` in `server/` and reviewed every assertion.
   - *Outcome*: Automated regression coverage for core API workflows.

## Known Limitations

- Single-workspace view without user authentication (designed for internal team triage).
- No real-time WebSocket push; UI refreshes data after each mutation.
