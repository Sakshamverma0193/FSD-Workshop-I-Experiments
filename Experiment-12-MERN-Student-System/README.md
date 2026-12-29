# Experiment 12: Student Management System Using MERN, Docker and Render (Value Added)

- **Course Outcome:** CO5
- **Knowledge Level:** K6 (Create)
- **Curriculum Exp. No.:** 12

## Aim / Problem Statement

Create a full-stack Student Management System using React (Vite), Express, and MongoDB, prepare Docker configuration for the services, and prepare deployment configuration for Render.

## Objectives

- Design a decoupled full-stack MERN architecture (`backend/` and `frontend/`).
- Build accessible React components to list, add, and delete students with loading, empty, success, and error states.
- Integrate React with Express REST APIs and MongoDB persistence using Mongoose.
- Configure CORS, environment variables, Dockerfiles, `docker-compose.yml`, and `render.yaml`.

## Architecture & Folder Structure

```text
Experiment-12-MERN-Student-System/
├── README.md
├── docker-compose.yml
├── render.yaml
├── backend/
│   ├── package.json
│   ├── package-lock.json
│   ├── .env.example
│   ├── .dockerignore
│   ├── Dockerfile
│   ├── server.js
│   ├── models/Student.js
│   └── routes/students.js
└── frontend/
    ├── package.json
    ├── package-lock.json
    ├── .env.example
    ├── .dockerignore
    ├── Dockerfile
    ├── nginx.conf
    ├── index.html
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── App.css
        ├── components/
        │   ├── StudentForm.jsx
        │   └── StudentList.jsx
        └── services/
            └── studentService.js
```

## Backend API Endpoints

| Method | Endpoint | Description | Success |
|---|---|---|---|
| `GET` | `/health` | Health check returning `{ "status": "ok" }` | `200 OK` |
| `GET` | `/api/students` | List all students | `200 OK` |
| `POST` | `/api/students` | Create a new student | `201 Created` |
| `PUT` | `/api/students/:id` | Update a student (extension) | `200 OK` |
| `DELETE` | `/api/students/:id` | Delete a student | `200 OK` |

## Environment Variables

### Backend (`backend/.env.example`)

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/studentDB
CLIENT_ORIGIN=http://localhost:5173
```

### Frontend (`frontend/.env.example`)

```env
VITE_API_BASE_URL=http://localhost:5000
```

> **Security:** Vite embeds `VITE_` variables into the client JavaScript bundle. **Never** place database URIs, passwords, or API keys in `VITE_` variables.

## Local Setup & Run

### 1. Start the Backend

```bash
cd Experiment-12-MERN-Student-System/backend
npm install
copy .env.example .env
npm run dev
```

### 2. Start the Frontend (in a second terminal)

```bash
cd Experiment-12-MERN-Student-System/frontend
npm install
copy .env.example .env
npm run dev
```

Open `http://localhost:5173`. Add a student, refresh the page to verify MongoDB persistence, and delete a student.

## Docker Orchestration (Prepared)

Once Docker Desktop (with WSL2) is installed:

```bash
cd Experiment-12-MERN-Student-System
docker compose up --build
```

Stop and remove containers with `docker compose down`.

## Render Deployment (Prepared — Not Yet Deployed)

A Render blueprint is provided in [`render.yaml`](./render.yaml). Deployment has **not** been executed because creating public cloud services and configuring MongoDB Atlas credentials require your explicit approval.

Steps when ready to deploy:

1. Create a MongoDB Atlas cluster, limited-privilege database user, and scoped IP access rule.
2. Connect this repository in Render using **Blueprint** (`render.yaml`) or create two services manually:
   - **Backend Web Service:** Root directory `Experiment-12-MERN-Student-System/backend`, env vars `PORT`, `MONGODB_URI`, and `CLIENT_ORIGIN` (set to the deployed frontend URL).
   - **Frontend Static Site:** Root directory `Experiment-12-MERN-Student-System/frontend`, build command `npm ci && npm run build`, publish directory `dist`, build env var `VITE_API_BASE_URL` (set to the deployed backend URL).
3. Rebuild/redeploy the frontend whenever `VITE_API_BASE_URL` changes.
4. Test adding, refreshing (verifying MongoDB Atlas persistence), and deleting a student from the live URL.

- **Live Deployment URL:** *Not yet deployed*

## Actual Verification Performed

