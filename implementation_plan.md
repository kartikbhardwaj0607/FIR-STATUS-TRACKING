# FIR Status Tracking System — Bhopal

A full-stack real-time FIR and Complaint tracking system scoped to Bhopal, India, with a dark, premium UI inspired by the provided design references.

---

## Overview

The system has two portals — **Client** and **Admin** — sharing a single React frontend with role-based routing, a Node.js/Express backend, MongoDB for persistence, and Socket.IO for real-time push updates.

---

## Proposed Changes

### Project Structure

```
REVIEW2/
├── backend/                  # Node.js + Express + Socket.IO
│   ├── src/
│   │   ├── config/           # DB, constants (stations list)
│   │   ├── models/           # Mongoose schemas
│   │   ├── routes/           # REST API routes
│   │   ├── middleware/        # Auth (JWT), error handler
│   │   ├── controllers/      # Business logic
│   │   └── socket/           # Socket.IO event handlers
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/                 # React + Vite + Tailwind CSS
│   ├── src/
│   │   ├── components/       # Shared UI components
│   │   ├── pages/            # Route-level pages
│   │   │   ├── Landing.jsx
│   │   │   ├── ClientAuth.jsx
│   │   │   ├── AdminLogin.jsx
│   │   │   ├── ClientDashboard.jsx
│   │   │   ├── FileFIR.jsx
│   │   │   ├── TrackFIR.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── context/          # Auth + Socket context
│   │   ├── hooks/            # useSocket, useAuth
│   │   └── utils/            # API client (axios), helpers
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

---

### Backend

#### [NEW] `backend/src/models/User.js`
Client accounts: name, email, phone, password (bcrypt), role.

#### [NEW] `backend/src/models/FIR.js`
Fields: firNumber (auto-generated), type (FIR | Complaint), clientId, title, description, station (one of Bhopal stations), statusLog (array of {status, note, timestamp, updatedBy}), currentStatus, assignedInspector, createdAt.

**Status enum:** `Pending`, `Under Review`, `On Hold`, `Accepted`, `Rejected`, `Inspector Assigned`, `Investigation Started`, `Action Taken`, `Evidence Collected`, `In Progress`, `Resolved`

#### [NEW] `backend/src/routes/auth.js`
- `POST /api/auth/register` — client registration  
- `POST /api/auth/login` — client login (JWT)  
- `POST /api/auth/admin/login` — admin login (hardcoded credentials, JWT with role=admin)

#### [NEW] `backend/src/routes/fir.js`
- `POST /api/fir` — file new FIR/Complaint (client)  
- `GET /api/fir/mine` — get own FIRs (client)  
- `GET /api/fir/:id` — get single FIR with full status log  
- `GET /api/fir` — get all FIRs (admin)  
- `PATCH /api/fir/:id/status` — update status (admin)  
- `PATCH /api/fir/:id/decide` — accept/reject with note (admin)

#### [NEW] `backend/src/socket/index.js`
- On status update → emit to room `fir:{id}` → client sees live update

---

### Frontend

#### [NEW] `frontend/src/pages/Landing.jsx`
Dark hero with gradient background, animated tagline, "File FIR / Track Status" CTAs, stats strip, feature cards. Dark theme matching provided screenshots.

#### [NEW] `frontend/src/pages/ClientAuth.jsx`
Glassmorphism login/register card with smooth tab transitions, matching the dark login design reference.

#### [NEW] `frontend/src/pages/ClientDashboard.jsx`
Dashboard listing all filed FIRs with status badge chips and a "File New" button.

#### [NEW] `frontend/src/pages/FileFIR.jsx`
Multi-step form: type selection (FIR vs Complaint), details form, station dropdown (full Bhopal list ~50 stations), review & submit.

#### [NEW] `frontend/src/pages/TrackFIR.jsx`
Amazon/Flipkart-style vertical timeline tracker with animated connectors, real-time Socket.IO updates. Shows all status steps with timestamps and notes.

#### [NEW] `frontend/src/pages/AdminDashboard.jsx`
Table/card view of all FIRs with filters. Action panel: Accept / Reject with notes, update status dropdown, assign inspector name. Live badge when new FIR arrives.

---

### Bhopal Police Stations (complete list ~50 stations)
Aishbagh, Awadhpuri, Bagh Sewania, Bairagarh, Barkheda, Berasia, Bhopal Kotwali, Bhopal North, Bhopal South, Chichali, Chhola Mandir, Danish Kunj, Emami, Govindpura, Habibganj, Hanumanganj, Huzur, Idgah Hills, Jahangirabad, Jatkhedi, Kamla Nagar, Kolar, Kolar Road, Kohefiza, Misrod, MP Nagar, Nishatpura, Obaidullaganj, Piplani, Ratibad, Sehore Road, Shivajinagar, TT Nagar, Tulsi Nagar, Vidhan Sabha Road, ... (full list in backend config)

---

## Verification Plan

### Automated
- Backend: `npm test` — register user, file FIR, admin login, status update cycle  
- Socket: test real-time emission on status change

### Manual
- Open two browser tabs (client + admin), update status from admin, verify live update in client tab
- Test all Bhopal station names in dropdown
- Verify admin hardcoded credentials work, client JWT-protected routes reject without token

---

## Open Questions

> [!IMPORTANT]
> **Admin Credentials**: What should the admin username and password be? I'll use `admin@bhopalpolice.gov.in` / `Admin@1234` as defaults (changeable via `.env`).

> [!NOTE]
> **Deployment Target**: README will include instructions for both local dev and deploying to **Render** (backend) + **Vercel** (frontend) as the production example.
