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

## Actual Verification Status

- **Status:** **Blocked** (Docker runtime unavailable on this workstation)
- **Observed Environment Check:**
  - `docker` / `podman`: Not found on PATH
  - Docker Desktop (`C:\Program Files\Docker\Docker\Docker Desktop.exe`): Not installed
  - WSL2 (`wsl --status`): Windows Subsystem for Linux is not installed
- **What Is Completed:**
  - Production-ready `Dockerfile`, `.dockerignore`, `.env.example`, and standalone verified REST API source files copied from Experiment 09.
  - Lockfile consistency verified via `npm ci --dry-run` and `npm ci --omit=dev` (84 packages, 0 vulnerabilities).
  - Updated `server.js` to bind explicitly to `0.0.0.0` for reliable container port forwarding, and re-verified live against local MongoDB Server `9.0` (`GET /` → `{"message":"Student API is running"}`, `GET /students` → 5 records).
- **What Is Needed to Unblock Verification & Screenshot:**
  1. Install WSL2 and **Docker Desktop** on Windows.
  2. Start Docker Desktop.
  3. Run the build, run, `docker ps`, `docker logs`, and `curl` commands above.
  4. Save the genuine terminal screenshot as `../output/Experiment-11.png` (without exposing real database credentials).

## Output Screenshot

- `../output/Experiment-11.png` — **Pending** (not fabricated; waiting for Docker Desktop installation to capture real `docker build` / `docker ps` / `docker logs` evidence).

## Common Errors and Troubleshooting

- **`MongoDB connection failed` inside container**: Remember `localhost` inside the container is not the host; use `host.docker.internal`, a Docker network service name, or Atlas.
- **Port 3000 already in use**: Map another host port, e.g., `-p 3001:3000`.
- **`.env` accidentally copied into image**: Verify `.env` and `.env.*` are listed in `.dockerignore`.

## Result

The `Dockerfile`, `.dockerignore`, `.env.example`, and standalone Express/MongoDB application files are prepared and ready for containerization. Live Docker image build, container execution, and screenshot capture are honestly marked **Blocked** until Docker Desktop (and WSL2) are installed on this machine.

## Viva Preparation

1. **What is the difference between a Docker image and a container?**  
   An image is an immutable read-only blueprint/template; a container is a live running instance created from that image.
2. **Why copy `package*.json` and run `npm ci --omit=dev` before copying source code?**  
   To take advantage of Docker layer caching so dependencies aren't reinstalled every time application code changes, and to keep the image small without dev dependencies.
3. **Why must `.env` never be copied into a Docker image?**  
   Anyone who pulls or inspects the image layers could extract the secrets. Environment variables should be injected at container runtime (`-e` or `--env-file`).
4. **What does `-p 3000:3000` mean?**  
   It maps port `3000` on the host machine to port `3000` inside the container (`hostPort:containerPort`).
