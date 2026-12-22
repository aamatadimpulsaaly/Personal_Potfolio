# Aamata Dimpul Saaly — Dynamic Full-Stack Developer Portfolio

A modern, responsive MERN-stack developer portfolio featuring a deep black, charcoal, warm light contrast, and vibrant orange design system, smooth Framer Motion transitions, dynamic MongoDB-backed projects, a validated contact system, and a JWT-protected Admin Dashboard.

## Tech Stack

- **Frontend:** React.js (Vite), HTML5, CSS3, JavaScript (ES Modules), React Router DOM, Axios, Framer Motion, Lucide React
- **Backend:** Node.js, Express.js, REST APIs, Helmet, CORS, Express Rate Limit, bcryptjs, JSON Web Tokens (JWT)
- **Database:** MongoDB, Mongoose (`Projects`, `ContactMessages`, `Admins` collections)

## Folder Structure

```text
Personal_Potfolio/
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── seed.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── contactController.js
│   │   └── projectController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── errorMiddleware.js
│   │   └── validateMiddleware.js
│   ├── models/
│   │   ├── Admin.js
│   │   ├── ContactMessage.js
│   │   └── Project.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── contactRoutes.js
│   │   └── projectRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/
    │   ├── Aamata_Dimpul_Saaly_Resume.pdf
    │   └── images/
    │       ├── favicon.svg
    │       ├── profile-placeholder.svg
    │       ├── unityfeast-preview.svg
    │       └── learn-easy-preview.svg
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   ├── data/
    │   ├── hooks/
    │   ├── pages/
    │   ├── sections/
    │   ├── services/
    │   ├── styles/
    │   ├── App.jsx
    │   └── main.jsx
    ├── .env.example
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## Installation & Setup

### 1. Install Dependencies

```bash
cd backend
npm install

cd ../frontend
npm install
```

### 2. Configure Environment Variables

Copy the example templates and update values as needed:

```bash
# Backend
cp backend/.env.example backend/.env

# Frontend
cp frontend/.env.example frontend/.env
```

Key `backend/.env` values:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/dimpul_portfolio
CLIENT_URL=http://localhost:5173
JWT_SECRET=<generate-a-long-random-secret>
JWT_EXPIRES_IN=7d
ADMIN_NAME=Aamata Dimpul Saaly
ADMIN_EMAIL=<your-admin-email>
ADMIN_PASSWORD=<strong-admin-password>
```

Key `frontend/.env` values:

```env
# Use /api in local dev (Vite proxies /api to http://localhost:5000)
# Use full URL in production, e.g. https://your-api.onrender.com/api
VITE_API_URL=/api
```

### 3. MongoDB Connection

- **Local MongoDB:** Ensure MongoDB Server is running locally (`mongod` or Windows `MongoDB` service). Default URI: `mongodb://127.0.0.1:27017/dimpul_portfolio`.
- **MongoDB Atlas:** Create a free M0 cluster, add a database user, allow your IP in Network Access, and paste the SRV connection string into `MONGODB_URI`.

### 4. Seed Initial Data (Admin + Projects)

Run once to create the admin account and seed **UnityFeast** and **Learn-Easy** into the `Projects` collection (safe to re-run — idempotent):

```bash
cd backend
npm run seed
```

### 5. Run the Application

In terminal 1 (Backend):
```bash
cd backend
npm run dev
```

In terminal 2 (Frontend):
```bash
cd frontend
npm run dev
```

- Portfolio UI: `http://localhost:5173`
- Admin Panel: `http://localhost:5173/admin`
- Backend API: `http://localhost:5000/api`

## REST API Endpoints

| Method | Endpoint | Access | Description |
| ------ | -------- | ------ | ----------- |
| `GET` | `/api/health` | Public | API health check |
| `POST` | `/api/auth/login` | Public (rate-limited) | Admin sign-in (returns JWT) |
| `GET` | `/api/auth/me` | Admin (Bearer JWT) | Verify current admin session |
| `GET` | `/api/projects` | Public | Fetch all projects from MongoDB |
| `GET` | `/api/projects/:id` | Public | Fetch a single project by ID |
| `POST` | `/api/projects` | Admin (Bearer JWT) | Create a new project |
| `PUT` | `/api/projects/:id` | Admin (Bearer JWT) | Update an existing project |
| `DELETE` | `/api/projects/:id` | Admin (Bearer JWT) | Delete a project |
| `POST` | `/api/contact` | Public (rate-limited) | Validate and store contact message |
| `GET` | `/api/contact` | Admin (Bearer JWT) | List all submitted messages |
| `PATCH` | `/api/contact/:id/status` | Admin (Bearer JWT) | Update message status (`unread`/`read`/`replied`) |
| `DELETE` | `/api/contact/:id` | Admin (Bearer JWT) | Delete a contact message |

## Testing API Endpoints

```bash
# Health check
curl http://localhost:5000/api/health

# Get all projects
curl http://localhost:5000/api/projects

# Submit a contact message
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"fullName":"Test Visitor","email":"visitor@example.com","subject":"Hello","message":"Testing the contact form API endpoint."}'

# Login as admin and capture JWT
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"<ADMIN_EMAIL>","password":"<ADMIN_PASSWORD>"}'

# Create a project (protected)
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <JWT_TOKEN>" \
  -d '{"title":"Sample App","description":"A sample full-stack web application for API testing.","techStack":["React.js","Node.js","MongoDB"],"status":"In Progress"}'

# Update a project (protected)
curl -X PUT http://localhost:5000/api/projects/<PROJECT_ID> \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <JWT_TOKEN>" \
  -d '{"title":"Sample App v2","description":"Updated description for API testing.","techStack":["React.js","Express.js","MongoDB"],"status":"Completed"}'

# Delete a project (protected)
curl -X DELETE http://localhost:5000/api/projects/<PROJECT_ID> \
  -H "Authorization: Bearer <JWT_TOKEN>"
```

## Deployment Guide

SPA fallback/rewrite configs are already included so React Router routes (`/projects/:id`, `/admin`, `/admin/dashboard`) do **not** return a 404 Page Not Found on refresh or direct navigation:

- **Vercel:** [vercel.json](vercel.json) (repo root) and [frontend/vercel.json](frontend/vercel.json) (when Root Directory is `frontend`).
- **Netlify:** [netlify.toml](netlify.toml) and [frontend/public/_redirects](frontend/public/_redirects).
- **Render Static Site / Cloudflare Pages:** [frontend/public/_redirects](frontend/public/_redirects) (`/* /index.html 200`).
- **Single-Server Production (Render Web Service / Railway / VPS):** When `NODE_ENV=production` and `frontend/dist` exists, `backend/server.js` automatically serves the React build and falls back non-`/api/*` routes to `index.html`.

1. **Database:** Provision a MongoDB Atlas cluster and copy the production SRV `MONGODB_URI`.
2. **Backend (Render / Railway):**
   - Root directory: `backend`
   - Build command: `npm install`
   - Start command: `npm start`
   - Set environment variables: `PORT`, `NODE_ENV=production`, `MONGODB_URI`, `CLIENT_URL` (your deployed frontend domain, e.g. `https://your-site.vercel.app`), `JWT_SECRET`, `JWT_EXPIRES_IN`.
   - Run `npm run seed` once via shell to create the production admin user, `PortfolioProfile`, and initial projects.
3. **Frontend (Vercel / Netlify):**
   - Root directory: `frontend` (or keep repo root — both `vercel.json` and `netlify.toml` are configured).
   - Build command: `npm run build`
   - Output directory: `dist`
   - Set `VITE_API_URL` to `https://<your-backend-domain>/api`.
