import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import Student from "./models/Student.js";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

app.use(express.json());

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

app.get("/", (req, res) => {
  res.status(200).json({ message: "Student API is running" });
});

// POST /students - Create a student
app.post("/students", async (req, res) => {
  try {
    const { rollNo, name, age, branch } = req.body || {};
    const student = await Student.create({ rollNo, name, age, branch });
    return res.status(201).json(student);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ error: err.message });
    }
    if (err.code === 11000) {
      return res.status(409).json({ error: "A student with this rollNo already exists" });
    }
    console.error("POST /students error:", err.message);
    return res.status(500).json({ error: "Failed to create student" });
  }
});

// GET /students - List all students
app.get("/students", async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: 1 });
    return res.status(200).json(students);
  } catch (err) {
    console.error("GET /students error:", err.message);
    return res.status(500).json({ error: "Failed to retrieve students" });
  }
});

// PUT /students/:id - Update a student by ID
app.put("/students/:id", async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) {
    return res.status(400).json({ error: "Invalid student ID format" });
  }

  try {
    const updates = {};
    for (const field of ["rollNo", "name", "age", "branch"]) {
      if (req.body && req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: "Provide at least one field to update" });
    }

    const updated = await Student.findByIdAndUpdate(id, updates, {
      returnDocument: "after",
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ error: "Student not found" });
    }

    return res.status(200).json(updated);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ error: err.message });
    }
    if (err.code === 11000) {
      return res.status(409).json({ error: "A student with this rollNo already exists" });
    }
    console.error("PUT /students/:id error:", err.message);
    return res.status(500).json({ error: "Failed to update student" });
  }
});

// DELETE /students/:id - Delete a student by ID
app.delete("/students/:id", async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) {
    return res.status(400).json({ error: "Invalid student ID format" });
  }

  try {
    const deleted = await Student.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: "Student not found" });
    }
    return res.status(200).json({ message: "Student deleted" });
  } catch (err) {
    console.error("DELETE /students/:id error:", err.message);
    return res.status(500).json({ error: "Failed to delete student" });
  }
});

// Handle malformed JSON bodies safely
app.use((err, req, res, next) => {
  if (err && err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON body" });
  }
  return next(err);
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

async function startServer() {
  if (!MONGODB_URI) {
    console.error("MONGODB_URI is not set. Copy .env.example to .env and configure it.");
    process.exit(1);
  }

  try {
    await mongoose.connect(MONGODB_URI);
    console.log("MongoDB connected");
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`API running on port ${PORT}`);
    });
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  }
}

startServer();
