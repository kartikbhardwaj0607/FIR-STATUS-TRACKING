# BhopalFIR — FIR Status Tracking System

A full-stack, real-time FIR and Complaint tracking system scoped exclusively to Bhopal, Madhya Pradesh. Built with React, Node.js, MongoDB, and Socket.IO.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite + Tailwind CSS |
| Backend | Node.js + Express |
| Database | MongoDB (Mongoose) |
| Real-time | Socket.IO |
| Auth | JWT (client) + .env credentials (admin) |

---

## Default Admin Credentials

```
Email:    admin@bhopalpolice.gov.in
Password: Admin@1234
```

> Change these in `backend/.env` before deploying to production.

---

## Prerequisites

- Node.js v18+ (https://nodejs.org)
- MongoDB running locally on port 27017, OR a MongoDB Atlas URI

---

## Run Locally

### 1. Clone / Navigate to Project

```bash
cd REVIEW2
```

### 2. Start the Backend (Terminal 1)

```bash
cd backend
npm install
# Copy and edit .env
copy .env.example .env
npm run dev
```

Backend runs at: `http://localhost:5000`

### 3. Start the Frontend (Terminal 2)

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## Project Structure

```
REVIEW2/
├── backend/
│   ├── src/
│   │   ├── config/          # DB + station constants
│   │   ├── controllers/     # authController, firController
│   │   ├── middleware/      # auth (JWT), errorHandler
│   │   ├── models/          # User, FIR (Mongoose)
│   │   ├── routes/          # auth.js, fir.js
│   │   └── socket/          # Socket.IO handlers
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/      # Navbar, StatusBadge
│   │   ├── context/         # AuthContext, SocketContext
│   │   ├── pages/           # Landing, ClientAuth, AdminLogin, ...
│   │   └── utils/           # api.js (axios)
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

---

## API Endpoints

### Auth
| Method | Endpoint | Access |
|---|---|---|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |
| POST | /api/auth/admin/login | Public |
| GET | /api/auth/me | Private |

### FIR
| Method | Endpoint | Access |
|---|---|---|
| GET | /api/fir/meta | Public |
| POST | /api/fir | Client |
| GET | /api/fir/mine | Client |
| GET | /api/fir/:id | Client (own) / Admin |
| GET | /api/fir | Admin |
| GET | /api/fir/stats | Admin |
| PATCH | /api/fir/:id/decide | Admin |
| PATCH | /api/fir/:id/status | Admin |

---

## FIR Number Format

Each FIR is auto-assigned a unique number: `BPL-YYYY-XXXXXX`

Example: `BPL-2024-000001`

---

## Status Flow

```
Pending → Under Review → Accepted / On Hold / Rejected
              ↓ (if Accepted)
       Inspector Assigned → Investigation Started
              ↓
       Action Taken → Evidence Collected → In Progress → Resolved
```

---

## Deploy to Production

### Backend — Render

1. Push `backend/` to a GitHub repo
2. Create a new **Web Service** on [render.com](https://render.com)
3. Set environment variables from `.env.example`
4. Set `MONGODB_URI` to your MongoDB Atlas connection string
5. Build command: `npm install`
6. Start command: `node server.js`

### Frontend — Vercel

1. Push `frontend/` to a GitHub repo
2. Import project on [vercel.com](https://vercel.com)
3. Framework: **Vite**
4. Set environment variable:
   ```
   VITE_API_URL=https://your-render-backend-url.onrender.com
   ```
5. Update `vite.config.js` proxy target to your Render URL for production

### MongoDB Atlas

1. Create free cluster on [cloud.mongodb.com](https://cloud.mongodb.com)
2. Whitelist all IPs (0.0.0.0/0) for Render compatibility
3. Get connection string and set as `MONGODB_URI` in Render env vars

---

## Security Notes

- Admin credentials are stored only in backend `.env` — never committed to source code
- All client routes are JWT-protected
- Rate limiting: 200 requests / 15 minutes per IP
- Helmet.js HTTP security headers enabled
- bcryptjs password hashing (12 salt rounds)

---

## Bhopal Police Stations

The system includes all 55 Bhopal police stations as a static config file at `backend/src/config/constants.js`.
