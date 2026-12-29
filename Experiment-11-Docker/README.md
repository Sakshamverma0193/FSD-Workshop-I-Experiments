# Experiment 11: Dockerizing a Node.js and MongoDB Application (Value Added)

- **Course Outcome:** CO5
- **Knowledge Level:** K6 (Create)
- **Curriculum Exp. No.:** 11

## Aim / Problem Statement

Write a `Dockerfile` for a Node.js and MongoDB application, build a Docker image, and run the container locally connected to MongoDB.

## Objectives

- Explain **image**, **container**, **Dockerfile**, and **port mapping**.
- Create a clean `Dockerfile` and `.dockerignore` for the Express/MongoDB REST API from Experiment 09.
- Pass `MONGODB_URI` and `PORT` at runtime without baking secrets into image layers.

## Container Networking Note (`localhost` vs. Host)

Inside a Docker container, `localhost` (`127.0.0.1`) refers to **the container itself**, **not** your host machine. To connect the containerized Node.js API to MongoDB:

- **MongoDB running on Windows/macOS host:** Use `mongodb://host.docker.internal:27017/studentDB` (and ensure MongoDB binds to an accessible interface, not solely `127.0.0.1`, if required).
- **MongoDB running in another container (Docker Compose / bridge network):** Use the service/container hostname (e.g., `mongodb://mongo:27017/studentDB`).
- **MongoDB Atlas:** Pass the Atlas URI via `--env-file .env` or `-e MONGODB_URI=...` (never bake credentials into the `Dockerfile` or commit real `.env` files!).

## Files and Folder Explanation

- `Dockerfile` — Builds a lightweight `node:22-alpine` image, installs production dependencies with `npm ci --omit=dev`, copies `models/` and `server.js`, exposes port `3000`, and starts with `CMD ["npm", "start"]`.
- `.dockerignore` — Excludes `node_modules`, `.env`, `.env.*` (except `.env.example`), `.git`, `.gitignore`, logs, and markdown docs.
- `.env.example` — Runtime environment variable template (no real credentials).
- `package.json`, `package-lock.json`, `server.js`, `models/Student.js` — Standalone copy of the verified Experiment 09 Express/Mongoose REST API so `docker build` works cleanly from this folder.
- `README.md` — Documentation for Experiment 11.

## Docker Build, Run, Test & Cleanup Commands

Run these commands after installing and starting **Docker Desktop** (with WSL2 enabled on Windows):

```bash
cd Experiment-11-Docker

# 1. Build Docker image
docker build -t fsd-student-api .

# 2. Run container using local .env (copy .env.example -> .env first; never commit .env)
docker run -d --name student-api -p 3000:3000 --env-file .env fsd-student-api

# 3. Inspect running containers and startup logs
docker ps
docker logs student-api

# 4. Test API endpoint
curl http://localhost:3000/
curl http://localhost:3000/students

# 5. Stop and remove container after testing
docker stop student-api
docker rm student-api
```

## Expected Output (Sample from Manual)

```text
docker ps:
CONTAINER ID   IMAGE              STATUS         PORTS
<container>    fsd-student-api    Up ...         0.0.0.0:3000->3000/tcp

docker logs student-api:
MongoDB connected
API running on port 3000

GET http://localhost:3000/
{"message":"Student API is running"}
```

## Actual Verification Performed

- **Status:** **Verified** (via real Docker Engine on GitHub Actions `ubuntu-latest` — Run [#52467990960](https://github.com/Sakshamverma0193/FSD-Workshop-I-Experiments/actions/runs/52467990960))
- **Why GitHub Actions was used:** Docker Desktop and WSL2 are not installed on the local Windows PC; GitHub Actions on this public repository provides a genuine, free, publicly auditable Docker daemon.
- **Environment & Versions:**
  - **Docker Engine:** `ServerVersion=29.4.2`, `OS=Ubuntu 26.04.1 LTS`, `Arch=x86_64`, `Driver=overlayfs`
  - **Base Image:** `node:22-alpine` (`Dockerfile`) + `mongo:7` container on dedicated bridge network `fsd-net`
  - **Workflow:** [`.github/workflows/docker-verify.yml`](../.github/workflows/docker-verify.yml)
- **What Was Verified:**
  1. `docker build -t fsd-student-api .` succeeded (`naming to docker.io/library/fsd-student-api:latest done`).
  2. `mongo:7` started on `fsd-net` and passed `mongosh` ping readiness check.
  3. `student-api` started on `fsd-net` with `-p 3000:3000 -e PORT=3000 -e MONGODB_URI=mongodb://mongo:27017/studentDB` (no secrets baked into the image; server explicitly binds `0.0.0.0`).
  4. `docker ps` confirmed both `student-api` and `mongo` running.
  5. `docker logs student-api` printed `MongoDB connected` and `API running on port 3000`.
  6. API CRUD cycle tested end-to-end:
     - `GET /` → `200 OK`, `{"message":"Student API is running"}`
     - `GET /students` (initial) → `200 OK`, `[]`
     - `POST /students` (`DOCKER101`, `Aarav`, `20`, `ECE`) → `_id: 6b3358d9c249a79c7a4a79b3`
     - `PUT /students/6b3358d9c249a79c7a4a79b3` (`{"age":21}`) → updated `age: 21`
     - `DELETE /students/6b3358d9c249a79c7a4a79b3` → `{"message":"Student deleted"}`
     - `GET /students` (after delete) → `[]`
  7. Temporary containers and network were cleaned up automatically at job end (`docker stop`, `docker rm`, `docker network rm`).
- **Additional Local Checks:** `npm ci --dry-run` / `npm ci --omit=dev` (84 packages, 0 vulnerabilities) and live test against local MongoDB Server `9.0` also passed.

## Output Screenshot

- [`../output/Experiment-11.png`](../output/Experiment-11.png) — Genuine terminal capture of the verified GitHub Actions Docker Engine run log (`#52467990960`, displaying verbatim results with verbose timestamps trimmed for fit; full raw log linked above).

## Common Errors and Troubleshooting

- **`MongoDB connection failed` inside container**: Remember `localhost` inside the container is not the host; use `host.docker.internal`, a Docker network service name, or Atlas.
- **Port 3000 already in use**: Map another host port, e.g., `-p 3001:3000`.
- **`.env` accidentally copied into image**: Verify `.env` and `.env.*` are listed in `.dockerignore`.

## Result

The Express/Mongoose REST API (`server.js` binding to `0.0.0.0`) was containerized with `Dockerfile` and `.dockerignore`, built as `fsd-student-api:latest`, connected to a live `mongo:7` container on a dedicated Docker network (`fsd-net`), and verified end-to-end (`GET /`, `GET /students`, `POST`, `PUT`, `DELETE`) on a real Docker Engine (`29.4.2`, Ubuntu `26.04.1 LTS`) via GitHub Actions run `#52467990960`.

## Viva Preparation

1. **What is the difference between a Docker image and a container?**  
   An image is an immutable read-only blueprint/template; a container is a live running instance created from that image.
2. **Why copy `package*.json` and run `npm ci --omit=dev` before copying source code?**  
   To take advantage of Docker layer caching so dependencies aren't reinstalled every time application code changes, and to keep the image small without dev dependencies.
3. **Why must `.env` never be copied into a Docker image?**  
   Anyone who pulls or inspects the image layers could extract the secrets. Environment variables should be injected at container runtime (`-e` or `--env-file`).
4. **What does `-p 3000:3000` mean?**  
   It maps port `3000` on the host machine to port `3000` inside the container (`hostPort:containerPort`).