- **Environment:** Windows PowerShell, Node.js `v24.13.1`, npm `11.8.0`, local MongoDB Server `9.0`, Vite production build, Chrome
- **Local Full-Stack Verification:**
  - Lockfile consistency verified via `npm ci --dry-run` for both `backend/` and `frontend/`.
  - Updated `backend/server.js` to bind explicitly to `0.0.0.0` and re-verified live against local MongoDB Server `9.0`.
  - Updated `render.yaml` to specify `plan: free` explicitly on `fsd-sms-backend` and remove hardcoded `PORT` so Render injects its runtime port automatically.
  - `GET /health` returned `200 OK` `{ "status": "ok" }`
  - `Access-Control-Allow-Origin` returned `http://localhost:5173` matching `CLIENT_ORIGIN`
  - `POST /api/students`, `GET /api/students`, and `DELETE /api/students/:id` verified against live local MongoDB Server `9.0`
  - Production frontend built cleanly with `npm run build` (`vite build`)
  - Live Chrome screenshot captured showing React frontend fetching persisted records from Express + MongoDB
- **Docker Compose Verification (Verified via GitHub Actions):**
  - Run: [#52467990960](https://github.com/Sakshamverma0193/FSD-Workshop-I-Experiments/actions/runs/52467990960) (`ubuntu-latest`, **Docker Compose `v5.1.3`**)
  - Workflow: [`.github/workflows/docker-verify.yml`](../.github/workflows/docker-verify.yml)
  - `docker compose config --quiet` → `VALID`
  - `docker compose up -d --build` started `sms-mongo` (`mongo:7`), `sms-backend` (`:5000`), and `sms-frontend` (`:5173->80`)
  - Backend logs confirmed `MongoDB connected`, `Student Management API running on port 5000`, and `CORS allowed origin: http://localhost:5173`
  - `GET /health` (with `Origin: http://localhost:5173`) → `200 OK`, `Access-Control-Allow-Origin: http://localhost:5173`, `{"status":"ok"}`
  - Full CRUD cycle (`POST` `COMP101`, `GET`, `PUT` age `21 → 22`, `DELETE`, post-delete `GET []`) passed (`_id: 6b3358de71c8640766348327`)
  - Nginx frontend returned `<title>Student Management System | FSD Workshop-I</title>` on `http://localhost:5173/`
  - Cleaned up via `docker compose down -v`
- **Render Deployment:** *Pending / Blocked* (requires authenticated browser access via Chrome remote debugging, MongoDB Atlas URI, and user confirmation of Render free-tier settings)

## Output Screenshots

- [`../output/Experiment-12.png`](../output/Experiment-12.png) — Live local MERN Student Management System UI displaying records fetched from Express + MongoDB
- [`../output/Experiment-12-Docker.png`](../output/Experiment-12-Docker.png) — Genuine capture of the verified GitHub Actions Docker Compose run log (`#52467990960`, displaying verbatim results with verbose timestamps trimmed for fit)

## Common Errors and Troubleshooting

- **CORS error in browser console**: Ensure backend `CLIENT_ORIGIN` matches the exact frontend origin (no trailing slash), e.g., `http://localhost:5173`.
- **Frontend calls wrong API URL after deploying**: Update `VITE_API_BASE_URL` and **rebuild/redeploy** the frontend because Vite bakes env vars at build time.
- **`MONGODB_URI is not set`**: Copy `backend/.env.example` to `backend/.env` and configure your MongoDB URI.

## Result

The MERN Student Management System (React + Vite frontend, Express + Mongoose backend, Docker Compose stack, and Render Blueprint) was verified both locally against MongoDB Server `9.0` and as a full multi-container Docker Compose stack (`mongo`, `backend`, `frontend` via Nginx) on GitHub Actions run `#52467990960`. Public Render deployment remains pending user authentication (Chrome remote debugging + Render/MongoDB Atlas setup).

## Viva Preparation

1. **Why is CORS required between Vite (`:5173`) and Express (`:5000`)?**  
   They run on different origins (different ports). Browsers block cross-origin `fetch()` responses unless the server explicitly permits the frontend origin via `Access-Control-Allow-Origin`.
2. **Why must secrets never be placed in `VITE_` environment variables?**  
   Vite statically replaces `import.meta.env.VITE_*` in the compiled JavaScript shipped to every user's browser.
3. **Why rebuild the frontend after changing `VITE_API_BASE_URL`?**  
   Because Vite reads env variables at build time, not dynamically at runtime inside the browser.
4. **How do you prove data is persisted in MongoDB and not just React state?**  
   Refresh the browser page (`F5`): React state resets, so any record still displayed was fetched fresh from the backend API and MongoDB.
