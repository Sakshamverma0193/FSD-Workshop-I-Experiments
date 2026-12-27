# Experiment 09: Developing a REST API Using Express and MongoDB

- **Course Outcome:** CO5
- **Knowledge Level:** K6 (Create)
- **Curriculum Exp. No.:** 9

## Aim / Problem Statement

Create a MongoDB-backed REST API using Express and Mongoose supporting `POST /students`, `GET /students`, `PUT /students/:id`, and `DELETE /students/:id`.

## Objectives

- Connect an Express application to MongoDB using Mongoose.
- Define a Mongoose `Student` schema/model with field validation.
- Build REST CRUD endpoints with proper status codes and error handling.
- Manage configuration securely using `dotenv` and `.env.example`.

## Requirements / Prerequisites

- Node.js LTS (tested with `v24.13.1`)
- npm (tested with `11.8.0`)
- Running MongoDB Server (`mongodb://127.0.0.1:27017/studentDB`) or MongoDB Atlas cluster
- Postman, PowerShell, or `curl`

## Endpoints

| Method | Endpoint | Description | Success | Common Errors |
|---|---|---|---|---|
| `GET` | `/` | API running check | `200 OK` | — |
| `POST` | `/students` | Create a student record | `201 Created` | `400` validation/JSON, `409` duplicate `rollNo` |
| `GET` | `/students` | Retrieve all students | `200 OK` | `500` server error |
| `PUT` | `/students/:id` | Update student by MongoDB `_id` | `200 OK` | `400` invalid ID/body, `404` not found |
| `DELETE` | `/students/:id` | Delete student by MongoDB `_id` | `200 OK` | `400` invalid ID, `404` not found |

## Files and Folder Explanation

- `package.json` / `package-lock.json` — Package manifest (`"type": "module"`) and lockfile (`express`, `mongoose`, `dotenv`).
- `.env.example` — Placeholder environment variable names (`PORT`, `MONGODB_URI`).
- `models/Student.js` — Mongoose schema/model with validation and timestamps.
- `server.js` — Express application connecting to MongoDB before starting HTTP listener.
- `README.md` — Documentation for Experiment 09.

## Installation & Environment Setup

```bash
cd Experiment-09-REST-API
npm install
copy .env.example .env
```

Edit your local `.env` with your MongoDB connection string (never commit `.env` to Git!).

## How to Run

```bash
node server.js
```

Or:

```bash
npm start
```

Expected startup output:

```text
MongoDB connected
API running on port 3000
```

## Sample Request Payloads

**POST `/students`**

```json
{
  "rollNo": "CSE201",
  "name": "Anaya",
  "age": 20,
  "branch": "CSE"
}
```

**PUT `/students/:id`** (use real `_id` returned by `POST`)

```json
{
  "age": 21
}
```

## Actual Verification Performed

- **Environment:** Windows PowerShell, Node.js `v24.13.1`, MongoDB Server `9.0` (`127.0.0.1:27017`)
- **Tests executed:**
  - `POST /students` (`CSE201`, `Anaya`, `20`, `CSE`) → `201 Created` with real MongoDB `_id` and timestamps
  - `GET /students` → `200 OK` returning saved documents
  - `PUT /students/{actualId}` (`{"age": 21}`) → `200 OK` returning updated document (`age: 21`)
  - `DELETE /students/{actualId}` → `200 OK` (`{ "message": "Student deleted" }`)
  - Invalid ObjectId (`GET`/`PUT`/`DELETE /students/not-an-id`) → `400 Bad Request`
  - Valid ObjectId not in DB → `404 Not Found`
  - Missing required field on `POST` → `400 Bad Request`
- **Status:** Verified.

## Output Screenshots

- [`../output/Experiment-09-POST.png`](../output/Experiment-09-POST.png)
- [`../output/Experiment-09-GET.png`](../output/Experiment-09-GET.png)
- [`../output/Experiment-09-PUT.png`](../output/Experiment-09-PUT.png)
- [`../output/Experiment-09-DELETE.png`](../output/Experiment-09-DELETE.png)

## Security Notes

- Real `.env` files are excluded via root `.gitignore`.
- Connection strings, passwords, and stack traces are never returned in HTTP responses.
- For MongoDB Atlas, use a dedicated database user and narrowly scoped IP access list.

## Common Errors and Troubleshooting

- **`MONGODB_URI is not set`**: Copy `.env.example` to `.env` or set `MONGODB_URI` in the shell environment.
- **`MongoDB connection failed`**: Confirm MongoDB service is running and URI/credentials/IP access list are valid.
- **`400 Invalid student ID format`**: Pass a valid 24-character hex MongoDB `ObjectId`.

## Result

A RESTful student CRUD API was built using Express, Mongoose, `dotenv`, and MongoDB. All CRUD routes and validation/error paths (`400`, `404`) were tested and verified against a live local MongoDB instance.

## Viva Preparation

1. **Why connect to MongoDB before calling `app.listen()`?**  
   So the server only accepts HTTP traffic after the database is ready, avoiding failed requests during startup.
2. **Why pass `{ returnDocument: "after", runValidators: true }` to `findByIdAndUpdate()`?**  
   `returnDocument: "after"` (replacing the deprecated `new: true` in Mongoose 9) returns the updated document instead of the old one, and `runValidators: true` enforces Mongoose schema rules during updates.
3. **Why check `mongoose.Types.ObjectId.isValid(id)` before querying?**  
   To return a clear `400 Bad Request` immediately instead of throwing a `CastError`.
4. **Why should `.env` never be committed to GitHub?**  
   It may contain sensitive credentials like database URIs, passwords, or API keys; committing it exposes secrets in repository history.
