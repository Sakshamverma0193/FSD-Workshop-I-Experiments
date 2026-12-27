import http from "http";

const PORT = Number(process.env.PORT) || 3000;

// In-memory student records (data is lost when the server stops)
let students = [{ id: 1, name: "Aarav", age: 20 }];

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload, null, 2));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";

    req.on("data", (chunk) => {
      raw += chunk;
      // Guard against oversized request payloads (~1 MB)
      if (raw.length > 1_000_000) {
        reject(new Error("Payload too large"));
        req.destroy();
      }
    });

    req.on("end", () => {
      if (!raw.trim()) {
        reject(new Error("Request body is empty"));
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });

    req.on("error", reject);
  });
}

function validateStudent(data, { partial = false } = {}) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return "Request body must be a JSON object.";
  }

  if (!partial || data.name !== undefined) {
    if (typeof data.name !== "string" || data.name.trim().length === 0) {
      return "Field 'name' must be a non-empty string.";
    }
  }

  if (!partial || data.age !== undefined) {
    if (typeof data.age !== "number" || !Number.isInteger(data.age) || data.age < 1 || data.age > 120) {
      return "Field 'age' must be an integer between 1 and 120.";
    }
  }

  if (partial && data.name === undefined && data.age === undefined) {
    return "Provide at least one field ('name' or 'age') to update.";
  }

  return null;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  const pathname = url.pathname;
  const method = req.method || "GET";

  // GET /students
  if (method === "GET" && pathname === "/students") {
    return sendJson(res, 200, students);
  }

  // POST /students
  if (method === "POST" && pathname === "/students") {
    try {
      const body = await readJsonBody(req);
      const error = validateStudent(body);
      if (error) {
        return sendJson(res, 400, { error });
      }

      const newStudent = {
        id: Date.now(),
        name: body.name.trim(),
        age: body.age,
      };
      students.push(newStudent);
      return sendJson(res, 201, newStudent);
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  // Match /students/:id
  const idMatch = pathname.match(/^\/students\/(\d+)$/);
  if (idMatch) {
    const id = Number(idMatch[1]);
    const index = students.findIndex((s) => s.id === id);

    // PUT /students/:id
    if (method === "PUT") {
      if (index === -1) {
        return sendJson(res, 404, { error: "Student not found" });
      }
      try {
        const body = await readJsonBody(req);
        const error = validateStudent(body, { partial: true });
        if (error) {
          return sendJson(res, 400, { error });
        }

        students[index] = {
          ...students[index],
          ...(body.name !== undefined ? { name: body.name.trim() } : {}),
          ...(body.age !== undefined ? { age: body.age } : {}),
        };
        return sendJson(res, 200, students[index]);
      } catch (err) {
        return sendJson(res, 400, { error: err.message });
      }
    }

    // DELETE /students/:id
    if (method === "DELETE") {
      if (index === -1) {
        return sendJson(res, 404, { error: "Student not found" });
      }
      students.splice(index, 1);
      return sendJson(res, 200, { message: "Student deleted" });
    }
  }

  // Unknown route or unsupported method
  return sendJson(res, 404, { error: "Route not found" });
});

server.listen(PORT, () => {
  console.log(`HTTP CRUD server running at http://localhost:${PORT}`);
});
