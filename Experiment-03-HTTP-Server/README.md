# Experiment 03: Creating a Basic HTTP Server Using Node.js

- **Course Outcome:** CO3
- **Knowledge Level:** K3 (Apply)
- **Curriculum Exp. No.:** 3

## Aim / Problem Statement

Create a basic HTTP server using `http.createServer()`, respond with `"Hello World"`, and return appropriate response headers and status code.

## Objectives

- Explain client-server communication over HTTP.
- Create an HTTP server using Node.js's built-in `http` module.
- Send an HTTP status code (`200`), standard and custom response headers, and a response body.

## Requirements / Prerequisites

- Node.js LTS (tested with `v24.13.1`)
- npm (tested with `11.8.0`)
- Browser, Postman, or `curl` for testing
- No external npm dependencies required (uses built-in `http` module).

## Concepts Demonstrated

- Built-in `http` module (`http.createServer()`)
- Request (`req`) and response (`res`) objects
- Status codes (`200 OK`)
- Response headers: `Content-Type: text/plain; charset=utf-8` and custom `X-Workshop: FSD-Workshop-I`
- Configurable port via `process.env.PORT` (default `3000`)

## Files and Folder Explanation

- `package.json` — Package manifest with `"type": "module"` and `"start": "node server.js"`.
- `server.js` — Node.js HTTP server responding with `Hello World`, status `200`, and required headers.
- `README.md` — Documentation for Experiment 03.

## Installation / Setup

```bash
cd Experiment-03-HTTP-Server
```

No `npm install` step is needed.

## How to Run

```bash
node server.js
```

Or:

```bash
npm start
```

To stop the server, press **`Ctrl+C`** in the terminal.

## Test Steps

Open a browser or send a request with Postman / `curl`:

```bash
curl -i http://localhost:3000
```

## Expected Output (Sample from Manual)

```text
Terminal:
Server running at http://localhost:3000

Browser / Postman:
Response body: Hello World
Status: 200 OK
Content-Type: text/plain; charset=utf-8
X-Workshop: FSD-Workshop-I
```

## Actual Verification Performed

- **Environment:** Windows PowerShell, Node.js `v24.13.1`, `curl.exe`
- **Test:** Started `node server.js` and issued `curl.exe -i http://localhost:3000`
- **Observed Result:**
  - Server logged `Server running at http://localhost:3000`
  - Status: `HTTP/1.1 200 OK`
  - Headers included `Content-Type: text/plain; charset=utf-8` and `X-Workshop: FSD-Workshop-I`
  - Exact response body: `Hello World`
- **Status:** Verified.

## Output Screenshot

- [`../output/Experiment-03.png`](../output/Experiment-03.png)

## Common Errors and Troubleshooting

- **`EADDRINUSE: address already in use :::3000`**: Another process is already listening on port 3000. Stop that process or run with a different port (e.g., `$env:PORT=3001; node server.js`).
- **Connection refused in browser/Postman**: Make sure `node server.js` is still running in the terminal.

## Result

A basic Node.js HTTP server was created with `http.createServer()`, successfully listening on port 3000 and returning status `200 OK`, `Content-Type: text/plain; charset=utf-8`, custom header `X-Workshop: FSD-Workshop-I`, and body `Hello World`.

## Viva Preparation

1. **What is the difference between `res.writeHead()` and `res.setHeader()`?**  
   `res.setHeader()` sets a single header before headers are sent and can be updated until `res.end()`/`res.write()` runs; `res.writeHead()` writes the status code and headers together directly to the response stream.
2. **Why is `Content-Type` important?**  
   It tells the client (browser, Postman, `curl`) how to interpret and render the response body (e.g., plain text, HTML, JSON).
3. **What does `charset=utf-8` specify?**  
   The character encoding used to decode the text payload safely across languages and symbols.
4. **How do you stop a running Node.js server from the terminal?**  
   Press `Ctrl+C` to send an interrupt signal (`SIGINT`) to the Node.js process.
