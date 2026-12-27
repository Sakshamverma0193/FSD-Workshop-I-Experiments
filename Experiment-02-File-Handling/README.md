# Experiment 02: File CRUD Operations Using the Node.js `fs` Module

- **Course Outcome:** CO2
- **Knowledge Level:** K3 (Apply)
- **Curriculum Exp. No.:** 2

## Aim / Problem Statement

Perform create, read, update, and delete (CRUD) operations on files and a temporary directory using the Node.js `fs` module.

## Objectives

- Use asynchronous promise-based file system methods (`fs/promises`).
- Create, read, append/update, and delete a text file (`notes.txt`).
- Safely demonstrate directory creation, listing, and removal (`demo-dir`).
- Handle file-system errors using `try/catch` with `async/await`.

## Requirements / Prerequisites

- Node.js LTS (tested with `v24.13.1`)
- npm (tested with `11.8.0`)
- No external npm dependencies required (uses built-in `fs/promises`, `path`, and `url` modules).

## Concepts Demonstrated

- Asynchronous I/O with `fs/promises` and `async/await`
- File CRUD: `writeFile()`, `readFile()`, `appendFile()`, `unlink()`, and existence verification via `access()`
- Safe directory CRUD: `mkdir()`, `readdir()`, and `rm()` scoped to a temporary folder (`demo-dir`)
- Cross-platform absolute paths using `path.join()` and `fileURLToPath(import.meta.url)`
- Error handling with `try/catch` and `ENOENT` check

## Files and Folder Explanation

- `package.json` — Package manifest with `"type": "module"` and `"start": "node file-crud.js"`.
- `file-crud.js` — Executes file CRUD on `notes.txt` and safe directory CRUD on `demo-dir`.
- `README.md` — Documentation for Experiment 02.

## Installation / Setup

```bash
cd Experiment-02-File-Handling
```

No `npm install` step is needed.

## How to Run

```bash
node file-crud.js
```

Or:

```bash
npm start
```

> **Inspecting `notes.txt` manually:** The script creates and removes `notes.txt` during the same run. To inspect the file on disk manually, temporarily comment out the `await unlink(filePath);` line, run the program, inspect `notes.txt`, and restore the line afterwards.

## Expected Output (Sample from Manual)

```text
File created.
Original content:
FSD Workshop-I

Updated content:
FSD Workshop-I
Learning Node.js file system module.

File deleted.

Verification: notes.txt is no longer present after the program completes.
```

## Actual Verification Performed

- **Environment:** Windows PowerShell, Node.js `v24.13.1`, npm `11.8.0`
- **Command:** `node file-crud.js`
- **Result:** Created `notes.txt`, printed original content, appended new line, printed updated content, deleted `notes.txt`, confirmed `ENOENT` absence, and created/listed/removed `demo-dir` cleanly (exit code `0`).
- **Status:** Verified.

## Output Screenshot

- [`../output/Experiment-02.png`](../output/Experiment-02.png)

## Common Errors and Troubleshooting

- **`ENOENT: no such file or directory`**: Trying to read or delete a file that has not been created or was already removed.
- **`EACCES` / `EPERM`**: Permission denied when writing or deleting in a protected folder. Run inside a user-owned workspace directory.
- **Wrong relative path**: Using `path.join(__dirname, "notes.txt")` ensures the file is created in the experiment directory regardless of where `node` is invoked.

## Result

Asynchronous file CRUD (`writeFile`, `readFile`, `appendFile`, `unlink`) and safe directory CRUD (`mkdir`, `readdir`, `rm`) were successfully implemented and verified using Node.js `fs/promises` with proper `try/catch` error handling.

## Viva Preparation

1. **Why prefer `fs/promises` over synchronous methods (`writeFileSync`, `readFileSync`)?**  
   Async methods do not block Node.js's single-threaded event loop, allowing the server to handle other requests while disk I/O completes.
2. **What is the difference between `writeFile()` and `appendFile()`?**  
   `writeFile()` creates the file or overwrites its existing contents, whereas `appendFile()` adds data to the end of the file without removing existing content.
3. **What does the `ENOENT` error code mean?**  
   "Error NO ENTry" — the requested file or directory path does not exist.
4. **Why is `path.join()` used instead of string concatenation?**  
   It handles platform-specific path separators (`/` on Linux/macOS, `\` on Windows) and normalizes segments safely.
