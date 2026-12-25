# PulseLog — Service Incident & Runbook Tracker

PulseLog is a small MERN stack app I built to log production incidents, keep quick runbook notes handy, and track resolution status without digging through Slack threads.

## What it does

- **Log incidents**: Add an incident with a title, service name (`payments-upi`, `auth-otp`, etc.), severity (`low`, `medium`, `high`, `critical`), description, and a short runbook/mitigation note.
- **Track status**: Move incidents between `open`, `investigating`, and `resolved`. When marked `resolved`, `resolvedAt` is saved automatically so average resolution time stays accurate.
- **Search & filter**: Filter by status, severity, or search by keyword across title, service, and description.
- **Live stats**: Shows total incidents, open count, open critical incidents, and average resolution time in minutes.
- **Validation & error handling**: Rejects missing fields or invalid enum values with `400` JSON responses and handles malformed MongoDB IDs cleanly.

## Tech Stack

- **Frontend**: React 18, Vite, plain CSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas (Mongoose)
- **Testing**: Node's built-in `node:test` and `node:assert/strict`

## Folder Structure

```text
pr/
├── client/                  # React + Vite frontend
│   └── src/
│       ├── api/             # Fetch helpers for /api/incidents
│       └── components/      # Header, StatsBar, IncidentForm, IncidentList
└── server/                  # Express + Mongoose backend
    ├── config/              # MongoDB connection
    ├── controllers/         # CRUD + stats aggregation handlers
    ├── middleware/          # Request validation and error handler
    ├── models/              # Incident Mongoose schema
    ├── routes/              # /api/incidents routes
    └── tests/               # Unit and API integration tests
```

## Setup & Running Locally

### 1. Clone the repo

```bash
git clone https://github.com/User-Nitish/frigga-cloud.git
cd frigga-cloud
```

### 2. Backend setup

```bash
cd server
npm install
cp .env.example .env
```

Update `server/.env` with your MongoDB Atlas connection string:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/pulselog?retryWrites=true&w=majority
CLIENT_ORIGIN=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend setup

In another terminal:

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

### Running Tests

Make sure the backend server is running, then from `server/`:

```bash
npm test
```

## Screenshots

### Dashboard & Incident List
![PulseLog Dashboard](docs/screenshots/dashboard.png)

### Filtered View (Search / Severity)
![Filtered Incidents](docs/screenshots/filtered.png)

### Form Validation Error
![Validation Error](docs/screenshots/validation.png)

## How I Used Code0 (`frigga.code0`)

I built the base Express server, MongoDB schema, and React form/list first, then used the **Code0 VS Code extension** for four specific parts in the middle and verified each one myself:

1. **Stats Aggregation (`server/controllers/incidentController.js`)**
   - *What Code0 helped with*: Wrote `getIncidentStats` using Mongoose queries/aggregation to calculate total, open, investigating, resolved, open critical count, and average resolution time in minutes.
   - *What I verified*: Created a few test incidents, marked one as resolved, and hit `GET /api/incidents/stats` to check the numbers matched.
   - *Result*: Live summary metrics on the dashboard.

2. **Request Payload Validation (`server/middleware/validateIncident.js`)**
   - *What Code0 helped with*: Added `validateIncidentPayload` to check required fields (`title`, `service`) on `POST` and valid `severity`/`status` enums on both `POST` and `PATCH`.
   - *What I verified*: Tested bad payloads (empty title, wrong severity string) and confirmed it returned `400` with a clear `details` array, plus wrote unit tests in `server/tests/validateIncident.test.js`.
   - *Result*: Bad requests fail fast before touching MongoDB.

3. **Stats Cards & Filter Bar (`client/src/components/StatsBar.jsx`)**
   - *What Code0 helped with*: Built the 4 summary cards and the search + status + severity filter bar wired to `App.jsx`.
   - *What I verified*: Typed search terms and switched dropdowns in the browser to confirm `/api/incidents` query params updated the list properly.
   - *Result*: Quick filtering and triage in one view.

4. **API Integration Tests (`server/tests/incidents.test.js`)**
   - *What Code0 helped with*: Added integration tests with `node:test` covering `/api/health`, `400` validation errors, and a full `POST -> GET -> PATCH -> DELETE` flow.
   - *What I verified*: Ran `npm test` against the live server and MongoDB Atlas; all 6 tests passed.
   - *Result*: Repeatable smoke test for the main API flows.

## Known Limitations

- No user login/auth yet (intended as an internal team board).
- Data refreshes after actions rather than over WebSockets.
