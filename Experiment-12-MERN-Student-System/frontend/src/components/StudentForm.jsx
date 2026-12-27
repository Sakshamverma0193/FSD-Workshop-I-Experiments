import { useState } from "react";

const INITIAL_FORM = {
  rollNo: "",
  name: "",
  age: "",
  branch: "",
};

export default function StudentForm({ onAddStudent, submitting }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [validationError, setValidationError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (validationError) {
      setValidationError("");
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const rollNo = form.rollNo.trim();
    const name = form.name.trim();
    const branch = form.branch.trim();
    const age = Number(form.age);

    if (!rollNo || !name || !branch || !form.age) {
      setValidationError("Please fill in roll number, name, age, and branch.");
      return;
    }

    if (!Number.isInteger(age) || age < 1 || age > 120) {
      setValidationError("Age must be a whole number between 1 and 120.");
      return;
    }

    const success = await onAddStudent({ rollNo, name, age, branch });
    if (success) {
      setForm(INITIAL_FORM);
      setValidationError("");
    }
  }

  return (
    <section className="card" aria-labelledby="add-student-heading">
      <h2 id="add-student-heading">Add Student</h2>
      <form className="student-form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="rollNo">Roll No</label>
          <input
            id="rollNo"
            name="rollNo"
            type="text"
            placeholder="e.g. CSE301"
            value={form.rollNo}
            onChange={handleChange}
            disabled={submitting}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="e.g. Aditi"
            value={form.name}
            onChange={handleChange}
            disabled={submitting}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="age">Age</label>
          <input
            id="age"
            name="age"
            type="number"
            min="1"
            max="120"
            placeholder="e.g. 20"
            value={form.age}
            onChange={handleChange}
            disabled={submitting}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="branch">Branch</label>
          <input
            id="branch"
            name="branch"
            type="text"
            placeholder="e.g. ECE"
            value={form.branch}
            onChange={handleChange}
            disabled={submitting}
            required
          />
        </div>

        <button className="btn btn-primary" type="submit" disabled={submitting}>
          {submitting ? "Adding..." : "Add Student"}
        </button>
      </form>

      {validationError && (
        <p className="alert alert-error" role="alert">
          {validationError}
        </p>
      )}
    </section>
  );
}
