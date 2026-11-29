# MedMarket

**MedMarket** is a full-stack medicine discovery and marketplace web application designed to help customers discover medicines and connect with medicine vendors. It includes AI-assisted features, account authentication, medicine search, vendor inventory management, and checkout options.

> Live application: https://medmarketfrontend.vercel.app/search  
> Backend service: https://medmarket-backend-db0t.onrender.com  
> Repository: https://github.com/HarshDev-X/MedMarket

## Features

### Customer
- Account registration and login.
- Google sign-in (when configured).
- Medicine search and medicine detail browsing.
- Cart and checkout flow.
- Cash on Delivery (COD) option.
- AI-assisted chat/recommendation features (availability depends on configured API and app functionality).
- Location and weather-related features (when permissions and services are available).

### Vendor
- Vendor dashboard.
- Medicine/inventory management.
- Add, update, and remove medicine listings.
- Upload medicine images (Cloudinary configuration required).

### Admin
- Administrative dashboard and management functionality, according to the configured role and application routes.

### Integrations
- MongoDB Atlas for database hosting.
- Render for backend hosting.
- Vercel for frontend hosting.
- Groq API for AI-powered features.
- Google OAuth for sign-in.
- Cloudinary for image storage.
- Razorpay integration (verify test/live configuration before accepting payments).

## Technology Stack

- **Frontend:** React, Vite
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas, Mongoose
- **Authentication:** JWT, Google OAuth
- **AI:** Groq SDK
- **Image storage:** Cloudinary
- **Payments:** Razorpay
- **Deployment:** Vercel (frontend), Render (backend)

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

## Live Deployment

| Component | Deployment |
|---|---|
| Frontend | https://medmarketfrontend.vercel.app/search |
| Backend | https://medmarket-backend-db0t.onrender.com |
| Database | MongoDB Atlas |

## Local Development

### Prerequisites
- Node.js and npm
- MongoDB Atlas account or local MongoDB
- Credentials for integrations you intend to use (Google OAuth, Groq, Cloudinary, Razorpay)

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

Create `backend/.env` with the required variables (never commit this file):

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
GROQ_API_KEY=your_groq_api_key
GOOGLE_CLIENT_ID=your_google_oauth_client_id
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
FRONTEND_URL=http://localhost:5173
```

Start the backend:

```bash
npm start
```

The backend uses the platform-provided `PORT` when deployed and a fallback port locally, as configured in `server.js`.

### 3. Start the frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Create `frontend/.env` if your frontend code requires local environment configuration:

```env
VITE_API_URL=http://localhost:5001/api
VITE_GOOGLE_CLIENT_ID=your_google_oauth_client_id
```

> Confirm the local API port and variable names in the source before use. Do not expose backend secrets in frontend environment variables.

Start Vite:

```bash
npm run dev
```

## Deployment Notes

### Vercel
- Set the root directory to `frontend`.
- Use the Vite framework preset.
- Build command: `npm run build`.
- Output directory: `dist`.
- Configure `VITE_API_URL` to the deployed API base URL, for example `https://medmarket-backend-db0t.onrender.com/api`.
- Configure `VITE_GOOGLE_CLIENT_ID` if the frontend uses it.
- Redeploy after changing environment variables.

### Render
- Set root directory to `backend`.
- Build command: `npm install`.
- Start command: `npm start`.
- Set the backend environment variables in Render's Environment settings.
- Set `FRONTEND_URL` to the frontend origin (no path suffix).
- Check service logs after deployment.

### MongoDB Atlas
- Use a database user with a strong password and limited permissions.
- Review Network Access rules regularly; avoid unrestricted access where possible and use an appropriate allowlist strategy for your deployment.
- Never put a MongoDB connection string in frontend code or a public repository.

## Security Checklist

- [ ] Keep `.env` files out of Git.
- [ ] Check `.gitignore` includes `.env`, `.env.*` as appropriate, and excludes only intended files (keep a safe example file if needed).
- [ ] Rotate any API key or secret that was ever exposed in a public repository, screenshot, or chat.
- [ ] Use a strong, unique `JWT_SECRET`.
- [ ] Restrict MongoDB database-user permissions.
- [ ] Review MongoDB Atlas IP/network rules and remove temporary/unneeded entries.
- [ ] Keep Razorpay in test mode while testing; never expose `RAZORPAY_KEY_SECRET` to the browser.
- [ ] Verify payment signatures and payment status on the backend before marking orders paid.
- [ ] Keep Google OAuth origins restricted to the intended domains.
- [ ] Review CORS configuration and allow only the intended frontend origins.
- [ ] Validate uploads (type, size, and content where appropriate) and restrict Cloudinary upload permissions.
- [ ] Do not rely on AI output as medical diagnosis or treatment advice; show appropriate safeguards and disclaimers.
- [ ] Check dependency alerts and run `npm audit` regularly; review and fix findings rather than blindly applying changes.

## Demo Video Outline (2–3 minutes)

1. **Intro (10–15 seconds):** Introduce MedMarket and the problem it aims to address.
2. **Customer flow (30–40 seconds):** Show registration/login, search, and a medicine detail page.
3. **AI and discovery (25–30 seconds):** Demonstrate AI chat/recommendations and location/weather features if available.
4. **Cart and checkout (20–25 seconds):** Add an item to the cart and show COD or a test checkout flow. Do not use real payment credentials.
5. **Vendor flow (25–30 seconds):** Show vendor dashboard, listing management, and image upload.
6. **Admin flow (15–20 seconds):** Show available admin management tools without revealing personal data.
7. **Closing (10 seconds):** Show the live URL and briefly mention the stack.

## Suggested Screenshots

Save screenshots in a folder such as `docs/screenshots/` and use descriptive filenames:

- `home.png` — landing/home page
- `search.png` — medicine search/results
- `medicine-details.png` — medicine details
- `ai-assistant.png` — AI assistant or recommendation
- `cart-checkout.png` — cart/checkout
- `vendor-dashboard.png` — vendor dashboard
- `inventory.png` — inventory/listing management
- `admin-dashboard.png` — admin dashboard

Only include screenshots of features that are working. Blur/remove names, phone numbers, addresses, tokens, payment details, and other personal or confidential information.

## Resume Description

**MedMarket | Full-Stack Medicine Marketplace**  
- Developed a full-stack medicine marketplace using React, Node.js, Express, and MongoDB Atlas with customer, vendor, and administrative workflows.
- Integrated AI-assisted medicine discovery/chat using the Groq API and implemented medicine search, cart, and checkout workflows.
- Implemented authentication using JWT and Google OAuth, with role-based application flows.
- Integrated Cloudinary for image storage and Razorpay payment support, alongside Cash on Delivery.
- Deployed the frontend on Vercel and backend on Render, with MongoDB Atlas as the hosted database.

> Keep resume bullets aligned with features you have personally verified and can explain in an interview.

## Disclaimer

MedMarket is a medicine discovery/marketplace project. AI-generated content is informational and should not replace advice from a qualified healthcare professional. Availability, listings, and payment behavior depend on the deployed configuration and providers.

## License

Add a license file if you intend to make the repository open-source. Otherwise, clarify the repository's usage terms.
