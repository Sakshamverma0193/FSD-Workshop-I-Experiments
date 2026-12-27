const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000"
).replace(/\/+$/, "");

async function handleResponse(response) {
  let payload = null;
  try {
    payload = await response.json();
  } catch {
    // Non-JSON response fallback
  }

  if (!response.ok) {
    const message = payload?.error || `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  return payload;
}

export async function fetchStudents() {
  const response = await fetch(`${API_BASE_URL}/api/students`);
  return handleResponse(response);
}

export async function createStudent(student) {
  const response = await fetch(`${API_BASE_URL}/api/students`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });
  return handleResponse(response);
}

export async function deleteStudent(id) {
  const response = await fetch(`${API_BASE_URL}/api/students/${id}`, {
    method: "DELETE",
  });
  return handleResponse(response);
}
