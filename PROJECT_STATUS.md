# PaySaathi Project Status

**Status date:** 21 December 2026  
**Repository:** `Mahek-Pathan/PaySaathi`  
**Branch:** `main`

## Purpose and MVP

PaySaathi is a digital-payment safety and education companion for senior citizens. It aims to help older adults understand digital payments, pause before approving a payment, recognise common UPI scams, and find emergency safety guidance.

The requested MVP areas are:

1. Home dashboard
2. Before You Tap payment education
3. Digital payment lessons
4. Scam-awareness quiz
5. Emergency Safety Centre

The intended content languages are English, Hindi, and Marathi. These are product requirements; the current app does not yet deliver these user-facing features.

## Current architecture and folder structure

This is a MERN-style repository split into two independently managed Node projects:

```text
PaySathi/
├── Backend/
│   ├── config/
│   │   └── db.js               # Mongoose connection from MONGO_URI
│   ├── controllers/            # Empty; no feature controllers yet
│   ├── middleware/             # Empty
│   ├── models/
│   │   ├── Lesson.js
│   │   ├── Scenario.js
│   │   └── UserProgress.js
│   ├── routes/
│   │   └── health.js
│   ├── test/
│   │   ├── health.test.js
│   │   └── models.test.js
│   ├── app.js                  # Express app and /api router mount
│   ├── server.js               # Loads dotenv, connects DB, then listens
│   ├── package.json
│   └── package-lock.json
├── Frontend/
│   ├── public/                 # Empty
│   ├── src/
│   │   ├── components/         # Empty
│   │   ├── data/               # Empty
│   │   ├── pages/              # Empty
│   │   ├── services/
│   │   │   └── api.js          # Shared Axios client
│   │   ├── App.jsx             # Empty render shell (returns null)
│   │   └── main.jsx            # React entry, BrowserRouter, StrictMode
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── package-lock.json
├── .gitignore
└── README.md
```

The backend uses Express, CORS, dotenv, Mongoose, and Nodemon. The frontend uses React, Vite, React Router, and Axios. The root `.gitignore` excludes `.env`, `node_modules`, and generated build output. `Backend/.env` is local configuration and is intentionally not documented here.

## Completed work and evidence

- **React/Vite foundation:** Frontend package scripts and entry files exist; `BrowserRouter` wraps the app. Vite production build succeeded after the Router 7 migration.
- **Express foundation:** Express app is mounted with CORS and has a server startup script.
- **Health endpoint:** `GET /api/health` returns HTTP 200 and `{ "success": true, "message": "PaySaathi backend is healthy" }`. The automated HTTP test passed.
- **Database connection setup:** Mongoose startup waits for `connectDB()` before listening. The user reports that the backend most recently logged `Connected to MongoDB` and started listening on port 5000. The final health response was independently checked with `Invoke-RestMethod` and returned the expected success and message. Do not infer this means every future Atlas connection is guaranteed.
- **Mongoose models:** Lesson, Scenario, and anonymous UserProgress schemas and validation tests exist. No routes currently use them.
- **Dependency upgrade:** Current backend and frontend npm audits each reported zero vulnerabilities. The backend test/check passed all four tests, and the frontend production build succeeded. The resolved versions are listed below.
- **Atlas diagnostic history:** A prior read-only connection attempt after the upgrade failed with a sanitized `MongooseServerSelectionError` containing OpenSSL `ERR_SSL_TLSV1_ALERT_INTERNAL_ERROR` for underlying MongoNetworkErrors. The cause was not conclusively determined. A later successful startup was reported by the user; the successful health response was then verified.

These are foundation milestones, **not completion of the requested PaySaathi product features**.

## Current direct dependency versions

Versions resolved in the installed dependency tree:

