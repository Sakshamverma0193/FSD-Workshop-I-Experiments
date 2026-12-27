import express from "express";
import mongoose from "mongoose";
import Student from "../models/Student.js";

const router = express.Router();

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

// GET /api/students - Retrieve all students
router.get("/", async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: 1 });
    return res.status(200).json(students);
  } catch (err) {
    console.error("GET /api/students error:", err.message);
    return res.status(500).json({ error: "Failed to retrieve students" });
  }
});

// POST /api/students - Create a student
router.post("/", async (req, res) => {
  try {
    const { rollNo, name, age, branch } = req.body || {};
    const parsedAge = Number(age);
    const student = await Student.create({
      rollNo,
      name,
      age: Number.isNaN(parsedAge) ? age : parsedAge,
      branch,
    });
    return res.status(201).json(student);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ error: err.message });
    }
    if (err.code === 11000) {
      return res.status(409).json({ error: "A student with this roll number already exists" });
    }
    console.error("POST /api/students error:", err.message);
    return res.status(500).json({ error: "Failed to add student" });
  }
});

// PUT /api/students/:id - Update a student (extension)
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) {
    return res.status(400).json({ error: "Invalid student ID format" });
  }

  try {
    const updates = {};
    for (const field of ["rollNo", "name", "age", "branch"]) {
      if (req.body && req.body[field] !== undefined) {
        updates[field] = field === "age" ? Number(req.body[field]) : req.body[field];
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
      return res.status(409).json({ error: "A student with this roll number already exists" });
    }
    console.error("PUT /api/students/:id error:", err.message);
    return res.status(500).json({ error: "Failed to update student" });
  }
});

// DELETE /api/students/:id - Delete a student
router.delete("/:id", async (req, res) => {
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
    console.error("DELETE /api/students/:id error:", err.message);
    return res.status(500).json({ error: "Failed to delete student" });
  }
});

export default router;
