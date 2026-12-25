# HabitTrack – AI-Based Daily Habit Tracker (MERN)

## Run locally
```bash
# 1. Backend
cd server && cp .env.example .env   # edit MONGO_URI and JWT_SECRET
npm install && npm run dev          # http://localhost:5000

# 2. Frontend (new terminal)
cd client && npm install && npm run dev   # http://localhost:5173
```

## API
| Method | Route | Description |
|---|---|---|
| POST | /api/auth/signup | Register |
| POST | /api/auth/login | Login, returns JWT |
| GET/POST | /api/habits | List / create habits |
| PUT/DELETE | /api/habits/:id | Update / delete |
| POST | /api/habits/:id/toggle | Mark / unmark a date `{date: "YYYY-MM-DD"}` |

## Deploy
- Backend → Render (root `server`, start `npm start`, env: MONGO_URI (Atlas), JWT_SECRET, CLIENT_URL)
- Frontend → Netlify/Vercel (root `client`, build `npm run build`, publish `dist`, env: VITE_API_URL=https://<render-url>/api)

## AI insights
`client/src/utils/aiInsights.js` – rule-based analysis of the last 28 days: best/worst weekday, weekday vs weekend, weakest habit, streaks, and daily nudges.