| Project | Package | Version |
|---|---|---:|
| Backend | cors | 2.8.6 |
| Backend | dotenv | 16.6.1 |
| Backend | express | 4.22.3 |
| Backend | mongoose | 9.13.6 |
| Backend | mongodb (via Mongoose) | 7.9.1 |
| Backend | nodemon | 3.1.11 |
| Backend | minimatch (via Nodemon) | 3.1.5 |
| Frontend | @vitejs/plugin-react | 4.7.0 |
| Frontend | axios | 1.22.0 |
| Frontend | react | 18.3.1 |
| Frontend | react-dom | 18.3.1 |
| Frontend | react-router | 7.18.8 |
| Frontend | vite | 6.4.6 |

These are the versions inspected after installation; declared ranges and exact pins are in each package manifest.

## Commands

Run from the repository root in separate terminals:

```powershell
npm --prefix Backend run dev
npm --prefix Frontend run dev
```

Backend syntax checks and automated tests:

```powershell
npm --prefix Backend run check
```

Frontend production build:

```powershell
npm --prefix Frontend run build
```

Install dependencies if needed:

```powershell
npm --prefix Backend install
npm --prefix Frontend install
```

The backend requires a valid private `MONGO_URI` in `Backend/.env`; never paste that URI into tickets, logs, or this document. The backend exits without starting Express if the database connection fails.

## Implemented API

Only one endpoint is currently implemented:

| Method | Path | Verified behavior |
|---|---|---|
| GET | `/api/health` | HTTP 200; JSON success flag and `"PaySaathi backend is healthy"` message |

There are no lesson, scenario, quiz, progress, or safety-guide API routes yet.

## Pending work, ordered by urgency

1. **Build the user-facing MVP.** Implement the dashboard, Before You Tap guidance, digital-payment lessons, scam-awareness quiz, and emergency safety centre. Keep language choice and accessibility needs central to each feature.
2. **Add API and persistence for content and progress.** Create lesson/scenario/progress routes and controllers, validation, and tests. The schemas exist but are not yet connected to routes.
3. **Implement and test language support.** Provide complete English, Hindi, and Marathi UI and content; current schemas only allow language codes and no localized content has been entered.
4. **Address setup limitations before broader use.** Ensure dotenv is loaded before app configuration reads `FRONTEND_ORIGIN`. Improve database error reporting so the underlying cause can be diagnosed without exposing credentials. Review the Mongoose `validateSync()` deprecation warnings in tests before a future Mongoose 10 upgrade.
5. **Test operational behavior end-to-end.** Verify Atlas connection and health check from the intended development/deployment network, then test frontend-to-backend requests, route behavior, accessibility, and failure states.
6. **Expand automated coverage.** Existing tests cover the health response and basic schema validation; no feature/API integration tests exist.

## Known issues and limitations

- `Frontend/src/App.jsx` returns `null`; there is no visible application UI yet.
- The frontend currently has no screens, pages, or product navigation beyond the router wrapper.
- Backend models are not used by routes, and no content seed data exists.
- Anonymous progress schemas do not yet define the workflow for assigning or retaining an anonymous UUID.
- `Backend/server.js` imports `app.js` before calling `dotenv.config()`. Since `app.js` reads `FRONTEND_ORIGIN` at import time, custom `.env` values may not be applied there; the default localhost origin masks this in the common local setup.
- `Backend/config/db.js` wraps errors with a `cause`, but startup currently prints only the wrapper message, which can hide useful nested diagnostic details.
- The four backend tests pass, but Mongoose 9 prints warnings that `Document.prototype.validateSync()` is deprecated and will be removed in Mongoose 10.
- Previous Atlas startup failed with a TLS alert; a subsequent successful connection and health response were reported/verified. Network-specific reliability remains an operational consideration.
- No accessibility audit, browser-based UI test, deployment, or production-readiness review has been performed.

## Exact next development task

**Create the accessible frontend application shell and shared navigation, then implement the Home dashboard as the first real screen.** Replace the null-rendering `App.jsx` with a minimal route-based layout using React Router 7, establish reusable high-contrast/large-text navigation patterns, and add focused UI verification. Keep lesson, quiz, and safety features for later tasks rather than pretending they exist.

This is a recommended next task, not work already implemented.
