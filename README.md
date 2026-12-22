# PaySaathi

**Understand before you tap. Stay confident with every digital payment.**

PaySaathi is a digital payment safety and education companion designed for senior citizens. It helps users understand digital payment concepts, practise identifying suspicious payment situations and learn how to stay safe while using digital payments.

## 1. Problem Statement

Senior citizens may find digital payment applications difficult to understand and may be vulnerable to payment-related mistakes, misleading requests and online scams.

## 2. Solution

PaySaathi provides a simple, accessible learning experience that helps users build confidence before interacting with digital payments.

It focuses on education and awareness rather than processing real financial transactions.

## 3. Key Features

- **Multilingual interface:** Supports English, Hindi and Marathi.
- **Digital payment lessons:** Educational content explaining digital payment concepts.
- **Before You Tap:** Simulated payment scenarios that help users understand payment requests before taking action.
- **Scam Awareness Practice:** Interactive scenarios with feedback to help users recognise suspicious situations.
- **Safety Centre:** Practical safety guidance and access to the cybercrime reporting portal.
- **Voice guidance:** Uses browser speech synthesis where supported by the device and browser.
- **Authentication:** Signup, login, logout and profile preferences.
- **Simulated payment workflow:** Demonstrates a payment flow using fictional recipients without transferring real money.
- **Learning progress:** Tracks lesson and quiz progress in the browser.

## 4. Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| API communication | Axios, REST APIs |
| Authentication | Session-based authentication |
| Development tools | VS Code, Code0, Git, GitHub |

## 5. Application Architecture

PaySaathi follows a client-server architecture.

- **Frontend:** React provides the user interface, navigation, multilingual experience and interactive learning features.
- **Backend:** Express.js provides REST API endpoints for authentication, profile preferences, lessons and simulated transactions.
- **Database:** MongoDB stores application data through Mongoose models.

### Main Backend API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Backend health check |
| POST | `/api/auth/signup` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| POST | `/api/auth/logout` | End the session |
| GET | `/api/auth/me` | Retrieve current user |
| GET | `/api/profile` | Retrieve profile |
| PUT | `/api/profile/preferences` | Update preferences |
| GET | `/api/lessons` | Retrieve lessons |
| GET | `/api/lessons/:lessonId` | Retrieve a lesson |
| GET | `/api/transactions/recipients` | Retrieve practice recipients |
| POST | `/api/transactions/preview` | Preview a simulated transaction |
| POST | `/api/transactions/simulate` | Run a simulated transaction |
| GET | `/api/transactions` | Retrieve transaction history |

## 6. Project Structure

```text
PaySaathi/
│
├── Backend/
│   ├── data/
│   │   └── lessonSeeds.js
│   ├── middleware/
│   │   └── requireAuth.js
│   ├── models/
│   │   ├── Lesson.js
│   │   ├── Transaction.js
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── lessons.js
│   │   ├── profile.js
│   │   └── transactions.js
│   ├── test/
│   │   └── lessons.test.js
│   ├── .env.example
│   ├── app.js
│   ├── package.json
│   ├── package-lock.json
│   ├── seedLessons.js
│   └── server.js
│
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AppLayout.jsx
│   │   │   └── FeatureCard.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── LanguageContext.jsx
│   │   ├── data/
│   │   │   ├── beforeYouTapScenarios.js
│   │   │   └── beforeYouTapTranslations.js
│   │   ├── i18n/
│   │   │   └── translations.js
│   │   ├── pages/
│   │   │   ├── AuthPage.jsx
│   │   │   ├── BeforeYouTapPage.jsx
│   │   │   ├── ContactsPage.jsx
│   │   │   ├── HistoryPage.jsx
│   │   │   ├── HomePage.jsx
│   │   │   ├── InformationPage.jsx
│   │   │   ├── LessonDetailPage.jsx
│   │   │   ├── LessonsPage.jsx
│   │   │   ├── PayPage.jsx
│   │   │   ├── ProgressPage.jsx
│   │   │   ├── SafetyCentrePage.jsx
│   │   │   └── ScanPage.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── learningProgress.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── screenshots/
│   ├── home.png
│   ├── lessons.png
│   ├── lesson-detail.png
│   ├── pay.png
│   ├── scan-qr.png
│   ├── contacts.png
│   ├── history.png
│   ├── scam-awareness.png
│   ├── progress.png
│   ├── safety-centre.png
│   ├── home-hindi.png
│   └── home-marathi.png
│
├── .gitignore
└── README.md
```

## 7. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB database (local MongoDB or MongoDB Atlas)
- Git

### Step 1: Clone the repository

```bash
git clone -b release/paysaathi https://github.com/Mahek-Pathan/PaySaathi.git
cd PaySaathi
```

### Step 2: Configure the backend

```bash
npm --prefix Backend ci
```

