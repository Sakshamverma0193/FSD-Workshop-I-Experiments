# FSD Workshop-I Experiments

Practical work repository for **FSD Workshop-I (25VA351)**, **B.Tech 2nd Year – Electronics & Communication Engineering (ECE)**, **ABES Engineering College, Ghaziabad**, Session **2026–27**.

## Student Details

- **Name:** Saksham Verma
- **Roll Number:** 2500320310104
- **Branch:** ECE
- **Section:** A
- **Course Code:** 25VA351
- **Session:** 2026–27
- **Repository:** https://github.com/Sakshamverma0193/FSD-Workshop-I-Experiments

## Repository Overview

This repository contains 12 independent experiments progressing from Node.js core fundamentals (Event Loop, File System, HTTP Server, GraphQL, CRUD routing, Express static HTML) to MongoDB persistence (`mongosh`, Mongoose REST API), Git/GitHub submission workflow, Docker containerization, and a full-stack MERN Student Management System prepared for Docker and Render deployment.

All genuine runtime screenshots are saved in the root [`output/`](./output/) directory.

## Technology Stack

- **Runtime & Package Manager:** Node.js `v24.13.1`, npm `11.8.0`
- **Backend Frameworks & Libraries:** Express.js, GraphQL, Mongoose, CORS, dotenv
- **Database:** MongoDB Server 9.0 / MongoDB Atlas, `mongosh`
- **Frontend (Exp 12):** React + Vite
- **API Testing:** Postman / `curl`
- **Version Control:** Git `2.51.1.windows.1`, GitHub
- **Containerization & Deployment:** Docker, Render (pending user approval/deployment)

## Experiments Index & Progress

