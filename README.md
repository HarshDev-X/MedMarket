<h1 align="center">MedMarket</h1>

<p align="center">
  AI-assisted medicine discovery and marketplace with customer, vendor and admin workflows.
</p>

<p align="center">
  <a href="https://medmarketfrontend.vercel.app/search"><b>Live App</b></a> |
  <a href="https://medmarket-backend-db0t.onrender.com"><b>Backend API</b></a> |
  <a href="#features"><b>Features</b></a> |
  <a href="#local-development"><b>Run Locally</b></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/Razorpay-0C2451?style=for-the-badge&logo=razorpay&logoColor=white" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" />
  <img src="https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=black" />
</p>

---

## Overview

MedMarket is a full-stack web application that helps customers find medicines and connect with medicine vendors. Customers can search, add to cart and check out. Vendors manage their own inventory. Admins oversee the platform. An AI assistant (Groq) helps users discover medicines through chat.

## Features

### Customer
- Register and log in with email (JWT) or Google sign-in
- Medicine search and medicine detail pages
- Cart and checkout with **Razorpay** or **Cash on Delivery**
- AI-assisted chat and medicine recommendations

### Vendor
- Vendor dashboard for inventory management
- Add, update and remove medicine listings
- Medicine image uploads with **Cloudinary**

### Admin
- Administrative dashboard and platform management, controlled by role-based access

## How It Works

### Customer flow

```mermaid
flowchart LR
    A[Sign up / Log in] --> B[Search medicines]
    B --> C[View details]
    C --> D[Add to cart]
    D --> E[Checkout]
    E --> F{Payment method}
    F -->|Online| G[Razorpay]
    F -->|Cash| H[Cash on Delivery]
    G --> I[Order placed]
    H --> I
```

### Vendor flow

```mermaid
flowchart LR
    A[Vendor login] --> B[Dashboard]
    B --> C[Add medicine]
    C --> D[Upload image to Cloudinary]
    D --> E[Listing visible to customers]
    B --> F[Edit or remove listing]
```

## Architecture

```mermaid
flowchart TD
    U[Customer / Vendor / Admin] --> F[React + Vite Frontend]
    F -->|HTTPS API requests| B[Express + Node.js Backend]
    B --> D[(MongoDB Atlas)]
    B --> A[Groq AI API]
    B --> C[Cloudinary Image Storage]
    F --> G[Google OAuth]
    B --> P[Razorpay Payment API]
    F -. hosted on .-> V[Vercel]
    B -. hosted on .-> R[Render]
```

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, Google OAuth, role-based access control |
| AI | Groq API |
| Media | Cloudinary |
| Payments | Razorpay, Cash on Delivery |
| Deployment | Vercel (frontend), Render (backend) |

## Project Structure

```
MedMarket/
├── backend/     Express API, database models, authentication, integrations
├── frontend/    React + Vite web app
└── README.md
```

## Live Deployment

| Component | URL |
| --- | --- |
| Frontend | [medmarketfrontend.vercel.app](https://medmarketfrontend.vercel.app/search) |
| Backend | [medmarket-backend-db0t.onrender.com](https://medmarket-backend-db0t.onrender.com) |
| Database | MongoDB Atlas |

The backend runs on a free Render instance, so the first request after inactivity can take up to a minute.

## Local Development

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a local MongoDB
- Credentials for the integrations you want to use (Google OAuth, Groq, Cloudinary, Razorpay)

### 1. Clone the repository

```bash
git clone https://github.com/HarshDev-X/MedMarket.git
cd MedMarket
```

### 2. Start the backend

```bash
cd backend
npm install
```

Create `backend/.env` (never commit this file):

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
GROQ_API_KEY=your_groq_api_key
GOOGLE_CLIENT_ID=your_google_oauth_client_id
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
FRONTEND_URL=http://localhost:5173
```

```bash
npm start
```

### 3. Start the frontend

In a second terminal:

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```
VITE_API_URL=http://localhost:5001/api
VITE_GOOGLE_CLIENT_ID=your_google_oauth_client_id
```

```bash
npm run dev
```

The app runs at `http://localhost:5173`.

## Deployment

**Frontend (Vercel):** root directory `frontend`, Vite preset, build command `npm run build`, output directory `dist`. Set `VITE_API_URL` to the deployed backend API URL.

**Backend (Render):** root directory `backend`, build command `npm install`, start command `npm start`. Add the backend environment variables in Render's Environment settings and set `FRONTEND_URL` to the frontend origin.

## Roadmap

- [ ] Automated unit and integration tests
- [ ] CI/CD pipeline with GitHub Actions
- [ ] API documentation (Swagger / Postman collection)
- [ ] Order history and vendor analytics

## Author

**Harsh Verma**, final-year B.Tech CSE student at GLA University

[LinkedIn](https://www.linkedin.com/in/harsh-verma-dev) | [GitHub](https://github.com/HarshDev-X) | [LeetCode](https://leetcode.com/u/HarshDev-X)
