# Experiment 06: Express Server Serving Separate HTML Pages

- **Course Outcome:** CO3
- **Knowledge Level:** K3 (Apply)
- **Curriculum Exp. No.:** 6

## Aim / Problem Statement

Create an Express.js server that serves separate HTML files for `/`, `/about`, and `/contact` using the `fs` module.

## Objectives

- Create an Express application.
- Define routes for different URL paths (`/`, `/about`, `/contact`).
- Read and send HTML files asynchronously using `fs/promises` `readFile()`.
- Return HTTP `404` (`Page not found`) for unknown routes.

## Requirements / Prerequisites

- Node.js LTS (tested with `v24.13.1`)
- npm (tested with `11.8.0`)
- Express (`express` installed via npm)
- Web browser or `curl`

## Concepts Demonstrated

- Express routing (`app.get()`)
- Promise-based `fs.readFile()` inside an async helper function
- Safe ES-module path resolution using `fileURLToPath(import.meta.url)` and `path.join()`
- Setting HTML content type (`res.type("html")`)
- Server error handling (`500`) and catch-all `404` middleware

## Routes

| Method | Route | File / Behavior | Status |
|---|---|---|---|
| `GET` | `/` | `public/index.html` (Home Page) | `200 OK` |
| `GET` | `/about` | `public/about.html` (About Page) | `200 OK` |
| `GET` | `/contact` | `public/contact.html` (Contact Page) | `200 OK` |
| `GET` | `/services` (any unknown route) | HTML error response: `Page not found` | `404 Not Found` |

## Files and Folder Explanation

- `package.json` — Package manifest (`"type": "module"`, `express` dependency, `"start"` script).
- `package-lock.json` — Locked dependency versions.
- `server.js` — Express application reading HTML files via `fs/promises`.
- `public/index.html`, `public/about.html`, `public/contact.html` — Separate HTML pages with navigation links.
- `README.md` — Documentation for Experiment 06.

## Installation / Setup

```bash
cd Experiment-06-Express-HTML-Pages
npm install
```

## How to Run

```bash
node server.js
```

Or:

```bash
npm start
```

Open `http://localhost:3000/`, `http://localhost:3000/about`, `http://localhost:3000/contact`, and `http://localhost:3000/services` in a browser. Press `Ctrl+C` to stop the server.

## Expected Output (Sample from Manual)

```text
Terminal:
Open http://localhost:3000

Browser results:
http://localhost:3000/         -> Home Page (200 OK)
http://localhost:3000/about    -> About Page (200 OK)
http://localhost:3000/contact  -> Contact Page (200 OK)
http://localhost:3000/services -> Page not found (404 Not Found)
```

## Actual Verification Performed

- **Environment:** Windows PowerShell, Node.js `v24.13.1`, npm `11.8.0`, Chrome
- **Observed Results:**
  - `/` returned `200 OK`, `Content-Type: text/html; charset=utf-8`, containing `<h1>Home Page</h1>`
  - `/about` returned `200 OK`, containing `<h1>About Page</h1>`
  - `/contact` returned `200 OK`, containing `<h1>Contact Page</h1>`
  - `/services` returned `404 Not Found`, containing `<h1>Page not found</h1>`
- **Status:** Verified.

## Output Screenshots

- [`../output/Experiment-06.png`](../output/Experiment-06.png) — Browser view of `/` (Home Page)
- [`../output/Experiment-06-routes.png`](../output/Experiment-06-routes.png) — Verification of `/`, `/about`, `/contact`, and `/services` (`404`)

## Common Errors and Troubleshooting

- **`ReferenceError: __dirname is not defined`**: In ES modules (`"type": "module"`), compute `__dirname` from `path.dirname(fileURLToPath(import.meta.url))`.
- **`ENOENT` when reading HTML**: Verify `public/index.html`, `public/about.html`, and `public/contact.html` exist inside `Experiment-06-Express-HTML-Pages/public/`.

## Result

The Express server successfully served separate HTML pages for `/`, `/about`, and `/contact` using `fs/promises` `readFile()` with proper `text/html` headers, and returned HTTP `404` with `Page not found` for unknown routes such as `/services`.

## Viva Preparation

1. **Why isn't `__dirname` available by default in ES modules?**  
   ES modules are standardized across environments where Node's CommonJS wrapper variables don't exist; `import.meta.url` replaces them.
2. **How does the `404` handler work in Express?**  
   An `app.use((req, res) => ...)` middleware placed after all valid route definitions runs only when no earlier route matched and sent a response.
3. **Why is `readFile()` inside a `try/catch`?**  
   So a missing or unreadable HTML file returns a clean `500 Internal Server Error` instead of causing an unhandled promise rejection.
