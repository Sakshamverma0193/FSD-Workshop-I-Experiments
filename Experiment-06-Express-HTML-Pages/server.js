import express from "express";
import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.join(__dirname, "public");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

async function sendHtmlPage(fileName, res) {
  try {
    const filePath = path.join(publicDir, fileName);
    const html = await readFile(filePath, "utf8");
    res.status(200).type("html").send(html);
  } catch (err) {
    console.error(`Failed to read ${fileName}:`, err.message);
    res.status(500).type("text/plain").send("Internal Server Error");
  }
}

app.get("/", (req, res) => sendHtmlPage("index.html", res));
app.get("/about", (req, res) => sendHtmlPage("about.html", res));
app.get("/contact", (req, res) => sendHtmlPage("contact.html", res));

// Final handler for unknown routes
app.use((req, res) => {
  res
    .status(404)
    .type("html")
    .send(
      "<!doctype html><html lang='en'><head><meta charset='utf-8'><title>404 Not Found</title></head><body style='font-family:Segoe UI,Arial,sans-serif;max-width:720px;margin:48px auto;padding:0 16px;'><h1>Page not found</h1><p>The requested route does not exist (HTTP 404).</p><p><a href='/'>Return to Home Page</a></p></body></html>"
    );
});

app.listen(PORT, () => {
  console.log(`Express HTML server running at http://localhost:${PORT}`);
});
