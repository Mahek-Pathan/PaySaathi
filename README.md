# PaySaathi

PaySaathi is a digital payment safety and education companion designed to help senior citizens understand common digital-payment workflows and recognise suspicious requests.

> **Important:** PaySaathi is an educational demonstration. Payments are simulated with fictional recipients. It does not connect to banks, UPI networks, or payment gateways, and it never transfers real money.

## Problem

Digital payment interfaces and scam tactics can be confusing, especially for people who are less familiar with them. A rushed approval, an unexpected collect request, or a replaced QR sticker can lead to an unsafe decision.

## What the app provides

- Account sign-up, login, session-based authentication, and logout.
- Learning content in English, Hindi, and Marathi.
- Lessons covering payment basics, scam awareness, and safe payment habits.
- Scenario-based safety practice and quiz workflows.
- Simulated payments to a fixed list of fictional recipients.
- A transaction history for simulated transactions.
- QR practice intended for PaySaathi demonstration codes, not real payment collection.
- Accessibility support, including larger text and display preferences.
- Learning progress and quiz feedback in the app.

Some learning progress is stored locally in the browser. It is not currently synchronised across devices or accounts.

## Technology

### Frontend
- React 18
- React Router
- Vite
- Axios
- CSS

### Backend
- Node.js (ES modules)
- Express
- MongoDB and Mongoose
- Express sessions with MongoDB-backed session storage
- bcryptjs for password hashing
- express-rate-limit for authentication request throttling

## Architecture

The application is split into two independently run projects:

- **Frontend/**: React single-page application. It calls the backend API and manages page navigation, language selection, and user interactions.
- **Backend/**: Express API, MongoDB models, authentication/session middleware, and route handlers.

Main API route groups:

| Route | Purpose |
|---|---|
| GET /api/health | Health check |
| POST /api/auth/signup | Create an account |
| POST /api/auth/login | Start an authenticated session |
| POST /api/auth/logout | End the session |
| GET /api/auth/me | Return the current session user |
| GET /api/profile | Read the authenticated user's profile |
| PUT /api/profile/preferences | Update supported language/accessibility preferences |
| GET /api/lessons | List lessons; supports language and category filters |
| GET /api/lessons/:lessonId | Read one lesson |
| GET /api/transactions/recipients | List fictional demo recipients |
| POST /api/transactions/preview | Validate and preview a simulated payment |
| POST /api/transactions/simulate | Save a simulated transaction |
| GET /api/transactions | Read the signed-in user's simulated transaction history |

Authenticated routes use the session cookie. The API validates request data and returns JSON responses with appropriate HTTP status codes.

## Prerequisites

- Node.js and npm
- A MongoDB database (local MongoDB or MongoDB Atlas)
- Git

## Run locally

Open two terminals from the repository root.

### 1. Configure the backend

~~~powershell
cd Backend
npm install
Copy-Item .env.example .env
~~~

Edit Backend/.env and set the values for your environment:

| Variable | Description |
|---|---|
| PORT | Backend port; defaults to 5000 |
| NODE_ENV | Use development for local development |
| FRONTEND_ORIGIN | Frontend origin; normally http://localhost:5173 |
| MONGO_URI | MongoDB connection string |
| SESSION_SECRET | Long, random secret used to sign session cookies |

Do not commit .env or share database credentials/session secrets. Use .env.example as the template.

Start the backend:

~~~powershell
npm run dev
~~~

### 2. Start the frontend

In a second terminal, from the repository root:

~~~powershell
cd Frontend
npm install
npm run dev
~~~

Open the local URL printed by Vite, normally http://localhost:5173.

## Validation and tests

Run the backend checks:

~~~powershell
cd Backend
npm run check
~~~

This runs JavaScript syntax checks and the Node.js test suite.

Create a production frontend build:

~~~powershell
cd Frontend
npm run build
~~~

The frontend production output is written to Frontend/dist/.

## Safety and privacy boundaries

- All payment flows are simulations. No real money is moved.
- Only fictional PaySaathi demo recipients are accepted by the payment simulator.
- Never enter a real UPI PIN, OTP, bank password, card number, or other banking credential into this project.
- The QR practice flow is for demonstration codes only.
- Do not use real customer or financial data when testing.

## Known limitations

- This is a learning/demo project, not a production banking or payment application.
- There is no bank, UPI, or payment-gateway integration.
- Learning progress currently uses browser-local storage and does not sync between devices.
- The app requires a separately configured MongoDB database and backend environment.
- Local development configuration is documented here; production hosting, monitoring, and operational hardening are outside the current project scope.

## Testing status

The current local verification run completed successfully:
- Frontend production build: passed.
- Backend syntax checks and automated tests: 10 passed, 0 failed.
- Manual walkthrough of the main application workflows: completed.

Re-run the commands in **Validation and tests** after making changes; these results describe the verified development checkout, not a guarantee about every deployment environment.

## Screenshots and demonstration

Add current screenshots of the running application here before submission. Recommended captures:
1. Home page.
2. Lesson list with a language selection.
3. Safety scenario or quiz result.
4. Simulated payment confirmation with the demo-only notice.
5. Progress or accessibility view.

## AI-assisted development

AI assistance was used during development for implementation support, debugging, and review. All generated or suggested changes must be reviewed and tested by the developer.

**Code0 activity log:** Add 3–5 specific Code0 tasks actually performed in the VS Code extension, including the prompt/task, what Code0 changed or explained, and how the result was independently checked. Do not list tasks that were not performed.
