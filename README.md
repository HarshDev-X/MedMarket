# MedMarket

Online medicine marketplace built with the MERN stack (MongoDB, Express, React, Node).
Extra: JWT login, Google login, Razorpay payment, Groq AI assistant.

## Folders
- `backend/`  - Node + Express API
- `frontend/` - React (Vite) app

## Before you start
- Install Node.js (version 18 or newer).
- You need your own keys (free to make):
  - MongoDB Atlas connection link
  - Groq API key
  - Google Client ID (for Google login)
  - Razorpay test keys (for payment)

## Setup

### 1. Backend
```
cd backend
npm install
```
Copy `.env.example` to a new file named `.env` and fill the values:
```
PORT=5000
MONGO_URI=          (your MongoDB link)
JWT_SECRET=         (any long random text)
GROQ_API_KEY=
GOOGLE_CLIENT_ID=
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
FRONTEND_URL=http://localhost:5173
```
Optional: add sample data (an admin user and some medicines):
```
node seed.js
```
Start the server:
```
npm run dev
```

### 2. Frontend
```
cd frontend
npm install
```
Copy `.env.example` to `.env` and fill the values:
```
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=
VITE_RAZORPAY_KEY_ID=
```
Start the app:
```
npm run dev
```
Open http://localhost:5173

## Notes
- Do not share your `.env` files. Never put them on GitHub.
- `seed.js` makes a test admin (`admin@medmarket.in`). Change its password after the first login.
- Live demo: https://med-market-two.vercel.app