| Exp. | Folder | Purpose | Status | Verified | Screenshot | Commit/Push |
|---|---|---|---|---|---|---|
| 01 | [`Experiment-01-Event-Loop/`](./Experiment-01-Event-Loop/) | Custom `EventEmitter`, DOM-like click simulation, event loop ordering | Pushed | Yes | Yes | Yes (`6255d1d`) |
| 02 | [`Experiment-02-File-Handling/`](./Experiment-02-File-Handling/) | Async file CRUD using Node.js `fs/promises` | Pushed | Yes | Yes | Yes (`43602c6`) |
| 03 | [`Experiment-03-HTTP-Server/`](./Experiment-03-HTTP-Server/) | Basic HTTP server with status `200`, headers, and `Hello World` | Pushed | Yes | Yes | Yes (`b9ed066`) |
| 04 | [`Experiment-04-GraphQL-API/`](./Experiment-04-GraphQL-API/) | GraphQL API with Express and GraphiQL | Pushed | Yes | Yes | Yes (`5d1f7c8`) |
| 05 | [`Experiment-05-CRUD-Routes/`](./Experiment-05-CRUD-Routes/) | In-memory GET/POST/PUT/DELETE routes using Node `http` | Pushed | Yes | Yes | Yes (`c76c493`) |
| 06 | [`Experiment-06-Express-HTML-Pages/`](./Experiment-06-Express-HTML-Pages/) | Express server serving separate HTML files via `fs` | Pushed | Yes | Yes | Yes (`ce73291`) |
| 07 | [`Experiment-07-MongoDB-Setup/`](./Experiment-07-MongoDB-Setup/) | Create `studentDB` database and `students` collection | Pushed | Yes | Yes | Yes (`2166f67`) |
| 08 | [`Experiment-08-Mongosh-CRUD/`](./Experiment-08-Mongosh-CRUD/) | `insertMany`, `$gt`, `$set` update, and delete via `mongosh` | Pushed | Yes | Yes | Yes (`caf72c8`) |
| 09 | [`Experiment-09-REST-API/`](./Experiment-09-REST-API/) | REST API using Express, Mongoose, and MongoDB | Pushed | Yes | Yes | Yes (`31873ef`) |
| 10 | [`Experiment-10-Git-GitHub/`](./Experiment-10-Git-GitHub/) | Version control, `.gitignore`, README, and GitHub workflow | Pushed | Yes | Yes | Yes (`205b994`) |
| 11 | [`Experiment-11-Docker/`](./Experiment-11-Docker/) | Dockerizing the Node.js & MongoDB API (Value Added) | Pushed (Verified) | Yes (Docker Engine `29.4.2` via GitHub Actions [#52467990960](https://github.com/Sakshamverma0193/FSD-Workshop-I-Experiments/actions/runs/52467990960)) | Yes | Yes |
| 12 | [`Experiment-12-MERN-Student-System/`](./Experiment-12-MERN-Student-System/) | MERN Student Management System with Docker & Render (Value Added) | Pushed (Local + Docker Verified) | Yes (Local MERN + Docker Compose `v5.1.3`); Render pending | Yes | Yes |

*Allowed statuses:* `Not started`, `In progress`, `Blocked`, `Implemented`, `Verified`, `Committed`, `Pushed`.

## Prerequisites

- Node.js LTS (tested with `v24.13.1`) and npm (tested with `11.8.0`)
- Git (tested with `2.51.1.windows.1`)
- MongoDB Server & `mongosh` (for Experiments 07–09, 11–12)
- Postman or `curl` (for API testing in Experiments 03–05, 09, 11–12)
- Docker Desktop (for running containers in Experiments 11–12)

## How to Run

Each experiment is self-contained inside its own directory. Open the experiment's `README.md` linked in the table above for exact setup, run, verification, and troubleshooting steps.

## Output Screenshots

Genuine runtime output screenshots will be listed here as each experiment is verified:

- [`Experiment-01.png`](./output/Experiment-01.png) — Node.js EventEmitter & Event Loop output
- [`Experiment-02.png`](./output/Experiment-02.png) — Node.js `fs/promises` file & directory CRUD output
- [`Experiment-03.png`](./output/Experiment-03.png) — Basic HTTP server startup and `curl -i` response
- [`Experiment-04.png`](./output/Experiment-04.png) — GraphiQL query and JSON response at `http://localhost:4000/graphql`
- [`Experiment-05-GET.png`](./output/Experiment-05-GET.png) — HTTP `GET /students` response
- [`Experiment-05-POST.png`](./output/Experiment-05-POST.png) — HTTP `POST /students` response (`201 Created`)
- [`Experiment-05-PUT.png`](./output/Experiment-05-PUT.png) — HTTP `PUT /students/:id` response
- [`Experiment-05-DELETE.png`](./output/Experiment-05-DELETE.png) — HTTP `DELETE /students/:id` and post-delete `GET` check
- [`Experiment-06.png`](./output/Experiment-06.png) — Browser view of Express Home Page (`/`)
- [`Experiment-06-routes.png`](./output/Experiment-06-routes.png) — Route verification for `/`, `/about`, `/contact`, and `/services` (`404`)
- [`Experiment-07.png`](./output/Experiment-07.png) — Live `mongosh` session creating `studentDB.students`
- [`Experiment-08.png`](./output/Experiment-08.png) — Live `mongosh` CRUD (`insertMany`, `$gt`, `$set`, `deleteOne`)
- [`Experiment-09-POST.png`](./output/Experiment-09-POST.png) — Express/Mongoose `POST /students` (`201 Created`)
- [`Experiment-09-GET.png`](./output/Experiment-09-GET.png) — Express/Mongoose `GET /students` (`200 OK`)
- [`Experiment-09-PUT.png`](./output/Experiment-09-PUT.png) — Express/Mongoose `PUT /students/:id` (`200 OK`)
- [`Experiment-09-DELETE.png`](./output/Experiment-09-DELETE.png) — Express/Mongoose `DELETE /students/:id` (`200 OK`)
- [`Experiment-10.png`](./output/Experiment-10.png) — Git remote, sequential commit log, and `.env`/`node_modules` audit
- [`Experiment-11.png`](./output/Experiment-11.png) — Verified GitHub Actions real Docker Engine log (`#52467990960`: build, `mongo:7`, `docker ps`, `docker logs`, CRUD)
- [`Experiment-12.png`](./output/Experiment-12.png) — Live local MERN Student Management System UI displaying persisted MongoDB records
- [`Experiment-12-Docker.png`](./output/Experiment-12-Docker.png) — Verified GitHub Actions real Docker Compose stack log (`#52467990960`: `mongo`, `backend`, `frontend`)

## Git Workflow & Commit Convention

Each experiment is implemented, run, verified, screenshot-captured, documented, committed, and pushed to `origin/main` separately before starting the next:

```bash
git status
git add Experiment-XX-Folder output/Experiment-XX*.png README.md
git diff --cached
git commit -m "Experiment XX: concise description"
git push origin main
```

## Security Note

- `.env`, `.env.*` (except `.env.example`), `node_modules/`, build outputs, and OS metadata files are excluded via `.gitignore`.
- Never commit database passwords, Atlas connection strings, API keys, or tokens.
- Only placeholder values appear in `.env.example` files.

## Experiment 12 Deployment

- **Live URL:** Not yet deployed (pending user approval and Render configuration).
