# BioTwin — AI Digital Twin for BMI Prevention

A MERN stack app that builds a live "digital twin" from a user's BMI history:
tracks weight/BMI over time, fits a trend line, projects BMI 12 weeks forward,
scores prevention risk, and gives plain-language recommendations. Animated
React/Tailwind/Framer Motion frontend with a signature glowing avatar that
reflects the user's current BMI category.

## Stack
- **Frontend:** React (Vite), Tailwind CSS, Framer Motion, Recharts, React Router, Axios
- **Backend:** Node.js, Express, JWT auth, bcrypt
- **Database:** MongoDB (Mongoose)

## Folder structure
```
ai-digital-twin-bmi/
├── backend/
│   ├── config/db.js
│   ├── controllers/        # authController, bmiController, twinController
│   ├── middleware/auth.js  # JWT protect middleware
│   ├── models/             # User, BMIRecord, DigitalTwin
│   ├── routes/              # authRoutes, bmiRoutes, twinRoutes
│   ├── utils/               # bmiCalculator.js, predictionEngine.js
│   ├── server.js
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── api/axios.js
│   │   ├── context/AuthContext.jsx
│   │   ├── components/     # Navbar, BMICard, TwinAvatar, TrendChart, AnimatedBackground
│   │   ├── pages/           # Landing, Login, Register, Dashboard, DigitalTwin
│   │   ├── App.jsx, main.jsx, index.css
│   └── .env.example
├── databases/    # put DB seed scripts / mongodump exports here
├── screenshots/  # put UI screenshots here for your README/report
└── README.md
```

## Setup

### 1. MongoDB
Install MongoDB locally or create a free cluster on MongoDB Atlas. Copy the
connection string.

### 2. Backend
```bash
cd backend
npm install
cp .env.example .env
# edit .env: set MONGO_URI and a strong JWT_SECRET
npm run dev
```
Runs on `http://localhost:5000`. Health check: `GET /api/health`.

### 3. Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Runs on `http://localhost:5173`.

## API Reference

| Method | Route              | Auth | Description                          |
|--------|---------------------|------|---------------------------------------|
| POST   | /api/auth/register   | No   | Create account, returns JWT           |
| POST   | /api/auth/login       | No   | Log in, returns JWT                   |
| GET    | /api/auth/me           | Yes  | Get current user profile              |
| PUT    | /api/auth/me           | Yes  | Update profile fields                 |
| POST   | /api/bmi                | Yes  | Log a new BMI reading                 |
| GET    | /api/bmi                | Yes  | Get all readings (sorted ascending)   |
| GET    | /api/bmi/latest         | Yes  | Get most recent reading               |
| DELETE | /api/bmi/:id            | Yes  | Delete a reading                      |
| POST   | /api/twin/sync           | Yes  | Recompute twin from BMI history       |
| GET    | /api/twin                | Yes  | Get current twin state                |

## How the "AI" prediction works
`backend/utils/predictionEngine.js` fits an ordinary least-squares linear
regression over the user's logged weight-vs-time points, then projects that
trend 12 weeks forward to estimate future weight/BMI. A composite risk score
(0–100) combines current BMI category, trend direction, and self-reported
activity level. This is a transparent, explainable statistical model — good
for a placement project because you can describe exactly how it works in an
interview, and it's honest that it isn't a medical diagnostic tool.

## Ideas to extend for your portfolio
- Swap the linear regression for a small time-series model (e.g. Holt's
  linear trend, or a simple LSTM in Python via a microservice) to talk about
  ML in interviews.
- Add email/SMS reminders (node-cron + nodemailer) to log weight weekly.
- Add a body measurements module (waist, hip) for a WHR-based risk score.
- Deploy: frontend on Vercel/Netlify, backend on Render/Railway, DB on
  MongoDB Atlas. Put live demo + screenshots in this README for recruiters.

## Notes
This project provides general wellness estimates for educational purposes
and is not medical advice.