Create a `.env` file inside the `Backend` directory using `.env.example` as a template.

Configure the following environment variables:

```env
PORT=5000
NODE_ENV=development
FRONTEND_ORIGIN=http://localhost:5173
MONGO_URI=your_mongodb_connection_string
SESSION_SECRET=your_secure_session_secret
```

Use your own MongoDB connection string and a secure session secret. Do not commit `.env` or expose credentials.

### Step 3: Start the backend

```bash
npm --prefix Backend run dev
```

The backend runs on port 5000 by default.

### Step 4: Install and start the frontend

Open another terminal in the project root:

```bash
npm --prefix Frontend ci
npm --prefix Frontend run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## 8. Testing and Verification

The following checks were performed during development:

- Backend automated checks: **10 tests passed, 0 failed**.
- Frontend production build completed successfully.
- Backend MongoDB connection verified.
- Signup, login and logout manually tested.
- Lesson navigation and learning content manually tested.
- Scam-awareness scenarios and feedback manually tested.
- Safety Centre and cybercrime reporting link checked.
- English, Hindi and Marathi language switching tested.
- Simulated payment workflow manually tested.
- Backend and frontend dependency installation completed with zero reported vulnerabilities during the release checks.

## 9. Code0-Assisted Development Experience

Code0 was used through the VS Code extension as a development assistant. I reviewed its suggestions, ran commands, inspected implementation changes and independently verified the resulting application.

### Development Activity 1: Backend Setup and Health API

- **Task:** Establish the Express backend and implement a health-check endpoint.
- **Code0 contribution:** Assisted with backend setup, route implementation and automated test creation.
- **Independent verification:** Checked the health endpoint and ran the backend automated checks.
- **Outcome:** Backend startup and health-check functionality verified.

### Development Activity 2: Database Models and Integration

- **Task:** Structure application data and connect the backend to MongoDB.
- **Code0 contribution:** Assisted with Mongoose models and database integration.
- **Independent verification:** Confirmed the MongoDB connection and ran backend checks.
- **Outcome:** Database integration and application data models implemented.

### Development Activity 3: Authentication and REST APIs

- **Task:** Implement authentication, profile, lesson and transaction APIs.
- **Code0 contribution:** Assisted with route implementation, middleware and request validation.
- **Independent verification:** Manually tested signup, login, logout, lesson access and the simulated payment workflow.
- **Outcome:** Core backend workflows implemented and manually exercised.

### Development Activity 4: React Interface and Multilingual Experience

- **Task:** Build the frontend pages, reusable components and language support.
- **Code0 contribution:** Assisted with React components, page implementation, application context and translations.
- **Independent verification:** Ran the production build and manually tested navigation and English, Hindi and Marathi language switching.
- **Outcome:** Functional multilingual React application.

### Development Activity 5: Testing and Release Preparation

- **Task:** Verify the application and prepare a release version.
- **Code0 contribution:** Assisted with debugging, implementation refinement and development workflow.
- **Independent verification:** Ran backend tests, frontend production build, dependency installation and manual application checks.
- **Outcome:** Release branch prepared and pushed to GitHub.

## 10. Screenshots and Demo

Screenshots of the application can be added here to demonstrate:

### Home Dashboard
![Home](screenshots/home.png)

### Digital Payment Lessons
![Lessons](screenshots/lessons.png)

### Lesson Details
![Lesson Detail](screenshots/lesson-detail.png)

### Payment Practice
![PaySaathi Payment Practice](screenshots/pay.png)

### QR Scanning
![QR Scanner](screenshots/scan-qr.png)

### Contacts
![Contacts](screenshots/contacts.png)

### Transaction History
![History](screenshots/history.png)

### Scam Awareness Practice
![Scam Awareness](screenshots/scam-awareness.png)

### Learning Progress
![Progress](screenshots/progress.png)

### Safety Centre
![Safety Centre](screenshots/safety-centre.png)

### Multilingual Support

**English**

![English](screenshots/home.png)

**Hindi**

![Hindi](screenshots/home-hindi.png)

**Marathi**

![Marathi](screenshots/home-marathi.png)

## 11. Known Limitations

- Payment operations are simulations only. No real UPI, bank or payment gateway integration is implemented.
- Learning progress is stored in browser local storage and is not currently synchronised with individual user accounts.
- Voice guidance depends on browser and device speech-synthesis support.
- The application is an educational prototype, not a production financial application.

## 12. Future Improvements

- Synchronise learning progress with user accounts.
- Add more regional languages and educational content.
- Improve accessibility and voice-guided interactions.
- Expand scam-awareness scenarios.
- Add further automated integration and end-to-end tests.

## 13. Repository

GitHub: https://github.com/Mahek-Pathan/PaySaathi

**Branch:** `release/paysaathi`

---

Developed as part of the Software Developer Intern technical assessment for Frigga Cloud Labs.
