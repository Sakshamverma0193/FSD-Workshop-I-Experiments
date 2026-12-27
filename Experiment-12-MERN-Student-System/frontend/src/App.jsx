import { useCallback, useEffect, useState } from "react";
import StudentForm from "./components/StudentForm.jsx";
import StudentList from "./components/StudentList.jsx";
import { createStudent, deleteStudent, fetchStudents } from "./services/studentService.js";
import "./App.css";

export default function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  const loadStudents = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchStudents();
      setStudents(Array.isArray(data) ? data : []);
    } catch (err) {
      setFeedback({ type: "error", message: `Failed to load students: ${err.message}` });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStudents();
  }, [loadStudents]);

  async function handleAddStudent(studentData) {
    setSubmitting(true);
    setFeedback({ type: "", message: "" });
    try {
      await createStudent(studentData);
      await loadStudents();
      setFeedback({ type: "success", message: "Student added" });
      return true;
    } catch (err) {
      setFeedback({ type: "error", message: err.message });
      return false;
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDeleteStudent(id, name) {
    setDeletingId(id);
    setFeedback({ type: "", message: "" });
    try {
      await deleteStudent(id);
      await loadStudents();
      setFeedback({ type: "success", message: `Deleted student: ${name}` });
    } catch (err) {
      setFeedback({ type: "error", message: err.message });
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="page">
      <header className="hero">
        <h1>Student Management System</h1>
        <p>
          FSD Workshop-I (25VA351) · Experiment 12 · MERN Stack (React, Express &amp; MongoDB)
        </p>
      </header>

      <main className="container">
        {feedback.message && (
          <div
            className={`alert ${feedback.type === "error" ? "alert-error" : "alert-success"}`}
            role={feedback.type === "error" ? "alert" : "status"}
          >
            {feedback.message}
          </div>
        )}

        <StudentForm onAddStudent={handleAddStudent} submitting={submitting} />

        <StudentList
          students={students}
          loading={loading}
          deletingId={deletingId}
          onDeleteStudent={handleDeleteStudent}
        />
      </main>
    </div>
  );
}
